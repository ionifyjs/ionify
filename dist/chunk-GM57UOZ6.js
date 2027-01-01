#!/usr/bin/env node
import {
  fromWsModuleId,
  invocationRealpath,
  loadSwc,
  native,
  toWsModuleId
} from "./chunk-3MCVXBBW.js";
import {
  getCacheKey
} from "./chunk-7GJVDNGL.js";
import {
  __commonJS,
  __require,
  __toESM,
  init_esm_shims
} from "./chunk-N7RHLGQS.js";

// src/core/worker/environment-observation.cjs
var require_environment_observation = __commonJS({
  "src/core/worker/environment-observation.cjs"(exports, module) {
    "use strict";
    init_esm_shims();
    var STATE = Symbol.for("ionify.environmentObservation.v1");
    var provided = {};
    function provideBuiltins2(builtins) {
      for (const [name, value] of Object.entries(builtins)) if (!provided[name]) provided[name] = value;
    }
    function provideAsyncLocalStorage(AsyncLocalStorage2) {
      provideBuiltins2({ async_hooks: { AsyncLocalStorage: AsyncLocalStorage2 } });
    }
    function builtin(name) {
      if (provided[name]) return provided[name];
      if (typeof process.getBuiltinModule === "function") return process.getBuiltinModule(`node:${name}`);
      return __require(name);
    }
    function asyncLocalStorageClass() {
      return builtin("async_hooks").AsyncLocalStorage;
    }
    function observationState() {
      let state = process[STATE];
      if (state) return state;
      const AsyncLocalStorage2 = asyncLocalStorageClass();
      state = { storage: new AsyncLocalStorage2(), raw: null, proxy: null, open: 0 };
      Object.defineProperty(process, STATE, { value: state });
      return state;
    }
    var EnvironmentRecorder = class {
      constructor(options) {
        this.compiler = options && options.compiler || null;
        this.names = /* @__PURE__ */ new Set();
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
        if (typeof this.compiler === "function") return state.storage.run(null, this.compiler, file);
        for (const root of this.compiler) if (file.startsWith(root)) return true;
        return false;
      }
      result() {
        return { names: [...this.names].sort(), whole: this.whole };
      }
    };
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
            if (file === void 0) file = callerFile(trap);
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
          const names2 = keys.filter((key) => typeof key === "string");
          each(handler.ownKeys, (recorder) => recorder.enumerate(names2));
          return keys;
        },
        getOwnPropertyDescriptor(target, key) {
          if (typeof key === "string") each(handler.getOwnPropertyDescriptor, (recorder) => recorder.describe(key));
          return Reflect.getOwnPropertyDescriptor(target, key);
        }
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
    function observeEnvironment3(run, options) {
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
    function rawEnvironment4() {
      const state = process[STATE];
      return state && state.open > 0 && process.env === state.proxy ? state.raw : process.env;
    }
    function mergeEnvironmentReads2(...reads) {
      const names2 = /* @__PURE__ */ new Set();
      let whole = false;
      let any = false;
      for (const read of reads) {
        if (!read) continue;
        any = true;
        whole = whole || read.whole === true;
        for (const name of read.names || []) names2.add(name);
      }
      return any ? { names: [...names2].sort(), whole } : null;
    }
    var COMPILER_SEEDS = ["tailwindcss", "@tailwindcss/postcss", "@tailwindcss/node", "postcss"];
    var compilerWalkByDir = /* @__PURE__ */ new Map();
    function compilerWalk(rootDir) {
      const store = rawEnvironment4().IONIFY_DEPS_HASH;
      const kept = compilerWalkByDir.get(rootDir);
      if (kept && kept.store === store) return kept;
      const fs11 = builtin("fs");
      const path12 = builtin("path");
      const roots = /* @__PURE__ */ new Set();
      const pending = COMPILER_SEEDS.map((name) => [rootDir, name]);
      const installed = /* @__PURE__ */ new Map();
      const locate = (from, name) => {
        for (let dir = from; ; dir = path12.dirname(dir)) {
          if (path12.basename(dir) !== "node_modules") {
            const candidate = path12.join(dir, "node_modules", name);
            let found = installed.get(candidate);
            if (found === void 0) {
              const manifest = fs11.statSync(path12.join(candidate, "package.json"), { throwIfNoEntry: false });
              found = manifest ? fs11.realpathSync.native(candidate) : null;
              installed.set(candidate, found);
            }
            if (found !== null) return found;
          }
          if (path12.dirname(dir) === dir) return null;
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
          }
          if (dir === null) continue;
          const root = dir + path12.sep;
          if (roots.has(root)) continue;
          roots.add(root);
          let json = null;
          try {
            json = JSON.parse(fs11.readFileSync(path12.join(dir, "package.json"), "utf8"));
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
    function compilerPackageRoots(rootDir) {
      const walk = compilerWalk(rootDir);
      while (walk.next()) {
      }
      return [...walk.roots].sort();
    }
    function compilerPackages3(rootDir) {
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
      observeEnvironment: observeEnvironment3,
      observeEnvironmentAsync,
      rawEnvironment: rawEnvironment4,
      mergeEnvironmentReads: mergeEnvironmentReads2,
      compilerPackageRoots,
      compilerPackages: compilerPackages3,
      provideBuiltins: provideBuiltins2,
      provideAsyncLocalStorage
    };
  }
});

// src/core/worker/css-dir-glob.cjs
var require_css_dir_glob = __commonJS({
  "src/core/worker/css-dir-glob.cjs"(exports, module) {
    "use strict";
    init_esm_shims();
    var REGEXP_META = /[|\\{}()[\]^$+?.*]/g;
    function matchingBrace(glob, open) {
      let depth = 0;
      for (let i = open; i < glob.length; i++) {
        const ch = glob[i];
        if (ch === "{") depth += 1;
        else if (ch === "}") {
          depth -= 1;
          if (depth === 0) return i;
        }
      }
      return -1;
    }
    function splitAlternatives(body) {
      const parts = [];
      let depth = 0;
      let start = 0;
      for (let i = 0; i < body.length; i++) {
        const ch = body[i];
        if (ch === "{") depth += 1;
        else if (ch === "}") depth -= 1;
        else if (ch === "," && depth === 0) {
          parts.push(body.slice(start, i));
          start = i + 1;
        }
      }
      parts.push(body.slice(start));
      return parts;
    }
    function translate(glob) {
      let out = "";
      for (let i = 0; i < glob.length; i++) {
        const ch = glob[i];
        if (ch === "*") {
          if (glob[i + 1] === "*") {
            if (glob[i + 2] === "/") {
              out += "(?:.*/)?";
              i += 2;
            } else {
              out += ".*";
              i += 1;
            }
          } else {
            out += "[^/]*";
          }
          continue;
        }
        if (ch === "?") {
          out += "[^/]";
          continue;
        }
        if (ch === "{") {
          const end = matchingBrace(glob, i);
          if (end !== -1) {
            out += `(?:${splitAlternatives(glob.slice(i + 1, end)).map(translate).join("|")})`;
            i = end;
            continue;
          }
        }
        out += ch.replace(REGEXP_META, "\\$&");
      }
      return out;
    }
    function cssDirDependencyGlobRegExp2(glob) {
      const normalized = String(glob).replace(/\\+/g, "/").replace(/^\.\//, "");
      return new RegExp(`^${translate(normalized)}$`);
    }
    module.exports = { cssDirDependencyGlobRegExp: cssDirDependencyGlobRegExp2 };
  }
});

// src/core/worker/preprocessor-resolution.cjs
var require_preprocessor_resolution = __commonJS({
  "src/core/worker/preprocessor-resolution.cjs"(exports, module) {
    "use strict";
    init_esm_shims();
    var UNOBSERVED_DIR_GLOB2 = "\0ionify:preprocessor-resolution-unobserved";
    function createPreprocessorResolution(path12, fileURLToPath4) {
      const SASS_EXTS = [".sass", ".scss", ".css"];
      function sassFileVariants(dir, name, ext) {
        const out = [];
        for (const e of ext ? [ext] : SASS_EXTS) {
          for (const prefix of ["", "_"]) {
            out.push(path12.join(dir, `${prefix}${name}.import${e}`), path12.join(dir, `${prefix}${name}${e}`));
          }
        }
        return out;
      }
      function sassCandidates(base, spec) {
        const target = path12.join(base, spec);
        const ext = path12.extname(target);
        if (SASS_EXTS.includes(ext)) return sassFileVariants(path12.dirname(target), path12.basename(target, ext), ext);
        return [...sassFileVariants(path12.dirname(target), path12.basename(target), null), ...sassFileVariants(target, "index", null)];
      }
      function sassLoadedVariants(file) {
        const ext = path12.extname(file);
        if (!SASS_EXTS.includes(ext)) return [];
        const dir = path12.dirname(file);
        const stem = path12.basename(file, ext).replace(/^_/, "").replace(/\.import$/, "");
        if (stem === "index") {
          return [...sassFileVariants(path12.dirname(dir), path12.basename(dir), null), ...sassFileVariants(dir, "index", null)];
        }
        return sassFileVariants(dir, stem, null);
      }
      function sassResolutionObserver() {
        const misses = [];
        const seen = /* @__PURE__ */ new Set();
        const importer = {
          findFileUrl(url, context) {
            const containing = context && context.containingUrl ? String(context.containingUrl) : null;
            const key = `${containing}\0${url}`;
            if (!seen.has(key)) {
              seen.add(key);
              misses.push({ url: String(url), containing });
            }
            return null;
          }
        };
        return { importer, misses };
      }
      const URL_SCHEME_RE = /^[a-z][a-z0-9+.-]*:/i;
      function fileOfUrl(url) {
        try {
          return fileURLToPath4(url);
        } catch {
          return null;
        }
      }
      function sassResolutionDeps({ misses, loadedFiles, loadPaths, userImporters }) {
        const loaded = new Set(loadedFiles.map((file) => path12.resolve(file)));
        const out = /* @__PURE__ */ new Set();
        let unobserved = Boolean(userImporters);
        for (const file of loaded) for (const candidate of sassLoadedVariants(file)) out.add(candidate);
        for (const miss of misses) {
          if (URL_SCHEME_RE.test(miss.url)) continue;
          const containingFile = miss.containing && miss.containing.startsWith("file:") ? fileOfUrl(miss.containing) : null;
          if (!containingFile) {
            unobserved = true;
            continue;
          }
          let spec;
          try {
            spec = decodeURIComponent(miss.url);
          } catch {
            unobserved = true;
            continue;
          }
          if (spec.startsWith("/")) continue;
          for (const base of [path12.dirname(containingFile), ...loadPaths.map((p) => path12.resolve(String(p)))]) {
            const candidates = sassCandidates(base, spec);
            for (const candidate of candidates) out.add(candidate);
            if (candidates.some((candidate) => loaded.has(candidate))) break;
          }
        }
        for (const file of loaded) out.delete(file);
        return { deps: Array.from(out).sort(), unobserved };
      }
      function lessResolutionObserver() {
        const requests = [];
        const seen = /* @__PURE__ */ new Set();
        let pluginManager = null;
        const record = (filename, currentDirectory) => {
          const key = `${currentDirectory}\0${filename}`;
          if (seen.has(key)) return;
          seen.add(key);
          requests.push({ filename: String(filename), currentDirectory: currentDirectory == null ? null : String(currentDirectory) });
        };
        const fileManager = {
          supports(filename, currentDirectory) {
            record(filename, currentDirectory);
            return false;
          },
          supportsSync(filename, currentDirectory) {
            record(filename, currentDirectory);
            return false;
          }
        };
        const plugin = {
          install(_less, manager) {
            pluginManager = manager;
            manager.addFileManager(fileManager);
          }
        };
        const otherFileManagers = () => {
          const managers = pluginManager && typeof pluginManager.getFileManagers === "function" ? pluginManager.getFileManagers() : [];
          return managers.filter((manager) => manager !== fileManager).length;
        };
        return { plugin, requests, otherFileManagers };
      }
      const LESS_ABSOLUTE_RE = /^(?:[a-z-]+:|\/|\\|#)/i;
      const LESS_HAS_EXT_RE = /(\.[a-z]*$)|([?;].*)$/;
      function lessResolutionDeps({ requests, loadedFiles, paths, prefixes, otherFileManagers }) {
        const loaded = new Set(loadedFiles.map((file) => path12.resolve(file)));
        const out = /* @__PURE__ */ new Set();
        let unobserved = otherFileManagers > 0;
        const prefixList = Array.isArray(prefixes) && prefixes.length ? prefixes.map(String) : [""];
        for (const request of requests) {
          if (LESS_ABSOLUTE_RE.test(request.filename)) continue;
          if (request.currentDirectory == null) {
            unobserved = true;
            continue;
          }
          const slash = request.filename.lastIndexOf("/");
          const rawPath = slash >= 0 ? request.filename.slice(0, slash + 1) : "";
          const name = slash >= 0 ? request.filename.slice(slash + 1) : request.filename;
          const bases = [request.currentDirectory, ...paths.map(String)];
          let found = false;
          for (const base of bases) {
            if (base === "." || !base) {
              unobserved = true;
              found = true;
              break;
            }
            for (const prefix of prefixList) {
              const full = path12.join(base, rawPath + prefix + name);
              const candidate = path12.resolve(LESS_HAS_EXT_RE.test(full) ? full : `${full}.less`);
              if (loaded.has(candidate)) {
                found = true;
                break;
              }
              out.add(candidate);
            }
            if (found) break;
          }
          if (!found) unobserved = true;
        }
        for (const file of loaded) out.delete(file);
        return { deps: Array.from(out).sort(), unobserved };
      }
      return {
        sassCandidates,
        sassLoadedVariants,
        sassResolutionObserver,
        sassResolutionDeps,
        lessResolutionObserver,
        lessResolutionDeps
      };
    }
    module.exports = { UNOBSERVED_DIR_GLOB: UNOBSERVED_DIR_GLOB2, createPreprocessorResolution };
  }
});

// src/core/file-proof.ts
init_esm_shims();
import fs from "fs";
import path from "path";
var MISSING_FILE_HASH = "missing";
function fileStatIdentity(st) {
  return { dev: st.dev, ino: st.ino, mtimeMs: st.mtimeMs, ctimeMs: st.ctimeMs, size: st.size };
}
function sameFileStatIdentity(recorded, st) {
  return !!recorded && recorded.dev === st.dev && recorded.ino === st.ino && recorded.mtimeMs === st.mtimeMs && recorded.ctimeMs === st.ctimeMs && recorded.size === st.size;
}
function statFile(filePath) {
  try {
    return fs.statSync(filePath, { throwIfNoEntry: false });
  } catch {
    return void 0;
  }
}
var BatchPathStat = class {
  constructor(kind, dev, ino, size, mtimeMs, ctimeMs) {
    this.kind = kind;
    this.dev = dev;
    this.ino = ino;
    this.size = size;
    this.mtimeMs = mtimeMs;
    this.ctimeMs = ctimeMs;
  }
  isFile() {
    return this.kind === 1;
  }
  isDirectory() {
    return this.kind === 2;
  }
};
var PATH_BATCH_MIN = 64;
function observePaths(observations, paths) {
  const batch = native?.observePathStats;
  if (typeof batch !== "function") return;
  const pending = [];
  const queued = /* @__PURE__ */ new Set();
  for (const filePath of paths) {
    if (observations.has(filePath) || queued.has(filePath)) continue;
    queued.add(filePath);
    pending.push(filePath);
  }
  if (pending.length < PATH_BATCH_MIN) return;
  let values;
  try {
    values = batch(pending);
  } catch {
    return;
  }
  if (!values || values.length !== pending.length * 8) return;
  for (let index = 0; index < pending.length; index++) {
    const at = index * 8;
    const kind = values[at];
    observations.set(
      pending[index],
      kind === 0 ? null : new BatchPathStat(
        kind,
        values[at + 1],
        values[at + 2],
        values[at + 3],
        values[at + 4] * 1e3 + values[at + 5] / 1e6,
        values[at + 6] * 1e3 + values[at + 7] / 1e6
      )
    );
  }
  pathObservationCounters.observed += pending.length;
  batchedPathObservations += pending.length;
}
var pathObservationCounters = { observed: 0, reused: 0 };
var batchedPathObservations = 0;
function takeBatchedPathObservations() {
  const taken = batchedPathObservations;
  batchedPathObservations = 0;
  return taken;
}
function takePathObservationCounters() {
  const taken = pathObservationCounters;
  pathObservationCounters = { observed: 0, reused: 0 };
  return taken;
}
function observePath(observations, filePath) {
  const seen = observations.get(filePath);
  if (seen !== void 0) {
    pathObservationCounters.reused += 1;
    return seen;
  }
  const observed = statFile(filePath) ?? null;
  observations.set(filePath, observed);
  pathObservationCounters.observed += 1;
  return observed;
}
var stepContentHashes = /* @__PURE__ */ new WeakMap();
var contentReadCounters = { read: 0, reused: 0 };
function contentHashesOf(observations) {
  let hashes = stepContentHashes.get(observations);
  if (hashes === void 0) stepContentHashes.set(observations, hashes = /* @__PURE__ */ new Map());
  return hashes;
}
var CONTENT_BATCH_MIN = 8;
function observeContentHashes(observations, paths) {
  const batch = native?.casBatchContentHash;
  if (typeof batch !== "function") return;
  const hashes = contentHashesOf(observations);
  const pending = Array.from(new Set(paths)).filter((filePath) => !hashes.has(filePath));
  if (pending.length < CONTENT_BATCH_MIN) return;
  observePaths(observations, pending);
  for (const filePath of pending) observePath(observations, filePath);
  let answers;
  try {
    answers = batch(pending);
  } catch {
    return;
  }
  if (answers.length !== pending.length) return;
  answers.forEach((hash, index) => {
    if (!hash) return;
    hashes.set(pending[index], hash);
    contentReadCounters.read += 1;
  });
}
function observeContentHash(observations, filePath) {
  const hashes = contentHashesOf(observations);
  const seen = hashes.get(filePath);
  if (seen !== void 0) {
    contentReadCounters.reused += 1;
    return seen;
  }
  observePath(observations, filePath);
  const hash = getCacheKey(fs.readFileSync(filePath));
  hashes.set(filePath, hash);
  contentReadCounters.read += 1;
  return hash;
}
function takeContentReadCounters() {
  const taken = contentReadCounters;
  contentReadCounters = { read: 0, reused: 0 };
  return taken;
}
var contentHashes = /* @__PURE__ */ new Map();
var TIMESTAMP_TICK_MS = 2e3;
function currentContentHash(filePath) {
  const before = statFile(filePath);
  if (!before || !before.isFile()) {
    contentHashes.delete(filePath);
    return null;
  }
  const known = contentHashes.get(filePath);
  if (known !== void 0 && sameFileStatIdentity(known, before)) return known.hash;
  contentHashes.delete(filePath);
  let hash;
  try {
    hash = getCacheKey(fs.readFileSync(filePath));
  } catch {
    return null;
  }
  const identity = fileStatIdentity(before);
  const after = statFile(filePath);
  if (after && sameFileStatIdentity(identity, after) && Math.abs(Date.now() - Math.max(after.mtimeMs, after.ctimeMs)) > TIMESTAMP_TICK_MS) {
    contentHashes.set(filePath, { ...identity, hash });
  }
  return hash;
}
function proveFile(filePath) {
  const abs = path.resolve(filePath);
  const st = statFile(abs);
  if (st && !st.isFile()) return null;
  if (st) {
    try {
      return {
        filePath: abs,
        dev: st.dev,
        ino: st.ino,
        mtimeMs: st.mtimeMs,
        ctimeMs: st.ctimeMs,
        size: st.size,
        hash: getCacheKey(fs.readFileSync(abs))
      };
    } catch {
    }
  }
  return { filePath: abs, dev: 0, ino: 0, mtimeMs: 0, ctimeMs: 0, size: -1, hash: MISSING_FILE_HASH };
}
function fileProofCurrent(proof) {
  const st = statFile(proof.filePath);
  if (!st || !st.isFile()) return proof.hash === MISSING_FILE_HASH;
  if (proof.hash === MISSING_FILE_HASH) return false;
  if (proof.dev === st.dev && proof.ino === st.ino && proof.mtimeMs === st.mtimeMs && proof.ctimeMs === st.ctimeMs && proof.size === st.size) {
    return true;
  }
  try {
    return getCacheKey(fs.readFileSync(proof.filePath)) === proof.hash;
  } catch {
    return false;
  }
}
function fileProofContentCurrent(proof) {
  const st = statFile(proof.filePath);
  if (!st || !st.isFile()) return proof.hash === MISSING_FILE_HASH;
  if (proof.hash === MISSING_FILE_HASH) return false;
  if (proof.size !== st.size) return false;
  try {
    return getCacheKey(fs.readFileSync(proof.filePath)) === proof.hash;
  } catch {
    return false;
  }
}
var isPathSeparatorCode = (code) => code === 47 || code === 92;
var hasPathSegment = (filePath, segment) => {
  for (let at = filePath.indexOf(segment); at !== -1; at = filePath.indexOf(segment, at + 1)) {
    const end = at + segment.length;
    if ((at === 0 || isPathSeparatorCode(filePath.charCodeAt(at - 1))) && (end === filePath.length || isPathSeparatorCode(filePath.charCodeAt(end)))) {
      return true;
    }
  }
  return false;
};
function isSourceFreshnessScoped(filePath, kind) {
  if (hasPathSegment(filePath, ".ionify")) return false;
  if (hasPathSegment(filePath, "node_modules")) return kind === "css" || kind === "asset";
  return true;
}

// src/core/utils/callable.ts
init_esm_shims();
function containsCallable(value, seen = /* @__PURE__ */ new Set()) {
  if (typeof value === "function") return true;
  if (!value || typeof value !== "object" || seen.has(value)) return false;
  seen.add(value);
  return Object.values(value).some((item) => containsCallable(item, seen));
}
function callableSourceIdentity(value) {
  if (typeof value === "function") return { callableSource: Function.prototype.toString.call(value) };
  if (Array.isArray(value)) return value.map(callableSourceIdentity);
  if (value && typeof value === "object") {
    const record = value;
    return Object.fromEntries(Object.keys(record).sort().map((key) => [key, callableSourceIdentity(record[key])]));
  }
  return value;
}

// src/core/config-effect.ts
init_esm_shims();
import fs2 from "fs";
import path2 from "path";
import { fileURLToPath } from "url";
import { threadId } from "worker_threads";
import * as nodeModule from "module";
var import_environment_observation = __toESM(require_environment_observation(), 1);
import { AsyncLocalStorage } from "async_hooks";
(0, import_environment_observation.provideBuiltins)({ async_hooks: { AsyncLocalStorage }, fs: fs2, path: path2, module: nodeModule });
var CONFIG_EFFECTS_STATE_ENTRY = "config-effects";
function environmentDigest(read) {
  const env = (0, import_environment_observation.rawEnvironment)();
  const named = [...read.names].sort().map((name) => [name, env[name] ?? null]);
  const whole = read.whole ? Object.keys(env).filter((name) => !name.startsWith("IONIFY_")).sort().map((name) => [name, env[name] ?? null]) : null;
  return getCacheKey(JSON.stringify({ named, whole }));
}
function environmentCovers(coverage, read) {
  if (!read || !read.whole && read.names.length === 0) return true;
  if (!coverage) return false;
  if (read.whole && !coverage.whole) return false;
  const names2 = new Set(coverage.names);
  return read.names.every((name) => names2.has(name) || coverage.whole && !name.startsWith("IONIFY_"));
}
var recordPathOf = (stateDir, key) => path2.join(stateDir, CONFIG_EFFECTS_STATE_ENTRY, `${getCacheKey(key).slice(0, 24)}.json`);
var notesPathOf = (recordPath) => recordPath.replace(/\.json$/, ".env.json");
function readEnvironmentNotes(notesPath, key) {
  if (notesPath === null) return null;
  try {
    const notes = JSON.parse(fs2.readFileSync(notesPath, "utf8"));
    if (notes.version !== 1 || notes.key !== key || !Array.isArray(notes.names)) return null;
    return { names: notes.names.filter((name) => typeof name === "string"), whole: notes.whole === true };
  } catch {
    return null;
  }
}
function writeAtomically(file, value) {
  try {
    fs2.mkdirSync(path2.dirname(file), { recursive: true });
    const tmp = `${file}.${process.pid}.${threadId}.${Date.now()}.tmp`;
    fs2.writeFileSync(tmp, JSON.stringify(value));
    fs2.renameSync(tmp, file);
  } catch {
  }
}
function noteConfigEnvironment(stateDir, key, read) {
  if (stateDir === null || !read || !read.whole && read.names.length === 0) return false;
  const notesPath = notesPathOf(recordPathOf(stateDir, key));
  const notes = readEnvironmentNotes(notesPath, key);
  if (environmentCovers(notes, read)) return false;
  const merged = (0, import_environment_observation.mergeEnvironmentReads)(notes, read);
  writeAtomically(notesPath, { version: 1, key, names: merged.names, whole: merged.whole });
  return true;
}
function measuredEnvironment(...reads) {
  const read = (0, import_environment_observation.mergeEnvironmentReads)(...reads);
  if (!read || !read.whole && read.names.length === 0) return void 0;
  return { ...read, digest: environmentDigest(read) };
}
var environmentIdentity = (measured, env) => env ? getCacheKey(`${measured}:env:${env.digest}`) : measured;
function configEffectIdentity(value) {
  return getCacheKey(JSON.stringify(callableSourceIdentity(value) ?? null));
}
function resolveConfigEffect(options) {
  const recordPath = options.stateDir === null ? null : recordPathOf(options.stateDir, options.key);
  let record = null;
  try {
    record = recordPath === null ? null : JSON.parse(fs2.readFileSync(recordPath, "utf8"));
  } catch {
    record = null;
  }
  const notes = readEnvironmentNotes(recordPath === null ? null : notesPathOf(recordPath), options.key);
  const coverage = (env2) => env2 ? { names: env2.names, whole: env2.whole } : null;
  if (record?.version === 1 && record.key === options.key && Array.isArray(record.inputs) && // A consumer that projects needs a record that carries the projection: one without it is re-proven,
  // re-measured and rewritten below (the only way the field is ever added).
  (!options.project || record.projection !== void 0) && (record.env === void 0 || environmentDigest(record.env) === record.env.digest) && record.inputs.every(fileProofCurrent)) {
    const answer = (identity2, env2) => ({
      identity: identity2,
      inputs: record.inputs.map((input) => input.filePath),
      ...options.project ? { projection: record.projection } : {},
      environment: coverage(env2)
    });
    if (environmentCovers(coverage(record.env), notes)) return answer(record.identity, record.env);
    if (typeof record.measured === "string") {
      const env2 = measuredEnvironment(coverage(record.env), notes);
      const identity2 = environmentIdentity(record.measured, env2);
      writeAtomically(recordPath, { ...record, identity: identity2, ...env2 ? { env: env2 } : {} });
      return answer(identity2, env2);
    }
  }
  const inputs = options.discover().map((file) => path2.resolve(file));
  const proven = inputs.map(proveFile).filter((proof) => proof !== null);
  const measureStartedMs = Date.now();
  const measuredRun = (0, import_environment_observation.observeEnvironment)(() => options.measure(), options.environment);
  const measuredIdentity = configEffectIdentity(measuredRun.value);
  let projection;
  let projectedRead = null;
  if (options.project) {
    try {
      const projected = (0, import_environment_observation.observeEnvironment)(() => options.project(), options.environment);
      projection = projected.value ?? null;
      projectedRead = projected.read;
    } catch {
      projection = null;
    }
  }
  let persist = true;
  if (options.observe) {
    const observation = options.observe();
    if (observation) {
      if (!observation.complete) persist = false;
      const known = new Set(inputs);
      for (const file of observation.absent ?? []) {
        const resolved = path2.resolve(file);
        if (known.has(resolved)) continue;
        known.add(resolved);
        inputs.push(resolved);
        const proof = proveFile(resolved);
        if (!proof || proof.hash !== MISSING_FILE_HASH) persist = false;
        if (proof) proven.push(proof);
      }
      for (const file of observation.inputs) {
        const resolved = path2.resolve(file);
        if (known.has(resolved)) continue;
        known.add(resolved);
        inputs.push(resolved);
        const proof = proveFile(resolved);
        if (!proof || proof.mtimeMs >= measureStartedMs - 1) persist = false;
        if (proof) proven.push(proof);
      }
    }
  }
  const env = measuredEnvironment(measuredRun.read, projectedRead, notes);
  const identity = environmentIdentity(measuredIdentity, env);
  const result = { identity, inputs, ...options.project ? { projection } : {}, environment: coverage(env) };
  if (recordPath === null || !persist) return result;
  writeAtomically(recordPath, {
    version: 1,
    key: options.key,
    inputs: proven,
    identity,
    measured: measuredIdentity,
    ...options.project ? { projection } : {},
    ...env ? { env } : {}
  });
  return result;
}
function realpathOrSelf(file) {
  try {
    return fs2.realpathSync(file);
  } catch {
    return file;
  }
}
var CANDIDATE_EXTENSIONS = ["", ".js", ".json", ".node", ".cjs", ".mjs", ".ts", ".cts", ".mts", ".tsx", ".jsx"];
function resolutionCandidates(base) {
  return [
    ...CANDIDATE_EXTENSIONS.map((ext) => base + ext),
    path2.join(base, "package.json"),
    ...CANDIDATE_EXTENSIONS.slice(1).map((ext) => path2.join(base, `index${ext}`))
  ];
}
function specifierBase(specifier, parent) {
  if (specifier.startsWith("file:")) {
    try {
      return fileURLToPath(specifier);
    } catch {
      return null;
    }
  }
  if (specifier === "." || specifier === ".." || specifier.startsWith("./") || specifier.startsWith("../")) {
    return path2.resolve(path2.dirname(parent), specifier);
  }
  return path2.isAbsolute(specifier) ? specifier : null;
}
var SIDE_INPUT_FREE_BUILTINS = /* @__PURE__ */ new Set([
  "path",
  "path/posix",
  "path/win32",
  "url",
  "util",
  "assert",
  "assert/strict",
  "events",
  "buffer",
  "string_decoder",
  "querystring",
  "punycode",
  "module"
]);
var moduleSideInputs = /* @__PURE__ */ new Map();
var moduleChildren = /* @__PURE__ */ new Map();
var moduleSeen = /* @__PURE__ */ new Set();
var requireCache = () => nodeModule.createRequire(path2.join(process.cwd(), "noop.js")).cache;
function childrenOf(file, cache) {
  const children = new Set(moduleChildren.get(file) ?? []);
  for (const child of cache[file]?.children ?? []) if (child.filename) children.add(child.filename);
  return [...children];
}
function observeModuleLoad(load, ignore, bound = () => false) {
  const registerHooks2 = nodeModule.registerHooks;
  if (typeof registerHooks2 !== "function") {
    return { value: load(), observation: { inputs: [], complete: false, reason: "module hooks unavailable" } };
  }
  const cache = requireCache();
  const files = /* @__PURE__ */ new Set();
  const absent = /* @__PURE__ */ new Set();
  const reached = /* @__PURE__ */ new Set();
  let reason;
  const toFile = (url) => {
    if (!url || !url.startsWith("file:")) return null;
    try {
      return fileURLToPath(url);
    } catch {
      return null;
    }
  };
  const note = (file) => {
    if (file && !ignore(file)) files.add(file);
  };
  const hooks = registerHooks2({
    resolve(specifier, context, next) {
      const parent = toFile(context.parentURL);
      const fromObserved = parent !== null && !ignore(parent);
      const fromReached = parent !== null && (fromObserved || reached.has(parent));
      const base = fromObserved ? specifierBase(specifier, parent) : null;
      const noteCandidates = () => {
        if (base === null) return;
        for (const candidate of resolutionCandidates(base)) {
          if (!fs2.existsSync(candidate)) absent.add(candidate);
        }
      };
      let result;
      try {
        result = next(specifier, context);
      } catch (error) {
        noteCandidates();
        if (fromObserved && base === null && reason === void 0) {
          reason = `${path2.basename(parent)} could not resolve ${specifier}`;
        }
        throw error;
      }
      if (result.url.startsWith("node:")) {
        const name = result.url.slice(5);
        if (parent && !SIDE_INPUT_FREE_BUILTINS.has(name)) {
          moduleSideInputs.set(parent, `${path2.basename(parent)} uses node:${name}`);
          if (fromReached && reason === void 0) reason = `${path2.basename(parent)} uses node:${name}`;
        }
      } else {
        const file = toFile(result.url);
        note(file);
        noteCandidates();
        if (file && (cache[file] === void 0 || moduleSeen.has(file))) moduleSeen.add(file);
        if (file && parent) {
          let children = moduleChildren.get(parent);
          if (!children) moduleChildren.set(parent, children = /* @__PURE__ */ new Set());
          children.add(file);
        }
        if (file && fromReached && ignore(file) && !bound(file)) reached.add(file);
        if (file && base !== null && reason === void 0) {
          const loaded = realpathOrSelf(file);
          for (const candidate of resolutionCandidates(base)) {
            if (fs2.statSync(candidate, { throwIfNoEntry: false })?.isFile() && realpathOrSelf(candidate) !== loaded) {
              reason = `${path2.basename(parent)} resolves ${specifier} beside ${path2.basename(candidate)}`;
              break;
            }
          }
        }
      }
      return result;
    },
    load(url, context, next) {
      const file = toFile(url);
      note(file);
      if (file) moduleSeen.add(file);
      return next(url, context);
    }
  });
  let value;
  try {
    value = load();
  } finally {
    hooks.deregister();
  }
  const stack = [...files, ...reached];
  const visited = /* @__PURE__ */ new Set();
  while (stack.length > 0) {
    const current = stack.pop();
    if (visited.has(current) || bound(current)) continue;
    visited.add(current);
    if (ignore(current)) reached.add(current);
    else files.add(current);
    const sideInput = moduleSideInputs.get(current);
    if (reason === void 0 && sideInput !== void 0) reason = sideInput;
    if (reason === void 0 && !moduleSeen.has(current)) reason = `${path2.basename(current)} was loaded unobserved`;
    stack.push(...childrenOf(current, cache));
  }
  for (const file of files) absent.delete(file);
  return {
    value,
    observation: {
      inputs: [...files],
      complete: reason === void 0,
      ...reason ? { reason } : {},
      absent: [...absent],
      reached: [...reached]
    }
  };
}
function normalizeConfigSource(file, source) {
  const base = path2.basename(file);
  const ext = path2.extname(base);
  if (ext === ".json" || base === "package.json") {
    try {
      return { json: JSON.parse(source) };
    } catch {
      return { raw: source };
    }
  }
  const typescript = ext === ".ts" || ext === ".cts" || ext === ".mts";
  if (typescript || ext === ".js" || ext === ".cjs" || ext === ".mjs") {
    try {
      const { code } = loadSwc().transformSync(source, {
        filename: base,
        jsc: {
          parser: typescript ? { syntax: "typescript" } : { syntax: "ecmascript" },
          target: "es2022",
          minify: { compress: false, mangle: false, format: { comments: false } }
        },
        minify: true,
        isModule: "unknown"
      });
      return { code };
    } catch {
      return { raw: source };
    }
  }
  return { raw: source };
}

// src/core/loaders/tailwind3-capability.ts
init_esm_shims();
import crypto from "crypto";
import fs3 from "fs";
import { createRequire as createRequire2 } from "module";
import path3 from "path";
var TAILWIND3_CAPABILITY_ROOTS = [
  "lib/lib/load-config.js",
  "lib/lib/getModuleDependencies.js",
  "resolveConfig.js",
  "lib/lib/setupContextUtils.js",
  "lib/lib/generateRules.js",
  "lib/lib/defaultExtractor.js",
  "lib/lib/content.js",
  "lib/util/resolveConfigPath.js",
  // Tailwind's built-in content transformers (`svelte`), mirrored by CSSA's demand oracle.
  "lib/lib/expandTailwindAtRules.js"
];
var TAILWIND3_ADMITTED_FINGERPRINTS = {
  "4b7c38e4e8d64f7617a958bd678c7cd2de342401a3b428c0f6e69cc36d46642a": ["3.4.18"],
  "b072943c3f0df9968ce0cb689bcb4209c27cd325191a11a0725a8523413c86ee": ["3.4.19"],
  "ffaded925465c491386b9cd98aa02f26066946c022f6da521269b90659373158": ["3.4.17"],
  "e34d80cbc678af6ecbb71096c4c01b79ad00361d08943b5cd02d6f50c67b6afa": ["3.4.16"],
  "b218bf41b757d3ea2921287ee22b9aadb442bb12db0d89b02b624ce6d37403c5": ["3.4.15"]
};
var FAST_GLOB_ADMITTED_FINGERPRINTS = {
  "05bf523a1f2a57d8a9500889740049fcdb37694cbde3a2ff11f76854e8b8c8cd": ["3.3.3"]
};
var sha256 = (data) => crypto.createHash("sha256").update(data).digest("hex");
var RELATIVE_REQUIRE = /require\(\s*["'](\.{1,2}\/[^"']+)["']\s*\)/g;
function readObserved(file, observer) {
  const before = observer ? fs3.statSync(file) : null;
  const bytes = fs3.readFileSync(file);
  if (observer && before) observer.files.set(file, { id: fileStatIdentity(before), sha: sha256(bytes) });
  return bytes;
}
function resolveRelative(fromFile, specifier, observer) {
  const base = path3.resolve(path3.dirname(fromFile), specifier);
  for (const candidate of [base, `${base}.js`, `${base}.json`, path3.join(base, "index.js")]) {
    try {
      if (fs3.statSync(candidate).isFile()) return candidate;
    } catch {
    }
    observer?.misses.add(candidate);
  }
  return null;
}
function tailwind3CapabilityModules(packageDir, roots = TAILWIND3_CAPABILITY_ROOTS, observer) {
  const pkg = path3.resolve(packageDir);
  const out = {};
  const queue = [];
  for (const root of roots) {
    const file = path3.join(pkg, root);
    try {
      if (!fs3.statSync(file).isFile()) return null;
    } catch {
      return null;
    }
    queue.push(file);
  }
  while (queue.length > 0) {
    const file = queue.pop();
    const rel = path3.relative(pkg, file).split(path3.sep).join("/");
    if (rel in out) continue;
    if (rel.startsWith("../")) return null;
    const bytes = readObserved(file, observer);
    out[rel] = sha256(bytes);
    if (!file.endsWith(".js")) continue;
    for (const match of bytes.toString("utf8").matchAll(RELATIVE_REQUIRE)) {
      const target = resolveRelative(file, match[1], observer);
      if (!target) return null;
      queue.push(target);
    }
  }
  return out;
}
function capabilityDigest(modules) {
  return sha256(
    Object.keys(modules).sort().map((rel) => `${rel}\0${modules[rel]}`).join("\n")
  );
}
function fastGlobCapabilityModules(packageDir, observer) {
  const pkg = path3.resolve(packageDir);
  const outDir = path3.join(pkg, "out");
  const files = {};
  const walk = (dir) => {
    let entries;
    try {
      if (observer) observer.dirs.set(dir, fileStatIdentity(fs3.statSync(dir)));
      entries = fs3.readdirSync(dir, { withFileTypes: true });
    } catch {
      return false;
    }
    for (const entry of entries) {
      const abs = path3.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!walk(abs)) return false;
      } else if (entry.isFile() && entry.name.endsWith(".js")) {
        files[path3.relative(pkg, abs).split(path3.sep).join("/")] = sha256(readObserved(abs, observer));
      }
    }
    return true;
  };
  if (!walk(outDir) || Object.keys(files).length === 0) return null;
  return files;
}
var admissionByPackage = /* @__PURE__ */ new Map();
function packageKey(dir) {
  let head = path3.resolve(dir);
  const tail = [];
  while (true) {
    try {
      return path3.join(fs3.realpathSync(head), ...tail);
    } catch {
      const parent = path3.dirname(head);
      if (parent === head) return path3.resolve(dir);
      tail.unshift(path3.basename(head));
      head = parent;
    }
  }
}
function tailwind3CapabilityAdmission(tailwindPackageDir, stateDir) {
  const key = packageKey(tailwindPackageDir);
  const cached = admissionByPackage.get(key);
  if (cached) return cached;
  const result = stateDir ? admissionWithRecord(key, stateDir) : computeAdmission(key);
  admissionByPackage.set(key, result);
  return result;
}
function resolveFastGlobDir(pkg) {
  try {
    return path3.dirname(createRequire2(path3.join(pkg, "package.json")).resolve("fast-glob/package.json"));
  } catch {
    return null;
  }
}
function computeDigests(pkg, observer) {
  const modules = tailwind3CapabilityModules(pkg, TAILWIND3_CAPABILITY_ROOTS, observer);
  if (!modules) return { layout: false, fingerprint: null, fastGlobDir: null, fastGlob: null };
  const fingerprint = capabilityDigest(modules);
  const fastGlobDir = resolveFastGlobDir(pkg);
  const fastGlobModules = fastGlobDir ? fastGlobCapabilityModules(fastGlobDir, observer) : null;
  const fastGlob = fastGlobModules ? capabilityDigest(fastGlobModules) : null;
  return { layout: true, fingerprint, fastGlobDir, fastGlob };
}
function computeAdmission(pkg) {
  return verdict(computeDigests(pkg));
}
function verdict({ layout, fingerprint, fastGlob }) {
  if (!layout || fingerprint === null) return { admitted: false, fingerprint: null, fastGlob: null, reason: "tailwind3-capability-layout" };
  if (!(fingerprint in TAILWIND3_ADMITTED_FINGERPRINTS)) {
    return { admitted: false, fingerprint, fastGlob, reason: `tailwind3-capability-unadmitted:${fingerprint.slice(0, 12)}` };
  }
  if (!fastGlob || !(fastGlob in FAST_GLOB_ADMITTED_FINGERPRINTS)) {
    return { admitted: false, fingerprint, fastGlob, reason: `fast-glob-capability-unadmitted:${fastGlob ? fastGlob.slice(0, 12) : "missing"}` };
  }
  return { admitted: true, fingerprint, fastGlob, reason: null };
}
var CAPABILITY_RECORD_VERSION = 1;
function capabilityRecordPath(stateDir, pkg) {
  return path3.join(stateDir, "css-demand", "tw3-capability", `${sha256(pkg).slice(0, 32)}.v${CAPABILITY_RECORD_VERSION}.json`);
}
var capabilityRecordCounters = { reused: 0, rehashed: 0, computed: 0 };
var isIdentity = (value) => !!value && typeof value === "object" && ["dev", "ino", "mtimeMs", "ctimeMs", "size"].every((key) => typeof value[key] === "number");
function readCapabilityRecord(file, pkg) {
  let raw;
  try {
    raw = JSON.parse(fs3.readFileSync(file, "utf8"));
  } catch {
    return null;
  }
  if (!raw || raw.v !== CAPABILITY_RECORD_VERSION || raw.pkg !== pkg) return null;
  if (!Array.isArray(raw.roots) || JSON.stringify(raw.roots) !== JSON.stringify(TAILWIND3_CAPABILITY_ROOTS)) return null;
  if (typeof raw.fingerprint !== "string" || !raw.fingerprint) return null;
  if (raw.fastGlobDir !== null && typeof raw.fastGlobDir !== "string") return null;
  if (raw.fastGlob !== null && typeof raw.fastGlob !== "string") return null;
  if (!Array.isArray(raw.files) || raw.files.length === 0 || !Array.isArray(raw.misses) || !Array.isArray(raw.dirs)) return null;
  for (const entry of raw.files) {
    if (!Array.isArray(entry) || typeof entry[0] !== "string" || !isIdentity(entry[1]) || typeof entry[2] !== "string") return null;
  }
  if (!raw.misses.every((miss) => typeof miss === "string")) return null;
  for (const entry of raw.dirs) if (!Array.isArray(entry) || typeof entry[0] !== "string" || !isIdentity(entry[1])) return null;
  return raw;
}
function capabilityRecordHolds(record, refreshed) {
  if (resolveFastGlobDir(record.pkg) !== record.fastGlobDir) return false;
  for (const [file, id, sha] of record.files) {
    let st;
    try {
      st = fs3.statSync(file, { throwIfNoEntry: false });
    } catch {
      return false;
    }
    if (!st || !st.isFile()) return false;
    if (sameFileStatIdentity(id, st)) continue;
    let bytes;
    try {
      bytes = fs3.readFileSync(file);
    } catch {
      return false;
    }
    if (sha256(bytes) !== sha) return false;
    refreshed.set(file, fileStatIdentity(st));
  }
  for (const miss of record.misses) {
    try {
      if (fs3.statSync(miss).isFile()) return false;
    } catch {
    }
  }
  for (const [dir, id] of record.dirs) {
    let st;
    try {
      st = fs3.statSync(dir, { throwIfNoEntry: false });
    } catch {
      return false;
    }
    if (!st || !st.isDirectory() || !sameFileStatIdentity(id, st)) return false;
  }
  return true;
}
function writeCapabilityRecord(file, record) {
  try {
    fs3.mkdirSync(path3.dirname(file), { recursive: true });
    const tmp = `${file}.${process.pid}.${crypto.randomBytes(4).toString("hex")}.tmp`;
    fs3.writeFileSync(tmp, JSON.stringify(record));
    fs3.renameSync(tmp, file);
  } catch {
  }
}
function admissionWithRecord(pkg, stateDir) {
  const file = capabilityRecordPath(stateDir, pkg);
  const record = readCapabilityRecord(file, pkg);
  if (record) {
    const refreshed = /* @__PURE__ */ new Map();
    if (capabilityRecordHolds(record, refreshed)) {
      if (refreshed.size > 0) {
        capabilityRecordCounters.rehashed += 1;
        writeCapabilityRecord(file, {
          ...record,
          files: record.files.map(([path_, id, sha]) => [path_, refreshed.get(path_) ?? id, sha])
        });
      } else {
        capabilityRecordCounters.reused += 1;
      }
      return verdict({ layout: true, fingerprint: record.fingerprint, fastGlobDir: record.fastGlobDir, fastGlob: record.fastGlob });
    }
  }
  capabilityRecordCounters.computed += 1;
  const observer = { files: /* @__PURE__ */ new Map(), misses: /* @__PURE__ */ new Set(), dirs: /* @__PURE__ */ new Map() };
  let digests;
  try {
    digests = computeDigests(pkg, observer);
  } catch {
    return computeAdmission(pkg);
  }
  if (digests.layout && digests.fingerprint !== null) {
    writeCapabilityRecord(file, {
      v: CAPABILITY_RECORD_VERSION,
      pkg,
      roots: [...TAILWIND3_CAPABILITY_ROOTS],
      fingerprint: digests.fingerprint,
      fastGlobDir: digests.fastGlobDir,
      fastGlob: digests.fastGlob,
      files: [...observer.files].map(([file_, { id, sha }]) => [file_, id, sha]),
      misses: [...observer.misses].sort(),
      dirs: [...observer.dirs]
    });
  }
  return verdict(digests);
}
function tailwind3PipelineAdmissionReason(rootDir, stateDir) {
  let packageDir;
  try {
    packageDir = path3.dirname(createRequire2(path3.join(path3.resolve(rootDir), "package.json")).resolve("tailwindcss/package.json"));
  } catch {
    return "tailwind3-capability-unresolvable";
  }
  return tailwind3CapabilityAdmission(packageDir, stateDir).reason;
}

// src/core/loaders/css-demand-tailwind.ts
init_esm_shims();
import crypto3 from "crypto";
import fs9 from "fs";
import path10 from "path";
import { createRequire as createRequire6 } from "module";
var import_environment_observation4 = __toESM(require_environment_observation(), 1);

// src/core/css-compiler-closure.ts
init_esm_shims();
import fs4 from "fs";
import path4 from "path";
import { builtinModules, createRequire as createRequire3 } from "module";
import { fileURLToPath as fileURLToPath2 } from "url";
function newestChange(paths, stat) {
  let newest = 0;
  for (const file of paths) {
    const at = stat(file)?.ctimeMs ?? 0;
    newest = Math.max(newest, at % 1e3 === 0 && at > 0 ? at + 2e3 : at);
  }
  return newest;
}
var LOCKFILE_NAMES = ["pnpm-lock.yaml", "package-lock.json", "yarn.lock", "bun.lock", "bun.lockb"];
var INSTALLED_STATE = ["node_modules/.package-lock.json", "node_modules/.pnpm/lock.yaml", "node_modules/.yarn-integrity", "node_modules/.yarn-state.yml"];
var MAX_PACKAGES = 4e3;
var MAX_LINKED_MODULES = 2e3;
function nearestLockfile(rootDir) {
  let dir = path4.resolve(rootDir);
  for (let depth = 0; depth < 6; depth++) {
    for (const name of LOCKFILE_NAMES) {
      const candidate = path4.join(dir, name);
      if (fs4.statSync(candidate, { throwIfNoEntry: false })?.isFile()) return candidate;
    }
    const parent = path4.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return null;
}
function installationInputs(rootDir) {
  const root = path4.resolve(rootDir);
  const inputs = new Set(LOCKFILE_NAMES.map((name) => path4.join(root, name)));
  const lockfile = nearestLockfile(root);
  if (lockfile) inputs.add(lockfile);
  for (const dir of /* @__PURE__ */ new Set([root, lockfile ? path4.dirname(lockfile) : root])) {
    for (const name of INSTALLED_STATE) inputs.add(path4.join(dir, name));
  }
  return Array.from(inputs);
}
function lockfileDigest(rootDir) {
  const lockfile = nearestLockfile(rootDir);
  if (!lockfile) return "none";
  try {
    return getCacheKey(fs4.readFileSync(lockfile));
  } catch {
    return "missing";
  }
}
function packageNameOf(specifier) {
  const match = /^(@[a-z0-9~_-][\w.~-]*\/[a-z0-9~_-][\w.~-]*|[a-z0-9~_-][\w.~-]*)(?:\/|$)/i.exec(specifier);
  return match && match[1] !== "node_modules" ? match[1] : null;
}
var SPECIFIER = /(?:\brequire\(\s*|\bfrom\s*|\bimport\(\s*|\bimport\s*)["']([^"'\s]+)["']/g;
var BUILTINS = new Set(builtinModules);
var moduleImports = /* @__PURE__ */ new Map();
var statKey = (stat) => `${stat.dev}:${stat.ino}:${stat.mtimeMs}:${stat.ctimeMs}:${stat.size}`;
function importsOf(file) {
  let stat;
  let source;
  try {
    stat = statKey(fs4.statSync(file));
    const known = moduleImports.get(file);
    if (known?.stat === stat) return known;
    source = fs4.readFileSync(file, "utf8");
  } catch {
    return { relative: [], packages: [] };
  }
  const relative = /* @__PURE__ */ new Set();
  const packages = /* @__PURE__ */ new Set();
  for (const match of source.matchAll(SPECIFIER)) {
    const specifier = match[1];
    if (specifier.startsWith(".")) {
      if (/^\.{1,2}(\/|$)/.test(specifier)) relative.add(specifier);
      continue;
    }
    const name = packageNameOf(specifier);
    if (name && !BUILTINS.has(name)) packages.add(name);
  }
  const imports = { stat, relative: Array.from(relative), packages: Array.from(packages) };
  moduleImports.set(file, imports);
  return imports;
}
var MODULE_SUFFIXES = ["", ".js", ".cjs", ".mjs", ".json", ".ts", ".cts", ".mts", "/index.js", "/index.cjs", "/index.mjs", "/index.ts"];
function relativeModuleClosure(file) {
  const seen = /* @__PURE__ */ new Set();
  const queue = [path4.resolve(file)];
  while (queue.length > 0 && seen.size < MAX_LINKED_MODULES) {
    const current = queue.pop();
    if (seen.has(current)) continue;
    seen.add(current);
    for (const specifier of importsOf(current).relative) {
      const target = path4.resolve(path4.dirname(current), specifier);
      const resolved = MODULE_SUFFIXES.map((suffix) => target + suffix).find(
        (candidate) => fs4.statSync(candidate, { throwIfNoEntry: false })?.isFile()
      );
      if (resolved) queue.push(resolved);
    }
  }
  return Array.from(seen);
}
function resolvePackage(from, name) {
  for (let dir = from; ; dir = path4.dirname(dir)) {
    if (path4.basename(dir) !== "node_modules") {
      const manifest = path4.join(dir, "node_modules", name, "package.json");
      if (fs4.statSync(manifest, { throwIfNoEntry: false })?.isFile()) {
        return { manifest, directory: fs4.realpathSync(path4.dirname(manifest)) };
      }
    }
    if (path4.dirname(dir) === dir) return null;
  }
}
function installedFiles(directory, directories) {
  const files = [];
  const visit = (dir) => {
    directories?.add(dir);
    for (const entry of fs4.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === "node_modules") continue;
      const file = path4.join(dir, entry.name);
      if (entry.isDirectory()) visit(file);
      else if (entry.isFile() || fs4.statSync(file, { throwIfNoEntry: false })?.isFile()) files.push(file);
    }
  };
  visit(directory);
  return files;
}
function contentHashes2(files) {
  const batch = native?.casBatchContentHash;
  const hashes = typeof batch === "function" ? batch(files) : files.map(() => null);
  return hashes.map((hash, index) => {
    if (hash) return hash;
    try {
      return getCacheKey(fs4.readFileSync(files[index]));
    } catch {
      return null;
    }
  });
}
var names = (value) => value && typeof value === "object" ? Object.keys(value) : [];
function importedPackages(files) {
  return Array.from(new Set(files.flatMap((file) => importsOf(file).packages)));
}
var SCRIPT = /\.[cm]?[jt]s$/;
function reachedModules(directory) {
  try {
    const entry = createRequire3(path4.join(directory, "package.json")).resolve(directory);
    return { files: relativeModuleClosure(entry), entry: true };
  } catch {
    return { files: installedFiles(directory).filter((file) => SCRIPT.test(file)), entry: false };
  }
}
var hashedFiles = /* @__PURE__ */ new Map();
function fileHashes(files) {
  const observations = /* @__PURE__ */ new Map();
  observePaths(observations, files);
  const statOf = (file) => {
    const stat = observePath(observations, file);
    return stat ? statKey(stat) : null;
  };
  const result = /* @__PURE__ */ new Map();
  const pending = [];
  for (const file of files) {
    const known = hashedFiles.get(file);
    if (known && known.stat === statOf(file)) result.set(file, known.hash);
    else pending.push(file);
  }
  contentHashes2(pending).forEach((hash, index) => {
    const file = pending[index];
    const stat = statOf(file);
    if (hash && stat) hashedFiles.set(file, { stat, hash });
    result.set(file, hash ?? null);
  });
  return result;
}
function installedCompilerClosure(seeds, options = {}) {
  const gaps = [];
  const inputs = /* @__PURE__ */ new Set();
  const packages = /* @__PURE__ */ new Map();
  const seedEdges = [];
  if (process.versions.pnp) gaps.push("plug-n-play");
  const links = /* @__PURE__ */ new Set();
  const linkTo = (found) => found && links.add(path4.dirname(found.manifest));
  const visit = (from, trusted) => {
    const queue = [];
    const add = (directory) => {
      if (packages.has(directory)) return;
      packages.set(directory, { name: path4.basename(directory), edges: [], linked: null });
      queue.push(directory);
    };
    for (const directory of from) add(directory);
    while (queue.length > 0) {
      const directory = queue.pop();
      const node = packages.get(directory);
      if (packages.size > MAX_PACKAGES) {
        gaps.push("package-limit");
        return;
      }
      let manifest;
      try {
        manifest = JSON.parse(fs4.readFileSync(path4.join(directory, "package.json"), "utf8"));
      } catch {
        gaps.push(`unreadable:${node.name}`);
        continue;
      }
      node.name = `${String(manifest.name)}@${String(manifest.version ?? "")}`;
      const optional = /* @__PURE__ */ new Set([...names(manifest.optionalDependencies), ...names(manifest.peerDependencies)]);
      const declared = /* @__PURE__ */ new Set([...names(manifest.dependencies), ...optional]);
      const linked = !directory.split(path4.sep).includes("node_modules");
      if (linked || !trusted) {
        const reached = reachedModules(directory);
        if (linked) {
          if (!reached.entry) gaps.push(`linked-entry:${node.name}`);
          node.linked = Array.from(/* @__PURE__ */ new Set([path4.join(directory, "package.json"), ...reached.files]));
          for (const file of node.linked) inputs.add(file);
        }
        for (const name of importedPackages(reached.files)) {
          if (!declared.has(name) && name !== manifest.name) optional.add(name);
        }
      }
      for (const name of /* @__PURE__ */ new Set([...declared, ...optional])) {
        const found = resolvePackage(directory, name);
        linkTo(found);
        if (!found && !optional.has(name)) gaps.push(`unresolved:${node.name}>${name}`);
        node.edges.push([name, found?.directory ?? null]);
        if (found) add(found.directory);
      }
    }
  };
  const resolvedSeeds = { trusted: [], others: [] };
  for (const seed of seeds) {
    const from = fs4.statSync(seed.from, { throwIfNoEntry: false })?.isDirectory() ? seed.from : path4.dirname(seed.from);
    const found = resolvePackage(path4.resolve(from), seed.name);
    if (!found) {
      if (!seed.speculative) gaps.push(`unresolved:${seed.name}`);
      continue;
    }
    linkTo(found);
    inputs.add(found.manifest);
    seedEdges.push([seed.name, found.directory]);
    resolvedSeeds[seed.trusted ? "trusted" : "others"].push(found.directory);
  }
  visit(resolvedSeeds.trusted, true);
  visit(resolvedSeeds.others, false);
  const digests = /* @__PURE__ */ new Map();
  let changedAt = 0;
  if (options.content !== false) {
    const filesOf = /* @__PURE__ */ new Map();
    const directories = /* @__PURE__ */ new Set();
    for (const [directory, node] of packages) {
      try {
        filesOf.set(directory, node.linked ?? installedFiles(directory, directories));
      } catch {
        gaps.push(`unreadable:${node.name}`);
      }
    }
    const files = Array.from(filesOf.values()).flat();
    const hashes = fileHashes(files);
    if (options.changeTime) {
      for (const node of packages.values()) for (const file of node.linked ?? []) directories.add(path4.dirname(file));
      for (const link of links) directories.add(path4.dirname(link));
      const statuses = /* @__PURE__ */ new Map();
      observePaths(statuses, files);
      changedAt = Math.max(
        newestChange([...files, ...directories], (file) => observePath(statuses, file)),
        newestChange(links, (link) => fs4.lstatSync(link, { throwIfNoEntry: false }))
      );
    }
    for (const [directory, files2] of filesOf) {
      const lines = files2.map((file) => {
        const hash = hashes.get(file);
        if (!hash) gaps.push(`unreadable:${packages.get(directory).name}`);
        return `${path4.relative(directory, file).replace(/\\+/g, "/")}\0${hash ?? "unreadable"}`;
      });
      digests.set(directory, getCacheKey(lines.sort().join("\n")));
    }
  }
  const label = (directory) => `${packages.get(directory)?.name}#${digests.get(directory) ?? "unreadable"}`;
  const edge = ([name, directory]) => `${name}=${directory ? label(directory) : "absent"}`;
  return {
    value: {
      seeds: Array.from(new Set(seedEdges.map(edge))).sort(),
      packages: Array.from(packages, ([directory, node]) => `${label(directory)} ${getCacheKey(node.edges.map(edge).sort().join("\n"))}`).sort()
    },
    complete: gaps.length === 0,
    gaps,
    inputs: Array.from(inputs),
    packages: new Set(Array.from(packages.values(), (node) => node.name.replace(/(?!^)@[^@]*$/, ""))),
    ...options.changeTime ? { changedAt } : {}
  };
}
function compilerEnvironmentValue(closure, rootDir) {
  const digest = getCacheKey(JSON.stringify(closure.value));
  return closure.complete ? { closure: digest } : { closure: digest, lockfile: lockfileDigest(rootDir) };
}
function enginePostcssSeeds() {
  const from = path4.dirname(fileURLToPath2(import.meta.url));
  return ["postcss", "postcss-load-config", "postcss-modules"].map((name) => ({ from, name, speculative: true, trusted: true }));
}
function packageWords(source) {
  const found = /* @__PURE__ */ new Set();
  for (const match of source.matchAll(/(?:@[a-z0-9~_-][\w.~-]*\/)?[a-z0-9~_][\w.~/-]*/gi)) {
    const name = packageNameOf(match[0]);
    if (name) found.add(name);
  }
  return Array.from(found);
}
var BROWSERSLIST_FILES = ["browserslist", ".browserslistrc", "package.json"];
function browserslistTargets(rootDir) {
  const files = [];
  for (let dir = path4.resolve(rootDir); ; dir = path4.dirname(dir)) {
    for (const name of BROWSERSLIST_FILES) {
      const file = path4.join(dir, name);
      files.push(file);
      let source;
      try {
        if (!fs4.statSync(file, { throwIfNoEntry: false })?.isFile()) continue;
        source = fs4.readFileSync(file, "utf8");
      } catch {
        continue;
      }
      if (name !== "package.json") return { value: source, files };
      try {
        const declared = JSON.parse(source)?.browserslist;
        if (declared !== void 0) return { value: JSON.stringify(declared), files };
      } catch {
        return { value: source, files };
      }
    }
    if (path4.dirname(dir) === dir) return { value: null, files };
  }
}

// src/core/css-cas-proof.ts
init_esm_shims();
import crypto2 from "crypto";
import fs8 from "fs";
import os from "os";
import path9 from "path";
var import_environment_observation3 = __toESM(require_environment_observation(), 1);

// src/core/tailwind4-sources.ts
init_esm_shims();
import fs6 from "fs";
import { createRequire as createRequire4 } from "module";
import path7 from "path";

// src/core/output-lease-name.ts
init_esm_shims();
import fs5 from "fs";
import path5 from "path";
var OUTPUT_LEASE_SUFFIX = ".ionify-output.lease";
function outputLeaseFileOf(canonicalOutDir) {
  return path5.join(path5.dirname(canonicalOutDir), `.${path5.basename(canonicalOutDir)}${OUTPUT_LEASE_SUFFIX}`);
}
function outputLeaseFileForScan(outDirAbs) {
  const abs = path5.resolve(outDirAbs);
  let present = true;
  try {
    fs5.lstatSync(abs);
  } catch (err) {
    if (err?.code !== "ENOENT") return null;
    present = false;
  }
  let canonical;
  if (present) {
    try {
      canonical = fs5.realpathSync.native(abs);
    } catch {
      return null;
    }
  } else {
    const rest = [path5.basename(abs)];
    let ancestor = path5.dirname(abs);
    for (; ; ) {
      try {
        const real = fs5.realpathSync.native(ancestor);
        if (!fs5.statSync(real).isDirectory()) return null;
        canonical = path5.join(real, ...rest);
        break;
      } catch (err) {
        if (err?.code !== "ENOENT") return null;
        if (lstatExists(ancestor)) return null;
        const parent = path5.dirname(ancestor);
        if (parent === ancestor) return null;
        rest.unshift(path5.basename(ancestor));
        ancestor = parent;
      }
    }
  }
  if (path5.dirname(canonical) === canonical) return null;
  return outputLeaseFileOf(canonical);
}
function lstatExists(candidate) {
  try {
    fs5.lstatSync(candidate);
    return true;
  } catch {
    return false;
  }
}

// src/core/output-dir.ts
init_esm_shims();
import path6 from "path";
var IonifyOutDirConfigError = class extends Error {
  code = "IONIFY_OUT_DIR_CONFIG";
  constructor(message) {
    super(message);
    this.name = "IonifyOutDirConfigError";
  }
};
function configValue(value, key) {
  if (value === void 0 || value === null) return void 0;
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new IonifyOutDirConfigError(`[Ionify] config ${key} must be a non-empty string (got ${JSON.stringify(value)})`);
  }
  return value;
}
function resolveBuildOutDir(input) {
  const buildOutDir = configValue(input.config?.build?.outDir, "build.outDir");
  const topOutDir = configValue(input.config?.outDir, "outDir");
  const fromConfig = (value) => path6.resolve(input.projectRoot, value);
  if (typeof input.cliOutDir === "string" && input.cliOutDir.length > 0) {
    return { outDirAbs: path6.resolve(input.cwd, input.cliOutDir), source: "cli" };
  }
  if (buildOutDir !== void 0) {
    const overridden = topOutDir !== void 0 && fromConfig(topOutDir) !== fromConfig(buildOutDir) ? { source: "outDir", value: topOutDir } : void 0;
    return { outDirAbs: fromConfig(buildOutDir), source: "build.outDir", ...overridden ? { overridden } : {} };
  }
  if (topOutDir !== void 0) return { outDirAbs: fromConfig(topOutDir), source: "outDir" };
  return { outDirAbs: path6.resolve(input.cwd, "dist"), source: "default" };
}
var within = (child, parent) => {
  const rel = path6.relative(parent, child);
  return rel === "" || !rel.startsWith("..") && !path6.isAbsolute(rel);
};
function assertOutDirIsolated(resolved, roots) {
  const outDirAbs = path6.resolve(resolved.outDirAbs);
  const projectRoot = path6.resolve(roots.projectRoot);
  const ionifyDir = path6.resolve(roots.ionifyDir);
  const from = resolved.source === "cli" ? "--out-dir" : resolved.source === "default" ? "the default" : `config ${resolved.source}`;
  if (within(projectRoot, outDirAbs)) {
    throw new IonifyOutDirConfigError(
      `[Ionify] Output directory ${outDirAbs} (from ${from}) is the project root or contains it; refusing to publish over sources`
    );
  }
  if (within(outDirAbs, ionifyDir) || within(ionifyDir, outDirAbs)) {
    throw new IonifyOutDirConfigError(
      `[Ionify] Output directory ${outDirAbs} (from ${from}) overlaps the state directory ${ionifyDir}; refusing to publish`
    );
  }
}

// src/core/tailwind4-sources.ts
var import_environment_observation2 = __toESM(require_environment_observation(), 1);
var TAILWIND4_POSTCSS_PLUGIN = "@tailwindcss/postcss";
var ENGINE_STATE_SOURCE_MESSAGE = "ionify-engine-state-source";
var toPosix = (value) => value.replace(/\\+/g, "/");
function pathAtOrInside(candidate, dir) {
  const rel = path7.relative(dir, candidate);
  return rel === "" || !rel.startsWith("..") && !path7.isAbsolute(rel);
}
function engineStateDir(rootDir) {
  const fromEnv = (0, import_environment_observation2.rawEnvironment)().IONIFY_STATE_DIR;
  return path7.resolve(fromEnv && fromEnv.length > 0 ? fromEnv : path7.join(rootDir, ".ionify"));
}
function engineOutDir(rootDir) {
  const fromEnv = (0, import_environment_observation2.rawEnvironment)().IONIFY_OUT_DIR;
  return path7.resolve(fromEnv && fromEnv.length > 0 ? fromEnv : path7.join(rootDir, "dist"));
}
function publishBuildOutDirForCss(input) {
  let outDir = null;
  try {
    outDir = resolveBuildOutDir({ config: input.config, cwd: input.cwd, projectRoot: input.projectRoot }).outDirAbs;
  } catch {
    outDir = null;
  }
  if (outDir) process.env.IONIFY_OUT_DIR = outDir;
  else delete process.env.IONIFY_OUT_DIR;
  return outDir;
}
function unrecordedStateDirs(messages, rootDir) {
  if (messages.some((message) => message?.type === ENGINE_STATE_SOURCE_MESSAGE)) return [];
  const dir = engineStateDir(rootDir);
  let real = dir;
  try {
    real = fs6.realpathSync(dir);
  } catch {
    real = dir;
  }
  return real === dir ? [dir] : [dir, real];
}
var compilerMemo = /* @__PURE__ */ new Map();
function tailwind4Compiler(rootDir) {
  const key = path7.resolve(rootDir);
  if (compilerMemo.has(key)) return compilerMemo.get(key) ?? null;
  let found = null;
  try {
    const entry = createRequire4(path7.join(key, "package.json")).resolve(TAILWIND4_POSTCSS_PLUGIN);
    let dir = path7.dirname(entry);
    for (let depth = 0; depth < 8; depth++) {
      const pkgPath = path7.join(dir, "package.json");
      if (fs6.existsSync(pkgPath)) {
        const pkg = JSON.parse(fs6.readFileSync(pkgPath, "utf8"));
        if (pkg?.name === TAILWIND4_POSTCSS_PLUGIN && typeof pkg.version === "string") {
          const match = /^(\d+)\.(\d+)\.(\d+)(-)?/.exec(pkg.version);
          if (match) {
            const major = Number(match[1]);
            const minor = Number(match[2]);
            found = {
              version: pkg.version,
              negatedSources: !match[4] && (major > 4 || major === 4 && minor >= 1)
            };
          }
          break;
        }
      }
      const parent = path7.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  } catch {
    found = null;
  }
  compilerMemo.set(key, found);
  return found;
}
function engineLeaseFileInside(root, outDir) {
  const lease = outputLeaseFileForScan(outDir);
  if (!lease) return null;
  const strictly = (candidate, dir) => candidate !== dir && pathAtOrInside(candidate, dir);
  if (strictly(lease, root)) return lease;
  let realRoot = root;
  try {
    realRoot = fs6.realpathSync.native(root);
  } catch {
    return null;
  }
  return realRoot !== root && strictly(lease, realRoot) ? path7.join(root, path7.relative(realRoot, lease)) : null;
}
function tailwind4SourcePolicy(rootDir, stateDir = engineStateDir(rootDir), outDir = engineOutDir(rootDir)) {
  const compiler = tailwind4Compiler(rootDir);
  if (!compiler || !compiler.negatedSources) return null;
  const root = path7.resolve(rootDir);
  const strictlyInside = (dir) => {
    const abs = path7.resolve(dir);
    return abs !== root && pathAtOrInside(abs, root) ? abs : null;
  };
  const state = strictlyInside(stateDir);
  const out = strictlyInside(outDir);
  const lease = engineLeaseFileInside(root, path7.resolve(outDir));
  const rel = (abs) => abs ? toPosix(path7.relative(root, abs)) : "-";
  return {
    identity: `v2:state=${rel(state)}:out=${rel(out)}:lease=${rel(lease)}`,
    version: compiler.version,
    stateDir: state,
    outDir: out,
    leaseFile: lease
  };
}
var QUOTED = /(["'])((?:\\.|(?!\1).)*)\1/;
function staticPrefix(spec) {
  const at = spec.search(/[*?{[]/);
  return at === -1 ? spec : spec.slice(0, at);
}
function importSpecifier(params) {
  const text = params.trim();
  const url = /^url\(\s*(?:(["'])((?:\\.|(?!\1).)*)\1|([^)\s]+))\s*\)/i.exec(text);
  if (url) return url[2] ?? url[3] ?? null;
  const quoted = /^(["'])((?:\\.|(?!\1).)*)\1/.exec(text);
  return quoted ? quoted[2] : null;
}
function importedFile(spec, fileDir) {
  if (spec.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(spec) && !path7.isAbsolute(spec)) return null;
  const candidate = path7.resolve(fileDir, spec);
  try {
    return fs6.statSync(candidate).isFile() ? candidate : null;
  } catch {
    return null;
  }
}
function explicitSourceInside(root, fileDir, dir, postcssApi, seen = /* @__PURE__ */ new Set(), depth = 0) {
  let hit = false;
  const imports = [];
  root.walkAtRules((node) => {
    if (hit) return false;
    const name = String(node.name ?? "").toLowerCase();
    const params = String(node.params ?? "").trim();
    if (name === "source") {
      if (/^not\b/i.test(params) || /^inline\(/i.test(params)) return void 0;
      const spec = QUOTED.exec(params);
      if (spec && pathAtOrInside(path7.resolve(fileDir, staticPrefix(spec[2])), dir)) hit = true;
      return void 0;
    }
    if (name === "import" || name === "reference" || name === "tailwind") {
      const sourceRoot = /source\(\s*(["'])((?:\\.|(?!\1).)*)\1\s*\)/i.exec(params);
      if (sourceRoot && pathAtOrInside(path7.resolve(fileDir, sourceRoot[2]), dir)) {
        hit = true;
        return void 0;
      }
      if (name !== "tailwind") {
        const spec = importSpecifier(params);
        if (spec) imports.push(spec);
      }
    }
    return void 0;
  });
  if (hit) return true;
  if (depth >= 16) return false;
  for (const spec of imports) {
    const file = importedFile(spec, fileDir);
    if (!file || seen.has(file)) continue;
    seen.add(file);
    let imported;
    try {
      imported = postcssApi.parse(fs6.readFileSync(file, "utf8"), { from: file });
    } catch {
      continue;
    }
    if (explicitSourceInside(imported, path7.dirname(file), dir, postcssApi, seen, depth + 1)) return true;
  }
  return false;
}
function tailwind4SourcePlugins(policy) {
  const supplied = /* @__PURE__ */ new WeakSet();
  let first = null;
  let firstHadBefore = false;
  let firstBefore;
  return {
    supply: {
      postcssPlugin: "ionify-tailwind4-sources",
      Once(root, helpers) {
        const from = helpers?.result?.opts?.from;
        if (typeof from !== "string" || from.length === 0) return;
        const fileDir = path7.dirname(path7.resolve(from));
        const dirs = [];
        if (policy.stateDir) {
          if (explicitSourceInside(root, fileDir, policy.stateDir, helpers.postcss)) {
            helpers.result.messages.push({ type: ENGINE_STATE_SOURCE_MESSAGE, plugin: "ionify-tailwind4-sources" });
          } else {
            dirs.push(policy.stateDir);
          }
        }
        if (policy.outDir && !explicitSourceInside(root, fileDir, policy.outDir, helpers.postcss)) dirs.push(policy.outDir);
        if (policy.leaseFile && !explicitSourceInside(root, fileDir, policy.leaseFile, helpers.postcss)) dirs.push(policy.leaseFile);
        if (dirs.length === 0) return;
        first = root.first ?? null;
        firstHadBefore = !!first && Object.prototype.hasOwnProperty.call(first.raws, "before");
        firstBefore = first?.raws?.before;
        for (const dir of dirs.reverse()) {
          let rel = toPosix(path7.relative(fileDir, dir));
          if (rel === "") rel = ".";
          else if (rel !== ".." && !rel.startsWith("../")) rel = `./${rel}`;
          const node = new helpers.AtRule({ name: "source", params: `not ${JSON.stringify(rel)}` });
          supplied.add(node);
          root.prepend(node);
        }
      }
    },
    withdraw: {
      postcssPlugin: "ionify-tailwind4-sources-withdraw",
      Once(root) {
        let removed = false;
        root.walkAtRules("source", (node) => {
          if (!supplied.has(node)) return;
          node.remove();
          removed = true;
        });
        if (removed && first && first.parent === root) {
          if (firstHadBefore) first.raws.before = firstBefore;
          else delete first.raws.before;
        }
      }
    }
  };
}
function isTailwind4Plugin(plugin) {
  return !!plugin && typeof plugin === "object" && plugin.postcssPlugin === TAILWIND4_POSTCSS_PLUGIN;
}
function instantiateCreators(pipeline) {
  for (let index = 0; index < pipeline.length; index++) {
    const plugin = pipeline[index];
    if (typeof plugin === "function" && plugin.postcss === true) pipeline[index] = plugin();
  }
}
function observeTailwind4Input(pipeline, configDir) {
  const observed = { css: null };
  if (!tailwind4Compiler(configDir)) return observed;
  instantiateCreators(pipeline);
  const at = pipeline.findIndex(isTailwind4Plugin);
  if (at === -1) return observed;
  pipeline.splice(at, 0, {
    postcssPlugin: "ionify-tailwind4-input",
    Once(root) {
      observed.css = root.toString();
    }
  });
  return observed;
}
function applyTailwind4SourcePolicy(pipeline, rootDir) {
  const policy = tailwind4SourcePolicy(rootDir);
  if (!policy || !policy.stateDir && !policy.outDir && !policy.leaseFile) return false;
  instantiateCreators(pipeline);
  const at = pipeline.findIndex(isTailwind4Plugin);
  if (at === -1) return false;
  const { supply, withdraw } = tailwind4SourcePlugins(policy);
  pipeline.splice(at, 1, supply, pipeline[at], withdraw);
  return true;
}

// src/core/css-tailwind4-demand.ts
init_esm_shims();
import fs7 from "fs";
import { createRequire as createRequire5 } from "module";
import path8 from "path";
var TAILWIND4_DEMAND_VERSION = 7;
var CANDIDATE_BOUND_EXTENSIONS = /* @__PURE__ */ new Set([".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".mts", ".cts"]);
var COMPILER_LOADED_JS_RE = /@(?:plugin|config)\b/;
var extractorMemo = /* @__PURE__ */ new Map();
var candidateMemo = /* @__PURE__ */ new Map();
function packageJsonAbove(entry, name) {
  let dir = path8.dirname(entry);
  for (let depth = 0; depth < 8; depth++) {
    const pkgPath = path8.join(dir, "package.json");
    if (fs7.existsSync(pkgPath)) {
      try {
        const pkg = JSON.parse(fs7.readFileSync(pkgPath, "utf8"));
        if (pkg?.name === name && typeof pkg.version === "string") return { dir, version: pkg.version };
      } catch {
        return null;
      }
    }
    const parent = path8.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return null;
}
function tailwind4DemandExtractor(rootDir) {
  const key = path8.resolve(rootDir);
  if (extractorMemo.has(key)) return extractorMemo.get(key) ?? null;
  let found = null;
  try {
    const postcssEntry = createRequire5(path8.join(key, "package.json")).resolve(TAILWIND4_POSTCSS_PLUGIN);
    const postcssPkg = packageJsonAbove(postcssEntry, TAILWIND4_POSTCSS_PLUGIN);
    if (postcssPkg) {
      const oxideRequire = createRequire5(path8.join(postcssPkg.dir, "package.json"));
      const oxideEntry = oxideRequire.resolve("@tailwindcss/oxide");
      const oxidePkg = packageJsonAbove(oxideEntry, "@tailwindcss/oxide");
      const oxide = oxideRequire("@tailwindcss/oxide");
      if (oxidePkg && typeof oxide?.Scanner === "function") {
        const Scanner = oxide.Scanner;
        const newScanner = (sources = []) => new Scanner({ sources });
        if (typeof newScanner().scanFiles === "function") {
          found = {
            id: `tw4-demand:v${TAILWIND4_DEMAND_VERSION}|postcss@${postcssPkg.version}|oxide@${oxidePkg.version}`,
            newScanner,
            postcssDir: postcssPkg.dir
          };
        }
      }
    }
  } catch {
    found = null;
  }
  extractorMemo.set(key, found);
  return found;
}
var tailwind4DemandWriterStats = { reused: 0, extracted: 0, rerooted: 0 };
var rootSetMemo = /* @__PURE__ */ new Map();
function rootSet(roots) {
  let set = rootSetMemo.get(roots.rootsKey);
  if (!set) {
    set = new Set(roots.roots);
    rootSetMemo.set(roots.rootsKey, set);
  }
  return set;
}
var ROOT_END = /* @__PURE__ */ new Set(["-", "/", "[", "("]);
function baseHasRoot(base, roots) {
  if (base.length === 0) return false;
  if (base[0] === "[" || base[0] === "(") return true;
  if (roots.has(base)) return true;
  for (let i = 1; i < base.length; i++) {
    if (ROOT_END.has(base[i]) && roots.has(base.slice(0, i))) return true;
  }
  return false;
}
function tailwind4PossiblyEffective(candidate, roots) {
  if (candidate.startsWith("--")) return true;
  for (let start = 0; start <= candidate.length; ) {
    let base = candidate.slice(start);
    if (base.startsWith("!")) base = base.slice(1);
    if (base.endsWith("!")) base = base.slice(0, -1);
    if (baseHasRoot(base, roots)) return true;
    if (base.startsWith("-") && baseHasRoot(base.slice(1), roots)) return true;
    const next = candidate.indexOf(":", start);
    if (next < 0) break;
    start = next + 1;
  }
  return false;
}
function tailwind4SourceCandidates(extractor, content, extension) {
  return extractor.newScanner().scanFiles([{ content, extension }]);
}
function splitCandidates(raw, roots) {
  const set = rootSet(roots);
  const c = [];
  const x = [];
  for (const candidate of raw) (tailwind4PossiblyEffective(candidate, set) ? c : x).push(candidate);
  return { c, x };
}
function entryRaw(c, x) {
  return x.length === 0 ? [...c] : [...c, ...x].sort();
}
function rawCandidatesAt(extractor, abs, planHash) {
  const memoKey = `${extractor.id}\0${abs}\0${planHash}`;
  const memo = candidateMemo.get(memoKey);
  if (memo) return memo;
  let bytes;
  try {
    bytes = fs7.readFileSync(abs);
  } catch {
    return null;
  }
  if (getCacheKey(bytes) !== planHash) return null;
  let candidates;
  try {
    candidates = Array.from(new Set(tailwind4SourceCandidates(extractor, bytes.toString("utf8"), path8.extname(abs).slice(1)))).sort();
  } catch {
    return null;
  }
  candidateMemo.set(memoKey, candidates);
  return candidates;
}
function candidatesAt(extractor, roots, abs, planHash) {
  return splitAt(extractor, roots, abs, planHash)?.c ?? null;
}
function splitAt(extractor, roots, abs, planHash) {
  const raw = rawCandidatesAt(extractor, abs, planHash);
  return raw ? splitCandidates(raw, roots) : null;
}
function scannedFileCandidates(extractor, roots, abs, recorded) {
  try {
    const bytes = fs7.readFileSync(abs);
    const h = getCacheKey(bytes);
    if (recorded && recorded.h === h) {
      if (recorded.rootsKey === roots.rootsKey) return recorded;
      return { h, ...splitCandidates(entryRaw(recorded.c, recorded.x), roots) };
    }
    let found;
    if (/\.css$/i.test(abs)) {
      const pattern = path8.basename(abs);
      if (/[*?{}[\]!()\\]/.test(pattern)) return null;
      found = extractor.newScanner([{ base: path8.dirname(abs), pattern, negated: false }]).scan();
      if (getCacheKey(fs7.readFileSync(abs)) !== h) return null;
    } else {
      found = tailwind4SourceCandidates(extractor, bytes.toString("utf8"), path8.extname(abs).slice(1));
    }
    return { h, ...splitCandidates(Array.from(new Set(found)).sort(), roots) };
  } catch {
    return null;
  }
}
function currentModuleHash(abs, depId, moduleMetaById) {
  const planned = depId ? moduleMetaById.get(depId)?.hash ?? null : null;
  if (planned) return planned;
  try {
    return getCacheKey(fs7.readFileSync(abs));
  } catch {
    return null;
  }
}
var tailwind4DemandRootStats = { derived: 0, reused: 0 };
async function tailwind4DemandRoots(extractor, stylesheet, compilerInput, imports, prior, facts) {
  let tailwindVersion = null;
  try {
    const entry = createRequire5(path8.join(path8.dirname(stylesheet), "package.json")).resolve("tailwindcss");
    tailwindVersion = packageJsonAbove(entry, "tailwindcss")?.version ?? null;
  } catch {
    tailwindVersion = null;
  }
  if (!tailwindVersion) return null;
  const compiler = [extractor.id, `tailwindcss@${tailwindVersion}`];
  const closureKey = getCacheKey(
    JSON.stringify([
      ...compiler,
      path8.resolve(stylesheet),
      getCacheKey(compilerInput),
      imports.map((item) => [item.file, getCacheKey(item.bytes)]).sort((a, b) => a[0] < b[0] ? -1 : 1)
    ])
  );
  const named = (names2) => ({ rootsKey: getCacheKey(JSON.stringify([...compiler, names2])), closureKey, roots: names2 });
  if (facts) return facts.utilities.length > 0 ? named(facts.utilities) : null;
  if (prior && prior.closureKey === closureKey) {
    tailwind4DemandRootStats.reused += 1;
    return { rootsKey: prior.rootsKey, closureKey, roots: prior.roots };
  }
  try {
    const node = createRequire5(path8.join(extractor.postcssDir, "package.json"))("@tailwindcss/node");
    if (typeof node?.__unstable__loadDesignSystem !== "function") return null;
    const ds = await node.__unstable__loadDesignSystem(compilerInput, { base: path8.dirname(stylesheet) });
    const keys = ds?.utilities?.keys;
    if (typeof keys !== "function") return null;
    const roots = /* @__PURE__ */ new Set();
    for (const kind of ["static", "functional"]) for (const name of keys.call(ds.utilities, kind)) roots.add(String(name));
    if (roots.size === 0) return null;
    tailwind4DemandRootStats.derived += 1;
    return named(Array.from(roots).sort());
  } catch {
    return null;
  }
}
async function buildTailwind4DemandRecord(input) {
  if (!input.scanDeps || input.scanDeps.length === 0 || typeof input.compilerInput !== "string") return null;
  const mayLoadCode = (css) => !input.facts && COMPILER_LOADED_JS_RE.test(css);
  if (mayLoadCode(input.compilerInput)) return null;
  const extractor = tailwind4DemandExtractor(input.rootDir);
  if (!extractor) return null;
  const stylesheet = path8.resolve(input.stylesheet);
  const closureFiles = Array.from(
    new Set([stylesheet, ...input.deps.filter((dep) => /\.(?:css|scss|sass|less|styl|pcss)$/i.test(dep))].map((f) => path8.resolve(f)))
  );
  const imports = [];
  for (const file of closureFiles) {
    let bytes;
    try {
      bytes = fs7.readFileSync(file);
    } catch {
      return null;
    }
    if (mayLoadCode(bytes.toString("utf8"))) return null;
    if (file !== stylesheet) imports.push({ file, bytes });
  }
  const priorRecord = input.prior && input.prior.version === TAILWIND4_DEMAND_VERSION && input.prior.extractor === extractor.id && path8.resolve(input.prior.root) === path8.resolve(input.rootDir) ? input.prior : null;
  const roots = await tailwind4DemandRoots(extractor, stylesheet, input.compilerInput, imports, priorRecord, input.facts ?? null);
  if (!roots) return null;
  const observed = [];
  const prior = priorRecord && priorRecord.rootsKey === roots.rootsKey ? priorRecord : null;
  for (const dep of input.scanDeps) {
    const abs = path8.resolve(dep);
    if (!CANDIDATE_BOUND_EXTENSIONS.has(path8.extname(abs).toLowerCase())) continue;
    const depId = toWsModuleId(abs, input.workspaceRoot);
    if (!depId) continue;
    const planHash = input.moduleMetaById.get(depId)?.hash ?? null;
    if (!planHash) continue;
    const recorded = priorRecord?.deps[depId];
    let split;
    if (priorRecord && recorded && recorded.h === planHash) {
      const held = recordedEntry(priorRecord, recorded);
      if (prior) {
        split = held;
        tailwind4DemandWriterStats.reused += 1;
      } else {
        split = splitCandidates(entryRaw(held.c, held.x), roots);
        tailwind4DemandWriterStats.rerooted += 1;
      }
    } else {
      split = splitAt(extractor, roots, abs, planHash);
      tailwind4DemandWriterStats.extracted += 1;
    }
    if (!split) continue;
    observed.push({ id: depId, h: planHash, ...split });
  }
  if (observed.length === 0) return null;
  const candidates = indexed(observed.map((item) => item.c));
  const others = indexed(observed.map((item) => item.x));
  const deps = {};
  for (const item of observed) deps[item.id] = { h: item.h, c: candidates.indexes(item.c), x: others.indexes(item.x) };
  return {
    version: TAILWIND4_DEMAND_VERSION,
    root: path8.resolve(input.rootDir),
    extractor: extractor.id,
    rootsKey: roots.rootsKey,
    closureKey: roots.closureKey,
    roots: roots.roots,
    candidates: candidates.list,
    others: others.list,
    deps,
    ...input.facts ? { scan: scanRecord(extractor, roots, input.facts, input.scanDeps, deps, input.workspaceRoot, priorRecord) } : {}
  };
}
function indexed(sets) {
  const list = Array.from(new Set(sets.flat())).sort();
  const indexOf = new Map(list.map((candidate, index) => [candidate, index]));
  return { list, indexes: (set) => set.map((candidate) => indexOf.get(candidate)) };
}
function recordedEntry(record, entry) {
  return { c: entry.c.map((index) => record.candidates[index]), x: entry.x.map((index) => record.others[index]) };
}
function scanRecord(extractor, roots, facts, scanDeps, deps, workspaceRoot, prior) {
  const observed = [];
  let bound = 0;
  for (const abs of facts.files) {
    const depId = CANDIDATE_BOUND_EXTENSIONS.has(path8.extname(abs).toLowerCase()) ? toWsModuleId(abs, workspaceRoot) : null;
    if (depId && deps[depId]) {
      bound += 1;
      continue;
    }
    const file = scannedFileCandidates(extractor, roots, abs, recordedScanFile(prior, abs));
    if (!file) return null;
    observed.push([abs, file]);
  }
  if (bound !== Object.keys(deps).length) return null;
  const candidates = indexed(observed.map(([, file]) => file.c));
  const others = indexed(observed.map(([, file]) => file.x));
  const scannedOnly = new Set(scanDeps.map((dep) => path8.resolve(dep)));
  for (const file of facts.imports) scannedOnly.delete(path8.resolve(file));
  return {
    sources: facts.sources,
    globs: facts.globs,
    candidates: candidates.list,
    others: others.list,
    styles: observed.map(([abs]) => abs).filter((abs) => /\.css$/i.test(abs) && scannedOnly.has(abs)).sort(),
    files: Object.fromEntries(observed.map(([abs, file]) => [abs, { h: file.h, c: candidates.indexes(file.c), x: others.indexes(file.x) }]))
  };
}
function recordedScanFile(record, abs) {
  const entry = record?.scan?.files[abs];
  if (!entry) return null;
  const scan = record.scan;
  return {
    h: entry.h,
    c: entry.c.map((index) => scan.candidates[index]),
    x: entry.x.map((index) => scan.others[index]),
    rootsKey: record.rootsKey
  };
}
function scannedStylesheetCandidates(extractor, record, abs) {
  return record.scan?.styles.includes(abs) ? scannedFileCandidates(extractor, record, abs, recordedScanFile(record, abs)) : null;
}
function tailwind4ScannedStylesheetHeld(record, abs) {
  if (!record?.scan?.styles.includes(abs)) return false;
  const extractor = tailwind4DemandExtractor(record.root);
  if (!extractor || extractor.id !== record.extractor) return false;
  const current = scannedStylesheetCandidates(extractor, record, abs);
  const recorded = recordedScanFile(record, abs);
  return !!current && current.c.length === recorded.c.length && current.c.every((candidate, index) => candidate === recorded.c[index]);
}
function establishedTailwind4Scan(input) {
  const { record } = input;
  if (!record?.scan) return null;
  const extractor = tailwind4DemandExtractor(record.root);
  if (!extractor || extractor.id !== record.extractor || !input.membershipCurrent()) return null;
  const used = /* @__PURE__ */ new Set();
  const all = /* @__PURE__ */ new Set();
  const files = [];
  const take = (split) => {
    for (const candidate of split.c) {
      used.add(candidate);
      all.add(candidate);
    }
    for (const candidate of split.x) all.add(candidate);
  };
  for (const [id, bound] of Object.entries(record.deps)) {
    const abs = fromWsModuleId(id, input.workspaceRoot);
    const current = abs ? currentModuleHash(abs, id, input.moduleMetaById) : null;
    if (!abs || !current) return null;
    const split = current === bound.h ? recordedEntry(record, bound) : splitAt(extractor, record, abs, current);
    if (!split) return null;
    take(split);
    files.push(abs);
  }
  for (const abs of Object.keys(record.scan.files)) {
    const file = scannedFileCandidates(extractor, record, abs, recordedScanFile(record, abs));
    if (!file) return null;
    take(file);
    files.push(abs);
  }
  return {
    utilities: record.roots,
    sources: record.scan.sources,
    candidates: Array.from(used).sort(),
    all: Array.from(all).sort(),
    files: files.sort(),
    globs: record.scan.globs
  };
}
function readTailwind4DemandRecord(value) {
  const record = value;
  if (!record || typeof record !== "object" || record.version !== TAILWIND4_DEMAND_VERSION) return null;
  if (typeof record.root !== "string" || typeof record.extractor !== "string" || !record.deps || typeof record.deps !== "object") return null;
  if (typeof record.rootsKey !== "string" || typeof record.closureKey !== "string" || !Array.isArray(record.roots) || record.roots.length === 0) return null;
  if (!record.roots.every((root) => typeof root === "string")) return null;
  if (!Array.isArray(record.candidates) || !record.candidates.every((candidate) => typeof candidate === "string")) return null;
  if (!Array.isArray(record.others) || !record.others.every((candidate) => typeof candidate === "string")) return null;
  const within2 = (list, length) => Array.isArray(list) && list.every((index) => Number.isInteger(index) && index >= 0 && index < length);
  for (const dep of Object.values(record.deps)) {
    if (!dep || typeof dep.h !== "string") return null;
    if (!within2(dep.c, record.candidates.length) || !within2(dep.x, record.others.length)) return null;
  }
  if (record.scan) {
    const { scan } = record;
    const entries = scan.files && typeof scan.files === "object" ? Object.values(scan.files) : null;
    const complete = !!entries && Array.isArray(scan.styles) && scan.styles.every((f) => typeof f === "string" && !!scan.files[f]) && typeof scan.sources === "string" && Array.isArray(scan.globs) && Array.isArray(scan.candidates) && Array.isArray(scan.others) && scan.others.every((candidate) => typeof candidate === "string") && entries.every((f) => f && typeof f.h === "string" && within2(f.c, scan.candidates.length) && within2(f.x, scan.others.length));
    if (!complete) return null;
  }
  return record;
}
function tailwind4DemandStamp(input) {
  const { record } = input;
  const extractor = tailwind4DemandExtractor(record.root);
  if (!extractor || extractor.id !== record.extractor) return null;
  const covered = /* @__PURE__ */ new Set();
  const used = new Uint8Array(record.candidates.length);
  const added = /* @__PURE__ */ new Set();
  for (const { abs, depId } of input.deps) {
    const bound = depId ? record.deps[depId] : void 0;
    if (!depId || !bound && !record.scan?.styles.includes(abs)) continue;
    const current = currentModuleHash(abs, depId, input.moduleMetaById);
    if (!current) continue;
    if (!bound) {
      const scanned = scannedStylesheetCandidates(extractor, record, abs);
      if (scanned?.h !== current) continue;
      for (const candidate of scanned.c) added.add(candidate);
      covered.add(depId);
      continue;
    }
    if (current === bound.h) {
      for (const index of bound.c) used[index] = 1;
    } else {
      const candidates = candidatesAt(extractor, record, abs, current);
      if (!candidates) continue;
      for (const candidate of candidates) added.add(candidate);
    }
    covered.add(depId);
  }
  if (covered.size === 0) return null;
  for (let index = 0; index < used.length; index++) if (used[index]) added.add(record.candidates[index]);
  return {
    entry: `tw4:${record.extractor}:${record.rootsKey}:${getCacheKey(Array.from(added).sort().join("\n"))}`,
    covered
  };
}
function tailwind4DemandGrew(record, moduleMetaById) {
  const moved = [];
  for (const [id, bound] of Object.entries(record.deps)) {
    const planned = moduleMetaById.get(id);
    if (planned?.hash && planned.hash !== bound.h) moved.push({ abs: path8.resolve(planned.fsPath), hash: planned.hash });
  }
  if (moved.length === 0) return false;
  const extractor = tailwind4DemandExtractor(record.root);
  if (!extractor || extractor.id !== record.extractor) return false;
  const recorded = new Set(record.candidates);
  return moved.some(({ abs, hash }) => candidatesAt(extractor, record, abs, hash)?.some((c) => !recorded.has(c)) === true);
}

// src/core/css-cas-proof.ts
var import_css_dir_glob = __toESM(require_css_dir_glob(), 1);
var import_preprocessor_resolution = __toESM(require_preprocessor_resolution(), 1);
var CSS_DIR_DEPENDENCY_MAX_FILES = 5e3;
var TAILWIND4_DIR_MAX_FILES = 1e5;
var CSS_DIR_DEPENDENCY_SKIP = /* @__PURE__ */ new Set(["node_modules", ".git", ".ionify", "dist"]);
var TAILWIND4_IGNORE_FILES = [".gitignore", ".ignore"];
function walkCssDirDependency(dir, glob) {
  const files = [];
  const dirs = [];
  const root = path9.resolve(dir);
  let stat;
  try {
    stat = fs8.statSync(root, { throwIfNoEntry: false });
  } catch {
    stat = void 0;
  }
  if (!stat) return { files, dirs, capped: false };
  if (!stat.isDirectory()) return { files: stat.isFile() ? [root] : files, dirs, capped: false };
  const re = (0, import_css_dir_glob.cssDirDependencyGlobRegExp)(glob && glob.trim() ? glob : "**/*");
  let capped = false;
  const visit = (current, prefix) => {
    if (capped) return;
    dirs.push(current);
    let entries;
    try {
      entries = fs8.readdirSync(current, { withFileTypes: true });
    } catch {
      return;
    }
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      if (files.length >= CSS_DIR_DEPENDENCY_MAX_FILES) {
        capped = true;
        return;
      }
      if (CSS_DIR_DEPENDENCY_SKIP.has(entry.name)) continue;
      const abs = path9.join(current, entry.name);
      if (entry.isDirectory()) {
        visit(abs, `${prefix}${entry.name}/`);
        continue;
      }
      if (!entry.isFile()) continue;
      if (re.test(`${prefix}${entry.name}`.replace(/\\+/g, "/"))) files.push(abs);
    }
  };
  visit(root, "");
  return { files, dirs, capped };
}
function dirIdentity(stat) {
  return `${stat.dev}:${stat.ino}:${stat.mtimeMs}:${stat.ctimeMs}`;
}
function engineWrites() {
  const root = process.cwd();
  const outDir = engineOutDir(root);
  const lease = engineLeaseFileInside(root, outDir);
  return /* @__PURE__ */ new Set([engineStateDir(root), outDir, ...lease ? [lease] : []]);
}
function scannedEntryKind(entry, abs) {
  if (entry.isDirectory()) return "dir";
  if (entry.isFile()) return "file";
  if (!entry.isSymbolicLink()) return null;
  try {
    const target = fs8.statSync(abs, { throwIfNoEntry: false });
    return target?.isDirectory() ? "dir" : target?.isFile() ? "file" : null;
  } catch {
    return null;
  }
}
function observeTailwind4Dir(dir, glob) {
  const own = engineWrites();
  const root = path9.resolve(dir);
  if (glob !== "*") {
    const re = (0, import_css_dir_glob.cssDirDependencyGlobRegExp)(glob && glob.trim() ? glob : "**/*");
    const names3 = [];
    const ignoreFiles2 = [];
    const dirs = [];
    let seen = 0;
    const visit = (current, prefix, above) => {
      let entries;
      let real;
      try {
        real = above.length === 0 || fs8.lstatSync(current).isSymbolicLink() ? fs8.realpathSync(current) : path9.join(above[above.length - 1], path9.basename(current));
        if (above.includes(real)) return;
        entries = fs8.readdirSync(current, { withFileTypes: true });
      } catch {
        return;
      }
      dirs.push(current);
      for (const entry of entries) {
        if (seen >= TAILWIND4_DIR_MAX_FILES) return;
        const { name } = entry;
        const abs = `${current}${path9.sep}${name}`;
        if (name !== "dist" && CSS_DIR_DEPENDENCY_SKIP.has(name) || own.has(abs)) continue;
        const kind = scannedEntryKind(entry, abs);
        if (kind === "dir") visit(abs, `${prefix}${name}/`, [...above, real]);
        if (kind !== "file") continue;
        seen += 1;
        if (TAILWIND4_IGNORE_FILES.includes(name)) ignoreFiles2.push(abs);
        if (re.test(prefix + name)) names3.push(prefix + name);
      }
    };
    let stat;
    try {
      stat = fs8.statSync(root, { throwIfNoEntry: false });
    } catch {
      stat = void 0;
    }
    if (stat?.isDirectory()) visit(root, "", []);
    else if (stat?.isFile()) names3.push(path9.basename(root));
    ignoreFiles2.sort();
    return { names: [...names3.sort(), "", ...ignoreFiles2], dirs, capped: seen >= TAILWIND4_DIR_MAX_FILES, ignoreFiles: ignoreFiles2 };
  }
  const names2 = [];
  try {
    for (const entry of fs8.readdirSync(root, { withFileTypes: true })) {
      if (entry.name === ".ionify" || own.has(path9.join(root, entry.name))) continue;
      names2.push(scannedEntryKind(entry, path9.join(root, entry.name)) === "dir" ? `${entry.name}/` : entry.name);
    }
  } catch {
    names2.length = 0;
  }
  const ignoreFiles = [];
  for (let current = root; ; current = path9.dirname(current)) {
    for (const name of TAILWIND4_IGNORE_FILES) ignoreFiles.push(path9.join(current, name));
    ignoreFiles.push(path9.join(current, ".git", "info", "exclude"));
    if (path9.dirname(current) === current) break;
  }
  return { names: names2.sort(), dirs: fs8.existsSync(root) ? [root] : [], capped: false, ignoreFiles };
}
function ignoreFileHash(file) {
  try {
    return getCacheKey(fs8.readFileSync(file));
  } catch {
    return "missing";
  }
}
function proveCssDirDependency(dependency) {
  if (dependency.glob === import_preprocessor_resolution.UNOBSERVED_DIR_GLOB) {
    return { kind: "dir", dir: path9.resolve(dependency.dir), glob: dependency.glob, dirs: {}, filesHash: "", capped: true };
  }
  const tailwind4 = dependency.tailwind4 === true ? observeTailwind4Dir(dependency.dir, dependency.glob) : null;
  const walked = tailwind4 ? { files: tailwind4.names, dirs: tailwind4.dirs, capped: tailwind4.capped } : walkCssDirDependency(dependency.dir, dependency.glob);
  const dirs = {};
  for (const dir of walked.dirs) {
    try {
      dirs[dir] = dirIdentity(fs8.statSync(dir));
    } catch {
      dirs[dir] = "missing";
    }
  }
  return {
    kind: "dir",
    dir: path9.resolve(dependency.dir),
    glob: dependency.glob,
    dirs,
    filesHash: getCacheKey(walked.files.join("\n")),
    capped: walked.capped,
    ...tailwind4 ? { tailwind4: true, ignores: Object.fromEntries(tailwind4.ignoreFiles.map((file) => [file, ignoreFileHash(file)])) } : {}
  };
}
function isCssCasDirProof(proof) {
  return proof.kind === "dir";
}
function cssDirProofUnmoved(proof) {
  for (const [dir, key] of Object.entries(proof.dirs)) {
    let stat;
    try {
      stat = fs8.statSync(dir, { throwIfNoEntry: false });
    } catch {
      stat = void 0;
    }
    if (!stat || !stat.isDirectory() || dirIdentity(stat) !== key) return false;
  }
  return Object.keys(proof.dirs).length > 0;
}
function currentCssDirProof(proof) {
  if (proof.capped) return null;
  if (Object.entries(proof.ignores ?? {}).some(([file, hash]) => ignoreFileHash(file) !== hash)) return null;
  if (cssDirProofUnmoved(proof)) return proof;
  if (proof.tailwind4) {
    const observed = proveCssDirDependency(proof);
    return !observed.capped && observed.filesHash === proof.filesHash ? observed : null;
  }
  const walked = walkCssDirDependency(proof.dir, proof.glob);
  return !walked.capped && getCacheKey(walked.files.join("\n")) === proof.filesHash ? proof : null;
}
function cssDirProofCurrent(proof) {
  return currentCssDirProof(proof) !== null;
}
function dirProofsHeldSince(proofs, since) {
  const own = new Set([...engineWrites()].map((write) => path9.dirname(path9.resolve(write))));
  for (const proof of proofs) {
    if (!isCssCasDirProof(proof)) continue;
    for (const [dir, identity] of Object.entries(proof.dirs)) {
      if (own.has(path9.resolve(dir))) continue;
      const parts = identity.split(":");
      if (parts.length < 4) return false;
      if (!(Math.max(Number(parts[parts.length - 2]), Number(parts[parts.length - 1])) < since)) return false;
    }
  }
  return true;
}
var POSTCSS_CONFIG_SEARCH_PLACES = [
  "package.json",
  ".postcssrc",
  ".postcssrc.json",
  ".postcssrc.yaml",
  ".postcssrc.yml",
  ".postcssrc.ts",
  ".postcssrc.cts",
  ".postcssrc.js",
  ".postcssrc.cjs",
  ".postcssrc.mjs",
  "postcss.config.ts",
  "postcss.config.cts",
  "postcss.config.js",
  "postcss.config.cjs",
  "postcss.config.mjs"
];
function postcssConfigDiscovery(rootDir) {
  const stopDir = os.homedir();
  const files = [];
  let dir = path9.resolve(rootDir);
  while (true) {
    for (const place of POSTCSS_CONFIG_SEARCH_PLACES) {
      const file = path9.join(dir, place);
      files.push(file);
      let content;
      try {
        if (!fs8.statSync(file, { throwIfNoEntry: false })?.isFile()) continue;
        content = fs8.readFileSync(file, "utf8");
      } catch {
        continue;
      }
      if (place === "package.json") {
        try {
          if (JSON.parse(content)?.postcss == null) continue;
        } catch {
        }
        return { files, selected: file };
      }
      if (content.trim() !== "") return { files, selected: file };
    }
    const parent = path9.dirname(dir) || path9.sep;
    if (dir === stopDir || dir === parent) return { files, selected: null };
    dir = parent;
  }
}
var CSS_TARGET_VARIABLES = ["BROWSERSLIST", "BROWSERSLIST_CONFIG", "BROWSERSLIST_ENV", "AUTOPREFIXER_GRID"];
function postcssConfigEffect(rootDir, stateDir, onMeasured) {
  const environment = Object.fromEntries(
    CSS_TARGET_VARIABLES.filter((name) => process.env[name]).map((name) => [name, process.env[name]])
  );
  const configuredTargets = process.env.BROWSERSLIST_CONFIG ? [path9.resolve(process.env.BROWSERSLIST_CONFIG)] : [];
  const observe = (selected2, content) => {
    const modules = selected2 && path9.basename(selected2) !== "package.json" ? relativeModuleClosure(selected2) : [];
    const sources = [];
    for (const file of selected2 ? modules.length > 0 ? modules : [selected2] : []) {
      let source;
      try {
        source = fs8.readFileSync(file, "utf8");
      } catch {
        sources.push({ unreadable: path9.basename(file) });
        continue;
      }
      if (path9.basename(file) !== "package.json") {
        sources.push(normalizeConfigSource(file, source));
        continue;
      }
      try {
        sources.push({ json: JSON.parse(source).postcss });
      } catch {
        sources.push({ raw: source });
      }
    }
    const targets = browserslistTargets(rootDir);
    const seeds = enginePostcssSeeds();
    const named = (value, from) => {
      for (const name of packageWords(JSON.stringify(value ?? null))) {
        seeds.push({ from, name, speculative: true, trusted: name === "tailwindcss" || name.startsWith("@tailwindcss/") });
      }
    };
    if (selected2) named(sources, selected2);
    if (targets.value) named(targets.value, rootDir);
    const closure = installedCompilerClosure(seeds, { content, changeTime: content && onMeasured !== void 0 });
    return { modules, sources, targets, closure, browserslist: closure.packages.has("browserslist") };
  };
  let selected = null;
  const key = postcssConfigEffectKey(rootDir, environment);
  const effect = resolveConfigEffect({
    stateDir,
    key,
    environment: { compiler: (0, import_environment_observation3.compilerPackages)(rootDir) },
    discover: () => {
      const discovery = postcssConfigDiscovery(rootDir);
      selected = discovery.selected;
      const { modules, targets, closure, browserslist } = observe(selected, false);
      return Array.from(
        /* @__PURE__ */ new Set([
          ...discovery.files,
          ...modules,
          ...installationInputs(rootDir),
          ...closure.inputs,
          ...browserslist ? [...targets.files, ...configuredTargets] : []
        ])
      );
    },
    measure: () => {
      const { modules, sources, targets, closure, browserslist } = observe(selected, true);
      onMeasured?.({ changedAt: closure.changedAt, modules });
      return {
        postcss: selected ? sources : "none",
        environment: compilerEnvironmentValue(closure, rootDir),
        ...browserslist ? { targets: targets.value, variables: environment, configured: configuredTargets.map((file) => proveFile(file)?.hash ?? null) } : {}
      };
    }
  });
  return { identity: effect.identity, inputs: effect.inputs, environment: effect.environment, key };
}
function postcssConfigEffectKey(rootDir, environment) {
  return `postcss:v4:${path9.resolve(rootDir)}${Object.keys(environment).length > 0 ? `:${JSON.stringify(environment)}` : ""}`;
}
function postcssChainCandidates(rootDir) {
  return [
    ...postcssConfigDiscovery(rootDir).files,
    ...installationInputs(rootDir),
    ...browserslistTargets(rootDir).files,
    ...process.env.BROWSERSLIST_CONFIG ? [path9.resolve(process.env.BROWSERSLIST_CONFIG)] : []
  ];
}
var absentFiles = (files) => files.filter((file) => !fs8.statSync(file, { throwIfNoEntry: false })?.isFile());
function postcssChainLoadStart(rootDir) {
  const { selected } = postcssConfigDiscovery(rootDir);
  return {
    absent: absentFiles(postcssChainCandidates(rootDir)),
    modules: selected && path9.basename(selected) !== "package.json" ? relativeModuleClosure(selected) : [],
    since: Date.now()
  };
}
function measurePostcssChain(rootDir, stateDir) {
  let measured = null;
  const effect = postcssConfigEffect(rootDir, stateDir, (value) => measured = value);
  if (!measured) return null;
  const { changedAt, modules } = measured;
  const absent = absentFiles(effect.inputs);
  return {
    identity: effect.identity,
    changedAt: Math.max(changedAt, newestChange(effect.inputs, (file) => fs8.statSync(file, { throwIfNoEntry: false }))),
    absent,
    modules
  };
}
function postcssChainLoadedUnder(load, measured) {
  const absent = new Set(load.absent);
  return measured.changedAt < load.since && measured.absent.every((file) => absent.has(file)) && JSON.stringify([...load.modules].sort()) === JSON.stringify([...measured.modules].sort());
}
function inputsUnchangedSince(inputs, since) {
  const places = new Set(inputs);
  for (const input of inputs) {
    let directory = path9.dirname(input);
    while (!fs8.existsSync(directory) && path9.dirname(directory) !== directory) directory = path9.dirname(directory);
    places.add(directory);
  }
  return newestChange(places, (file) => fs8.statSync(file, { throwIfNoEntry: false })) < since;
}
function readSnapshotStart() {
  const now = Date.now();
  let next = Date.now();
  while (next <= now) next = Date.now();
  return next;
}
function readFilesUnchangedSince(files, since) {
  const places = /* @__PURE__ */ new Set();
  for (const file of files) {
    if (!file) continue;
    if (fs8.existsSync(file)) {
      places.add(file);
      continue;
    }
    let directory = path9.dirname(file);
    while (!fs8.existsSync(directory) && path9.dirname(directory) !== directory) directory = path9.dirname(directory);
    places.add(directory);
  }
  return newestChange(places, (file) => fs8.statSync(file, { throwIfNoEntry: false })) < since;
}
var effectRefresh = /* @__PURE__ */ new WeakMap();
function cssConfigEffect(rootDir, stateDir) {
  const postcss = postcssConfigEffect(rootDir, stateDir);
  const effect = {
    identity: postcss.identity,
    inputs: postcss.inputs,
    tailwind: tailwindDemandOracle(rootDir, stateDir)?.recipe ?? null,
    tailwind4Sources: tailwind4SourcePolicy(rootDir, stateDir)?.identity ?? null,
    environment: postcss.environment
  };
  effectRefresh.set(effect, (read) => {
    noteConfigEnvironment(stateDir, postcss.key, read);
    const fresh = cssConfigEffect(rootDir, stateDir);
    Object.assign(effect, fresh);
    effectRefresh.set(effect, effectRefresh.get(fresh));
  });
  return effect;
}
function cssConfigEffectIdentity(effect, tailwindCompiled, compileEnvironment) {
  let unbound = null;
  if (compileEnvironment && !environmentCovers(effect.environment, compileEnvironment)) {
    effectRefresh.get(effect)?.(compileEnvironment);
    if (!environmentCovers(effect.environment, compileEnvironment)) unbound = environmentDigest(compileEnvironment);
  }
  const bound = unbound ? `${effect.identity}|env:${unbound}` : effect.identity;
  const identity = tailwindCompiled && effect.tailwind ? `${bound}|tailwind:${effect.tailwind}` : bound;
  return effect.tailwind4Sources ? `${identity}|tailwind4-sources:${effect.tailwind4Sources}` : identity;
}
function cssMetaTailwindCompiled(tailwindGraphContent) {
  return tailwindGraphContent?.tailwindCompiled === true || tailwindGraphContent?.enabled === true;
}
function postcssConfigRecordId(rootDir, configFile) {
  if (typeof configFile !== "string" || configFile.length === 0) return null;
  const abs = path9.resolve(configFile);
  const rel = path9.relative(rootDir, abs).replace(/\\+/g, "/");
  return rel && !rel.startsWith("../") ? rel : path9.basename(abs);
}
function preprocessedStylesheet(filePath) {
  const ext = path9.extname(filePath.split("?")[0].split("#")[0]).toLowerCase();
  return ext === ".scss" || ext === ".sass" || ext === ".less" || ext === ".styl" || ext === ".stylus";
}
var unloadedChainPipelineHashCache = /* @__PURE__ */ new Map();
function unloadedChainPipelineHashes(modulesOptions) {
  const options = modulesOptions;
  const moduleNormalizations = [null];
  if (options) {
    const localsConvention = typeof options.localsConvention === "string" ? options.localsConvention : null;
    const scoped = options.generateScopedName;
    const scopedForms = typeof scoped === "string" ? [scoped] : typeof scoped === "function" ? [{ callableSource: Function.prototype.toString.call(scoped) }, "function"] : [null];
    for (const generateScopedName of scopedForms) moduleNormalizations.push({ localsConvention, generateScopedName });
  }
  const cacheKey = JSON.stringify(moduleNormalizations);
  const cached = unloadedChainPipelineHashCache.get(cacheKey);
  if (cached) return cached;
  const hashes = /* @__PURE__ */ new Set();
  for (const modules of [0, 1]) {
    for (const normalized of modules ? moduleNormalizations : [null]) {
      const payload = JSON.stringify({
        schema: "ionify:css-pipeline:v1",
        configFile: null,
        configFileHash: null,
        pluginNames: [],
        options: { map: null },
        modules,
        modulesOptions: normalized
      });
      hashes.add(getCacheKey(payload));
      hashes.add(crypto2.createHash("sha256").update(payload).digest("hex"));
    }
  }
  unloadedChainPipelineHashCache.set(cacheKey, hashes);
  return hashes;
}
function cssMetaConcealsUnloadedPostcssConfig(meta, filePath, modulesOptions, declaredConfig) {
  if (typeof meta.postcssConfig === "string") return false;
  if (declaredConfig() === null) return false;
  if (meta.postcssConfig === null) return true;
  if (preprocessedStylesheet(filePath)) return true;
  return typeof meta.pipelineHash === "string" && unloadedChainPipelineHashes(modulesOptions).has(meta.pipelineHash);
}
function cssArtifactProofDeps(depsAbs, configInputs) {
  const owned = new Set(configInputs.map((file) => path9.resolve(file)));
  return Array.from(new Set(depsAbs.map((dep) => path9.resolve(dep)))).filter((dep) => !owned.has(dep));
}
function cssArtifactRecipeHash(parts) {
  return getCacheKey(
    `css:v5:${parts.id}:${parts.baseHash}:${parts.pipelineHash}:${parts.depsStampHash}:${parts.modules ? 1 : 0}:${parts.tailwindStamp}:${parts.configEffect}`
  );
}
function computeDepsContentStampHash(depsAbs, moduleMetaById, workspaceRoot, demand) {
  if (!depsAbs.length) return "0";
  const entries = [];
  const deps = depsAbs.map((depAbs) => {
    const abs = path9.resolve(depAbs);
    return { abs, depId: toWsModuleId(abs, workspaceRoot) };
  });
  const demandStamp = demand ? tailwind4DemandStamp({ record: demand, deps, moduleMetaById }) : null;
  if (demandStamp) entries.push(demandStamp.entry);
  for (const { abs, depId } of deps) {
    if (depId && demandStamp?.covered.has(depId)) continue;
    let hash = depId ? moduleMetaById.get(depId)?.hash ?? null : null;
    if (!hash) {
      try {
        hash = getCacheKey(fs8.readFileSync(abs));
      } catch {
        hash = "missing";
      }
    }
    entries.push(`${depId ?? abs.replace(/\\+/g, "/")}:${hash}`);
  }
  entries.sort();
  return getCacheKey(entries.join("|"));
}
function withTailwind4DetectionRoots(dirDeps) {
  const all = dirDeps.filter((dependency) => dependency && typeof dependency.dir === "string" && dependency.dir.length > 0);
  for (const dependency of [...all]) {
    if (dependency.tailwind4 !== true || dependency.glob === "*") continue;
    all.push({ dir: path9.dirname(path9.resolve(dependency.dir)), glob: "*", tailwind4: true });
  }
  return all;
}
function buildCssCasDepProof(depsAbs, moduleMetaById, workspaceRoot, dirDeps, established) {
  const proofs = [];
  const seenDirs = /* @__PURE__ */ new Set();
  const keyOf = (dependency) => `${path9.resolve(dependency.dir)}\0${dependency.glob ?? ""}\0${dependency.tailwind4 === true ? "tw4" : ""}`;
  const known = new Map((established ?? []).filter(isCssCasDirProof).map((proof) => [keyOf(proof), proof]));
  for (const dependency of withTailwind4DetectionRoots(dirDeps ?? [])) {
    const key = keyOf(dependency);
    if (seenDirs.has(key)) continue;
    seenDirs.add(key);
    proofs.push(known.get(key) ?? proveCssDirDependency(dependency));
  }
  const seen = /* @__PURE__ */ new Set();
  for (const depAbs of depsAbs) {
    const abs = path9.resolve(depAbs);
    if (seen.has(abs)) continue;
    seen.add(abs);
    const depId = toWsModuleId(abs, workspaceRoot);
    if (depId && moduleMetaById.has(depId)) continue;
    const proof = proveFile(abs);
    if (proof) proofs.push(proof);
  }
  const sortKey = (proof) => isCssCasDirProof(proof) ? `\0dir:${proof.dir}\0${proof.glob ?? ""}` : proof.filePath;
  return proofs.sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
}
var STYLESHEET_FILE_RE = /\.(?:css|scss|sass|less|styl|stylus|pcss|postcss)$/i;
function buildCssStylesheetDepProof(depsAbs, moduleMetaById, workspaceRoot) {
  const proofs = [];
  for (const abs of new Set(depsAbs.map((dep) => path9.resolve(dep)))) {
    if (!STYLESHEET_FILE_RE.test(abs)) continue;
    const depId = toWsModuleId(abs, workspaceRoot);
    if (!depId || !moduleMetaById.has(depId)) continue;
    const proof = proveFile(abs);
    if (proof) proofs.push(proof);
  }
  return proofs.sort((a, b) => a.filePath.localeCompare(b.filePath));
}
function cssRecordedInputsCurrent(meta) {
  if (!cssDepProofIsCurrent(meta.depsProof)) return false;
  const stylesheets = (meta.deps ?? []).filter((dep) => STYLESHEET_FILE_RE.test(dep));
  if (stylesheets.length === 0) return true;
  const recorded = meta.stylesheetDepsProof ?? [];
  const moved = recorded.filter((proof) => !cssDepProofIsCurrent([proof]));
  if (moved.length > 0) {
    const demand = readTailwind4DemandRecord(meta.tailwind4Demand);
    if (!moved.every((proof) => !isCssCasDirProof(proof) && tailwind4ScannedStylesheetHeld(demand, path9.resolve(proof.filePath)))) return false;
  }
  const proven = /* @__PURE__ */ new Set();
  for (const proof of [...meta.depsProof, ...recorded]) if (!isCssCasDirProof(proof)) proven.add(path9.resolve(proof.filePath));
  return stylesheets.every((dep) => proven.has(path9.resolve(dep)));
}
function cssDirMembershipCurrent(depsProof) {
  return !Array.isArray(depsProof) || depsProof.every((proof) => !isCssCasDirProof(proof) || cssDirProofCurrent(proof));
}
function cssDepProofIsCurrent(depsProof) {
  return Array.isArray(depsProof) && depsProof.every((proof) => isCssCasDirProof(proof) ? cssDirProofCurrent(proof) : fileProofContentCurrent(proof));
}

// src/core/loaders/css-demand-tailwind.ts
var passControlByOracle = /* @__PURE__ */ new WeakMap();
var TAILWIND_DEMAND_PASS_ATTEMPTS = 3;
var TailwindDemandPassUnstableError = class extends Error {
  constructor(rootDir) {
    super(
      `CSS demand: the Tailwind config effect for ${rootDir} changed during ${TAILWIND_DEMAND_PASS_ATTEMPTS} consecutive demand passes; refusing to bind demand facts to a moving config`
    );
    this.name = "TailwindDemandPassUnstableError";
  }
};
var passStats = { passes: 0, redone: 0, proofs: 0, rootNegatives: 0 };
var TAILWIND3_CANDIDATE_ROOTS_VERSION = 1;
var configLoadedModules = /* @__PURE__ */ new Map();
function tailwind3CandidateRootsPath(stateDir, recipe) {
  const key = crypto3.createHash("sha256").update(`tw3-candidate-roots:v${TAILWIND3_CANDIDATE_ROOTS_VERSION}\0${recipe}`).digest("hex");
  return path10.join(stateDir, "css-demand", "tw3-roots", `${key}.json`);
}
function candidateRootsDigest(recipe, separator, prefix, keys) {
  return crypto3.createHash("sha256").update(JSON.stringify([TAILWIND3_CANDIDATE_ROOTS_VERSION, recipe, separator, prefix, keys])).digest("hex");
}
function writeTailwind3CandidateRoots(stateDir, recipe, context) {
  const map = context?.candidateRuleMap;
  const separator = context?.tailwindConfig?.separator;
  const prefix = context?.tailwindConfig?.prefix;
  if (!(map instanceof Map) || typeof separator !== "string" || typeof prefix !== "string") return;
  const keys = Array.from(map.keys()).filter((key) => typeof key === "string").sort();
  const file = tailwind3CandidateRootsPath(stateDir, recipe);
  const digest = candidateRootsDigest(recipe, separator, prefix, keys);
  try {
    const existing = JSON.parse(fs9.readFileSync(file, "utf8"));
    if (existing?.digest === digest) return;
  } catch {
  }
  try {
    fs9.mkdirSync(path10.dirname(file), { recursive: true });
    const tmp = `${file}.${process.pid}.${crypto3.randomBytes(4).toString("hex")}.tmp`;
    fs9.writeFileSync(tmp, JSON.stringify({ version: TAILWIND3_CANDIDATE_ROOTS_VERSION, recipe, separator, prefix, keys, digest }));
    fs9.renameSync(tmp, file);
  } catch {
  }
}
function readTailwind3CandidateRoots(stateDir, recipe) {
  let raw;
  try {
    raw = JSON.parse(fs9.readFileSync(tailwind3CandidateRootsPath(stateDir, recipe), "utf8"));
  } catch {
    return null;
  }
  if (raw?.version !== TAILWIND3_CANDIDATE_ROOTS_VERSION || raw.recipe !== recipe || typeof raw.separator !== "string" || typeof raw.prefix !== "string" || !Array.isArray(raw.keys) || !raw.keys.every((key) => typeof key === "string") || raw.digest !== candidateRootsDigest(recipe, raw.separator, raw.prefix, raw.keys)) {
    return null;
  }
  return { keys: new Set(raw.keys), separator: raw.separator, prefix: raw.prefix };
}
function tailwind3CandidateProvablyRuleless(candidate, roots) {
  if (roots.separator.length !== 1) return false;
  if (/[\\()[\]{}]/.test(candidate)) return false;
  const parts = candidate.split(roots.separator);
  let classCandidate = parts[parts.length - 1];
  if (classCandidate.startsWith("!")) classCandidate = classCandidate.slice(1);
  if (classCandidate.length === 0) return false;
  const lookups = [classCandidate];
  const prefix = roots.prefix;
  if (classCandidate[prefix.length] === "-" && (classCandidate.startsWith(prefix) || classCandidate.startsWith(`-${prefix}`))) {
    lookups.push(prefix + classCandidate.slice(prefix.length + 1));
  }
  for (const lookup of lookups) {
    if (roots.keys.has(lookup)) return false;
    for (let index = 1; index < lookup.length; index += 1) {
      const char = lookup[index];
      if ((char === "-" || char === "/") && roots.keys.has(lookup.slice(0, index))) return false;
    }
  }
  return true;
}
function tailwindDemandPassStats() {
  return { ...passStats };
}
function withTailwindDemandPass(rootDir, stateDir, run) {
  const oracle = tailwindDemandOracle(rootDir, stateDir);
  const control = oracle ? passControlByOracle.get(oracle) : void 0;
  if (!oracle || !control || control.pinned()) return run(oracle);
  for (let attempt = 0; attempt < TAILWIND_DEMAND_PASS_ATTEMPTS; attempt++) {
    control.begin();
    passStats.passes += 1;
    let result;
    let ended;
    try {
      result = run(oracle);
    } finally {
      ended = control.end();
    }
    if (!ended.observed || ended.recipe === null || control.prove() === ended.recipe) return result;
    passStats.redone += 1;
  }
  throw new TailwindDemandPassUnstableError(rootDir);
}
async function withTailwindDemandPassAsync(rootDir, stateDir, run) {
  const oracle = tailwindDemandOracle(rootDir, stateDir);
  const control = oracle ? passControlByOracle.get(oracle) : void 0;
  if (!oracle || !control) return run(oracle, null);
  if (control.pinned()) return run(oracle, oracle.recipe);
  for (let attempt = 0; attempt < TAILWIND_DEMAND_PASS_ATTEMPTS; attempt++) {
    control.begin();
    passStats.passes += 1;
    let result;
    let ended;
    try {
      result = await run(oracle, oracle.recipe);
    } finally {
      ended = control.end();
    }
    if (!ended.observed || ended.recipe === null || control.prove() === ended.recipe) return result;
    passStats.redone += 1;
  }
  throw new TailwindDemandPassUnstableError(rootDir);
}
function pinTailwindDemandOracle(rootDir, stateDir) {
  const oracle = tailwindDemandOracle(rootDir, stateDir);
  const control = oracle ? passControlByOracle.get(oracle) : void 0;
  if (!oracle || !control) return null;
  if (!control.pinned()) control.begin();
  return { oracle, recipe: oracle.recipe };
}
function markTailwindDemandPassObserved(oracle) {
  passObservedByOracle.get(oracle)?.();
}
var passObservedByOracle = /* @__PURE__ */ new WeakMap();
function admitTailwindDemandRules(oracle, recipe, entries) {
  return passControlByOracle.get(oracle)?.admitRules(recipe, entries) ?? false;
}
function admittedProjection(value) {
  if (!value || typeof value !== "object") return null;
  const candidate = value;
  return typeof candidate.separator === "string" && typeof candidate.prefix === "string" && typeof candidate.customExtract === "boolean" && typeof candidate.customTransform === "boolean" ? { separator: candidate.separator, prefix: candidate.prefix, customExtract: candidate.customExtract, customTransform: candidate.customTransform } : null;
}
var TAILWIND_CONFIG_CANDIDATES = [
  "tailwind.config.js",
  "tailwind.config.cjs",
  "tailwind.config.mjs",
  "tailwind.config.ts",
  "tailwind.config.cts",
  "tailwind.config.mts"
];
var oraclesByRoot = /* @__PURE__ */ new Map();
function readRawPostcssPlugins(configFile) {
  if (!configFile) return { state: "none" };
  const base = path10.basename(configFile);
  const ext = path10.extname(base);
  let config;
  try {
    if (base === "package.json") {
      config = JSON.parse(fs9.readFileSync(configFile, "utf8")).postcss;
    } else if (ext === ".json" || base === ".postcssrc") {
      config = JSON.parse(fs9.readFileSync(configFile, "utf8"));
    } else if (ext === ".mjs" || ext === ".js" && nearestPackageType(configFile) === "module") {
      return { state: "unavailable", reason: "esm-config" };
    } else if (ext === ".js" || ext === ".cjs") {
      const req = createRequire6(configFile);
      delete req.cache[req.resolve(configFile)];
      const loaded = req(configFile);
      config = loaded && (loaded.__esModule || Object.prototype.hasOwnProperty.call(loaded, "default")) && loaded.default !== void 0 ? loaded.default : loaded;
    } else {
      return { state: "unavailable", reason: `unsupported-config-format:${ext || base}` };
    }
  } catch (err) {
    return { state: "unavailable", reason: `unreadable-config:${String(err instanceof Error ? err.message : err).split("\n")[0]}` };
  }
  if (typeof config === "function") {
    try {
      config = config({ cwd: process.cwd(), env: process.env.NODE_ENV });
    } catch (err) {
      return { state: "unavailable", reason: `config-function-threw:${String(err instanceof Error ? err.message : err).split("\n")[0]}` };
    }
  }
  const plugins = config && typeof config === "object" ? config.plugins : void 0;
  if (Array.isArray(plugins)) return { state: "array" };
  if (plugins === void 0 || plugins === null) return { state: "object", plugins: {}, keys: [] };
  if (typeof plugins !== "object") return { state: "unavailable", reason: "plugins-not-object" };
  const record = plugins;
  return { state: "object", plugins: record, keys: Object.keys(record).filter((key) => key && record[key] !== false) };
}
function nearestPackageType(file) {
  let dir = path10.dirname(file);
  while (true) {
    try {
      return String(JSON.parse(fs9.readFileSync(path10.join(dir, "package.json"), "utf8")).type ?? "commonjs");
    } catch {
    }
    const parent = path10.dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
}
function tailwindResolveConfigPath(rootDir) {
  try {
    const req = createRequire6(path10.join(rootDir, "package.json"));
    const lib = path10.dirname(req.resolve("tailwindcss"));
    const mod = req(firstResolvablePath(req, [path10.join(lib, "util", "resolveConfigPath.js"), path10.join(lib, "lib", "util", "resolveConfigPath.js")]));
    return typeof mod.default === "function" ? mod.default : null;
  } catch {
    return null;
  }
}
function tailwindConfigDeclaration(rootDir, raw) {
  if (raw.state === "none") return { kind: "none" };
  if (raw.state === "array") return { kind: "unrecoverable", reason: "array-form-plugins" };
  if (raw.state === "unavailable") return { kind: "unrecoverable", reason: raw.reason };
  if (!raw.keys.includes("tailwindcss")) return { kind: "none" };
  const options = raw.plugins.tailwindcss;
  if (options === null || options === void 0 || typeof options === "object" && Object.keys(options).length === 0) {
    return { kind: "default" };
  }
  const resolve = tailwindResolveConfigPath(rootDir);
  if (!resolve) return { kind: "unrecoverable", reason: "tailwind-resolveConfigPath-unavailable" };
  let resolved;
  try {
    resolved = resolve(options);
  } catch {
    return { kind: "unrecoverable", reason: "tailwind-resolveConfigPath-threw" };
  }
  return typeof resolved === "string" ? { kind: "path", path: resolved } : { kind: "inline" };
}
var GRAPH_SCRIPT_CONTENT = /\.(?:js|jsx|ts|tsx|mdx)$/i;
function tailwindContentOutsideGraph(rootDir, userConfig, configPath) {
  const req = createRequire6(path10.join(rootDir, "package.json"));
  const entry = req.resolve("tailwindcss");
  const lib = path10.dirname(entry);
  const tailwindRequire = createRequire6(entry);
  const resolveConfig = req(firstResolvablePath(req, ["tailwindcss/resolveConfig"]));
  const content = req(firstResolvablePath(req, [path10.join(lib, "lib", "content.js"), path10.join(lib, "content.js")]));
  const fastGlob = tailwindRequire("fast-glob");
  const resolved = resolveConfig(userConfig);
  const items = Array.isArray(resolved?.content?.files) ? resolved.content.files : [];
  const raw = items.filter((item) => !!item && typeof item === "object" && typeof item.raw === "string");
  const patterns = content.parseCandidateFiles({ userConfigPath: configPath, tailwindConfig: resolved }, resolved).map((item) => item.pattern);
  const files = fastGlob.sync(patterns, { absolute: true }).filter((file) => !GRAPH_SCRIPT_CONTENT.test(file)).sort();
  return { files, raw };
}
function globTailwindContent(rootDir, patterns) {
  const req = createRequire6(path10.join(rootDir, "package.json"));
  const fastGlob = createRequire6(req.resolve("tailwindcss"))("fast-glob");
  const files = fastGlob.sync(Array.from(patterns), { absolute: true }).sort();
  const dirs = /* @__PURE__ */ new Set();
  const statics = /* @__PURE__ */ new Set();
  for (const pattern of patterns) {
    if (pattern.startsWith("!")) continue;
    if (!/[*?[\]{}()!]/.test(pattern)) {
      statics.add(pattern);
      continue;
    }
    const { base, recursive } = globBase(pattern);
    dirs.add(base);
    if (!recursive) continue;
    for (const dir of fastGlob.sync(["**"], { cwd: base, onlyDirectories: true, absolute: true, dot: true })) dirs.add(dir);
  }
  return { files, dirs: Array.from(dirs).sort(), statics: Array.from(statics).sort() };
}
function globBase(pattern) {
  const segments = pattern.split("/");
  const isGlob = (segment) => /[*?[\]{}()!]/.test(segment);
  let index = 0;
  while (index < segments.length - 1 && !isGlob(segments[index])) index += 1;
  const base = segments.slice(0, index).join("/") || "/";
  const rest = segments.slice(index);
  return { base, recursive: rest.length > 1 || rest.some((segment) => segment.includes("**")) };
}
function extensionLeafMatcher(leaf) {
  const parsed = /^\*\.(?:([A-Za-z0-9]+)|\{([A-Za-z0-9]+(?:,[A-Za-z0-9]+)+)\})$/.exec(leaf);
  if (!parsed) return null;
  const endings = (parsed[1] ? [parsed[1]] : parsed[2].split(",")).map((extension) => `.${extension}`);
  return (name) => !name.startsWith(".") && endings.some((ending) => name.endsWith(ending));
}
function relistTailwindContentDirs(rootDir, patterns, recordedDirs, moved, members, statics, canonical) {
  if (moved.length === 0 || moved.length > 16) return null;
  let micromatch = null;
  const matchOptions = { dot: false, nobrace: false, nocase: false, noext: false, noglobstar: false, posix: true, strictSlashes: false };
  const matcherFor = (leaf) => {
    const byExtension = extensionLeafMatcher(leaf);
    if (byExtension) return byExtension;
    if (!micromatch) {
      const req = createRequire6(path10.join(rootDir, "package.json"));
      const fastGlobEntry = createRequire6(req.resolve("tailwindcss")).resolve("fast-glob");
      micromatch = createRequire6(fastGlobEntry)("micromatch");
    }
    return micromatch.matcher(leaf, matchOptions);
  };
  const isGlob = (segment) => /[*?[\]{}()!]/.test(segment);
  const forms = [];
  for (const pattern of patterns) {
    if (pattern.startsWith("!")) return null;
    if (!isGlob(pattern)) continue;
    const segments = pattern.split("/");
    let index = 0;
    while (index < segments.length - 1 && !isGlob(segments[index])) index += 1;
    const base = segments.slice(0, index).join("/") || "/";
    const rest = segments.slice(index);
    const leaf = rest[rest.length - 1];
    if (leaf.includes("**") || leaf === "" || !path10.isAbsolute(base)) return null;
    if (rest.length === 1) forms.push({ base, recursive: false, matches: matcherFor(leaf) });
    else if (rest.length === 2 && rest[0] === "**") forms.push({ base, recursive: true, matches: matcherFor(leaf) });
    else return null;
  }
  const formsByDir = /* @__PURE__ */ new Map();
  const formsFor = (dir) => {
    let qualified = formsByDir.get(dir);
    if (qualified) return qualified;
    qualified = forms.filter((form) => {
      if (dir === form.base) return true;
      if (!form.recursive) return false;
      const prefix = form.base.endsWith(path10.sep) ? form.base : form.base + path10.sep;
      return dir.startsWith(prefix) && !dir.includes(path10.sep + ".", prefix.length - 1);
    });
    formsByDir.set(dir, qualified);
    return qualified;
  };
  const listedBy = (dir, name) => formsFor(dir).some((form) => form.matches(name));
  const staticMembers = /* @__PURE__ */ new Set();
  for (const [file, present] of Object.entries(statics)) if (present) staticMembers.add(canonical(file));
  const movedSet = new Set(moved);
  const next = new Set(staticMembers);
  for (const member of members) {
    const dir = path10.dirname(member);
    if (recordedDirs.has(dir) && listedBy(dir, path10.basename(member))) {
      if (!movedSet.has(dir)) next.add(member);
    } else if (!staticMembers.has(member)) {
      return null;
    }
  }
  for (const dir of moved) {
    if (!recordedDirs.has(dir) || canonical(dir) !== dir) return null;
    let entries;
    try {
      entries = fs9.readdirSync(dir, { withFileTypes: true });
    } catch {
      return null;
    }
    const listedDirs = /* @__PURE__ */ new Set();
    for (const entry of entries) {
      const full = path10.join(dir, entry.name);
      if (entry.isSymbolicLink()) return null;
      if (entry.isDirectory()) {
        if (!recordedDirs.has(full)) return null;
        listedDirs.add(full);
        continue;
      }
      if (entry.isFile() && listedBy(dir, entry.name)) next.add(full);
    }
    for (const recorded of recordedDirs) {
      if (path10.dirname(recorded) === dir && recorded !== dir && !listedDirs.has(recorded)) return null;
    }
  }
  return Array.from(next).sort();
}
function isTailwindPluginFactory(plugin) {
  if (typeof plugin !== "function") return false;
  const fn = plugin;
  if (fn.name === "tailwindcss" && fn.postcss === true) return true;
  const source = typeof fn.toString === "function" ? fn.toString() : "";
  return fn.postcss === true && source.includes('postcssPlugin: "tailwindcss"');
}
function isTailwindPluginInstance(plugin) {
  return !!plugin && typeof plugin === "object" && plugin.postcssPlugin === "tailwindcss";
}
function classifyTailwindPostcssPlugins(plugins, raw, declaration) {
  const factories = [];
  const instances = [];
  plugins.forEach((plugin, index) => {
    if (isTailwindPluginFactory(plugin)) factories.push(index);
    else if (isTailwindPluginInstance(plugin)) instances.push(index);
  });
  if (factories.length === 0 && instances.length === 0) return { indexes: [], configPath: null, reason: "no-tailwind-plugin" };
  if (instances.length === 0) return { indexes: factories, configPath: null, reason: null };
  const fail = (reason) => ({ indexes: [], configPath: null, reason });
  if (factories.length > 0 || instances.length > 1) return fail("tailwind-multiple-plugins");
  if (declaration.kind === "inline") return fail("tailwind-inline-config");
  if (declaration.kind !== "path") return fail("tailwind-plugin-options-unrecoverable");
  if (raw.state !== "object" || raw.keys[instances[0]] !== "tailwindcss") return fail("tailwind-plugin-options-unrecoverable");
  return { indexes: instances, configPath: declaration.path, reason: null };
}
function tailwindConfigPath(rootDir) {
  for (const name of TAILWIND_CONFIG_CANDIDATES) {
    const candidate = path10.join(rootDir, name);
    try {
      if (fs9.statSync(candidate).isFile()) return candidate;
    } catch {
    }
  }
  return null;
}
function normalizeConfigValue(value, seen = /* @__PURE__ */ new Set()) {
  if (value instanceof RegExp) return { regexp: value.toString() };
  if (Array.isArray(value)) return value.map((item) => normalizeConfigValue(item, seen));
  if (value && typeof value === "object") {
    if (seen.has(value)) return null;
    seen.add(value);
    const record = value;
    return Object.fromEntries(
      Object.keys(record).sort().map((key) => [key, normalizeConfigValue(record[key], seen)])
    );
  }
  return value;
}
function firstResolvablePath(req, candidates) {
  for (const candidate of candidates) {
    try {
      return req.resolve(candidate);
    } catch {
    }
  }
  throw new Error(`tailwindcss module layout not recognized: ${candidates[0]}`);
}
var oracleUnavailableByKey = /* @__PURE__ */ new Map();
function tailwindDemandOracle(rootDir, stateDir) {
  const key = `${path10.resolve(rootDir)}\0${path10.resolve(stateDir)}`;
  const cached = oraclesByRoot.get(key);
  if (cached !== void 0) return cached;
  let oracle = null;
  try {
    oracle = createOracle(path10.resolve(rootDir), path10.resolve(stateDir));
  } catch (err) {
    oracle = null;
    oracleUnavailableByKey.set(key, err instanceof Error ? err.message : String(err));
  }
  oraclesByRoot.set(key, oracle);
  return oracle;
}
var compilerLoadedByOracle = /* @__PURE__ */ new WeakMap();
var contextCreatedByOracle = /* @__PURE__ */ new WeakMap();
function tailwindDemandOracleUnavailableReason(rootDir, stateDir) {
  return oracleUnavailableByKey.get(`${path10.resolve(rootDir)}\0${path10.resolve(stateDir)}`) ?? null;
}
function createOracle(rootDir, stateDir) {
  const req = createRequire6(path10.join(rootDir, "package.json"));
  let entry;
  let version;
  try {
    entry = req.resolve("tailwindcss");
    version = String(req("tailwindcss/package.json").version ?? "");
  } catch (err) {
    throw new Error(`tailwindcss is not resolvable from ${rootDir}: ${err instanceof Error ? err.message : String(err)}`);
  }
  if (!version.startsWith("3.")) throw new Error(`tailwindcss ${version} is not a Tailwind 3 compiler`);
  const capability = tailwind3CapabilityAdmission(path10.dirname(req.resolve("tailwindcss/package.json")), stateDir);
  if (!capability.admitted) throw new Error(`tailwindcss ${version}: ${capability.reason}`);
  const lib = path10.dirname(entry);
  const modulePaths = {
    loadConfig: firstResolvablePath(req, [path10.join(lib, "lib", "load-config.js"), path10.join(lib, "load-config.js")]),
    getModuleDependencies: firstResolvablePath(req, [path10.join(lib, "lib", "getModuleDependencies.js")]),
    resolveConfig: firstResolvablePath(req, ["tailwindcss/resolveConfig"]),
    setupContextUtils: firstResolvablePath(req, [path10.join(lib, "lib", "setupContextUtils.js")]),
    generateRules: firstResolvablePath(req, [path10.join(lib, "lib", "generateRules.js")]),
    defaultExtractor: firstResolvablePath(req, [path10.join(lib, "lib", "defaultExtractor.js")])
  };
  let loadedCompiler = null;
  const compiler = () => {
    if (loadedCompiler) return loadedCompiler;
    const dependenciesModule = req(modulePaths.getModuleDependencies);
    const next = {
      loadConfig: req(modulePaths.loadConfig).loadConfig,
      getModuleDependencies: dependenciesModule.default ?? dependenciesModule,
      resolveConfig: req(modulePaths.resolveConfig),
      createContext: req(modulePaths.setupContextUtils).createContext,
      generateRules: req(modulePaths.generateRules).generateRules,
      defaultExtractor: req(modulePaths.defaultExtractor).defaultExtractor
    };
    if (Object.values(next).some((value) => typeof value !== "function")) {
      throw new Error(`tailwindcss ${version} does not expose the compiler internals the oracle observes`);
    }
    loadedCompiler = next;
    return next;
  };
  const relativeDependencies = (file) => {
    try {
      return compiler().getModuleDependencies(file) ?? [];
    } catch {
      return [];
    }
  };
  const bareSpecifiers = (file) => {
    let source;
    try {
      source = fs9.readFileSync(file, "utf8");
    } catch {
      return [];
    }
    const found = /* @__PURE__ */ new Set();
    const pattern = /(?:require\(\s*|from\s+|import\(\s*|^\s*import\s+)["']([^"'./][^"']*)["']/gm;
    let match;
    while (match = pattern.exec(source)) {
      const specifier = match[1];
      if (specifier.startsWith("node:") || specifier === "tailwindcss" || specifier.startsWith("tailwindcss/")) continue;
      found.add(specifier);
    }
    return Array.from(found);
  };
  const configDependencies = (configPath) => {
    const files = new Set(relativeDependencies(configPath));
    const configRequire = createRequire6(configPath);
    for (const file of [configPath, ...files]) {
      for (const specifier of bareSpecifiers(file)) {
        let entry2;
        try {
          entry2 = configRequire.resolve(specifier);
        } catch {
          continue;
        }
        if (!path10.isAbsolute(entry2)) continue;
        if (files.has(entry2)) continue;
        files.add(entry2);
        for (const nested of relativeDependencies(entry2)) files.add(nested);
        if (files.size > 2e3) break;
      }
    }
    files.delete(configPath);
    return Array.from(files);
  };
  const environmentClosure = (configPath, content) => {
    const files = configPath ? [configPath, ...configDependencies(configPath)] : [];
    return installedCompilerClosure([
      { from: rootDir, name: "tailwindcss", trusted: true },
      ...files.flatMap(
        (from) => importedPackages([from]).map((name) => ({
          from,
          name,
          trusted: name === "tailwindcss",
          // A plugin module's own imports are declared by its package (a required one that is absent is a gap there).
          speculative: from.split(path10.sep).includes("node_modules")
        }))
      )
    ], { content });
  };
  const fileDigest = (file) => {
    try {
      return crypto3.createHash("sha256").update(fs9.readFileSync(file)).digest("hex");
    } catch {
      return "missing";
    }
  };
  const declaredConfigPath = () => {
    const declaration = tailwindConfigDeclaration(rootDir, readRawPostcssPlugins(postcssConfigDiscovery(rootDir).selected));
    return declaration.kind === "path" ? declaration.path : null;
  };
  const oracleConfigPath = () => declaredConfigPath() ?? tailwindConfigPath(rootDir);
  const loadUserConfig = () => {
    const configPath = oracleConfigPath();
    if (!configPath) return {};
    const evict = /* @__PURE__ */ new Set([
      configPath,
      ...relativeDependencies(configPath),
      ...configDependencies(configPath),
      ...lastConfigObservation?.inputs ?? [],
      ...userModulesUnder(req.cache[configPath])
    ]);
    for (const file of evict) {
      try {
        delete req.cache[file];
      } catch {
      }
    }
    const cachedBefore = new Set(Object.keys(req.cache));
    const loadConfig = compiler().loadConfig;
    const { value, observation } = observeModuleLoad(
      () => loadConfig(configPath) ?? {},
      (file) => file.split(path10.sep).includes("node_modules") || insideTailwindPackage(file),
      // Tailwind itself, the compiler this recipe names, is bound by its version and fingerprint. Ruling 47 §8 (N3):
      // nothing else is, whatever its package name says: another installed `tailwindcss` copy a config loads helpers
      // from is observed like any module (its file reads make the load incomplete, so it is measured again each
      // time; its environment reads are observed by name, environment-observation.cjs).
      insideTailwindPackage
    );
    lastConfigObservation = observation;
    pendingConfigObservation = observation;
    configLoadFresh = configClosureLoadedFresh(configPath, cachedBefore);
    return value;
  };
  let lastConfigObservation = null;
  let pendingConfigObservation = null;
  const userModulesUnder = (root) => {
    const found = [];
    const seen = /* @__PURE__ */ new Set();
    const stack = root ? [root] : [];
    while (stack.length > 0) {
      const mod = stack.pop();
      if (seen.has(mod.id)) continue;
      seen.add(mod.id);
      if (mod.id.split(path10.sep).includes("node_modules")) continue;
      found.push(mod.id);
      for (const child of mod.children ?? []) stack.push(child);
    }
    return found;
  };
  let configLoadFresh = false;
  let tailwindPackageDir;
  const insideTailwindPackage = (file) => {
    if (tailwindPackageDir === void 0) {
      try {
        tailwindPackageDir = fs9.realpathSync(path10.dirname(req.resolve("tailwindcss/package.json"))) + path10.sep;
      } catch {
        tailwindPackageDir = null;
      }
    }
    return tailwindPackageDir !== null && file.startsWith(tailwindPackageDir);
  };
  const configClosureLoadedFresh = (configPath, cachedBefore) => {
    const root = req.cache[configPath] ?? req.cache[fs9.realpathSync(configPath)];
    if (!root) return false;
    const seen = /* @__PURE__ */ new Set();
    const stack = [root];
    let fresh = true;
    while (stack.length > 0) {
      const mod = stack.pop();
      if (seen.has(mod.id)) continue;
      seen.add(mod.id);
      if (insideTailwindPackage(mod.id)) continue;
      if (cachedBefore.has(mod.id)) {
        const proof = configLoadedModules.get(mod.id);
        if (!proof || !fileProofCurrent(proof)) fresh = false;
      } else {
        const proof = proveFile(mod.id);
        if (proof) configLoadedModules.set(mod.id, proof);
        else fresh = false;
      }
      for (const child of mod.children ?? []) stack.push(child);
    }
    return fresh;
  };
  let measuredUserConfig = null;
  let recordedProjection = null;
  const projectExtraction = () => {
    if (!measuredUserConfig) return null;
    const userContent = measuredUserConfig.content && typeof measuredUserConfig.content === "object" && !Array.isArray(measuredUserConfig.content) ? measuredUserConfig.content : {};
    const resolved = compiler().resolveConfig({ ...measuredUserConfig, content: { ...userContent, files: [] } });
    const configured = (value) => value !== void 0 && value !== null && (typeof value !== "object" || Object.keys(value).length > 0);
    if (typeof resolved?.separator !== "string" || typeof resolved?.prefix !== "string") return null;
    return {
      separator: resolved.separator,
      prefix: resolved.prefix,
      customExtract: configured(resolved?.content?.extract),
      customTransform: configured(resolved?.content?.transform)
    };
  };
  const effectKey = `tailwind-demand:v6:${rootDir}`;
  let effectEnvironment = null;
  const observed = (run) => {
    const { value, read } = (0, import_environment_observation4.observeEnvironment)(run, { compiler: (0, import_environment_observation4.compilerPackages)(rootDir) });
    if (!environmentCovers(effectEnvironment, read)) noteConfigEnvironment(stateDir, effectKey, read);
    return value;
  };
  const configEffectIdentity2 = () => {
    const effect = resolveConfigEffect({
      stateDir,
      // v2: the PostCSS config files are inputs (they may name the Tailwind config).
      // The measured effect is unchanged for a default-path config, so its identity is.
      // v3 (N2): the installed closure is measured and its inputs proven; the lockfile only says when to look.
      // v4 (Ruling 45 §12): the recorded inputs include what the config load really loaded; a v3 record
      // holds only predicted inputs and is measured once again.
      // v5 (Ruling 46 §7, finding 7): the record also holds the absent candidates of the config's resolutions and
      // the environment its modules read; a v4 record holds neither and is measured once again.
      // v6 (Ruling 47 §8, A5): the environment is the one observed while the config loads and while the compiler
      // runs its functions, not one read from its text.
      key: effectKey,
      environment: { compiler: (0, import_environment_observation4.compilerPackages)(rootDir) },
      discover: () => {
        const inputs = new Set(installationInputs(rootDir));
        for (const file of postcssConfigDiscovery(rootDir).files) inputs.add(file);
        const configPath = oracleConfigPath();
        for (const file of environmentClosure(configPath, false).inputs) inputs.add(file);
        if (!configPath) return [...TAILWIND_CONFIG_CANDIDATES.map((name) => path10.join(rootDir, name)), ...inputs];
        return [configPath, ...configDependencies(configPath), ...inputs];
      },
      // The effect: the compiler version, the configured semantics (format-free),
      // the installed compiler closure (the whole lockfile only where that closure is
      // incomplete) and the bytes of every module the config pulls in (plugins and
      // their relative modules). A reformatted config and an unrelated install keep
      // the identity; a changed plugin, or package under one, does not.
      measure: () => {
        const declared = declaredConfigPath();
        const configPath = declared ?? tailwindConfigPath(rootDir);
        const dependencies = configPath ? configDependencies(configPath).sort() : [];
        return {
          tailwind: version,
          // Only a declared path that differs from the default search is part of the
          // effect (default-path projects keep their identity and every fact).
          ...declared !== null && declared !== tailwindConfigPath(rootDir) ? { configPath: path10.relative(rootDir, declared) } : {},
          config: normalizeConfigValue(measuredUserConfig = loadUserConfig()),
          environment: compilerEnvironmentValue(environmentClosure(configPath, true), rootDir),
          dependencies: dependencies.map((file) => [path10.relative(rootDir, file), fileDigest(file)])
        };
      },
      project: projectExtraction,
      observe: () => {
        const observation = pendingConfigObservation;
        pendingConfigObservation = null;
        return observation;
      }
    });
    measuredUserConfig = null;
    recordedProjection = admittedProjection(effect.projection);
    effectEnvironment = effect.environment;
    return effect.identity;
  };
  let context = null;
  let contextIdentity = null;
  const extractors = /* @__PURE__ */ new Map();
  let projectedExtractor = null;
  let loadedDefaultExtractor = null;
  const defaultExtractorOnly = () => {
    loadedDefaultExtractor ??= req(modulePaths.defaultExtractor).defaultExtractor;
    if (typeof loadedDefaultExtractor !== "function") {
      throw new Error(`tailwindcss ${version} does not expose the compiler internals the oracle observes`);
    }
    return loadedDefaultExtractor;
  };
  const rules = /* @__PURE__ */ new Map();
  let candidateRoots;
  let candidateRootsRecipe = null;
  let passOpen = false;
  let pinnedRecipe = null;
  let passObserved = false;
  const provenRecipe = () => {
    passStats.proofs += 1;
    const identity = configEffectIdentity2();
    if (contextIdentity !== null && contextIdentity !== identity) {
      context = null;
      projectedExtractor = null;
      extractors.clear();
      rules.clear();
    }
    contextIdentity = identity;
    return `tailwind3:${version}:${capability.fingerprint.slice(0, 16)}:${identity}`;
  };
  const currentRecipe = () => {
    if (!passOpen) return provenRecipe();
    pinnedRecipe ??= provenRecipe();
    return pinnedRecipe;
  };
  const ensureContext = () => {
    currentRecipe();
    if (context === null) {
      const userConfig = loadUserConfig();
      const userContent = userConfig.content && typeof userConfig.content === "object" && !Array.isArray(userConfig.content) ? userConfig.content : {};
      context = observed(
        () => compiler().createContext(compiler().resolveConfig({ ...userConfig, content: { ...userContent, files: [] } }))
      );
      if (configLoadFresh) writeTailwind3CandidateRoots(stateDir, currentRecipe(), context);
    }
    return context;
  };
  const builtInTransformers = {
    svelte: (content) => content.replace(/(?:^|\s)class:/g, " ")
  };
  const transformerFor = (extension) => {
    const transforms = ensureContext().tailwindConfig?.content?.transform ?? {};
    const transform = transforms[extension] || transforms.DEFAULT || builtInTransformers[extension];
    return typeof transform === "function" ? transform : (content) => content;
  };
  const extractorFor = (extension) => {
    const known = extractors.get(extension);
    if (known) return known;
    const configured = ensureContext().tailwindConfig?.content?.extract ?? {};
    const candidate = configured[extension] ?? configured.DEFAULT;
    const extractor = typeof candidate === "function" ? candidate : compiler().defaultExtractor(ensureContext());
    extractors.set(extension, extractor);
    return extractor;
  };
  const oracle = {
    get recipe() {
      return currentRecipe();
    },
    // Assigned below, once its helpers exist.
    contentPatterns: () => {
      throw new Error("css-demand oracle: contentPatterns not initialised");
    },
    candidates(code, filePath) {
      passObserved = true;
      const extension = path10.extname(filePath).slice(1);
      currentRecipe();
      const projected = recordedProjection && !recordedProjection.customExtract && !recordedProjection.customTransform ? recordedProjection : null;
      const builtIn = builtInTransformers[extension];
      const extract = () => {
        const content = projected ? typeof builtIn === "function" ? builtIn(code) : code : transformerFor(extension)(code);
        const extractor = projected ? projectedExtractor ??= defaultExtractorOnly()({ tailwindConfig: { separator: projected.separator, prefix: projected.prefix } }) : extractorFor(extension);
        const found = /* @__PURE__ */ new Set();
        for (let line of content.split("\n")) {
          line = line.trim();
          if (!line) continue;
          for (const match of extractor(line)) {
            if (typeof match === "string" && match.length > 0) found.add(match);
          }
        }
        return Array.from(found);
      };
      return projected ? extract() : observed(extract);
    },
    producesRule(candidate) {
      const known = rules.get(candidate);
      if (known !== void 0) return known;
      passObserved = true;
      if (context === null) {
        const recipe = currentRecipe();
        if (candidateRoots === void 0 || candidateRootsRecipe !== recipe) {
          candidateRoots = readTailwind3CandidateRoots(stateDir, recipe);
          candidateRootsRecipe = recipe;
        }
        if (candidateRoots && tailwind3CandidateProvablyRuleless(candidate, candidateRoots)) {
          passStats.rootNegatives += 1;
          rules.set(candidate, false);
          return false;
        }
      }
      let produces;
      try {
        const at = ensureContext();
        produces = observed(() => compiler().generateRules([candidate], at).length > 0);
      } catch {
        produces = true;
      }
      rules.set(candidate, produces);
      return produces;
    }
  };
  compilerLoadedByOracle.set(oracle, () => loadedCompiler !== null);
  contextCreatedByOracle.set(oracle, () => context !== null);
  const contentPatternsByRecipe = /* @__PURE__ */ new Map();
  oracle.contentPatterns = () => {
    const recipe = currentRecipe();
    const known = contentPatternsByRecipe.get(recipe);
    if (known) return known;
    const configPath = oracleConfigPath();
    const userConfig = loadUserConfig();
    const resolved = observed(() => compiler().resolveConfig(userConfig));
    const items = Array.isArray(resolved?.content?.files) ? resolved.content.files : [];
    const raw = items.filter((item) => !!item && typeof item === "object" && typeof item.raw === "string");
    const contentModule = req(firstResolvablePath(req, [path10.join(lib, "lib", "content.js"), path10.join(lib, "content.js")]));
    const patterns = contentModule.parseCandidateFiles({ userConfigPath: configPath, tailwindConfig: resolved }, resolved).map((item) => item.pattern);
    const value = { patterns, raw };
    contentPatternsByRecipe.clear();
    contentPatternsByRecipe.set(recipe, value);
    return value;
  };
  passObservedByOracle.set(oracle, () => {
    passObserved = true;
  });
  passControlByOracle.set(oracle, {
    begin() {
      passOpen = true;
      pinnedRecipe = null;
      passObserved = false;
    },
    end() {
      const ended = { observed: passObserved, recipe: pinnedRecipe };
      passOpen = false;
      pinnedRecipe = null;
      passObserved = false;
      return ended;
    },
    prove: provenRecipe,
    pinned: () => passOpen,
    admitRules(recipe, entries) {
      if (contextIdentity === null || recipe !== `tailwind3:${version}:${capability.fingerprint.slice(0, 16)}:${contextIdentity}`) return false;
      for (const [candidate, produces] of entries) {
        if (!rules.has(candidate)) rules.set(candidate, produces);
      }
      return true;
    }
  });
  return oracle;
}

// src/core/loaders/css-demand.ts
init_esm_shims();
import fs10 from "fs";
import os2 from "os";
import path11 from "path";
import { createRequire as createRequire7 } from "module";
import { fileURLToPath as fileURLToPath3, pathToFileURL } from "url";
import { threadId as threadId2, Worker } from "worker_threads";
var import_environment_observation5 = __toESM(require_environment_observation(), 1);
var CSS_DEMAND_PROOF_VERSION = 1;
var CSS_CLASS_EXTRACTOR_VERSION = 5;
var CONSERVATIVE_DEMAND_RECIPE = `conservative:v${CSS_CLASS_EXTRACTOR_VERSION}`;
var EMPTY_PROFILE = {
  extractionMs: 0,
  filesScanned: 0,
  cacheHits: 0,
  cacheMisses: 0,
  tokens: 0,
  proofWriteMs: 0
};
var inMemorySourceFacts = /* @__PURE__ */ new Map();
var graphSourceFilesByRoot = /* @__PURE__ */ new Map();
var statKeyedContentHashes = /* @__PURE__ */ new Map();
function statIdentityKey(stat) {
  return `${stat.dev}:${stat.ino}:${stat.size}:${stat.mtimeMs}:${stat.ctimeMs}`;
}
function readSourceContent(filePath) {
  let stat;
  try {
    stat = fs10.statSync(filePath);
  } catch {
    statKeyedContentHashes.delete(filePath);
    return null;
  }
  if (!stat.isFile()) {
    statKeyedContentHashes.delete(filePath);
    return null;
  }
  const statKey2 = statIdentityKey(stat);
  const memo = statKeyedContentHashes.get(filePath);
  if (memo && memo.statKey === statKey2) return { contentHash: memo.contentHash, raw: null };
  let raw;
  try {
    raw = fs10.readFileSync(filePath);
  } catch {
    statKeyedContentHashes.delete(filePath);
    return null;
  }
  const contentHash = getCacheKey(raw);
  statKeyedContentHashes.set(filePath, { statKey: statKey2, contentHash });
  return { contentHash, raw };
}
function admitStatKeyedContentHash(filePath, statKey2, contentHash) {
  statKeyedContentHashes.set(filePath, { statKey: statKey2, contentHash });
}
function nowMs() {
  return Date.now();
}
function cloneProfile(profile) {
  return { ...profile };
}
function createCssDemandProfile() {
  return cloneProfile(EMPTY_PROFILE);
}
function isCssDemandSourceFile(filePath) {
  const clean = filePath.split("?")[0].split("#")[0].toLowerCase();
  return clean.endsWith(".js") || clean.endsWith(".jsx") || clean.endsWith(".ts") || clean.endsWith(".tsx") || clean.endsWith(".mdx") || clean.endsWith(".html");
}
function cssDemandRoot(rootDir) {
  return path11.join((0, import_environment_observation5.rawEnvironment)().IONIFY_STATE_DIR || path11.join(rootDir, ".ionify"), "css-demand");
}
function canonicalPath(filePath) {
  const abs = path11.resolve(filePath);
  try {
    return invocationRealpath(abs);
  } catch {
    return abs;
  }
}
function sourceFactPath(rootDir, filePath, contentHash, recipe) {
  const key = getCacheKey(
    `css-demand-source:v${CSS_CLASS_EXTRACTOR_VERSION}:${recipe}:${canonicalPath(filePath)}:${contentHash}`
  );
  return path11.join(cssDemandRoot(rootDir), "sources", `${key}.json`);
}
function demandRecipe(rootDir) {
  return tailwindDemandOracle(rootDir, path11.dirname(cssDemandRoot(rootDir)))?.recipe ?? CONSERVATIVE_DEMAND_RECIPE;
}
var demandPassDepth = 0;
var pendingFactWrites = null;
function inDemandPass(rootDir, run) {
  const outermost = demandPassDepth === 0;
  if (outermost) pendingFactWrites = /* @__PURE__ */ new Map();
  demandPassDepth += 1;
  try {
    return withTailwindDemandPass(rootDir, path11.dirname(cssDemandRoot(rootDir)), () => run());
  } finally {
    demandPassDepth -= 1;
    if (outermost) flushPendingFactWrites();
  }
}
function persistSourceFact(diskPath, fact) {
  if (pendingFactWrites) {
    pendingFactWrites.set(diskPath, fact);
    return;
  }
  try {
    fs10.mkdirSync(path11.dirname(diskPath), { recursive: true });
    writeJsonInto(diskPath, fact, serializeFactJson);
  } catch {
  }
}
function flushPendingFactWrites() {
  const pending = pendingFactWrites;
  pendingFactWrites = null;
  if (!pending || pending.size === 0) return;
  const dirs = /* @__PURE__ */ new Set();
  for (const [diskPath, fact] of packSourceFacts(Array.from(pending))) {
    try {
      const dir = path11.dirname(diskPath);
      if (!dirs.has(dir)) {
        fs10.mkdirSync(dir, { recursive: true });
        dirs.add(dir);
      }
      writeJsonInto(diskPath, fact, serializeFactJson);
    } catch {
    }
  }
}
function factPacksOf(diskPath) {
  return path11.join(path11.dirname(diskPath), "packs");
}
function packSourceFacts(writes) {
  if (writes.length < (native?.PACK_MIN_RECORDS ?? Infinity)) return writes;
  const files = [];
  const fresh = [];
  const packs = factPacksOf(writes[0][0]);
  for (const write of writes) {
    (factPacksOf(write[0]) !== packs || fs10.existsSync(write[0]) ? files : fresh).push(write);
  }
  for (const batch of chunked(fresh, native?.PACK_MAX_RECORDS ?? fresh.length)) {
    const records = batch.map(([diskPath, fact]) => ({
      key: path11.basename(diskPath, ".json"),
      part: 0,
      text: serializeFactJson(fact)
    }));
    if (!native?.publishRecordPack?.(packs, records)) files.push(...batch);
  }
  return files;
}
function storedSourceFact(rootDir, filePath, recipe, canonical, contentHash) {
  const diskPath = sourceFactPath(rootDir, filePath, contentHash, recipe);
  const packed = native?.readPackedRecords?.(factPacksOf(diskPath), path11.basename(diskPath, ".json"), 0) ?? [];
  const loose = packed.length > 0 && !fs10.existsSync(diskPath) ? null : readJson(diskPath);
  const current = [loose, ...packed.map((text) => parseJson(text))].filter((fact2) => sourceFactIsCurrent(fact2, recipe, canonical, contentHash));
  const fact = current[0] ?? null;
  return current.length < 2 || current.every((other) => serializeFactJson(other) === serializeFactJson(fact)) ? fact : null;
}
function sourceFactIsCurrent(disk, recipe, canonical, contentHash) {
  return !!disk && disk.version === CSS_DEMAND_PROOF_VERSION && disk.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && disk.recipe === recipe && disk.filePath === canonical && disk.contentHash === contentHash && Array.isArray(disk.tokens) && (!recipe.startsWith("tailwind3:") || Array.isArray(disk.candidates));
}
function oracleSourceFact(recipe, canonical, contentHash, tokens, candidates) {
  return {
    version: CSS_DEMAND_PROOF_VERSION,
    extractorVersion: CSS_CLASS_EXTRACTOR_VERSION,
    recipe,
    filePath: canonical,
    contentHash,
    tokens,
    tokenCount: tokens.length,
    uncertain: false,
    uncertaintyReasons: [],
    candidates
  };
}
function sortedCandidates(found) {
  return Array.from(new Set(found)).sort();
}
function proofPath(rootDir, cssFile, cssHash, pipelineHash) {
  const key = getCacheKey(`css-demand-proof:v${CSS_DEMAND_PROOF_VERSION}:${canonicalPath(cssFile)}:${cssHash}:${pipelineHash}`);
  return path11.join(cssDemandRoot(rootDir), "proofs", `${key}.json`);
}
function readJson(filePath) {
  try {
    return JSON.parse(fs10.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}
function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
var graphStampParseMemo = null;
function deepFreeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return;
  Object.freeze(value);
  for (const child of Object.values(value)) deepFreeze(child);
}
function readGraphStampIndex(filePath) {
  try {
    const bytes = fs10.readFileSync(filePath);
    const memo = graphStampParseMemo;
    if (memo && memo.file === filePath && memo.bytes.equals(bytes)) return memo.parsed;
    const parsed = JSON.parse(bytes.toString("utf8"));
    deepFreeze(parsed);
    graphStampParseMemo = { file: filePath, bytes, parsed };
    return parsed;
  } catch {
    return null;
  }
}
var NON_CANONICAL_POSIX_SEGMENT = /\/\/|\/\.\.?(?:\/|$)|.\/$/;
function joinedMemberPath(root, relative) {
  if (path11.sep === "/") {
    const joined = `${root}/${relative}`;
    if (root.length > 0 && relative.length > 0 && joined.charCodeAt(0) === 47 && !NON_CANONICAL_POSIX_SEGMENT.test(joined)) return joined;
  }
  return path11.join(root, relative);
}
var memberPathsByEntries = /* @__PURE__ */ new WeakMap();
function memberAbsolutePaths(entries, root) {
  const known = memberPathsByEntries.get(entries);
  if (known && known.root === root) return known.paths;
  const paths = Object.keys(entries).map((relative) => joinedMemberPath(root, relative));
  if (Object.isFrozen(entries)) memberPathsByEntries.set(entries, { root, paths: Object.freeze(paths) });
  return paths;
}
function writeJson(filePath, value) {
  fs10.mkdirSync(path11.dirname(filePath), { recursive: true });
  writeJsonInto(filePath, value);
}
function writeStampIndexJson(filePath, value) {
  fs10.mkdirSync(path11.dirname(filePath), { recursive: true });
  writeJsonInto(filePath, value, serializeFactJson);
}
function writeJsonInto(filePath, value, serialize = serializeJson) {
  const tmp = `${filePath}.${process.pid}.${threadId2}.${Date.now()}.tmp`;
  fs10.writeFileSync(tmp, serialize(value), "utf8");
  fs10.renameSync(tmp, filePath);
}
function serializeJson(value) {
  return `${JSON.stringify(value, null, 2)}
`;
}
function serializeFactJson(value) {
  return `${JSON.stringify(value)}
`;
}
function normalizeToken(token) {
  const value = token.trim();
  if (!value || value.length > 240) return null;
  if (/[\s"'`<>]/.test(value)) return null;
  if (!/[A-Za-z0-9_\-\[\]():/%#.!]/.test(value)) return null;
  return value;
}
function addTokensFromClassString(value, tokens) {
  for (const raw of value.split(/\s+/g)) {
    const token = normalizeToken(raw);
    if (token) tokens.add(token);
  }
}
function dynamicTemplateCanAffectClassDemand(code, templateStart) {
  const prefix = code.slice(Math.max(0, templateStart - 160), templateStart);
  const jsxAttribute = prefix.match(/\b([A-Za-z_:][-A-Za-z0-9_:]*)\s*=\s*\{\s*$/);
  if (!jsxAttribute) return true;
  const attribute = jsxAttribute[1].toLowerCase();
  return attribute !== "alt" && attribute !== "src" && !attribute.startsWith("aria-");
}
function extractClassDemandTokens(code) {
  const tokens = /* @__PURE__ */ new Set();
  const reasons = /* @__PURE__ */ new Set();
  let uncertain = false;
  const classAttrRe = /\b(?:class|className)\s*=\s*(?:"([^"]*)"|'([^']*)'|`([^`$]*)`|\{\s*(?:"([^"]*)"|'([^']*)'|`([^`$]*)`)\s*\})/g;
  let match;
  while (match = classAttrRe.exec(code)) {
    addTokensFromClassString(match[1] || match[2] || match[3] || match[4] || match[5] || match[6] || "", tokens);
  }
  const classMapKeyRe = /(?:^|[\s,{])(?:"([^"]+)"|'([^']+)'|`([^`$]+)`)\s*:/g;
  while (match = classMapKeyRe.exec(code)) {
    addTokensFromClassString(match[1] || match[2] || match[3] || "", tokens);
  }
  const quotedUtilityRe = /(?:"([^"]*[\w\]-](?:[:\[\]\/!-][^"]*)?)"|'([^']*[\w\]-](?:[:\[\]\/!-][^']*)?)'|`([^`$]*[\w\]-](?:[:\[\]\/!-][^`$]*)?)`)/g;
  while (match = quotedUtilityRe.exec(code)) {
    addTokensFromClassString(match[1] || match[2] || match[3] || "", tokens);
  }
  if (/\b(?:class|className)\s*=\s*\{(?!\s*["'`])/.test(code)) {
    uncertain = true;
    reasons.add("dynamic-class-expression");
  }
  const dynamicTemplateRe = /`[^`]*\$\{/g;
  while (match = dynamicTemplateRe.exec(code)) {
    if (!dynamicTemplateCanAffectClassDemand(code, match.index)) continue;
    uncertain = true;
    reasons.add("dynamic-template-literal");
    break;
  }
  return {
    tokens: Array.from(tokens).sort(),
    uncertain,
    reasons: Array.from(reasons).sort()
  };
}
function loadOrExtractSourceFact(rootDir, filePath, profile, retried = false, previousContentHash) {
  if (!isCssDemandSourceFile(filePath) && !contentSetMembers.has(filePath)) return null;
  const content = readSourceContent(filePath);
  if (!content) return null;
  const contentHash = content.contentHash;
  const canonical = canonicalPath(filePath);
  const oracle = tailwindDemandOracle(rootDir, path11.dirname(cssDemandRoot(rootDir)));
  const recipe = oracle?.recipe ?? CONSERVATIVE_DEMAND_RECIPE;
  const cacheKey = `${canonical}:${contentHash}:${recipe}`;
  const memory = inMemorySourceFacts.get(cacheKey);
  if (memory) {
    profile.cacheHits += 1;
    profile.tokens += memory.tokenCount;
    return memory;
  }
  const diskPath = sourceFactPath(rootDir, filePath, contentHash, recipe);
  const disk = storedSourceFact(rootDir, filePath, recipe, canonical, contentHash);
  if (disk) {
    inMemorySourceFacts.set(cacheKey, disk);
    profile.cacheHits += 1;
    profile.tokens += disk.tokenCount;
    return disk;
  }
  let raw = content.raw;
  if (!raw) {
    try {
      raw = fs10.readFileSync(filePath);
    } catch {
      return null;
    }
    if (getCacheKey(raw) !== contentHash) {
      statKeyedContentHashes.delete(filePath);
      return retried ? null : loadOrExtractSourceFact(rootDir, filePath, profile, true, previousContentHash);
    }
  }
  const code = raw.toString("utf8");
  const started = nowMs();
  const candidates = oracle ? sortedCandidates(oracle.candidates(code, canonical)) : null;
  const previous = oracle && previousContentHash && previousContentHash !== contentHash ? previousClassification(rootDir, filePath, canonical, previousContentHash, recipe) : null;
  if (previous && candidates.every((candidate) => previous.known.has(candidate))) classificationReuses += 1;
  else if (previous) partialClassificationReuses += 1;
  const extracted = oracle ? {
    tokens: candidates.filter(
      (candidate) => previous?.known.has(candidate) ? previous.produced.has(candidate) : oracle.producesRule(candidate)
    ),
    uncertain: false,
    reasons: []
  } : extractClassDemandTokens(code);
  const fact = {
    version: CSS_DEMAND_PROOF_VERSION,
    extractorVersion: CSS_CLASS_EXTRACTOR_VERSION,
    recipe,
    filePath: canonical,
    contentHash,
    tokens: extracted.tokens,
    tokenCount: extracted.tokens.length,
    uncertain: extracted.uncertain,
    uncertaintyReasons: extracted.reasons,
    ...candidates ? { candidates } : {}
  };
  sourceFactsExtracted += 1;
  profile.extractionMs += nowMs() - started;
  profile.filesScanned += 1;
  profile.cacheMisses += 1;
  profile.tokens += fact.tokenCount;
  inMemorySourceFacts.set(cacheKey, fact);
  persistSourceFact(diskPath, fact);
  return fact;
}
function previousClassification(rootDir, filePath, canonical, contentHash, recipe) {
  const previous = inMemorySourceFacts.get(`${canonical}:${contentHash}:${recipe}`) ?? storedSourceFact(rootDir, filePath, recipe, canonical, contentHash);
  if (!sourceFactIsCurrent(previous, recipe, canonical, contentHash) || previous.uncertain) return null;
  if (!Array.isArray(previous.candidates)) return null;
  return { known: new Set(previous.candidates), produced: new Set(previous.tokens) };
}
var classificationReuses = 0;
var partialClassificationReuses = 0;
var sourceFactsExtracted = 0;
var contentReusedEntries = 0;
function cssDemandCountersLine() {
  const pass = tailwindDemandPassStats();
  return `configProofs=${pass.proofs} passes=${pass.passes} passRedo=${pass.redone} inProcessFacts=${sourceFactsExtracted} classReuse=${classificationReuses} classReusePartial=${partialClassificationReuses} rootNegatives=${pass.rootNegatives} listingReuse=${contentListingTotals.listingReuse} relists=${contentListingTotals.relists} confirmListings=${contentConfirmListingsTotal} contentReused=${contentReusedEntries}`;
}
function admitWorkerSourceFact(filePath, statKey2, fact) {
  admitStatKeyedContentHash(filePath, statKey2, fact.contentHash);
  inMemorySourceFacts.set(`${fact.filePath}:${fact.contentHash}:${fact.recipe}`, fact);
}
function buildCssDemandAnalysis(options) {
  return inDemandPass(options.rootDir, () => buildCssDemandAnalysisInPass(options));
}
function buildCssDemandAnalysisInPass(options) {
  const profile = createCssDemandProfile();
  const sourceFacts = [];
  const seen = /* @__PURE__ */ new Set();
  const sortedDeps = Array.from(new Set(options.deps.map((dep) => canonicalPath(dep)))).sort();
  for (const dep of sortedDeps) {
    if (seen.has(dep)) continue;
    seen.add(dep);
    const fact = loadOrExtractSourceFact(options.rootDir, dep, profile);
    if (fact) sourceFacts.push(fact);
  }
  if (sourceFacts.length === 0) return null;
  const tokenSet = /* @__PURE__ */ new Set();
  const uncertaintyReasons = /* @__PURE__ */ new Set();
  let uncertain = false;
  for (const fact of sourceFacts) {
    for (const token of fact.tokens) tokenSet.add(token);
    if (fact.uncertain) uncertain = true;
    for (const reason of fact.uncertaintyReasons) uncertaintyReasons.add(reason);
  }
  const tokens = Array.from(tokenSet).sort();
  const contentHashByFile = /* @__PURE__ */ new Map();
  for (const fact of sourceFacts) if (!contentHashByFile.has(fact.filePath)) contentHashByFile.set(fact.filePath, fact.contentHash);
  const dependencyHash = getCacheKey(
    sortedDeps.map((dep) => `${dep}:${contentHashByFile.get(dep) ?? "unknown"}`).join("|")
  );
  const proof = {
    proofVersion: CSS_DEMAND_PROOF_VERSION,
    extractorVersion: CSS_CLASS_EXTRACTOR_VERSION,
    cssFile: canonicalPath(options.cssFile),
    cssHash: options.cssHash,
    pipelineHash: options.pipelineHash,
    dependencyCount: sortedDeps.length,
    dependencyHash,
    classDemandHash: getCacheKey(tokens.join(" ")),
    tokenCount: tokens.length,
    sourceFiles: sourceFacts.map((fact) => ({
      filePath: fact.filePath,
      contentHash: fact.contentHash,
      tokenCount: fact.tokenCount,
      uncertain: fact.uncertain
    })).sort((a, b) => a.filePath.localeCompare(b.filePath)),
    uncertain,
    uncertaintyReasons: Array.from(uncertaintyReasons).sort()
  };
  const writeStart = nowMs();
  try {
    writeJson(proofPath(options.rootDir, options.cssFile, options.cssHash, options.pipelineHash), proof);
  } catch {
  } finally {
    profile.proofWriteMs += nowMs() - writeStart;
  }
  return { proof, profile };
}
function registerCssDemandGraphSourceFiles(rootDir, files, options) {
  return inDemandPass(rootDir, () => registerCssDemandGraphSourceFilesInPass(rootDir, files, options));
}
function registerCssDemandGraphSourceFilesInPass(rootDir, files, options) {
  pendingContentMembership.delete(canonicalPath(rootDir));
  if (options?.stableTopology) {
    const persisted = readGraphStampIndex(graphStampIndexPath(rootDir));
    const persistedPaths = persisted?.version === 3 && persisted.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && persisted.recipe === demandRecipe(rootDir) ? Object.keys(persisted.entries) : [];
    if (persistedPaths.length > 0) {
      const canonicalRoot = canonicalPath(rootDir);
      const stableFiles = persistedPaths.sort().map((relative) => path11.join(canonicalRoot, relative));
      graphSourceFilesByRoot.set(canonicalRoot, stableFiles);
      return stableFiles;
    }
  }
  const canonicalFiles = files.map((item) => canonicalPath(item)).filter((item) => isCssDemandSourceFile(item)).sort();
  const unique = Array.from(new Set(canonicalFiles));
  graphSourceFilesByRoot.set(canonicalPath(rootDir), unique);
  return unique;
}
var stylesheetClassesByRoot = /* @__PURE__ */ new Map();
var STYLESHEET_CLOSURE_LIMIT = 500;
var CSS_CLASS_SELECTOR = /\.(-?[_a-zA-Z\\\u0080-￿](?:\\.|[_a-zA-Z0-9\u0080-￿-])*)/g;
var CSS_IMPORT = /@(?:import|use|forward)(?![\w-]*\s*\{)([\w-]*)\s*(?:url\(\s*)?(?:"([^"]*)"|'([^']*)'|(?<=\(\s*)([^\s"')]+))?(\s*,\s*["'])?/gi;
var BUILT_CLASS_NAME = /&[\w-][^;{}]*\{|[#@]\{[^}]*\}[^;{}]*\{|\$\([^)]*\)[^;{}]*\{|\.[\w-]*\$/;
var ON_DEMAND_LAYER = /@(?:layer|utility|variants|responsive)\b/;
var INDENTED_STYLESHEET = /\.(?:sass|styl|stylus)$/i;
var SASS_STYLESHEET = /\.s[ac]ss$/i;
function withoutCssComments(text) {
  return text.replace(/("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\/\*[\s\S]*?(?:\*\/|$)/g, (_match, quoted) => quoted ?? " ");
}
var StylesheetPaths = class {
  kinds = /* @__PURE__ */ new Map();
  requires = /* @__PURE__ */ new Map();
  kind(target) {
    let kind = this.kinds.get(target);
    if (kind === void 0) {
      const stat = statOrNull(target);
      kind = stat?.isFile() ? "file" : stat?.isDirectory() ? "directory" : null;
      this.kinds.set(target, kind);
    }
    return kind;
  }
  firstFile(candidates) {
    for (const candidate of candidates) if (this.kind(candidate) === "file") return candidate;
    return null;
  }
  require(fromFile) {
    let require2 = this.requires.get(fromFile);
    if (!require2) this.requires.set(fromFile, require2 = createRequire7(fromFile));
    return require2;
  }
};
function stylesheetAt(target, fromFile, paths) {
  const dir = path11.dirname(target);
  if (paths.kind(dir) !== "directory") return null;
  const own = path11.extname(fromFile);
  const sass = SASS_STYLESHEET.test(fromFile);
  const extensions = sass ? [".scss", ".sass", ".css"] : own && own !== ".css" ? [own, ".css"] : [".css"];
  const base = path11.basename(target);
  const direct = paths.firstFile([
    target,
    ...extensions.map((ext) => target + ext),
    ...sass ? ["", ...extensions].map((ext) => path11.join(dir, `_${base}${ext}`)) : []
  ]);
  if (direct) return direct;
  if (paths.kind(target) !== "directory") return null;
  const entry = sass ? paths.firstFile(extensions.flatMap((ext) => [path11.join(target, `_index${ext}`), path11.join(target, `index${ext}`)])) : null;
  if (entry) return entry;
  let style;
  try {
    const pkg = JSON.parse(fs10.readFileSync(path11.join(target, "package.json"), "utf8"));
    style = pkg.style ?? (typeof pkg.main === "string" && pkg.main.endsWith(".css") ? pkg.main : void 0);
  } catch {
  }
  return paths.firstFile([
    ...typeof style === "string" ? [path11.join(target, style), path11.join(target, `${style}.css`), path11.join(target, style, "index.css")] : [],
    path11.join(target, "index.css")
  ]);
}
function resolveCssImport(fromFile, specifier, paths) {
  if (/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(specifier) || /^(?:data|sass):/i.test(specifier)) return "remote";
  const clean = specifier.replace(/^~/, "");
  const beside = stylesheetAt(path11.resolve(path11.dirname(fromFile), clean), fromFile, paths);
  if (beside) return { file: beside };
  if (clean.startsWith(".") || path11.isAbsolute(clean)) return null;
  for (let dir = path11.dirname(fromFile); ; dir = path11.dirname(dir)) {
    for (const modules of ["web_modules", "node_modules"]) {
      const root = path11.join(dir, modules);
      const installed = paths.kind(root) === "directory" ? stylesheetAt(path11.join(root, clean), fromFile, paths) : null;
      if (installed) return { file: installed };
    }
    if (dir === path11.dirname(dir)) break;
  }
  try {
    const exported = paths.require(fromFile).resolve(clean);
    if (/\.(?:css|s[ac]ss|less|styl)$/i.test(exported)) return { file: exported };
  } catch {
  }
  return null;
}
function registerCssDemandStylesheets(rootDir, cssFiles) {
  const written = /* @__PURE__ */ new Set();
  const seen = /* @__PURE__ */ new Set();
  const queue = cssFiles.map((file) => path11.resolve(file));
  const paths = new StylesheetPaths();
  let unresolved = false;
  let onDemand = false;
  const readable = [];
  let indented = false;
  while (queue.length > 0) {
    const file = queue.shift();
    if (seen.has(file)) continue;
    if (seen.size >= STYLESHEET_CLOSURE_LIMIT) {
      unresolved = true;
      break;
    }
    seen.add(file);
    let text;
    try {
      text = fs10.readFileSync(file, "utf8");
    } catch {
      unresolved = true;
      continue;
    }
    for (const match of text.matchAll(CSS_CLASS_SELECTOR)) written.add(match[1]);
    const code = withoutCssComments(text);
    onDemand ||= ON_DEMAND_LAYER.test(code);
    indented ||= INDENTED_STYLESHEET.test(file);
    readable.push(code);
    for (const match of code.matchAll(CSS_IMPORT)) {
      const specifier = match[2] ?? match[3] ?? match[4];
      const resolved = match[1] || match[5] || !specifier ? null : resolveCssImport(file, specifier, paths);
      if (resolved === null) unresolved = true;
      else if (resolved !== "remote" && !seen.has(resolved.file)) queue.push(resolved.file);
    }
  }
  const names2 = /* @__PURE__ */ new Set();
  for (const name of written) names2.add(name.includes("\\") ? name.replace(/\\(.)/g, "$1") : name);
  const unknown = unresolved || onDemand && (indented || readable.some((code) => BUILT_CLASS_NAME.test(code)));
  const hash = getCacheKey(`css-demand-stylesheet-classes:v2
${unknown ? 1 : 0}
${Array.from(names2).sort().join("\n")}`);
  stylesheetClassesByRoot.set(canonicalPath(rootDir), { names: names2, unknown, hash, named: /* @__PURE__ */ new Map() });
}
function currentLayerHash(rootDir, recipe) {
  if (recipe === CONSERVATIVE_DEMAND_RECIPE) return "";
  return stylesheetClassesByRoot.get(canonicalPath(rootDir))?.hash ?? "";
}
function classBasisPath(rootDir) {
  return path11.join(cssDemandRoot(rootDir), "class-basis.v1.json");
}
function entriesUnderCurrentClasses(rootDir, persisted) {
  if (!persisted.classBasis) return null;
  const classes = stylesheetClassesByRoot.get(canonicalPath(rootDir));
  if (!classes || classes.unknown || classes.names.size === 0) return null;
  let basis;
  try {
    const text = fs10.readFileSync(classBasisPath(rootDir), "utf8");
    if (getCacheKey(text) !== persisted.classBasis) return null;
    basis = JSON.parse(text);
  } catch {
    return null;
  }
  if (basis.version !== 1 || basis.recipe !== persisted.recipe) return null;
  const before = new Set(basis.names);
  const moved = /* @__PURE__ */ new Set([...basis.names.filter((name) => !classes.names.has(name)), ...Array.from(classes.names).filter((name) => !before.has(name))]);
  const changed = { names: moved, unknown: false, hash: "", named: /* @__PURE__ */ new Map() };
  if (basis.candidates.some((candidate) => namesStylesheetClass(changed, candidate))) return null;
  return Object.fromEntries(
    Object.entries(persisted.entries).filter(([rel, entry]) => !!entry.contentHash && basis.files[rel] === entry.contentHash)
  );
}
function writeClassBasis(rootDir, recipe, facts) {
  const classes = stylesheetClassesByRoot.get(canonicalPath(rootDir));
  if (!classes || classes.unknown || classes.names.size === 0) return null;
  const candidates = /* @__PURE__ */ new Set();
  const files = {};
  for (const [rel, fact] of facts) {
    if (fact.uncertain || !Array.isArray(fact.candidates)) return null;
    for (const candidate of fact.candidates) candidates.add(candidate);
    files[rel] = fact.contentHash;
  }
  const basis = { version: 1, recipe, names: Array.from(classes.names).sort(), candidates: Array.from(candidates).sort(), files };
  const text = serializeFactJson(basis);
  try {
    writeJsonInto(classBasisPath(rootDir), basis, () => text);
  } catch {
    return null;
  }
  return getCacheKey(text);
}
function namesStylesheetClass(classes, candidate) {
  let named = classes.named.get(candidate);
  if (named === void 0) {
    named = classes.names.has(candidate);
    for (let index = 1; !named && index < candidate.length; index++) {
      named = !/[a-zA-Z0-9]/.test(candidate[index - 1]) && classes.names.has(candidate.slice(index));
    }
    classes.named.set(candidate, named);
  }
  return named;
}
function demandIdentityOf(rootDir, fact) {
  if (fact.uncertain) return `content:${fact.contentHash}`;
  const classes = stylesheetClassesByRoot.get(canonicalPath(rootDir));
  if (!classes || classes.names.size === 0 && !classes.unknown || !Array.isArray(fact.candidates)) {
    return `demand:${getCacheKey(fact.tokens.join("\n"))}`;
  }
  const demand = new Set(fact.tokens);
  for (const candidate of fact.candidates) {
    if (classes.unknown || namesStylesheetClass(classes, candidate)) demand.add(candidate);
  }
  return `demand:${getCacheKey(Array.from(demand).sort().join("\n"))}`;
}
var contentSetMembers = /* @__PURE__ */ new Set();
var pendingContentMembership = /* @__PURE__ */ new Map();
function dirStatKey(stat) {
  return `${stat.dev}:${stat.ino}:${stat.mtimeMs}:${stat.ctimeMs}`;
}
function contentDirsCurrent(dirs, observations) {
  if (observations) observePaths(observations, Object.keys(dirs));
  for (const [dir, key] of Object.entries(dirs)) {
    let stat;
    if (observations) {
      stat = observePath(observations, dir) ?? void 0;
      if (!stat) return false;
    } else {
      try {
        stat = fs10.statSync(dir, { throwIfNoEntry: false });
      } catch {
        return false;
      }
    }
    if (!stat || !stat.isDirectory() || dirStatKey(stat) !== key) return false;
  }
  return true;
}
function statOrNull(file) {
  try {
    return fs10.statSync(file, { throwIfNoEntry: false }) ?? null;
  } catch {
    return null;
  }
}
function fileExists(file) {
  return statOrNull(file)?.isFile() === true;
}
var zeroContentProofCounters = () => ({ contentProofs: 0, dirsMoved: 0, reglobs: 0, reglobMs: 0, setChanged: 0 });
var contentProofCounters = zeroContentProofCounters();
var contentListingCounters = { listingReuse: 0, relists: 0 };
var contentListingTotals = { listingReuse: 0, relists: 0 };
function takeCssDemandContentProofCounters() {
  const taken = contentProofCounters;
  contentProofCounters = zeroContentProofCounters();
  return taken;
}
function formatCssDemandContentProofCounters(counters) {
  return `proofs=${counters.contentProofs} dirsMoved=${counters.dirsMoved} reglobs=${counters.reglobs} reglob_ms=${counters.reglobMs} setChanged=${counters.setChanged}`;
}
var contentTransaction = null;
async function withCssDemandContentTransaction(run) {
  if (contentTransaction) return run();
  const opened = /* @__PURE__ */ new Map();
  contentTransaction = opened;
  try {
    return await run();
  } finally {
    if (contentTransaction === opened) contentTransaction = null;
  }
}
function sameMembers(left, right) {
  return left.length === right.length && left.every((file, index) => file === right[index]);
}
function provenListingFor(membership) {
  const listing = contentTransaction?.get(membership.root);
  if (!listing || listing.patterns !== JSON.stringify(membership.patterns) || !sameMembers(listing.files, membership.files)) {
    return null;
  }
  return contentIdentitiesCurrent(listing.identities) ? listing.identities : null;
}
function recordProvenListing(membership, identities) {
  contentTransaction?.set(membership.root, {
    patterns: JSON.stringify(membership.patterns),
    files: membership.files.slice(),
    identities
  });
}
function contentMembershipCurrent(rootDir, membership, observed, observations) {
  contentProofCounters.contentProofs += 1;
  for (const [file, present] of Object.entries(membership.statics ?? {})) {
    if (fileExists(file) !== present) {
      contentProofCounters.setChanged += 1;
      return false;
    }
  }
  const absentDirs = Array.isArray(membership.absentDirs) ? membership.absentDirs : null;
  if (absentDirs && contentIdentitiesCurrent({ dirs: membership.dirs, absentDirs }, observations)) return true;
  contentProofCounters.dirsMoved += 1;
  const listed = provenListingFor(membership);
  if (listed) {
    contentListingCounters.listingReuse += 1;
    contentListingTotals.listingReuse += 1;
    if (observed) observed.fresh = listed;
    return true;
  }
  const recordedDirs = [...Object.keys(membership.dirs), ...absentDirs ?? []];
  const before = absentDirs ? contentIdentities(recordedDirs) : null;
  if (observed) observed.fresh = before;
  if (before && absentDirs.every((dir) => before.absentDirs.includes(dir)) && Object.keys(membership.dirs).every((dir) => dir in before.dirs && membership.dirs[dir] !== UNCONFIRMED_CONTENT_DIR)) {
    const moved = Object.keys(membership.dirs).filter((dir) => before.dirs[dir] !== membership.dirs[dir]);
    try {
      const relisted = relistTailwindContentDirs(
        rootDir,
        membership.patterns,
        new Set(Object.keys(membership.dirs)),
        moved,
        membership.files,
        membership.statics ?? {},
        canonicalPath
      );
      if (relisted && sameMembers(relisted, membership.files)) {
        contentListingCounters.relists += 1;
        contentListingTotals.relists += 1;
        recordProvenListing(membership, before);
        return true;
      }
    } catch {
    }
  }
  const reglobStart = nowMs();
  let globbed;
  try {
    globbed = globTailwindContent(rootDir, membership.patterns);
  } catch {
    return false;
  }
  contentProofCounters.reglobs += 1;
  contentProofCounters.reglobMs += nowMs() - reglobStart;
  const files = Array.from(new Set(globbed.files.map((file) => canonicalPath(file)))).sort();
  if (!sameMembers(files, membership.files)) {
    contentProofCounters.setChanged += 1;
    return false;
  }
  if (before && sameDirectorySet(globbed.dirs, recordedDirs)) {
    recordProvenListing(membership, before);
    return true;
  }
  let fresh = null;
  try {
    const confirmed = confirmContentListing(rootDir, membership.patterns, globbed.dirs, Object.keys(membership.statics ?? {}));
    if (confirmed.identities && sameMembers(confirmed.files, membership.files)) fresh = confirmed.identities;
  } catch {
    fresh = null;
  }
  if (observed) observed.fresh = fresh;
  if (fresh) recordProvenListing(membership, fresh);
  return true;
}
var UNCONFIRMED_CONTENT_DIR = "unconfirmed";
function contentIdentities(dirs) {
  const out = {};
  const absent = [];
  for (const dir of new Set(dirs)) {
    let stat;
    try {
      stat = fs10.statSync(dir, { throwIfNoEntry: false });
    } catch {
      return null;
    }
    if (!stat) {
      absent.push(dir);
      continue;
    }
    if (!stat.isDirectory()) return null;
    out[dir] = dirStatKey(stat);
  }
  return { dirs: out, absentDirs: absent.sort() };
}
function contentIdentitiesCurrent(identities, observations) {
  if (!contentDirsCurrent(identities.dirs, observations)) return false;
  for (const dir of identities.absentDirs) {
    try {
      if (fs10.statSync(dir, { throwIfNoEntry: false }) !== void 0) return false;
    } catch {
      return false;
    }
  }
  return true;
}
function sameDirectorySet(listed, recorded) {
  const left = new Set(listed);
  const right = new Set(recorded);
  return left.size === right.size && Array.from(right).every((dir) => left.has(dir));
}
var contentConfirmListings = 0;
var contentConfirmListingsTotal = 0;
function confirmContentListing(rootDir, patterns, dirs, statics, guessed = false) {
  let expectedDirs = dirs;
  let expectedStatics = statics;
  let files = [];
  let lastStatics = statics;
  for (let attempt = 0; attempt < (guessed ? 3 : 2); attempt += 1) {
    const identities = contentIdentities(expectedDirs);
    const staticsBefore = Object.fromEntries(expectedStatics.map((file) => [file, fileExists(file)]));
    if (attempt > 0 || !guessed) {
      contentConfirmListings += 1;
      contentConfirmListingsTotal += 1;
    }
    const globbed = globTailwindContent(rootDir, patterns);
    files = Array.from(new Set(globbed.files.map((file) => canonicalPath(file)))).sort();
    if (identities && sameDirectorySet(globbed.dirs, expectedDirs) && sameDirectorySet(globbed.statics, expectedStatics)) {
      return { files, statics: staticsBefore, identities };
    }
    expectedDirs = globbed.dirs;
    expectedStatics = globbed.statics;
    lastStatics = globbed.statics;
  }
  return { files, statics: Object.fromEntries(lastStatics.map((file) => [file, fileExists(file)])), identities: null };
}
function registerCssDemandContentSet(rootDir) {
  return inDemandPass(rootDir, () => registerCssDemandContentSetInPass(rootDir));
}
function registerCssDemandContentSetInPass(rootDir) {
  const stateDir = path11.dirname(cssDemandRoot(rootDir));
  const oracle = tailwindDemandOracle(rootDir, stateDir);
  if (!oracle) return null;
  const recipe = oracle.recipe;
  const canonicalRoot = canonicalPath(rootDir);
  const built = readGraphStampIndex(graphStampIndexPath(rootDir));
  const servesMembership = (index) => index?.version === 3 && index.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && index.recipe === recipe && !!index.content && index.content.root === canonicalRoot;
  const prepared = servesMembership(built) ? null : usablePreparedStampIndex(rootDir, recipe);
  const fromPrepared = !!prepared && servesMembership(prepared);
  const persisted = fromPrepared ? prepared : built;
  let membership = null;
  const registerObserved = {};
  if (persisted?.version === 3 && persisted.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && persisted.recipe === recipe && persisted.content && persisted.content.root === canonicalRoot && contentMembershipCurrent(rootDir, persisted.content, registerObserved)) {
    const fresh = registerObserved.fresh;
    membership = fresh ? { ...persisted.content, dirs: fresh.dirs, absentDirs: fresh.absentDirs } : persisted.content;
    if (fromPrepared) preparedStampReuse.membership += 1;
  } else {
    let patterns;
    try {
      patterns = persisted?.recipe === recipe && persisted.content ? persisted.content.patterns : oracle.contentPatterns().patterns;
    } catch {
      return null;
    }
    const previous = persisted?.content;
    const guess = previous && previous.root === canonicalRoot && JSON.stringify(previous.patterns) === JSON.stringify(patterns) ? { dirs: [...Object.keys(previous.dirs), ...previous.absentDirs ?? []], statics: Object.keys(previous.statics ?? {}) } : { dirs: [], statics: [] };
    let listing;
    try {
      listing = confirmContentListing(rootDir, patterns, guess.dirs, guess.statics, true);
    } catch {
      return null;
    }
    membership = {
      root: canonicalRoot,
      patterns,
      files: listing.files,
      dirs: listing.identities ? listing.identities.dirs : { [canonicalRoot]: UNCONFIRMED_CONTENT_DIR },
      absentDirs: listing.identities ? listing.identities.absentDirs : [],
      statics: listing.statics
    };
  }
  pendingContentMembership.set(canonicalRoot, membership);
  for (const file of membership.files) contentSetMembers.add(file);
  graphSourceFilesByRoot.set(canonicalRoot, membership.files.slice());
  return membership.files.slice();
}
function cssDemandContentProof(stateDir, stamp, observations) {
  const index = readGraphStampIndex(path11.join(stateDir, "css-demand", "graph-stamp.v2.json"));
  if (!index || index.version !== 3 || index.stamp !== stamp) return { proven: false, reason: "stamp", movedMembers: [] };
  if (!index.content) return { proven: true };
  const observed = {};
  if (!contentMembershipCurrent(index.content.root, index.content, observed, observations)) {
    return { proven: false, reason: "membership", movedMembers: [] };
  }
  const movedMembers = [];
  const restated = {};
  const root = index.content.root;
  const memberPaths = memberAbsolutePaths(index.entries, root);
  const memberStatKeys = [];
  if (observations) {
    observePaths(observations, memberPaths);
    const moved = [];
    let at = 0;
    for (const entry of Object.values(index.entries)) {
      const abs = memberPaths[at++];
      const stat = observePath(observations, abs);
      const key = stat?.isFile() ? statIdentityKey(stat) : "";
      memberStatKeys.push(key);
      if (key !== "" && key !== entry.statKey && typeof entry.contentHash === "string") moved.push(abs);
    }
    observeContentHashes(observations, moved);
  }
  let memberAt = 0;
  for (const [relative, entry] of Object.entries(index.entries)) {
    const abs = memberPaths[memberAt];
    let statKey2 = memberStatKeys[memberAt++];
    if (statKey2 === void 0) {
      const stat = statOrNull(abs);
      statKey2 = stat?.isFile() ? statIdentityKey(stat) : "";
    }
    if (statKey2 === "") return { proven: false, reason: "membership", movedMembers: [] };
    if (statKey2 === entry.statKey) continue;
    if (typeof entry.contentHash === "string" && memberContentHash(abs, observations) === entry.contentHash) {
      restated[relative] = statKey2;
      continue;
    }
    movedMembers.push(canonicalPath(abs));
  }
  if (movedMembers.length > 0) return { proven: false, reason: "members", movedMembers: movedMembers.sort() };
  if (observed.fresh || Object.keys(restated).length > 0) {
    recordRestoredContentIdentities(stateDir, index, observed.fresh ?? null, restated);
  }
  return { proven: true };
}
function memberContentHash(file, observations) {
  try {
    return observations ? observeContentHash(observations, file) : getCacheKey(fs10.readFileSync(file));
  } catch {
    return null;
  }
}
function recordRestoredContentIdentities(stateDir, index, fresh, restated) {
  const indexPath = path11.join(stateDir, "css-demand", "graph-stamp.v2.json");
  try {
    const current = readGraphStampIndex(indexPath);
    if (!current || current.version !== 3 || current.stamp !== index.stamp || !current.content) return;
    const entries = { ...current.entries };
    for (const [relative, statKey2] of Object.entries(restated)) {
      if (entries[relative]) entries[relative] = { ...entries[relative], statKey: statKey2 };
    }
    writeJson(indexPath, {
      ...current,
      entries,
      content: fresh ? { ...current.content, dirs: fresh.dirs, absentDirs: fresh.absentDirs } : current.content
    });
  } catch {
  }
}
function warmCssDemandSourceFacts(rootDir, files) {
  return inDemandPass(rootDir, () => {
    const profile = createCssDemandProfile();
    for (const file of files) loadOrExtractSourceFact(rootDir, canonicalPath(file), profile);
    return profile;
  });
}
function cssDemandBearingFiles(rootDir, files) {
  return inDemandPass(rootDir, () => cssDemandBearingFilesInPass(rootDir, files));
}
function cssDemandBearingFilesInPass(rootDir, files) {
  const stateDir = path11.dirname(cssDemandRoot(rootDir));
  const oracle = tailwindDemandOracle(rootDir, stateDir);
  if (!oracle) {
    return {
      files: Array.from(files),
      narrowed: false,
      reason: `oracle-unavailable:${tailwindDemandOracleUnavailableReason(rootDir, stateDir) ?? "unknown"}`,
      graphFiles: files.length,
      bearing: 0,
      noFact: 0,
      recipeMismatch: 0,
      uncertain: 0
    };
  }
  const profile = createCssDemandProfile();
  const kept = [];
  let bearing = 0;
  let noFact = 0;
  let recipeMismatch = 0;
  let uncertain = 0;
  for (const file of files) {
    const fact = loadOrExtractSourceFact(rootDir, file, profile);
    if (!fact) {
      noFact += 1;
    } else if (fact.recipe !== oracle.recipe) {
      recipeMismatch += 1;
    } else if (fact.uncertain) {
      uncertain += 1;
    } else if (fact.tokenCount > 0 || (fact.candidates?.length ?? 0) > 0) {
      bearing += 1;
    } else {
      continue;
    }
    kept.push(file);
  }
  return { files: kept, narrowed: true, reason: null, graphFiles: files.length, bearing, noFact, recipeMismatch, uncertain };
}
var CSS_DEMAND_VIRTUAL_EXTENSION = "ionify-cssa";
function cssDemandVirtualContent(rootDir, narrowing) {
  if (!narrowing.narrowed || narrowing.noFact > 0 || narrowing.uncertain > 0 || narrowing.recipeMismatch > 0) return null;
  return inDemandPass(rootDir, () => {
    const profile = createCssDemandProfile();
    const tokens = /* @__PURE__ */ new Set();
    for (const file2 of narrowing.files) {
      const fact = loadOrExtractSourceFact(rootDir, file2, profile);
      if (!fact || fact.uncertain || !Array.isArray(fact.candidates)) return null;
      for (const candidate of fact.candidates) tokens.add(candidate);
    }
    const body = JSON.stringify(Array.from(tokens).sort());
    const hash = getCacheKey(`css-demand-virtual:v1
${body}`);
    const file = path11.join(cssDemandRoot(rootDir), "virtual", `${hash}.json`);
    try {
      if (!fs10.existsSync(file)) writeJson(file, { version: 1, hash, body });
    } catch {
      return null;
    }
    return { path: file, hash, tokens: tokens.size };
  });
}
function readCssDemandVirtualContent(ref) {
  if (!ref || typeof ref.path !== "string" || typeof ref.hash !== "string") return null;
  const record = readJson(ref.path);
  if (!record || record.version !== 1 || record.hash !== ref.hash || typeof record.body !== "string") return null;
  return getCacheKey(`css-demand-virtual:v1
${record.body}`) === ref.hash ? record.body : null;
}
function getCssDemandGraphSourceFiles(rootDir) {
  return graphSourceFilesByRoot.get(canonicalPath(rootDir))?.slice() ?? [];
}
function graphStampIndexPath(rootDir) {
  return path11.join(cssDemandRoot(rootDir), "graph-stamp.v2.json");
}
function preparedStampIndexPath(rootDir) {
  return path11.join(cssDemandRoot(rootDir), "prepared-stamp.v1.json");
}
function usablePreparedStampIndex(rootDir, recipe) {
  const prepared = readGraphStampIndex(preparedStampIndexPath(rootDir));
  return prepared?.version === 3 && prepared.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && prepared.recipe === recipe && (prepared.layerHash ?? "") === currentLayerHash(rootDir, recipe) ? prepared : null;
}
var preparedStampReuse = { membership: 0, entries: 0 };
function takeCssDemandPreparedStampReuse() {
  const out = preparedStampReuse;
  preparedStampReuse = { membership: 0, entries: 0 };
  return out;
}
function computePersistedStableTopologyStamp(rootDir, changedFiles, persisted, stepObservations) {
  const rootCanonical = canonicalPath(rootDir);
  const previousEntries = persisted.entries;
  const persistedFileCount = Number.isInteger(persisted.files) && persisted.files > 0 ? persisted.files : Object.keys(previousEntries).length;
  if (persistedFileCount === 0) return null;
  let previousStamp = typeof persisted.stamp === "string" && persisted.stamp.length > 0 ? persisted.stamp : null;
  if (!previousStamp) {
    const previousDemandEntries = Object.values(previousEntries).map((entry) => entry.demandEntry).sort();
    if (previousDemandEntries.length === 0) return null;
    previousStamp = getCacheKey(
      `css-demand-graph-stamp:v2
${previousDemandEntries.join("\n")}`
    );
  }
  if ((persisted.layerHash ?? "") !== currentLayerHash(rootDir, persisted.recipe)) return null;
  let candidates = changedFiles;
  let content = persisted.content;
  if (persisted.content) {
    if (persisted.content.root !== rootCanonical) return null;
    const observed = {};
    if (!contentMembershipCurrent(rootDir, persisted.content, observed, stepObservations)) return null;
    if (observed.fresh) content = { ...persisted.content, dirs: observed.fresh.dirs, absentDirs: observed.fresh.absentDirs };
    const statChanged = [];
    const memberObservations = stepObservations ?? /* @__PURE__ */ new Map();
    const memberFiles = memberAbsolutePaths(previousEntries, rootCanonical);
    observePaths(memberObservations, memberFiles);
    let memberIndex = 0;
    for (const entry of Object.values(previousEntries)) {
      const file = memberFiles[memberIndex++];
      let stat;
      try {
        stat = observePath(memberObservations, file);
      } catch {
        return null;
      }
      if (!stat || !stat.isFile()) return null;
      if (statIdentityKey(stat) !== entry.statKey) statChanged.push(file);
    }
    for (const file of persisted.content.files) contentSetMembers.add(file);
    candidates = Array.from(/* @__PURE__ */ new Set([...changedFiles, ...statChanged]));
  }
  const profile = createCssDemandProfile();
  const changedEntries = /* @__PURE__ */ new Map();
  const statRefreshed = /* @__PURE__ */ new Map();
  for (const changedFile of candidates) {
    const canonical = canonicalPath(changedFile);
    const rel = path11.relative(rootCanonical, canonical).split(path11.sep).join("/");
    if (rel.startsWith("../")) return null;
    if (!previousEntries[rel]) {
      continue;
    }
    let stat;
    try {
      stat = fs10.statSync(canonical);
    } catch {
      return null;
    }
    if (!stat.isFile()) return null;
    const fact = loadOrExtractSourceFact(rootDir, canonical, profile, false, previousEntries[rel].contentHash);
    if (!fact) return null;
    const demandIdentity = demandIdentityOf(rootDir, fact);
    const nextEntry = {
      statKey: statIdentityKey(stat),
      demandEntry: `${rel}:extractor=${fact.extractorVersion}:uncertain=${fact.uncertain ? 1 : 0}:reasons=${fact.uncertaintyReasons.join(",")}:${demandIdentity}`,
      contentHash: fact.contentHash
    };
    if (previousEntries[rel].demandEntry !== nextEntry.demandEntry) {
      changedEntries.set(rel, nextEntry);
    } else if (previousEntries[rel].statKey !== nextEntry.statKey) {
      statRefreshed.set(rel, nextEntry);
    }
  }
  if (changedEntries.size === 0) {
    if (persisted.stamp !== previousStamp || persisted.files !== persistedFileCount || statRefreshed.size > 0 || content !== persisted.content) {
      try {
        writeStampIndexJson(graphStampIndexPath(rootDir), {
          ...persisted,
          stamp: previousStamp,
          files: persistedFileCount,
          entries: { ...previousEntries, ...Object.fromEntries(statRefreshed) },
          ...content ? { content } : {}
        });
      } catch {
      }
    }
    return {
      files: persistedFileCount,
      stamp: previousStamp,
      changed: false
    };
  }
  const nextEntries = { ...previousEntries, ...Object.fromEntries(statRefreshed) };
  for (const [relative, entry] of changedEntries) nextEntries[relative] = entry;
  const entries = Object.values(nextEntries).map((entry) => entry.demandEntry).sort();
  const stamp = getCacheKey(`css-demand-graph-stamp:v2
${entries.join("\n")}`);
  try {
    writeStampIndexJson(graphStampIndexPath(rootDir), {
      version: 3,
      extractorVersion: CSS_CLASS_EXTRACTOR_VERSION,
      recipe: persisted.recipe,
      stamp,
      files: entries.length,
      entries: nextEntries,
      ...content ? { content } : {},
      ...persisted.layerHash ? { layerHash: persisted.layerHash } : {},
      ...persisted.classBasis ? { classBasis: persisted.classBasis } : {}
    });
  } catch {
  }
  return {
    files: entries.length,
    stamp,
    changed: previousStamp !== stamp
  };
}
function refreshCssDemandGraphContentStamp(rootDir, changedFiles, stepObservations) {
  return inDemandPass(rootDir, () => refreshCssDemandGraphContentStampInPass(rootDir, changedFiles, stepObservations));
}
function refreshCssDemandGraphContentStampInPass(rootDir, changedFiles, stepObservations) {
  const persisted = readGraphStampIndex(graphStampIndexPath(rootDir));
  if (persisted?.version !== 3 || persisted.extractorVersion !== CSS_CLASS_EXTRACTOR_VERSION || persisted.recipe !== demandRecipe(rootDir)) {
    return null;
  }
  return computePersistedStableTopologyStamp(rootDir, changedFiles, persisted, stepObservations);
}
function requiresCssDemandGraphContentStamp(facts) {
  if (facts.length === 0) return false;
  return facts.some((fact) => fact === null || fact.enabled === true && fact.files > 0);
}
function computeCssDemandGraphContentStamp(rootDir, options) {
  return inDemandPass(rootDir, () => computeCssDemandGraphContentStampInPass(rootDir, options));
}
function computeCssDemandGraphContentStampInPass(rootDir, options) {
  const files = getCssDemandGraphSourceFiles(rootDir);
  if (files.length === 0) return null;
  const rootCanonical = canonicalPath(rootDir);
  const profile = createCssDemandProfile();
  const indexPath = graphStampIndexPath(rootDir);
  const recipe = demandRecipe(rootDir);
  const persisted = readGraphStampIndex(indexPath);
  const layerHash = currentLayerHash(rootDir, recipe);
  const previousEntries = persisted?.version === 3 && persisted.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && persisted.recipe === recipe && (persisted.layerHash ?? "") === layerHash ? persisted.entries : {};
  const previousStamp = typeof persisted?.stamp === "string" && persisted.stamp.length > 0 ? persisted.stamp : (() => {
    const previousDemandEntries = Object.values(previousEntries).map((entry) => entry.demandEntry).sort();
    return previousDemandEntries.length > 0 ? getCacheKey(`css-demand-graph-stamp:v2
${previousDemandEntries.join("\n")}`) : null;
  })();
  const preparedEntries = Object.keys(previousEntries).length === 0 && !options?.prepared ? usablePreparedStampIndex(rootDir, recipe)?.entries ?? null : null;
  const classesMoved = !preparedEntries && options?.persist !== false && persisted?.version === 3 && persisted.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && persisted.recipe === recipe && !!persisted.layerHash && persisted.layerHash !== layerHash;
  const heldEntries = classesMoved ? entriesUnderCurrentClasses(rootDir, persisted) : null;
  const basisFacts = classesMoved && !heldEntries ? /* @__PURE__ */ new Map() : null;
  const reuseEntries = preparedEntries ?? heldEntries ?? previousEntries;
  const stableChangedFiles = options?.stableTopologyChangedFiles;
  if (stableChangedFiles && previousStamp && Object.keys(previousEntries).length === files.length) {
    const compact = computePersistedStableTopologyStamp(rootDir, stableChangedFiles, persisted);
    if (compact) return compact;
  }
  const nextEntries = {};
  const entries = [];
  for (const file of files) {
    const rel = path11.relative(rootCanonical, file).split(path11.sep).join("/");
    let stat;
    try {
      stat = fs10.statSync(file);
    } catch {
      continue;
    }
    if (!stat.isFile()) continue;
    const statKey2 = statIdentityKey(stat);
    const previous = reuseEntries[rel];
    if (previous?.statKey === statKey2 && typeof previous.demandEntry === "string") {
      nextEntries[rel] = previous;
      entries.push(previous.demandEntry);
      if (preparedEntries) preparedStampReuse.entries += 1;
      continue;
    }
    const fact = loadOrExtractSourceFact(rootDir, file, profile);
    if (!fact) continue;
    basisFacts?.set(rel, fact);
    if (reuseEntries === previousEntries && previous && previous.contentHash === fact.contentHash && typeof previous.demandEntry === "string") {
      nextEntries[rel] = { statKey: statKey2, demandEntry: previous.demandEntry, contentHash: fact.contentHash };
      entries.push(previous.demandEntry);
      contentReusedEntries += 1;
      continue;
    }
    const demandIdentity = demandIdentityOf(rootDir, fact);
    const demandEntry = `${rel}:extractor=${fact.extractorVersion}:uncertain=${fact.uncertain ? 1 : 0}:reasons=${fact.uncertaintyReasons.join(",")}:${demandIdentity}`;
    nextEntries[rel] = { statKey: statKey2, demandEntry, contentHash: fact.contentHash };
    entries.push(demandEntry);
  }
  entries.sort();
  const stamp = getCacheKey(`css-demand-graph-stamp:v2
${entries.join("\n")}`);
  const content = pendingContentMembership.get(rootCanonical);
  const classBasis = basisFacts ? writeClassBasis(rootDir, recipe, basisFacts) : heldEntries ? persisted.classBasis : persisted?.layerHash === layerHash && previousEntries === persisted?.entries ? persisted.classBasis : null;
  if (options?.persist !== false || options?.prepared) {
    try {
      writeStampIndexJson(options?.persist === false ? preparedStampIndexPath(rootDir) : indexPath, {
        version: 3,
        extractorVersion: CSS_CLASS_EXTRACTOR_VERSION,
        recipe,
        stamp,
        files: entries.length,
        entries: nextEntries,
        ...content ? { content } : {},
        ...layerHash ? { layerHash } : {},
        ...classBasis ? { classBasis } : {}
      });
    } catch {
    }
  }
  return {
    files: entries.length,
    stamp,
    changed: previousStamp !== stamp
  };
}
var CSS_DEMAND_PARALLEL_MIN_FILES = 64;
var CSS_DEMAND_WORKER_FILE_BATCH = 16;
var CSS_DEMAND_WORKER_CANDIDATE_BATCH = 256;
function cssDemandWorkerExtractFile(rootDir, oracle, recipe, file) {
  let stat;
  try {
    stat = fs10.statSync(file);
  } catch {
    return { kind: "none", file };
  }
  if (!stat.isFile()) return { kind: "none", file };
  const statKey2 = statIdentityKey(stat);
  let raw;
  try {
    raw = fs10.readFileSync(file);
  } catch {
    return { kind: "none", file };
  }
  const contentHash = getCacheKey(raw);
  const canonical = canonicalPath(file);
  const disk = storedSourceFact(rootDir, file, recipe, canonical, contentHash);
  if (disk) return { kind: "fact", file, statKey: statKey2, fact: disk };
  return {
    kind: "candidates",
    file,
    statKey: statKey2,
    canonical,
    contentHash,
    candidates: oracle.candidates(raw.toString("utf8"), canonical)
  };
}
function cssDemandWorkerCount(requested) {
  const fromEnv = Number.parseInt(process.env.IONIFY_CSS_DEMAND_WORKERS ?? "", 10);
  const value = requested ?? (Number.isFinite(fromEnv) ? fromEnv : void 0);
  if (value !== void 0) return Math.max(1, Math.min(32, value));
  return Math.max(1, Math.min(4, os2.availableParallelism() - 1));
}
function cssDemandWorkerEntry() {
  const here = fileURLToPath3(import.meta.url);
  const dir = path11.dirname(here);
  for (const candidate of [
    path11.join(dir, "css-demand-worker.js"),
    path11.join(dir, "..", "css-demand-worker.js")
  ]) {
    if (fs10.existsSync(candidate)) return candidate;
  }
  const source = path11.join(dir, "css-demand-worker.ts");
  if (!here.endsWith(".ts") || !fs10.existsSync(source)) return null;
  let tsLoader;
  try {
    tsLoader = import.meta.resolve("tsx/esm/api");
  } catch {
    return null;
  }
  const tsconfig = path11.resolve(dir, "..", "..", "..", "tsconfig.json");
  const bootstrap = [
    `import { register } from ${JSON.stringify(tsLoader)};`,
    `register({ tsconfig: ${JSON.stringify(tsconfig)} });`,
    `await import(${JSON.stringify(pathToFileURL(source).href)});`
  ].join("\n");
  return new URL(`data:text/javascript,${encodeURIComponent(bootstrap)}`);
}
var CssDemandWorkerSet = class {
  workers = [];
  failure = null;
  constructor(entry, count, rootDir, stateDir) {
    for (let i = 0; i < count; i++) {
      const worker = new Worker(entry, {
        workerData: { rootDir, stateDir },
        env: (0, import_environment_observation5.rawEnvironment)()
      });
      worker.on("error", (err) => {
        this.failure ??= err;
      });
      this.workers.push(worker);
    }
  }
  get size() {
    return this.workers.length;
  }
  async ready() {
    return Promise.all(this.workers.map((worker) => this.next(worker)).map(async (reply) => {
      const message = await reply;
      if (message.type !== "ready") throw new Error(`css-demand worker: unexpected ${message.type}`);
      return { recipe: message.recipe, setupMs: message.setupMs };
    }));
  }
  /** Run `jobs` over the workers, each worker pulling the next job when it replies. */
  async run(jobs, post, take) {
    const results = new Array(jobs.length);
    let nextJob = 0;
    await Promise.all(
      this.workers.map(async (worker) => {
        while (nextJob < jobs.length) {
          if (this.failure) throw this.failure;
          const id = nextJob++;
          const reply = this.next(worker);
          worker.postMessage(post(jobs[id], id));
          const message = await reply;
          if (message.type === "error") throw new Error(`css-demand worker: ${message.error}`);
          results[id] = take(message);
        }
      })
    );
    return results;
  }
  next(worker) {
    return new Promise((resolve, reject) => {
      const onMessage = (message) => {
        cleanup();
        resolve(message);
      };
      const onError = (err) => {
        cleanup();
        this.failure = err;
        reject(err);
      };
      const onExit = (code) => {
        cleanup();
        const err = new Error(`css-demand worker exited with code ${code}`);
        this.failure = err;
        reject(err);
      };
      const cleanup = () => {
        worker.off("message", onMessage);
        worker.off("error", onError);
        worker.off("exit", onExit);
      };
      worker.on("message", onMessage);
      worker.on("error", onError);
      worker.on("exit", onExit);
    });
  }
  async close() {
    await Promise.all(this.workers.map((worker) => worker.terminate().catch(() => 0)));
  }
};
function chunked(items, size) {
  const out = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}
var CSS_DEMAND_COLD_PREFETCH_MAX_WAIT_MS = 2e3;
var coldPrefetch = null;
async function runCssDemandColdPrefetch(rootDir) {
  const files = registerCssDemandContentSet(rootDir);
  if (!files) return { files: 0, facts: [] };
  computeCssDemandGraphContentStamp(rootDir);
  await awaitCssDemandFactWrites();
  const recipe = demandRecipe(rootDir);
  const facts = [];
  for (const file of files) {
    const proven = statKeyedContentHashes.get(file);
    const fact = proven && inMemorySourceFacts.get(`${canonicalPath(file)}:${proven.contentHash}:${recipe}`);
    if (fact) facts.push({ file, statKey: proven.statKey, fact });
  }
  return { files: files.length, facts };
}
function postcssCompilerPackages(configFile) {
  if (configFile === null || path11.basename(configFile) === "package.json") return [];
  try {
    const text = fs10.readFileSync(configFile, "utf8");
    return ["@tailwindcss/postcss", "tailwindcss", "autoprefixer"].filter(
      (name) => new RegExp(`(^|[^@\\w/-])${name}\\b`).test(text)
    );
  } catch {
    return [];
  }
}
function startCssDemandColdPrefetch(rootDir, ionifyDir) {
  if (coldPrefetch) return { started: false, reason: "already-running" };
  const stateDir = path11.dirname(cssDemandRoot(rootDir));
  if (fs10.existsSync(cssDemandRoot(rootDir))) return { started: false, reason: "cssa-state" };
  if (fs10.existsSync(path11.join(stateDir, CONFIG_EFFECTS_STATE_ENTRY))) return { started: false, reason: "config-effects-state" };
  if (fs10.existsSync(path11.join(ionifyDir, "production-publication"))) return { started: false, reason: "publication-state" };
  try {
    const req = createRequire7(path11.join(rootDir, "package.json"));
    const version = String(JSON.parse(fs10.readFileSync(req.resolve("tailwindcss/package.json"), "utf8")).version ?? "");
    if (!version.startsWith("3.")) return { started: false, reason: `tailwind-${version.split(".")[0] || "unknown"}` };
  } catch {
    return { started: false, reason: "no-tailwind" };
  }
  const configNames = ["js", "cjs", "mjs", "ts", "cts", "mts"];
  if (!configNames.some((ext) => fs10.existsSync(path11.join(rootDir, `tailwind.config.${ext}`)))) {
    return { started: false, reason: "no-tailwind-config" };
  }
  const postcssConfig = [
    ...configNames.map((ext) => `postcss.config.${ext}`),
    ".postcssrc",
    ".postcssrc.json",
    ".postcssrc.js",
    ".postcssrc.cjs"
  ].map((name) => path11.join(rootDir, name)).find((file) => fs10.existsSync(file));
  const compilerPackages3 = postcssCompilerPackages(postcssConfig ?? null);
  if (!compilerPackages3.includes("tailwindcss")) return { started: false, reason: "no-postcss-tailwind" };
  const entry = cssDemandWorkerEntry();
  if (!entry) return { started: false, reason: "worker-module-unavailable" };
  let worker;
  try {
    worker = new Worker(entry, { workerData: { rootDir, stateDir, prefetch: true }, env: (0, import_environment_observation5.rawEnvironment)() });
  } catch {
    return { started: false, reason: "worker-spawn-failed" };
  }
  worker.unref();
  const result = new Promise((resolve) => {
    worker.once(
      "message",
      (message) => resolve(
        message?.type === "prefetched" ? { ok: true, files: Number(message.files ?? 0), facts: message.facts ?? [] } : { ok: false, reason: String(message?.error ?? message?.type ?? "message") }
      )
    );
    worker.once("error", (err) => resolve({ ok: false, reason: err.message }));
    worker.once("exit", (code) => resolve({ ok: false, reason: `exit-${code}` }));
  });
  coldPrefetch = { worker, started: nowMs(), stateDir, result };
  return { started: true, compilerPackages: compilerPackages3 };
}
function measureCssConfigEffectInWorker(rootDir, stateDir, maxWaitMs = CSS_DEMAND_COLD_PREFETCH_MAX_WAIT_MS) {
  const entry = cssDemandWorkerEntry();
  if (!entry) return null;
  let worker;
  try {
    worker = new Worker(entry, { workerData: { rootDir, stateDir, configEffect: true }, env: (0, import_environment_observation5.rawEnvironment)() });
  } catch {
    return null;
  }
  worker.unref();
  const stop = () => worker.terminate();
  let chainMeasured = () => {
  };
  const chain = new Promise((resolve) => chainMeasured = resolve);
  const settled = new Promise((resolve) => {
    const timer = setTimeout(resolve, maxWaitMs);
    timer.unref();
    const done = () => {
      clearTimeout(timer);
      resolve();
    };
    worker.on(
      "message",
      (message) => message?.type === "chain-measured" ? chainMeasured(message.chain ?? null) : done()
    );
    worker.once("error", done);
    worker.once("exit", done);
  }).then(() => {
    chainMeasured(null);
    void stop();
  });
  return { chain, settled, stop };
}
async function settleCssDemandColdPrefetch(maxWaitMs = CSS_DEMAND_COLD_PREFETCH_MAX_WAIT_MS) {
  const running = coldPrefetch;
  if (!running) return null;
  coldPrefetch = null;
  const waitStart = nowMs();
  let timer = null;
  const timeout = new Promise((resolve) => {
    timer = setTimeout(() => resolve(null), Math.max(0, maxWaitMs));
  });
  const settled = await Promise.race([running.result, timeout]);
  if (timer) clearTimeout(timer);
  await running.worker.terminate();
  let outcome;
  let files = 0;
  if (settled?.ok) {
    outcome = "done";
    files = settled.files;
    for (const { file, statKey: statKey2, fact } of settled.facts) admitWorkerSourceFact(file, statKey2, fact);
  } else {
    outcome = settled ? `failed:${settled.reason.replace(/\s+/g, "_").slice(0, 120)}` : "terminated";
    discardColdPrefetchState(running.stateDir);
  }
  const now = nowMs();
  return { outcome, files, ms: Math.round(now - running.started), waitMs: Math.round(now - waitStart) };
}
function discardColdPrefetchState(stateDir) {
  inMemorySourceFacts.clear();
  statKeyedContentHashes.clear();
  for (const dir of [path11.join(stateDir, "css-demand"), path11.join(stateDir, CONFIG_EFFECTS_STATE_ENTRY)]) {
    try {
      fs10.rmSync(dir, { recursive: true, force: true });
    } catch {
    }
  }
}
function discardCssDemandColdPrefetchState(rootDir) {
  discardColdPrefetchState(path11.dirname(cssDemandRoot(rootDir)));
}
async function cancelCssDemandColdPrefetch() {
  const running = coldPrefetch;
  coldPrefetch = null;
  if (!running) return;
  await running.worker.terminate();
  discardColdPrefetchState(running.stateDir);
}
var pendingFactWriteJobs = /* @__PURE__ */ new Set();
async function awaitCssDemandFactWrites() {
  while (pendingFactWriteJobs.size > 0) await Promise.all(Array.from(pendingFactWriteJobs));
}
async function writeFactFilesAsync(facts) {
  const writes = packSourceFacts(facts);
  const dirs = new Set(writes.map(([diskPath]) => path11.dirname(diskPath)));
  for (const dir of dirs) {
    try {
      await fs10.promises.mkdir(dir, { recursive: true });
    } catch {
    }
  }
  let next = 0;
  const writer = async () => {
    while (next < writes.length) {
      const [diskPath, fact] = writes[next++];
      const tmp = `${diskPath}.${process.pid}.${threadId2}.${next}.tmp`;
      try {
        await fs10.promises.writeFile(tmp, serializeFactJson(fact), "utf8");
        await fs10.promises.rename(tmp, diskPath);
      } catch {
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(16, writes.length) }, writer));
}
async function extractCssDemandSourceFactsParallel(rootDir, files, options) {
  const started = nowMs();
  const profile = {
    mode: "skipped",
    reason: null,
    files: files.length,
    needed: 0,
    workers: 0,
    diskHits: 0,
    extracted: 0,
    uniqueCandidates: 0,
    setupMsMax: 0,
    extractMs: 0,
    classifyMs: 0,
    writeMs: 0,
    totalMs: 0
  };
  const done = (reason) => {
    profile.reason = reason;
    profile.totalMs = nowMs() - started;
    return profile;
  };
  const workerCount = cssDemandWorkerCount(options?.workers);
  if (workerCount <= 1) return done("workers=1");
  const entry = cssDemandWorkerEntry();
  if (!entry) return done("worker-module-unavailable");
  const stateDir = path11.dirname(cssDemandRoot(rootDir));
  const writes = [];
  const outcome = await withTailwindDemandPassAsync(rootDir, stateDir, async (oracle, recipe) => {
    writes.length = 0;
    if (!oracle || !recipe) return "oracle-unavailable";
    const persisted = readGraphStampIndex(graphStampIndexPath(rootDir));
    const indexed2 = persisted?.version === 3 && persisted.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && persisted.recipe === recipe ? persisted.entries : usablePreparedStampIndex(rootDir, recipe)?.entries ?? {};
    const rootCanonical = canonicalPath(rootDir);
    const needed = [];
    for (const file of new Set(files)) {
      if (!isCssDemandSourceFile(file) && !contentSetMembers.has(file)) continue;
      let stat;
      try {
        stat = fs10.statSync(file);
      } catch {
        continue;
      }
      if (!stat.isFile()) continue;
      const statKey2 = statIdentityKey(stat);
      const rel = path11.relative(rootCanonical, file).split(path11.sep).join("/");
      if (indexed2[rel]?.statKey === statKey2) continue;
      const memo = statKeyedContentHashes.get(file);
      if (memo?.statKey === statKey2 && inMemorySourceFacts.has(`${canonicalPath(file)}:${memo.contentHash}:${recipe}`)) {
        continue;
      }
      needed.push(file);
    }
    profile.needed = needed.length;
    if (needed.length < (options?.minFiles ?? CSS_DEMAND_PARALLEL_MIN_FILES)) return "below-threshold";
    const count = Math.min(workerCount, Math.ceil(needed.length / CSS_DEMAND_WORKER_FILE_BATCH));
    const workers = new CssDemandWorkerSet(entry, count, rootDir, stateDir);
    profile.workers = workers.size;
    try {
      const ready = await workers.ready();
      profile.setupMsMax = Math.max(...ready.map((item) => item.setupMs));
      if (ready.some((item) => item.recipe !== recipe)) return "recipe-mismatch";
      const extractStart = nowMs();
      const batches = await workers.run(
        chunked(needed, CSS_DEMAND_WORKER_FILE_BATCH),
        (batch, id) => ({ type: "extract", id, files: batch }),
        (reply) => reply.type === "extracted" ? reply.results : []
      );
      profile.extractMs = nowMs() - extractStart;
      const results = batches.flat();
      const unique = /* @__PURE__ */ new Set();
      for (const result of results) {
        if (result.kind === "candidates") for (const candidate of result.candidates) unique.add(candidate);
      }
      const uniqueList = Array.from(unique);
      profile.uniqueCandidates = uniqueList.length;
      const classifyStart = nowMs();
      const classified = await workers.run(
        chunked(uniqueList, CSS_DEMAND_WORKER_CANDIDATE_BATCH),
        (batch, id) => ({ type: "classify", id, candidates: batch }),
        (reply) => reply.type === "classified" ? reply.results : []
      );
      profile.classifyMs = nowMs() - classifyStart;
      const produces = /* @__PURE__ */ new Map();
      const flat = classified.flat();
      if (flat.length !== uniqueList.length) return "classification-incomplete";
      uniqueList.forEach((candidate, index) => produces.set(candidate, flat[index] === true));
      markTailwindDemandPassObserved(oracle);
      admitTailwindDemandRules(oracle, recipe, produces);
      for (const result of results) {
        if (result.kind === "fact") {
          admitWorkerSourceFact(result.file, result.statKey, result.fact);
          profile.diskHits += 1;
        } else if (result.kind === "candidates") {
          const candidates = sortedCandidates(result.candidates);
          const tokens = candidates.filter((candidate) => produces.get(candidate) === true);
          const fact = oracleSourceFact(recipe, result.canonical, result.contentHash, tokens, candidates);
          admitWorkerSourceFact(result.file, result.statKey, fact);
          writes.push([sourceFactPath(rootDir, result.file, result.contentHash, recipe), fact]);
          profile.extracted += 1;
        }
      }
      return null;
    } catch (err) {
      return `worker-error:${String(err instanceof Error ? err.message : err).split("\n")[0]}`;
    } finally {
      await workers.close();
    }
  });
  if (outcome === null) {
    profile.mode = "parallel";
    const writeStart = nowMs();
    const pending = writeFactFilesAsync(writes).finally(() => {
      profile.writeMs = nowMs() - writeStart;
      pendingFactWriteJobs.delete(pending);
    });
    pendingFactWriteJobs.add(pending);
  }
  return done(outcome);
}

export {
  fileStatIdentity,
  sameFileStatIdentity,
  observePaths,
  takeBatchedPathObservations,
  takePathObservationCounters,
  observePath,
  CONTENT_BATCH_MIN,
  observeContentHashes,
  observeContentHash,
  takeContentReadCounters,
  currentContentHash,
  isSourceFreshnessScoped,
  require_environment_observation,
  containsCallable,
  callableSourceIdentity,
  CONFIG_EFFECTS_STATE_ENTRY,
  tailwind3PipelineAdmissionReason,
  pinTailwindDemandOracle,
  readRawPostcssPlugins,
  tailwindConfigDeclaration,
  tailwindContentOutsideGraph,
  classifyTailwindPostcssPlugins,
  outputLeaseFileOf,
  resolveBuildOutDir,
  assertOutDirIsolated,
  TAILWIND4_POSTCSS_PLUGIN,
  pathAtOrInside,
  publishBuildOutDirForCss,
  unrecordedStateDirs,
  tailwind4Compiler,
  observeTailwind4Input,
  applyTailwind4SourcePolicy,
  tailwind4DemandWriterStats,
  tailwind4DemandRootStats,
  buildTailwind4DemandRecord,
  establishedTailwind4Scan,
  readTailwind4DemandRecord,
  tailwind4DemandGrew,
  require_preprocessor_resolution,
  import_css_dir_glob,
  walkCssDirDependency,
  isCssCasDirProof,
  currentCssDirProof,
  cssDirProofCurrent,
  dirProofsHeldSince,
  postcssConfigDiscovery,
  postcssChainLoadStart,
  measurePostcssChain,
  postcssChainLoadedUnder,
  inputsUnchangedSince,
  readSnapshotStart,
  readFilesUnchangedSince,
  cssConfigEffect,
  cssConfigEffectIdentity,
  cssMetaTailwindCompiled,
  postcssConfigRecordId,
  cssMetaConcealsUnloadedPostcssConfig,
  cssArtifactProofDeps,
  cssArtifactRecipeHash,
  computeDepsContentStampHash,
  buildCssCasDepProof,
  buildCssStylesheetDepProof,
  cssRecordedInputsCurrent,
  cssDirMembershipCurrent,
  cssDepProofIsCurrent,
  cssDemandCountersLine,
  buildCssDemandAnalysis,
  registerCssDemandGraphSourceFiles,
  registerCssDemandStylesheets,
  takeCssDemandContentProofCounters,
  formatCssDemandContentProofCounters,
  withCssDemandContentTransaction,
  registerCssDemandContentSet,
  cssDemandContentProof,
  warmCssDemandSourceFacts,
  cssDemandBearingFiles,
  CSS_DEMAND_VIRTUAL_EXTENSION,
  cssDemandVirtualContent,
  readCssDemandVirtualContent,
  takeCssDemandPreparedStampReuse,
  refreshCssDemandGraphContentStamp,
  requiresCssDemandGraphContentStamp,
  computeCssDemandGraphContentStamp,
  cssDemandWorkerExtractFile,
  cssDemandWorkerEntry,
  runCssDemandColdPrefetch,
  postcssCompilerPackages,
  startCssDemandColdPrefetch,
  measureCssConfigEffectInWorker,
  settleCssDemandColdPrefetch,
  discardCssDemandColdPrefetchState,
  cancelCssDemandColdPrefetch,
  extractCssDemandSourceFactsParallel
};
