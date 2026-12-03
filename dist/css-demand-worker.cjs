#!/usr/bin/env node
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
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
var getImportMetaUrl = () => typeof document === "undefined" ? new URL(`file:${__filename}`).href : document.currentScript && document.currentScript.src || new URL("main.js", document.baseURI).href;
var importMetaUrl = /* @__PURE__ */ getImportMetaUrl();

// src/core/loaders/css-demand-worker.ts
var import_worker_threads3 = require("worker_threads");

// src/core/loaders/css-demand.ts
var import_fs7 = __toESM(require("fs"), 1);
var import_path7 = __toESM(require("path"), 1);
var import_worker_threads2 = require("worker_threads");

// src/core/cache.ts
var import_crypto = __toESM(require("crypto"), 1);

// src/core/version.ts
var import_node_crypto = require("crypto");

// src/native/native-loader.ts
var import_fs = __toESM(require("fs"), 1);
var import_path = __toESM(require("path"), 1);
var import_module = require("module");
var import_url = require("url");
var NATIVE_PACKAGE_BY_TARGET = Object.freeze({
  "darwin-arm64": "@ionify/ionify-darwin-arm64",
  "darwin-x64": "@ionify/ionify-darwin-x64",
  "win32-arm64-msvc": "@ionify/ionify-win32-arm64-msvc",
  "win32-x64-msvc": "@ionify/ionify-win32-x64-msvc",
  "linux-arm64-gnu": "@ionify/ionify-linux-arm64-gnu",
  "linux-x64-gnu": "@ionify/ionify-linux-x64-gnu",
  "linux-arm64-musl": "@ionify/ionify-linux-arm64-musl",
  "linux-x64-musl": "@ionify/ionify-linux-x64-musl"
});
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
    const packagePath = import_path.default.join(dir, "package.json");
    try {
      if (import_fs.default.statSync(packagePath).isFile()) return dir;
    } catch {
    }
    const parent = import_path.default.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return null;
}
function privateCheckoutBinding(moduleUrl) {
  const packageRoot = findPackageRoot(import_path.default.dirname((0, import_url.fileURLToPath)(moduleUrl)));
  if (!packageRoot) return null;
  try {
    const packageJson = JSON.parse(
      import_fs.default.readFileSync(import_path.default.join(packageRoot, "package.json"), "utf8")
    );
    if (packageJson.name !== "ionify" || packageJson.private !== true) return null;
  } catch {
    return null;
  }
  const candidate = import_path.default.join(packageRoot, "native", "ionify_core.node");
  try {
    return import_fs.default.statSync(candidate).isFile() ? candidate : null;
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

// src/native/index.ts
var nativeBinding = loadNativeBinding();
var native = nativeBinding;

// src/core/cache.ts
function getCacheKey(content) {
  if (native?.cacheHash) {
    try {
      const data = typeof content === "string" ? Buffer.from(content) : content;
      return native.cacheHash(data);
    } catch {
    }
  }
  return import_crypto.default.createHash("sha256").update(content).digest("hex");
}

// src/core/file-proof.ts
var import_fs2 = __toESM(require("fs"), 1);
var import_path2 = __toESM(require("path"), 1);
var MISSING_FILE_HASH = "missing";
function statFile(filePath) {
  try {
    return import_fs2.default.statSync(filePath, { throwIfNoEntry: false });
  } catch {
    return void 0;
  }
}
function proveFile(filePath) {
  const abs = import_path2.default.resolve(filePath);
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
        hash: getCacheKey(import_fs2.default.readFileSync(abs))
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
    return getCacheKey(import_fs2.default.readFileSync(proof.filePath)) === proof.hash;
  } catch {
    return false;
  }
}

// src/core/config-effect.ts
var import_fs3 = __toESM(require("fs"), 1);
var import_path3 = __toESM(require("path"), 1);
var import_worker_threads = require("worker_threads");

// src/core/utils/first-use.ts
var import_module2 = require("module");
var requireFromEngine = (0, import_module2.createRequire)(importMetaUrl);
function firstUse(specifier, pick = (loaded) => loaded) {
  let held;
  return () => (held ??= { value: pick(requireFromEngine(specifier)) }).value;
}
var loadSwc = firstUse("@swc/core");
var loadPostcss = firstUse("postcss");
var loadPostcssLoadConfig = firstUse("postcss-load-config");
var loadPostcssModules = firstUse("postcss-modules");
var loadPostcssModulesFileLoader = firstUse(
  "postcss-modules/build/css-loader-core/loader",
  (loaded) => loaded.default
);
var loadSelfsigned = firstUse("selfsigned");

// src/core/utils/callable.ts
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
var CONFIG_EFFECTS_STATE_ENTRY = "config-effects";
function configEffectIdentity(value) {
  return getCacheKey(JSON.stringify(callableSourceIdentity(value) ?? null));
}
function resolveConfigEffect(options) {
  const recordPath = import_path3.default.join(
    options.stateDir,
    CONFIG_EFFECTS_STATE_ENTRY,
    `${getCacheKey(options.key).slice(0, 24)}.json`
  );
  let record = null;
  try {
    record = JSON.parse(import_fs3.default.readFileSync(recordPath, "utf8"));
  } catch {
    record = null;
  }
  if (record?.version === 1 && record.key === options.key && Array.isArray(record.inputs) && // A consumer that projects needs a record that carries the projection: one without it is re-proven,
  // re-measured and rewritten below (the only way the field is ever added).
  (!options.project || record.projection !== void 0) && record.inputs.every(fileProofCurrent)) {
    return {
      identity: record.identity,
      inputs: record.inputs.map((input) => input.filePath),
      ...options.project ? { projection: record.projection } : {}
    };
  }
  const inputs = options.discover().map((file) => import_path3.default.resolve(file));
  const proven = inputs.map(proveFile).filter((proof) => proof !== null);
  const identity = configEffectIdentity(options.measure());
  let projection;
  if (options.project) {
    try {
      projection = options.project() ?? null;
    } catch {
      projection = null;
    }
  }
  const next = {
    version: 1,
    key: options.key,
    inputs: proven,
    identity,
    ...options.project ? { projection } : {}
  };
  try {
    import_fs3.default.mkdirSync(import_path3.default.dirname(recordPath), { recursive: true });
    const tmp = `${recordPath}.${process.pid}.${import_worker_threads.threadId}.${Date.now()}.tmp`;
    import_fs3.default.writeFileSync(tmp, JSON.stringify(next));
    import_fs3.default.renameSync(tmp, recordPath);
  } catch {
  }
  return { identity, inputs, ...options.project ? { projection } : {} };
}

// src/core/loaders/css-demand-tailwind.ts
var import_crypto3 = __toESM(require("crypto"), 1);
var import_fs6 = __toESM(require("fs"), 1);
var import_path6 = __toESM(require("path"), 1);
var import_module4 = require("module");

// src/core/css-cas-proof.ts
var import_fs4 = __toESM(require("fs"), 1);
var import_os = __toESM(require("os"), 1);
var import_path4 = __toESM(require("path"), 1);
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
function postcssConfigDiscovery(rootDir2) {
  const stopDir = import_os.default.homedir();
  const files = [];
  let dir = import_path4.default.resolve(rootDir2);
  while (true) {
    for (const place of POSTCSS_CONFIG_SEARCH_PLACES) {
      const file = import_path4.default.join(dir, place);
      files.push(file);
      let content;
      try {
        if (!import_fs4.default.statSync(file, { throwIfNoEntry: false })?.isFile()) continue;
        content = import_fs4.default.readFileSync(file, "utf8");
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
    const parent = import_path4.default.dirname(dir) || import_path4.default.sep;
    if (dir === stopDir || dir === parent) return { files, selected: null };
    dir = parent;
  }
}

// src/core/loaders/tailwind3-capability.ts
var import_crypto2 = __toESM(require("crypto"), 1);
var import_fs5 = __toESM(require("fs"), 1);
var import_module3 = require("module");
var import_path5 = __toESM(require("path"), 1);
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
  "b072943c3f0df9968ce0cb689bcb4209c27cd325191a11a0725a8523413c86ee": ["3.4.19"]
};
var FAST_GLOB_ADMITTED_FINGERPRINTS = {
  "05bf523a1f2a57d8a9500889740049fcdb37694cbde3a2ff11f76854e8b8c8cd": ["3.3.3"]
};
var sha256 = (data) => import_crypto2.default.createHash("sha256").update(data).digest("hex");
var RELATIVE_REQUIRE = /require\(\s*["'](\.{1,2}\/[^"']+)["']\s*\)/g;
function resolveRelative(fromFile, specifier) {
  const base = import_path5.default.resolve(import_path5.default.dirname(fromFile), specifier);
  for (const candidate of [base, `${base}.js`, `${base}.json`, import_path5.default.join(base, "index.js")]) {
    try {
      if (import_fs5.default.statSync(candidate).isFile()) return candidate;
    } catch {
    }
  }
  return null;
}
function tailwind3CapabilityModules(packageDir, roots = TAILWIND3_CAPABILITY_ROOTS) {
  const pkg = import_path5.default.resolve(packageDir);
  const out = {};
  const queue = [];
  for (const root of roots) {
    const file = import_path5.default.join(pkg, root);
    try {
      if (!import_fs5.default.statSync(file).isFile()) return null;
    } catch {
      return null;
    }
    queue.push(file);
  }
  while (queue.length > 0) {
    const file = queue.pop();
    const rel = import_path5.default.relative(pkg, file).split(import_path5.default.sep).join("/");
    if (rel in out) continue;
    if (rel.startsWith("../")) return null;
    const bytes = import_fs5.default.readFileSync(file);
    out[rel] = sha256(bytes);
    if (!file.endsWith(".js")) continue;
    for (const match of bytes.toString("utf8").matchAll(RELATIVE_REQUIRE)) {
      const target = resolveRelative(file, match[1]);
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
function fastGlobCapabilityModules(packageDir) {
  const pkg = import_path5.default.resolve(packageDir);
  const outDir = import_path5.default.join(pkg, "out");
  const files = {};
  const walk = (dir) => {
    let entries;
    try {
      entries = import_fs5.default.readdirSync(dir, { withFileTypes: true });
    } catch {
      return false;
    }
    for (const entry of entries) {
      const abs = import_path5.default.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!walk(abs)) return false;
      } else if (entry.isFile() && entry.name.endsWith(".js")) {
        files[import_path5.default.relative(pkg, abs).split(import_path5.default.sep).join("/")] = sha256(import_fs5.default.readFileSync(abs));
      }
    }
    return true;
  };
  if (!walk(outDir) || Object.keys(files).length === 0) return null;
  return files;
}
var admissionByPackage = /* @__PURE__ */ new Map();
function packageKey(dir) {
  let head = import_path5.default.resolve(dir);
  const tail = [];
  while (true) {
    try {
      return import_path5.default.join(import_fs5.default.realpathSync(head), ...tail);
    } catch {
      const parent = import_path5.default.dirname(head);
      if (parent === head) return import_path5.default.resolve(dir);
      tail.unshift(import_path5.default.basename(head));
      head = parent;
    }
  }
}
function tailwind3CapabilityAdmission(tailwindPackageDir) {
  const key = packageKey(tailwindPackageDir);
  const cached = admissionByPackage.get(key);
  if (cached) return cached;
  const result = computeAdmission(key);
  admissionByPackage.set(key, result);
  return result;
}
function computeAdmission(pkg) {
  const modules = tailwind3CapabilityModules(pkg);
  if (!modules) return { admitted: false, fingerprint: null, fastGlob: null, reason: "tailwind3-capability-layout" };
  const fingerprint = capabilityDigest(modules);
  let fastGlobDir = null;
  try {
    fastGlobDir = import_path5.default.dirname((0, import_module3.createRequire)(import_path5.default.join(pkg, "package.json")).resolve("fast-glob/package.json"));
  } catch {
    fastGlobDir = null;
  }
  const fastGlobModules = fastGlobDir ? fastGlobCapabilityModules(fastGlobDir) : null;
  const fastGlob = fastGlobModules ? capabilityDigest(fastGlobModules) : null;
  if (!(fingerprint in TAILWIND3_ADMITTED_FINGERPRINTS)) {
    return { admitted: false, fingerprint, fastGlob, reason: `tailwind3-capability-unadmitted:${fingerprint.slice(0, 12)}` };
  }
  if (!fastGlob || !(fastGlob in FAST_GLOB_ADMITTED_FINGERPRINTS)) {
    return { admitted: false, fingerprint, fastGlob, reason: `fast-glob-capability-unadmitted:${fastGlob ? fastGlob.slice(0, 12) : "missing"}` };
  }
  return { admitted: true, fingerprint, fastGlob, reason: null };
}

// src/core/loaders/css-demand-tailwind.ts
var passControlByOracle = /* @__PURE__ */ new WeakMap();
var TAILWIND_DEMAND_PASS_ATTEMPTS = 3;
var TailwindDemandPassUnstableError = class extends Error {
  constructor(rootDir2) {
    super(
      `CSS demand: the Tailwind config effect for ${rootDir2} changed during ${TAILWIND_DEMAND_PASS_ATTEMPTS} consecutive demand passes; refusing to bind demand facts to a moving config`
    );
    this.name = "TailwindDemandPassUnstableError";
  }
};
var passStats = { passes: 0, redone: 0, proofs: 0 };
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
var passObservedByOracle = /* @__PURE__ */ new WeakMap();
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
var LOCKFILE_CANDIDATES = ["pnpm-lock.yaml", "package-lock.json", "yarn.lock", "bun.lock", "bun.lockb"];
var oraclesByRoot = /* @__PURE__ */ new Map();
function readRawPostcssPlugins(configFile) {
  if (!configFile) return { state: "none" };
  const base = import_path6.default.basename(configFile);
  const ext = import_path6.default.extname(base);
  let config;
  try {
    if (base === "package.json") {
      config = JSON.parse(import_fs6.default.readFileSync(configFile, "utf8")).postcss;
    } else if (ext === ".json" || base === ".postcssrc") {
      config = JSON.parse(import_fs6.default.readFileSync(configFile, "utf8"));
    } else if (ext === ".mjs" || ext === ".js" && nearestPackageType(configFile) === "module") {
      return { state: "unavailable", reason: "esm-config" };
    } else if (ext === ".js" || ext === ".cjs") {
      const req = (0, import_module4.createRequire)(configFile);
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
  let dir = import_path6.default.dirname(file);
  while (true) {
    try {
      return String(JSON.parse(import_fs6.default.readFileSync(import_path6.default.join(dir, "package.json"), "utf8")).type ?? "commonjs");
    } catch {
    }
    const parent = import_path6.default.dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
}
function tailwindResolveConfigPath(rootDir2) {
  try {
    const req = (0, import_module4.createRequire)(import_path6.default.join(rootDir2, "package.json"));
    const lib = import_path6.default.dirname(req.resolve("tailwindcss"));
    const mod = req(firstResolvablePath(req, [import_path6.default.join(lib, "util", "resolveConfigPath.js"), import_path6.default.join(lib, "lib", "util", "resolveConfigPath.js")]));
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
function globTailwindContent(rootDir2, patterns) {
  const req = (0, import_module4.createRequire)(import_path6.default.join(rootDir2, "package.json"));
  const fastGlob = (0, import_module4.createRequire)(req.resolve("tailwindcss"))("fast-glob");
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
function relistTailwindContentDirs(rootDir2, patterns, recordedDirs, moved, members, statics, canonical) {
  if (moved.length === 0 || moved.length > 16) return null;
  const req = (0, import_module4.createRequire)(import_path6.default.join(rootDir2, "package.json"));
  const fastGlobEntry = (0, import_module4.createRequire)(req.resolve("tailwindcss")).resolve("fast-glob");
  const micromatch = (0, import_module4.createRequire)(fastGlobEntry)("micromatch");
  const matchOptions = { dot: false, nobrace: false, nocase: false, noext: false, noglobstar: false, posix: true, strictSlashes: false };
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
    if (leaf.includes("**") || leaf === "" || !import_path6.default.isAbsolute(base)) return null;
    if (rest.length === 1) forms.push({ base, recursive: false, matches: micromatch.matcher(leaf, matchOptions) });
    else if (rest.length === 2 && rest[0] === "**") forms.push({ base, recursive: true, matches: micromatch.matcher(leaf, matchOptions) });
    else return null;
  }
  const formsFor = (dir) => forms.filter((form) => {
    if (dir === form.base) return true;
    if (!form.recursive) return false;
    const relative = import_path6.default.relative(form.base, dir);
    return !!relative && !relative.startsWith("..") && !import_path6.default.isAbsolute(relative) && relative.split(import_path6.default.sep).every((part) => !part.startsWith("."));
  });
  const listedBy = (dir, name) => formsFor(dir).some((form) => form.matches(name));
  const staticMembers = /* @__PURE__ */ new Set();
  for (const [file, present] of Object.entries(statics)) if (present) staticMembers.add(canonical(file));
  const movedSet = new Set(moved);
  const next = new Set(staticMembers);
  for (const member of members) {
    const dir = import_path6.default.dirname(member);
    if (recordedDirs.has(dir) && listedBy(dir, import_path6.default.basename(member))) {
      if (!movedSet.has(dir)) next.add(member);
    } else if (!staticMembers.has(member)) {
      return null;
    }
  }
  for (const dir of moved) {
    if (!recordedDirs.has(dir) || canonical(dir) !== dir) return null;
    let entries;
    try {
      entries = import_fs6.default.readdirSync(dir, { withFileTypes: true });
    } catch {
      return null;
    }
    const listedDirs = /* @__PURE__ */ new Set();
    for (const entry of entries) {
      const full = import_path6.default.join(dir, entry.name);
      if (entry.isSymbolicLink()) return null;
      if (entry.isDirectory()) {
        if (!recordedDirs.has(full)) return null;
        listedDirs.add(full);
        continue;
      }
      if (entry.isFile() && listedBy(dir, entry.name)) next.add(full);
    }
    for (const recorded of recordedDirs) {
      if (import_path6.default.dirname(recorded) === dir && recorded !== dir && !listedDirs.has(recorded)) return null;
    }
  }
  return Array.from(next).sort();
}
function tailwindConfigPath(rootDir2) {
  for (const name of TAILWIND_CONFIG_CANDIDATES) {
    const candidate = import_path6.default.join(rootDir2, name);
    try {
      if (import_fs6.default.statSync(candidate).isFile()) return candidate;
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
function tailwindDemandOracle(rootDir2, stateDir2) {
  const key = `${import_path6.default.resolve(rootDir2)}\0${import_path6.default.resolve(stateDir2)}`;
  const cached = oraclesByRoot.get(key);
  if (cached !== void 0) return cached;
  let oracle = null;
  try {
    oracle = createOracle(import_path6.default.resolve(rootDir2), import_path6.default.resolve(stateDir2));
  } catch (err) {
    oracle = null;
    oracleUnavailableByKey.set(key, err instanceof Error ? err.message : String(err));
  }
  oraclesByRoot.set(key, oracle);
  return oracle;
}
var compilerLoadedByOracle = /* @__PURE__ */ new WeakMap();
var contextCreatedByOracle = /* @__PURE__ */ new WeakMap();
function createOracle(rootDir2, stateDir2) {
  const req = (0, import_module4.createRequire)(import_path6.default.join(rootDir2, "package.json"));
  let entry;
  let version;
  try {
    entry = req.resolve("tailwindcss");
    version = String(req("tailwindcss/package.json").version ?? "");
  } catch (err) {
    throw new Error(`tailwindcss is not resolvable from ${rootDir2}: ${err instanceof Error ? err.message : String(err)}`);
  }
  if (!version.startsWith("3.")) throw new Error(`tailwindcss ${version} is not a Tailwind 3 compiler`);
  const capability = tailwind3CapabilityAdmission(import_path6.default.dirname(req.resolve("tailwindcss/package.json")));
  if (!capability.admitted) throw new Error(`tailwindcss ${version}: ${capability.reason}`);
  const lib = import_path6.default.dirname(entry);
  const modulePaths = {
    loadConfig: firstResolvablePath(req, [import_path6.default.join(lib, "lib", "load-config.js"), import_path6.default.join(lib, "load-config.js")]),
    getModuleDependencies: firstResolvablePath(req, [import_path6.default.join(lib, "lib", "getModuleDependencies.js")]),
    resolveConfig: firstResolvablePath(req, ["tailwindcss/resolveConfig"]),
    setupContextUtils: firstResolvablePath(req, [import_path6.default.join(lib, "lib", "setupContextUtils.js")]),
    generateRules: firstResolvablePath(req, [import_path6.default.join(lib, "lib", "generateRules.js")]),
    defaultExtractor: firstResolvablePath(req, [import_path6.default.join(lib, "lib", "defaultExtractor.js")])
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
      source = import_fs6.default.readFileSync(file, "utf8");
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
    const configRequire = (0, import_module4.createRequire)(configPath);
    for (const file of [configPath, ...files]) {
      for (const specifier of bareSpecifiers(file)) {
        let entry2;
        try {
          entry2 = configRequire.resolve(specifier);
        } catch {
          continue;
        }
        if (!import_path6.default.isAbsolute(entry2)) continue;
        if (files.has(entry2)) continue;
        files.add(entry2);
        for (const nested of relativeDependencies(entry2)) files.add(nested);
        if (files.size > 2e3) break;
      }
    }
    files.delete(configPath);
    return Array.from(files);
  };
  const lockfilePath = () => {
    let dir = rootDir2;
    for (let depth = 0; depth < 6; depth++) {
      for (const name of LOCKFILE_CANDIDATES) {
        const candidate = import_path6.default.join(dir, name);
        try {
          if (import_fs6.default.statSync(candidate).isFile()) return candidate;
        } catch {
        }
      }
      const parent = import_path6.default.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
    return null;
  };
  const fileDigest = (file) => {
    try {
      return import_crypto3.default.createHash("sha256").update(import_fs6.default.readFileSync(file)).digest("hex");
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
    for (const file of [configPath, ...relativeDependencies(configPath), ...configDependencies(configPath)]) {
      try {
        delete req.cache[file];
      } catch {
      }
    }
    return compiler().loadConfig(configPath) ?? {};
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
  const configEffectIdentity2 = () => {
    const effect = resolveConfigEffect({
      stateDir: stateDir2,
      // v2: the PostCSS config files are inputs (they may name the Tailwind config).
      // The measured effect is unchanged for a default-path config, so its identity is.
      key: `tailwind-demand:v2:${rootDir2}`,
      discover: () => {
        const lockfile = lockfilePath();
        const inputs = new Set(LOCKFILE_CANDIDATES.map((name) => import_path6.default.join(rootDir2, name)));
        if (lockfile) inputs.add(lockfile);
        for (const file of postcssConfigDiscovery(rootDir2).files) inputs.add(file);
        const configPath = oracleConfigPath();
        if (!configPath) return [...TAILWIND_CONFIG_CANDIDATES.map((name) => import_path6.default.join(rootDir2, name)), ...inputs];
        return [configPath, ...configDependencies(configPath), ...inputs];
      },
      // The effect: the compiler version, the configured semantics (format-free),
      // the package environment (lockfile bytes) and the bytes of every module
      // the config pulls in (plugins and their relative modules). A reformatted
      // config keeps the identity; a changed plugin or lockfile does not.
      measure: () => {
        const declared = declaredConfigPath();
        const configPath = declared ?? tailwindConfigPath(rootDir2);
        const lockfile = lockfilePath();
        const dependencies = configPath ? configDependencies(configPath).sort() : [];
        return {
          tailwind: version,
          // Only a declared path that differs from the default search is part of the
          // effect (default-path projects keep their identity and every fact).
          ...declared !== null && declared !== tailwindConfigPath(rootDir2) ? { configPath: import_path6.default.relative(rootDir2, declared) } : {},
          config: normalizeConfigValue(measuredUserConfig = loadUserConfig()),
          lockfile: lockfile ? fileDigest(lockfile) : "none",
          dependencies: dependencies.map((file) => [import_path6.default.relative(rootDir2, file), fileDigest(file)])
        };
      },
      project: projectExtraction
    });
    measuredUserConfig = null;
    recordedProjection = admittedProjection(effect.projection);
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
      context = compiler().createContext(compiler().resolveConfig({ ...userConfig, content: { ...userContent, files: [] } }));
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
      const extension = import_path6.default.extname(filePath).slice(1);
      currentRecipe();
      const projected = recordedProjection && !recordedProjection.customExtract && !recordedProjection.customTransform ? recordedProjection : null;
      const builtIn = builtInTransformers[extension];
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
    },
    producesRule(candidate) {
      const known = rules.get(candidate);
      if (known !== void 0) return known;
      passObserved = true;
      let produces;
      try {
        produces = compiler().generateRules([candidate], ensureContext()).length > 0;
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
    const resolved = compiler().resolveConfig(loadUserConfig());
    const items = Array.isArray(resolved?.content?.files) ? resolved.content.files : [];
    const raw = items.filter((item) => !!item && typeof item === "object" && typeof item.raw === "string");
    const contentModule = req(firstResolvablePath(req, [import_path6.default.join(lib, "lib", "content.js"), import_path6.default.join(lib, "content.js")]));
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
    stat = import_fs7.default.statSync(filePath);
  } catch {
    statKeyedContentHashes.delete(filePath);
    return null;
  }
  if (!stat.isFile()) {
    statKeyedContentHashes.delete(filePath);
    return null;
  }
  const statKey = statIdentityKey(stat);
  const memo = statKeyedContentHashes.get(filePath);
  if (memo && memo.statKey === statKey) return { contentHash: memo.contentHash, raw: null };
  let raw;
  try {
    raw = import_fs7.default.readFileSync(filePath);
  } catch {
    statKeyedContentHashes.delete(filePath);
    return null;
  }
  const contentHash = getCacheKey(raw);
  statKeyedContentHashes.set(filePath, { statKey, contentHash });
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
  return import_path7.default.join(process.env.IONIFY_STATE_DIR || import_path7.default.join(rootDir2, ".ionify"), "css-demand");
}
function canonicalPath(filePath) {
  const abs = import_path7.default.resolve(filePath);
  try {
    return import_fs7.default.realpathSync.native(abs);
  } catch {
    return abs;
  }
}
function sourceFactPath(rootDir2, filePath, contentHash, recipe) {
  const key = getCacheKey(
    `css-demand-source:v${CSS_CLASS_EXTRACTOR_VERSION}:${recipe}:${canonicalPath(filePath)}:${contentHash}`
  );
  return import_path7.default.join(cssDemandRoot(rootDir2), "sources", `${key}.json`);
}
function demandRecipe(rootDir2) {
  return tailwindDemandOracle(rootDir2, import_path7.default.dirname(cssDemandRoot(rootDir2)))?.recipe ?? CONSERVATIVE_DEMAND_RECIPE;
}
var demandPassDepth = 0;
var pendingFactWrites = null;
function inDemandPass(rootDir2, run) {
  const outermost = demandPassDepth === 0;
  if (outermost) pendingFactWrites = /* @__PURE__ */ new Map();
  demandPassDepth += 1;
  try {
    return withTailwindDemandPass(rootDir2, import_path7.default.dirname(cssDemandRoot(rootDir2)), () => run());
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
    import_fs7.default.mkdirSync(import_path7.default.dirname(diskPath), { recursive: true });
    writeJsonInto(diskPath, fact, serializeFactJson);
  } catch {
  }
}
function flushPendingFactWrites() {
  const pending = pendingFactWrites;
  pendingFactWrites = null;
  if (!pending || pending.size === 0) return;
  const dirs = /* @__PURE__ */ new Set();
  for (const [diskPath, fact] of pending) {
    try {
      const dir = import_path7.default.dirname(diskPath);
      if (!dirs.has(dir)) {
        import_fs7.default.mkdirSync(dir, { recursive: true });
        dirs.add(dir);
      }
      writeJsonInto(diskPath, fact, serializeFactJson);
    } catch {
    }
  }
}
function sourceFactIsCurrent(disk, recipe, canonical, contentHash) {
  return !!disk && disk.version === CSS_DEMAND_PROOF_VERSION && disk.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && disk.recipe === recipe && disk.filePath === canonical && disk.contentHash === contentHash && Array.isArray(disk.tokens) && (!recipe.startsWith("tailwind3:") || Array.isArray(disk.candidates));
}
function sortedCandidates(found) {
  return Array.from(new Set(found)).sort();
}
function readJson(filePath) {
  try {
    return JSON.parse(import_fs7.default.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}
function writeJson(filePath, value) {
  import_fs7.default.mkdirSync(import_path7.default.dirname(filePath), { recursive: true });
  writeJsonInto(filePath, value);
}
function writeJsonInto(filePath, value, serialize = serializeJson) {
  const tmp = `${filePath}.${process.pid}.${import_worker_threads2.threadId}.${Date.now()}.tmp`;
  import_fs7.default.writeFileSync(tmp, serialize(value), "utf8");
  import_fs7.default.renameSync(tmp, filePath);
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
  const oracle = tailwindDemandOracle(rootDir2, import_path7.default.dirname(cssDemandRoot(rootDir2)));
  const recipe = oracle?.recipe ?? CONSERVATIVE_DEMAND_RECIPE;
  const cacheKey = `${canonical}:${contentHash}:${recipe}`;
  const memory = inMemorySourceFacts.get(cacheKey);
  if (memory) {
    profile.cacheHits += 1;
    profile.tokens += memory.tokenCount;
    return memory;
  }
  const diskPath = sourceFactPath(rootDir2, filePath, contentHash, recipe);
  const disk = readJson(diskPath);
  if (sourceFactIsCurrent(disk, recipe, canonical, contentHash)) {
    inMemorySourceFacts.set(cacheKey, disk);
    profile.cacheHits += 1;
    profile.tokens += disk.tokenCount;
    return disk;
  }
  let raw = content.raw;
  if (!raw) {
    try {
      raw = import_fs7.default.readFileSync(filePath);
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
  const reusedTokens = oracle && previousContentHash && previousContentHash !== contentHash ? classifiedTokensOf(rootDir2, filePath, canonical, previousContentHash, recipe, candidates) : null;
  if (reusedTokens) classificationReuses += 1;
  const extracted = oracle ? {
    tokens: reusedTokens ?? candidates.filter((candidate) => oracle.producesRule(candidate)),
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
function classifiedTokensOf(rootDir2, filePath, canonical, contentHash, recipe, candidates) {
  const previous = inMemorySourceFacts.get(`${canonical}:${contentHash}:${recipe}`) ?? readJson(sourceFactPath(rootDir2, filePath, contentHash, recipe));
  if (!sourceFactIsCurrent(previous, recipe, canonical, contentHash) || previous.uncertain) return null;
  const known = previous.candidates;
  if (!Array.isArray(known)) return null;
  const knownSet = new Set(known);
  if (!candidates.every((candidate) => knownSet.has(candidate))) return null;
  const produced = new Set(previous.tokens);
  return candidates.filter((candidate) => produced.has(candidate));
}
var classificationReuses = 0;
var sourceFactsExtracted = 0;
var stylesheetClassesByRoot = /* @__PURE__ */ new Map();
function currentLayerHash(rootDir2) {
  return stylesheetClassesByRoot.get(canonicalPath(rootDir2))?.hash ?? "";
}
function demandIdentityOf(rootDir2, fact) {
  if (fact.uncertain) return `content:${fact.contentHash}`;
  const classes = stylesheetClassesByRoot.get(canonicalPath(rootDir2))?.names;
  if (!classes || classes.size === 0 || !Array.isArray(fact.candidates)) return `demand:${getCacheKey(fact.tokens.join("\n"))}`;
  const demand = new Set(fact.tokens);
  for (const candidate of fact.candidates) if (classes.has(candidate)) demand.add(candidate);
  return `demand:${getCacheKey(Array.from(demand).sort().join("\n"))}`;
}
var contentSetMembers = /* @__PURE__ */ new Set();
var pendingContentMembership = /* @__PURE__ */ new Map();
function dirStatKey(stat) {
  return `${stat.dev}:${stat.ino}:${stat.mtimeMs}:${stat.ctimeMs}`;
}
function contentDirsCurrent(dirs) {
  for (const [dir, key] of Object.entries(dirs)) {
    let stat;
    try {
      stat = import_fs7.default.statSync(dir, { throwIfNoEntry: false });
    } catch {
      return false;
    }
    if (!stat || !stat.isDirectory() || dirStatKey(stat) !== key) return false;
  }
  return true;
}
function fileExists(file) {
  try {
    return import_fs7.default.statSync(file, { throwIfNoEntry: false })?.isFile() === true;
  } catch {
    return false;
  }
}
var zeroContentProofCounters = () => ({ contentProofs: 0, dirsMoved: 0, reglobs: 0, reglobMs: 0, setChanged: 0 });
var contentProofCounters = zeroContentProofCounters();
var contentListingCounters = { listingReuse: 0, relists: 0 };
var contentListingTotals = { listingReuse: 0, relists: 0 };
var contentTransaction = null;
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
function contentMembershipCurrent(rootDir2, membership, observed) {
  contentProofCounters.contentProofs += 1;
  for (const [file, present] of Object.entries(membership.statics ?? {})) {
    if (fileExists(file) !== present) {
      contentProofCounters.setChanged += 1;
      return false;
    }
  }
  const absentDirs = Array.isArray(membership.absentDirs) ? membership.absentDirs : null;
  if (absentDirs && contentIdentitiesCurrent({ dirs: membership.dirs, absentDirs })) return true;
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
var UNCONFIRMED_CONTENT_DIR = "unconfirmed";
function contentIdentities(dirs) {
  const out = {};
  const absent = [];
  for (const dir of new Set(dirs)) {
    let stat;
    try {
      stat = import_fs7.default.statSync(dir, { throwIfNoEntry: false });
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
function contentIdentitiesCurrent(identities) {
  if (!contentDirsCurrent(identities.dirs)) return false;
  for (const dir of identities.absentDirs) {
    try {
      if (import_fs7.default.statSync(dir, { throwIfNoEntry: false }) !== void 0) return false;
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
  const stateDir2 = import_path7.default.dirname(cssDemandRoot(rootDir2));
  const oracle = tailwindDemandOracle(rootDir2, stateDir2);
  if (!oracle) return null;
  const recipe = oracle.recipe;
  const canonicalRoot = canonicalPath(rootDir2);
  const persisted = readJson(graphStampIndexPath(rootDir2));
  let membership = null;
  const registerObserved = {};
  if (persisted?.version === 3 && persisted.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && persisted.recipe === recipe && persisted.content && persisted.content.root === canonicalRoot && contentMembershipCurrent(rootDir2, persisted.content, registerObserved)) {
    const fresh = registerObserved.fresh;
    membership = fresh ? { ...persisted.content, dirs: fresh.dirs, absentDirs: fresh.absentDirs } : persisted.content;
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
function getCssDemandGraphSourceFiles(rootDir2) {
  return graphSourceFilesByRoot.get(canonicalPath(rootDir2))?.slice() ?? [];
}
function graphStampIndexPath(rootDir2) {
  return import_path7.default.join(cssDemandRoot(rootDir2), "graph-stamp.v2.json");
}
function computePersistedStableTopologyStamp(rootDir2, changedFiles, persisted) {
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
  if ((persisted.layerHash ?? "") !== currentLayerHash(rootDir2)) return null;
  let candidates = changedFiles;
  let content = persisted.content;
  if (persisted.content) {
    if (persisted.content.root !== rootCanonical) return null;
    const observed = {};
    if (!contentMembershipCurrent(rootDir2, persisted.content, observed)) return null;
    if (observed.fresh) content = { ...persisted.content, dirs: observed.fresh.dirs, absentDirs: observed.fresh.absentDirs };
    const statChanged = [];
    for (const [relative, entry] of Object.entries(previousEntries)) {
      const file = import_path7.default.join(rootCanonical, relative);
      let stat;
      try {
        stat = import_fs7.default.statSync(file, { throwIfNoEntry: false });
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
    const rel = import_path7.default.relative(rootCanonical, canonical).split(import_path7.default.sep).join("/");
    if (rel.startsWith("../")) return null;
    if (!previousEntries[rel]) {
      continue;
    }
    let stat;
    try {
      stat = import_fs7.default.statSync(canonical);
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
        writeJson(graphStampIndexPath(rootDir2), {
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
    writeJson(graphStampIndexPath(rootDir2), {
      version: 3,
      extractorVersion: CSS_CLASS_EXTRACTOR_VERSION,
      recipe: persisted.recipe,
      stamp,
      files: entries.length,
      entries: nextEntries,
      ...content ? { content } : {},
      ...persisted.layerHash ? { layerHash: persisted.layerHash } : {}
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
  const persisted = readJson(indexPath);
  const layerHash = currentLayerHash(rootDir2);
  const previousEntries = persisted?.version === 3 && persisted.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && persisted.recipe === recipe && (persisted.layerHash ?? "") === layerHash ? persisted.entries : {};
  const previousStamp = typeof persisted?.stamp === "string" && persisted.stamp.length > 0 ? persisted.stamp : (() => {
    const previousDemandEntries = Object.values(previousEntries).map((entry) => entry.demandEntry).sort();
    return previousDemandEntries.length > 0 ? getCacheKey(`css-demand-graph-stamp:v2
${previousDemandEntries.join("\n")}`) : null;
  })();
  const stableChangedFiles = options?.stableTopologyChangedFiles;
  if (stableChangedFiles && previousStamp && Object.keys(previousEntries).length === files.length) {
    const compact = computePersistedStableTopologyStamp(rootDir2, stableChangedFiles, persisted);
    if (compact) return compact;
  }
  const nextEntries = {};
  const entries = [];
  for (const file of files) {
    const rel = import_path7.default.relative(rootCanonical, file).split(import_path7.default.sep).join("/");
    let stat;
    try {
      stat = import_fs7.default.statSync(file);
    } catch {
      continue;
    }
    if (!stat.isFile()) continue;
    const statKey = statIdentityKey(stat);
    const previous = previousEntries[rel];
    if (previous?.statKey === statKey && typeof previous.demandEntry === "string") {
      nextEntries[rel] = previous;
      entries.push(previous.demandEntry);
      continue;
    }
    const fact = loadOrExtractSourceFact(rootDir2, file, profile);
    if (!fact) continue;
    const demandIdentity = demandIdentityOf(rootDir2, fact);
    const demandEntry = `${rel}:extractor=${fact.extractorVersion}:uncertain=${fact.uncertain ? 1 : 0}:reasons=${fact.uncertaintyReasons.join(",")}:${demandIdentity}`;
    nextEntries[rel] = { statKey, demandEntry, contentHash: fact.contentHash };
    entries.push(demandEntry);
  }
  entries.sort();
  const stamp = getCacheKey(`css-demand-graph-stamp:v2
${entries.join("\n")}`);
  const content = pendingContentMembership.get(rootCanonical);
  if (options?.persist !== false) {
    try {
      writeJson(indexPath, {
        version: 3,
        extractorVersion: CSS_CLASS_EXTRACTOR_VERSION,
        recipe,
        stamp,
        files: entries.length,
        entries: nextEntries,
        ...content ? { content } : {},
        ...layerHash ? { layerHash } : {}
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
    stat = import_fs7.default.statSync(file);
  } catch {
    return { kind: "none", file };
  }
  if (!stat.isFile()) return { kind: "none", file };
  const statKey = statIdentityKey(stat);
  let raw;
  try {
    raw = import_fs7.default.readFileSync(file);
  } catch {
    return { kind: "none", file };
  }
  const contentHash = getCacheKey(raw);
  const canonical = canonicalPath(file);
  const disk = readJson(sourceFactPath(rootDir2, file, contentHash, recipe));
  if (sourceFactIsCurrent(disk, recipe, canonical, contentHash)) return { kind: "fact", file, statKey, fact: disk };
  return {
    kind: "candidates",
    file,
    statKey,
    canonical,
    contentHash,
    candidates: oracle.candidates(raw.toString("utf8"), canonical)
  };
}
async function runCssDemandColdPrefetch(rootDir2) {
  const files = registerCssDemandContentSet(rootDir2);
  if (!files) return { files: 0 };
  computeCssDemandGraphContentStamp(rootDir2);
  await awaitCssDemandFactWrites();
  return { files: files.length };
}
var pendingFactWriteJobs = /* @__PURE__ */ new Set();
async function awaitCssDemandFactWrites() {
  while (pendingFactWriteJobs.size > 0) await Promise.all(Array.from(pendingFactWriteJobs));
}

// src/core/loaders/css-demand-worker.ts
var port = import_worker_threads3.parentPort;
if (!port) throw new Error("css-demand-worker must run in a worker thread");
var started = Date.now();
var { rootDir, stateDir, prefetch } = import_worker_threads3.workerData;
var pinned = null;
if (prefetch) {
  const testHook = process.env.IONIFY_TEST_CSS_DEMAND_PREFETCH;
  runCssDemandColdPrefetch(rootDir).then(
    (result) => {
      if (testHook === "fail-after-write") throw new Error("test hook: prefetch failed after writing its state");
      if (testHook === "hold-after-write") return;
      port.postMessage({ type: "prefetched", files: result.files, ms: Date.now() - started });
    }
  ).catch((err) => port.postMessage({ type: "error", error: err instanceof Error ? err.message : String(err) }));
  if (testHook === "hold-after-write") setInterval(() => {
  }, 1 << 30);
} else {
  try {
    pinned = pinTailwindDemandOracle(rootDir, stateDir);
    pinned?.oracle.candidates("", "css-demand-worker-setup.js");
    port.postMessage({ type: "ready", recipe: pinned?.recipe ?? null, setupMs: Date.now() - started });
  } catch (err) {
    port.postMessage({ type: "error", error: err instanceof Error ? err.message : String(err) });
  }
}
port.on("message", (message) => {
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
