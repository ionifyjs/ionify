const { parentPort, workerData } = require("worker_threads");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const { createRequire } = require("module");
const { pathToFileURL, fileURLToPath } = require("url");
const postcss = require("postcss");
const postcssLoadConfig = require("postcss-load-config");
// postcss-modules and its own composes loader (subclassed to observe the files it reads), loaded by the first CSS Module.
let cssModulesPackage = null;
function loadCssModulesPackage() {
  cssModulesPackage ??= {
    postcssModules: require("postcss-modules"),
    CssModuleFileLoader: require("postcss-modules/build/css-loader-core/loader").default,
  };
  return cssModulesPackage;
}

let cachedPostcssConfig = null;
/** The loader's reason a declared config could not be loaded (F-b40-css); this worker refuses with it. */
let postcssConfigFailure = null;
// Same code as POSTCSS_CONFIG_UNLOADABLE in css-compiler-requirement.ts, which turns it into the refusal text.
const POSTCSS_CONFIG_UNLOADABLE = "IONIFY_POSTCSS_CONFIG_UNLOADABLE";

/** Cache pipelineHash per (rootDir + isModule) key — stable for the worker's lifetime. */
const pipelineHashCache = new Map();

let swcTransform = null;
function getSwcTransform() {
  if (swcTransform) return swcTransform;
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const mod = require("@swc/core");
  swcTransform = mod?.transform || null;
  if (!swcTransform) {
    throw new Error("@swc/core transform not available");
  }
  return swcTransform;
}

function postcssConfigFailureText(err) {
  const text = err instanceof Error ? err.message : String(err);
  return (
    text
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line && line !== "Require stack:" && !line.startsWith("- "))
      .slice(0, 2)
      .join(" ") || "unknown failure"
  );
}

/**
 * `declaredConfig` is the config discovery selected on the main thread (null: none is declared).
 * A declared config that does not load is refused, never run as an empty chain; with none declared,
 * the loader finds none and CSS passes through the empty chain.
 */
async function loadPostcssConfig(rootDir, declaredConfig) {
  if (cachedPostcssConfig) return cachedPostcssConfig;
  if (postcssConfigFailure !== null) throw new Error(`${POSTCSS_CONFIG_UNLOADABLE}: ${postcssConfigFailure}`);
  try {
    // Ruling 47 §8 (A5): what the config (and the plugins it constructs) read from the environment while it loaded.
    const { value: result, read } = await observeEnvironmentAsync(async () => await postcssLoadConfig({}, rootDir), {
      compiler: compilerPackages(rootDir),
    });
    const plugins = result?.plugins;
    const options = result?.options;
    const configFile = typeof result?.file === "string" ? result.file : null;
    cachedPostcssConfig = {
      plugins: Array.isArray(plugins) ? plugins : [],
      options: options ?? {},
      configFile,
      environment: read,
    };
  } catch (err) {
    if (declaredConfig !== null) {
      // A job that does not say (undefined) is treated as declaring one: fail closed.
      postcssConfigFailure = postcssConfigFailureText(err);
      throw new Error(`${POSTCSS_CONFIG_UNLOADABLE}: ${postcssConfigFailure}`);
    }
    cachedPostcssConfig = { plugins: [], options: {}, configFile: null, environment: null };
  }
  return cachedPostcssConfig;
}

const enableSourceMaps = process.env.IONIFY_SOURCEMAPS === "true";

function parseMode() {
  const mode = (process.env.IONIFY_PARSER || "hybrid").toLowerCase();
  if (mode === "swc") return "swc";
  if (mode === "oxc") return "oxc";
  return "hybrid";
}

function resolveNativeBinding() {
  // Keep this CJS worker selector in lockstep with src/native/native-loader.ts.
  // Selection is exact; it never probes a binary built for another target.
  const packageByTarget = {
    "darwin-arm64": "@ionify/ionify-darwin-arm64",
    "darwin-x64": "@ionify/ionify-darwin-x64",
    "win32-arm64-msvc": "@ionify/ionify-win32-arm64-msvc",
    "win32-x64-msvc": "@ionify/ionify-win32-x64-msvc",
    "linux-arm64-gnu": "@ionify/ionify-linux-arm64-gnu",
    "linux-x64-gnu": "@ionify/ionify-linux-x64-gnu",
    "linux-arm64-musl": "@ionify/ionify-linux-arm64-musl",
    "linux-x64-musl": "@ionify/ionify-linux-x64-musl",
  };
  let target = `${process.platform}-${process.arch}`;
  if (process.platform === "win32") {
    target += "-msvc";
  } else if (process.platform === "linux") {
    const report = typeof process.report?.getReport === "function"
      ? process.report.getReport()
      : undefined;
    const glibc = report?.header?.glibcVersionRuntime;
    target += typeof glibc === "string" && glibc.length > 0 ? "-gnu" : "-musl";
  }
  const packageName = packageByTarget[target];
  if (!packageName) {
    const error = new Error([
      `[Ionify] Unsupported native platform: ${target}.`,
      `Supported platforms: ${Object.keys(packageByTarget).join(", ")}.`,
      "Ionify did not attempt to load a binary for another platform.",
    ].join("\n"));
    error.name = "IonifyNativeBindingError";
    error.code = "IONIFY_UNSUPPORTED_NATIVE_PLATFORM";
    throw error;
  }

  const findPackageRoot = (startDir) => {
    let dir = startDir;
    for (let i = 0; i < 8; i++) {
      const pkgPath = path.join(dir, "package.json");
      try {
        if (fs.existsSync(pkgPath) && fs.statSync(pkgPath).isFile()) return dir;
      } catch {
        // ignore
      }
      const parent = path.dirname(dir);
      if (!parent || parent === dir) break;
      dir = parent;
    }
    return null;
  };

  const packageRoot = findPackageRoot(__dirname);
  let privateBinding = null;
  if (packageRoot) {
    try {
      const packageJson = JSON.parse(fs.readFileSync(path.join(packageRoot, "package.json"), "utf8"));
      if (packageJson.name === "ionify" && packageJson.private === true) {
        const candidate = path.join(packageRoot, "native", "ionify_core.node");
        if (fs.statSync(candidate).isFile()) privateBinding = candidate;
      }
    } catch {
      // A public installation has no private source-checkout fallback.
    }
  }

  try {
    return require(packageName);
  } catch (selectedError) {
    const selectedMissing = selectedError?.code === "MODULE_NOT_FOUND"
      && String(selectedError?.message ?? selectedError).includes(packageName);
    if (privateBinding && selectedMissing) {
      try {
        return require(privateBinding);
      } catch (privateError) {
        const error = new Error([
          `[Ionify] Failed to load the native binding for ${target}.`,
          `Selected package: ${privateBinding}`,
          `Original Node error: ${privateError?.name ?? "Error"}: ${privateError?.message ?? privateError}`,
        ].join("\n"));
        error.name = "IonifyNativeBindingError";
        error.code = "IONIFY_NATIVE_DLOPEN_FAILED";
        error.cause = privateError;
        throw error;
      }
    }

    const guidance = selectedMissing
      ? [
        "The platform package was not installed. Optional dependencies may have been omitted or the install may be incomplete.",
        "Reinstall @ionify/ionify without --omit=optional / --no-optional.",
      ]
      : ["The selected package exists, but Node could not load its native addon."];
    const error = new Error([
      `[Ionify] Failed to load the native binding for ${target}.`,
      `Selected package: ${packageName}`,
      ...guidance,
      `Original Node error: ${selectedError?.name ?? "Error"}: ${selectedError?.message ?? selectedError}`,
    ].join("\n"));
    error.name = "IonifyNativeBindingError";
    error.code = selectedMissing ? "IONIFY_NATIVE_PACKAGE_MISSING" : "IONIFY_NATIVE_DLOPEN_FAILED";
    error.cause = selectedError;
    throw error;
  }
}

const native = resolveNativeBinding();

function stablePluginName(plugin) {
  if (!plugin || typeof plugin !== "function") return "unknown";
  if (typeof plugin.postcssPlugin === "string" && plugin.postcssPlugin.length) return plugin.postcssPlugin;
  if (typeof plugin.name === "string" && plugin.name.length) return plugin.name;
  return "anonymous";
}

function nowMs() {
  return Number(process.hrtime.bigint()) / 1e6;
}

function addTiming(timings, label, ms) {
  if (!Number.isFinite(ms) || ms <= 0) return;
  timings.set(label, (timings.get(label) || 0) + ms);
}

function labelPostcssPlugin(plugin, index) {
  if (plugin && typeof plugin.postcssPlugin === "string" && plugin.postcssPlugin.length) return plugin.postcssPlugin;
  if (plugin && typeof plugin.name === "string" && plugin.name.length) return plugin.name;
  return `postcss-plugin-${index}`;
}

function timeMaybePromise(timings, label, started, value) {
  if (value && typeof value.then === "function") {
    return value.finally(() => addTiming(timings, label, nowMs() - started));
  }
  addTiming(timings, label, nowMs() - started);
  return value;
}

function wrapPostcssVisitorObject(visitor, label, timings) {
  if (!visitor || typeof visitor !== "object") return visitor;
  const out = Array.isArray(visitor) ? [...visitor] : { ...visitor };
  for (const key of Object.keys(out)) {
    if (key === "postcssPlugin") continue;
    const value = out[key];
    if (typeof value === "function") {
      out[key] = function timedPostcssVisitor(...args) {
        const started = nowMs();
        const result = value.apply(this, args);
        if (key === "prepare" && result && typeof result === "object" && typeof result.then !== "function") {
          addTiming(timings, label, nowMs() - started);
          return wrapPostcssVisitorObject(result, label, timings);
        }
        if (key === "prepare" && result && typeof result.then === "function") {
          return result.then((prepared) => {
            addTiming(timings, label, nowMs() - started);
            return wrapPostcssVisitorObject(prepared, label, timings);
          });
        }
        return timeMaybePromise(timings, label, started, result);
      };
    } else if (value && typeof value === "object") {
      out[key] = wrapPostcssVisitorObject(value, label, timings);
    }
  }
  return out;
}

function wrapPostcssPluginsForTiming(plugins, timings) {
  return plugins.map((plugin, index) => {
    const label = labelPostcssPlugin(plugin, index);
    if (typeof plugin === "function") {
      const wrapped = function timedPostcssPlugin(...args) {
        const started = nowMs();
        const result = plugin.apply(this, args);
        if (result && typeof result === "object" && typeof result.then !== "function") {
          addTiming(timings, label, nowMs() - started);
          return wrapPostcssVisitorObject(result, label, timings);
        }
        if (result && typeof result.then === "function") {
          return result.then((prepared) => {
            addTiming(timings, label, nowMs() - started);
            return wrapPostcssVisitorObject(prepared, label, timings);
          });
        }
        return timeMaybePromise(timings, label, started, result);
      };
      Object.assign(wrapped, plugin);
      return wrapped;
    }
    return wrapPostcssVisitorObject(plugin, label, timings);
  });
}

function classifyPostcssPluginTimings(timings) {
  const out = {
    tailwindPluginMs: 0,
    autoprefixerPluginMs: 0,
    rtlcssPluginMs: 0,
    otherPostcssPluginMs: 0,
  };
  for (const [label, ms] of Object.entries(timings)) {
    const normalized = label.toLowerCase();
    if (normalized.includes("tailwind")) out.tailwindPluginMs += ms;
    else if (normalized.includes("autoprefixer") || normalized === "plugin") out.autoprefixerPluginMs += ms;
    else if (normalized.includes("rtlcss")) out.rtlcssPluginMs += ms;
    else out.otherPostcssPluginMs += ms;
  }
  return out;
}

function sortObjectKeys(value) {
  if (!value || typeof value !== "object") return value;
  const out = {};
  for (const key of Object.keys(value).sort()) {
    out[key] = value[key];
  }
  return out;
}

function resolveCssSpecifier(spec, filePath, rootDir) {
  const trimmed = String(spec || "").trim();
  if (!trimmed) return null;
  if (/^(data:|https?:|\/\/)/i.test(trimmed)) return null;
  if (trimmed.startsWith("/")) {
    return path.resolve(rootDir, "." + trimmed);
  }
  if (trimmed.startsWith("@/")) return path.resolve(rootDir, "src", trimmed.slice(2));
  if (trimmed.startsWith(".") || trimmed.startsWith("..")) return path.resolve(path.dirname(filePath), trimmed);
  const specifier = trimmed.startsWith("~") ? trimmed.slice(1) : trimmed;
  try {
    return createRequire(filePath).resolve(specifier);
  } catch {
    return path.resolve(path.dirname(filePath), trimmed);
  }
}

function discoverUrlDeps(css, filePath, rootDir) {
  const deps = [];
  const seen = new Set();
  const urlRe = /url\(\s*(?:'([^']+)'|"([^"]+)"|([^'"\s)]+))\s*\)/gi;
  let match;
  while ((match = urlRe.exec(css))) {
    const spec = (match[1] || match[2] || match[3] || "").trim();
    const resolved = resolveCssSpecifier(spec, filePath, rootDir);
    if (!resolved) continue;
    const norm = resolved.replace(/\\+/g, "/");
    if (seen.has(norm)) continue;
    seen.add(norm);
    deps.push(resolved);
  }
  return deps;
}

const POSTCSS_DIR_DEPENDENCY_MAX_FILES = 5000;

function normalizeDependencyPath(depPath, rootDir, fromFile) {
  const value = String(depPath || "").trim();
  if (!value) return null;
  if (/^(?:data:|https?:|\/\/)/i.test(value)) return null;
  return path.isAbsolute(value) ? path.resolve(value) : path.resolve(path.dirname(fromFile) || rootDir, value);
}

// The one directory-dependency glob dialect (shared with css-cas-proof.ts).
const { cssDirDependencyGlobRegExp } = require("./css-dir-glob.cjs");
const {
  observeEnvironmentAsync,
  rawEnvironment,
  mergeEnvironmentReads,
  compilerPackages,
} = require("./environment-observation.cjs");
const { UNOBSERVED_DIR_GLOB, createPreprocessorResolution } = require("./preprocessor-resolution.cjs");
const { observedCssModuleLoader, assertComposedClassesDefined } = require("./css-modules-loader.cjs");
const { installTailwind4Direct } = require("./tailwind4-direct.cjs").createTailwind4Direct({
  fs,
  path,
  createRequire,
  pathToFileURL,
  cssDirDependencyGlobRegExp,
});
const { lessResolutionDeps, lessResolutionObserver, sassResolutionDeps, sassResolutionObserver } =
  createPreprocessorResolution(path, fileURLToPath);
const globToRegExp = (glob) => cssDirDependencyGlobRegExp(String(glob || "**/*"));

function expandDirectoryDependency(dir, glob) {
  const deps = [];
  const root = path.resolve(dir);
  if (!fs.existsSync(root)) return deps;
  const stat = fs.statSync(root);
  if (!stat.isDirectory()) return stat.isFile() ? [root] : deps;
  const re = globToRegExp(glob || "**/*");
  // `prefix` is `current` relative to the walked root, with its trailing separator (no path.relative per file).
  const visit = (current, prefix) => {
    if (deps.length >= POSTCSS_DIR_DEPENDENCY_MAX_FILES) return;
    let entries;
    try {
      entries = fs.readdirSync(current, { withFileTypes: true });
    } catch {
      return;
    }
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      if (deps.length >= POSTCSS_DIR_DEPENDENCY_MAX_FILES) return;
      if (entry.name === "node_modules" || entry.name === ".git" || entry.name === ".ionify" || entry.name === "dist") {
        continue;
      }
      const abs = path.join(current, entry.name);
      if (entry.isDirectory()) {
        visit(abs, `${prefix}${entry.name}/`);
        continue;
      }
      if (!entry.isFile()) continue;
      if (re.test(`${prefix}${entry.name}`.replace(/\\+/g, "/"))) deps.push(abs);
    }
  };
  visit(root, "");
  return deps;
}

// ── T4 (0.1.39 closure): Tailwind 4 and the engine's own directories ────────────────────────────────────────
// Twin of src/core/tailwind4-sources.ts (this file cannot import it). Same rules; the compile-level cases of
// tests/css-tailwind4-engine-sources.test.ts run css.ts and its build-level cases run this worker.
const TAILWIND4_POSTCSS_PLUGIN = "@tailwindcss/postcss";
const ENGINE_STATE_SOURCE_MESSAGE = "ionify-engine-state-source";
const tailwind4CompilerMemo = new Map();

function pathAtOrInside(candidate, dir) {
  const rel = path.relative(dir, candidate);
  return rel === "" || (!rel.startsWith("..") && !path.isAbsolute(rel));
}

function engineStateDir(rootDir) {
  const fromEnv = rawEnvironment().IONIFY_STATE_DIR;
  return path.resolve(fromEnv && fromEnv.length > 0 ? fromEnv : path.join(rootDir, ".ionify"));
}

function engineOutDir(rootDir) {
  const fromEnv = rawEnvironment().IONIFY_OUT_DIR;
  return path.resolve(fromEnv && fromEnv.length > 0 ? fromEnv : path.join(rootDir, "dist"));
}

// The state directory as the dependency intake compares it; empty when the compile reported that the
// stylesheet names a source inside it.
function unrecordedStateDirs(messages, rootDir) {
  if ((messages || []).some((message) => message && message.type === ENGINE_STATE_SOURCE_MESSAGE)) return [];
  const dir = engineStateDir(rootDir);
  let real = dir;
  try {
    real = fs.realpathSync(dir);
  } catch {
    real = dir;
  }
  return real === dir ? [dir] : [dir, real];
}

function tailwind4Compiler(rootDir) {
  const key = path.resolve(rootDir);
  if (tailwind4CompilerMemo.has(key)) return tailwind4CompilerMemo.get(key) || null;
  let found = null;
  try {
    const entry = createRequire(path.join(key, "package.json")).resolve(TAILWIND4_POSTCSS_PLUGIN);
    let dir = path.dirname(entry);
    for (let depth = 0; depth < 8; depth++) {
      const pkgPath = path.join(dir, "package.json");
      if (fs.existsSync(pkgPath)) {
        const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
        if (pkg && pkg.name === TAILWIND4_POSTCSS_PLUGIN && typeof pkg.version === "string") {
          const match = /^(\d+)\.(\d+)\.(\d+)(-)?/.exec(pkg.version);
          if (match) {
            const major = Number(match[1]);
            const minor = Number(match[2]);
            found = { version: pkg.version, negatedSources: !match[4] && (major > 4 || (major === 4 && minor >= 1)) };
          }
          break;
        }
      }
      const parent = path.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  } catch {
    found = null;
  }
  tailwind4CompilerMemo.set(key, found);
  return found;
}

// C-A2-F1: twin of src/core/output-lease-name.ts (outputLeaseFileForScan) and of engineLeaseFileInside in
// tailwind4-sources.ts. tests/css-tailwind4-engine-sources.test.ts checks that both spell the same file.
const OUTPUT_LEASE_SUFFIX = ".ionify-output.lease";

function lstatExists(candidate) {
  try {
    fs.lstatSync(candidate);
    return true;
  } catch {
    return false;
  }
}

function outputLeaseFileForScan(outDirAbs) {
  const abs = path.resolve(outDirAbs);
  let present = true;
  try {
    fs.lstatSync(abs);
  } catch (err) {
    if (!err || err.code !== "ENOENT") return null;
    present = false;
  }
  let canonical;
  if (present) {
    try {
      canonical = fs.realpathSync.native(abs);
    } catch {
      return null;
    }
  } else {
    const rest = [path.basename(abs)];
    let ancestor = path.dirname(abs);
    for (;;) {
      try {
        const real = fs.realpathSync.native(ancestor);
        if (!fs.statSync(real).isDirectory()) return null;
        canonical = path.join(real, ...rest);
        break;
      } catch (err) {
        if (!err || err.code !== "ENOENT") return null;
        if (lstatExists(ancestor)) return null;
        const parent = path.dirname(ancestor);
        if (parent === ancestor) return null;
        rest.unshift(path.basename(ancestor));
        ancestor = parent;
      }
    }
  }
  if (path.dirname(canonical) === canonical) return null;
  return path.join(path.dirname(canonical), `.${path.basename(canonical)}${OUTPUT_LEASE_SUFFIX}`);
}

function engineLeaseFileInside(root, outDir) {
  const lease = outputLeaseFileForScan(outDir);
  if (!lease) return null;
  const strictly = (candidate, dir) => candidate !== dir && pathAtOrInside(candidate, dir);
  if (strictly(lease, root)) return lease;
  let realRoot = root;
  try {
    realRoot = fs.realpathSync.native(root);
  } catch {
    return null;
  }
  return realRoot !== root && strictly(lease, realRoot) ? path.join(root, path.relative(realRoot, lease)) : null;
}

function tailwind4SourcePolicy(rootDir) {
  const compiler = tailwind4Compiler(rootDir);
  if (!compiler || !compiler.negatedSources) return null;
  const root = path.resolve(rootDir);
  const strictlyInside = (dir) => {
    const abs = path.resolve(dir);
    return abs !== root && pathAtOrInside(abs, root) ? abs : null;
  };
  return {
    stateDir: strictlyInside(engineStateDir(rootDir)),
    outDir: strictlyInside(engineOutDir(rootDir)),
    leaseFile: engineLeaseFileInside(root, engineOutDir(rootDir)),
  };
}

const TAILWIND4_QUOTED = /(["'])((?:\\.|(?!\1).)*)\1/;

function tailwind4ImportSpecifier(params) {
  const text = params.trim();
  const url = /^url\(\s*(?:(["'])((?:\\.|(?!\1).)*)\1|([^)\s]+))\s*\)/i.exec(text);
  if (url) return url[2] || url[3] || null;
  const quoted = /^(["'])((?:\\.|(?!\1).)*)\1/.exec(text);
  return quoted ? quoted[2] : null;
}

function tailwind4ImportedFile(spec, fileDir) {
  if (spec.startsWith("//") || (/^[a-z][a-z0-9+.-]*:/i.test(spec) && !path.isAbsolute(spec))) return null;
  const candidate = path.resolve(fileDir, spec);
  try {
    return fs.statSync(candidate).isFile() ? candidate : null;
  } catch {
    return null;
  }
}

// Whether the stylesheet, or a stylesheet it imports by path, names `dir` or a place inside it as a source.
function explicitSourceInside(root, fileDir, dir, postcssApi, seen = new Set(), depth = 0) {
  let hit = false;
  const imports = [];
  root.walkAtRules((node) => {
    if (hit) return false;
    const name = String(node.name || "").toLowerCase();
    const params = String(node.params || "").trim();
    if (name === "source") {
      if (/^not\b/i.test(params) || /^inline\(/i.test(params)) return undefined;
      const spec = TAILWIND4_QUOTED.exec(params);
      if (spec) {
        const at = spec[2].search(/[*?{[]/);
        if (pathAtOrInside(path.resolve(fileDir, at === -1 ? spec[2] : spec[2].slice(0, at)), dir)) hit = true;
      }
      return undefined;
    }
    if (name === "import" || name === "reference" || name === "tailwind") {
      const sourceRoot = /source\(\s*(["'])((?:\\.|(?!\1).)*)\1\s*\)/i.exec(params);
      if (sourceRoot && pathAtOrInside(path.resolve(fileDir, sourceRoot[2]), dir)) {
        hit = true;
        return undefined;
      }
      if (name !== "tailwind") {
        const spec = tailwind4ImportSpecifier(params);
        if (spec) imports.push(spec);
      }
    }
    return undefined;
  });
  if (hit) return true;
  if (depth >= 16) return false;
  for (const spec of imports) {
    const file = tailwind4ImportedFile(spec, fileDir);
    if (!file || seen.has(file)) continue;
    seen.add(file);
    let imported;
    try {
      imported = postcssApi.parse(fs.readFileSync(file, "utf8"), { from: file });
    } catch {
      continue;
    }
    if (explicitSourceInside(imported, path.dirname(file), dir, postcssApi, seen, depth + 1)) return true;
  }
  return false;
}

function tailwind4SourcePlugins(policy) {
  const supplied = new WeakSet();
  let first = null;
  let firstHadBefore = false;
  let firstBefore;
  return {
    supply: {
      postcssPlugin: "ionify-tailwind4-sources",
      Once(root, helpers) {
        const from = helpers && helpers.result && helpers.result.opts ? helpers.result.opts.from : null;
        if (typeof from !== "string" || from.length === 0) return;
        const fileDir = path.dirname(path.resolve(from));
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
        first = root.first || null;
        firstHadBefore = !!first && Object.prototype.hasOwnProperty.call(first.raws, "before");
        firstBefore = first ? first.raws.before : undefined;
        for (const dir of dirs.reverse()) {
          let rel = path.relative(fileDir, dir).replace(/\\+/g, "/");
          if (rel === "") rel = ".";
          else if (rel !== ".." && !rel.startsWith("../")) rel = `./${rel}`;
          const node = new helpers.AtRule({ name: "source", params: `not ${JSON.stringify(rel)}` });
          supplied.add(node);
          root.prepend(node);
        }
      },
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
      },
    },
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

// The CSS the Tailwind 4 compiler of `pipeline` is handed (twin of tailwind4-sources.ts observeTailwind4Input).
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
    },
  });
  return observed;
}

// Surrounds the Tailwind 4 compiler of `pipeline` with the supplied-source plugins. A plugin given as a creator
// carries no name, so creators are instantiated first, as PostCSS itself does when it builds the processor.
function applyTailwind4SourcePolicy(pipeline, rootDir) {
  const policy = tailwind4SourcePolicy(rootDir);
  if (!policy || (!policy.stateDir && !policy.outDir && !policy.leaseFile)) return false;
  instantiateCreators(pipeline);
  const at = pipeline.findIndex(isTailwind4Plugin);
  if (at === -1) return false;
  const { supply, withdraw } = tailwind4SourcePlugins(policy);
  pipeline.splice(at, 1, supply, pipeline[at], withdraw);
  return true;
}

// Twin of css.ts cssDirDependencyOf.
function cssDirDependencyOf(dir, msg) {
  return {
    dir,
    glob: typeof msg.glob === "string" ? msg.glob : null,
    ...(msg.plugin === TAILWIND4_POSTCSS_PLUGIN ? { tailwind4: true } : {}),
  };
}

// D9 (discovery): `dirDeps` (optional) receives each directory dependency {dir, glob}; the build
// proves its membership in the CSS dep proof (css-cas-proof.ts). Twin of css.ts.
function collectPostcssMessageDeps(messages, rootDir, filePath, tailwindGraphFiles = null, dirDeps = null, provenance = null) {
  const deps = [];
  const seen = new Set();
  // T4: a dependency inside the engine state directory is not a stylesheet proof, unless the stylesheet itself
  // names a source there. Twin of css.ts.
  const stateDirs = unrecordedStateDirs(messages, rootDir);
  // Every caller passes a resolved path, so on POSIX a prefix decides (twin of css.ts).
  const inEngineState = (target) =>
    stateDirs.some((dir) =>
      path.sep === "/" ? target === dir || target.startsWith(`${dir}/`) : pathAtOrInside(path.resolve(target), dir),
    );
  // P12: which plugin, and which message kind, reported each dependency (twin of css.ts).
  const add = (depPath, plugin, kind = "dependency") => {
    if (!depPath) return;
    const normalized = path.resolve(depPath).replace(/\\+/g, "/");
    if (inEngineState(normalized)) return;
    if (provenance) {
      const reporter = kind === "dependency" && typeof plugin === "string" ? plugin : `other:${kind}`;
      const known = provenance.get(normalized);
      if (known) known.add(reporter);
      else provenance.set(normalized, new Set([reporter]));
    }
    if (plugin === "tailwindcss" && tailwindGraphFiles && tailwindGraphFiles.has(normalized)) return;
    if (seen.has(normalized)) return;
    seen.add(normalized);
    deps.push(depPath);
  };

  for (const message of messages || []) {
    const msg = message;
    if (!msg || typeof msg !== "object") continue;
    if (
      (msg.type === "dependency" || msg.type === "build-dependency" || msg.type === "missing-dependency") &&
      typeof msg.file === "string"
    ) {
      add(normalizeDependencyPath(msg.file, rootDir, filePath), msg.plugin, msg.type);
      continue;
    }
    if (msg.type === "dir-dependency" && typeof msg.dir === "string") {
      const baseDir = normalizeDependencyPath(msg.dir, rootDir, filePath);
      if (!baseDir || inEngineState(baseDir)) continue;
      if (dirDeps) dirDeps.push(cssDirDependencyOf(baseDir, msg));
      if (msg.exact === true) continue; // tailwind4-direct.cjs: the scanned files are reported by name
      for (const dep of expandDirectoryDependency(baseDir, typeof msg.glob === "string" ? msg.glob : null)) {
        add(dep, msg.plugin);
      }
      continue;
    }
    if (msg.type === "context-dependency") {
      const raw = typeof msg.dir === "string" ? msg.dir : typeof msg.file === "string" ? msg.file : null;
      const dep = raw ? normalizeDependencyPath(raw, rootDir, filePath) : null;
      if (!dep || inEngineState(dep)) continue;
      if (fs.existsSync(dep) && fs.statSync(dep).isDirectory()) {
        if (dirDeps) dirDeps.push(cssDirDependencyOf(dep, msg));
        for (const child of expandDirectoryDependency(dep, typeof msg.glob === "string" ? msg.glob : null)) {
          add(child, msg.plugin);
        }
      } else {
        add(dep, msg.plugin);
      }
    }
  }

  // No directory named: the detection root holds no subdirectory; its listing is the membership (twin of css.ts).
  const tailwind4Files = [...(provenance || [])].some(([, reporters]) => reporters.has(TAILWIND4_POSTCSS_PLUGIN));
  if (tailwind4Files && dirDeps && !dirDeps.some((dependency) => dependency.tailwind4)) {
    dirDeps.push({ dir: process.cwd(), glob: "*", tailwind4: true });
  }

  return deps;
}

// ── Preprocessor pre-pass (mirror of src/core/loaders/css.ts — unified dev/build/worker, §8) ──
const CSS_LIKE_EXTENSIONS = [".css", ".scss", ".sass", ".less", ".styl"];
function isCssLikeExt(ext) {
  return CSS_LIKE_EXTENSIONS.includes(String(ext || "").toLowerCase());
}
function detectPreprocessorLang(filePath) {
  const ext = path.extname(String(filePath).split("?")[0].split("#")[0]).toLowerCase();
  if (ext === ".scss") return "scss";
  if (ext === ".sass") return "sass";
  if (ext === ".less") return "less";
  if (ext === ".styl" || ext === ".stylus") return "styl";
  return null;
}
let cachedPreprocessorOptions;
function getPreprocessorOptions() {
  if (cachedPreprocessorOptions !== undefined) return cachedPreprocessorOptions;
  try {
    const raw = process.env.IONIFY_CSS_PREPROCESSOR_OPTIONS;
    cachedPreprocessorOptions = raw ? JSON.parse(raw) : {};
  } catch {
    cachedPreprocessorOptions = {};
  }
  return cachedPreprocessorOptions;
}
function loadProjectPreprocessor(name, rootDir, fromFile) {
  for (const base of [fromFile, path.join(rootDir, "package.json")]) {
    try {
      const req = createRequire(base);
      req.resolve(name);
      return req(name);
    } catch {
      /* try next base */
    }
  }
  try {
    return require(name);
  } catch {
    return null;
  }
}
async function runPreprocessor(code, filePath, rootDir, lang, options) {
  const deps = [];
  if (lang === "scss" || lang === "sass") {
    const sass = loadProjectPreprocessor("sass", rootDir, filePath);
    if (!sass) {
      throw new Error(
        `[ionify:css] "${path.basename(filePath)}" requires the "sass" package — install it in your project: pnpm add -D sass`,
      );
    }
    const langOpts = (options && (options[lang] || options.scss)) || {};
    const loadPaths = Array.isArray(langOpts.loadPaths)
      ? langOpts.loadPaths
      : [path.dirname(filePath), rootDir, path.join(rootDir, "node_modules")];
    const userImporters = Array.isArray(langOpts.importers) ? langOpts.importers : [];
    const observer = sassResolutionObserver();
    const result = sass.compileString(code, {
      syntax: lang === "sass" ? "indented" : "scss",
      url: pathToFileURL(filePath),
      ...langOpts,
      loadPaths,
      importers: [observer.importer, ...userImporters],
    });
    const loadedFiles = [];
    for (const u of result.loadedUrls || []) {
      try {
        const p = fileURLToPath(u);
        if (p) loadedFiles.push(p);
        if (p && p !== filePath) deps.push(p);
      } catch {
        /* non-file URL — ignore */
      }
    }
    const resolution = sassResolutionDeps({
      misses: observer.misses,
      loadedFiles,
      loadPaths,
      userImporters: userImporters.length > 0 || langOpts.importer != null,
    });
    return {
      css: result.css,
      deps,
      version: `sass:${String(sass.info || "").split("\t")[1] || ""}`,
      absentDeps: resolution.deps.filter((p) => p !== filePath),
      unobserved: resolution.unobserved,
    };
  }
  if (lang === "less") {
    const less = loadProjectPreprocessor("less", rootDir, filePath);
    if (!less) {
      throw new Error(
        `[ionify:css] "${path.basename(filePath)}" requires the "less" package — install it in your project: pnpm add -D less`,
      );
    }
    const langOpts = (options && options.less) || {};
    const paths = Array.isArray(langOpts.paths) ? langOpts.paths : [path.dirname(filePath), rootDir];
    const observer = lessResolutionObserver();
    const result = await less.render(code, {
      filename: filePath,
      ...langOpts,
      paths,
      plugins: [observer.plugin, ...(Array.isArray(langOpts.plugins) ? langOpts.plugins : [])],
    });
    const loadedFiles = [];
    for (const p of result.imports || []) {
      if (p) loadedFiles.push(p);
      if (p && p !== filePath) deps.push(p);
    }
    const resolution = lessResolutionDeps({
      requests: observer.requests,
      loadedFiles,
      paths,
      prefixes: langOpts.prefixes,
      otherFileManagers: observer.otherFileManagers(),
    });
    const version = less.version && less.version.join ? less.version.join(".") : String(less.version || "");
    return {
      css: result.css,
      deps,
      version: `less:${version}`,
      absentDeps: resolution.deps.filter((p) => p !== filePath),
      unobserved: resolution.unobserved,
    };
  }
  throw new Error(
    `[ionify:css] Stylus (.styl) is not yet wired into Ionify's preprocessor pre-pass — Sass/SCSS and Less are supported. (Native-Rust + Stylus are future-planned: css-pipeline-contract §8.)`,
  );
}

function computePipelineHash({ rootDir, modules, modulesOptions, plugins, options, configFile, preprocessor }) {
  const pluginNames = Array.isArray(plugins) ? plugins.map(stablePluginName).filter(Boolean).sort() : [];
  let configFileHash = null;
  let configFileId = null;
  if (configFile && fs.existsSync(configFile)) {
    try {
      const raw = fs.readFileSync(configFile);
      configFileHash = crypto.createHash("sha256").update(raw).digest("hex");
      const abs = path.resolve(configFile);
      const rel = path.relative(rootDir, abs).replace(/\\+/g, "/");
      configFileId = rel && !rel.startsWith("../") ? rel : path.basename(abs);
    } catch {
      configFileHash = null;
    }
  }

  const normalizedOptions = {
    map: options?.map ?? null,
  };
  const normalizedModules =
    modules && modulesOptions
      ? {
          localsConvention: typeof modulesOptions.localsConvention === "string" ? modulesOptions.localsConvention : null,
          generateScopedName:
            typeof modulesOptions.generateScopedName === "string"
              ? modulesOptions.generateScopedName
              : typeof modulesOptions.generateScopedName === "function"
                ? "function"
                : null,
        }
      : null;

  const payloadObj = {
    schema: "ionify:css-pipeline:v1",
    configFile: configFileId,
    configFileHash,
    pluginNames,
    options: normalizedOptions,
    modules: modules ? 1 : 0,
    modulesOptions: normalizedModules,
  };
  // Fold preprocessor identity for preprocessed files only (mirror of css.ts — keeps plain `.css`
  // hashes unchanged and dev↔build CAS sharing intact). css-pipeline-contract §8.
  if (preprocessor) {
    let optionsTag = null;
    try {
      optionsTag = preprocessor.options ? JSON.stringify(preprocessor.options) : null;
    } catch {
      optionsTag = "<unserializable>";
    }
    payloadObj.preprocessor = { lang: preprocessor.lang, version: preprocessor.version, options: optionsTag };
  }
  return crypto.createHash("sha256").update(JSON.stringify(payloadObj)).digest("hex");
}

function emptyTailwindGraphContentProfile(fallbackReason) {
  return {
    attempted: false,
    enabled: false,
    ms: 0,
    files: 0,
    plugins: 0,
    configPath: null,
    fallbackReason,
  };
}

function findTailwindConfigPath(rootDir) {
  const candidates = [
    "tailwind.config.js",
    "tailwind.config.cjs",
    "tailwind.config.mjs",
    "tailwind.config.ts",
    "tailwind.config.cts",
    "tailwind.config.mts",
  ];
  for (const candidate of candidates) {
    const abs = path.join(rootDir, candidate);
    if (fs.existsSync(abs)) return abs;
  }
  return null;
}

// <cssa-tailwind-detection> — twin of css-demand-tailwind.ts (readRawPostcssPlugins,
// tailwindConfigDeclaration, classifyTailwindPostcssPlugins). One vector set runs through
// both copies (tests/css-tailwind-detection.test.ts); keep them identical in behavior.
// Self-contained: uses only fs, path and createRequire.
function readRawPostcssPlugins(configFile) {
  if (!configFile) return { state: "none" };
  const base = path.basename(configFile);
  const ext = path.extname(base);
  let config;
  try {
    if (base === "package.json") {
      config = JSON.parse(fs.readFileSync(configFile, "utf8")).postcss;
    } else if (ext === ".json" || base === ".postcssrc") {
      config = JSON.parse(fs.readFileSync(configFile, "utf8"));
    } else if (ext === ".mjs" || (ext === ".js" && nearestPackageType(configFile) === "module")) {
      return { state: "unavailable", reason: "esm-config" };
    } else if (ext === ".js" || ext === ".cjs") {
      const req = createRequire(configFile);
      delete req.cache[req.resolve(configFile)];
      const loaded = req(configFile);
      config = loaded && (loaded.__esModule || Object.prototype.hasOwnProperty.call(loaded, "default")) && loaded.default !== undefined
        ? loaded.default
        : loaded;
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
  const plugins = config && typeof config === "object" ? config.plugins : undefined;
  if (Array.isArray(plugins)) return { state: "array" };
  if (plugins === undefined || plugins === null) return { state: "object", plugins: {}, keys: [] };
  if (typeof plugins !== "object") return { state: "unavailable", reason: "plugins-not-object" };
  return { state: "object", plugins, keys: Object.keys(plugins).filter((key) => key && plugins[key] !== false) };
}

function nearestPackageType(file) {
  let dir = path.dirname(file);
  while (true) {
    try {
      return String(JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8")).type ?? "commonjs");
    } catch {
      // no readable package.json here
    }
    const parent = path.dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
}

function tailwindResolveConfigPath(rootDir) {
  try {
    const req = createRequire(path.join(rootDir, "package.json"));
    const lib = path.dirname(req.resolve("tailwindcss"));
    let modPath = null;
    for (const candidate of [path.join(lib, "util", "resolveConfigPath.js"), path.join(lib, "lib", "util", "resolveConfigPath.js")]) {
      try {
        modPath = req.resolve(candidate);
        break;
      } catch {
        // try the next layout
      }
    }
    if (!modPath) return null;
    const mod = req(modPath);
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
  if (options === null || options === undefined || (typeof options === "object" && Object.keys(options).length === 0)) {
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

function isTailwindPluginFactory(plugin) {
  if (typeof plugin !== "function") return false;
  if (plugin.name === "tailwindcss" && plugin.postcss === true) return true;
  const source = typeof plugin.toString === "function" ? plugin.toString() : "";
  return plugin.postcss === true && source.includes('postcssPlugin: "tailwindcss"');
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

function classifyTailwindPipeline(rootDir, plugins, configFile) {
  const raw = readRawPostcssPlugins(configFile);
  const classified = classifyTailwindPostcssPlugins(plugins, raw, tailwindConfigDeclaration(rootDir, raw));
  if (classified.reason !== null || classified.indexes.length === 0) return classified;
  // Owner ruling 2026-11-18 (css.ts twin): graph content only on an admitted capability fingerprint.
  const unadmitted = tailwind3PipelineAdmissionReason(rootDir);
  return unadmitted === null ? classified : { indexes: [], configPath: null, reason: unadmitted };
}
// </cssa-tailwind-detection>

// <cssa-tailwind3-capability> — twin of src/core/loaders/tailwind3-capability.ts (same table, same
// algorithm; tests/css-tailwind3-capability.test.ts asserts both agree).
const TAILWIND3_CAPABILITY_ROOTS = [
  "lib/lib/load-config.js",
  "lib/lib/getModuleDependencies.js",
  "resolveConfig.js",
  "lib/lib/setupContextUtils.js",
  "lib/lib/generateRules.js",
  "lib/lib/defaultExtractor.js",
  "lib/lib/content.js",
  "lib/util/resolveConfigPath.js",
  "lib/lib/expandTailwindAtRules.js",
];
const TAILWIND3_ADMITTED_FINGERPRINTS = {
  "4b7c38e4e8d64f7617a958bd678c7cd2de342401a3b428c0f6e69cc36d46642a": ["3.4.18"],
  "b072943c3f0df9968ce0cb689bcb4209c27cd325191a11a0725a8523413c86ee": ["3.4.19"],
  "ffaded925465c491386b9cd98aa02f26066946c022f6da521269b90659373158": ["3.4.17"],
  "e34d80cbc678af6ecbb71096c4c01b79ad00361d08943b5cd02d6f50c67b6afa": ["3.4.16"],
  "b218bf41b757d3ea2921287ee22b9aadb442bb12db0d89b02b624ce6d37403c5": ["3.4.15"],
};
const FAST_GLOB_ADMITTED_FINGERPRINTS = {
  "05bf523a1f2a57d8a9500889740049fcdb37694cbde3a2ff11f76854e8b8c8cd": ["3.3.3"],
};
const CAPABILITY_RELATIVE_REQUIRE = /require\(\s*["'](\.{1,2}\/[^"']+)["']\s*\)/g;
const capabilitySha256 = (data) => crypto.createHash("sha256").update(data).digest("hex");

function capabilityResolveRelative(fromFile, specifier) {
  const base = path.resolve(path.dirname(fromFile), specifier);
  for (const candidate of [base, `${base}.js`, `${base}.json`, path.join(base, "index.js")]) {
    try {
      if (fs.statSync(candidate).isFile()) return candidate;
    } catch {
      // next candidate
    }
  }
  return null;
}

function tailwind3CapabilityModules(packageDir, roots = TAILWIND3_CAPABILITY_ROOTS) {
  const pkg = path.resolve(packageDir);
  const out = {};
  const queue = [];
  for (const root of roots) {
    const file = path.join(pkg, root);
    try {
      if (!fs.statSync(file).isFile()) return null;
    } catch {
      return null;
    }
    queue.push(file);
  }
  while (queue.length > 0) {
    const file = queue.pop();
    const rel = path.relative(pkg, file).split(path.sep).join("/");
    if (Object.prototype.hasOwnProperty.call(out, rel)) continue;
    if (rel.startsWith("../")) return null;
    const bytes = fs.readFileSync(file);
    out[rel] = capabilitySha256(bytes);
    if (!file.endsWith(".js")) continue;
    for (const match of bytes.toString("utf8").matchAll(CAPABILITY_RELATIVE_REQUIRE)) {
      const target = capabilityResolveRelative(file, match[1]);
      if (!target) return null;
      queue.push(target);
    }
  }
  return out;
}

function capabilityDigest(modules) {
  return capabilitySha256(
    Object.keys(modules)
      .sort()
      .map((rel) => `${rel}\0${modules[rel]}`)
      .join("\n"),
  );
}

function fastGlobCapabilityModules(packageDir) {
  const pkg = path.resolve(packageDir);
  const files = {};
  const walk = (dir) => {
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return false;
    }
    for (const entry of entries) {
      const abs = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!walk(abs)) return false;
      } else if (entry.isFile() && entry.name.endsWith(".js")) {
        files[path.relative(pkg, abs).split(path.sep).join("/")] = capabilitySha256(fs.readFileSync(abs));
      }
    }
    return true;
  };
  if (!walk(path.join(pkg, "out")) || Object.keys(files).length === 0) return null;
  return files;
}

const tailwind3AdmissionByPackage = new Map();

function tailwind3CapabilityAdmission(tailwindPackageDir) {
  let pkg;
  try {
    pkg = fs.realpathSync(path.resolve(tailwindPackageDir));
  } catch {
    pkg = path.resolve(tailwindPackageDir);
  }
  const cached = tailwind3AdmissionByPackage.get(pkg);
  if (cached) return cached;
  let result;
  const modules = tailwind3CapabilityModules(pkg);
  if (!modules) {
    result = { admitted: false, fingerprint: null, fastGlob: null, reason: "tailwind3-capability-layout" };
  } else {
    const fingerprint = capabilityDigest(modules);
    let fastGlobDir = null;
    try {
      fastGlobDir = path.dirname(createRequire(path.join(pkg, "package.json")).resolve("fast-glob/package.json"));
    } catch {
      fastGlobDir = null;
    }
    const fastGlobModules = fastGlobDir ? fastGlobCapabilityModules(fastGlobDir) : null;
    const fastGlob = fastGlobModules ? capabilityDigest(fastGlobModules) : null;
    if (!Object.prototype.hasOwnProperty.call(TAILWIND3_ADMITTED_FINGERPRINTS, fingerprint)) {
      result = { admitted: false, fingerprint, fastGlob, reason: `tailwind3-capability-unadmitted:${fingerprint.slice(0, 12)}` };
    } else if (!fastGlob || !Object.prototype.hasOwnProperty.call(FAST_GLOB_ADMITTED_FINGERPRINTS, fastGlob)) {
      result = { admitted: false, fingerprint, fastGlob, reason: `fast-glob-capability-unadmitted:${fastGlob ? fastGlob.slice(0, 12) : "missing"}` };
    } else {
      result = { admitted: true, fingerprint, fastGlob, reason: null };
    }
  }
  tailwind3AdmissionByPackage.set(pkg, result);
  return result;
}

function tailwind3PipelineAdmissionReason(rootDir) {
  let packageDir;
  try {
    packageDir = path.dirname(createRequire(path.join(path.resolve(rootDir), "package.json")).resolve("tailwindcss/package.json"));
  } catch {
    return "tailwind3-capability-unresolvable";
  }
  return tailwind3CapabilityAdmission(packageDir).reason;
}
// </cssa-tailwind3-capability>

function cssMayUseTailwindSyntax(css) {
  return /@(?:tailwind|apply|config|import|layer|screen|variants|responsive|theme|utility|variant|custom-variant)\b|\b(?:theme|screen)\s*\(/.test(css);
}

const CONTENT_INDEPENDENT_AT_RULES = new Set([
  "apply", "layer", "config", "screen", "media", "supports", "container", "keyframes", "font-face", "charset",
  "namespace", "page", "property", "counter-style", "font-feature-values", "starting-style", "scope", "value",
]);

/**
 * Whether Tailwind's content can change what this stylesheet compiles to. Only the text before the PostCSS chain is
 * known here, and a plugin ahead of Tailwind (postcss-import, a mixin) can bring in the directives that use the
 * content. So the content is left out only when every at-rule in the text is one that cannot (`@apply`, `@layer`
 * without a `@tailwind` directive, plain CSS). Anything else keeps it (worker.cjs and css.ts are twins).
 */
function cssNeedsTailwindContentScan(css) {
  for (const match of css.matchAll(/@([a-zA-Z][a-zA-Z-]*|-[a-zA-Z-]+)/g)) {
    const name = match[1].toLowerCase().replace(/^-(?:webkit|moz|ms|o)-/, "");
    if (!CONTENT_INDEPENDENT_AT_RULES.has(name)) return true;
  }
  return false;
}

function graphTailwindContent(originalContent, files) {
  if (originalContent && typeof originalContent === "object" && !Array.isArray(originalContent)) {
    return { ...originalContent, files };
  }
  return { files };
}

function stripPresetContent(preset) {
  if (!preset || typeof preset !== "object" || Array.isArray(preset)) return preset;
  const out = {};
  for (const key of Object.keys(preset)) {
    if (key === "content") continue;
    out[key] = key === "presets" && Array.isArray(preset[key])
      ? preset[key].map(stripPresetContent)
      : preset[key];
  }
  return out;
}

// <cssa-tailwind-content> — twin of css-demand-tailwind.ts tailwindContentOutsideGraph (same vector test).
const GRAPH_SCRIPT_CONTENT = /\.(?:js|jsx|ts|tsx|mdx)$/i;

function tailwindContentOutsideGraph(rootDir, userConfig, configPath) {
  const req = createRequire(path.join(rootDir, "package.json"));
  const entry = req.resolve("tailwindcss");
  const lib = path.dirname(entry);
  const tailwindRequire = createRequire(entry);
  const firstResolvable = (candidates) => {
    for (const candidate of candidates) {
      try {
        return req.resolve(candidate);
      } catch {
        // try the next layout
      }
    }
    throw new Error(`tailwindcss module layout not recognized: ${candidates[0]}`);
  };
  const resolveConfig = req(firstResolvable(["tailwindcss/resolveConfig"]));
  const content = req(firstResolvable([path.join(lib, "lib", "content.js"), path.join(lib, "content.js")]));
  const fastGlob = tailwindRequire("fast-glob");
  const resolved = resolveConfig(userConfig);
  const items = resolved && resolved.content && Array.isArray(resolved.content.files) ? resolved.content.files : [];
  const raw = items.filter((item) => !!item && typeof item === "object" && typeof item.raw === "string");
  const patterns = content.parseCandidateFiles({ userConfigPath: configPath, tailwindConfig: resolved }, resolved).map((item) => item.pattern);
  const files = fastGlob
    .sync(patterns, { absolute: true })
    .filter((file) => !GRAPH_SCRIPT_CONTENT.test(file))
    .sort();
  return { files, raw };
}
// T4 (observe once): CSSA's content-addressed token union, accepted only when the record is
// exactly the referenced one, and the config that hands it to the compiler as one raw item
// (private extension, JSON.parse extractor, identity transformer). Twin of css.ts /
// css-demand.ts (readCssDemandVirtualContent, cloneTailwindConfigForVirtualContent).
const CSS_DEMAND_VIRTUAL_EXTENSION = "ionify-cssa";

function readCssDemandVirtualContent(ref) {
  if (!ref || typeof ref.path !== "string" || typeof ref.hash !== "string") return null;
  let record;
  try {
    record = JSON.parse(fs.readFileSync(ref.path, "utf8"));
  } catch {
    return null;
  }
  if (!record || record.version !== 1 || record.hash !== ref.hash || typeof record.body !== "string") return null;
  return record.body;
}

function cloneTailwindConfigForVirtualContent(config, body, raw) {
  const source = config && typeof config === "object" && !Array.isArray(config) ? config : {};
  const content = source.content && typeof source.content === "object" && !Array.isArray(source.content) ? source.content : {};
  const extract = typeof content.extract === "function" ? { DEFAULT: content.extract } : { ...(content.extract || {}) };
  const transform = typeof content.transform === "function" ? { DEFAULT: content.transform } : { ...(content.transform || {}) };
  extract[CSS_DEMAND_VIRTUAL_EXTENSION] = (value) => JSON.parse(value);
  transform[CSS_DEMAND_VIRTUAL_EXTENSION] = (value) => value;
  return {
    ...source,
    content: { ...content, files: [...raw, { raw: body, extension: CSS_DEMAND_VIRTUAL_EXTENSION }], extract, transform },
    presets: Array.isArray(source.presets) ? source.presets.map(stripPresetContent) : source.presets,
  };
}
// </cssa-tailwind-content>

function cloneTailwindConfigForGraphContent(config, files, raw = []) {
  const source = config && typeof config === "object" && !Array.isArray(config) ? config : {};
  return {
    ...source,
    content: graphTailwindContent(source.content, [...files, ...raw]),
    presets: Array.isArray(source.presets) ? source.presets.map(stripPresetContent) : source.presets,
  };
}

function createTailwindGraphContentPipeline(rootDir, css, plugins, graphFilesInput, configFile, virtualRef = null) {
  const tailwind = classifyTailwindPipeline(rootDir, plugins, configFile);
  const built = createTailwindGraphContentPipelineUnflagged(rootDir, css, plugins, graphFilesInput, tailwind, virtualRef);
  // The compiler produced this stylesheet whenever a Tailwind plugin stayed in the
  // pipeline for Tailwind syntax (css.ts twin); its artifact then binds the compiler's
  // config effect. `graphFilesInput` is already CSSA's demand-bearing projection.
  built.profile.tailwindCompiled = tailwind.reason === null && cssMayUseTailwindSyntax(css);
  return built;
}

function createTailwindGraphContentPipelineUnflagged(rootDir, css, plugins, graphFilesInput, tailwind, virtualRef = null) {
  const started = Date.now();
  const tailwindIndexes = tailwind.indexes;
  if (tailwindIndexes.length === 0) {
    return { plugins, profile: emptyTailwindGraphContentProfile(tailwind.reason || "no-tailwind-plugin") };
  }
  if (!cssMayUseTailwindSyntax(css)) {
    const tailwindIndexSet = new Set(tailwindIndexes);
    return {
      plugins: plugins.filter((_plugin, index) => !tailwindIndexSet.has(index)),
      profile: {
        ...emptyTailwindGraphContentProfile("no-tailwind-syntax"),
        attempted: true,
        ms: Date.now() - started,
        plugins: tailwindIndexes.length,
      },
    };
  }
  const graphFiles = Array.isArray(graphFilesInput)
    ? Array.from(new Set(graphFilesInput.filter((item) => typeof item === "string" && item.length > 0))).sort()
    : [];
  if (graphFiles.length === 0) {
    return { plugins, profile: emptyTailwindGraphContentProfile("no-graph-source-files") };
  }
  // The config the PostCSS config names for Tailwind, else Tailwind's default search (css.ts twin).
  const configPath = tailwind.configPath || findTailwindConfigPath(rootDir);
  if (!configPath) return { plugins, profile: emptyTailwindGraphContentProfile("no-tailwind-config") };
  try {
    const req = createRequire(path.join(rootDir, "package.json"));
    const tailwindFactory = req("tailwindcss");
    const tailwindEntry = req.resolve("tailwindcss");
    const loadConfigPath =
      [
        path.join(path.dirname(tailwindEntry), "lib", "load-config.js"),
        path.join(path.dirname(tailwindEntry), "lib", "lib", "load-config.js"),
      ].find((candidate) => fs.existsSync(candidate)) || path.join(path.dirname(tailwindEntry), "lib", "load-config.js");
    const loadConfigModule = req(loadConfigPath);
    if (typeof tailwindFactory !== "function" || typeof loadConfigModule.loadConfig !== "function") {
      return {
        plugins,
        profile: {
          ...emptyTailwindGraphContentProfile("tailwind-loader-unavailable"),
          attempted: true,
          ms: Date.now() - started,
          files: graphFiles.length,
          configPath,
        },
      };
    }
    const userConfig = loadConfigModule.loadConfig(configPath);
    const contentFiles = cssNeedsTailwindContentScan(css) ? graphFiles : [];
    // Narrowing replaces only the graph-owned script modules; what else Tailwind's
    // content set holds (index.html, raw entries) stays (css.ts twin).
    const outside = cssNeedsTailwindContentScan(css)
      ? tailwindContentOutsideGraph(rootDir, userConfig, configPath)
      : { files: [], raw: [] };
    // T4: with CSSA's token union for exactly this narrowing, the compiler reads no content file.
    const virtualBody = cssNeedsTailwindContentScan(css) ? readCssDemandVirtualContent(virtualRef) : null;
    const graphConfig =
      virtualBody !== null
        ? cloneTailwindConfigForVirtualContent(userConfig, virtualBody, outside.raw)
        : cloneTailwindConfigForGraphContent(userConfig, contentFiles.concat(outside.files), outside.raw);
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
        ms: Date.now() - started,
        files: contentFiles.length,
        plugins: replaced,
        configPath,
        fallbackReason: replaced > 0 ? null : "tailwind-plugin-not-replaced",
      },
    };
  } catch (err) {
    return {
      plugins,
      profile: {
        ...emptyTailwindGraphContentProfile(`tailwind-graph-content-error:${String(err).split("\n")[0]}`),
        attempted: true,
        ms: Date.now() - started,
        files: graphFiles.length,
        configPath,
      },
    };
  }
}

function createScopedNameGenerator(rootDir, filePath, modulesOptions) {
  const custom = modulesOptions && modulesOptions.generateScopedName;
  if (typeof custom === "string" && custom.trim()) {
    const pattern = custom;
    return (name, filename) => {
      const baseName = path.basename(filename || filePath).replace(/\.[^.]+$/, "");
      const rel = path.relative(rootDir, filename || filePath).replace(/\\+/g, "/");
      const hashHex = crypto.createHash("sha256").update(`${rel}:${name}`).digest("hex");
      return pattern
        .replace(/\[name\]/g, baseName)
        .replace(/\[local\]/g, name)
        .replace(/\[hash(?::(hex|base64))?(?::(\d+))?\]/g, (_m, enc, lenRaw) => {
          const len = lenRaw ? Math.max(1, Math.min(32, Number(lenRaw))) : 6;
          if (enc === "base64") return Buffer.from(hashHex, "hex").toString("base64url").slice(0, len);
          return hashHex.slice(0, len);
        });
    };
  }
  return (name, filename) => {
    const relative = path.relative(rootDir, filename || filePath).replace(/\\+/g, "/");
    const seed = crypto.createHash("sha1").update(relative).digest("hex").slice(0, 6);
    return `${name}___${seed}`;
  };
}

async function runSwcTransform(job) {
  const isTs = job.ext === ".ts" || job.ext === ".tsx";
  const isTsx = job.ext === ".tsx";
  const isJsx = job.ext === ".jsx";

  const transform = getSwcTransform();
  const result = await transform(job.code, {
    filename: job.filePath,
    sourceMaps: enableSourceMaps ? "inline" : false,
    module: { type: "es6" },
    jsc: {
      target: "es2022",
      parser: isTs
        ? {
            syntax: "typescript",
            tsx: isTsx,
            decorators: true,
            dynamicImport: true,
          }
        : {
            syntax: "ecmascript",
            jsx: isJsx,
            decorators: true,
            dynamicImport: true,
          },
      transform: isTsx || isJsx
        ? {
            react: {
              development: false,
              runtime: "automatic",
            },
          }
        : undefined,
    },
  });

  return { code: result.code, map: result.map || undefined, type: "js" };
}

async function runCssTransform(job) {
  const totalStart = nowMs();
  let preprocessorMs = 0;
  let postcssConfigLoadMs = 0;
  let tailwindGraphContentMs = 0;
  let postcssProcessMs = 0;
  let dependencyCollectionMs = 0;
  let importDependencyDiscoveryMs = 0;
  let urlDependencyDiscoveryMs = 0;
  let pipelineHashMs = 0;
  const pluginTimingMap = new Map();
  const rootDir = job.rootDir || process.env.IONIFY_PROJECT_ROOT || process.cwd();
  const configStart = nowMs();
  const { plugins, options, configFile, environment: loadEnvironment } = await loadPostcssConfig(rootDir, job.postcssConfigSelected);
  postcssConfigLoadMs += nowMs() - configStart;
  const isModule = typeof job.cssModules === "boolean"
    ? job.cssModules
    : /\.module\.(css|scss|sass|less|styl)$/i.test(job.filePath);
  const modulesOptions = job.cssModulesOptions && typeof job.cssModulesOptions === "object"
    ? job.cssModulesOptions
    : undefined;

  // Preprocessor pre-pass (Sass/SCSS/Less) → CSS before PostCSS (mirror of css.ts, §8).
  const preprocessorLang = detectPreprocessorLang(job.filePath);
  let sourceCss = job.code;
  let preprocessorIdentity = null;
  const preprocessorDeps = [];
  let preprocessorUnobserved = false;
  if (preprocessorLang) {
    const preStart = nowMs();
    const preOptions = job.cssPreprocessorOptions && typeof job.cssPreprocessorOptions === "object"
      ? job.cssPreprocessorOptions
      : getPreprocessorOptions();
    const pre = await runPreprocessor(job.code, job.filePath, rootDir, preprocessorLang, preOptions);
    preprocessorMs += nowMs() - preStart;
    sourceCss = pre.css;
    for (const d of pre.deps) preprocessorDeps.push(d);
    for (const d of pre.absentDeps) preprocessorDeps.push(d);
    preprocessorUnobserved = pre.unobserved;
    preprocessorIdentity = { lang: preprocessorLang, version: pre.version, options: preOptions };
  }

  const tailwindStart = nowMs();
  const tailwindGraphContent = createTailwindGraphContentPipeline(
    rootDir,
    sourceCss,
    plugins,
    job.cssDemandGraphFiles,
    configFile,
    job.cssDemandVirtualContent || null,
  );
  tailwindGraphContentMs += nowMs() - tailwindStart;
  const pipeline = [...tailwindGraphContent.plugins];
  // T4: a Tailwind 4 compiler is handed `@source not` for the engine state directory and the output directory.
  // Ruling 43 §6: one compiler preparation supplies the CSS and the facts CSSA records (tailwind4-direct.cjs).
  const tailwind4ConfigDir = configFile ? path.dirname(configFile) : rootDir;
  const tailwind4Direct = tailwind4Compiler(tailwind4ConfigDir)
    ? installTailwind4Direct(pipeline, tailwind4ConfigDir, job.tailwind4Established || null)
    : null;
  const tailwind4Input = observeTailwind4Input(pipeline, configFile ? path.dirname(configFile) : rootDir);
  applyTailwind4SourcePolicy(pipeline, rootDir);
  const deps = [];
  const urlDeps = [];
  const seenDeps = new Set();
  const seenUrlDeps = new Set();

  const addDep = (p) => {
    if (!p) return;
    const norm = p.replace(/\\+/g, "/");
    if (seenDeps.has(norm)) return;
    seenDeps.add(norm);
    deps.push(p);
  };
  const addUrlDep = (p) => {
    if (!p) return;
    const norm = p.replace(/\\+/g, "/");
    if (seenUrlDeps.has(norm)) return;
    seenUrlDeps.add(norm);
    urlDeps.push(p);
  };

  if (configFile) addDep(configFile);
  for (const d of preprocessorDeps) addDep(d);
  // Tailwind graph-content freshness is proven by the CSSA-owned aggregated
  // stamp (computed once in the main process and passed on the job), never by
  // admitting graph source files as per-artifact CSS dependencies.
  tailwindGraphContent.profile.stamp =
    tailwindGraphContent.profile.enabled && tailwindGraphContent.profile.files > 0
      ? (typeof job.cssDemandGraphStamp === "string" && job.cssDemandGraphStamp.length > 0
          ? job.cssDemandGraphStamp
          : null)
      : null;

  let tokens = null;
  // Files `composes: … from "…"` actually loaded; they shape this output.
  const composedDependencies = new Set();
  if (isModule) {
    const { postcssModules, CssModuleFileLoader } = loadCssModulesPackage();
    const scopedName = createScopedNameGenerator(rootDir, job.filePath, modulesOptions);
    pipeline.push(
      postcssModules({
        Loader: observedCssModuleLoader(CssModuleFileLoader, {
          path,
          filePath: job.filePath,
          rootDir,
          inputs: composedDependencies,
          resolve: resolveCssSpecifier,
        }),
        generateScopedName: scopedName,
        localsConvention: modulesOptions && modulesOptions.localsConvention,
        getJSON(_filename, json) {
          tokens = sortObjectKeys(json);
        },
      })
    );
  }

  const timedPipeline = wrapPostcssPluginsForTiming(pipeline, pluginTimingMap);
  const runner = postcss(timedPipeline);
  const processStart = nowMs();
  // Ruling 47 §8 (A5): what the chain's plugins and the functions of their configs (theme functions, plugin
  // callbacks, visitors) read from the environment while they compiled this stylesheet.
  const { value: result, read: processEnvironment } = await observeEnvironmentAsync(
    async () =>
      await runner.process(sourceCss, {
        ...options,
        from: job.filePath,
        map: false,
      }),
    { compiler: compilerPackages(rootDir) },
  );
  postcssProcessMs += nowMs() - processStart;
  // Ruling 50 §4 (R50-E): a composed class the composed file does not define is refused by name (css-modules-loader.cjs).
  assertComposedClassesDefined(tokens, { path, filePath: job.filePath, rootDir, inputs: composedDependencies });

  for (const file of composedDependencies) addDep(file);

  // PostCSS plugin dependency messages (postcss-import, Tailwind content globs, etc.).
  const depStart = nowMs();
  const tailwindGraphFiles = tailwindGraphContent.profile.enabled
    ? new Set(
        (Array.isArray(job.cssDemandGraphFiles) ? job.cssDemandGraphFiles : []).map((item) =>
          path.resolve(item).replace(/\\+/g, "/")
        )
      )
    : null;
  const dirDeps = [];
  // P-5: preprocessor resolution whose coverage cannot be established refuses reuse (never-current dir proof).
  if (preprocessorUnobserved) dirDeps.push({ dir: path.dirname(job.filePath), glob: UNOBSERVED_DIR_GLOB });
  const depProvenance = new Map();
  const readElsewhere = new Set(seenDeps);
  for (const dep of collectPostcssMessageDeps(result.messages || [], rootDir, job.filePath, tailwindGraphFiles, dirDeps, depProvenance)) {
    addDep(dep);
  }
  // P12: the dependencies only the Tailwind 4 compiler reported, and nothing else read (twin of css.ts tailwind4ScanDepsOf).
  const tailwind4ScanDeps = [];
  for (const [dep, reporters] of depProvenance) {
    if (reporters.size === 1 && reporters.has(TAILWIND4_POSTCSS_PLUGIN) && !readElsewhere.has(dep.replace(/\\+/g, "/"))) tailwind4ScanDeps.push(dep);
  }
  tailwind4ScanDeps.sort();
  dependencyCollectionMs += nowMs() - depStart;

  // Lightweight @import discovery on the POST-preprocessor CSS (covers plain CSS @imports passed
  // through; preprocessor @use/@import partials are already recorded via preprocessorDeps).
  const importStart = nowMs();
  const importRe = /@import\s+(?:url\(\s*)?(?:'([^']+)'|"([^"]+)"|([^'"\s)]+))\s*\)?[^;]*;/gi;
  let match;
  while ((match = importRe.exec(sourceCss))) {
    const spec = (match[1] || match[2] || match[3] || "").trim();
    const resolved = resolveCssSpecifier(spec, job.filePath, rootDir);
    if (resolved) addDep(resolved);
  }
  importDependencyDiscoveryMs += nowMs() - importStart;

  const urlStart = nowMs();
  for (const dep of discoverUrlDeps(result.css, job.filePath, rootDir)) {
    addUrlDep(dep);
  }
  urlDependencyDiscoveryMs += nowMs() - urlStart;

  const modulesOptionsKey = (() => {
    try {
      return modulesOptions ? JSON.stringify(modulesOptions) : "";
    } catch {
      return "<unserializable>";
    }
  })();
  const pipelineHashKey = `${rootDir}:${isModule ? 1 : 0}:${modulesOptionsKey}:${preprocessorLang || ""}`;
  let pipelineHash = pipelineHashCache.get(pipelineHashKey);
  if (!pipelineHash) {
    const pipelineHashStart = nowMs();
    pipelineHash = computePipelineHash({
      rootDir,
      modules: isModule,
      modulesOptions,
      plugins,
      options,
      configFile,
      preprocessor: preprocessorIdentity,
    });
    pipelineHashMs += nowMs() - pipelineHashStart;
    pipelineHashCache.set(pipelineHashKey, pipelineHash);
  }
  const postcssPluginTimings = Object.fromEntries(
    Array.from(pluginTimingMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([label, ms]) => [label, Number(ms.toFixed(2))]),
  );
  const classified = classifyPostcssPluginTimings(postcssPluginTimings);

  return {
    code: result.css,
    type: "css",
    tokens,
    deps,
    urlDeps,
    pipelineHash,
    // R3: the PostCSS config file the chain was loaded from (null: the empty chain, no config declared).
    postcssConfigFile: configFile || null,
    configEnvironment: mergeEnvironmentReads(loadEnvironment, processEnvironment),
    tailwindGraphContent: tailwindGraphContent.profile,
    dirDeps,
    tailwind4ScanDeps,
    tailwind4Input: tailwind4Input.css,
    tailwind4Facts: tailwind4Direct ? tailwind4Direct.facts : null,
    tailwind4Direct: tailwind4Direct ? { direct: tailwind4Direct.direct, refused: tailwind4Direct.refused } : null,
    cssProfile: {
      totalMs: nowMs() - totalStart,
      preprocessorMs,
      postcssConfigLoadMs,
      postcssConfigWaitMs: 0,
      postcssConfigCacheHit: cachedPostcssConfig !== null,
      tailwindGraphContentMs,
      postcssProcessMs,
      postcssPluginMs: Object.values(postcssPluginTimings).reduce((sum, ms) => sum + ms, 0),
      ...classified,
      dependencyCollectionMs,
      importDependencyDiscoveryMs,
      urlDependencyDiscoveryMs,
      pipelineHashMs,
      cssDemandProofMs: 0,
      postcssPluginTimings,
    },
  };
}

function runNativeOxcTransform(job) {
  if (!native?.parseAndTransformOxc) {
    throw new Error("Native oxc transform not available");
  }
  
  const result = native.parseAndTransformOxc(job.code, {
    filename: job.filePath,
    jsx: job.ext === ".jsx" || job.ext === ".tsx",
    typescript: job.ext === ".ts" || job.ext === ".tsx",
    react_refresh: false, // Production build - no refresh
  });
  
  return { code: result.code, map: result.map || undefined, type: "js" };
}

function runNativeSwcTransform(job) {
  if (!native?.parseAndTransformSwc) {
    throw new Error("Native SWC transform not available");
  }
  
  const result = native.parseAndTransformSwc(job.code, {
    filename: job.filePath,
    jsx: job.ext === ".jsx" || job.ext === ".tsx",
    typescript: job.ext === ".ts" || job.ext === ".tsx",
    react_refresh: false, // Production build - no refresh
  });
  
  return { code: result.code, map: result.map || undefined, type: "js" };
}

async function handleJob(job) {
  const mode = parseMode();
  const ext = job.ext.toLowerCase();
  if ([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"].includes(ext)) {
    if (mode === "swc") {
      // Force SWC via native or fallback
      if (native?.parseAndTransformSwc) {
        return runNativeSwcTransform(job);
      }
      return runSwcTransform(job);
    }
    if (mode === "oxc") {
      // Force oxc via native (fail if unavailable)
      if (!native?.parseAndTransformOxc) {
        throw new Error("parser=oxc requires native binding");
      }
      return runNativeOxcTransform(job);
    }
    // hybrid: try native oxc, silent fallback to native swc or JS swc
    if (native?.parseAndTransformOxc) {
      try {
        return runNativeOxcTransform(job);
      } catch {
        // Silent fallback
      }
    }
    if (native?.parseAndTransformSwc) {
      return runNativeSwcTransform(job);
    }
    // Last resort: JS-side SWC
    return runSwcTransform(job);
  }
  if (isCssLikeExt(ext)) {
    return runCssTransform(job);
  }
  return { code: job.code, type: "asset" };
}

// A worker started before its first job (pool.ts startWorkerEarly) loads the installed packages that job will
// load. Before the first job every file loaded here is checked: one changed since the load started is dropped from
// the module cache with all the others, and the job loads the current files itself.
let dropStalePreload = null;
if (workerData?.preload) {
  const startedAt = Date.now();
  const before = new Set(Object.keys(require.cache));
  const req = createRequire(path.join(workerData.preload.rootDir, "package.json"));
  for (const name of workerData.preload.names) {
    try {
      req(name);
    } catch {
      // the job reports it, with its stylesheet
    }
  }
  const loaded = Object.keys(require.cache).filter((file) => !before.has(file));
  dropStalePreload = () => {
    dropStalePreload = null;
    const changed = (file) => {
      const stat = fs.statSync(file, { throwIfNoEntry: false });
      return !stat || stat.ctimeMs >= startedAt || stat.mtimeMs >= startedAt;
    };
    if (loaded.some(changed)) for (const file of loaded) delete require.cache[file];
  };
}

parentPort.on("message", async (job) => {
  try {
    dropStalePreload?.();
    const result = await handleJob(job);
    parentPort.postMessage({
      id: job.id,
      filePath: job.filePath,
      code: result.code,
      map: result.map,
      type: result.type,
      tokens: result.tokens,
      deps: result.deps,
      urlDeps: result.urlDeps,
      pipelineHash: result.pipelineHash,
      postcssConfigFile: result.postcssConfigFile,
      configEnvironment: result.configEnvironment,
      tailwindGraphContent: result.tailwindGraphContent,
      // D9: directory dependencies {dir, glob} for the CSS dep proof's membership entries.
      dirDeps: result.dirDeps,
      tailwind4ScanDeps: result.tailwind4ScanDeps,
      tailwind4Input: result.tailwind4Input,
      tailwind4Facts: result.tailwind4Facts,
      tailwind4Direct: result.tailwind4Direct,
      cssProfile: result.cssProfile,
    });
  } catch (err) {
    parentPort.postMessage({
      id: job.id,
      filePath: job.filePath,
      code: job.code,
      type: "asset",
      error: err instanceof Error ? err.message : String(err),
    });
  }
});
