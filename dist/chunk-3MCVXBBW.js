#!/usr/bin/env node
import {
  init_esm_shims
} from "./chunk-N7RHLGQS.js";

// src/core/utils/first-use.ts
init_esm_shims();
import { createRequire } from "module";
var requireFromEngine = createRequire(import.meta.url);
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

// src/native/index.ts
init_esm_shims();

// src/core/version.ts
init_esm_shims();
import { createHash } from "crypto";
function normalizeBuildExternal(value) {
  const raw = typeof value === "string" ? [value] : Array.isArray(value) ? value : [];
  const out = Array.from(
    new Set(
      raw.filter((item) => typeof item === "string").map((item) => item.trim()).filter((item) => item.length > 0)
    )
  ).sort();
  return out.length > 0 ? out : void 0;
}
function normalizeTreeshake(treeshake) {
  if (treeshake === false || treeshake === void 0 || treeshake === null) {
    return null;
  }
  if (treeshake === true) {
    return {
      mode: "safe",
      include: [],
      exclude: []
    };
  }
  if (typeof treeshake === "string") {
    return {
      mode: treeshake === "aggressive" ? "aggressive" : "safe",
      include: [],
      exclude: []
    };
  }
  return {
    mode: treeshake.mode === "aggressive" ? "aggressive" : "safe",
    include: Array.isArray(treeshake.include) ? [...treeshake.include].sort() : [],
    exclude: Array.isArray(treeshake.exclude) ? [...treeshake.exclude].sort() : []
  };
}
function normalizeScopeHoist(scopeHoist) {
  if (scopeHoist === false || scopeHoist === void 0 || scopeHoist === null) {
    return null;
  }
  if (scopeHoist === true) {
    return {
      inlineFunctions: true,
      constantFolding: true,
      combineVariables: true
    };
  }
  return {
    inlineFunctions: scopeHoist.inlineFunctions === true,
    constantFolding: scopeHoist.constantFolding === true,
    combineVariables: scopeHoist.combineVariables === true
  };
}
function normalizeStringArray(value) {
  if (!Array.isArray(value)) return null;
  const out = value.filter((item) => typeof item === "string" && item.length > 0);
  return out.length > 0 ? out : null;
}
function normalizeTsconfigPaths(value) {
  if (!Array.isArray(value)) return null;
  const out = [];
  for (const item of value) {
    if (!Array.isArray(item) || typeof item[0] !== "string" || !Array.isArray(item[1])) continue;
    const targets = item[1].filter((target) => typeof target === "string");
    if (targets.length > 0) out.push([item[0], targets]);
  }
  return out.length > 0 ? out : null;
}
function normalizeResolveAlias(alias) {
  if (!alias || typeof alias !== "object" || Array.isArray(alias)) return null;
  const entries = [];
  for (const [key, value] of Object.entries(alias)) {
    if (typeof key !== "string" || key.length === 0) continue;
    const values = Array.isArray(value) ? value : [value];
    const normalized = values.filter(
      (item) => typeof item === "string" && item.length > 0
    );
    if (normalized.length > 0) entries.push([key, normalized]);
  }
  return entries.length > 0 ? entries : null;
}
function normalizeBuiltinFallback(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const entries = Object.entries(value).filter(
    (entry) => entry[0].length > 0 && (entry[1] === false || typeof entry[1] === "string" && entry[1].length > 0)
  ).sort(([left], [right]) => left.localeCompare(right));
  return entries.length > 0 ? entries : null;
}
function normalizeRuntimeGlobals(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const entries = [];
  for (const [globalName, provider] of Object.entries(value)) {
    if (globalName.length === 0) continue;
    if (typeof provider === "string" && provider.length > 0) {
      entries.push([globalName, provider]);
      continue;
    }
    if (Array.isArray(provider) && provider.length === 2 && typeof provider[0] === "string" && provider[0].length > 0 && typeof provider[1] === "string" && provider[1].length > 0) {
      entries.push([globalName, [provider[0], provider[1]]]);
    }
  }
  entries.sort(([left], [right]) => left.localeCompare(right));
  return entries.length > 0 ? entries : null;
}
function normalizeResolveOptions(resolveOptions) {
  if (!resolveOptions || typeof resolveOptions !== "object") return null;
  const normalized = {};
  const alias = normalizeResolveAlias(resolveOptions.alias);
  const builtinFallback = normalizeBuiltinFallback(resolveOptions.builtinFallback);
  const runtimeGlobals = normalizeRuntimeGlobals(resolveOptions.runtimeGlobals);
  const extensions = normalizeStringArray(resolveOptions.extensions);
  const conditions = normalizeStringArray(resolveOptions.conditions);
  const mainFields = normalizeStringArray(resolveOptions.mainFields);
  if (alias) normalized.alias = alias;
  const tsconfigPaths = normalizeTsconfigPaths(resolveOptions.tsconfigPaths);
  if (tsconfigPaths) normalized.tsconfigPaths = tsconfigPaths;
  const typeScriptImports = Array.isArray(resolveOptions.typeScriptImports) ? resolveOptions.typeScriptImports.filter(
    (entry) => Array.isArray(entry) && entry.length === 2 && typeof entry[0] === "string" && typeof entry[1] === "boolean"
  ) : [];
  if (typeScriptImports.some((entry) => entry[1])) normalized.typeScriptImports = typeScriptImports;
  const aliasChoices = normalizeTsconfigPaths(resolveOptions.aliasChoices);
  if (aliasChoices) normalized.aliasChoices = aliasChoices;
  if (builtinFallback) normalized.builtinFallback = builtinFallback;
  if (runtimeGlobals) normalized.runtimeGlobals = runtimeGlobals;
  if (extensions) normalized.extensions = extensions;
  if (conditions) normalized.conditions = conditions;
  if (mainFields) normalized.mainFields = mainFields;
  return Object.keys(normalized).length > 0 ? normalized : null;
}
function computeCanonicalVersionInputs(config) {
  const storageSchema = "phase6.6-ws-module-ids-v2";
  const parserMode = config.parserMode || "hybrid";
  const minifier = config.minifier || "auto";
  const treeshake = normalizeTreeshake(config.treeshake);
  const scopeHoist = normalizeScopeHoist(config.scopeHoist);
  const plugins = Array.isArray(config.plugins) ? config.plugins.map((p) => typeof p === "string" ? p : p.name).filter((name) => typeof name === "string").sort() : [];
  const resolveOptions = normalizeResolveOptions(config.resolveOptions);
  const cssOptions = config.cssOptions && Object.keys(config.cssOptions).length > 0 ? config.cssOptions : null;
  const assetOptions = config.assetOptions && Object.keys(config.assetOptions).length > 0 ? config.assetOptions : null;
  const runtimeContracts = config.runtimeContracts && Object.keys(config.runtimeContracts).length > 0 ? config.runtimeContracts : null;
  return {
    storageSchema,
    parserMode,
    minifier,
    treeshake,
    scopeHoist,
    plugins,
    resolveOptions,
    cssOptions,
    assetOptions,
    runtimeContracts,
    buildExternal: normalizeBuildExternal(config.buildExternal)
  };
}
function stableStringify(value) {
  return JSON.stringify(value, (_key, val) => {
    if (!val || typeof val !== "object") return val;
    if (Array.isArray(val)) return val;
    const out = {};
    for (const key of Object.keys(val).sort()) {
      out[key] = val[key];
    }
    return out;
  });
}
function computeVersionHash(inputs) {
  const json = stableStringify(inputs);
  const hash = createHash("sha256").update(json).digest("hex");
  return hash.slice(0, 16);
}

// src/native/native-loader.ts
init_esm_shims();
import fs from "fs";
import path from "path";
import { createRequire as createRequire2 } from "module";
import { fileURLToPath } from "url";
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
    const packagePath = path.join(dir, "package.json");
    try {
      if (fs.statSync(packagePath).isFile()) return dir;
    } catch {
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return null;
}
function privateCheckoutBinding(moduleUrl) {
  const packageRoot = findPackageRoot(path.dirname(fileURLToPath(moduleUrl)));
  if (!packageRoot) return null;
  try {
    const packageJson = JSON.parse(
      fs.readFileSync(path.join(packageRoot, "package.json"), "utf8")
    );
    if (packageJson.name !== "ionify" || packageJson.private !== true) return null;
  } catch {
    return null;
  }
  const candidate = path.join(packageRoot, "native", "ionify_core.node");
  try {
    return fs.statSync(candidate).isFile() ? candidate : null;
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
  const requireFn = options.requireFn ?? createRequire2(options.moduleUrl ?? import.meta.url);
  try {
    return requireFn(packageName);
  } catch (selectedError) {
    const checkoutPath = options.privateCheckoutBindingPath === void 0 ? privateCheckoutBinding(options.moduleUrl ?? import.meta.url) : options.privateCheckoutBindingPath;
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
var nativeBinding = loadNativeBinding();
shareGroupMemberLists(nativeBinding);
var native = nativeBinding;
function getDepsOptimizerOutputVersion() {
  return nativeBinding?.depsOptimizerOutputVersion?.() ?? 0;
}
function getCompiledSourceExtensions() {
  const extensions = nativeBinding?.compiledSourceExtensions?.();
  return Array.isArray(extensions) ? extensions : null;
}
function shouldUseSwcOnly() {
  return (process.env.IONIFY_PARSER ?? "").toLowerCase() === "swc";
}
function tryParseImports(source, filename) {
  if (!nativeBinding?.parseImports) return null;
  if (shouldUseSwcOnly()) return null;
  try {
    const result = nativeBinding.parseImports(source, filename);
    return Array.isArray(result) ? result : null;
  } catch {
    return null;
  }
}
function tryParseModuleMetadata(source, filename) {
  if (!nativeBinding?.parseModuleMetadata) return null;
  if (shouldUseSwcOnly()) return null;
  try {
    const result = nativeBinding.parseModuleMetadata(source, filename);
    if (result && Array.isArray(result.imports) && typeof result.hash === "string") {
      return { imports: result.imports, hash: result.hash };
    }
  } catch {
  }
  return null;
}
function tryNativeTransform(mode, code, options) {
  if (!nativeBinding) return null;
  const wantsOxc = mode === "oxc" || mode === "hybrid";
  const wantsSwc = mode === "swc" || mode === "hybrid";
  if (wantsOxc && nativeBinding.parseAndTransformOxc) {
    try {
      return nativeBinding.parseAndTransformOxc(code, options);
    } catch (err) {
      if (mode === "oxc") throw err;
    }
  }
  if (wantsSwc && nativeBinding.parseAndTransformSwc) {
    try {
      return nativeBinding.parseAndTransformSwc(code, options);
    } catch (err) {
      if (mode === "swc") throw err;
    }
  }
  return null;
}
function isGraphLockError(err) {
  const message = String(err);
  return /could not acquire lock|Resource temporarily unavailable|WouldBlock|database is locked|lock/i.test(message);
}
function sleepSync(ms) {
  if (ms <= 0) return;
  const buffer = new SharedArrayBuffer(4);
  const view = new Int32Array(buffer);
  Atomics.wait(view, 0, 0, ms);
}
function ensureNativeGraph(graphPath, version, options = {}) {
  if (!nativeBinding?.graphInit) return false;
  const retryMs = Math.max(0, Math.floor(options.retryMs ?? 0));
  const retryIntervalMs = Math.max(10, Math.floor(options.retryIntervalMs ?? 50));
  const deadline = retryMs > 0 ? Date.now() + retryMs : 0;
  let attempts = 0;
  let lastErr = null;
  try {
    while (true) {
      attempts += 1;
      try {
        nativeBinding.graphInit(graphPath, version);
        return true;
      } catch (err) {
        lastErr = err;
        if (retryMs <= 0 || !isGraphLockError(err) || Date.now() >= deadline) {
          break;
        }
        sleepSync(Math.min(retryIntervalMs, Math.max(0, deadline - Date.now())));
      }
    }
  } catch (err) {
    lastErr = err;
  }
  const attemptNote = attempts > 1 ? ` after ${attempts} attempts` : "";
  console.error(`[Native] Failed to initialize graph${attemptNote}: ${lastErr}`);
  return false;
}
function computeGraphVersion(inputs) {
  const canonical = computeCanonicalVersionInputs(inputs);
  return computeVersionHash(canonical);
}
function tryBundleNodeModule(filePath, code) {
  if (!nativeBinding?.plannerPlanBuild || !nativeBinding?.buildChunks) {
    return null;
  }
  try {
    const plan = nativeBinding.plannerPlanBuild([filePath]);
    if (!plan || !plan.chunks || plan.chunks.length === 0) {
      return null;
    }
    const artifacts = nativeBinding.buildChunks(plan);
    if (artifacts && artifacts.length > 0 && artifacts[0].code) {
      return artifacts[0].code;
    }
  } catch (error) {
    console.warn(`[Ionify] Native bundler failed for ${filePath}:`, error);
  }
  return null;
}

// src/core/utils/css-ext.ts
init_esm_shims();
var CSS_LIKE_EXTENSIONS = [".css", ".scss", ".sass", ".less", ".styl"];
function isCssLikeExt(ext) {
  return CSS_LIKE_EXTENSIONS.includes(ext.toLowerCase());
}
function isCssLikePath(p) {
  const clean = p.split("?")[0].split("#")[0];
  const dot = clean.lastIndexOf(".");
  if (dot < 0) return false;
  return isCssLikeExt(clean.slice(dot));
}
function isCssModuleLikePath(p) {
  const clean = p.split("?")[0].split("#")[0].toLowerCase();
  return /\.module\.(?:css|scss|sass|less|styl)$/.test(clean);
}
function cssImportMode(p) {
  const q = p.indexOf("?");
  if (q < 0) return null;
  const hashIdx = p.indexOf("#", q);
  const query = p.slice(q + 1, hashIdx < 0 ? void 0 : hashIdx);
  const keys = new Set(query.split("&").map((pair) => pair.split("=")[0]));
  if (keys.has("raw")) return "raw";
  if (keys.has("url")) return "url";
  if (keys.has("module")) return "module";
  if (keys.has("inline")) return "inline";
  return null;
}
function cssImportModeInjects(mode) {
  return mode !== "raw" && mode !== "url";
}
function stripModuleQuery(p) {
  return p.split("?")[0].split("#")[0];
}

// src/core/utils/realpath-scope.ts
init_esm_shims();
import { AsyncLocalStorage } from "async_hooks";
import fs2 from "fs";
import path2 from "path";
var invocationScope = new AsyncLocalStorage();
var synchronousStep = null;
var processInvocation = null;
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
var carriedLocations = /* @__PURE__ */ new Map();
function nativeRealpath(absPath) {
  const native2 = fs2.realpathSync.native;
  return native2 ? native2(absPath) : fs2.realpathSync(absPath);
}
function carriedRealpath(absPath, realpaths) {
  const parent = path2.dirname(absPath);
  const stat = fs2.statSync(absPath, { throwIfNoEntry: false });
  if (parent === absPath || stat === void 0 || !stat.isFile()) return nativeRealpath(absPath);
  let directory = realpaths.get(parent);
  if (directory === void 0) realpaths.set(parent, directory = nativeRealpath(parent));
  const identity = `${stat.dev}:${stat.ino}:${stat.size}:${stat.mtimeMs}:${stat.ctimeMs}`;
  const known = carriedLocations.get(absPath);
  if (known !== void 0 && known.directory === directory && known.stat === identity) return known.real;
  const real = nativeRealpath(absPath);
  if (fs2.lstatSync(absPath).isSymbolicLink()) carriedLocations.delete(absPath);
  else carriedLocations.set(absPath, { directory, stat: identity, real });
  return real;
}
function runInRealpathInvocationScope(fn) {
  return invocationScope.run({ realpaths: /* @__PURE__ */ new Map(), moduleIds: /* @__PURE__ */ new Map() }, fn);
}
async function runInProcessInvocationScope(fn) {
  if (processInvocation !== null) return runInRealpathInvocationScope(fn);
  processInvocation = { realpaths: /* @__PURE__ */ new Map(), moduleIds: /* @__PURE__ */ new Map() };
  try {
    return await fn();
  } finally {
    processInvocation = null;
  }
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
function invocationModuleIds(canonicalWorkspaceRoot) {
  const byRoot = currentObservations()?.moduleIds;
  if (byRoot === void 0) return void 0;
  let ids = byRoot.get(canonicalWorkspaceRoot);
  if (ids === void 0) byRoot.set(canonicalWorkspaceRoot, ids = /* @__PURE__ */ new Map());
  return ids;
}

// src/core/module-id.ts
init_esm_shims();
import fs3 from "fs";
import path3 from "path";
var WS_MODULE_PREFIX = "ws://";
function realpathOrResolve(absPath) {
  try {
    return invocationRealpath(absPath);
  } catch {
    return path3.resolve(absPath);
  }
}
function toPosixPath(p) {
  return p.split(path3.sep).join("/");
}
function isSafeRelPath(relPosix) {
  if (!relPosix) return false;
  if (relPosix === "." || relPosix.startsWith("./")) return false;
  if (relPosix.includes("\0")) return false;
  if (relPosix.startsWith("../") || relPosix === "..") return false;
  if (/^[A-Za-z]:\//.test(relPosix) || relPosix.startsWith("//")) return false;
  const parts = relPosix.split("/");
  if (parts.some((part) => part === ".." || part === "")) return false;
  return true;
}
var workspaceRootRealpathMemo = /* @__PURE__ */ new Map();
function workspaceRootRealpath(root) {
  const hit = workspaceRootRealpathMemo.get(root);
  if (hit !== void 0) return hit;
  let real;
  try {
    const fn = fs3.realpathSync.native;
    real = fn ? fn(root) : fs3.realpathSync(root);
  } catch {
    return path3.resolve(root);
  }
  workspaceRootRealpathMemo.set(root, real);
  if (!workspaceRootRealpathMemo.has(real)) workspaceRootRealpathMemo.set(real, real);
  return real;
}
function resolveWorkspaceRoot(defaultRoot) {
  const fromEnv = process.env.IONIFY_WORKSPACE_ROOT;
  if (fromEnv && path3.isAbsolute(fromEnv)) return workspaceRootRealpath(fromEnv);
  if (defaultRoot && path3.isAbsolute(defaultRoot)) return workspaceRootRealpath(defaultRoot);
  return workspaceRootRealpath(process.cwd());
}
function isWsModuleId(value) {
  return typeof value === "string" && value.startsWith(WS_MODULE_PREFIX);
}
var linkRouteScans = /* @__PURE__ */ new Map();
function dirStamp(dir) {
  try {
    return fs3.statSync(dir).mtimeMs;
  } catch {
    return null;
  }
}
function scanLinkRoutes(nodeModules, wsRoot) {
  const stamps = [[nodeModules, dirStamp(nodeModules)]];
  const routes = [];
  const consider = (route) => {
    try {
      if (!fs3.lstatSync(route).isSymbolicLink()) return;
      const target = realpathOrResolve(route);
      if (target === wsRoot || target.startsWith(wsRoot + path3.sep)) return;
      if (!fs3.statSync(target).isDirectory()) return;
      routes.push([target, route]);
    } catch {
    }
  };
  let names = [];
  try {
    names = fs3.readdirSync(nodeModules).sort();
  } catch {
    names = [];
  }
  for (const name of names) {
    if (name.startsWith(".")) continue;
    const entry = path3.join(nodeModules, name);
    if (name.startsWith("@")) {
      stamps.push([entry, dirStamp(entry)]);
      let scoped = [];
      try {
        scoped = fs3.readdirSync(entry).sort();
      } catch {
        scoped = [];
      }
      for (const child of scoped) consider(path3.join(entry, child));
      continue;
    }
    consider(entry);
  }
  return { stamps, routes };
}
function linkRouteScan(nodeModules, wsRoot) {
  const hit = linkRouteScans.get(nodeModules);
  if (hit && hit.stamps.every(([dir, stamp]) => dirStamp(dir) === stamp)) return hit;
  const scan = scanLinkRoutes(nodeModules, wsRoot);
  linkRouteScans.set(nodeModules, scan);
  return scan;
}
function linkRouteSearchDirs(wsRoot) {
  const dirs = [];
  const raw = process.env.IONIFY_PROJECT_ROOT;
  if (raw && path3.isAbsolute(raw)) {
    let dir = realpathOrResolve(raw);
    while (dir === wsRoot || dir.startsWith(wsRoot + path3.sep)) {
      dirs.push(dir);
      if (dir === wsRoot) break;
      const parent = path3.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  }
  if (!dirs.includes(wsRoot)) dirs.push(wsRoot);
  return dirs;
}
function admittedLinkRoute(wsRoot, realFile) {
  for (const dir of linkRouteSearchDirs(wsRoot)) {
    const nodeModules = path3.join(dir, "node_modules");
    const scan = linkRouteScan(nodeModules, wsRoot);
    let best = null;
    for (const pair of scan.routes) {
      const target = pair[0];
      if (realFile !== target && !realFile.startsWith(target + path3.sep)) continue;
      if (!best || target.length > best[0].length) best = pair;
    }
    if (best) {
      const candidate = path3.join(best[1], path3.relative(best[0], realFile));
      if (realpathOrResolve(candidate) === realFile) return candidate;
    }
  }
  return null;
}
function toWsModuleId(absPath, workspaceRoot) {
  if (!absPath || typeof absPath !== "string") return null;
  if (!path3.isAbsolute(absPath)) return null;
  const wsRoot = resolveWorkspaceRoot(workspaceRoot ?? null);
  const normalizedWs = workspaceRootRealpath(wsRoot);
  const observedIds = invocationModuleIds(normalizedWs);
  const observed = observedIds?.get(absPath);
  if (observed !== void 0) return observed;
  const exists = fs3.existsSync(absPath);
  const normalizedFile = exists ? realpathOrResolve(absPath) : path3.resolve(absPath);
  let identityFile = normalizedFile;
  if (normalizedFile !== normalizedWs && !normalizedFile.startsWith(normalizedWs + path3.sep)) {
    const route = exists ? admittedLinkRoute(normalizedWs, normalizedFile) : null;
    if (!route) return null;
    identityFile = route;
  }
  const rel = path3.relative(normalizedWs, identityFile);
  const relPosix = toPosixPath(rel);
  if (!isSafeRelPath(relPosix)) return null;
  const id = WS_MODULE_PREFIX + relPosix;
  if (exists && identityFile === normalizedFile) observedIds?.set(absPath, id);
  return id;
}
function fromWsModuleId(id, workspaceRoot) {
  if (!isWsModuleId(id)) return null;
  const relPosix = stripModuleQuery(id.slice(WS_MODULE_PREFIX.length));
  if (!isSafeRelPath(relPosix)) return null;
  const wsRoot = resolveWorkspaceRoot(workspaceRoot ?? null);
  const normalizedWs = workspaceRootRealpath(wsRoot);
  const relNative = relPosix.split("/").join(path3.sep);
  const joined = path3.resolve(normalizedWs, relNative);
  if (joined !== normalizedWs && !joined.startsWith(normalizedWs + path3.sep)) {
    return null;
  }
  return joined;
}

export {
  loadSwc,
  loadPostcss,
  loadPostcssLoadConfig,
  loadPostcssModules,
  loadPostcssModulesFileLoader,
  loadSelfsigned,
  normalizeBuildExternal,
  native,
  getDepsOptimizerOutputVersion,
  getCompiledSourceExtensions,
  tryParseImports,
  tryParseModuleMetadata,
  tryNativeTransform,
  ensureNativeGraph,
  computeGraphVersion,
  tryBundleNodeModule,
  CSS_LIKE_EXTENSIONS,
  isCssLikeExt,
  isCssLikePath,
  isCssModuleLikePath,
  cssImportMode,
  cssImportModeInjects,
  stripModuleQuery,
  runInSynchronousRealpathStep,
  runInRealpathInvocationScope,
  runInProcessInvocationScope,
  invocationRealpath,
  WS_MODULE_PREFIX,
  resolveWorkspaceRoot,
  toWsModuleId,
  fromWsModuleId
};
