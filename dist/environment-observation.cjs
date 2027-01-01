"use strict";
/**
 * Ruling 47 §8 (A5): which environment variables code reads, observed while it runs.
 *
 * A config's effect may depend on the environment: while its modules load, and later, when the compiler runs the
 * functions the config defines (theme functions, plugin callbacks, PostCSS visitors). Reading the config's text cannot
 * tell which variables those are (a scan wide enough for dynamic access also fires on a comment; one narrow enough to
 * ignore a comment misses a read). This module observes the reads instead.
 *
 * While at least one observation window is open in this thread, `process.env` is a transparent proxy over the
 * environment object (reads, writes and enumeration behave as before; writes still reach the process environment).
 * A read is recorded only by the windows whose asynchronous context it happens in (AsyncLocalStorage), so code that
 * runs elsewhere meanwhile is not attributed to a window. When the last window closes, `process.env` is the original
 * object again; a proxy a module kept forwards as before and records only inside a window.
 *
 * What a window records:
 *  - `names`: every variable read by name (`process.env.X`, `process.env[x]`, `"X" in process.env`, a descriptor of
 *    one name), `IONIFY_*` included;
 *  - `whole`: the environment was enumerated (`Object.keys`, spread, `JSON.stringify`, `for … in`). The values an
 *    enumeration then reads key by key, in its own order, are part of that whole read, not reads by name.
 *
 * Engine code that runs inside a window and reads its own transport variables uses `rawEnvironment()`, so the engine's
 * reads are not attributed to the user's config.
 *
 * A window may name the compiler's own packages (`compiler`: package roots, see compilerPackageRoots). A read whose
 * innermost caller frame lies in one of them is the compiler's behavior, not the config's input, and that window does
 * not record it. The roots come from resolution (the tailwindcss / @tailwindcss/postcss / postcss the project
 * resolves, and the packages their manifests depend on, resolved from them), never from a package name alone: another
 * installed copy of tailwindcss (a preset's nested one) is not in them and its reads are recorded (Ruling 47 N3).
 * Without this, a window would record the module-initialization reads of compiler modules a thread had not loaded yet
 * (a fresh worker) and not those of a thread that had, and the same config would bind different identities.
 * A window given `compilerPackages(rootDir)` resolves them only as its reads ask, and only until one holds the reading
 * file: the whole walk over the compiler's manifests costs about 10 ms, an unchanged build, whose recorded effects
 * answer, reads nothing, and most reads of a compile are made by tailwindcss itself, which is found first.
 */
const STATE = Symbol.for("ionify.environmentObservation.v1");

// This module is also bundled into the ESM build, where `require` of a builtin is not available: the class comes from
// `process.getBuiltinModule` (Node ≥ 22.3) or from the importer (provideAsyncLocalStorage), else from `require`.
const provided = {};
/** The ESM build supplies the builtins this module needs (`require` of a builtin is not available there). */
function provideBuiltins(builtins) {
  for (const [name, value] of Object.entries(builtins)) if (!provided[name]) provided[name] = value;
}
function provideAsyncLocalStorage(AsyncLocalStorage) {
  provideBuiltins({ async_hooks: { AsyncLocalStorage } });
}
function builtin(name) {
  if (provided[name]) return provided[name];
  if (typeof process.getBuiltinModule === "function") return process.getBuiltinModule(`node:${name}`);
  return require(name);
}
function asyncLocalStorageClass() {
  return builtin("async_hooks").AsyncLocalStorage;
}

function observationState() {
  let state = process[STATE];
  if (state) return state;
  const AsyncLocalStorage = asyncLocalStorageClass();
  state = { storage: new AsyncLocalStorage(), raw: null, proxy: null, open: 0 };
  Object.defineProperty(process, STATE, { value: state });
  return state;
}

class EnvironmentRecorder {
  constructor(options) {
    // Package roots, or whether a file lies in one of them (compilerPackages).
    this.compiler = (options && options.compiler) || null;
    this.names = new Set();
    this.whole = false;
    this.keys = null;
    this.readAt = 0;
    this.describedAt = 0;
  }
  enumerate(keys) {
    this.whole = true;
    this.keys = keys;
    this.readAt = 0;
    this.describedAt = 0;
  }
  read(name) {
    if (this.keys !== null && this.keys[this.readAt] === name) {
      this.readAt += 1;
      return;
    }
    this.names.add(name);
  }
  describe(name) {
    if (this.keys !== null && this.keys[this.describedAt] === name) {
      this.describedAt += 1;
      return;
    }
    this.names.add(name);
  }
  /** Whether this window leaves out a read made from `file` (a compiler package's own code). */
  excludes(file, state) {
    if (this.compiler === null || file === null) return false;
    // What resolving the roots reads itself belongs to no window.
    if (typeof this.compiler === "function") return state.storage.run(null, this.compiler, file);
    for (const root of this.compiler) if (file.startsWith(root)) return true;
    return false;
  }
  result() {
    return { names: [...this.names].sort(), whole: this.whole };
  }
}

/** The file of the innermost frame that called `trap` (the code that touched process.env), or null. */
function callerFile(trap) {
  const prepare = Error.prepareStackTrace;
  const limit = Error.stackTraceLimit;
  let frames = null;
  try {
    Error.prepareStackTrace = (_, structured) => structured;
    Error.stackTraceLimit = 16;
    const holder = {};
    Error.captureStackTrace(holder, trap);
    frames = holder.stack;
  } catch {
    frames = null;
  } finally {
    Error.prepareStackTrace = prepare;
    Error.stackTraceLimit = limit;
  }
  if (!Array.isArray(frames)) return null;
  for (const frame of frames) {
    let file = typeof frame.getFileName === "function" ? frame.getFileName() : null;
    if (!file || file.startsWith("node:")) continue;
    if (file.startsWith("file://")) {
      try {
        file = decodeURIComponent(new URL(file).pathname);
      } catch {
        continue;
      }
    }
    return file;
  }
  return null;
}

function recordingHandler(state) {
  const each = (trap, record) => {
    const store = state.storage.getStore();
    if (!store) return;
    let file;
    for (let node = store; node; node = node.parent) {
      if (node.recorder.compiler !== null) {
        if (file === undefined) file = callerFile(trap);
        if (node.recorder.excludes(file, state)) continue;
      }
      record(node.recorder);
    }
  };
  const handler = {
    get(target, key) {
      const value = Reflect.get(target, key);
      if (typeof key === "string") each(handler.get, (recorder) => recorder.read(key));
      return value;
    },
    has(target, key) {
      if (typeof key === "string") each(handler.has, (recorder) => recorder.names.add(key));
      return Reflect.has(target, key);
    },
    ownKeys(target) {
      const keys = Reflect.ownKeys(target);
      const names = keys.filter((key) => typeof key === "string");
      each(handler.ownKeys, (recorder) => recorder.enumerate(names));
      return keys;
    },
    getOwnPropertyDescriptor(target, key) {
      if (typeof key === "string") each(handler.getOwnPropertyDescriptor, (recorder) => recorder.describe(key));
      return Reflect.getOwnPropertyDescriptor(target, key);
    },
  };
  return handler;
}

function open(state) {
  if (state.open === 0) {
    const current = process.env;
    if (state.proxy === null || state.raw !== current) {
      state.raw = current;
      state.proxy = new Proxy(current, recordingHandler(state));
    }
    process.env = state.proxy;
  }
  state.open += 1;
}

function close(state) {
  state.open -= 1;
  if (state.open === 0 && process.env === state.proxy) process.env = state.raw;
}

/** Run `run` (synchronous) and return its value with the environment it read. */
function observeEnvironment(run, options) {
  const state = observationState();
  const recorder = new EnvironmentRecorder(options);
  open(state);
  try {
    const value = state.storage.run({ recorder, parent: state.storage.getStore() }, run);
    return { value, read: recorder.result() };
  } finally {
    close(state);
  }
}

/** Run `run` (asynchronous) and resolve to its value with the environment it read, also after awaits. */
async function observeEnvironmentAsync(run, options) {
  const state = observationState();
  const recorder = new EnvironmentRecorder(options);
  open(state);
  try {
    const value = await state.storage.run({ recorder, parent: state.storage.getStore() }, run);
    return { value, read: recorder.result() };
  } finally {
    close(state);
  }
}

/** The environment object itself: reads through it are never attributed to a window (engine reads). */
function rawEnvironment() {
  const state = process[STATE];
  return state && state.open > 0 && process.env === state.proxy ? state.raw : process.env;
}

/** Union of environment reads (null when there are none). */
function mergeEnvironmentReads(...reads) {
  const names = new Set();
  let whole = false;
  let any = false;
  for (const read of reads) {
    if (!read) continue;
    any = true;
    whole = whole || read.whole === true;
    for (const name of read.names || []) names.add(name);
  }
  return any ? { names: [...names].sort(), whole } : null;
}

const COMPILER_SEEDS = ["tailwindcss", "@tailwindcss/postcss", "@tailwindcss/node", "postcss"];
const compilerWalkByDir = new Map();

/**
 * The walk over the packages of the CSS compiler the project at `rootDir` resolves: tailwindcss, @tailwindcss/postcss,
 * @tailwindcss/node and postcss as resolved from `rootDir`, then, from each, the packages its manifest lists in
 * `dependencies` / `optionalDependencies`, resolved from that package. A package is looked up as Node looks it up, the
 * nearest `node_modules/<name>` above, and not by resolving `<name>/package.json`: an `exports` map may hide that file,
 * and the lookups shared by many packages are then made once. `roots` holds the package roots found so far
 * (each ending with the path separator, real paths); `next` finds one more, false once there is none. Kept per
 * directory for one dependency store (`IONIFY_DEPS_HASH`): a Dev session whose dependencies rotate walks once more.
 */
function compilerWalk(rootDir) {
  const store = rawEnvironment().IONIFY_DEPS_HASH;
  const kept = compilerWalkByDir.get(rootDir);
  if (kept && kept.store === store) return kept;
  const fs = builtin("fs");
  const path = builtin("path");
  const roots = new Set();
  const pending = COMPILER_SEEDS.map((name) => [rootDir, name]);
  const installed = new Map();
  const locate = (from, name) => {
    for (let dir = from; ; dir = path.dirname(dir)) {
      if (path.basename(dir) !== "node_modules") {
        const candidate = path.join(dir, "node_modules", name);
        let found = installed.get(candidate);
        if (found === undefined) {
          const manifest = fs.statSync(path.join(candidate, "package.json"), { throwIfNoEntry: false });
          found = manifest ? fs.realpathSync.native(candidate) : null;
          installed.set(candidate, found);
        }
        if (found !== null) return found;
      }
      if (path.dirname(dir) === dir) return null;
    }
  };
  let at = 0;
  const next = () => {
    while (at < pending.length) {
      const [from, name] = pending[at];
      at += 1;
      let dir = null;
      try {
        dir = locate(from, name);
      } catch {
        // unreadable: its reads are recorded
      }
      if (dir === null) continue;
      const root = dir + path.sep;
      if (roots.has(root)) continue;
      roots.add(root);
      let json = null;
      try {
        json = JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8"));
      } catch {
        json = null;
      }
      const deps = Object.assign({}, json && json.dependencies, json && json.optionalDependencies);
      for (const dependency of Object.keys(deps)) pending.push([dir, dependency]);
      return root;
    }
    return false;
  };
  const walk = { store, roots, next };
  compilerWalkByDir.set(rootDir, walk);
  return walk;
}

/** Every package root of the compiler the project at `rootDir` resolves, sorted (see compilerWalk). */
function compilerPackageRoots(rootDir) {
  const walk = compilerWalk(rootDir);
  while (walk.next()) {}
  return [...walk.roots].sort();
}

/**
 * Whether a file lies in a package of the compiler the project at `rootDir` resolves; walks only as far as needed.
 * postcss-load-config never counts, though tailwindcss 3 depends on it: what it reads (NODE_ENV) it hands to the
 * project's config as `ctx.env`, so the read is the config's, also where the install shares one copy.
 * One answer (one observation window) keeps the walk its first read took.
 */
function compilerPackages(rootDir) {
  const loader = /[\\/]node_modules[\\/]postcss-load-config[\\/]/;
  let walk = null;
  return (file) => {
    if (loader.test(file)) return false;
    walk = walk || compilerWalk(rootDir);
    for (const root of walk.roots) if (file.startsWith(root)) return true;
    for (let root = walk.next(); root; root = walk.next()) if (file.startsWith(root)) return true;
    return false;
  };
}

module.exports = {
  observeEnvironment,
  observeEnvironmentAsync,
  rawEnvironment,
  mergeEnvironmentReads,
  compilerPackageRoots,
  compilerPackages,
  provideBuiltins,
  provideAsyncLocalStorage,
};
