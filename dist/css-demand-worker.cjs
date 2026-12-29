#!/usr/bin/env node
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/.pnpm/tsup@8.5.0_@swc+core@1.13.5_jiti@1.21.7_postcss@8.5.6_tsx@4.20.6_typescript@5.9.3_yaml@2.8.1/node_modules/tsup/assets/cjs_shims.js
var getImportMetaUrl, importMetaUrl;
var init_cjs_shims = __esm({
  "node_modules/.pnpm/tsup@8.5.0_@swc+core@1.13.5_jiti@1.21.7_postcss@8.5.6_tsx@4.20.6_typescript@5.9.3_yaml@2.8.1/node_modules/tsup/assets/cjs_shims.js"() {
    "use strict";
    getImportMetaUrl = () => typeof document === "undefined" ? new URL(`file:${__filename}`).href : document.currentScript && document.currentScript.src || new URL("main.js", document.baseURI).href;
    importMetaUrl = /* @__PURE__ */ getImportMetaUrl();
  }
});

// src/core/cache.ts
function getCacheKey(content) {
  return import_crypto.default.createHash("sha256").update(content).digest("hex");
}
var import_crypto;
var init_cache = __esm({
  "src/core/cache.ts"() {
    "use strict";
    init_cjs_shims();
    import_crypto = __toESM(require("crypto"), 1);
  }
});

// src/core/utils/realpath-scope.ts
function currentObservations() {
  return synchronousStep ?? invocationScope.getStore() ?? processInvocation ?? void 0;
}
function runInSynchronousRealpathStep(fn) {
  if (currentObservations() !== void 0) return fn();
  synchronousStep = { realpaths: /* @__PURE__ */ new Map(), moduleIds: /* @__PURE__ */ new Map(), carried: true };
  try {
    return fn();
  } finally {
    synchronousStep = null;
  }
}
function nativeRealpath(absPath) {
  const native2 = import_fs.default.realpathSync.native;
  return native2 ? native2(absPath) : import_fs.default.realpathSync(absPath);
}
function carriedRealpath(absPath, realpaths) {
  const parent = import_path.default.dirname(absPath);
  const stat = import_fs.default.statSync(absPath, { throwIfNoEntry: false });
  if (parent === absPath || stat === void 0 || !stat.isFile()) return nativeRealpath(absPath);
  let directory = realpaths.get(parent);
  if (directory === void 0) realpaths.set(parent, directory = nativeRealpath(parent));
  const identity = `${stat.dev}:${stat.ino}:${stat.size}:${stat.mtimeMs}:${stat.ctimeMs}`;
  const known = carriedLocations.get(absPath);
  if (known !== void 0 && known.directory === directory && known.stat === identity) return known.real;
  const real = nativeRealpath(absPath);
  if (import_fs.default.lstatSync(absPath).isSymbolicLink()) carriedLocations.delete(absPath);
  else carriedLocations.set(absPath, { directory, stat: identity, real });
  return real;
}
function invocationRealpath(absPath) {
  const observations = currentObservations();
  if (observations === void 0) return nativeRealpath(absPath);
  const hit = observations.realpaths.get(absPath);
  if (hit !== void 0) return hit;
  const real = observations.carried ? carriedRealpath(absPath, observations.realpaths) : nativeRealpath(absPath);
  observations.realpaths.set(absPath, real);
  return real;
}
var import_node_async_hooks, import_fs, import_path, invocationScope, synchronousStep, processInvocation, carriedLocations;
var init_realpath_scope = __esm({
  "src/core/utils/realpath-scope.ts"() {
    "use strict";
    init_cjs_shims();
    import_node_async_hooks = require("async_hooks");
    import_fs = __toESM(require("fs"), 1);
    import_path = __toESM(require("path"), 1);
    invocationScope = new import_node_async_hooks.AsyncLocalStorage();
    synchronousStep = null;
    processInvocation = null;
    carriedLocations = /* @__PURE__ */ new Map();
  }
});

// src/core/version.ts
var import_node_crypto;
var init_version = __esm({
  "src/core/version.ts"() {
    "use strict";
    init_cjs_shims();
    import_node_crypto = require("crypto");
  }
});

// src/native/native-loader.ts
function detectLinuxLibc(getReport = process.report?.getReport) {
  const report = typeof getReport === "function" ? getReport() : void 0;
  const header = report && typeof report === "object" && "header" in report ? report.header : void 0;
  const glibcVersionRuntime = header && typeof header === "object" && "glibcVersionRuntime" in header ? header.glibcVersionRuntime : void 0;
  return typeof glibcVersionRuntime === "string" && glibcVersionRuntime.length > 0 ? "gnu" : "musl";
}
function targetKey(platform, arch, libc) {
  if (platform === "linux") {
    return `${platform}-${arch}-${libc ?? detectLinuxLibc()}`;
  }
  if (platform === "win32") return `${platform}-${arch}-msvc`;
  return `${platform}-${arch}`;
}
function describeOriginalError(error) {
  if (error instanceof Error) return `${error.name}: ${error.message}`;
  return String(error);
}
function errorCode(error) {
  return error && typeof error === "object" && "code" in error ? String(error.code ?? "") : void 0;
}
function makeError(message, code, cause) {
  const error = new Error(message);
  error.name = "IonifyNativeBindingError";
  error.code = code;
  if (cause !== void 0) error.cause = cause;
  return error;
}
function selectNativePackage(platform, arch, libc) {
  const key = targetKey(platform, arch, libc);
  const selected = NATIVE_PACKAGE_BY_TARGET[key];
  if (selected) return selected;
  throw makeError(
    [
      `[Ionify] Unsupported native platform: ${key}.`,
      `Supported platforms: ${Object.keys(NATIVE_PACKAGE_BY_TARGET).join(", ")}.`,
      "Ionify did not attempt to load a binary for another platform."
    ].join("\n"),
    "IONIFY_UNSUPPORTED_NATIVE_PLATFORM"
  );
}
function findPackageRoot(startDir) {
  let dir = startDir;
  for (let i = 0; i < 8; i++) {
    const packagePath = import_path2.default.join(dir, "package.json");
    try {
      if (import_fs2.default.statSync(packagePath).isFile()) return dir;
    } catch {
    }
    const parent = import_path2.default.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return null;
}
function privateCheckoutBinding(moduleUrl) {
  const packageRoot = findPackageRoot(import_path2.default.dirname((0, import_url.fileURLToPath)(moduleUrl)));
  if (!packageRoot) return null;
  try {
    const packageJson = JSON.parse(
      import_fs2.default.readFileSync(import_path2.default.join(packageRoot, "package.json"), "utf8")
    );
    if (packageJson.name !== "ionify" || packageJson.private !== true) return null;
  } catch {
    return null;
  }
  const candidate = import_path2.default.join(packageRoot, "native", "ionify_core.node");
  try {
    return import_fs2.default.statSync(candidate).isFile() ? candidate : null;
  } catch {
    return null;
  }
}
function selectedPackageIsMissing(error, packageName) {
  return errorCode(error) === "MODULE_NOT_FOUND" && describeOriginalError(error).includes(packageName);
}
function loadFailure(platform, arch, libc, packageName, error) {
  const key = targetKey(platform, arch, libc);
  const missing = selectedPackageIsMissing(error, packageName);
  const guidance = missing ? [
    "The platform package was not installed. Optional dependencies may have been omitted or the install may be incomplete.",
    "Reinstall the main package without --omit=optional / --no-optional:",
    "  npm install @ionify/ionify",
    "  pnpm add @ionify/ionify"
  ] : [
    "The selected package exists, but Node could not load its native addon.",
    "Check that the package was not copied from a different OS/CPU and that the downloaded binary is intact."
  ];
  return makeError(
    [
      `[Ionify] Failed to load the native binding for ${key}.`,
      `Selected package: ${packageName}`,
      ...guidance,
      `Original Node error: ${describeOriginalError(error)}`
    ].join("\n"),
    missing ? "IONIFY_NATIVE_PACKAGE_MISSING" : "IONIFY_NATIVE_DLOPEN_FAILED",
    error
  );
}
function loadNativeBinding(options = {}) {
  const platform = options.platform ?? process.platform;
  const arch = options.arch ?? process.arch;
  const libc = platform === "linux" ? options.libc ?? detectLinuxLibc() : void 0;
  const packageName = selectNativePackage(platform, arch, libc);
  const requireFn = options.requireFn ?? (0, import_module.createRequire)(options.moduleUrl ?? importMetaUrl);
  try {
    return requireFn(packageName);
  } catch (selectedError) {
    const checkoutPath = options.privateCheckoutBindingPath === void 0 ? privateCheckoutBinding(options.moduleUrl ?? importMetaUrl) : options.privateCheckoutBindingPath;
    if (checkoutPath && selectedPackageIsMissing(selectedError, packageName)) {
      try {
        return requireFn(checkoutPath);
      } catch (checkoutError) {
        throw loadFailure(platform, arch, libc, checkoutPath, checkoutError);
      }
    }
    throw loadFailure(platform, arch, libc, packageName, selectedError);
  }
}
var import_fs2, import_path2, import_module, import_url, NATIVE_PACKAGE_BY_TARGET;
var init_native_loader = __esm({
  "src/native/native-loader.ts"() {
    "use strict";
    init_cjs_shims();
    import_fs2 = __toESM(require("fs"), 1);
    import_path2 = __toESM(require("path"), 1);
    import_module = require("module");
    import_url = require("url");
    NATIVE_PACKAGE_BY_TARGET = Object.freeze({
      "darwin-arm64": "@ionify/ionify-darwin-arm64",
      "darwin-x64": "@ionify/ionify-darwin-x64",
      "win32-arm64-msvc": "@ionify/ionify-win32-arm64-msvc",
      "win32-x64-msvc": "@ionify/ionify-win32-x64-msvc",
      "linux-arm64-gnu": "@ionify/ionify-linux-arm64-gnu",
      "linux-x64-gnu": "@ionify/ionify-linux-x64-gnu",
      "linux-arm64-musl": "@ionify/ionify-linux-arm64-musl",
      "linux-x64-musl": "@ionify/ionify-linux-x64-musl"
    });
  }
});

// src/native/index.ts
function shareGroupMemberLists(binding) {
  const read = binding?.depsActivePublications;
  if (!binding || !read) return;
  binding.depsActivePublications = (depsRoot) => {
    const publications = read(depsRoot);
    for (const publication of publications) {
      const owner = publication.chunkFilesOf;
      if (owner === void 0 || owner === null) continue;
      publication.chunkFiles = publications[owner].chunkFiles;
      publication.publicationMembers = publications[owner].publicationMembers;
      delete publication.chunkFilesOf;
    }
    return publications;
  };
}
var nativeBinding, native;
var init_native = __esm({
  "src/native/index.ts"() {
    "use strict";
    init_cjs_shims();
    init_version();
    init_native_loader();
    nativeBinding = loadNativeBinding();
    shareGroupMemberLists(nativeBinding);
    native = nativeBinding;
  }
});

// src/core/file-proof.ts
function fileStatIdentity(st) {
  return { dev: st.dev, ino: st.ino, mtimeMs: st.mtimeMs, ctimeMs: st.ctimeMs, size: st.size };
}
function sameFileStatIdentity(recorded, st) {
  return !!recorded && recorded.dev === st.dev && recorded.ino === st.ino && recorded.mtimeMs === st.mtimeMs && recorded.ctimeMs === st.ctimeMs && recorded.size === st.size;
}
function statFile(filePath) {
  try {
    return import_fs3.default.statSync(filePath, { throwIfNoEntry: false });
  } catch {
    return void 0;
  }
}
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
function proveFile(filePath) {
  const abs = import_path3.default.resolve(filePath);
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
        hash: getCacheKey(import_fs3.default.readFileSync(abs))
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
    return getCacheKey(import_fs3.default.readFileSync(proof.filePath)) === proof.hash;
  } catch {
    return false;
  }
}
var import_fs3, import_path3, MISSING_FILE_HASH, BatchPathStat, PATH_BATCH_MIN, pathObservationCounters, batchedPathObservations;
var init_file_proof = __esm({
  "src/core/file-proof.ts"() {
    "use strict";
    init_cjs_shims();
    import_fs3 = __toESM(require("fs"), 1);
    import_path3 = __toESM(require("path"), 1);
    init_cache();
    init_native();
    MISSING_FILE_HASH = "missing";
    BatchPathStat = class {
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
    PATH_BATCH_MIN = 64;
    pathObservationCounters = { observed: 0, reused: 0 };
    batchedPathObservations = 0;
  }
});

// src/core/utils/first-use.ts
function firstUse(specifier, pick = (loaded) => loaded) {
  let held;
  return () => (held ??= { value: pick(requireFromEngine(specifier)) }).value;
}
var import_module2, requireFromEngine, loadSwc, loadPostcss, loadPostcssLoadConfig, loadPostcssModules, loadPostcssModulesFileLoader, loadSelfsigned;
var init_first_use = __esm({
  "src/core/utils/first-use.ts"() {
    "use strict";
    init_cjs_shims();
    import_module2 = require("module");
    requireFromEngine = (0, import_module2.createRequire)(importMetaUrl);
    loadSwc = firstUse("@swc/core");
    loadPostcss = firstUse("postcss");
    loadPostcssLoadConfig = firstUse("postcss-load-config");
    loadPostcssModules = firstUse("postcss-modules");
    loadPostcssModulesFileLoader = firstUse(
      "postcss-modules/build/css-loader-core/loader",
      (loaded) => loaded.default
    );
    loadSelfsigned = firstUse("selfsigned");
  }
});

// src/core/utils/callable.ts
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
var init_callable = __esm({
  "src/core/utils/callable.ts"() {
    "use strict";
    init_cjs_shims();
  }
});

// src/core/worker/environment-observation.cjs
var require_environment_observation = __commonJS({
  "src/core/worker/environment-observation.cjs"(exports2, module2) {
    "use strict";
    init_cjs_shims();
    var STATE = Symbol.for("ionify.environmentObservation.v1");
    var provided = {};
    function provideBuiltins2(builtins) {
      for (const [name, value] of Object.entries(builtins)) if (!provided[name]) provided[name] = value;
    }
    function provideAsyncLocalStorage(AsyncLocalStorage3) {
      provideBuiltins2({ async_hooks: { AsyncLocalStorage: AsyncLocalStorage3 } });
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
      const AsyncLocalStorage3 = asyncLocalStorageClass();
      state = { storage: new AsyncLocalStorage3(), raw: null, proxy: null, open: 0 };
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
    async function observeEnvironmentAsync2(run, options) {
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
    function rawEnvironment7() {
      const state = process[STATE];
      return state && state.open > 0 && process.env === state.proxy ? state.raw : process.env;
    }
    function mergeEnvironmentReads3(...reads) {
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
    function compilerWalk(rootDir2) {
      const store = rawEnvironment7().IONIFY_DEPS_HASH;
      const kept = compilerWalkByDir.get(rootDir2);
      if (kept && kept.store === store) return kept;
      const fs14 = builtin("fs");
      const path14 = builtin("path");
      const roots = /* @__PURE__ */ new Set();
      const pending = COMPILER_SEEDS.map((name) => [rootDir2, name]);
      const installed = /* @__PURE__ */ new Map();
      const locate = (from, name) => {
        for (let dir = from; ; dir = path14.dirname(dir)) {
          if (path14.basename(dir) !== "node_modules") {
            const candidate = path14.join(dir, "node_modules", name);
            let found = installed.get(candidate);
            if (found === void 0) {
              const manifest = fs14.statSync(path14.join(candidate, "package.json"), { throwIfNoEntry: false });
              found = manifest ? fs14.realpathSync.native(candidate) : null;
              installed.set(candidate, found);
            }
            if (found !== null) return found;
          }
          if (path14.dirname(dir) === dir) return null;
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
          const root = dir + path14.sep;
          if (roots.has(root)) continue;
          roots.add(root);
          let json = null;
          try {
            json = JSON.parse(fs14.readFileSync(path14.join(dir, "package.json"), "utf8"));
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
      compilerWalkByDir.set(rootDir2, walk);
      return walk;
    }
    function compilerPackageRoots(rootDir2) {
      const walk = compilerWalk(rootDir2);
      while (walk.next()) {
      }
      return [...walk.roots].sort();
    }
    function compilerPackages4(rootDir2) {
      const loader = /[\\/]node_modules[\\/]postcss-load-config[\\/]/;
      let walk = null;
      return (file) => {
        if (loader.test(file)) return false;
        walk = walk || compilerWalk(rootDir2);
        for (const root of walk.roots) if (file.startsWith(root)) return true;
        for (let root = walk.next(); root; root = walk.next()) if (file.startsWith(root)) return true;
        return false;
      };
    }
    module2.exports = {
      observeEnvironment: observeEnvironment3,
      observeEnvironmentAsync: observeEnvironmentAsync2,
      rawEnvironment: rawEnvironment7,
      mergeEnvironmentReads: mergeEnvironmentReads3,
      compilerPackageRoots,
      compilerPackages: compilerPackages4,
      provideBuiltins: provideBuiltins2,
      provideAsyncLocalStorage
    };
  }
});

// src/core/config-effect.ts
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
function readEnvironmentNotes(notesPath, key) {
  if (notesPath === null) return null;
  try {
    const notes = JSON.parse(import_fs4.default.readFileSync(notesPath, "utf8"));
    if (notes.version !== 1 || notes.key !== key || !Array.isArray(notes.names)) return null;
    return { names: notes.names.filter((name) => typeof name === "string"), whole: notes.whole === true };
  } catch {
    return null;
  }
}
function writeAtomically(file, value) {
  try {
    import_fs4.default.mkdirSync(import_path4.default.dirname(file), { recursive: true });
    const tmp = `${file}.${process.pid}.${import_worker_threads.threadId}.${Date.now()}.tmp`;
    import_fs4.default.writeFileSync(tmp, JSON.stringify(value));
    import_fs4.default.renameSync(tmp, file);
  } catch {
  }
}
function noteConfigEnvironment(stateDir2, key, read) {
  if (stateDir2 === null || !read || !read.whole && read.names.length === 0) return false;
  const notesPath = notesPathOf(recordPathOf(stateDir2, key));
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
function configEffectIdentity(value) {
  return getCacheKey(JSON.stringify(callableSourceIdentity(value) ?? null));
}
function resolveConfigEffect(options) {
  const recordPath = options.stateDir === null ? null : recordPathOf(options.stateDir, options.key);
  let record = null;
  try {
    record = recordPath === null ? null : JSON.parse(import_fs4.default.readFileSync(recordPath, "utf8"));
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
  const inputs = options.discover().map((file) => import_path4.default.resolve(file));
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
        const resolved = import_path4.default.resolve(file);
        if (known.has(resolved)) continue;
        known.add(resolved);
        inputs.push(resolved);
        const proof = proveFile(resolved);
        if (!proof || proof.hash !== MISSING_FILE_HASH) persist = false;
        if (proof) proven.push(proof);
      }
      for (const file of observation.inputs) {
        const resolved = import_path4.default.resolve(file);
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
    return import_fs4.default.realpathSync(file);
  } catch {
    return file;
  }
}
function resolutionCandidates(base) {
  return [
    ...CANDIDATE_EXTENSIONS.map((ext) => base + ext),
    import_path4.default.join(base, "package.json"),
    ...CANDIDATE_EXTENSIONS.slice(1).map((ext) => import_path4.default.join(base, `index${ext}`))
  ];
}
function specifierBase(specifier, parent) {
  if (specifier.startsWith("file:")) {
    try {
      return (0, import_url2.fileURLToPath)(specifier);
    } catch {
      return null;
    }
  }
  if (specifier === "." || specifier === ".." || specifier.startsWith("./") || specifier.startsWith("../")) {
    return import_path4.default.resolve(import_path4.default.dirname(parent), specifier);
  }
  return import_path4.default.isAbsolute(specifier) ? specifier : null;
}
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
      return (0, import_url2.fileURLToPath)(url);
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
          if (!import_fs4.default.existsSync(candidate)) absent.add(candidate);
        }
      };
      let result;
      try {
        result = next(specifier, context);
      } catch (error) {
        noteCandidates();
        if (fromObserved && base === null && reason === void 0) {
          reason = `${import_path4.default.basename(parent)} could not resolve ${specifier}`;
        }
        throw error;
      }
      if (result.url.startsWith("node:")) {
        const name = result.url.slice(5);
        if (parent && !SIDE_INPUT_FREE_BUILTINS.has(name)) {
          moduleSideInputs.set(parent, `${import_path4.default.basename(parent)} uses node:${name}`);
          if (fromReached && reason === void 0) reason = `${import_path4.default.basename(parent)} uses node:${name}`;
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
            if (import_fs4.default.statSync(candidate, { throwIfNoEntry: false })?.isFile() && realpathOrSelf(candidate) !== loaded) {
              reason = `${import_path4.default.basename(parent)} resolves ${specifier} beside ${import_path4.default.basename(candidate)}`;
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
    if (reason === void 0 && !moduleSeen.has(current)) reason = `${import_path4.default.basename(current)} was loaded unobserved`;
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
  const base = import_path4.default.basename(file);
  const ext = import_path4.default.extname(base);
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
var import_fs4, import_path4, import_url2, import_worker_threads, nodeModule, import_async_hooks, import_environment_observation, CONFIG_EFFECTS_STATE_ENTRY, recordPathOf, notesPathOf, environmentIdentity, CANDIDATE_EXTENSIONS, SIDE_INPUT_FREE_BUILTINS, moduleSideInputs, moduleChildren, moduleSeen, requireCache;
var init_config_effect = __esm({
  "src/core/config-effect.ts"() {
    "use strict";
    init_cjs_shims();
    import_fs4 = __toESM(require("fs"), 1);
    import_path4 = __toESM(require("path"), 1);
    import_url2 = require("url");
    import_worker_threads = require("worker_threads");
    nodeModule = __toESM(require("module"), 1);
    init_first_use();
    init_cache();
    init_file_proof();
    init_callable();
    import_async_hooks = require("async_hooks");
    import_environment_observation = __toESM(require_environment_observation(), 1);
    (0, import_environment_observation.provideBuiltins)({ async_hooks: { AsyncLocalStorage: import_async_hooks.AsyncLocalStorage }, fs: import_fs4.default, path: import_path4.default, module: nodeModule });
    CONFIG_EFFECTS_STATE_ENTRY = "config-effects";
    recordPathOf = (stateDir2, key) => import_path4.default.join(stateDir2, CONFIG_EFFECTS_STATE_ENTRY, `${getCacheKey(key).slice(0, 24)}.json`);
    notesPathOf = (recordPath) => recordPath.replace(/\.json$/, ".env.json");
    environmentIdentity = (measured, env) => env ? getCacheKey(`${measured}:env:${env.digest}`) : measured;
    CANDIDATE_EXTENSIONS = ["", ".js", ".json", ".node", ".cjs", ".mjs", ".ts", ".cts", ".mts", ".tsx", ".jsx"];
    SIDE_INPUT_FREE_BUILTINS = /* @__PURE__ */ new Set([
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
    moduleSideInputs = /* @__PURE__ */ new Map();
    moduleChildren = /* @__PURE__ */ new Map();
    moduleSeen = /* @__PURE__ */ new Set();
    requireCache = () => nodeModule.createRequire(import_path4.default.join(process.cwd(), "noop.js")).cache;
  }
});

// src/core/css-compiler-closure.ts
function newestChange(paths, stat) {
  let newest = 0;
  for (const file of paths) {
    const at = stat(file)?.ctimeMs ?? 0;
    newest = Math.max(newest, at % 1e3 === 0 && at > 0 ? at + 2e3 : at);
  }
  return newest;
}
function nearestLockfile(rootDir2) {
  let dir = import_path5.default.resolve(rootDir2);
  for (let depth = 0; depth < 6; depth++) {
    for (const name of LOCKFILE_NAMES) {
      const candidate = import_path5.default.join(dir, name);
      if (import_fs5.default.statSync(candidate, { throwIfNoEntry: false })?.isFile()) return candidate;
    }
    const parent = import_path5.default.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return null;
}
function installationInputs(rootDir2) {
  const root = import_path5.default.resolve(rootDir2);
  const inputs = new Set(LOCKFILE_NAMES.map((name) => import_path5.default.join(root, name)));
  const lockfile = nearestLockfile(root);
  if (lockfile) inputs.add(lockfile);
  for (const dir of /* @__PURE__ */ new Set([root, lockfile ? import_path5.default.dirname(lockfile) : root])) {
    for (const name of INSTALLED_STATE) inputs.add(import_path5.default.join(dir, name));
  }
  return Array.from(inputs);
}
function lockfileDigest(rootDir2) {
  const lockfile = nearestLockfile(rootDir2);
  if (!lockfile) return "none";
  try {
    return getCacheKey(import_fs5.default.readFileSync(lockfile));
  } catch {
    return "missing";
  }
}
function packageNameOf(specifier) {
  const match = /^(@[a-z0-9~_-][\w.~-]*\/[a-z0-9~_-][\w.~-]*|[a-z0-9~_-][\w.~-]*)(?:\/|$)/i.exec(specifier);
  return match && match[1] !== "node_modules" ? match[1] : null;
}
function importsOf(file) {
  let stat;
  let source;
  try {
    stat = statKey(import_fs5.default.statSync(file));
    const known = moduleImports.get(file);
    if (known?.stat === stat) return known;
    source = import_fs5.default.readFileSync(file, "utf8");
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
function relativeModuleClosure(file) {
  const seen = /* @__PURE__ */ new Set();
  const queue = [import_path5.default.resolve(file)];
  while (queue.length > 0 && seen.size < MAX_LINKED_MODULES) {
    const current = queue.pop();
    if (seen.has(current)) continue;
    seen.add(current);
    for (const specifier of importsOf(current).relative) {
      const target = import_path5.default.resolve(import_path5.default.dirname(current), specifier);
      const resolved = MODULE_SUFFIXES.map((suffix) => target + suffix).find(
        (candidate) => import_fs5.default.statSync(candidate, { throwIfNoEntry: false })?.isFile()
      );
      if (resolved) queue.push(resolved);
    }
  }
  return Array.from(seen);
}
function resolvePackage(from, name) {
  for (let dir = from; ; dir = import_path5.default.dirname(dir)) {
    if (import_path5.default.basename(dir) !== "node_modules") {
      const manifest = import_path5.default.join(dir, "node_modules", name, "package.json");
      if (import_fs5.default.statSync(manifest, { throwIfNoEntry: false })?.isFile()) {
        return { manifest, directory: import_fs5.default.realpathSync(import_path5.default.dirname(manifest)) };
      }
    }
    if (import_path5.default.dirname(dir) === dir) return null;
  }
}
function installedFiles(directory, directories) {
  const files = [];
  const visit = (dir) => {
    directories?.add(dir);
    for (const entry of import_fs5.default.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === "node_modules") continue;
      const file = import_path5.default.join(dir, entry.name);
      if (entry.isDirectory()) visit(file);
      else if (entry.isFile() || import_fs5.default.statSync(file, { throwIfNoEntry: false })?.isFile()) files.push(file);
    }
  };
  visit(directory);
  return files;
}
function contentHashes(files) {
  const batch = native?.casBatchContentHash;
  const hashes = typeof batch === "function" ? batch(files) : files.map(() => null);
  return hashes.map((hash, index) => {
    if (hash) return hash;
    try {
      return getCacheKey(import_fs5.default.readFileSync(files[index]));
    } catch {
      return null;
    }
  });
}
function importedPackages(files) {
  return Array.from(new Set(files.flatMap((file) => importsOf(file).packages)));
}
function reachedModules(directory) {
  try {
    const entry = (0, import_module3.createRequire)(import_path5.default.join(directory, "package.json")).resolve(directory);
    return { files: relativeModuleClosure(entry), entry: true };
  } catch {
    return { files: installedFiles(directory).filter((file) => SCRIPT.test(file)), entry: false };
  }
}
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
  contentHashes(pending).forEach((hash, index) => {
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
  const linkTo = (found) => found && links.add(import_path5.default.dirname(found.manifest));
  const visit = (from, trusted) => {
    const queue = [];
    const add = (directory) => {
      if (packages.has(directory)) return;
      packages.set(directory, { name: import_path5.default.basename(directory), edges: [], linked: null });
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
        manifest = JSON.parse(import_fs5.default.readFileSync(import_path5.default.join(directory, "package.json"), "utf8"));
      } catch {
        gaps.push(`unreadable:${node.name}`);
        continue;
      }
      node.name = `${String(manifest.name)}@${String(manifest.version ?? "")}`;
      const optional = /* @__PURE__ */ new Set([...names(manifest.optionalDependencies), ...names(manifest.peerDependencies)]);
      const declared = /* @__PURE__ */ new Set([...names(manifest.dependencies), ...optional]);
      const linked = !directory.split(import_path5.default.sep).includes("node_modules");
      if (linked || !trusted) {
        const reached = reachedModules(directory);
        if (linked) {
          if (!reached.entry) gaps.push(`linked-entry:${node.name}`);
          node.linked = Array.from(/* @__PURE__ */ new Set([import_path5.default.join(directory, "package.json"), ...reached.files]));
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
    const from = import_fs5.default.statSync(seed.from, { throwIfNoEntry: false })?.isDirectory() ? seed.from : import_path5.default.dirname(seed.from);
    const found = resolvePackage(import_path5.default.resolve(from), seed.name);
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
      for (const node of packages.values()) for (const file of node.linked ?? []) directories.add(import_path5.default.dirname(file));
      for (const link of links) directories.add(import_path5.default.dirname(link));
      const statuses = /* @__PURE__ */ new Map();
      observePaths(statuses, files);
      changedAt = Math.max(
        newestChange([...files, ...directories], (file) => observePath(statuses, file)),
        newestChange(links, (link) => import_fs5.default.lstatSync(link, { throwIfNoEntry: false }))
      );
    }
    for (const [directory, files2] of filesOf) {
      const lines = files2.map((file) => {
        const hash = hashes.get(file);
        if (!hash) gaps.push(`unreadable:${packages.get(directory).name}`);
        return `${import_path5.default.relative(directory, file).replace(/\\+/g, "/")}\0${hash ?? "unreadable"}`;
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
function compilerEnvironmentValue(closure, rootDir2) {
  const digest = getCacheKey(JSON.stringify(closure.value));
  return closure.complete ? { closure: digest } : { closure: digest, lockfile: lockfileDigest(rootDir2) };
}
function enginePostcssSeeds() {
  const from = import_path5.default.dirname((0, import_url3.fileURLToPath)(importMetaUrl));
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
function browserslistTargets(rootDir2) {
  const files = [];
  for (let dir = import_path5.default.resolve(rootDir2); ; dir = import_path5.default.dirname(dir)) {
    for (const name of BROWSERSLIST_FILES) {
      const file = import_path5.default.join(dir, name);
      files.push(file);
      let source;
      try {
        if (!import_fs5.default.statSync(file, { throwIfNoEntry: false })?.isFile()) continue;
        source = import_fs5.default.readFileSync(file, "utf8");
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
    if (import_path5.default.dirname(dir) === dir) return { value: null, files };
  }
}
var import_fs5, import_path5, import_module3, import_url3, LOCKFILE_NAMES, INSTALLED_STATE, MAX_PACKAGES, MAX_LINKED_MODULES, SPECIFIER, BUILTINS, moduleImports, statKey, MODULE_SUFFIXES, names, SCRIPT, hashedFiles, BROWSERSLIST_FILES;
var init_css_compiler_closure = __esm({
  "src/core/css-compiler-closure.ts"() {
    "use strict";
    init_cjs_shims();
    import_fs5 = __toESM(require("fs"), 1);
    import_path5 = __toESM(require("path"), 1);
    import_module3 = require("module");
    import_url3 = require("url");
    init_cache();
    init_file_proof();
    init_native();
    LOCKFILE_NAMES = ["pnpm-lock.yaml", "package-lock.json", "yarn.lock", "bun.lock", "bun.lockb"];
    INSTALLED_STATE = ["node_modules/.package-lock.json", "node_modules/.pnpm/lock.yaml", "node_modules/.yarn-integrity", "node_modules/.yarn-state.yml"];
    MAX_PACKAGES = 4e3;
    MAX_LINKED_MODULES = 2e3;
    SPECIFIER = /(?:\brequire\(\s*|\bfrom\s*|\bimport\(\s*|\bimport\s*)["']([^"'\s]+)["']/g;
    BUILTINS = new Set(import_module3.builtinModules);
    moduleImports = /* @__PURE__ */ new Map();
    statKey = (stat) => `${stat.dev}:${stat.ino}:${stat.mtimeMs}:${stat.ctimeMs}:${stat.size}`;
    MODULE_SUFFIXES = ["", ".js", ".cjs", ".mjs", ".json", ".ts", ".cts", ".mts", "/index.js", "/index.cjs", "/index.mjs", "/index.ts"];
    names = (value) => value && typeof value === "object" ? Object.keys(value) : [];
    SCRIPT = /\.[cm]?[jt]s$/;
    hashedFiles = /* @__PURE__ */ new Map();
    BROWSERSLIST_FILES = ["browserslist", ".browserslistrc", "package.json"];
  }
});

// src/core/utils/css-ext.ts
var init_css_ext = __esm({
  "src/core/utils/css-ext.ts"() {
    "use strict";
    init_cjs_shims();
  }
});

// src/core/module-id.ts
var init_module_id = __esm({
  "src/core/module-id.ts"() {
    "use strict";
    init_cjs_shims();
    init_css_ext();
    init_realpath_scope();
  }
});

// src/core/output-lease-name.ts
function outputLeaseFileOf(canonicalOutDir) {
  return import_path6.default.join(import_path6.default.dirname(canonicalOutDir), `.${import_path6.default.basename(canonicalOutDir)}${OUTPUT_LEASE_SUFFIX}`);
}
function outputLeaseFileForScan(outDirAbs) {
  const abs = import_path6.default.resolve(outDirAbs);
  let present = true;
  try {
    import_fs6.default.lstatSync(abs);
  } catch (err) {
    if (err?.code !== "ENOENT") return null;
    present = false;
  }
  let canonical;
  if (present) {
    try {
      canonical = import_fs6.default.realpathSync.native(abs);
    } catch {
      return null;
    }
  } else {
    const rest = [import_path6.default.basename(abs)];
    let ancestor = import_path6.default.dirname(abs);
    for (; ; ) {
      try {
        const real = import_fs6.default.realpathSync.native(ancestor);
        if (!import_fs6.default.statSync(real).isDirectory()) return null;
        canonical = import_path6.default.join(real, ...rest);
        break;
      } catch (err) {
        if (err?.code !== "ENOENT") return null;
        if (lstatExists(ancestor)) return null;
        const parent = import_path6.default.dirname(ancestor);
        if (parent === ancestor) return null;
        rest.unshift(import_path6.default.basename(ancestor));
        ancestor = parent;
      }
    }
  }
  if (import_path6.default.dirname(canonical) === canonical) return null;
  return outputLeaseFileOf(canonical);
}
function lstatExists(candidate) {
  try {
    import_fs6.default.lstatSync(candidate);
    return true;
  } catch {
    return false;
  }
}
var import_fs6, import_path6, OUTPUT_LEASE_SUFFIX;
var init_output_lease_name = __esm({
  "src/core/output-lease-name.ts"() {
    "use strict";
    init_cjs_shims();
    import_fs6 = __toESM(require("fs"), 1);
    import_path6 = __toESM(require("path"), 1);
    OUTPUT_LEASE_SUFFIX = ".ionify-output.lease";
  }
});

// src/core/output-dir.ts
var init_output_dir = __esm({
  "src/core/output-dir.ts"() {
    "use strict";
    init_cjs_shims();
  }
});

// src/core/tailwind4-sources.ts
function pathAtOrInside(candidate, dir) {
  const rel = import_path7.default.relative(dir, candidate);
  return rel === "" || !rel.startsWith("..") && !import_path7.default.isAbsolute(rel);
}
function engineStateDir(rootDir2) {
  const fromEnv = (0, import_environment_observation2.rawEnvironment)().IONIFY_STATE_DIR;
  return import_path7.default.resolve(fromEnv && fromEnv.length > 0 ? fromEnv : import_path7.default.join(rootDir2, ".ionify"));
}
function engineOutDir(rootDir2) {
  const fromEnv = (0, import_environment_observation2.rawEnvironment)().IONIFY_OUT_DIR;
  return import_path7.default.resolve(fromEnv && fromEnv.length > 0 ? fromEnv : import_path7.default.join(rootDir2, "dist"));
}
function unrecordedStateDirs(messages, rootDir2) {
  if (messages.some((message) => message?.type === ENGINE_STATE_SOURCE_MESSAGE)) return [];
  const dir = engineStateDir(rootDir2);
  let real = dir;
  try {
    real = import_fs7.default.realpathSync(dir);
  } catch {
    real = dir;
  }
  return real === dir ? [dir] : [dir, real];
}
function tailwind4Compiler(rootDir2) {
  const key = import_path7.default.resolve(rootDir2);
  if (compilerMemo.has(key)) return compilerMemo.get(key) ?? null;
  let found = null;
  try {
    const entry = (0, import_module4.createRequire)(import_path7.default.join(key, "package.json")).resolve(TAILWIND4_POSTCSS_PLUGIN);
    let dir = import_path7.default.dirname(entry);
    for (let depth = 0; depth < 8; depth++) {
      const pkgPath = import_path7.default.join(dir, "package.json");
      if (import_fs7.default.existsSync(pkgPath)) {
        const pkg = JSON.parse(import_fs7.default.readFileSync(pkgPath, "utf8"));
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
      const parent = import_path7.default.dirname(dir);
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
    realRoot = import_fs7.default.realpathSync.native(root);
  } catch {
    return null;
  }
  return realRoot !== root && strictly(lease, realRoot) ? import_path7.default.join(root, import_path7.default.relative(realRoot, lease)) : null;
}
function tailwind4SourcePolicy(rootDir2, stateDir2 = engineStateDir(rootDir2), outDir = engineOutDir(rootDir2)) {
  const compiler2 = tailwind4Compiler(rootDir2);
  if (!compiler2 || !compiler2.negatedSources) return null;
  const root = import_path7.default.resolve(rootDir2);
  const strictlyInside = (dir) => {
    const abs = import_path7.default.resolve(dir);
    return abs !== root && pathAtOrInside(abs, root) ? abs : null;
  };
  const state = strictlyInside(stateDir2);
  const out = strictlyInside(outDir);
  const lease = engineLeaseFileInside(root, import_path7.default.resolve(outDir));
  const rel = (abs) => abs ? toPosix(import_path7.default.relative(root, abs)) : "-";
  return {
    identity: `v2:state=${rel(state)}:out=${rel(out)}:lease=${rel(lease)}`,
    version: compiler2.version,
    stateDir: state,
    outDir: out,
    leaseFile: lease
  };
}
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
  if (spec.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(spec) && !import_path7.default.isAbsolute(spec)) return null;
  const candidate = import_path7.default.resolve(fileDir, spec);
  try {
    return import_fs7.default.statSync(candidate).isFile() ? candidate : null;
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
      if (spec && pathAtOrInside(import_path7.default.resolve(fileDir, staticPrefix(spec[2])), dir)) hit = true;
      return void 0;
    }
    if (name === "import" || name === "reference" || name === "tailwind") {
      const sourceRoot = /source\(\s*(["'])((?:\\.|(?!\1).)*)\1\s*\)/i.exec(params);
      if (sourceRoot && pathAtOrInside(import_path7.default.resolve(fileDir, sourceRoot[2]), dir)) {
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
      imported = postcssApi.parse(import_fs7.default.readFileSync(file, "utf8"), { from: file });
    } catch {
      continue;
    }
    if (explicitSourceInside(imported, import_path7.default.dirname(file), dir, postcssApi, seen, depth + 1)) return true;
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
        const fileDir = import_path7.default.dirname(import_path7.default.resolve(from));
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
          let rel = toPosix(import_path7.default.relative(fileDir, dir));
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
function applyTailwind4SourcePolicy(pipeline, rootDir2) {
  const policy = tailwind4SourcePolicy(rootDir2);
  if (!policy || !policy.stateDir && !policy.outDir && !policy.leaseFile) return false;
  instantiateCreators(pipeline);
  const at = pipeline.findIndex(isTailwind4Plugin);
  if (at === -1) return false;
  const { supply, withdraw } = tailwind4SourcePlugins(policy);
  pipeline.splice(at, 1, supply, pipeline[at], withdraw);
  return true;
}
var import_fs7, import_module4, import_path7, import_environment_observation2, TAILWIND4_POSTCSS_PLUGIN, ENGINE_STATE_SOURCE_MESSAGE, toPosix, compilerMemo, QUOTED;
var init_tailwind4_sources = __esm({
  "src/core/tailwind4-sources.ts"() {
    "use strict";
    init_cjs_shims();
    import_fs7 = __toESM(require("fs"), 1);
    import_module4 = require("module");
    import_path7 = __toESM(require("path"), 1);
    init_output_lease_name();
    init_output_dir();
    import_environment_observation2 = __toESM(require_environment_observation(), 1);
    TAILWIND4_POSTCSS_PLUGIN = "@tailwindcss/postcss";
    ENGINE_STATE_SOURCE_MESSAGE = "ionify-engine-state-source";
    toPosix = (value) => value.replace(/\\+/g, "/");
    compilerMemo = /* @__PURE__ */ new Map();
    QUOTED = /(["'])((?:\\.|(?!\1).)*)\1/;
  }
});

// src/core/css-tailwind4-demand.ts
var init_css_tailwind4_demand = __esm({
  "src/core/css-tailwind4-demand.ts"() {
    "use strict";
    init_cjs_shims();
    init_cache();
    init_module_id();
    init_tailwind4_sources();
  }
});

// src/core/worker/css-dir-glob.cjs
var require_css_dir_glob = __commonJS({
  "src/core/worker/css-dir-glob.cjs"(exports2, module2) {
    "use strict";
    init_cjs_shims();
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
    module2.exports = { cssDirDependencyGlobRegExp: cssDirDependencyGlobRegExp2 };
  }
});

// src/core/worker/preprocessor-resolution.cjs
var require_preprocessor_resolution = __commonJS({
  "src/core/worker/preprocessor-resolution.cjs"(exports2, module2) {
    "use strict";
    init_cjs_shims();
    var UNOBSERVED_DIR_GLOB3 = "\0ionify:preprocessor-resolution-unobserved";
    function createPreprocessorResolution2(path14, fileURLToPath6) {
      const SASS_EXTS = [".sass", ".scss", ".css"];
      function sassFileVariants(dir, name, ext) {
        const out = [];
        for (const e of ext ? [ext] : SASS_EXTS) {
          for (const prefix of ["", "_"]) {
            out.push(path14.join(dir, `${prefix}${name}.import${e}`), path14.join(dir, `${prefix}${name}${e}`));
          }
        }
        return out;
      }
      function sassCandidates(base, spec) {
        const target = path14.join(base, spec);
        const ext = path14.extname(target);
        if (SASS_EXTS.includes(ext)) return sassFileVariants(path14.dirname(target), path14.basename(target, ext), ext);
        return [...sassFileVariants(path14.dirname(target), path14.basename(target), null), ...sassFileVariants(target, "index", null)];
      }
      function sassLoadedVariants(file) {
        const ext = path14.extname(file);
        if (!SASS_EXTS.includes(ext)) return [];
        const dir = path14.dirname(file);
        const stem = path14.basename(file, ext).replace(/^_/, "").replace(/\.import$/, "");
        if (stem === "index") {
          return [...sassFileVariants(path14.dirname(dir), path14.basename(dir), null), ...sassFileVariants(dir, "index", null)];
        }
        return sassFileVariants(dir, stem, null);
      }
      function sassResolutionObserver2() {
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
          return fileURLToPath6(url);
        } catch {
          return null;
        }
      }
      function sassResolutionDeps2({ misses, loadedFiles, loadPaths, userImporters }) {
        const loaded = new Set(loadedFiles.map((file) => path14.resolve(file)));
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
          for (const base of [path14.dirname(containingFile), ...loadPaths.map((p) => path14.resolve(String(p)))]) {
            const candidates = sassCandidates(base, spec);
            for (const candidate of candidates) out.add(candidate);
            if (candidates.some((candidate) => loaded.has(candidate))) break;
          }
        }
        for (const file of loaded) out.delete(file);
        return { deps: Array.from(out).sort(), unobserved };
      }
      function lessResolutionObserver2() {
        const requests2 = [];
        const seen = /* @__PURE__ */ new Set();
        let pluginManager = null;
        const record = (filename, currentDirectory) => {
          const key = `${currentDirectory}\0${filename}`;
          if (seen.has(key)) return;
          seen.add(key);
          requests2.push({ filename: String(filename), currentDirectory: currentDirectory == null ? null : String(currentDirectory) });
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
        return { plugin, requests: requests2, otherFileManagers };
      }
      const LESS_ABSOLUTE_RE = /^(?:[a-z-]+:|\/|\\|#)/i;
      const LESS_HAS_EXT_RE = /(\.[a-z]*$)|([?;].*)$/;
      function lessResolutionDeps2({ requests: requests2, loadedFiles, paths, prefixes, otherFileManagers }) {
        const loaded = new Set(loadedFiles.map((file) => path14.resolve(file)));
        const out = /* @__PURE__ */ new Set();
        let unobserved = otherFileManagers > 0;
        const prefixList = Array.isArray(prefixes) && prefixes.length ? prefixes.map(String) : [""];
        for (const request of requests2) {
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
              const full = path14.join(base, rawPath + prefix + name);
              const candidate = path14.resolve(LESS_HAS_EXT_RE.test(full) ? full : `${full}.less`);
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
        sassResolutionObserver: sassResolutionObserver2,
        sassResolutionDeps: sassResolutionDeps2,
        lessResolutionObserver: lessResolutionObserver2,
        lessResolutionDeps: lessResolutionDeps2
      };
    }
    module2.exports = { UNOBSERVED_DIR_GLOB: UNOBSERVED_DIR_GLOB3, createPreprocessorResolution: createPreprocessorResolution2 };
  }
});

// src/core/css-cas-proof.ts
function walkCssDirDependency(dir, glob) {
  const files = [];
  const dirs = [];
  const root = import_path8.default.resolve(dir);
  let stat;
  try {
    stat = import_fs8.default.statSync(root, { throwIfNoEntry: false });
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
      entries = import_fs8.default.readdirSync(current, { withFileTypes: true });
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
      const abs = import_path8.default.join(current, entry.name);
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
function postcssConfigDiscovery(rootDir2) {
  const stopDir = import_os.default.homedir();
  const files = [];
  let dir = import_path8.default.resolve(rootDir2);
  while (true) {
    for (const place of POSTCSS_CONFIG_SEARCH_PLACES) {
      const file = import_path8.default.join(dir, place);
      files.push(file);
      let content;
      try {
        if (!import_fs8.default.statSync(file, { throwIfNoEntry: false })?.isFile()) continue;
        content = import_fs8.default.readFileSync(file, "utf8");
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
    const parent = import_path8.default.dirname(dir) || import_path8.default.sep;
    if (dir === stopDir || dir === parent) return { files, selected: null };
    dir = parent;
  }
}
function postcssConfigEffect(rootDir2, stateDir2, onMeasured) {
  const environment = Object.fromEntries(
    CSS_TARGET_VARIABLES.filter((name) => process.env[name]).map((name) => [name, process.env[name]])
  );
  const configuredTargets = process.env.BROWSERSLIST_CONFIG ? [import_path8.default.resolve(process.env.BROWSERSLIST_CONFIG)] : [];
  const observe = (selected2, content) => {
    const modules = selected2 && import_path8.default.basename(selected2) !== "package.json" ? relativeModuleClosure(selected2) : [];
    const sources = [];
    for (const file of selected2 ? modules.length > 0 ? modules : [selected2] : []) {
      let source;
      try {
        source = import_fs8.default.readFileSync(file, "utf8");
      } catch {
        sources.push({ unreadable: import_path8.default.basename(file) });
        continue;
      }
      if (import_path8.default.basename(file) !== "package.json") {
        sources.push(normalizeConfigSource(file, source));
        continue;
      }
      try {
        sources.push({ json: JSON.parse(source).postcss });
      } catch {
        sources.push({ raw: source });
      }
    }
    const targets = browserslistTargets(rootDir2);
    const seeds = enginePostcssSeeds();
    const named = (value, from) => {
      for (const name of packageWords(JSON.stringify(value ?? null))) {
        seeds.push({ from, name, speculative: true, trusted: name === "tailwindcss" || name.startsWith("@tailwindcss/") });
      }
    };
    if (selected2) named(sources, selected2);
    if (targets.value) named(targets.value, rootDir2);
    const closure = installedCompilerClosure(seeds, { content, changeTime: content && onMeasured !== void 0 });
    return { modules, sources, targets, closure, browserslist: closure.packages.has("browserslist") };
  };
  let selected = null;
  const key = postcssConfigEffectKey(rootDir2, environment);
  const effect = resolveConfigEffect({
    stateDir: stateDir2,
    key,
    environment: { compiler: (0, import_environment_observation3.compilerPackages)(rootDir2) },
    discover: () => {
      const discovery = postcssConfigDiscovery(rootDir2);
      selected = discovery.selected;
      const { modules, targets, closure, browserslist } = observe(selected, false);
      return Array.from(
        /* @__PURE__ */ new Set([
          ...discovery.files,
          ...modules,
          ...installationInputs(rootDir2),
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
        environment: compilerEnvironmentValue(closure, rootDir2),
        ...browserslist ? { targets: targets.value, variables: environment, configured: configuredTargets.map((file) => proveFile(file)?.hash ?? null) } : {}
      };
    }
  });
  return { identity: effect.identity, inputs: effect.inputs, environment: effect.environment, key };
}
function postcssConfigEffectKey(rootDir2, environment) {
  return `postcss:v4:${import_path8.default.resolve(rootDir2)}${Object.keys(environment).length > 0 ? `:${JSON.stringify(environment)}` : ""}`;
}
function postcssChainCandidates(rootDir2) {
  return [
    ...postcssConfigDiscovery(rootDir2).files,
    ...installationInputs(rootDir2),
    ...browserslistTargets(rootDir2).files,
    ...process.env.BROWSERSLIST_CONFIG ? [import_path8.default.resolve(process.env.BROWSERSLIST_CONFIG)] : []
  ];
}
function postcssChainLoadStart(rootDir2) {
  const { selected } = postcssConfigDiscovery(rootDir2);
  return {
    absent: absentFiles(postcssChainCandidates(rootDir2)),
    modules: selected && import_path8.default.basename(selected) !== "package.json" ? relativeModuleClosure(selected) : [],
    since: Date.now()
  };
}
function measurePostcssChain(rootDir2, stateDir2) {
  let measured = null;
  const effect = postcssConfigEffect(rootDir2, stateDir2, (value) => measured = value);
  if (!measured) return null;
  const { changedAt, modules } = measured;
  const absent = absentFiles(effect.inputs);
  return {
    identity: effect.identity,
    changedAt: Math.max(changedAt, newestChange(effect.inputs, (file) => import_fs8.default.statSync(file, { throwIfNoEntry: false }))),
    absent,
    modules
  };
}
function cssConfigEffect(rootDir2, stateDir2) {
  const postcss = postcssConfigEffect(rootDir2, stateDir2);
  const effect = {
    identity: postcss.identity,
    inputs: postcss.inputs,
    tailwind: tailwindDemandOracle(rootDir2, stateDir2)?.recipe ?? null,
    tailwind4Sources: tailwind4SourcePolicy(rootDir2, stateDir2)?.identity ?? null,
    environment: postcss.environment
  };
  effectRefresh.set(effect, (read) => {
    noteConfigEnvironment(stateDir2, postcss.key, read);
    const fresh = cssConfigEffect(rootDir2, stateDir2);
    Object.assign(effect, fresh);
    effectRefresh.set(effect, effectRefresh.get(fresh));
  });
  return effect;
}
var import_fs8, import_os, import_path8, import_environment_observation3, import_css_dir_glob, import_preprocessor_resolution, CSS_DIR_DEPENDENCY_MAX_FILES, CSS_DIR_DEPENDENCY_SKIP, POSTCSS_CONFIG_SEARCH_PLACES, CSS_TARGET_VARIABLES, absentFiles, effectRefresh;
var init_css_cas_proof = __esm({
  "src/core/css-cas-proof.ts"() {
    "use strict";
    init_cjs_shims();
    import_fs8 = __toESM(require("fs"), 1);
    import_os = __toESM(require("os"), 1);
    import_path8 = __toESM(require("path"), 1);
    init_cache();
    init_config_effect();
    import_environment_observation3 = __toESM(require_environment_observation(), 1);
    init_css_compiler_closure();
    init_file_proof();
    init_css_demand_tailwind();
    init_module_id();
    init_tailwind4_sources();
    init_css_tailwind4_demand();
    import_css_dir_glob = __toESM(require_css_dir_glob(), 1);
    import_preprocessor_resolution = __toESM(require_preprocessor_resolution(), 1);
    CSS_DIR_DEPENDENCY_MAX_FILES = 5e3;
    CSS_DIR_DEPENDENCY_SKIP = /* @__PURE__ */ new Set(["node_modules", ".git", ".ionify", "dist"]);
    POSTCSS_CONFIG_SEARCH_PLACES = [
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
    CSS_TARGET_VARIABLES = ["BROWSERSLIST", "BROWSERSLIST_CONFIG", "BROWSERSLIST_ENV", "AUTOPREFIXER_GRID"];
    absentFiles = (files) => files.filter((file) => !import_fs8.default.statSync(file, { throwIfNoEntry: false })?.isFile());
    effectRefresh = /* @__PURE__ */ new WeakMap();
  }
});

// src/core/loaders/tailwind3-capability.ts
function readObserved(file, observer) {
  const before = observer ? import_fs9.default.statSync(file) : null;
  const bytes = import_fs9.default.readFileSync(file);
  if (observer && before) observer.files.set(file, { id: fileStatIdentity(before), sha: sha256(bytes) });
  return bytes;
}
function resolveRelative(fromFile, specifier, observer) {
  const base = import_path9.default.resolve(import_path9.default.dirname(fromFile), specifier);
  for (const candidate of [base, `${base}.js`, `${base}.json`, import_path9.default.join(base, "index.js")]) {
    try {
      if (import_fs9.default.statSync(candidate).isFile()) return candidate;
    } catch {
    }
    observer?.misses.add(candidate);
  }
  return null;
}
function tailwind3CapabilityModules(packageDir, roots = TAILWIND3_CAPABILITY_ROOTS, observer) {
  const pkg = import_path9.default.resolve(packageDir);
  const out = {};
  const queue = [];
  for (const root of roots) {
    const file = import_path9.default.join(pkg, root);
    try {
      if (!import_fs9.default.statSync(file).isFile()) return null;
    } catch {
      return null;
    }
    queue.push(file);
  }
  while (queue.length > 0) {
    const file = queue.pop();
    const rel = import_path9.default.relative(pkg, file).split(import_path9.default.sep).join("/");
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
  const pkg = import_path9.default.resolve(packageDir);
  const outDir = import_path9.default.join(pkg, "out");
  const files = {};
  const walk = (dir) => {
    let entries;
    try {
      if (observer) observer.dirs.set(dir, fileStatIdentity(import_fs9.default.statSync(dir)));
      entries = import_fs9.default.readdirSync(dir, { withFileTypes: true });
    } catch {
      return false;
    }
    for (const entry of entries) {
      const abs = import_path9.default.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!walk(abs)) return false;
      } else if (entry.isFile() && entry.name.endsWith(".js")) {
        files[import_path9.default.relative(pkg, abs).split(import_path9.default.sep).join("/")] = sha256(readObserved(abs, observer));
      }
    }
    return true;
  };
  if (!walk(outDir) || Object.keys(files).length === 0) return null;
  return files;
}
function packageKey(dir) {
  let head = import_path9.default.resolve(dir);
  const tail = [];
  while (true) {
    try {
      return import_path9.default.join(import_fs9.default.realpathSync(head), ...tail);
    } catch {
      const parent = import_path9.default.dirname(head);
      if (parent === head) return import_path9.default.resolve(dir);
      tail.unshift(import_path9.default.basename(head));
      head = parent;
    }
  }
}
function tailwind3CapabilityAdmission(tailwindPackageDir, stateDir2) {
  const key = packageKey(tailwindPackageDir);
  const cached = admissionByPackage.get(key);
  if (cached) return cached;
  const result = stateDir2 ? admissionWithRecord(key, stateDir2) : computeAdmission(key);
  admissionByPackage.set(key, result);
  return result;
}
function resolveFastGlobDir(pkg) {
  try {
    return import_path9.default.dirname((0, import_module5.createRequire)(import_path9.default.join(pkg, "package.json")).resolve("fast-glob/package.json"));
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
function capabilityRecordPath(stateDir2, pkg) {
  return import_path9.default.join(stateDir2, "css-demand", "tw3-capability", `${sha256(pkg).slice(0, 32)}.v${CAPABILITY_RECORD_VERSION}.json`);
}
function readCapabilityRecord(file, pkg) {
  let raw;
  try {
    raw = JSON.parse(import_fs9.default.readFileSync(file, "utf8"));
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
      st = import_fs9.default.statSync(file, { throwIfNoEntry: false });
    } catch {
      return false;
    }
    if (!st || !st.isFile()) return false;
    if (sameFileStatIdentity(id, st)) continue;
    let bytes;
    try {
      bytes = import_fs9.default.readFileSync(file);
    } catch {
      return false;
    }
    if (sha256(bytes) !== sha) return false;
    refreshed.set(file, fileStatIdentity(st));
  }
  for (const miss of record.misses) {
    try {
      if (import_fs9.default.statSync(miss).isFile()) return false;
    } catch {
    }
  }
  for (const [dir, id] of record.dirs) {
    let st;
    try {
      st = import_fs9.default.statSync(dir, { throwIfNoEntry: false });
    } catch {
      return false;
    }
    if (!st || !st.isDirectory() || !sameFileStatIdentity(id, st)) return false;
  }
  return true;
}
function writeCapabilityRecord(file, record) {
  try {
    import_fs9.default.mkdirSync(import_path9.default.dirname(file), { recursive: true });
    const tmp = `${file}.${process.pid}.${import_crypto2.default.randomBytes(4).toString("hex")}.tmp`;
    import_fs9.default.writeFileSync(tmp, JSON.stringify(record));
    import_fs9.default.renameSync(tmp, file);
  } catch {
  }
}
function admissionWithRecord(pkg, stateDir2) {
  const file = capabilityRecordPath(stateDir2, pkg);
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
function tailwind3PipelineAdmissionReason(rootDir2, stateDir2) {
  let packageDir;
  try {
    packageDir = import_path9.default.dirname((0, import_module5.createRequire)(import_path9.default.join(import_path9.default.resolve(rootDir2), "package.json")).resolve("tailwindcss/package.json"));
  } catch {
    return "tailwind3-capability-unresolvable";
  }
  return tailwind3CapabilityAdmission(packageDir, stateDir2).reason;
}
var import_crypto2, import_fs9, import_module5, import_path9, TAILWIND3_CAPABILITY_ROOTS, TAILWIND3_ADMITTED_FINGERPRINTS, FAST_GLOB_ADMITTED_FINGERPRINTS, sha256, RELATIVE_REQUIRE, admissionByPackage, CAPABILITY_RECORD_VERSION, capabilityRecordCounters, isIdentity;
var init_tailwind3_capability = __esm({
  "src/core/loaders/tailwind3-capability.ts"() {
    "use strict";
    init_cjs_shims();
    import_crypto2 = __toESM(require("crypto"), 1);
    import_fs9 = __toESM(require("fs"), 1);
    import_module5 = require("module");
    import_path9 = __toESM(require("path"), 1);
    init_file_proof();
    TAILWIND3_CAPABILITY_ROOTS = [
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
    TAILWIND3_ADMITTED_FINGERPRINTS = {
      "4b7c38e4e8d64f7617a958bd678c7cd2de342401a3b428c0f6e69cc36d46642a": ["3.4.18"],
      "b072943c3f0df9968ce0cb689bcb4209c27cd325191a11a0725a8523413c86ee": ["3.4.19"],
      "ffaded925465c491386b9cd98aa02f26066946c022f6da521269b90659373158": ["3.4.17"],
      "e34d80cbc678af6ecbb71096c4c01b79ad00361d08943b5cd02d6f50c67b6afa": ["3.4.16"],
      "b218bf41b757d3ea2921287ee22b9aadb442bb12db0d89b02b624ce6d37403c5": ["3.4.15"]
    };
    FAST_GLOB_ADMITTED_FINGERPRINTS = {
      "05bf523a1f2a57d8a9500889740049fcdb37694cbde3a2ff11f76854e8b8c8cd": ["3.3.3"]
    };
    sha256 = (data) => import_crypto2.default.createHash("sha256").update(data).digest("hex");
    RELATIVE_REQUIRE = /require\(\s*["'](\.{1,2}\/[^"']+)["']\s*\)/g;
    admissionByPackage = /* @__PURE__ */ new Map();
    CAPABILITY_RECORD_VERSION = 1;
    capabilityRecordCounters = { reused: 0, rehashed: 0, computed: 0 };
    isIdentity = (value) => !!value && typeof value === "object" && ["dev", "ino", "mtimeMs", "ctimeMs", "size"].every((key) => typeof value[key] === "number");
  }
});

// src/core/loaders/css-demand-tailwind.ts
function tailwind3CandidateRootsPath(stateDir2, recipe) {
  const key = import_crypto3.default.createHash("sha256").update(`tw3-candidate-roots:v${TAILWIND3_CANDIDATE_ROOTS_VERSION}\0${recipe}`).digest("hex");
  return import_path10.default.join(stateDir2, "css-demand", "tw3-roots", `${key}.json`);
}
function candidateRootsDigest(recipe, separator, prefix, keys) {
  return import_crypto3.default.createHash("sha256").update(JSON.stringify([TAILWIND3_CANDIDATE_ROOTS_VERSION, recipe, separator, prefix, keys])).digest("hex");
}
function writeTailwind3CandidateRoots(stateDir2, recipe, context) {
  const map = context?.candidateRuleMap;
  const separator = context?.tailwindConfig?.separator;
  const prefix = context?.tailwindConfig?.prefix;
  if (!(map instanceof Map) || typeof separator !== "string" || typeof prefix !== "string") return;
  const keys = Array.from(map.keys()).filter((key) => typeof key === "string").sort();
  const file = tailwind3CandidateRootsPath(stateDir2, recipe);
  const digest = candidateRootsDigest(recipe, separator, prefix, keys);
  try {
    const existing = JSON.parse(import_fs10.default.readFileSync(file, "utf8"));
    if (existing?.digest === digest) return;
  } catch {
  }
  try {
    import_fs10.default.mkdirSync(import_path10.default.dirname(file), { recursive: true });
    const tmp = `${file}.${process.pid}.${import_crypto3.default.randomBytes(4).toString("hex")}.tmp`;
    import_fs10.default.writeFileSync(tmp, JSON.stringify({ version: TAILWIND3_CANDIDATE_ROOTS_VERSION, recipe, separator, prefix, keys, digest }));
    import_fs10.default.renameSync(tmp, file);
  } catch {
  }
}
function readTailwind3CandidateRoots(stateDir2, recipe) {
  let raw;
  try {
    raw = JSON.parse(import_fs10.default.readFileSync(tailwind3CandidateRootsPath(stateDir2, recipe), "utf8"));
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
function withTailwindDemandPass(rootDir2, stateDir2, run) {
  const oracle = tailwindDemandOracle(rootDir2, stateDir2);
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
  throw new TailwindDemandPassUnstableError(rootDir2);
}
function pinTailwindDemandOracle(rootDir2, stateDir2) {
  const oracle = tailwindDemandOracle(rootDir2, stateDir2);
  const control = oracle ? passControlByOracle.get(oracle) : void 0;
  if (!oracle || !control) return null;
  if (!control.pinned()) control.begin();
  return { oracle, recipe: oracle.recipe };
}
function admittedProjection(value) {
  if (!value || typeof value !== "object") return null;
  const candidate = value;
  return typeof candidate.separator === "string" && typeof candidate.prefix === "string" && typeof candidate.customExtract === "boolean" && typeof candidate.customTransform === "boolean" ? { separator: candidate.separator, prefix: candidate.prefix, customExtract: candidate.customExtract, customTransform: candidate.customTransform } : null;
}
function readRawPostcssPlugins(configFile) {
  if (!configFile) return { state: "none" };
  const base = import_path10.default.basename(configFile);
  const ext = import_path10.default.extname(base);
  let config;
  try {
    if (base === "package.json") {
      config = JSON.parse(import_fs10.default.readFileSync(configFile, "utf8")).postcss;
    } else if (ext === ".json" || base === ".postcssrc") {
      config = JSON.parse(import_fs10.default.readFileSync(configFile, "utf8"));
    } else if (ext === ".mjs" || ext === ".js" && nearestPackageType(configFile) === "module") {
      return { state: "unavailable", reason: "esm-config" };
    } else if (ext === ".js" || ext === ".cjs") {
      const req = (0, import_module6.createRequire)(configFile);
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
  let dir = import_path10.default.dirname(file);
  while (true) {
    try {
      return String(JSON.parse(import_fs10.default.readFileSync(import_path10.default.join(dir, "package.json"), "utf8")).type ?? "commonjs");
    } catch {
    }
    const parent = import_path10.default.dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
}
function tailwindResolveConfigPath(rootDir2) {
  try {
    const req = (0, import_module6.createRequire)(import_path10.default.join(rootDir2, "package.json"));
    const lib = import_path10.default.dirname(req.resolve("tailwindcss"));
    const mod = req(firstResolvablePath(req, [import_path10.default.join(lib, "util", "resolveConfigPath.js"), import_path10.default.join(lib, "lib", "util", "resolveConfigPath.js")]));
    return typeof mod.default === "function" ? mod.default : null;
  } catch {
    return null;
  }
}
function tailwindConfigDeclaration(rootDir2, raw) {
  if (raw.state === "none") return { kind: "none" };
  if (raw.state === "array") return { kind: "unrecoverable", reason: "array-form-plugins" };
  if (raw.state === "unavailable") return { kind: "unrecoverable", reason: raw.reason };
  if (!raw.keys.includes("tailwindcss")) return { kind: "none" };
  const options = raw.plugins.tailwindcss;
  if (options === null || options === void 0 || typeof options === "object" && Object.keys(options).length === 0) {
    return { kind: "default" };
  }
  const resolve = tailwindResolveConfigPath(rootDir2);
  if (!resolve) return { kind: "unrecoverable", reason: "tailwind-resolveConfigPath-unavailable" };
  let resolved;
  try {
    resolved = resolve(options);
  } catch {
    return { kind: "unrecoverable", reason: "tailwind-resolveConfigPath-threw" };
  }
  return typeof resolved === "string" ? { kind: "path", path: resolved } : { kind: "inline" };
}
function tailwindContentOutsideGraph(rootDir2, userConfig, configPath) {
  const req = (0, import_module6.createRequire)(import_path10.default.join(rootDir2, "package.json"));
  const entry = req.resolve("tailwindcss");
  const lib = import_path10.default.dirname(entry);
  const tailwindRequire = (0, import_module6.createRequire)(entry);
  const resolveConfig = req(firstResolvablePath(req, ["tailwindcss/resolveConfig"]));
  const content = req(firstResolvablePath(req, [import_path10.default.join(lib, "lib", "content.js"), import_path10.default.join(lib, "content.js")]));
  const fastGlob = tailwindRequire("fast-glob");
  const resolved = resolveConfig(userConfig);
  const items = Array.isArray(resolved?.content?.files) ? resolved.content.files : [];
  const raw = items.filter((item) => !!item && typeof item === "object" && typeof item.raw === "string");
  const patterns = content.parseCandidateFiles({ userConfigPath: configPath, tailwindConfig: resolved }, resolved).map((item) => item.pattern);
  const files = fastGlob.sync(patterns, { absolute: true }).filter((file) => !GRAPH_SCRIPT_CONTENT.test(file)).sort();
  return { files, raw };
}
function globTailwindContent(rootDir2, patterns) {
  const req = (0, import_module6.createRequire)(import_path10.default.join(rootDir2, "package.json"));
  const fastGlob = (0, import_module6.createRequire)(req.resolve("tailwindcss"))("fast-glob");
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
function relistTailwindContentDirs(rootDir2, patterns, recordedDirs, moved, members, statics, canonical) {
  if (moved.length === 0 || moved.length > 16) return null;
  let micromatch = null;
  const matchOptions = { dot: false, nobrace: false, nocase: false, noext: false, noglobstar: false, posix: true, strictSlashes: false };
  const matcherFor = (leaf) => {
    const byExtension = extensionLeafMatcher(leaf);
    if (byExtension) return byExtension;
    if (!micromatch) {
      const req = (0, import_module6.createRequire)(import_path10.default.join(rootDir2, "package.json"));
      const fastGlobEntry = (0, import_module6.createRequire)(req.resolve("tailwindcss")).resolve("fast-glob");
      micromatch = (0, import_module6.createRequire)(fastGlobEntry)("micromatch");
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
    if (leaf.includes("**") || leaf === "" || !import_path10.default.isAbsolute(base)) return null;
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
      const prefix = form.base.endsWith(import_path10.default.sep) ? form.base : form.base + import_path10.default.sep;
      return dir.startsWith(prefix) && !dir.includes(import_path10.default.sep + ".", prefix.length - 1);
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
    const dir = import_path10.default.dirname(member);
    if (recordedDirs.has(dir) && listedBy(dir, import_path10.default.basename(member))) {
      if (!movedSet.has(dir)) next.add(member);
    } else if (!staticMembers.has(member)) {
      return null;
    }
  }
  for (const dir of moved) {
    if (!recordedDirs.has(dir) || canonical(dir) !== dir) return null;
    let entries;
    try {
      entries = import_fs10.default.readdirSync(dir, { withFileTypes: true });
    } catch {
      return null;
    }
    const listedDirs = /* @__PURE__ */ new Set();
    for (const entry of entries) {
      const full = import_path10.default.join(dir, entry.name);
      if (entry.isSymbolicLink()) return null;
      if (entry.isDirectory()) {
        if (!recordedDirs.has(full)) return null;
        listedDirs.add(full);
        continue;
      }
      if (entry.isFile() && listedBy(dir, entry.name)) next.add(full);
    }
    for (const recorded of recordedDirs) {
      if (import_path10.default.dirname(recorded) === dir && recorded !== dir && !listedDirs.has(recorded)) return null;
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
function tailwindConfigPath(rootDir2) {
  for (const name of TAILWIND_CONFIG_CANDIDATES) {
    const candidate = import_path10.default.join(rootDir2, name);
    try {
      if (import_fs10.default.statSync(candidate).isFile()) return candidate;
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
function tailwindDemandOracle(rootDir2, stateDir2) {
  const key = `${import_path10.default.resolve(rootDir2)}\0${import_path10.default.resolve(stateDir2)}`;
  const cached = oraclesByRoot.get(key);
  if (cached !== void 0) return cached;
  let oracle = null;
  try {
    oracle = createOracle(import_path10.default.resolve(rootDir2), import_path10.default.resolve(stateDir2));
  } catch (err) {
    oracle = null;
    oracleUnavailableByKey.set(key, err instanceof Error ? err.message : String(err));
  }
  oraclesByRoot.set(key, oracle);
  return oracle;
}
function tailwindDemandOracleUnavailableReason(rootDir2, stateDir2) {
  return oracleUnavailableByKey.get(`${import_path10.default.resolve(rootDir2)}\0${import_path10.default.resolve(stateDir2)}`) ?? null;
}
function createOracle(rootDir2, stateDir2) {
  const req = (0, import_module6.createRequire)(import_path10.default.join(rootDir2, "package.json"));
  let entry;
  let version;
  try {
    entry = req.resolve("tailwindcss");
    version = String(req("tailwindcss/package.json").version ?? "");
  } catch (err) {
    throw new Error(`tailwindcss is not resolvable from ${rootDir2}: ${err instanceof Error ? err.message : String(err)}`);
  }
  if (!version.startsWith("3.")) throw new Error(`tailwindcss ${version} is not a Tailwind 3 compiler`);
  const capability = tailwind3CapabilityAdmission(import_path10.default.dirname(req.resolve("tailwindcss/package.json")), stateDir2);
  if (!capability.admitted) throw new Error(`tailwindcss ${version}: ${capability.reason}`);
  const lib = import_path10.default.dirname(entry);
  const modulePaths = {
    loadConfig: firstResolvablePath(req, [import_path10.default.join(lib, "lib", "load-config.js"), import_path10.default.join(lib, "load-config.js")]),
    getModuleDependencies: firstResolvablePath(req, [import_path10.default.join(lib, "lib", "getModuleDependencies.js")]),
    resolveConfig: firstResolvablePath(req, ["tailwindcss/resolveConfig"]),
    setupContextUtils: firstResolvablePath(req, [import_path10.default.join(lib, "lib", "setupContextUtils.js")]),
    generateRules: firstResolvablePath(req, [import_path10.default.join(lib, "lib", "generateRules.js")]),
    defaultExtractor: firstResolvablePath(req, [import_path10.default.join(lib, "lib", "defaultExtractor.js")])
  };
  let loadedCompiler = null;
  const compiler2 = () => {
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
      return compiler2().getModuleDependencies(file) ?? [];
    } catch {
      return [];
    }
  };
  const bareSpecifiers = (file) => {
    let source;
    try {
      source = import_fs10.default.readFileSync(file, "utf8");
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
    const configRequire = (0, import_module6.createRequire)(configPath);
    for (const file of [configPath, ...files]) {
      for (const specifier of bareSpecifiers(file)) {
        let entry2;
        try {
          entry2 = configRequire.resolve(specifier);
        } catch {
          continue;
        }
        if (!import_path10.default.isAbsolute(entry2)) continue;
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
      { from: rootDir2, name: "tailwindcss", trusted: true },
      ...files.flatMap(
        (from) => importedPackages([from]).map((name) => ({
          from,
          name,
          trusted: name === "tailwindcss",
          // A plugin module's own imports are declared by its package (a required one that is absent is a gap there).
          speculative: from.split(import_path10.default.sep).includes("node_modules")
        }))
      )
    ], { content });
  };
  const fileDigest = (file) => {
    try {
      return import_crypto3.default.createHash("sha256").update(import_fs10.default.readFileSync(file)).digest("hex");
    } catch {
      return "missing";
    }
  };
  const declaredConfigPath = () => {
    const declaration = tailwindConfigDeclaration(rootDir2, readRawPostcssPlugins(postcssConfigDiscovery(rootDir2).selected));
    return declaration.kind === "path" ? declaration.path : null;
  };
  const oracleConfigPath = () => declaredConfigPath() ?? tailwindConfigPath(rootDir2);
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
    const loadConfig = compiler2().loadConfig;
    const { value, observation } = observeModuleLoad(
      () => loadConfig(configPath) ?? {},
      (file) => file.split(import_path10.default.sep).includes("node_modules") || insideTailwindPackage(file),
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
      if (mod.id.split(import_path10.default.sep).includes("node_modules")) continue;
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
        tailwindPackageDir = import_fs10.default.realpathSync(import_path10.default.dirname(req.resolve("tailwindcss/package.json"))) + import_path10.default.sep;
      } catch {
        tailwindPackageDir = null;
      }
    }
    return tailwindPackageDir !== null && file.startsWith(tailwindPackageDir);
  };
  const configClosureLoadedFresh = (configPath, cachedBefore) => {
    const root = req.cache[configPath] ?? req.cache[import_fs10.default.realpathSync(configPath)];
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
    const resolved = compiler2().resolveConfig({ ...measuredUserConfig, content: { ...userContent, files: [] } });
    const configured = (value) => value !== void 0 && value !== null && (typeof value !== "object" || Object.keys(value).length > 0);
    if (typeof resolved?.separator !== "string" || typeof resolved?.prefix !== "string") return null;
    return {
      separator: resolved.separator,
      prefix: resolved.prefix,
      customExtract: configured(resolved?.content?.extract),
      customTransform: configured(resolved?.content?.transform)
    };
  };
  const effectKey = `tailwind-demand:v6:${rootDir2}`;
  let effectEnvironment = null;
  const observed = (run) => {
    const { value, read } = (0, import_environment_observation4.observeEnvironment)(run, { compiler: (0, import_environment_observation4.compilerPackages)(rootDir2) });
    if (!environmentCovers(effectEnvironment, read)) noteConfigEnvironment(stateDir2, effectKey, read);
    return value;
  };
  const configEffectIdentity2 = () => {
    const effect = resolveConfigEffect({
      stateDir: stateDir2,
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
      environment: { compiler: (0, import_environment_observation4.compilerPackages)(rootDir2) },
      discover: () => {
        const inputs = new Set(installationInputs(rootDir2));
        for (const file of postcssConfigDiscovery(rootDir2).files) inputs.add(file);
        const configPath = oracleConfigPath();
        for (const file of environmentClosure(configPath, false).inputs) inputs.add(file);
        if (!configPath) return [...TAILWIND_CONFIG_CANDIDATES.map((name) => import_path10.default.join(rootDir2, name)), ...inputs];
        return [configPath, ...configDependencies(configPath), ...inputs];
      },
      // The effect: the compiler version, the configured semantics (format-free),
      // the installed compiler closure (the whole lockfile only where that closure is
      // incomplete) and the bytes of every module the config pulls in (plugins and
      // their relative modules). A reformatted config and an unrelated install keep
      // the identity; a changed plugin, or package under one, does not.
      measure: () => {
        const declared = declaredConfigPath();
        const configPath = declared ?? tailwindConfigPath(rootDir2);
        const dependencies = configPath ? configDependencies(configPath).sort() : [];
        return {
          tailwind: version,
          // Only a declared path that differs from the default search is part of the
          // effect (default-path projects keep their identity and every fact).
          ...declared !== null && declared !== tailwindConfigPath(rootDir2) ? { configPath: import_path10.default.relative(rootDir2, declared) } : {},
          config: normalizeConfigValue(measuredUserConfig = loadUserConfig()),
          environment: compilerEnvironmentValue(environmentClosure(configPath, true), rootDir2),
          dependencies: dependencies.map((file) => [import_path10.default.relative(rootDir2, file), fileDigest(file)])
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
        () => compiler2().createContext(compiler2().resolveConfig({ ...userConfig, content: { ...userContent, files: [] } }))
      );
      if (configLoadFresh) writeTailwind3CandidateRoots(stateDir2, currentRecipe(), context);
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
    const extractor = typeof candidate === "function" ? candidate : compiler2().defaultExtractor(ensureContext());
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
      const extension = import_path10.default.extname(filePath).slice(1);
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
          candidateRoots = readTailwind3CandidateRoots(stateDir2, recipe);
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
        produces = observed(() => compiler2().generateRules([candidate], at).length > 0);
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
    const resolved = observed(() => compiler2().resolveConfig(userConfig));
    const items = Array.isArray(resolved?.content?.files) ? resolved.content.files : [];
    const raw = items.filter((item) => !!item && typeof item === "object" && typeof item.raw === "string");
    const contentModule = req(firstResolvablePath(req, [import_path10.default.join(lib, "lib", "content.js"), import_path10.default.join(lib, "content.js")]));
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
var import_crypto3, import_fs10, import_path10, import_module6, import_environment_observation4, passControlByOracle, TAILWIND_DEMAND_PASS_ATTEMPTS, TailwindDemandPassUnstableError, passStats, TAILWIND3_CANDIDATE_ROOTS_VERSION, configLoadedModules, passObservedByOracle, TAILWIND_CONFIG_CANDIDATES, oraclesByRoot, GRAPH_SCRIPT_CONTENT, oracleUnavailableByKey, compilerLoadedByOracle, contextCreatedByOracle;
var init_css_demand_tailwind = __esm({
  "src/core/loaders/css-demand-tailwind.ts"() {
    "use strict";
    init_cjs_shims();
    import_crypto3 = __toESM(require("crypto"), 1);
    import_fs10 = __toESM(require("fs"), 1);
    import_path10 = __toESM(require("path"), 1);
    import_module6 = require("module");
    init_config_effect();
    import_environment_observation4 = __toESM(require_environment_observation(), 1);
    init_css_compiler_closure();
    init_file_proof();
    init_css_cas_proof();
    init_tailwind3_capability();
    passControlByOracle = /* @__PURE__ */ new WeakMap();
    TAILWIND_DEMAND_PASS_ATTEMPTS = 3;
    TailwindDemandPassUnstableError = class extends Error {
      constructor(rootDir2) {
        super(
          `CSS demand: the Tailwind config effect for ${rootDir2} changed during ${TAILWIND_DEMAND_PASS_ATTEMPTS} consecutive demand passes; refusing to bind demand facts to a moving config`
        );
        this.name = "TailwindDemandPassUnstableError";
      }
    };
    passStats = { passes: 0, redone: 0, proofs: 0, rootNegatives: 0 };
    TAILWIND3_CANDIDATE_ROOTS_VERSION = 1;
    configLoadedModules = /* @__PURE__ */ new Map();
    passObservedByOracle = /* @__PURE__ */ new WeakMap();
    TAILWIND_CONFIG_CANDIDATES = [
      "tailwind.config.js",
      "tailwind.config.cjs",
      "tailwind.config.mjs",
      "tailwind.config.ts",
      "tailwind.config.cts",
      "tailwind.config.mts"
    ];
    oraclesByRoot = /* @__PURE__ */ new Map();
    GRAPH_SCRIPT_CONTENT = /\.(?:js|jsx|ts|tsx|mdx)$/i;
    oracleUnavailableByKey = /* @__PURE__ */ new Map();
    compilerLoadedByOracle = /* @__PURE__ */ new WeakMap();
    contextCreatedByOracle = /* @__PURE__ */ new WeakMap();
  }
});

// src/core/loaders/css-demand.ts
function statIdentityKey(stat) {
  return `${stat.dev}:${stat.ino}:${stat.size}:${stat.mtimeMs}:${stat.ctimeMs}`;
}
function readSourceContent(filePath) {
  let stat;
  try {
    stat = import_fs11.default.statSync(filePath);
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
    raw = import_fs11.default.readFileSync(filePath);
  } catch {
    statKeyedContentHashes.delete(filePath);
    return null;
  }
  const contentHash = getCacheKey(raw);
  statKeyedContentHashes.set(filePath, { statKey: statKey2, contentHash });
  return { contentHash, raw };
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
function cssDemandRoot(rootDir2) {
  return import_path11.default.join((0, import_environment_observation5.rawEnvironment)().IONIFY_STATE_DIR || import_path11.default.join(rootDir2, ".ionify"), "css-demand");
}
function canonicalPath(filePath) {
  const abs = import_path11.default.resolve(filePath);
  try {
    return invocationRealpath(abs);
  } catch {
    return abs;
  }
}
function sourceFactPath(rootDir2, filePath, contentHash, recipe) {
  const key = getCacheKey(
    `css-demand-source:v${CSS_CLASS_EXTRACTOR_VERSION}:${recipe}:${canonicalPath(filePath)}:${contentHash}`
  );
  return import_path11.default.join(cssDemandRoot(rootDir2), "sources", `${key}.json`);
}
function demandRecipe(rootDir2) {
  return tailwindDemandOracle(rootDir2, import_path11.default.dirname(cssDemandRoot(rootDir2)))?.recipe ?? CONSERVATIVE_DEMAND_RECIPE;
}
function inDemandPass(rootDir2, run) {
  const outermost = demandPassDepth === 0;
  if (outermost) pendingFactWrites = /* @__PURE__ */ new Map();
  demandPassDepth += 1;
  try {
    return withTailwindDemandPass(rootDir2, import_path11.default.dirname(cssDemandRoot(rootDir2)), () => run());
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
    import_fs11.default.mkdirSync(import_path11.default.dirname(diskPath), { recursive: true });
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
      const dir = import_path11.default.dirname(diskPath);
      if (!dirs.has(dir)) {
        import_fs11.default.mkdirSync(dir, { recursive: true });
        dirs.add(dir);
      }
      writeJsonInto(diskPath, fact, serializeFactJson);
    } catch {
    }
  }
}
function factPacksOf(diskPath) {
  return import_path11.default.join(import_path11.default.dirname(diskPath), "packs");
}
function packSourceFacts(writes) {
  if (writes.length < (native?.PACK_MIN_RECORDS ?? Infinity)) return writes;
  const files = [];
  const fresh = [];
  const packs = factPacksOf(writes[0][0]);
  for (const write of writes) {
    (factPacksOf(write[0]) !== packs || import_fs11.default.existsSync(write[0]) ? files : fresh).push(write);
  }
  for (const batch of chunked(fresh, native?.PACK_MAX_RECORDS ?? fresh.length)) {
    const records = batch.map(([diskPath, fact]) => ({
      key: import_path11.default.basename(diskPath, ".json"),
      part: 0,
      text: serializeFactJson(fact)
    }));
    if (!native?.publishRecordPack?.(packs, records)) files.push(...batch);
  }
  return files;
}
function storedSourceFact(rootDir2, filePath, recipe, canonical, contentHash) {
  const diskPath = sourceFactPath(rootDir2, filePath, contentHash, recipe);
  const packed = native?.readPackedRecords?.(factPacksOf(diskPath), import_path11.default.basename(diskPath, ".json"), 0) ?? [];
  const loose = packed.length > 0 && !import_fs11.default.existsSync(diskPath) ? null : readJson(diskPath);
  const current = [loose, ...packed.map((text) => parseJson(text))].filter((fact2) => sourceFactIsCurrent(fact2, recipe, canonical, contentHash));
  const fact = current[0] ?? null;
  return current.length < 2 || current.every((other) => serializeFactJson(other) === serializeFactJson(fact)) ? fact : null;
}
function sourceFactIsCurrent(disk, recipe, canonical, contentHash) {
  return !!disk && disk.version === CSS_DEMAND_PROOF_VERSION && disk.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && disk.recipe === recipe && disk.filePath === canonical && disk.contentHash === contentHash && Array.isArray(disk.tokens) && (!recipe.startsWith("tailwind3:") || Array.isArray(disk.candidates));
}
function sortedCandidates(found) {
  return Array.from(new Set(found)).sort();
}
function proofPath(rootDir2, cssFile, cssHash, pipelineHash) {
  const key = getCacheKey(`css-demand-proof:v${CSS_DEMAND_PROOF_VERSION}:${canonicalPath(cssFile)}:${cssHash}:${pipelineHash}`);
  return import_path11.default.join(cssDemandRoot(rootDir2), "proofs", `${key}.json`);
}
function readJson(filePath) {
  try {
    return JSON.parse(import_fs11.default.readFileSync(filePath, "utf8"));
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
function deepFreeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return;
  Object.freeze(value);
  for (const child of Object.values(value)) deepFreeze(child);
}
function readGraphStampIndex(filePath) {
  try {
    const bytes = import_fs11.default.readFileSync(filePath);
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
function joinedMemberPath(root, relative) {
  if (import_path11.default.sep === "/") {
    const joined = `${root}/${relative}`;
    if (root.length > 0 && relative.length > 0 && joined.charCodeAt(0) === 47 && !NON_CANONICAL_POSIX_SEGMENT.test(joined)) return joined;
  }
  return import_path11.default.join(root, relative);
}
function memberAbsolutePaths(entries, root) {
  const known = memberPathsByEntries.get(entries);
  if (known && known.root === root) return known.paths;
  const paths = Object.keys(entries).map((relative) => joinedMemberPath(root, relative));
  if (Object.isFrozen(entries)) memberPathsByEntries.set(entries, { root, paths: Object.freeze(paths) });
  return paths;
}
function writeJson(filePath, value) {
  import_fs11.default.mkdirSync(import_path11.default.dirname(filePath), { recursive: true });
  writeJsonInto(filePath, value);
}
function writeStampIndexJson(filePath, value) {
  import_fs11.default.mkdirSync(import_path11.default.dirname(filePath), { recursive: true });
  writeJsonInto(filePath, value, serializeFactJson);
}
function writeJsonInto(filePath, value, serialize = serializeJson) {
  const tmp = `${filePath}.${process.pid}.${import_worker_threads2.threadId}.${Date.now()}.tmp`;
  import_fs11.default.writeFileSync(tmp, serialize(value), "utf8");
  import_fs11.default.renameSync(tmp, filePath);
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
function loadOrExtractSourceFact(rootDir2, filePath, profile, retried = false, previousContentHash) {
  if (!isCssDemandSourceFile(filePath) && !contentSetMembers.has(filePath)) return null;
  const content = readSourceContent(filePath);
  if (!content) return null;
  const contentHash = content.contentHash;
  const canonical = canonicalPath(filePath);
  const oracle = tailwindDemandOracle(rootDir2, import_path11.default.dirname(cssDemandRoot(rootDir2)));
  const recipe = oracle?.recipe ?? CONSERVATIVE_DEMAND_RECIPE;
  const cacheKey = `${canonical}:${contentHash}:${recipe}`;
  const memory = inMemorySourceFacts.get(cacheKey);
  if (memory) {
    profile.cacheHits += 1;
    profile.tokens += memory.tokenCount;
    return memory;
  }
  const diskPath = sourceFactPath(rootDir2, filePath, contentHash, recipe);
  const disk = storedSourceFact(rootDir2, filePath, recipe, canonical, contentHash);
  if (disk) {
    inMemorySourceFacts.set(cacheKey, disk);
    profile.cacheHits += 1;
    profile.tokens += disk.tokenCount;
    return disk;
  }
  let raw = content.raw;
  if (!raw) {
    try {
      raw = import_fs11.default.readFileSync(filePath);
    } catch {
      return null;
    }
    if (getCacheKey(raw) !== contentHash) {
      statKeyedContentHashes.delete(filePath);
      return retried ? null : loadOrExtractSourceFact(rootDir2, filePath, profile, true, previousContentHash);
    }
  }
  const code = raw.toString("utf8");
  const started2 = nowMs();
  const candidates = oracle ? sortedCandidates(oracle.candidates(code, canonical)) : null;
  const previous = oracle && previousContentHash && previousContentHash !== contentHash ? previousClassification(rootDir2, filePath, canonical, previousContentHash, recipe) : null;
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
  profile.extractionMs += nowMs() - started2;
  profile.filesScanned += 1;
  profile.cacheMisses += 1;
  profile.tokens += fact.tokenCount;
  inMemorySourceFacts.set(cacheKey, fact);
  persistSourceFact(diskPath, fact);
  return fact;
}
function previousClassification(rootDir2, filePath, canonical, contentHash, recipe) {
  const previous = inMemorySourceFacts.get(`${canonical}:${contentHash}:${recipe}`) ?? storedSourceFact(rootDir2, filePath, recipe, canonical, contentHash);
  if (!sourceFactIsCurrent(previous, recipe, canonical, contentHash) || previous.uncertain) return null;
  if (!Array.isArray(previous.candidates)) return null;
  return { known: new Set(previous.candidates), produced: new Set(previous.tokens) };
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
function currentLayerHash(rootDir2, recipe) {
  if (recipe === CONSERVATIVE_DEMAND_RECIPE) return "";
  return stylesheetClassesByRoot.get(canonicalPath(rootDir2))?.hash ?? "";
}
function classBasisPath(rootDir2) {
  return import_path11.default.join(cssDemandRoot(rootDir2), "class-basis.v1.json");
}
function entriesUnderCurrentClasses(rootDir2, persisted) {
  if (!persisted.classBasis) return null;
  const classes = stylesheetClassesByRoot.get(canonicalPath(rootDir2));
  if (!classes || classes.unknown || classes.names.size === 0) return null;
  let basis;
  try {
    const text = import_fs11.default.readFileSync(classBasisPath(rootDir2), "utf8");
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
function writeClassBasis(rootDir2, recipe, facts) {
  const classes = stylesheetClassesByRoot.get(canonicalPath(rootDir2));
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
    writeJsonInto(classBasisPath(rootDir2), basis, () => text);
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
function demandIdentityOf(rootDir2, fact) {
  if (fact.uncertain) return `content:${fact.contentHash}`;
  const classes = stylesheetClassesByRoot.get(canonicalPath(rootDir2));
  if (!classes || classes.names.size === 0 && !classes.unknown || !Array.isArray(fact.candidates)) {
    return `demand:${getCacheKey(fact.tokens.join("\n"))}`;
  }
  const demand = new Set(fact.tokens);
  for (const candidate of fact.candidates) {
    if (classes.unknown || namesStylesheetClass(classes, candidate)) demand.add(candidate);
  }
  return `demand:${getCacheKey(Array.from(demand).sort().join("\n"))}`;
}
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
        stat = import_fs11.default.statSync(dir, { throwIfNoEntry: false });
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
    return import_fs11.default.statSync(file, { throwIfNoEntry: false }) ?? null;
  } catch {
    return null;
  }
}
function fileExists(file) {
  return statOrNull(file)?.isFile() === true;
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
function contentMembershipCurrent(rootDir2, membership, observed, observations) {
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
        rootDir2,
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
    globbed = globTailwindContent(rootDir2, membership.patterns);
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
    const confirmed = confirmContentListing(rootDir2, membership.patterns, globbed.dirs, Object.keys(membership.statics ?? {}));
    if (confirmed.identities && sameMembers(confirmed.files, membership.files)) fresh = confirmed.identities;
  } catch {
    fresh = null;
  }
  if (observed) observed.fresh = fresh;
  if (fresh) recordProvenListing(membership, fresh);
  return true;
}
function contentIdentities(dirs) {
  const out = {};
  const absent = [];
  for (const dir of new Set(dirs)) {
    let stat;
    try {
      stat = import_fs11.default.statSync(dir, { throwIfNoEntry: false });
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
      if (import_fs11.default.statSync(dir, { throwIfNoEntry: false }) !== void 0) return false;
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
function confirmContentListing(rootDir2, patterns, dirs, statics, guessed = false) {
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
    const globbed = globTailwindContent(rootDir2, patterns);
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
function registerCssDemandContentSet(rootDir2) {
  return inDemandPass(rootDir2, () => registerCssDemandContentSetInPass(rootDir2));
}
function registerCssDemandContentSetInPass(rootDir2) {
  const stateDir2 = import_path11.default.dirname(cssDemandRoot(rootDir2));
  const oracle = tailwindDemandOracle(rootDir2, stateDir2);
  if (!oracle) return null;
  const recipe = oracle.recipe;
  const canonicalRoot = canonicalPath(rootDir2);
  const built = readGraphStampIndex(graphStampIndexPath(rootDir2));
  const servesMembership = (index) => index?.version === 3 && index.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && index.recipe === recipe && !!index.content && index.content.root === canonicalRoot;
  const prepared = servesMembership(built) ? null : usablePreparedStampIndex(rootDir2, recipe);
  const fromPrepared = !!prepared && servesMembership(prepared);
  const persisted = fromPrepared ? prepared : built;
  let membership = null;
  const registerObserved = {};
  if (persisted?.version === 3 && persisted.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && persisted.recipe === recipe && persisted.content && persisted.content.root === canonicalRoot && contentMembershipCurrent(rootDir2, persisted.content, registerObserved)) {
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
      listing = confirmContentListing(rootDir2, patterns, guess.dirs, guess.statics, true);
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
function warmCssDemandSourceFacts(rootDir2, files) {
  return inDemandPass(rootDir2, () => {
    const profile = createCssDemandProfile();
    for (const file of files) loadOrExtractSourceFact(rootDir2, canonicalPath(file), profile);
    return profile;
  });
}
function cssDemandBearingFiles(rootDir2, files) {
  return inDemandPass(rootDir2, () => cssDemandBearingFilesInPass(rootDir2, files));
}
function cssDemandBearingFilesInPass(rootDir2, files) {
  const stateDir2 = import_path11.default.dirname(cssDemandRoot(rootDir2));
  const oracle = tailwindDemandOracle(rootDir2, stateDir2);
  if (!oracle) {
    return {
      files: Array.from(files),
      narrowed: false,
      reason: `oracle-unavailable:${tailwindDemandOracleUnavailableReason(rootDir2, stateDir2) ?? "unknown"}`,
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
    const fact = loadOrExtractSourceFact(rootDir2, file, profile);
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
function readCssDemandVirtualContent(ref) {
  if (!ref || typeof ref.path !== "string" || typeof ref.hash !== "string") return null;
  const record = readJson(ref.path);
  if (!record || record.version !== 1 || record.hash !== ref.hash || typeof record.body !== "string") return null;
  return getCacheKey(`css-demand-virtual:v1
${record.body}`) === ref.hash ? record.body : null;
}
function getCssDemandGraphSourceFiles(rootDir2) {
  return graphSourceFilesByRoot.get(canonicalPath(rootDir2))?.slice() ?? [];
}
function graphStampIndexPath(rootDir2) {
  return import_path11.default.join(cssDemandRoot(rootDir2), "graph-stamp.v2.json");
}
function preparedStampIndexPath(rootDir2) {
  return import_path11.default.join(cssDemandRoot(rootDir2), "prepared-stamp.v1.json");
}
function usablePreparedStampIndex(rootDir2, recipe) {
  const prepared = readGraphStampIndex(preparedStampIndexPath(rootDir2));
  return prepared?.version === 3 && prepared.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && prepared.recipe === recipe && (prepared.layerHash ?? "") === currentLayerHash(rootDir2, recipe) ? prepared : null;
}
function computePersistedStableTopologyStamp(rootDir2, changedFiles, persisted, stepObservations) {
  const rootCanonical = canonicalPath(rootDir2);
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
  if ((persisted.layerHash ?? "") !== currentLayerHash(rootDir2, persisted.recipe)) return null;
  let candidates = changedFiles;
  let content = persisted.content;
  if (persisted.content) {
    if (persisted.content.root !== rootCanonical) return null;
    const observed = {};
    if (!contentMembershipCurrent(rootDir2, persisted.content, observed, stepObservations)) return null;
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
    const rel = import_path11.default.relative(rootCanonical, canonical).split(import_path11.default.sep).join("/");
    if (rel.startsWith("../")) return null;
    if (!previousEntries[rel]) {
      continue;
    }
    let stat;
    try {
      stat = import_fs11.default.statSync(canonical);
    } catch {
      return null;
    }
    if (!stat.isFile()) return null;
    const fact = loadOrExtractSourceFact(rootDir2, canonical, profile, false, previousEntries[rel].contentHash);
    if (!fact) return null;
    const demandIdentity = demandIdentityOf(rootDir2, fact);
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
        writeStampIndexJson(graphStampIndexPath(rootDir2), {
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
    writeStampIndexJson(graphStampIndexPath(rootDir2), {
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
function computeCssDemandGraphContentStamp(rootDir2, options) {
  return inDemandPass(rootDir2, () => computeCssDemandGraphContentStampInPass(rootDir2, options));
}
function computeCssDemandGraphContentStampInPass(rootDir2, options) {
  const files = getCssDemandGraphSourceFiles(rootDir2);
  if (files.length === 0) return null;
  const rootCanonical = canonicalPath(rootDir2);
  const profile = createCssDemandProfile();
  const indexPath = graphStampIndexPath(rootDir2);
  const recipe = demandRecipe(rootDir2);
  const persisted = readGraphStampIndex(indexPath);
  const layerHash = currentLayerHash(rootDir2, recipe);
  const previousEntries = persisted?.version === 3 && persisted.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && persisted.recipe === recipe && (persisted.layerHash ?? "") === layerHash ? persisted.entries : {};
  const previousStamp = typeof persisted?.stamp === "string" && persisted.stamp.length > 0 ? persisted.stamp : (() => {
    const previousDemandEntries = Object.values(previousEntries).map((entry) => entry.demandEntry).sort();
    return previousDemandEntries.length > 0 ? getCacheKey(`css-demand-graph-stamp:v2
${previousDemandEntries.join("\n")}`) : null;
  })();
  const preparedEntries = Object.keys(previousEntries).length === 0 && !options?.prepared ? usablePreparedStampIndex(rootDir2, recipe)?.entries ?? null : null;
  const classesMoved = !preparedEntries && options?.persist !== false && persisted?.version === 3 && persisted.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && persisted.recipe === recipe && !!persisted.layerHash && persisted.layerHash !== layerHash;
  const heldEntries = classesMoved ? entriesUnderCurrentClasses(rootDir2, persisted) : null;
  const basisFacts = classesMoved && !heldEntries ? /* @__PURE__ */ new Map() : null;
  const reuseEntries = preparedEntries ?? heldEntries ?? previousEntries;
  const stableChangedFiles = options?.stableTopologyChangedFiles;
  if (stableChangedFiles && previousStamp && Object.keys(previousEntries).length === files.length) {
    const compact = computePersistedStableTopologyStamp(rootDir2, stableChangedFiles, persisted);
    if (compact) return compact;
  }
  const nextEntries = {};
  const entries = [];
  for (const file of files) {
    const rel = import_path11.default.relative(rootCanonical, file).split(import_path11.default.sep).join("/");
    let stat;
    try {
      stat = import_fs11.default.statSync(file);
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
    const fact = loadOrExtractSourceFact(rootDir2, file, profile);
    if (!fact) continue;
    basisFacts?.set(rel, fact);
    if (reuseEntries === previousEntries && previous && previous.contentHash === fact.contentHash && typeof previous.demandEntry === "string") {
      nextEntries[rel] = { statKey: statKey2, demandEntry: previous.demandEntry, contentHash: fact.contentHash };
      entries.push(previous.demandEntry);
      contentReusedEntries += 1;
      continue;
    }
    const demandIdentity = demandIdentityOf(rootDir2, fact);
    const demandEntry = `${rel}:extractor=${fact.extractorVersion}:uncertain=${fact.uncertain ? 1 : 0}:reasons=${fact.uncertaintyReasons.join(",")}:${demandIdentity}`;
    nextEntries[rel] = { statKey: statKey2, demandEntry, contentHash: fact.contentHash };
    entries.push(demandEntry);
  }
  entries.sort();
  const stamp = getCacheKey(`css-demand-graph-stamp:v2
${entries.join("\n")}`);
  const content = pendingContentMembership.get(rootCanonical);
  const classBasis = basisFacts ? writeClassBasis(rootDir2, recipe, basisFacts) : heldEntries ? persisted.classBasis : persisted?.layerHash === layerHash && previousEntries === persisted?.entries ? persisted.classBasis : null;
  if (options?.persist !== false || options?.prepared) {
    try {
      writeStampIndexJson(options?.persist === false ? preparedStampIndexPath(rootDir2) : indexPath, {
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
function cssDemandWorkerExtractFile(rootDir2, oracle, recipe, file) {
  let stat;
  try {
    stat = import_fs11.default.statSync(file);
  } catch {
    return { kind: "none", file };
  }
  if (!stat.isFile()) return { kind: "none", file };
  const statKey2 = statIdentityKey(stat);
  let raw;
  try {
    raw = import_fs11.default.readFileSync(file);
  } catch {
    return { kind: "none", file };
  }
  const contentHash = getCacheKey(raw);
  const canonical = canonicalPath(file);
  const disk = storedSourceFact(rootDir2, file, recipe, canonical, contentHash);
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
function cssDemandWorkerEntry() {
  const here = (0, import_url4.fileURLToPath)(importMetaUrl);
  const dir = import_path11.default.dirname(here);
  for (const candidate of [
    import_path11.default.join(dir, "css-demand-worker.js"),
    import_path11.default.join(dir, "..", "css-demand-worker.js")
  ]) {
    if (import_fs11.default.existsSync(candidate)) return candidate;
  }
  const source = import_path11.default.join(dir, "css-demand-worker.ts");
  if (!here.endsWith(".ts") || !import_fs11.default.existsSync(source)) return null;
  let tsLoader;
  try {
    tsLoader = import_meta.resolve("tsx/esm/api");
  } catch {
    return null;
  }
  const tsconfig = import_path11.default.resolve(dir, "..", "..", "..", "tsconfig.json");
  const bootstrap = [
    `import { register } from ${JSON.stringify(tsLoader)};`,
    `register({ tsconfig: ${JSON.stringify(tsconfig)} });`,
    `await import(${JSON.stringify((0, import_url4.pathToFileURL)(source).href)});`
  ].join("\n");
  return new URL(`data:text/javascript,${encodeURIComponent(bootstrap)}`);
}
function chunked(items, size) {
  const out = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}
async function runCssDemandColdPrefetch(rootDir2) {
  const files = registerCssDemandContentSet(rootDir2);
  if (!files) return { files: 0, facts: [] };
  computeCssDemandGraphContentStamp(rootDir2);
  await awaitCssDemandFactWrites();
  const recipe = demandRecipe(rootDir2);
  const facts = [];
  for (const file of files) {
    const proven = statKeyedContentHashes.get(file);
    const fact = proven && inMemorySourceFacts.get(`${canonicalPath(file)}:${proven.contentHash}:${recipe}`);
    if (fact) facts.push({ file, statKey: proven.statKey, fact });
  }
  return { files: files.length, facts };
}
async function awaitCssDemandFactWrites() {
  while (pendingFactWriteJobs.size > 0) await Promise.all(Array.from(pendingFactWriteJobs));
}
var import_fs11, import_path11, import_url4, import_worker_threads2, import_environment_observation5, import_meta, CSS_DEMAND_PROOF_VERSION, CSS_CLASS_EXTRACTOR_VERSION, CONSERVATIVE_DEMAND_RECIPE, EMPTY_PROFILE, inMemorySourceFacts, graphSourceFilesByRoot, statKeyedContentHashes, demandPassDepth, pendingFactWrites, graphStampParseMemo, NON_CANONICAL_POSIX_SEGMENT, memberPathsByEntries, classificationReuses, partialClassificationReuses, sourceFactsExtracted, contentReusedEntries, stylesheetClassesByRoot, contentSetMembers, pendingContentMembership, zeroContentProofCounters, contentProofCounters, contentListingCounters, contentListingTotals, contentTransaction, UNCONFIRMED_CONTENT_DIR, contentConfirmListings, contentConfirmListingsTotal, CSS_DEMAND_VIRTUAL_EXTENSION, preparedStampReuse, pendingFactWriteJobs;
var init_css_demand = __esm({
  "src/core/loaders/css-demand.ts"() {
    "use strict";
    init_cjs_shims();
    import_fs11 = __toESM(require("fs"), 1);
    import_path11 = __toESM(require("path"), 1);
    import_url4 = require("url");
    import_worker_threads2 = require("worker_threads");
    init_cache();
    init_realpath_scope();
    init_native();
    init_file_proof();
    init_config_effect();
    init_css_demand_tailwind();
    import_environment_observation5 = __toESM(require_environment_observation(), 1);
    import_meta = {};
    CSS_DEMAND_PROOF_VERSION = 1;
    CSS_CLASS_EXTRACTOR_VERSION = 5;
    CONSERVATIVE_DEMAND_RECIPE = `conservative:v${CSS_CLASS_EXTRACTOR_VERSION}`;
    EMPTY_PROFILE = {
      extractionMs: 0,
      filesScanned: 0,
      cacheHits: 0,
      cacheMisses: 0,
      tokens: 0,
      proofWriteMs: 0
    };
    inMemorySourceFacts = /* @__PURE__ */ new Map();
    graphSourceFilesByRoot = /* @__PURE__ */ new Map();
    statKeyedContentHashes = /* @__PURE__ */ new Map();
    demandPassDepth = 0;
    pendingFactWrites = null;
    graphStampParseMemo = null;
    NON_CANONICAL_POSIX_SEGMENT = /\/\/|\/\.\.?(?:\/|$)|.\/$/;
    memberPathsByEntries = /* @__PURE__ */ new WeakMap();
    classificationReuses = 0;
    partialClassificationReuses = 0;
    sourceFactsExtracted = 0;
    contentReusedEntries = 0;
    stylesheetClassesByRoot = /* @__PURE__ */ new Map();
    contentSetMembers = /* @__PURE__ */ new Set();
    pendingContentMembership = /* @__PURE__ */ new Map();
    zeroContentProofCounters = () => ({ contentProofs: 0, dirsMoved: 0, reglobs: 0, reglobMs: 0, setChanged: 0 });
    contentProofCounters = zeroContentProofCounters();
    contentListingCounters = { listingReuse: 0, relists: 0 };
    contentListingTotals = { listingReuse: 0, relists: 0 };
    contentTransaction = null;
    UNCONFIRMED_CONTENT_DIR = "unconfirmed";
    contentConfirmListings = 0;
    contentConfirmListingsTotal = 0;
    CSS_DEMAND_VIRTUAL_EXTENSION = "ionify-cssa";
    preparedStampReuse = { membership: 0, entries: 0 };
    pendingFactWriteJobs = /* @__PURE__ */ new Set();
  }
});

// src/core/worker/css-modules-loader.cjs
var require_css_modules_loader = __commonJS({
  "src/core/worker/css-modules-loader.cjs"(exports2, module2) {
    "use strict";
    init_cjs_shims();
    var CSS_MODULE_IMPORT_FAILED = "IONIFY_CSS_MODULE_IMPORT_FAILED";
    var CssModuleImportError = class extends Error {
      constructor(message, inputs) {
        super(message);
        this.name = "CssModuleImportError";
        this.code = CSS_MODULE_IMPORT_FAILED;
        this.inputs = inputs;
      }
    };
    function failureText(error, show) {
      if (error && error.name === "CssSyntaxError") {
        const at = error.file ? `${show(error.file)}${error.line ? `:${error.line}:${error.column}` : ""}: ` : "";
        return `${at}${error.reason}`;
      }
      return String(error && error.message || error).split("\n")[0];
    }
    function observedCssModuleLoader2(BaseLoader, { path: path14, filePath, rootDir: rootDir2, inputs, resolve }) {
      const plainPath = (file) => path14.resolve(String(file));
      const show = (file) => {
        const relative = path14.relative(path14.resolve(rootDir2), plainPath(file)).replace(/\\/g, "/");
        return relative && !relative.startsWith("../") ? relative : plainPath(file);
      };
      return class extends BaseLoader {
        failures = [];
        fetch(requested, relativeTo, trace) {
          const specifier = String(requested).replace(/^["']|["']$/g, "");
          const importer = plainPath(relativeTo);
          const named = /^[./]/.test(specifier) || path14.isAbsolute(specifier) ? null : resolve(specifier, importer, rootDir2);
          return super.fetch(named === null ? requested : named, relativeTo, trace).catch((error) => {
            const file = named === null ? path14.resolve(path14.dirname(importer), specifier) : named;
            this.failures.push({ specifier, importer, file, error });
            return {};
          });
        }
        get finalSource() {
          for (const file of Object.keys(this.sources)) inputs.add(file);
          const [failure] = this.failures;
          if (failure) {
            throw new CssModuleImportError(
              `[CSS] ${CSS_MODULE_IMPORT_FAILED}: ${show(failure.importer)} imports "${failure.specifier}" and it could not be compiled: ${failureText(failure.error, show)}${failure.importer === path14.resolve(filePath) ? "" : ` (while compiling ${show(path14.resolve(filePath))})`}`,
              Array.from(/* @__PURE__ */ new Set([...inputs, ...this.failures.map((item) => item.file)]))
            );
          }
          return super.finalSource;
        }
      };
    }
    function assertComposedClassesDefined2(tokens, { path: path14, filePath, rootDir: rootDir2, inputs }) {
      if (!tokens) return;
      const undefinedNames = Object.keys(tokens).filter((name) => String(tokens[name]).split(/\s+/).includes("undefined"));
      if (undefinedNames.length === 0) return;
      const relative = path14.relative(path14.resolve(rootDir2), path14.resolve(filePath)).replace(/\\/g, "/");
      const shown = relative && !relative.startsWith("../") ? relative : path14.resolve(filePath);
      throw new CssModuleImportError(
        `[CSS] ${CSS_MODULE_IMPORT_FAILED}: ${shown} composes a class that the composed file does not define (${undefinedNames.join(", ")})`,
        Array.from(inputs)
      );
    }
    module2.exports = { CSS_MODULE_IMPORT_FAILED, observedCssModuleLoader: observedCssModuleLoader2, assertComposedClassesDefined: assertComposedClassesDefined2 };
  }
});

// src/core/worker/tailwind4-direct.cjs
var require_tailwind4_direct = __commonJS({
  "src/core/worker/tailwind4-direct.cjs"(exports2, module2) {
    "use strict";
    init_cjs_shims();
    var POSTCSS_PLUGIN = "@tailwindcss/postcss";
    var QUALIFIED = [
      ["4.1.18", "4.1.18"],
      ["4.2.4", "4.2.4"],
      ["4.3.1", "4.3.5"]
    ];
    var COMPILED_AT_RULES = /* @__PURE__ */ new Set(["import", "reference", "theme", "variant", "config", "plugin", "apply", "tailwind"]);
    var MAX_LISTED_SOURCE_DIRS = 2e3;
    function createTailwind4Direct2({ fs: fs14, path: path14, createRequire: createRequire10, pathToFileURL: pathToFileURL3, cssDirDependencyGlobRegExp: cssDirDependencyGlobRegExp2 }) {
      function versionNumber(version) {
        const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
        return match ? Number(match[1]) * 1e6 + Number(match[2]) * 1e3 + Number(match[3]) : null;
      }
      function tailwind4DirectVersion(version) {
        const at = versionNumber(String(version));
        return at !== null && QUALIFIED.some(([from, to]) => at >= versionNumber(from) && at <= versionNumber(to));
      }
      function packageAt(entry, name) {
        for (let dir = path14.dirname(entry), depth = 0; depth < 8; dir = path14.dirname(dir), depth++) {
          const file = path14.join(dir, "package.json");
          if (!fs14.existsSync(file)) continue;
          const pkg = JSON.parse(fs14.readFileSync(file, "utf8"));
          if (pkg.name === name) return { dir, pkg };
        }
        return null;
      }
      function moduleEntryOf(found) {
        const exported = found.pkg.exports && found.pkg.exports["."] ? found.pkg.exports["."].import : null;
        const file = typeof exported === "string" ? exported : exported && typeof exported.default === "string" ? exported.default : null;
        return file ? path14.join(found.dir, file) : null;
      }
      async function compilerOf(creator, configDir) {
        const entry = createRequire10(path14.join(configDir, "package.json")).resolve(POSTCSS_PLUGIN);
        const plugin = packageAt(entry, POSTCSS_PLUGIN);
        if (!plugin || !tailwind4DirectVersion(plugin.pkg.version)) return null;
        const pluginRequire = createRequire10(entry);
        const nodeEntry = pluginRequire.resolve("@tailwindcss/node");
        let node = null;
        const loaded = pluginRequire.cache[entry];
        if (loaded && loaded.exports === creator) {
          node = pluginRequire("@tailwindcss/node");
        } else {
          const esm = moduleEntryOf(plugin);
          if (!esm || (await import(pathToFileURL3(esm).href)).default !== creator) return null;
          const found = packageAt(nodeEntry, "@tailwindcss/node");
          const nodeEsm = found && moduleEntryOf(found);
          if (!nodeEsm) return null;
          node = await import(pathToFileURL3(nodeEsm).href);
        }
        const { Scanner } = pluginRequire("@tailwindcss/oxide");
        const complete = typeof node.compileAst === "function" && typeof node.optimize === "function" && typeof node.__unstable__loadDesignSystem === "function" && node.Features && typeof node.Features.Utilities === "number" && node.Polyfills && typeof node.Polyfills.AtProperty === "number" && typeof Scanner === "function";
        return complete ? { node, Scanner } : null;
      }
      function registeredUtilities(designSystem) {
        const names2 = /* @__PURE__ */ new Set();
        for (const kind of ["static", "functional"]) for (const name of designSystem.utilities.keys(kind)) names2.add(String(name));
        return Array.from(names2).sort();
      }
      const hasGlob = (segment) => /[*?{}[\]!()]/.test(segment);
      const segmentMatcher = (segment) => /[[\]!()]/.test(segment) || segment.split("{").length !== segment.split("}").length ? { test: () => true } : cssDirDependencyGlobRegExp2(segment);
      function sourceListings(sources) {
        const listed = /* @__PURE__ */ new Set();
        for (const { base, pattern, negated } of sources) {
          if (negated || typeof base !== "string" || typeof pattern !== "string") continue;
          const normalized = pattern.replace(/\\+/g, "/");
          let frontier = [path14.isAbsolute(normalized) ? path14.parse(normalized).root : path14.resolve(base)];
          const segments = normalized.split("/").filter((segment) => segment !== "" && segment !== ".");
          if (segments.length === 0 || segments[0] === "**") for (const dir of frontier) listed.add(dir);
          for (const segment of segments) {
            if (segment === "**" || frontier.length === 0 || listed.size > MAX_LISTED_SOURCE_DIRS) break;
            const next = [];
            for (const dir of frontier) {
              if (!hasGlob(segment)) {
                const child = path14.resolve(dir, segment);
                if (fs14.existsSync(child)) next.push(child);
                else listed.add(dir);
                continue;
              }
              listed.add(dir);
              const matches = segmentMatcher(segment);
              let entries = [];
              try {
                entries = fs14.readdirSync(dir, { withFileTypes: true });
              } catch {
                continue;
              }
              for (const entry of entries) {
                if (entry.isDirectory() && matches.test(entry.name)) next.push(path14.join(dir, entry.name));
              }
            }
            frontier = next;
          }
        }
        return Array.from(listed).sort();
      }
      function namedSources(root, base) {
        const sources = [];
        root.walkAtRules((node) => {
          const params = String(node.params || "").trim();
          const quoted = node.name === "source" ? /^(["'])(.*)\1$/.exec(params) : /^(?:import|reference|tailwind)$/.test(node.name) ? /\bsource\(\s*(["'])(.*?)\1\s*\)/.exec(params) : null;
          if (quoted) sources.push({ base, pattern: quoted[2], negated: false });
        });
        return sources;
      }
      function compilerTree(root, stylesheet) {
        let own = true;
        const convert = (container, nodes2) => {
          container.each((node) => {
            const file = node.source && node.source.input && node.source.input.file;
            if (file && path14.resolve(file) !== stylesheet) own = false;
            if (node.type === "decl") {
              nodes2.push({ kind: "declaration", property: node.prop, value: node.value, important: node.important });
            } else if (node.type === "rule") {
              nodes2.push({ kind: "rule", selector: node.selector, nodes: convert(node, []) });
            } else if (node.type === "atrule") {
              nodes2.push({ kind: "at-rule", name: `@${node.name}`, params: node.params, nodes: node.nodes ? convert(node, []) : [] });
            } else if (node.type === "comment" && node.text.startsWith("!")) {
              nodes2.push({ kind: "comment", value: node.text });
            }
          });
          return nodes2;
        };
        const nodes = convert(root, []);
        return own ? nodes : null;
      }
      function printTree(nodes, depth = 0) {
        const indent = "  ".repeat(depth);
        let css = "";
        for (const node of nodes) {
          if (node.kind === "declaration") {
            css += `${indent}${node.property}: ${node.value}${node.important ? " !important" : ""};
`;
          } else if (node.kind === "rule") {
            css += `${indent}${node.selector} {
${printTree(node.nodes, depth + 1)}${indent}}
`;
          } else if (node.kind === "at-rule") {
            css += node.nodes.length === 0 ? `${indent}${node.name} ${node.params};
` : `${indent}${node.name}${node.params ? ` ${node.params} ` : " "}{
${printTree(node.nodes, depth + 1)}${indent}}
`;
          } else if (node.kind === "comment") {
            css += `${indent}/*${node.value}*/
`;
          }
        }
        return css;
      }
      const sameList = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((item, index) => item === b[index]);
      async function compileDirect(root, { result, postcss }, compiler2, established) {
        const from = result.opts.from;
        if (process.env.NODE_ENV !== "production" || typeof from !== "string" || from.length === 0) return null;
        let compiled = false;
        let loadsCode = false;
        root.walkAtRules((node2) => {
          if (COMPILED_AT_RULES.has(node2.name)) compiled = true;
          if (node2.name === "plugin" || node2.name === "config") loadsCode = true;
        });
        if (!compiled || loadsCode) return null;
        const { node, Scanner } = compiler2;
        const stylesheet = path14.resolve(from);
        const tree = compilerTree(root, stylesheet);
        if (tree === null) return null;
        const css = printTree(tree);
        const base = path14.dirname(stylesheet);
        const imported = [];
        const build = await node.compileAst(tree, {
          from,
          base,
          shouldRewriteUrls: true,
          onDependency: (file) => imported.push(path14.resolve(file)),
          polyfills: from.endsWith(".module.css") ? node.Polyfills.All ^ node.Polyfills.AtProperty : node.Polyfills.All
        });
        if (build.features === node.Features.None || imported.some((file) => !/\.css$/i.test(file))) return null;
        const designSystem = await node.__unstable__loadDesignSystem(css, { base });
        const utilities = registeredUtilities(designSystem);
        const messages = imported.map((file) => ({ type: "dependency", plugin: POSTCSS_PLUGIN, file, parent: from }));
        let candidates = [];
        let facts = null;
        if (build.features & node.Features.Utilities) {
          const cwd = process.cwd();
          const root_ = build.root === "none" ? [] : build.root === null ? [{ base: cwd, pattern: "**/*", negated: false }] : [{ ...build.root, negated: false }];
          const sources = root_.concat(build.sources);
          const sourcesKey = JSON.stringify(sources.map((source) => [source.base, source.pattern, source.negated === true]));
          const known = established && established.sources === sourcesKey ? established : null;
          let files;
          let globs;
          if (known) {
            ({ files, globs } = known);
            candidates = sameList(known.utilities, utilities) ? known.candidates : known.all;
          } else {
            const scanner = new Scanner({ sources });
            candidates = scanner.scan();
            files = scanner.files.map((file) => path14.resolve(file)).sort();
            globs = scanner.globs.map((glob) => ({ base: glob.base, pattern: glob.pattern })).sort((a, b) => a.base + "\0" + a.pattern < b.base + "\0" + b.pattern ? -1 : 1);
          }
          for (const file of files) {
            if (file !== stylesheet) messages.push({ type: "dependency", plugin: POSTCSS_PLUGIN, file, parent: from });
          }
          for (const glob of globs) {
            messages.push(
              glob.pattern === "" ? { type: "dependency", plugin: POSTCSS_PLUGIN, file: path14.resolve(glob.base), parent: from } : { type: "dir-dependency", plugin: POSTCSS_PLUGIN, dir: path14.resolve(glob.base), glob: glob.pattern, parent: from, exact: true }
            );
          }
          for (const dir of sourceListings(sources)) {
            messages.push({ type: "dir-dependency", plugin: POSTCSS_PLUGIN, dir, glob: "*", parent: from, exact: true });
          }
          facts = { utilities, sources: sourcesKey, established: known !== null, files, globs, imports: Array.from(new Set(imported)).sort() };
        }
        const optimized = node.optimize(printTree(build.build(candidates)), { minify: true });
        const parsed = postcss.parse(optimized.code, result.opts);
        for (const message of messages) result.messages.push(message);
        root.removeAll();
        root.append(parsed.nodes);
        root.raws.indent = "  ";
        return { facts };
      }
      function installTailwind4Direct2(pipeline, configDir, established) {
        const observed = { facts: null, direct: false, refused: null };
        for (let index = 0; index < pipeline.length; index++) {
          const creator = pipeline[index];
          if (typeof creator !== "function" || creator.postcss !== true) continue;
          const instance = creator();
          pipeline[index] = instance;
          const steps = instance && instance.postcssPlugin === POSTCSS_PLUGIN ? instance.plugins : null;
          if (!Array.isArray(steps) || steps.length !== 2) continue;
          const [fixPaths, main] = steps;
          if (!main || main.postcssPlugin !== "tailwindcss" || Object.keys(main).join() !== "postcssPlugin,Once") continue;
          const direct = {
            postcssPlugin: main.postcssPlugin,
            async Once(root, helpers) {
              try {
                const compiler2 = await compilerOf(creator, configDir);
                const done = compiler2 && await compileDirect(root, helpers, compiler2, established);
                if (done) {
                  observed.direct = true;
                  observed.facts = done.facts;
                  return;
                }
                observed.refused = compiler2 ? "stylesheet" : "compiler";
              } catch (err) {
                observed.refused = String(err && err.message || err);
              }
              const from = helpers.result.opts.from;
              if (typeof from === "string" && from.length > 0) {
                for (const dir of sourceListings(namedSources(root, path14.dirname(path14.resolve(from))))) {
                  helpers.result.messages.push({ type: "dir-dependency", plugin: POSTCSS_PLUGIN, dir, glob: "*", parent: from, exact: true });
                }
              }
              return main.Once(root, helpers);
            }
          };
          pipeline[index] = { ...instance, plugins: [fixPaths, direct] };
        }
        return observed;
      }
      return { installTailwind4Direct: installTailwind4Direct2, sourceListings, tailwind4DirectVersion };
    }
    module2.exports = { createTailwind4Direct: createTailwind4Direct2 };
  }
});

// src/core/css-compiler-requirement.ts
function importSpecifier2(params) {
  const match = IMPORT_SPECIFIER_RE.exec(params);
  const spec = match ? (match[1] ?? match[2] ?? match[3] ?? "").trim() : "";
  return spec || null;
}
function namesTailwindPackage(spec) {
  return spec === "tailwindcss" || spec.startsWith("tailwindcss/");
}
function tailwindCompilerInstalledFor(filePath) {
  let req;
  try {
    req = (0, import_module7.createRequire)(import_path12.default.resolve(filePath));
  } catch {
    return false;
  }
  for (const name of ["tailwindcss", TAILWIND4_POSTCSS_PLUGIN]) {
    for (const request of [`${name}/package.json`, name]) {
      try {
        req.resolve(request);
        return true;
      } catch {
      }
    }
  }
  return false;
}
function isFileBeside(filePath, spec) {
  try {
    return import_fs12.default.statSync(import_path12.default.resolve(import_path12.default.dirname(filePath), spec), { throwIfNoEntry: false })?.isFile() === true;
  } catch {
    return false;
  }
}
function residualCompilerDirectives(css, filePath) {
  if (!DIRECTIVE_GATE_RE.test(css)) return [];
  let root;
  try {
    root = loadPostcss().parse(css, { from: filePath });
  } catch {
    return [];
  }
  const found = /* @__PURE__ */ new Set();
  let tailwindInstalled = null;
  root.walkAtRules((rule) => {
    const name = rule.name.toLowerCase();
    if (name === "tailwind") {
      found.add(`@tailwind ${rule.params}`.trim());
    } else if (name === "import") {
      const spec = importSpecifier2(rule.params);
      if (spec && namesTailwindPackage(spec) && !isFileBeside(filePath, spec)) found.add(`@import "${spec}"`);
    } else if (name === "apply") {
      const params = rule.params.trim().replace(/\s+/g, " ");
      if (!params || params.startsWith("--")) return;
      tailwindInstalled ??= tailwindCompilerInstalledFor(filePath);
      if (!tailwindInstalled) return;
      found.add(
        `@apply ${params.length > APPLY_SHOWN_CHARS ? `${params.slice(0, APPLY_SHOWN_CHARS)}\u2026` : params}`
      );
    }
  });
  return Array.from(found);
}
function installedVersion(rootDir2, packageName) {
  try {
    const req = (0, import_module7.createRequire)(import_path12.default.join(import_path12.default.resolve(rootDir2), "package.json"));
    const pkg = JSON.parse(import_fs12.default.readFileSync(req.resolve(`${packageName}/package.json`), "utf8"));
    return typeof pkg?.version === "string" ? pkg.version : null;
  } catch {
    return null;
  }
}
function declaresDependency(rootDir2, packageName) {
  try {
    const pkg = JSON.parse(import_fs12.default.readFileSync(import_path12.default.join(import_path12.default.resolve(rootDir2), "package.json"), "utf8"));
    return [pkg?.dependencies, pkg?.devDependencies].some(
      (deps) => deps && typeof deps === "object" && typeof deps[packageName] === "string"
    );
  } catch {
    return false;
  }
}
async function postcssConfigLoadFailure(rootDir2) {
  if (!postcssConfigDiscovery(rootDir2).selected) return null;
  try {
    await loadPostcssLoadConfig()({}, rootDir2);
    return null;
  } catch (error) {
    return postcssConfigFailureText(error);
  }
}
function postcssConfigFailureText(error) {
  const text = error instanceof Error ? error.message : String(error);
  return text.split("\n").map((line) => line.trim()).filter((line) => line && line !== "Require stack:" && !line.startsWith("- ")).slice(0, 2).join(" ") || "unknown failure";
}
function postcssConfigUnloadableMessage(input) {
  const rootDir2 = import_path12.default.resolve(input.rootDir);
  const show = (file) => {
    const relative = import_path12.default.relative(rootDir2, file).replace(/\\/g, "/");
    return relative && !relative.startsWith("../") ? relative : file;
  };
  return [
    `[CSS] ${POSTCSS_CONFIG_UNLOADABLE}: ${show(input.configFile)} is the PostCSS config this project declares and it could not be loaded${input.filePath ? ` to compile ${show(input.filePath)}` : ""}: ${input.failure}`,
    "fix: make the declared PostCSS config loadable (install the project's dependencies; every plugin it names must resolve from the project), then run again.",
    "Ionify does not compile a stylesheet without the PostCSS config the project declares."
  ].join("\n");
}
function shownDirectives(directives) {
  const shown = directives.slice(0, SHOWN_DIRECTIVES).map((directive) => `\`${directive}\``).join(", ");
  const more = directives.length - SHOWN_DIRECTIVES;
  return more > 0 ? `${shown} and ${more} more` : shown;
}
function cssCompilerRequiredMessage(input) {
  const rootDir2 = import_path12.default.resolve(input.rootDir);
  const relative = import_path12.default.relative(rootDir2, input.filePath).replace(/\\/g, "/");
  const subject = relative && !relative.startsWith("../") ? relative : input.filePath;
  const selected = postcssConfigDiscovery(rootDir2).selected;
  const plugin = tailwind4Compiler(rootDir2);
  const tailwind = installedVersion(rootDir2, "tailwindcss");
  const major = tailwind ? Number.parseInt(tailwind, 10) : null;
  const lines = [
    `[CSS] ${CSS_COMPILER_REQUIRED}: ${subject} needs the Tailwind compiler and nothing in the PostCSS chain compiled it: ${shownDirectives(input.directives)} is still in the output, where a browser cannot use it.`,
    !selected ? "declared: no PostCSS config applies to this project." : input.configFailure ? `declared: ${import_path12.default.relative(rootDir2, selected).replace(/\\/g, "/") || selected} applies and could not be loaded, so none of its plugins ran: ${input.configFailure}` : `declared: ${import_path12.default.relative(rootDir2, selected).replace(/\\/g, "/") || selected} applies and does not run a Tailwind compiler on this stylesheet.`
  ];
  const installed = [
    plugin ? `${TAILWIND4_POSTCSS_PLUGIN} ${plugin.version}` : null,
    tailwind ? `tailwindcss ${tailwind}` : null
  ].filter(Boolean);
  lines.push(installed.length > 0 ? `installed: ${installed.join(", ")}.` : "installed: no Tailwind compiler.");
  if (selected && input.configFailure) {
    lines.push(
      "fix: make the declared PostCSS config loadable (install the project's dependencies; every plugin it names must resolve from the project), then run again."
    );
  } else if (major !== null && major < 4) {
    lines.push(`fix: declare the installed compiler in a PostCSS config at the project root, for example postcss.config.mjs: ${V3_CONFIG}`);
  } else if (plugin) {
    lines.push(`fix: declare the installed compiler in a PostCSS config at the project root, for example postcss.config.mjs: ${V4_CONFIG}`);
  } else {
    lines.push(
      `fix: add ${tailwind ? "" : "tailwindcss and "}${TAILWIND4_POSTCSS_PLUGIN} to the project's devDependencies, install, then declare it in a PostCSS config at the project root, for example postcss.config.mjs: ${V4_CONFIG}`
    );
  }
  if (declaresDependency(rootDir2, "@tailwindcss/vite")) {
    lines.push(
      "@tailwindcss/vite is a Vite plugin and Ionify does not run it: use the PostCSS integration above. In a project migrated from Vite, `ionify migrate` makes this conversion."
    );
  }
  lines.push("Ionify does not install a compiler and does not run one the project does not declare.");
  return lines.join("\n");
}
async function assertCssCompiled(input) {
  const directives = residualCompilerDirectives(input.css, input.filePath);
  if (directives.length === 0) return;
  throw new CssCompilerRequiredError(
    cssCompilerRequiredMessage({
      filePath: input.filePath,
      rootDir: input.rootDir,
      directives,
      configFailure: await postcssConfigLoadFailure(input.rootDir)
    })
  );
}
var import_fs12, import_path12, import_module7, CSS_COMPILER_REQUIRED, CssCompilerRequiredError, POSTCSS_CONFIG_UNLOADABLE, PostcssConfigUnloadableError, DIRECTIVE_GATE_RE, IMPORT_SPECIFIER_RE, APPLY_SHOWN_CHARS, V4_CONFIG, V3_CONFIG, SHOWN_DIRECTIVES;
var init_css_compiler_requirement = __esm({
  "src/core/css-compiler-requirement.ts"() {
    "use strict";
    init_cjs_shims();
    import_fs12 = __toESM(require("fs"), 1);
    import_path12 = __toESM(require("path"), 1);
    import_module7 = require("module");
    init_css_cas_proof();
    init_tailwind4_sources();
    init_first_use();
    CSS_COMPILER_REQUIRED = "IONIFY_CSS_COMPILER_REQUIRED";
    CssCompilerRequiredError = class extends Error {
      code = CSS_COMPILER_REQUIRED;
      constructor(message) {
        super(message);
        this.name = "CssCompilerRequiredError";
      }
    };
    POSTCSS_CONFIG_UNLOADABLE = "IONIFY_POSTCSS_CONFIG_UNLOADABLE";
    PostcssConfigUnloadableError = class extends Error {
      code = POSTCSS_CONFIG_UNLOADABLE;
      constructor(message) {
        super(message);
        this.name = "PostcssConfigUnloadableError";
      }
    };
    DIRECTIVE_GATE_RE = /@tailwind\b|@import\b[^;{}]*\btailwindcss\b|@apply\b/i;
    IMPORT_SPECIFIER_RE = /^\s*(?:url\(\s*)?(?:"([^"]*)"|'([^']*)'|([^\s)"']+))/;
    APPLY_SHOWN_CHARS = 60;
    V4_CONFIG = `export default { plugins: { "${TAILWIND4_POSTCSS_PLUGIN}": {} } }`;
    V3_CONFIG = "export default { plugins: { tailwindcss: {} } }";
    SHOWN_DIRECTIVES = 5;
  }
});

// src/core/loaders/css.ts
var css_exports = {};
__export(css_exports, {
  CSS_INJECTOR_VERSION: () => CSS_INJECTOR_VERSION,
  CSS_UPDATE_PARAM: () => CSS_UPDATE_PARAM,
  compileCss: () => compileCss,
  cssMayUseTailwindSyntax: () => cssMayUseTailwindSyntax,
  cssNeedsTailwindContentScan: () => cssNeedsTailwindContentScan,
  detectPreprocessorLang: () => detectPreprocessorLang,
  flushDeferredCssDemandAnalysesForTests: () => flushDeferredCssDemandAnalysesForTests,
  loadPostcssChain: () => loadPostcssChain,
  renderCssModule: () => renderCssModule,
  renderCssRawStringModule: () => renderCssRawStringModule,
  renderCssTokensModule: () => renderCssTokensModule,
  renderCssUrlModule: () => renderCssUrlModule,
  resolveCssSpecifier: () => resolveCssSpecifier,
  rewriteCssUrls: () => rewriteCssUrls,
  setDeferredCssDemandBusyGate: () => setDeferredCssDemandBusyGate,
  tailwind4ScanDepsOf: () => tailwind4ScanDepsOf
});
function detectPreprocessorLang(filePath) {
  const ext = import_path13.default.extname(filePath.split("?")[0].split("#")[0]).toLowerCase();
  if (ext === ".scss") return "scss";
  if (ext === ".sass") return "sass";
  if (ext === ".less") return "less";
  if (ext === ".styl" || ext === ".stylus") return "styl";
  return null;
}
function loadProjectPreprocessor(name, rootDir2, fromFile) {
  for (const base of [fromFile, import_path13.default.join(rootDir2, "package.json")]) {
    try {
      const req = (0, import_module8.createRequire)(base);
      req.resolve(name);
      return req(name);
    } catch {
    }
  }
  try {
    return (0, import_module8.createRequire)(__filename ?? fromFile)(name);
  } catch {
    return null;
  }
}
async function runPreprocessor(code, filePath, rootDir2, lang, options) {
  const deps = [];
  if (lang === "scss" || lang === "sass") {
    const sass = loadProjectPreprocessor("sass", rootDir2, filePath);
    if (!sass) {
      throw new Error(
        `[ionify:css] "${import_path13.default.basename(filePath)}" requires the "sass" package \u2014 install it in your project: pnpm add -D sass`
      );
    }
    const langOpts = options?.[lang] ?? options?.scss ?? {};
    const loadPaths = Array.isArray(langOpts.loadPaths) ? langOpts.loadPaths : [import_path13.default.dirname(filePath), rootDir2, import_path13.default.join(rootDir2, "node_modules")];
    const userImporters = Array.isArray(langOpts.importers) ? langOpts.importers : [];
    const observer = sassResolutionObserver();
    const result = sass.compileString(code, {
      syntax: lang === "sass" ? "indented" : "scss",
      url: (0, import_url5.pathToFileURL)(filePath),
      ...langOpts,
      loadPaths,
      importers: [observer.importer, ...userImporters]
    });
    const loadedFiles = [];
    for (const u of result.loadedUrls ?? []) {
      try {
        const p = (0, import_url5.fileURLToPath)(u);
        if (p) loadedFiles.push(p);
        if (p && p !== filePath) deps.push(p);
      } catch {
      }
    }
    const resolution = sassResolutionDeps({
      misses: observer.misses,
      loadedFiles,
      loadPaths,
      userImporters: userImporters.length > 0 || langOpts.importer != null
    });
    return {
      css: result.css,
      deps,
      version: `sass:${String(sass.info ?? "").split("	")[1] ?? ""}`,
      absentDeps: resolution.deps.filter((p) => p !== filePath),
      unobserved: resolution.unobserved
    };
  }
  if (lang === "less") {
    const less = loadProjectPreprocessor("less", rootDir2, filePath);
    if (!less) {
      throw new Error(
        `[ionify:css] "${import_path13.default.basename(filePath)}" requires the "less" package \u2014 install it in your project: pnpm add -D less`
      );
    }
    const langOpts = options?.less ?? {};
    const paths = Array.isArray(langOpts.paths) ? langOpts.paths : [import_path13.default.dirname(filePath), rootDir2];
    const observer = lessResolutionObserver();
    const result = await less.render(code, {
      filename: filePath,
      ...langOpts,
      paths,
      plugins: [observer.plugin, ...Array.isArray(langOpts.plugins) ? langOpts.plugins : []]
    });
    const loadedFiles = [];
    for (const p of result.imports ?? []) {
      if (p) loadedFiles.push(p);
      if (p && p !== filePath) deps.push(p);
    }
    const resolution = lessResolutionDeps({
      requests: observer.requests,
      loadedFiles,
      paths,
      prefixes: langOpts.prefixes,
      otherFileManagers: observer.otherFileManagers()
    });
    return {
      css: result.css,
      deps,
      version: `less:${String((less.version ?? []).join?.(".") ?? less.version ?? "")}`,
      absentDeps: resolution.deps.filter((p) => p !== filePath),
      unobserved: resolution.unobserved
    };
  }
  throw new Error(
    `[ionify:css] Stylus (.styl) is not yet wired into Ionify's preprocessor pre-pass \u2014 Sass/SCSS and Less are supported. (Native-Rust + Stylus are future-planned: css-pipeline-contract \xA78.)`
  );
}
function tailwind4ScanDepsOf(provenance, readElsewhere = /* @__PURE__ */ new Set()) {
  const out = [];
  for (const [dep, reporters] of provenance) {
    if (reporters.size !== 1 || !reporters.has(TAILWIND4_POSTCSS_PLUGIN)) continue;
    if (!readElsewhere.has(dep.replace(/\\+/g, "/"))) out.push(dep);
  }
  return out.sort();
}
async function getPostcssConfigProfiled(rootDir2) {
  const declared = postcssConfigDiscovery(rootDir2).selected;
  const key = `${import_path13.default.resolve(rootDir2)}\0${declared ?? ""}`;
  const cached = cachedPostcssConfigByRoot.get(key);
  if (cached) return { config: cached, loadMs: 0, waitMs: 0, cacheHit: true };
  const pending = pendingPostcssConfigByRoot.get(key);
  if (pending) {
    const started3 = cssProfileNow();
    return { config: await pending, loadMs: 0, waitMs: cssProfileNow() - started3, cacheHit: false };
  }
  const started2 = cssProfileNow();
  const postcssLoadConfig = loadPostcssLoadConfig();
  const load = (async () => {
    try {
      const { value: result, read } = await (0, import_environment_observation6.observeEnvironmentAsync)(async () => await postcssLoadConfig({}, rootDir2), {
        compiler: (0, import_environment_observation6.compilerPackages)(rootDir2)
      });
      const configFile = typeof result?.file === "string" ? result.file : null;
      const loaded = {
        plugins: Array.isArray(result.plugins) ? result.plugins : [],
        options: result.options ?? {},
        configFile,
        environment: read
      };
      cachedPostcssConfigByRoot.set(key, loaded);
      return loaded;
    } catch (error) {
      if (declared) {
        throw new PostcssConfigUnloadableError(
          postcssConfigUnloadableMessage({ rootDir: rootDir2, configFile: declared, failure: postcssConfigFailureText(error) })
        );
      }
      const empty = { plugins: [], options: {}, configFile: null, environment: null };
      cachedPostcssConfigByRoot.set(key, empty);
      return empty;
    } finally {
      pendingPostcssConfigByRoot.delete(key);
    }
  })();
  pendingPostcssConfigByRoot.set(key, load);
  return { config: await load, loadMs: cssProfileNow() - started2, waitMs: 0, cacheHit: false };
}
async function loadPostcssChain(rootDir2) {
  return (await getPostcssConfigProfiled(rootDir2)).config.configFile;
}
async function getPostcssConfig(rootDir2) {
  return (await getPostcssConfigProfiled(rootDir2)).config;
}
function stablePluginName(plugin) {
  if (!plugin || typeof plugin !== "function") return "unknown";
  const anyPlugin = plugin;
  if (typeof anyPlugin.postcssPlugin === "string" && anyPlugin.postcssPlugin.length > 0) {
    return anyPlugin.postcssPlugin;
  }
  if (typeof anyPlugin.name === "string" && anyPlugin.name.length > 0) return anyPlugin.name;
  if (typeof plugin.toString === "function") {
    return "anonymous";
  }
  return "unknown";
}
function cssProfileNow() {
  return import_perf_hooks.performance.now();
}
function addCssTiming(timings, label, ms) {
  if (!Number.isFinite(ms) || ms <= 0) return;
  timings.set(label, (timings.get(label) ?? 0) + ms);
}
function labelPostcssPlugin(plugin, index) {
  const anyPlugin = plugin;
  const direct = typeof anyPlugin?.postcssPlugin === "string" && anyPlugin.postcssPlugin.length > 0 ? anyPlugin.postcssPlugin : typeof anyPlugin?.name === "string" && anyPlugin.name.length > 0 ? anyPlugin.name : "";
  return direct || `postcss-plugin-${index}`;
}
function timeMaybePromise(timings, label, started2, value) {
  if (value && typeof value.then === "function") {
    return value.finally(() => addCssTiming(timings, label, cssProfileNow() - started2));
  }
  addCssTiming(timings, label, cssProfileNow() - started2);
  return value;
}
function wrapPostcssVisitorObject(visitor, label, timings) {
  if (!visitor || typeof visitor !== "object") return visitor;
  const source = visitor;
  const out = Array.isArray(source) ? [...source] : { ...source };
  for (const key of Object.keys(out)) {
    if (key === "postcssPlugin") continue;
    const value = out[key];
    if (typeof value === "function") {
      out[key] = function timedPostcssVisitor(...args) {
        const started2 = cssProfileNow();
        const result = value.apply(this, args);
        if (key === "prepare" && result && typeof result === "object" && typeof result.then !== "function") {
          addCssTiming(timings, label, cssProfileNow() - started2);
          return wrapPostcssVisitorObject(result, label, timings);
        }
        if (key === "prepare" && result && typeof result.then === "function") {
          return result.then((prepared) => {
            addCssTiming(timings, label, cssProfileNow() - started2);
            return wrapPostcssVisitorObject(prepared, label, timings);
          });
        }
        return timeMaybePromise(timings, label, started2, result);
      };
      continue;
    }
    if (value && typeof value === "object") {
      out[key] = wrapPostcssVisitorObject(value, label, timings);
    }
  }
  return out;
}
function wrapPostcssPluginsForTiming(plugins, timings) {
  return plugins.map((plugin, index) => {
    const label = labelPostcssPlugin(plugin, index);
    if (typeof plugin === "function") {
      const original = plugin;
      const wrapped = function timedPostcssPlugin(...args) {
        const started2 = cssProfileNow();
        const result = original.apply(this, args);
        if (result && typeof result === "object" && typeof result.then !== "function") {
          addCssTiming(timings, label, cssProfileNow() - started2);
          return wrapPostcssVisitorObject(result, label, timings);
        }
        if (result && typeof result.then === "function") {
          return result.then((prepared) => {
            addCssTiming(timings, label, cssProfileNow() - started2);
            return wrapPostcssVisitorObject(prepared, label, timings);
          });
        }
        return timeMaybePromise(timings, label, started2, result);
      };
      Object.assign(wrapped, original);
      return wrapped;
    }
    return wrapPostcssVisitorObject(plugin, label, timings);
  });
}
function classifyPostcssPluginTimings(timings) {
  let tailwindPluginMs = 0;
  let autoprefixerPluginMs = 0;
  let rtlcssPluginMs = 0;
  let otherPostcssPluginMs = 0;
  const entries = Object.entries(timings).sort(([a], [b]) => a.localeCompare(b));
  for (const [label, ms] of entries) {
    const normalized = label.toLowerCase();
    if (normalized.includes("tailwind")) {
      tailwindPluginMs += ms;
    } else if (normalized.includes("autoprefixer") || normalized === "plugin") {
      autoprefixerPluginMs += ms;
    } else if (normalized.includes("rtlcss")) {
      rtlcssPluginMs += ms;
    } else {
      otherPostcssPluginMs += ms;
    }
  }
  return { tailwindPluginMs, autoprefixerPluginMs, rtlcssPluginMs, otherPostcssPluginMs };
}
function emptyTailwindGraphContentProfile(fallbackReason) {
  return {
    attempted: false,
    enabled: false,
    ms: 0,
    files: 0,
    plugins: 0,
    configPath: null,
    fallbackReason
  };
}
function findTailwindConfigPath(rootDir2) {
  const candidates = [
    "tailwind.config.js",
    "tailwind.config.cjs",
    "tailwind.config.mjs",
    "tailwind.config.ts",
    "tailwind.config.cts",
    "tailwind.config.mts"
  ];
  for (const candidate of candidates) {
    const abs = import_path13.default.join(rootDir2, candidate);
    if (import_fs13.default.existsSync(abs)) return abs;
  }
  return null;
}
function classifyTailwindPipeline(rootDir2, plugins, configFile) {
  const raw = readRawPostcssPlugins(configFile);
  const classified = classifyTailwindPostcssPlugins(plugins, raw, tailwindConfigDeclaration(rootDir2, raw));
  if (classified.reason !== null || classified.indexes.length === 0) return classified;
  const unadmitted = tailwind3PipelineAdmissionReason(rootDir2, (0, import_environment_observation6.rawEnvironment)().IONIFY_STATE_DIR || import_path13.default.join(rootDir2, ".ionify"));
  return unadmitted === null ? classified : { indexes: [], configPath: null, reason: unadmitted };
}
function cssMayUseTailwindSyntax(css) {
  return /@(?:tailwind|apply|config|import|layer|screen|variants|responsive|theme|utility|variant|custom-variant)\b|\b(?:theme|screen)\s*\(/.test(css);
}
function cssNeedsTailwindContentScan(css) {
  for (const match of css.matchAll(/@([a-zA-Z][a-zA-Z-]*|-[a-zA-Z-]+)/g)) {
    const name = match[1].toLowerCase().replace(/^-(?:webkit|moz|ms|o)-/, "");
    if (!CONTENT_INDEPENDENT_AT_RULES.has(name)) return true;
  }
  return false;
}
function graphTailwindContent(originalContent, files) {
  if (originalContent && typeof originalContent === "object" && !Array.isArray(originalContent)) {
    return {
      ...originalContent,
      files
    };
  }
  return { files };
}
function stripPresetContent(preset) {
  if (!preset || typeof preset !== "object" || Array.isArray(preset)) return preset;
  const input = preset;
  const output = {};
  for (const key of Object.keys(input)) {
    if (key === "content") continue;
    output[key] = key === "presets" && Array.isArray(input[key]) ? input[key].map(stripPresetContent) : input[key];
  }
  return output;
}
function cloneTailwindConfigForVirtualContent(config, body, raw) {
  const source = config && typeof config === "object" && !Array.isArray(config) ? config : {};
  const content = source.content && typeof source.content === "object" && !Array.isArray(source.content) ? source.content : {};
  const extract = typeof content.extract === "function" ? { DEFAULT: content.extract } : { ...content.extract ?? {} };
  const transform = typeof content.transform === "function" ? { DEFAULT: content.transform } : { ...content.transform ?? {} };
  extract[CSS_DEMAND_VIRTUAL_EXTENSION] = (value) => JSON.parse(value);
  transform[CSS_DEMAND_VIRTUAL_EXTENSION] = (value) => value;
  return {
    ...source,
    content: { ...content, files: [...raw, { raw: body, extension: CSS_DEMAND_VIRTUAL_EXTENSION }], extract, transform },
    presets: Array.isArray(source.presets) ? source.presets.map(stripPresetContent) : source.presets
  };
}
function cloneTailwindConfigForGraphContent(config, files, raw = []) {
  const source = config && typeof config === "object" && !Array.isArray(config) ? config : {};
  return {
    ...source,
    content: graphTailwindContent(source.content, [...files, ...raw]),
    presets: Array.isArray(source.presets) ? source.presets.map(stripPresetContent) : source.presets
  };
}
function createTailwindGraphContentPipeline(rootDir2, css, plugins, contentAuthority, configFile) {
  const tailwind = classifyTailwindPipeline(rootDir2, plugins, configFile);
  const built = createTailwindGraphContentPipelineUnflagged(rootDir2, css, plugins, contentAuthority, tailwind);
  built.profile.tailwindCompiled = tailwind.reason === null && cssMayUseTailwindSyntax(css);
  return built;
}
function createTailwindGraphContentPipelineUnflagged(rootDir2, css, plugins, contentAuthority, tailwind) {
  const started2 = Date.now();
  const tailwindIndexes = tailwind.indexes;
  if (tailwindIndexes.length === 0) {
    return { plugins, profile: emptyTailwindGraphContentProfile(tailwind.reason ?? "no-tailwind-plugin") };
  }
  if (!cssMayUseTailwindSyntax(css)) {
    const tailwindIndexSet = new Set(tailwindIndexes);
    return {
      plugins: plugins.filter((_plugin, index) => !tailwindIndexSet.has(index)),
      profile: {
        ...emptyTailwindGraphContentProfile("no-tailwind-syntax"),
        attempted: true,
        ms: Date.now() - started2,
        plugins: tailwindIndexes.length
      }
    };
  }
  if (contentAuthority.mode === "config-globs") {
    return { plugins, profile: emptyTailwindGraphContentProfile("content-authority-config-globs") };
  }
  const graphFiles = contentAuthority.files;
  if (graphFiles.length === 0) return { plugins, profile: emptyTailwindGraphContentProfile("no-graph-source-files") };
  const configPath = tailwind.configPath ?? findTailwindConfigPath(rootDir2);
  if (!configPath) return { plugins, profile: emptyTailwindGraphContentProfile("no-tailwind-config") };
  try {
    const req = (0, import_module8.createRequire)(import_path13.default.join(rootDir2, "package.json"));
    const tailwindFactory = req("tailwindcss");
    const tailwindEntry = req.resolve("tailwindcss");
    const loadConfigPath = [
      import_path13.default.join(import_path13.default.dirname(tailwindEntry), "lib", "load-config.js"),
      import_path13.default.join(import_path13.default.dirname(tailwindEntry), "lib", "lib", "load-config.js")
    ].find((candidate) => import_fs13.default.existsSync(candidate)) ?? import_path13.default.join(import_path13.default.dirname(tailwindEntry), "lib", "load-config.js");
    const loadConfigModule = req(loadConfigPath);
    if (typeof tailwindFactory !== "function" || typeof loadConfigModule.loadConfig !== "function") {
      return {
        plugins,
        profile: {
          ...emptyTailwindGraphContentProfile("tailwind-loader-unavailable"),
          attempted: true,
          ms: Date.now() - started2,
          files: graphFiles.length,
          configPath
        }
      };
    }
    const userConfig = loadConfigModule.loadConfig(configPath);
    const narrowing = cssNeedsTailwindContentScan(css) ? cssDemandBearingFiles(rootDir2, graphFiles) : null;
    const contentFiles = narrowing ? narrowing.files : [];
    const outside = narrowing ? tailwindContentOutsideGraph(rootDir2, userConfig, configPath) : { files: [], raw: [] };
    const virtualBody = narrowing?.narrowed ? readCssDemandVirtualContent(contentAuthority.virtual) : null;
    const graphConfig = virtualBody !== null ? cloneTailwindConfigForVirtualContent(userConfig, virtualBody, outside.raw) : cloneTailwindConfigForGraphContent(userConfig, [...contentFiles, ...outside.files], outside.raw);
    let replaced = 0;
    const nextPlugins = plugins.map((plugin, index) => {
      if (!tailwindIndexes.includes(index)) return plugin;
      replaced += 1;
      return tailwindFactory(graphConfig);
    });
    return {
      plugins: nextPlugins,
      profile: {
        attempted: true,
        enabled: replaced > 0,
        ms: Date.now() - started2,
        files: contentFiles.length,
        plugins: replaced,
        configPath,
        fallbackReason: replaced > 0 ? null : "tailwind-plugin-not-replaced",
        graphFiles: graphFiles.length,
        narrowed: narrowing?.narrowed ?? false,
        narrowReason: narrowing ? narrowing.reason ?? `bearing=${narrowing.bearing} noFact=${narrowing.noFact} recipeMismatch=${narrowing.recipeMismatch} uncertain=${narrowing.uncertain}` : "no-content-scan"
      }
    };
  } catch (err) {
    return {
      plugins,
      profile: {
        ...emptyTailwindGraphContentProfile(`tailwind-graph-content-error:${String(err).split("\n")[0]}`),
        attempted: true,
        ms: Date.now() - started2,
        files: graphFiles.length,
        configPath
      }
    };
  }
}
function sortObjectKeys(value) {
  const out = {};
  for (const key of Object.keys(value).sort()) {
    out[key] = value[key];
  }
  return out;
}
function resolveCssSpecifier(spec, filePath, rootDir2) {
  const trimmed = spec.trim();
  if (!trimmed) return null;
  if (/^(data:|https?:|\/\/)/i.test(trimmed)) return null;
  if (trimmed.startsWith("/")) return import_path13.default.resolve(rootDir2, "." + trimmed);
  if (trimmed.startsWith("@/")) return import_path13.default.resolve(rootDir2, "src", trimmed.slice(2));
  if (trimmed.startsWith(".") || trimmed.startsWith("..")) return import_path13.default.resolve(import_path13.default.dirname(filePath), trimmed);
  const specifier = trimmed.startsWith("~") ? trimmed.slice(1) : trimmed;
  try {
    return (0, import_module8.createRequire)(filePath).resolve(specifier);
  } catch {
    return import_path13.default.resolve(import_path13.default.dirname(filePath), trimmed);
  }
}
function discoverUrlDeps(css, filePath, rootDir2) {
  const deps = [];
  const seen = /* @__PURE__ */ new Set();
  const add = (p) => {
    if (!p) return;
    const norm = p.replace(/\\+/g, "/");
    if (seen.has(norm)) return;
    seen.add(norm);
    deps.push(p);
  };
  const urlRe = /url\(\s*(?:'([^']+)'|"([^"]+)"|([^'"\s)]+))\s*\)/gi;
  let match;
  while (match = urlRe.exec(css)) {
    const spec = (match[1] || match[2] || match[3] || "").trim();
    add(resolveCssSpecifier(spec, filePath, rootDir2));
  }
  return deps;
}
function normalizeDependencyPath(depPath, rootDir2, fromFile) {
  const value = String(depPath || "").trim();
  if (!value) return null;
  if (/^(?:data:|https?:|\/\/)/i.test(value)) return null;
  return import_path13.default.isAbsolute(value) ? import_path13.default.resolve(value) : import_path13.default.resolve(import_path13.default.dirname(fromFile) || rootDir2, value);
}
function expandDirectoryDependency(dir, glob) {
  return walkCssDirDependency(dir, glob).files;
}
function cssDirDependencyOf(dir, msg) {
  return {
    dir,
    glob: typeof msg.glob === "string" ? msg.glob : null,
    ...msg.plugin === TAILWIND4_POSTCSS_PLUGIN ? { tailwind4: true } : {}
  };
}
function collectPostcssMessageDeps(messages, rootDir2, filePath, tailwindGraphFiles = null, dirDeps = null, provenance = null) {
  const deps = [];
  const seen = /* @__PURE__ */ new Set();
  const stateDirs = unrecordedStateDirs(messages, rootDir2);
  const inEngineState = (target) => stateDirs.some(
    (dir) => import_path13.default.sep === "/" ? target === dir || target.startsWith(`${dir}/`) : pathAtOrInside(import_path13.default.resolve(target), dir)
  );
  const add = (depPath, plugin, kind = "dependency") => {
    if (!depPath) return;
    const normalized = import_path13.default.resolve(depPath).replace(/\\+/g, "/");
    if (inEngineState(normalized)) return;
    if (provenance) {
      const reporter = kind === "dependency" && typeof plugin === "string" ? plugin : `other:${kind}`;
      const known = provenance.get(normalized);
      if (known) known.add(reporter);
      else provenance.set(normalized, /* @__PURE__ */ new Set([reporter]));
    }
    if (plugin === "tailwindcss" && tailwindGraphFiles?.has(normalized)) return;
    if (seen.has(normalized)) return;
    seen.add(normalized);
    deps.push(depPath);
  };
  for (const message of messages) {
    const msg = message;
    if (!msg || typeof msg !== "object") continue;
    if ((msg.type === "dependency" || msg.type === "build-dependency" || msg.type === "missing-dependency") && typeof msg.file === "string") {
      add(normalizeDependencyPath(msg.file, rootDir2, filePath), msg.plugin, msg.type);
      continue;
    }
    if (msg.type === "dir-dependency" && typeof msg.dir === "string") {
      const baseDir = normalizeDependencyPath(msg.dir, rootDir2, filePath);
      if (!baseDir || inEngineState(baseDir)) continue;
      dirDeps?.push(cssDirDependencyOf(baseDir, msg));
      if (msg.exact === true) continue;
      for (const dep of expandDirectoryDependency(baseDir, typeof msg.glob === "string" ? msg.glob : null)) {
        add(dep, msg.plugin);
      }
      continue;
    }
    if (msg.type === "context-dependency") {
      const raw = typeof msg.dir === "string" ? msg.dir : typeof msg.file === "string" ? msg.file : null;
      const dep = raw ? normalizeDependencyPath(raw, rootDir2, filePath) : null;
      if (!dep || inEngineState(dep)) continue;
      if (import_fs13.default.existsSync(dep) && import_fs13.default.statSync(dep).isDirectory()) {
        dirDeps?.push(cssDirDependencyOf(dep, msg));
        for (const child of expandDirectoryDependency(dep, typeof msg.glob === "string" ? msg.glob : null)) {
          add(child, msg.plugin);
        }
      } else {
        add(dep, msg.plugin);
      }
    }
  }
  const tailwind4Files = [...provenance ?? []].some(([, reporters]) => reporters.has(TAILWIND4_POSTCSS_PLUGIN));
  if (tailwind4Files && dirDeps && !dirDeps.some((dependency) => dependency.tailwind4)) {
    dirDeps.push({ dir: process.cwd(), glob: "*", tailwind4: true });
  }
  return deps;
}
function rewriteCssUrls(css, fromFsPath, rootDir2, mapTarget) {
  const urlRe = /url\(\s*(?:'([^']*)'|"([^"]*)"|([^'")\s]+))\s*\)/gi;
  return css.replace(urlRe, (full, sQuote, dQuote, bare) => {
    const spec = (sQuote ?? dQuote ?? bare ?? "").trim();
    if (!spec) return full;
    if (/^(?:data:|https?:|\/\/|#|\/)/i.test(spec)) return full;
    const abs = resolveCssSpecifier(spec, fromFsPath, rootDir2);
    if (!abs) return full;
    const replacement = mapTarget(abs, spec);
    if (!replacement || replacement === spec) return full;
    const quote = sQuote != null ? "'" : '"';
    return `url(${quote}${replacement}${quote})`;
  });
}
async function computePipelineHash(rootDir2, modules, modulesOptions, preprocessor) {
  const { plugins, options, configFile } = await getPostcssConfig(rootDir2);
  const pluginNames = plugins.map(stablePluginName).filter(Boolean).sort();
  let configFileHash = null;
  let configFileId = null;
  if (configFile && import_fs13.default.existsSync(configFile)) {
    try {
      const raw = import_fs13.default.readFileSync(configFile);
      configFileHash = getCacheKey(raw);
      const abs = import_path13.default.resolve(configFile);
      const rel = import_path13.default.relative(rootDir2, abs).replace(/\\+/g, "/");
      configFileId = rel && !rel.startsWith("../") ? rel : import_path13.default.basename(abs);
    } catch {
      configFileHash = null;
    }
  }
  const normalizedModules = modules && modulesOptions ? {
    localsConvention: typeof modulesOptions.localsConvention === "string" ? modulesOptions.localsConvention : null,
    generateScopedName: typeof modulesOptions.generateScopedName === "string" ? modulesOptions.generateScopedName : typeof modulesOptions.generateScopedName === "function" ? { callableSource: Function.prototype.toString.call(modulesOptions.generateScopedName) } : null
  } : null;
  const normalizedOptions = {
    map: options?.map ?? null
  };
  const payload = {
    schema: "ionify:css-pipeline:v1",
    configFile: configFileId,
    configFileHash,
    pluginNames,
    options: normalizedOptions,
    modules: modules ? 1 : 0,
    modulesOptions: normalizedModules
  };
  if (preprocessor) {
    let optionsTag = null;
    try {
      optionsTag = preprocessor.options ? JSON.stringify(preprocessor.options) : null;
    } catch {
      optionsTag = "<unserializable>";
    }
    payload.preprocessor = { lang: preprocessor.lang, version: preprocessor.version, options: optionsTag };
  }
  return getCacheKey(JSON.stringify(payload));
}
function createScopedNameGenerator({
  rootDir: rootDir2,
  filePath,
  modulesOptions
}) {
  const custom = modulesOptions?.generateScopedName;
  if (typeof custom === "function") {
    return (name, filename, css) => custom(name, filename, css);
  }
  if (typeof custom === "string" && custom.trim().length > 0) {
    const pattern = custom;
    return (name, filename) => {
      const baseName = import_path13.default.basename(filename || filePath).replace(/\.[^.]+$/, "");
      const rel = import_path13.default.relative(rootDir2, filename || filePath).replace(/\\+/g, "/");
      const hashHex = import_crypto4.default.createHash("sha256").update(`${rel}:${name}`).digest("hex");
      return pattern.replace(/\[name\]/g, baseName).replace(/\[local\]/g, name).replace(/\[hash(?::(hex|base64))?(?::(\d+))?\]/g, (_m, enc, lenRaw) => {
        const len = lenRaw ? Math.max(1, Math.min(32, Number(lenRaw))) : 6;
        if (enc === "base64") {
          const b64 = Buffer.from(hashHex, "hex").toString("base64url");
          return b64.slice(0, len);
        }
        return hashHex.slice(0, len);
      });
    };
  }
  return (name, filename) => {
    const relative = import_path13.default.relative(rootDir2, filename || filePath).replace(/\\+/g, "/");
    const seed = import_crypto4.default.createHash("sha1").update(relative).digest("hex").slice(0, 6);
    return `${name}___${seed}`;
  };
}
function setDeferredCssDemandBusyGate(isBusy) {
  deferredCssDemandBusy = isBusy;
}
function scheduleDeferredCssDemandAnalysis(options) {
  pendingDeferredCssDemand.set(`${options.rootDir}\0${options.cssFile}`, { options, cursor: 0 });
  if (deferredCssDemandScheduled) return;
  deferredCssDemandScheduled = true;
  setImmediate(runDeferredCssDemandAnalyses);
}
function scheduleNextDeferredCssDemandStep(busy) {
  if (busy) {
    const timer = setTimeout(runDeferredCssDemandAnalyses, DEFERRED_CSS_DEMAND_BUSY_RETRY_MS);
    timer.unref?.();
  } else {
    setImmediate(runDeferredCssDemandAnalyses);
  }
}
function runDeferredCssDemandAnalyses() {
  const next = pendingDeferredCssDemand.entries().next();
  if (next.done) {
    deferredCssDemandScheduled = false;
    return;
  }
  let busy = false;
  try {
    busy = deferredCssDemandBusy?.() === true;
  } catch {
    busy = false;
  }
  if (busy) {
    scheduleNextDeferredCssDemandStep(true);
    return;
  }
  const [key, job] = next.value;
  try {
    if (job.cursor < job.options.deps.length) {
      const slice = job.options.deps.slice(job.cursor, job.cursor + DEFERRED_CSS_DEMAND_SLICE);
      job.cursor += slice.length;
      runInSynchronousRealpathStep(() => warmCssDemandSourceFacts(job.options.rootDir, slice));
    } else {
      pendingDeferredCssDemand.delete(key);
      runInSynchronousRealpathStep(() => buildCssDemandAnalysis(job.options));
    }
  } catch {
    pendingDeferredCssDemand.delete(key);
  }
  scheduleNextDeferredCssDemandStep(false);
}
function flushDeferredCssDemandAnalysesForTests() {
  while (pendingDeferredCssDemand.size > 0) {
    const [key, job] = pendingDeferredCssDemand.entries().next().value;
    pendingDeferredCssDemand.delete(key);
    try {
      buildCssDemandAnalysis(job.options);
    } catch {
    }
  }
}
async function compileCss({
  code,
  filePath,
  rootDir: rootDir2,
  modules = false,
  modulesOptions,
  preprocessorOptions,
  // R1: fail closed. Absent authority = completeness unproven → config globs.
  tailwindContentAuthority = { mode: "config-globs" },
  cssDemandPass = "inline",
  tailwind4Direct
}) {
  const totalStart = cssProfileNow();
  let preprocessorMs = 0;
  let postcssConfigLoadMs = 0;
  let postcssConfigWaitMs = 0;
  let postcssConfigCacheHit = false;
  let tailwindGraphContentMs = 0;
  let postcssProcessMs = 0;
  let dependencyCollectionMs = 0;
  let importDependencyDiscoveryMs = 0;
  let urlDependencyDiscoveryMs = 0;
  let pipelineHashMs = 0;
  let cssDemandProofMs = 0;
  const pluginTimingMap = /* @__PURE__ */ new Map();
  const preprocessorLang = detectPreprocessorLang(filePath);
  let sourceCss = code;
  let preprocessorIdentity = null;
  const preprocessorDeps = [];
  let preprocessorUnobserved = false;
  if (preprocessorLang) {
    const started2 = cssProfileNow();
    const pre = await runPreprocessor(code, filePath, rootDir2, preprocessorLang, preprocessorOptions);
    preprocessorMs += cssProfileNow() - started2;
    sourceCss = pre.css;
    preprocessorDeps.push(...pre.deps, ...pre.absentDeps);
    preprocessorUnobserved = pre.unobserved;
    preprocessorIdentity = { lang: preprocessorLang, version: pre.version, options: preprocessorOptions };
  }
  const configProfile = await getPostcssConfigProfiled(rootDir2);
  const { plugins, options, configFile, environment: loadEnvironment } = configProfile.config;
  postcssConfigLoadMs += configProfile.loadMs;
  postcssConfigWaitMs += configProfile.waitMs;
  postcssConfigCacheHit = configProfile.cacheHit;
  const tailwindStart = cssProfileNow();
  const tailwindGraphContent = createTailwindGraphContentPipeline(
    rootDir2,
    sourceCss,
    plugins,
    tailwindContentAuthority,
    configFile
  );
  tailwindGraphContentMs += cssProfileNow() - tailwindStart;
  const pipeline = [...tailwindGraphContent.plugins];
  const tailwind4ConfigDir = configFile ? import_path13.default.dirname(configFile) : rootDir2;
  const tailwind4Facts = tailwind4Direct && tailwind4Compiler(tailwind4ConfigDir) ? installTailwind4Direct(pipeline, tailwind4ConfigDir, tailwind4Direct.established) : null;
  const tailwind4Input = observeTailwind4Input(pipeline, tailwind4ConfigDir);
  applyTailwind4SourcePolicy(pipeline, rootDir2);
  let tokens;
  const composedDependencies = /* @__PURE__ */ new Set();
  if (modules) {
    const scopedName = createScopedNameGenerator({ rootDir: rootDir2, filePath, modulesOptions });
    const CssModuleFileLoader = loadPostcssModulesFileLoader();
    pipeline.push(
      loadPostcssModules()({
        Loader: (0, import_css_modules_loader.observedCssModuleLoader)(CssModuleFileLoader, {
          path: import_path13.default,
          filePath,
          rootDir: rootDir2,
          inputs: composedDependencies,
          resolve: resolveCssSpecifier
        }),
        generateScopedName: scopedName,
        localsConvention: modulesOptions?.localsConvention,
        getJSON(_filename, json) {
          tokens = sortObjectKeys(json);
        }
      })
    );
  }
  const timedPipeline = wrapPostcssPluginsForTiming(pipeline, pluginTimingMap);
  const runner = loadPostcss()(timedPipeline);
  const processStart = cssProfileNow();
  const { value: result, read: processEnvironment } = await (0, import_environment_observation6.observeEnvironmentAsync)(
    async () => await runner.process(sourceCss, {
      ...options,
      from: filePath,
      map: false
    }),
    { compiler: (0, import_environment_observation6.compilerPackages)(rootDir2) }
  );
  postcssProcessMs += cssProfileNow() - processStart;
  await assertCssCompiled({ css: result.css, filePath, rootDir: rootDir2 });
  (0, import_css_modules_loader.assertComposedClassesDefined)(tokens, { path: import_path13.default, filePath, rootDir: rootDir2, inputs: composedDependencies });
  const depStart = cssProfileNow();
  const deps = [];
  const urlDeps = [];
  const seenDeps = /* @__PURE__ */ new Set();
  const seenUrlDeps = /* @__PURE__ */ new Set();
  const addDep = (depPath) => {
    const normalized = depPath.replace(/\\+/g, "/");
    if (seenDeps.has(normalized)) return;
    seenDeps.add(normalized);
    deps.push({ filePath: depPath, kind: "dependency" });
  };
  const addUrlDep = (depPath) => {
    const normalized = depPath.replace(/\\+/g, "/");
    if (seenUrlDeps.has(normalized)) return;
    seenUrlDeps.add(normalized);
    urlDeps.push({ filePath: depPath, kind: "dependency" });
  };
  if (configFile) addDep(configFile);
  for (const file of composedDependencies) addDep(file);
  for (const dep of preprocessorDeps) addDep(dep);
  const tailwindGraphFiles = tailwindGraphContent.profile.enabled && tailwindContentAuthority.mode === "graph" ? new Set(tailwindContentAuthority.files.map((item) => import_path13.default.resolve(item).replace(/\\+/g, "/"))) : null;
  const dirDeps = [];
  if (preprocessorUnobserved) dirDeps.push({ dir: import_path13.default.dirname(filePath), glob: import_preprocessor_resolution2.UNOBSERVED_DIR_GLOB });
  const depProvenance = /* @__PURE__ */ new Map();
  const readElsewhere = new Set(seenDeps);
  for (const dep of collectPostcssMessageDeps(result.messages || [], rootDir2, filePath, tailwindGraphFiles, dirDeps, depProvenance)) {
    addDep(dep);
  }
  dependencyCollectionMs += cssProfileNow() - depStart;
  const importStart = cssProfileNow();
  const importRe = /@import\s+(?:url\(\s*)?(?:'([^']+)'|"([^"]+)"|([^'"\s)]+))\s*\)?[^;]*;/gi;
  let match;
  while (match = importRe.exec(sourceCss)) {
    const spec = (match[1] || match[2] || match[3] || "").trim();
    if (!spec) continue;
    const resolved = resolveCssSpecifier(spec, filePath, rootDir2);
    if (resolved) addDep(resolved);
  }
  importDependencyDiscoveryMs += cssProfileNow() - importStart;
  const urlStart = cssProfileNow();
  for (const dep of discoverUrlDeps(result.css, filePath, rootDir2)) {
    addUrlDep(dep);
  }
  urlDependencyDiscoveryMs += cssProfileNow() - urlStart;
  const pipelineHashStart = cssProfileNow();
  const pipelineHash = await computePipelineHash(rootDir2, modules, modulesOptions, preprocessorIdentity);
  pipelineHashMs += cssProfileNow() - pipelineHashStart;
  const depsForDemand = Array.from(/* @__PURE__ */ new Set([...deps.map((dep) => dep.filePath), ...urlDeps.map((dep) => dep.filePath)]));
  const demandStart = cssProfileNow();
  const demandOptions = {
    rootDir: rootDir2,
    cssFile: filePath,
    cssHash: getCacheKey(code),
    pipelineHash,
    deps: depsForDemand
  };
  let cssDemand = null;
  if (cssDemandPass === "deferred") {
    scheduleDeferredCssDemandAnalysis(demandOptions);
  } else {
    cssDemand = buildCssDemandAnalysis(demandOptions);
  }
  cssDemandProofMs += cssProfileNow() - demandStart;
  const postcssPluginTimings = Object.fromEntries(
    Array.from(pluginTimingMap.entries()).sort(([a], [b]) => a.localeCompare(b)).map(([label, ms]) => [label, Number(ms.toFixed(2))])
  );
  const pluginClassifications = classifyPostcssPluginTimings(postcssPluginTimings);
  tailwindGraphContent.profile.stamp = tailwindGraphContent.profile.enabled && tailwindGraphContent.profile.files > 0 ? computeCssDemandGraphContentStamp(rootDir2)?.stamp ?? null : null;
  const compiled = {
    css: result.css,
    tokens,
    deps,
    urlDeps,
    pipelineHash,
    postcssConfigFile: configFile ?? null,
    configEnvironment: (0, import_environment_observation6.mergeEnvironmentReads)(loadEnvironment, processEnvironment),
    cssDemand,
    tailwindGraphContent: tailwindGraphContent.profile,
    dirDeps,
    tailwind4ScanDeps: tailwind4ScanDepsOf(depProvenance, readElsewhere),
    tailwind4Input: tailwind4Input.css,
    tailwind4Facts: tailwind4Facts?.facts ?? null,
    profile: {
      totalMs: cssProfileNow() - totalStart,
      preprocessorMs,
      postcssConfigLoadMs,
      postcssConfigWaitMs,
      postcssConfigCacheHit,
      tailwindGraphContentMs,
      postcssProcessMs,
      postcssPluginMs: Object.values(postcssPluginTimings).reduce((sum, ms) => sum + ms, 0),
      ...pluginClassifications,
      dependencyCollectionMs,
      importDependencyDiscoveryMs,
      urlDependencyDiscoveryMs,
      pipelineHashMs,
      cssDemandProofMs,
      postcssPluginTimings
    }
  };
  return compiled;
}
function renderCssModule({
  css,
  filePath,
  tokens,
  hmr = true,
  inject = true
}) {
  const cssJson = JSON.stringify(css);
  const styleId = `ionify-css-${getCacheKey(filePath).slice(0, 8)}`;
  const tokensJson = tokens ? JSON.stringify(tokens) : "null";
  return `
// ionify:css
const cssText = ${cssJson};
const styleId = ${JSON.stringify(styleId)};
${inject ? `const order = Number(/[?&]ionify-hmr=(\\d+)/.exec(import.meta.url)?.[1] ?? 0);
const applied = (globalThis.__IONIFY_CSS_APPLIED__ ??= new Map());
if (/[?&]${CSS_UPDATE_PARAM}=/.test(import.meta.url) && !applied.has(styleId)) {
  (globalThis.__IONIFY_CSS_NOT_TAKEN__ ??= new Set()).add(import.meta.url);
} else if (order >= (applied.get(styleId) ?? 0)) {
  const first = !applied.has(styleId);
  applied.set(styleId, order);
  let style = document.querySelector(\`style[data-ionify-id="\${styleId}"]\`);
  if (!style) {
    style = document.createElement("style");
    style.setAttribute("data-ionify-id", styleId);
    document.head.appendChild(style);
  }
  style.textContent = cssText;
  if (first) globalThis.__IONIFY_CSS_FIRST__?.(import.meta.url, order);
}` : ""}
${tokens ? `const tokens = ${tokensJson};` : ""}
export const css = cssText;
${tokens ? `export const classes = tokens;
export default tokens;` : `export default cssText;`}
${hmr ? `if (import.meta.hot) {
  import.meta.hot.accept();
  import.meta.hot.dispose(() => {
    const existing = document.querySelector(\`style[data-ionify-id="\${styleId}"]\`);
    if (existing) existing.remove();
  });
}` : ""}
`.trim();
}
function renderCssTokensModule(tokens) {
  const sorted = sortObjectKeys(tokens);
  const tokensJson = JSON.stringify(sorted);
  return `
// ionify:css
const tokens = ${tokensJson};
export const classes = tokens;
export default tokens;
`.trim();
}
function renderCssRawStringModule(cssText) {
  return `
// ionify:css
const css = ${JSON.stringify(cssText)};
export { css };
export default css;
`.trim();
}
function renderCssUrlModule(url) {
  return `
// ionify:css
const url = ${JSON.stringify(url)};
export { url };
export default url;
`.trim();
}
var import_fs13, import_path13, import_crypto4, import_perf_hooks, import_module8, import_url5, import_css_modules_loader, import_tailwind4_direct, import_preprocessor_resolution2, import_environment_observation6, lessResolutionDeps, lessResolutionObserver, sassResolutionDeps, sassResolutionObserver, installTailwind4Direct, cachedPostcssConfigByRoot, pendingPostcssConfigByRoot, CONTENT_INDEPENDENT_AT_RULES, pendingDeferredCssDemand, deferredCssDemandScheduled, deferredCssDemandBusy, DEFERRED_CSS_DEMAND_SLICE, DEFERRED_CSS_DEMAND_BUSY_RETRY_MS, CSS_INJECTOR_VERSION, CSS_UPDATE_PARAM;
var init_css = __esm({
  "src/core/loaders/css.ts"() {
    "use strict";
    init_cjs_shims();
    import_fs13 = __toESM(require("fs"), 1);
    import_path13 = __toESM(require("path"), 1);
    import_crypto4 = __toESM(require("crypto"), 1);
    import_perf_hooks = require("perf_hooks");
    import_module8 = require("module");
    import_url5 = require("url");
    init_css_cas_proof();
    import_css_modules_loader = __toESM(require_css_modules_loader(), 1);
    import_tailwind4_direct = __toESM(require_tailwind4_direct(), 1);
    import_preprocessor_resolution2 = __toESM(require_preprocessor_resolution(), 1);
    import_environment_observation6 = __toESM(require_environment_observation(), 1);
    init_tailwind3_capability();
    init_tailwind4_sources();
    init_first_use();
    init_css_compiler_requirement();
    init_cache();
    init_realpath_scope();
    init_css_demand();
    init_css_demand();
    init_css_demand_tailwind();
    ({ lessResolutionDeps, lessResolutionObserver, sassResolutionDeps, sassResolutionObserver } = (0, import_preprocessor_resolution2.createPreprocessorResolution)(import_path13.default, import_url5.fileURLToPath));
    ({ installTailwind4Direct } = (0, import_tailwind4_direct.createTailwind4Direct)({ fs: import_fs13.default, path: import_path13.default, createRequire: import_module8.createRequire, pathToFileURL: import_url5.pathToFileURL, cssDirDependencyGlobRegExp: import_css_dir_glob.cssDirDependencyGlobRegExp }));
    cachedPostcssConfigByRoot = /* @__PURE__ */ new Map();
    pendingPostcssConfigByRoot = /* @__PURE__ */ new Map();
    CONTENT_INDEPENDENT_AT_RULES = /* @__PURE__ */ new Set([
      "apply",
      "layer",
      "config",
      "screen",
      "media",
      "supports",
      "container",
      "keyframes",
      "font-face",
      "charset",
      "namespace",
      "page",
      "property",
      "counter-style",
      "font-feature-values",
      "starting-style",
      "scope",
      "value"
    ]);
    pendingDeferredCssDemand = /* @__PURE__ */ new Map();
    deferredCssDemandScheduled = false;
    deferredCssDemandBusy = null;
    DEFERRED_CSS_DEMAND_SLICE = 32;
    DEFERRED_CSS_DEMAND_BUSY_RETRY_MS = 50;
    CSS_INJECTOR_VERSION = "inject:4";
    CSS_UPDATE_PARAM = "ionify-update";
  }
});

// src/core/loaders/css-dev-compiler.ts
var css_dev_compiler_exports = {};
__export(css_dev_compiler_exports, {
  compilesWithoutTailwindState: () => compilesWithoutTailwindState,
  sendableError: () => sendableError,
  startDevCssCompiler: () => startDevCssCompiler
});
function sendableError(error) {
  if (!(error instanceof Error)) return { name: "Error", message: String(error), fields: {} };
  const fields = Object.fromEntries(
    Object.entries(error).filter(
      ([, value]) => (Array.isArray(value) ? value : [value]).every((item) => item === null || ["string", "number", "boolean"].includes(typeof item))
    )
  );
  return { name: error.name, message: error.message, stack: error.stack, fields };
}
function receivedError(sent) {
  const error = Object.assign(new Error(sent.message), sent.fields);
  Object.defineProperty(error, "name", { value: sent.name, configurable: true, writable: true });
  if (sent.stack) error.stack = sent.stack;
  return error;
}
function compilesWithoutTailwindState(options) {
  return detectPreprocessorLang(options.filePath) === null && !cssMayUseTailwindSyntax(options.code);
}
function startDevCssCompiler(rootDir2) {
  const entry = cssDemandWorkerEntry();
  if (!entry) return null;
  const requests2 = new Int32Array(new SharedArrayBuffer(2 * Int32Array.BYTES_PER_ELEMENT));
  const since = Date.now();
  const NO_REQUEST_YET = -(2 ** 30);
  requests2[1] = NO_REQUEST_YET;
  const startLane = (ended) => {
    let worker;
    try {
      worker = new import_worker_threads3.Worker(entry, { workerData: { rootDir: rootDir2, compiler: true, requests: requests2, requestsSince: since }, env: (0, import_environment_observation7.rawEnvironment)() });
    } catch {
      return null;
    }
    worker.unref();
    let chainLoaded = () => {
    };
    const lane = {
      worker,
      ended: false,
      pending: /* @__PURE__ */ new Map(),
      chain: new Promise((resolve) => chainLoaded = resolve)
    };
    const end = () => {
      if (lane.ended) return;
      lane.ended = true;
      chainLoaded(null);
      ended(lane);
    };
    worker.once("error", end);
    worker.once("exit", end);
    worker.on("message", (message) => {
      if (lane.ended) return;
      if (message?.type === "chain-loaded") {
        chainLoaded(message.chain);
        return;
      }
      const waiting = lane.pending.get(message?.id);
      if (!waiting) return;
      lane.pending.delete(message.id);
      if (message.error) waiting.reject(receivedError(message.error));
      else waiting.resolve(message.result);
    });
    return lane;
  };
  const send = (lane, id, waiting) => {
    lane.pending.set(id, waiting);
    try {
      lane.worker.postMessage({ type: "compile", id, options: waiting.options, depsHash: (0, import_environment_observation7.rawEnvironment)().IONIFY_DEPS_HASH });
    } catch {
      lane.pending.delete(id);
      waiting.resolve(null);
    }
  };
  const session = startLane((lane) => {
    for (const { resolve } of lane.pending.values()) resolve(null);
    lane.pending.clear();
  });
  if (!session) return null;
  const toSession = (lane) => {
    const waiting = [...lane.pending];
    lane.pending.clear();
    for (const [id, compile] of waiting) {
      if (session.ended) compile.resolve(null);
      else send(session, id, compile);
    }
  };
  let plain = startLane(toSession);
  const chain = Promise.all([session.chain, plain?.chain ?? null]).then(([first, second]) => {
    const agree = !second || second.configFile === first?.configFile;
    if (plain && (!first || !second || !agree)) {
      const lane = plain;
      plain = null;
      lane.ended = true;
      toSession(lane);
      void lane.worker.terminate();
    }
    if (!first) return null;
    return { loads: second ? [first.load, second.load] : [first.load], configFile: first.configFile, agree };
  });
  let nextId = 0;
  return {
    chain,
    compile(options) {
      if (session.ended || containsCallable(options)) return Promise.resolve(null);
      return new Promise((resolve, reject) => {
        const lane = plain && !plain.ended && compilesWithoutTailwindState(options) ? plain : session;
        send(lane, nextId++, { options, resolve, reject });
      });
    },
    reportRequests(active, lastEndedAt) {
      Atomics.store(requests2, 0, active);
      Atomics.store(requests2, 1, lastEndedAt > 0 ? Math.min(lastEndedAt - since, 2 ** 31 - 1) : NO_REQUEST_YET);
    },
    stop: () => Promise.all([session.worker.terminate(), plain?.worker.terminate()])
  };
}
var import_worker_threads3, import_environment_observation7;
var init_css_dev_compiler = __esm({
  "src/core/loaders/css-dev-compiler.ts"() {
    "use strict";
    init_cjs_shims();
    import_worker_threads3 = require("worker_threads");
    init_css();
    init_css_demand();
    init_callable();
    import_environment_observation7 = __toESM(require_environment_observation(), 1);
  }
});

// src/core/loaders/css-demand-worker.ts
init_cjs_shims();
var import_worker_threads4 = require("worker_threads");
init_css_demand();
init_css_cas_proof();
init_css_demand_tailwind();
var import_environment_observation8 = __toESM(require_environment_observation(), 1);
var port = import_worker_threads4.parentPort;
if (!port) throw new Error("css-demand-worker must run in a worker thread");
var started = Date.now();
var { rootDir, stateDir, prefetch, configEffect, compiler, requests, requestsSince } = import_worker_threads4.workerData;
var pinned = null;
if (prefetch) {
  const testHook = process.env.IONIFY_TEST_CSS_DEMAND_PREFETCH;
  runCssDemandColdPrefetch(rootDir).then(
    (result) => {
      cssConfigEffect(rootDir, stateDir);
      if (testHook === "fail-after-write") throw new Error("test hook: prefetch failed after writing its state");
      if (testHook === "hold-after-write") return;
      port.postMessage({ type: "prefetched", files: result.files, facts: result.facts, ms: Date.now() - started });
    }
  ).catch((err) => port.postMessage({ type: "error", error: err instanceof Error ? err.message : String(err) }));
  if (testHook === "hold-after-write") setInterval(() => {
  }, 1 << 30);
} else if (configEffect) {
  port.postMessage({ type: "chain-measured", chain: measurePostcssChain(rootDir, stateDir) });
  cssConfigEffect(rootDir, stateDir);
  port.postMessage({ type: "measured", ms: Date.now() - started });
} else if (compiler) {
  void runCompiler(port);
} else {
  try {
    pinned = pinTailwindDemandOracle(rootDir, stateDir);
    pinned?.oracle.candidates("", "css-demand-worker-setup.js");
    port.postMessage({ type: "ready", recipe: pinned?.recipe ?? null, setupMs: Date.now() - started });
  } catch (err) {
    port.postMessage({ type: "error", error: err instanceof Error ? err.message : String(err) });
  }
}
if (!compiler) port.on("message", (message) => {
  try {
    if (!pinned) throw new Error("no Tailwind demand oracle in this worker");
    const { oracle, recipe } = pinned;
    if (message.type === "extract") {
      port.postMessage({
        type: "extracted",
        id: message.id,
        results: (message.files ?? []).map((file) => cssDemandWorkerExtractFile(rootDir, oracle, recipe, file))
      });
    } else if (message.type === "classify") {
      port.postMessage({
        type: "classified",
        id: message.id,
        results: (message.candidates ?? []).map((candidate) => oracle.producesRule(candidate))
      });
    } else {
      throw new Error(`unknown message ${message.type}`);
    }
  } catch (err) {
    port.postMessage({ type: "error", id: message.id, error: err instanceof Error ? err.message : String(err) });
  }
});
async function runCompiler(port2) {
  const load = postcssChainLoadStart(rootDir);
  const { compileCss: compileCss2, loadPostcssChain: loadPostcssChain2, setDeferredCssDemandBusyGate: setCssDemandBusyCheck } = await Promise.resolve().then(() => (init_css(), css_exports));
  const { sendableError: sendableError2 } = await Promise.resolve().then(() => (init_css_dev_compiler(), css_dev_compiler_exports));
  let compiling = 0;
  setCssDemandBusyCheck(
    () => compiling > 0 || requests !== void 0 && requestsSince !== void 0 && (Atomics.load(requests, 0) > 0 || Date.now() - requestsSince - Atomics.load(requests, 1) < 200)
  );
  port2.on("message", async ({ id, options, depsHash }) => {
    if (depsHash !== void 0) (0, import_environment_observation8.rawEnvironment)().IONIFY_DEPS_HASH = depsHash;
    compiling += 1;
    try {
      port2.postMessage({ type: "compiled", id, result: await compileCss2(options) });
    } catch (err) {
      port2.postMessage({ type: "compiled", id, error: sendableError2(err) });
    } finally {
      compiling -= 1;
    }
  });
  const chain = await loadPostcssChain2(rootDir).then((configFile) => ({ load, configFile }), () => null);
  port2.postMessage({ type: "chain-loaded", chain });
}
