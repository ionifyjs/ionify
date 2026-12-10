#!/usr/bin/env node
import {
  getCacheKey
} from "./chunk-3PO4MCWG.js";

// src/core/utils/css-ext.ts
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

// src/core/module-id.ts
import fs from "fs";
import path from "path";
var WS_MODULE_PREFIX = "ws://";
function realpathOrResolve(absPath) {
  try {
    const fn = fs.realpathSync.native;
    if (fn) return fn(absPath);
    return fs.realpathSync(absPath);
  } catch {
    return path.resolve(absPath);
  }
}
function toPosixPath(p) {
  return p.split(path.sep).join("/");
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
    const fn = fs.realpathSync.native;
    real = fn ? fn(root) : fs.realpathSync(root);
  } catch {
    return path.resolve(root);
  }
  workspaceRootRealpathMemo.set(root, real);
  if (!workspaceRootRealpathMemo.has(real)) workspaceRootRealpathMemo.set(real, real);
  return real;
}
function resolveWorkspaceRoot(defaultRoot) {
  const fromEnv = process.env.IONIFY_WORKSPACE_ROOT;
  if (fromEnv && path.isAbsolute(fromEnv)) return workspaceRootRealpath(fromEnv);
  if (defaultRoot && path.isAbsolute(defaultRoot)) return workspaceRootRealpath(defaultRoot);
  return workspaceRootRealpath(process.cwd());
}
function isWsModuleId(value) {
  return typeof value === "string" && value.startsWith(WS_MODULE_PREFIX);
}
var linkRouteScans = /* @__PURE__ */ new Map();
function dirStamp(dir) {
  try {
    return fs.statSync(dir).mtimeMs;
  } catch {
    return null;
  }
}
function scanLinkRoutes(nodeModules, wsRoot) {
  const stamps = [[nodeModules, dirStamp(nodeModules)]];
  const routes = [];
  const consider = (route) => {
    try {
      if (!fs.lstatSync(route).isSymbolicLink()) return;
      const target = realpathOrResolve(route);
      if (target === wsRoot || target.startsWith(wsRoot + path.sep)) return;
      if (!fs.statSync(target).isDirectory()) return;
      routes.push([target, route]);
    } catch {
    }
  };
  let names = [];
  try {
    names = fs.readdirSync(nodeModules).sort();
  } catch {
    names = [];
  }
  for (const name of names) {
    if (name.startsWith(".")) continue;
    const entry = path.join(nodeModules, name);
    if (name.startsWith("@")) {
      stamps.push([entry, dirStamp(entry)]);
      let scoped = [];
      try {
        scoped = fs.readdirSync(entry).sort();
      } catch {
        scoped = [];
      }
      for (const child of scoped) consider(path.join(entry, child));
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
  if (raw && path.isAbsolute(raw)) {
    let dir = realpathOrResolve(raw);
    while (dir === wsRoot || dir.startsWith(wsRoot + path.sep)) {
      dirs.push(dir);
      if (dir === wsRoot) break;
      const parent = path.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  }
  if (!dirs.includes(wsRoot)) dirs.push(wsRoot);
  return dirs;
}
function admittedLinkRoute(wsRoot, realFile) {
  for (const dir of linkRouteSearchDirs(wsRoot)) {
    const nodeModules = path.join(dir, "node_modules");
    const scan = linkRouteScan(nodeModules, wsRoot);
    let best = null;
    for (const pair of scan.routes) {
      const target = pair[0];
      if (realFile !== target && !realFile.startsWith(target + path.sep)) continue;
      if (!best || target.length > best[0].length) best = pair;
    }
    if (best) {
      const candidate = path.join(best[1], path.relative(best[0], realFile));
      if (realpathOrResolve(candidate) === realFile) return candidate;
    }
  }
  return null;
}
function toWsModuleId(absPath, workspaceRoot) {
  if (!absPath || typeof absPath !== "string") return null;
  if (!path.isAbsolute(absPath)) return null;
  const wsRoot = resolveWorkspaceRoot(workspaceRoot ?? null);
  const normalizedWs = workspaceRootRealpath(wsRoot);
  const exists = fs.existsSync(absPath);
  const normalizedFile = exists ? realpathOrResolve(absPath) : path.resolve(absPath);
  let identityFile = normalizedFile;
  if (normalizedFile !== normalizedWs && !normalizedFile.startsWith(normalizedWs + path.sep)) {
    const route = exists ? admittedLinkRoute(normalizedWs, normalizedFile) : null;
    if (!route) return null;
    identityFile = route;
  }
  const rel = path.relative(normalizedWs, identityFile);
  const relPosix = toPosixPath(rel);
  if (!isSafeRelPath(relPosix)) return null;
  return WS_MODULE_PREFIX + relPosix;
}
function fromWsModuleId(id, workspaceRoot) {
  if (!isWsModuleId(id)) return null;
  const relPosix = stripModuleQuery(id.slice(WS_MODULE_PREFIX.length));
  if (!isSafeRelPath(relPosix)) return null;
  const wsRoot = resolveWorkspaceRoot(workspaceRoot ?? null);
  const normalizedWs = workspaceRootRealpath(wsRoot);
  const relNative = relPosix.split("/").join(path.sep);
  const joined = path.resolve(normalizedWs, relNative);
  if (joined !== normalizedWs && !joined.startsWith(normalizedWs + path.sep)) {
    return null;
  }
  return joined;
}

// src/core/file-proof.ts
import fs2 from "fs";
import path2 from "path";
var MISSING_FILE_HASH = "missing";
function fileStatIdentity(st) {
  return { dev: st.dev, ino: st.ino, mtimeMs: st.mtimeMs, ctimeMs: st.ctimeMs, size: st.size };
}
function sameFileStatIdentity(recorded, st) {
  return !!recorded && recorded.dev === st.dev && recorded.ino === st.ino && recorded.mtimeMs === st.mtimeMs && recorded.ctimeMs === st.ctimeMs && recorded.size === st.size;
}
function statFile(filePath) {
  try {
    return fs2.statSync(filePath, { throwIfNoEntry: false });
  } catch {
    return void 0;
  }
}
var pathObservationCounters = { observed: 0, reused: 0 };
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
function proveFile(filePath) {
  const abs = path2.resolve(filePath);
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
        hash: getCacheKey(fs2.readFileSync(abs))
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
    return getCacheKey(fs2.readFileSync(proof.filePath)) === proof.hash;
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
    return getCacheKey(fs2.readFileSync(proof.filePath)) === proof.hash;
  } catch {
    return false;
  }
}
var hasPathSegment = (filePath, segment) => filePath.split(/[\\/]+/).includes(segment);
function isSourceFreshnessScoped(filePath, kind) {
  if (hasPathSegment(filePath, ".ionify")) return false;
  if (hasPathSegment(filePath, "node_modules")) return kind === "css" || kind === "asset";
  return true;
}

// src/core/loaders/css-demand-tailwind.ts
import crypto3 from "crypto";
import fs7 from "fs";
import path8 from "path";
import { createRequire as createRequire4 } from "module";

// src/core/config-effect.ts
import fs3 from "fs";
import path3 from "path";
import { threadId } from "worker_threads";

// src/core/utils/first-use.ts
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

// src/core/config-effect.ts
var CONFIG_EFFECTS_STATE_ENTRY = "config-effects";
function configEffectIdentity(value) {
  return getCacheKey(JSON.stringify(callableSourceIdentity(value) ?? null));
}
function resolveConfigEffect(options) {
  const recordPath = path3.join(
    options.stateDir,
    CONFIG_EFFECTS_STATE_ENTRY,
    `${getCacheKey(options.key).slice(0, 24)}.json`
  );
  let record = null;
  try {
    record = JSON.parse(fs3.readFileSync(recordPath, "utf8"));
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
  const inputs = options.discover().map((file) => path3.resolve(file));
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
    fs3.mkdirSync(path3.dirname(recordPath), { recursive: true });
    const tmp = `${recordPath}.${process.pid}.${threadId}.${Date.now()}.tmp`;
    fs3.writeFileSync(tmp, JSON.stringify(next));
    fs3.renameSync(tmp, recordPath);
  } catch {
  }
  return { identity, inputs, ...options.project ? { projection } : {} };
}
function normalizeConfigSource(file, source) {
  const base = path3.basename(file);
  const ext = path3.extname(base);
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

// src/core/css-cas-proof.ts
import crypto from "crypto";
import fs5 from "fs";
import os from "os";
import path6 from "path";

// src/core/tailwind4-sources.ts
import fs4 from "fs";
import { createRequire as createRequire2 } from "module";
import path5 from "path";

// src/core/output-dir.ts
import path4 from "path";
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
  const fromConfig = (value) => path4.resolve(input.projectRoot, value);
  if (typeof input.cliOutDir === "string" && input.cliOutDir.length > 0) {
    return { outDirAbs: path4.resolve(input.cwd, input.cliOutDir), source: "cli" };
  }
  if (buildOutDir !== void 0) {
    const overridden = topOutDir !== void 0 && fromConfig(topOutDir) !== fromConfig(buildOutDir) ? { source: "outDir", value: topOutDir } : void 0;
    return { outDirAbs: fromConfig(buildOutDir), source: "build.outDir", ...overridden ? { overridden } : {} };
  }
  if (topOutDir !== void 0) return { outDirAbs: fromConfig(topOutDir), source: "outDir" };
  return { outDirAbs: path4.resolve(input.cwd, "dist"), source: "default" };
}
var within = (child, parent) => {
  const rel = path4.relative(parent, child);
  return rel === "" || !rel.startsWith("..") && !path4.isAbsolute(rel);
};
function assertOutDirIsolated(resolved, roots) {
  const outDirAbs = path4.resolve(resolved.outDirAbs);
  const projectRoot = path4.resolve(roots.projectRoot);
  const ionifyDir = path4.resolve(roots.ionifyDir);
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
var TAILWIND4_POSTCSS_PLUGIN = "@tailwindcss/postcss";
var ENGINE_STATE_SOURCE_MESSAGE = "ionify-engine-state-source";
var toPosix = (value) => value.replace(/\\+/g, "/");
function pathAtOrInside(candidate, dir) {
  const rel = path5.relative(dir, candidate);
  return rel === "" || !rel.startsWith("..") && !path5.isAbsolute(rel);
}
function engineStateDir(rootDir) {
  const fromEnv = process.env.IONIFY_STATE_DIR;
  return path5.resolve(fromEnv && fromEnv.length > 0 ? fromEnv : path5.join(rootDir, ".ionify"));
}
function engineOutDir(rootDir) {
  const fromEnv = process.env.IONIFY_OUT_DIR;
  return path5.resolve(fromEnv && fromEnv.length > 0 ? fromEnv : path5.join(rootDir, "dist"));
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
    real = fs4.realpathSync(dir);
  } catch {
    real = dir;
  }
  return real === dir ? [dir] : [dir, real];
}
var compilerMemo = /* @__PURE__ */ new Map();
function tailwind4Compiler(rootDir) {
  const key = path5.resolve(rootDir);
  if (compilerMemo.has(key)) return compilerMemo.get(key) ?? null;
  let found = null;
  try {
    const entry = createRequire2(path5.join(key, "package.json")).resolve(TAILWIND4_POSTCSS_PLUGIN);
    let dir = path5.dirname(entry);
    for (let depth = 0; depth < 8; depth++) {
      const pkgPath = path5.join(dir, "package.json");
      if (fs4.existsSync(pkgPath)) {
        const pkg = JSON.parse(fs4.readFileSync(pkgPath, "utf8"));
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
      const parent = path5.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  } catch {
    found = null;
  }
  compilerMemo.set(key, found);
  return found;
}
function tailwind4SourcePolicy(rootDir, stateDir = engineStateDir(rootDir), outDir = engineOutDir(rootDir)) {
  const compiler = tailwind4Compiler(rootDir);
  if (!compiler || !compiler.negatedSources) return null;
  const root = path5.resolve(rootDir);
  const strictlyInside = (dir) => {
    const abs = path5.resolve(dir);
    return abs !== root && pathAtOrInside(abs, root) ? abs : null;
  };
  const state = strictlyInside(stateDir);
  const out = strictlyInside(outDir);
  const rel = (abs) => abs ? toPosix(path5.relative(root, abs)) : "-";
  return { identity: `v1:state=${rel(state)}:out=${rel(out)}`, version: compiler.version, stateDir: state, outDir: out };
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
  if (spec.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(spec) && !path5.isAbsolute(spec)) return null;
  const candidate = path5.resolve(fileDir, spec);
  try {
    return fs4.statSync(candidate).isFile() ? candidate : null;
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
      if (spec && pathAtOrInside(path5.resolve(fileDir, staticPrefix(spec[2])), dir)) hit = true;
      return void 0;
    }
    if (name === "import" || name === "reference" || name === "tailwind") {
      const sourceRoot = /source\(\s*(["'])((?:\\.|(?!\1).)*)\1\s*\)/i.exec(params);
      if (sourceRoot && pathAtOrInside(path5.resolve(fileDir, sourceRoot[2]), dir)) {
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
      imported = postcssApi.parse(fs4.readFileSync(file, "utf8"), { from: file });
    } catch {
      continue;
    }
    if (explicitSourceInside(imported, path5.dirname(file), dir, postcssApi, seen, depth + 1)) return true;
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
        const fileDir = path5.dirname(path5.resolve(from));
        const dirs = [];
        if (policy.stateDir) {
          if (explicitSourceInside(root, fileDir, policy.stateDir, helpers.postcss)) {
            helpers.result.messages.push({ type: ENGINE_STATE_SOURCE_MESSAGE, plugin: "ionify-tailwind4-sources" });
          } else {
            dirs.push(policy.stateDir);
          }
        }
        if (policy.outDir && !explicitSourceInside(root, fileDir, policy.outDir, helpers.postcss)) dirs.push(policy.outDir);
        if (dirs.length === 0) return;
        first = root.first ?? null;
        firstHadBefore = !!first && Object.prototype.hasOwnProperty.call(first.raws, "before");
        firstBefore = first?.raws?.before;
        for (const dir of dirs.reverse()) {
          let rel = toPosix(path5.relative(fileDir, dir));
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
function applyTailwind4SourcePolicy(pipeline, rootDir) {
  const policy = tailwind4SourcePolicy(rootDir);
  if (!policy || !policy.stateDir && !policy.outDir) return false;
  for (let index = 0; index < pipeline.length; index++) {
    const plugin = pipeline[index];
    if (typeof plugin === "function" && plugin.postcss === true) pipeline[index] = plugin();
  }
  const at = pipeline.findIndex(
    (plugin) => !!plugin && typeof plugin === "object" && plugin.postcssPlugin === TAILWIND4_POSTCSS_PLUGIN
  );
  if (at === -1) return false;
  const { supply, withdraw } = tailwind4SourcePlugins(policy);
  pipeline.splice(at, 1, supply, pipeline[at], withdraw);
  return true;
}

// src/core/css-cas-proof.ts
var CSS_DIR_DEPENDENCY_MAX_FILES = 5e3;
var CSS_DIR_DEPENDENCY_SKIP = /* @__PURE__ */ new Set(["node_modules", ".git", ".ionify", "dist"]);
function cssDirDependencyGlobRegExp(glob) {
  const normalized = glob.replace(/\\+/g, "/").replace(/^\.\//, "");
  let out = "^";
  for (let i = 0; i < normalized.length; i++) {
    const ch = normalized[i];
    if (ch === "*") {
      if (normalized[i + 1] === "*") {
        if (normalized[i + 2] === "/") {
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
      const end = normalized.indexOf("}", i + 1);
      if (end !== -1) {
        const body = normalized.slice(i + 1, end);
        const parts = body.split(",").map((part) => part.replace(/[|\\{}()[\]^$+?.]/g, "\\$&"));
        out += `(?:${parts.join("|")})`;
        i = end;
        continue;
      }
    }
    out += ch.replace(/[|\\{}()[\]^$+?.]/g, "\\$&");
  }
  out += "$";
  return new RegExp(out);
}
function walkCssDirDependency(dir, glob) {
  const files = [];
  const dirs = [];
  const root = path6.resolve(dir);
  let stat;
  try {
    stat = fs5.statSync(root, { throwIfNoEntry: false });
  } catch {
    stat = void 0;
  }
  if (!stat) return { files, dirs, capped: false };
  if (!stat.isDirectory()) return { files: stat.isFile() ? [root] : files, dirs, capped: false };
  const re = cssDirDependencyGlobRegExp(glob && glob.trim() ? glob : "**/*");
  let capped = false;
  const visit = (current) => {
    if (capped) return;
    dirs.push(current);
    let entries;
    try {
      entries = fs5.readdirSync(current, { withFileTypes: true });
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
      const abs = path6.join(current, entry.name);
      if (entry.isDirectory()) {
        visit(abs);
        continue;
      }
      if (!entry.isFile()) continue;
      const rel = path6.relative(root, abs).replace(/\\+/g, "/");
      if (re.test(rel)) files.push(abs);
    }
  };
  visit(root);
  return { files, dirs, capped };
}
function dirIdentity(stat) {
  return `${stat.dev}:${stat.ino}:${stat.mtimeMs}:${stat.ctimeMs}`;
}
function proveCssDirDependency(dependency) {
  const walked = walkCssDirDependency(dependency.dir, dependency.glob);
  const dirs = {};
  for (const dir of walked.dirs) {
    try {
      dirs[dir] = dirIdentity(fs5.statSync(dir));
    } catch {
      dirs[dir] = "missing";
    }
  }
  return {
    kind: "dir",
    dir: path6.resolve(dependency.dir),
    glob: dependency.glob,
    dirs,
    filesHash: getCacheKey(walked.files.join("\n")),
    capped: walked.capped
  };
}
function isCssCasDirProof(proof) {
  return proof.kind === "dir";
}
function cssDirProofCurrent(proof) {
  if (proof.capped) return false;
  let moved = false;
  for (const [dir, key] of Object.entries(proof.dirs)) {
    let stat;
    try {
      stat = fs5.statSync(dir, { throwIfNoEntry: false });
    } catch {
      stat = void 0;
    }
    if (!stat || !stat.isDirectory() || dirIdentity(stat) !== key) {
      moved = true;
      break;
    }
  }
  if (!moved && Object.keys(proof.dirs).length > 0) return true;
  const walked = walkCssDirDependency(proof.dir, proof.glob);
  return !walked.capped && getCacheKey(walked.files.join("\n")) === proof.filesHash;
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
  let dir = path6.resolve(rootDir);
  while (true) {
    for (const place of POSTCSS_CONFIG_SEARCH_PLACES) {
      const file = path6.join(dir, place);
      files.push(file);
      let content;
      try {
        if (!fs5.statSync(file, { throwIfNoEntry: false })?.isFile()) continue;
        content = fs5.readFileSync(file, "utf8");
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
    const parent = path6.dirname(dir) || path6.sep;
    if (dir === stopDir || dir === parent) return { files, selected: null };
    dir = parent;
  }
}
function postcssConfigEffect(rootDir, stateDir) {
  let selected = null;
  return resolveConfigEffect({
    stateDir,
    key: `postcss:${path6.resolve(rootDir)}`,
    discover: () => {
      const discovery = postcssConfigDiscovery(rootDir);
      selected = discovery.selected;
      return discovery.files;
    },
    measure: () => {
      if (!selected) return { postcss: "none" };
      let source;
      try {
        source = fs5.readFileSync(selected, "utf8");
      } catch {
        return { postcss: "unreadable", file: selected };
      }
      if (path6.basename(selected) === "package.json") {
        try {
          return { postcss: JSON.parse(source).postcss };
        } catch {
          return { postcss: { raw: source } };
        }
      }
      return { postcss: normalizeConfigSource(selected, source) };
    }
  });
}
function cssConfigEffect(rootDir, stateDir) {
  const postcss = postcssConfigEffect(rootDir, stateDir);
  return {
    identity: postcss.identity,
    inputs: postcss.inputs,
    tailwind: tailwindDemandOracle(rootDir, stateDir)?.recipe ?? null,
    tailwind4Sources: tailwind4SourcePolicy(rootDir, stateDir)?.identity ?? null
  };
}
function cssConfigEffectIdentity(effect, tailwindCompiled) {
  const identity = tailwindCompiled && effect.tailwind ? `${effect.identity}|tailwind:${effect.tailwind}` : effect.identity;
  return effect.tailwind4Sources ? `${identity}|tailwind4-sources:${effect.tailwind4Sources}` : identity;
}
function cssMetaTailwindCompiled(tailwindGraphContent) {
  return tailwindGraphContent?.tailwindCompiled === true || tailwindGraphContent?.enabled === true;
}
function postcssConfigRecordId(rootDir, configFile) {
  if (typeof configFile !== "string" || configFile.length === 0) return null;
  const abs = path6.resolve(configFile);
  const rel = path6.relative(rootDir, abs).replace(/\\+/g, "/");
  return rel && !rel.startsWith("../") ? rel : path6.basename(abs);
}
function preprocessedStylesheet(filePath) {
  const ext = path6.extname(filePath.split("?")[0].split("#")[0]).toLowerCase();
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
      hashes.add(crypto.createHash("sha256").update(payload).digest("hex"));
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
  const owned = new Set(configInputs.map((file) => path6.resolve(file)));
  return Array.from(new Set(depsAbs.map((dep) => path6.resolve(dep)))).filter((dep) => !owned.has(dep));
}
function cssArtifactRecipeHash(parts) {
  return getCacheKey(
    `css:v4:${parts.id}:${parts.baseHash}:${parts.pipelineHash}:${parts.depsStampHash}:${parts.modules ? 1 : 0}:${parts.tailwindStamp}:${parts.configEffect}`
  );
}
function computeDepsContentStampHash(depsAbs, moduleMetaById, workspaceRoot) {
  if (!depsAbs.length) return "0";
  const entries = [];
  for (const depAbs of depsAbs) {
    const abs = path6.resolve(depAbs);
    let hash = null;
    const depId = toWsModuleId(abs, workspaceRoot);
    if (depId) hash = moduleMetaById.get(depId)?.hash ?? null;
    if (!hash) {
      try {
        hash = getCacheKey(fs5.readFileSync(abs));
      } catch {
        hash = "missing";
      }
    }
    entries.push(`${depId ?? abs.replace(/\\+/g, "/")}:${hash}`);
  }
  entries.sort();
  return getCacheKey(entries.join("|"));
}
function buildCssCasDepProof(depsAbs, moduleMetaById, workspaceRoot, dirDeps) {
  const proofs = [];
  const seenDirs = /* @__PURE__ */ new Set();
  for (const dependency of dirDeps ?? []) {
    if (!dependency || typeof dependency.dir !== "string" || dependency.dir.length === 0) continue;
    const key = `${path6.resolve(dependency.dir)}\0${dependency.glob ?? ""}`;
    if (seenDirs.has(key)) continue;
    seenDirs.add(key);
    proofs.push(proveCssDirDependency(dependency));
  }
  const seen = /* @__PURE__ */ new Set();
  for (const depAbs of depsAbs) {
    const abs = path6.resolve(depAbs);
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
function cssDirMembershipCurrent(depsProof) {
  return !Array.isArray(depsProof) || depsProof.every((proof) => !isCssCasDirProof(proof) || cssDirProofCurrent(proof));
}
function cssDepProofIsCurrent(depsProof) {
  return Array.isArray(depsProof) && depsProof.every((proof) => isCssCasDirProof(proof) ? cssDirProofCurrent(proof) : fileProofContentCurrent(proof));
}

// src/core/loaders/tailwind3-capability.ts
import crypto2 from "crypto";
import fs6 from "fs";
import { createRequire as createRequire3 } from "module";
import path7 from "path";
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
var sha256 = (data) => crypto2.createHash("sha256").update(data).digest("hex");
var RELATIVE_REQUIRE = /require\(\s*["'](\.{1,2}\/[^"']+)["']\s*\)/g;
function resolveRelative(fromFile, specifier) {
  const base = path7.resolve(path7.dirname(fromFile), specifier);
  for (const candidate of [base, `${base}.js`, `${base}.json`, path7.join(base, "index.js")]) {
    try {
      if (fs6.statSync(candidate).isFile()) return candidate;
    } catch {
    }
  }
  return null;
}
function tailwind3CapabilityModules(packageDir, roots = TAILWIND3_CAPABILITY_ROOTS) {
  const pkg = path7.resolve(packageDir);
  const out = {};
  const queue = [];
  for (const root of roots) {
    const file = path7.join(pkg, root);
    try {
      if (!fs6.statSync(file).isFile()) return null;
    } catch {
      return null;
    }
    queue.push(file);
  }
  while (queue.length > 0) {
    const file = queue.pop();
    const rel = path7.relative(pkg, file).split(path7.sep).join("/");
    if (rel in out) continue;
    if (rel.startsWith("../")) return null;
    const bytes = fs6.readFileSync(file);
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
  const pkg = path7.resolve(packageDir);
  const outDir = path7.join(pkg, "out");
  const files = {};
  const walk = (dir) => {
    let entries;
    try {
      entries = fs6.readdirSync(dir, { withFileTypes: true });
    } catch {
      return false;
    }
    for (const entry of entries) {
      const abs = path7.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!walk(abs)) return false;
      } else if (entry.isFile() && entry.name.endsWith(".js")) {
        files[path7.relative(pkg, abs).split(path7.sep).join("/")] = sha256(fs6.readFileSync(abs));
      }
    }
    return true;
  };
  if (!walk(outDir) || Object.keys(files).length === 0) return null;
  return files;
}
var admissionByPackage = /* @__PURE__ */ new Map();
function packageKey(dir) {
  let head = path7.resolve(dir);
  const tail = [];
  while (true) {
    try {
      return path7.join(fs6.realpathSync(head), ...tail);
    } catch {
      const parent = path7.dirname(head);
      if (parent === head) return path7.resolve(dir);
      tail.unshift(path7.basename(head));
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
    fastGlobDir = path7.dirname(createRequire3(path7.join(pkg, "package.json")).resolve("fast-glob/package.json"));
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
function tailwind3PipelineAdmissionReason(rootDir) {
  let packageDir;
  try {
    packageDir = path7.dirname(createRequire3(path7.join(path7.resolve(rootDir), "package.json")).resolve("tailwindcss/package.json"));
  } catch {
    return "tailwind3-capability-unresolvable";
  }
  return tailwind3CapabilityAdmission(packageDir).reason;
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
var passStats = { passes: 0, redone: 0, proofs: 0 };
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
var LOCKFILE_CANDIDATES = ["pnpm-lock.yaml", "package-lock.json", "yarn.lock", "bun.lock", "bun.lockb"];
var oraclesByRoot = /* @__PURE__ */ new Map();
function readRawPostcssPlugins(configFile) {
  if (!configFile) return { state: "none" };
  const base = path8.basename(configFile);
  const ext = path8.extname(base);
  let config;
  try {
    if (base === "package.json") {
      config = JSON.parse(fs7.readFileSync(configFile, "utf8")).postcss;
    } else if (ext === ".json" || base === ".postcssrc") {
      config = JSON.parse(fs7.readFileSync(configFile, "utf8"));
    } else if (ext === ".mjs" || ext === ".js" && nearestPackageType(configFile) === "module") {
      return { state: "unavailable", reason: "esm-config" };
    } else if (ext === ".js" || ext === ".cjs") {
      const req = createRequire4(configFile);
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
  let dir = path8.dirname(file);
  while (true) {
    try {
      return String(JSON.parse(fs7.readFileSync(path8.join(dir, "package.json"), "utf8")).type ?? "commonjs");
    } catch {
    }
    const parent = path8.dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
}
function tailwindResolveConfigPath(rootDir) {
  try {
    const req = createRequire4(path8.join(rootDir, "package.json"));
    const lib = path8.dirname(req.resolve("tailwindcss"));
    const mod = req(firstResolvablePath(req, [path8.join(lib, "util", "resolveConfigPath.js"), path8.join(lib, "lib", "util", "resolveConfigPath.js")]));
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
  const req = createRequire4(path8.join(rootDir, "package.json"));
  const entry = req.resolve("tailwindcss");
  const lib = path8.dirname(entry);
  const tailwindRequire = createRequire4(entry);
  const resolveConfig = req(firstResolvablePath(req, ["tailwindcss/resolveConfig"]));
  const content = req(firstResolvablePath(req, [path8.join(lib, "lib", "content.js"), path8.join(lib, "content.js")]));
  const fastGlob = tailwindRequire("fast-glob");
  const resolved = resolveConfig(userConfig);
  const items = Array.isArray(resolved?.content?.files) ? resolved.content.files : [];
  const raw = items.filter((item) => !!item && typeof item === "object" && typeof item.raw === "string");
  const patterns = content.parseCandidateFiles({ userConfigPath: configPath, tailwindConfig: resolved }, resolved).map((item) => item.pattern);
  const files = fastGlob.sync(patterns, { absolute: true }).filter((file) => !GRAPH_SCRIPT_CONTENT.test(file)).sort();
  return { files, raw };
}
function globTailwindContent(rootDir, patterns) {
  const req = createRequire4(path8.join(rootDir, "package.json"));
  const fastGlob = createRequire4(req.resolve("tailwindcss"))("fast-glob");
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
function relistTailwindContentDirs(rootDir, patterns, recordedDirs, moved, members, statics, canonical) {
  if (moved.length === 0 || moved.length > 16) return null;
  const req = createRequire4(path8.join(rootDir, "package.json"));
  const fastGlobEntry = createRequire4(req.resolve("tailwindcss")).resolve("fast-glob");
  const micromatch = createRequire4(fastGlobEntry)("micromatch");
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
    if (leaf.includes("**") || leaf === "" || !path8.isAbsolute(base)) return null;
    if (rest.length === 1) forms.push({ base, recursive: false, matches: micromatch.matcher(leaf, matchOptions) });
    else if (rest.length === 2 && rest[0] === "**") forms.push({ base, recursive: true, matches: micromatch.matcher(leaf, matchOptions) });
    else return null;
  }
  const formsFor = (dir) => forms.filter((form) => {
    if (dir === form.base) return true;
    if (!form.recursive) return false;
    const relative = path8.relative(form.base, dir);
    return !!relative && !relative.startsWith("..") && !path8.isAbsolute(relative) && relative.split(path8.sep).every((part) => !part.startsWith("."));
  });
  const listedBy = (dir, name) => formsFor(dir).some((form) => form.matches(name));
  const staticMembers = /* @__PURE__ */ new Set();
  for (const [file, present] of Object.entries(statics)) if (present) staticMembers.add(canonical(file));
  const movedSet = new Set(moved);
  const next = new Set(staticMembers);
  for (const member of members) {
    const dir = path8.dirname(member);
    if (recordedDirs.has(dir) && listedBy(dir, path8.basename(member))) {
      if (!movedSet.has(dir)) next.add(member);
    } else if (!staticMembers.has(member)) {
      return null;
    }
  }
  for (const dir of moved) {
    if (!recordedDirs.has(dir) || canonical(dir) !== dir) return null;
    let entries;
    try {
      entries = fs7.readdirSync(dir, { withFileTypes: true });
    } catch {
      return null;
    }
    const listedDirs = /* @__PURE__ */ new Set();
    for (const entry of entries) {
      const full = path8.join(dir, entry.name);
      if (entry.isSymbolicLink()) return null;
      if (entry.isDirectory()) {
        if (!recordedDirs.has(full)) return null;
        listedDirs.add(full);
        continue;
      }
      if (entry.isFile() && listedBy(dir, entry.name)) next.add(full);
    }
    for (const recorded of recordedDirs) {
      if (path8.dirname(recorded) === dir && recorded !== dir && !listedDirs.has(recorded)) return null;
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
    const candidate = path8.join(rootDir, name);
    try {
      if (fs7.statSync(candidate).isFile()) return candidate;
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
  const key = `${path8.resolve(rootDir)}\0${path8.resolve(stateDir)}`;
  const cached = oraclesByRoot.get(key);
  if (cached !== void 0) return cached;
  let oracle = null;
  try {
    oracle = createOracle(path8.resolve(rootDir), path8.resolve(stateDir));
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
  return oracleUnavailableByKey.get(`${path8.resolve(rootDir)}\0${path8.resolve(stateDir)}`) ?? null;
}
function createOracle(rootDir, stateDir) {
  const req = createRequire4(path8.join(rootDir, "package.json"));
  let entry;
  let version;
  try {
    entry = req.resolve("tailwindcss");
    version = String(req("tailwindcss/package.json").version ?? "");
  } catch (err) {
    throw new Error(`tailwindcss is not resolvable from ${rootDir}: ${err instanceof Error ? err.message : String(err)}`);
  }
  if (!version.startsWith("3.")) throw new Error(`tailwindcss ${version} is not a Tailwind 3 compiler`);
  const capability = tailwind3CapabilityAdmission(path8.dirname(req.resolve("tailwindcss/package.json")));
  if (!capability.admitted) throw new Error(`tailwindcss ${version}: ${capability.reason}`);
  const lib = path8.dirname(entry);
  const modulePaths = {
    loadConfig: firstResolvablePath(req, [path8.join(lib, "lib", "load-config.js"), path8.join(lib, "load-config.js")]),
    getModuleDependencies: firstResolvablePath(req, [path8.join(lib, "lib", "getModuleDependencies.js")]),
    resolveConfig: firstResolvablePath(req, ["tailwindcss/resolveConfig"]),
    setupContextUtils: firstResolvablePath(req, [path8.join(lib, "lib", "setupContextUtils.js")]),
    generateRules: firstResolvablePath(req, [path8.join(lib, "lib", "generateRules.js")]),
    defaultExtractor: firstResolvablePath(req, [path8.join(lib, "lib", "defaultExtractor.js")])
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
      source = fs7.readFileSync(file, "utf8");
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
    const configRequire = createRequire4(configPath);
    for (const file of [configPath, ...files]) {
      for (const specifier of bareSpecifiers(file)) {
        let entry2;
        try {
          entry2 = configRequire.resolve(specifier);
        } catch {
          continue;
        }
        if (!path8.isAbsolute(entry2)) continue;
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
    let dir = rootDir;
    for (let depth = 0; depth < 6; depth++) {
      for (const name of LOCKFILE_CANDIDATES) {
        const candidate = path8.join(dir, name);
        try {
          if (fs7.statSync(candidate).isFile()) return candidate;
        } catch {
        }
      }
      const parent = path8.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
    return null;
  };
  const fileDigest = (file) => {
    try {
      return crypto3.createHash("sha256").update(fs7.readFileSync(file)).digest("hex");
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
      stateDir,
      // v2: the PostCSS config files are inputs (they may name the Tailwind config).
      // The measured effect is unchanged for a default-path config, so its identity is.
      key: `tailwind-demand:v2:${rootDir}`,
      discover: () => {
        const lockfile = lockfilePath();
        const inputs = new Set(LOCKFILE_CANDIDATES.map((name) => path8.join(rootDir, name)));
        if (lockfile) inputs.add(lockfile);
        for (const file of postcssConfigDiscovery(rootDir).files) inputs.add(file);
        const configPath = oracleConfigPath();
        if (!configPath) return [...TAILWIND_CONFIG_CANDIDATES.map((name) => path8.join(rootDir, name)), ...inputs];
        return [configPath, ...configDependencies(configPath), ...inputs];
      },
      // The effect: the compiler version, the configured semantics (format-free),
      // the package environment (lockfile bytes) and the bytes of every module
      // the config pulls in (plugins and their relative modules). A reformatted
      // config keeps the identity; a changed plugin or lockfile does not.
      measure: () => {
        const declared = declaredConfigPath();
        const configPath = declared ?? tailwindConfigPath(rootDir);
        const lockfile = lockfilePath();
        const dependencies = configPath ? configDependencies(configPath).sort() : [];
        return {
          tailwind: version,
          // Only a declared path that differs from the default search is part of the
          // effect (default-path projects keep their identity and every fact).
          ...declared !== null && declared !== tailwindConfigPath(rootDir) ? { configPath: path8.relative(rootDir, declared) } : {},
          config: normalizeConfigValue(measuredUserConfig = loadUserConfig()),
          lockfile: lockfile ? fileDigest(lockfile) : "none",
          dependencies: dependencies.map((file) => [path8.relative(rootDir, file), fileDigest(file)])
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
      const extension = path8.extname(filePath).slice(1);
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
    const contentModule = req(firstResolvablePath(req, [path8.join(lib, "lib", "content.js"), path8.join(lib, "content.js")]));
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
import fs8 from "fs";
import os2 from "os";
import path9 from "path";
import { createRequire as createRequire5 } from "module";
import { fileURLToPath, pathToFileURL } from "url";
import { threadId as threadId2, Worker } from "worker_threads";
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
    stat = fs8.statSync(filePath);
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
    raw = fs8.readFileSync(filePath);
  } catch {
    statKeyedContentHashes.delete(filePath);
    return null;
  }
  const contentHash = getCacheKey(raw);
  statKeyedContentHashes.set(filePath, { statKey, contentHash });
  return { contentHash, raw };
}
function admitStatKeyedContentHash(filePath, statKey, contentHash) {
  statKeyedContentHashes.set(filePath, { statKey, contentHash });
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
  return path9.join(process.env.IONIFY_STATE_DIR || path9.join(rootDir, ".ionify"), "css-demand");
}
function canonicalPath(filePath) {
  const abs = path9.resolve(filePath);
  try {
    return fs8.realpathSync.native(abs);
  } catch {
    return abs;
  }
}
function sourceFactPath(rootDir, filePath, contentHash, recipe) {
  const key = getCacheKey(
    `css-demand-source:v${CSS_CLASS_EXTRACTOR_VERSION}:${recipe}:${canonicalPath(filePath)}:${contentHash}`
  );
  return path9.join(cssDemandRoot(rootDir), "sources", `${key}.json`);
}
function demandRecipe(rootDir) {
  return tailwindDemandOracle(rootDir, path9.dirname(cssDemandRoot(rootDir)))?.recipe ?? CONSERVATIVE_DEMAND_RECIPE;
}
var demandPassDepth = 0;
var pendingFactWrites = null;
function inDemandPass(rootDir, run) {
  const outermost = demandPassDepth === 0;
  if (outermost) pendingFactWrites = /* @__PURE__ */ new Map();
  demandPassDepth += 1;
  try {
    return withTailwindDemandPass(rootDir, path9.dirname(cssDemandRoot(rootDir)), () => run());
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
    fs8.mkdirSync(path9.dirname(diskPath), { recursive: true });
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
      const dir = path9.dirname(diskPath);
      if (!dirs.has(dir)) {
        fs8.mkdirSync(dir, { recursive: true });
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
  return path9.join(cssDemandRoot(rootDir), "proofs", `${key}.json`);
}
function readJson(filePath) {
  try {
    return JSON.parse(fs8.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}
function writeJson(filePath, value) {
  fs8.mkdirSync(path9.dirname(filePath), { recursive: true });
  writeJsonInto(filePath, value);
}
function writeJsonInto(filePath, value, serialize = serializeJson) {
  const tmp = `${filePath}.${process.pid}.${threadId2}.${Date.now()}.tmp`;
  fs8.writeFileSync(tmp, serialize(value), "utf8");
  fs8.renameSync(tmp, filePath);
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
  const oracle = tailwindDemandOracle(rootDir, path9.dirname(cssDemandRoot(rootDir)));
  const recipe = oracle?.recipe ?? CONSERVATIVE_DEMAND_RECIPE;
  const cacheKey = `${canonical}:${contentHash}:${recipe}`;
  const memory = inMemorySourceFacts.get(cacheKey);
  if (memory) {
    profile.cacheHits += 1;
    profile.tokens += memory.tokenCount;
    return memory;
  }
  const diskPath = sourceFactPath(rootDir, filePath, contentHash, recipe);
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
      raw = fs8.readFileSync(filePath);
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
  const reusedTokens = oracle && previousContentHash && previousContentHash !== contentHash ? classifiedTokensOf(rootDir, filePath, canonical, previousContentHash, recipe, candidates) : null;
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
  profile.extractionMs += nowMs() - started;
  profile.filesScanned += 1;
  profile.cacheMisses += 1;
  profile.tokens += fact.tokenCount;
  inMemorySourceFacts.set(cacheKey, fact);
  persistSourceFact(diskPath, fact);
  return fact;
}
function classifiedTokensOf(rootDir, filePath, canonical, contentHash, recipe, candidates) {
  const previous = inMemorySourceFacts.get(`${canonical}:${contentHash}:${recipe}`) ?? readJson(sourceFactPath(rootDir, filePath, contentHash, recipe));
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
function cssDemandCountersLine() {
  const pass = tailwindDemandPassStats();
  return `configProofs=${pass.proofs} passes=${pass.passes} passRedo=${pass.redone} inProcessFacts=${sourceFactsExtracted} classReuse=${classificationReuses} listingReuse=${contentListingTotals.listingReuse} relists=${contentListingTotals.relists} confirmListings=${contentConfirmListingsTotal}`;
}
function admitWorkerSourceFact(filePath, statKey, fact) {
  admitStatKeyedContentHash(filePath, statKey, fact.contentHash);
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
  const dependencyHash = getCacheKey(sortedDeps.map((dep) => {
    const fact = sourceFacts.find((item) => item.filePath === dep);
    return `${dep}:${fact?.contentHash ?? "unknown"}`;
  }).join("|"));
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
    const persisted = readJson(graphStampIndexPath(rootDir));
    const persistedPaths = persisted?.version === 3 && persisted.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && persisted.recipe === demandRecipe(rootDir) ? Object.keys(persisted.entries) : [];
    if (persistedPaths.length > 0) {
      const canonicalRoot = canonicalPath(rootDir);
      const stableFiles = persistedPaths.sort().map((relative) => path9.join(canonicalRoot, relative));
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
var CSS_CLASS_SELECTOR = /\.(-?[_a-zA-Z\\](?:\\.|[_a-zA-Z0-9-])*)/g;
var CSS_IMPORT = /@import\s+(?:url\(\s*)?["']([^"']+)["']/g;
function resolveCssImport(fromFile, specifier) {
  if (/^(?:[a-z]+:)?\/\//i.test(specifier) || specifier.startsWith("data:")) return null;
  const relative = specifier.startsWith(".") || specifier.startsWith("/") ? path9.resolve(path9.dirname(fromFile), specifier) : null;
  if (relative) return fs8.existsSync(relative) ? relative : null;
  try {
    return createRequire5(fromFile).resolve(specifier);
  } catch {
    return null;
  }
}
function registerCssDemandStylesheets(rootDir, cssFiles) {
  const names = /* @__PURE__ */ new Set();
  const seen = /* @__PURE__ */ new Set();
  const queue = cssFiles.map((file) => path9.resolve(file));
  while (queue.length > 0 && seen.size < 500) {
    const file = queue.shift();
    if (seen.has(file)) continue;
    seen.add(file);
    let text;
    try {
      text = fs8.readFileSync(file, "utf8");
    } catch {
      continue;
    }
    for (const match of text.matchAll(CSS_CLASS_SELECTOR)) names.add(match[1].replace(/\\(.)/g, "$1"));
    for (const match of text.matchAll(CSS_IMPORT)) {
      const resolved = resolveCssImport(file, match[1]);
      if (resolved && !seen.has(resolved)) queue.push(resolved);
    }
  }
  const hash = names.size > 0 ? getCacheKey(`css-demand-stylesheet-classes:v1
${Array.from(names).sort().join("\n")}`) : "";
  stylesheetClassesByRoot.set(canonicalPath(rootDir), { names, hash });
}
function currentLayerHash(rootDir) {
  return stylesheetClassesByRoot.get(canonicalPath(rootDir))?.hash ?? "";
}
function demandIdentityOf(rootDir, fact) {
  if (fact.uncertain) return `content:${fact.contentHash}`;
  const classes = stylesheetClassesByRoot.get(canonicalPath(rootDir))?.names;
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
      stat = fs8.statSync(dir, { throwIfNoEntry: false });
    } catch {
      return false;
    }
    if (!stat || !stat.isDirectory() || dirStatKey(stat) !== key) return false;
  }
  return true;
}
function fileExists(file) {
  try {
    return fs8.statSync(file, { throwIfNoEntry: false })?.isFile() === true;
  } catch {
    return false;
  }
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
function contentMembershipCurrent(rootDir, membership, observed) {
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
      stat = fs8.statSync(dir, { throwIfNoEntry: false });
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
      if (fs8.statSync(dir, { throwIfNoEntry: false }) !== void 0) return false;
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
  const stateDir = path9.dirname(cssDemandRoot(rootDir));
  const oracle = tailwindDemandOracle(rootDir, stateDir);
  if (!oracle) return null;
  const recipe = oracle.recipe;
  const canonicalRoot = canonicalPath(rootDir);
  const persisted = readJson(graphStampIndexPath(rootDir));
  let membership = null;
  const registerObserved = {};
  if (persisted?.version === 3 && persisted.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && persisted.recipe === recipe && persisted.content && persisted.content.root === canonicalRoot && contentMembershipCurrent(rootDir, persisted.content, registerObserved)) {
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
  const index = readJson(path9.join(stateDir, "css-demand", "graph-stamp.v2.json"));
  if (!index || index.version !== 3 || index.stamp !== stamp) return { proven: false, reason: "stamp", movedMembers: [] };
  if (!index.content) return { proven: true };
  const observed = {};
  if (!contentMembershipCurrent(index.content.root, index.content, observed)) {
    return { proven: false, reason: "membership", movedMembers: [] };
  }
  const movedMembers = [];
  const restated = {};
  for (const [relative, entry] of Object.entries(index.entries)) {
    const abs = path9.join(index.content.root, relative);
    let stat;
    if (observations) {
      stat = observePath(observations, abs) ?? void 0;
    } else {
      try {
        stat = fs8.statSync(abs, { throwIfNoEntry: false });
      } catch {
        stat = void 0;
      }
    }
    if (!stat || !stat.isFile()) return { proven: false, reason: "membership", movedMembers: [] };
    const statKey = statIdentityKey(stat);
    if (statKey === entry.statKey) continue;
    if (typeof entry.contentHash === "string" && memberContentHash(abs) === entry.contentHash) {
      restated[relative] = statKey;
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
function memberContentHash(file) {
  try {
    return getCacheKey(fs8.readFileSync(file));
  } catch {
    return null;
  }
}
function recordRestoredContentIdentities(stateDir, index, fresh, restated) {
  const indexPath = path9.join(stateDir, "css-demand", "graph-stamp.v2.json");
  try {
    const current = readJson(indexPath);
    if (!current || current.version !== 3 || current.stamp !== index.stamp || !current.content) return;
    const entries = { ...current.entries };
    for (const [relative, statKey] of Object.entries(restated)) {
      if (entries[relative]) entries[relative] = { ...entries[relative], statKey };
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
  const stateDir = path9.dirname(cssDemandRoot(rootDir));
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
    const file = path9.join(cssDemandRoot(rootDir), "virtual", `${hash}.json`);
    try {
      if (!fs8.existsSync(file)) writeJson(file, { version: 1, hash, body });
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
  return path9.join(cssDemandRoot(rootDir), "graph-stamp.v2.json");
}
function computePersistedStableTopologyStamp(rootDir, changedFiles, persisted) {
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
  if ((persisted.layerHash ?? "") !== currentLayerHash(rootDir)) return null;
  let candidates = changedFiles;
  let content = persisted.content;
  if (persisted.content) {
    if (persisted.content.root !== rootCanonical) return null;
    const observed = {};
    if (!contentMembershipCurrent(rootDir, persisted.content, observed)) return null;
    if (observed.fresh) content = { ...persisted.content, dirs: observed.fresh.dirs, absentDirs: observed.fresh.absentDirs };
    const statChanged = [];
    for (const [relative, entry] of Object.entries(previousEntries)) {
      const file = path9.join(rootCanonical, relative);
      let stat;
      try {
        stat = fs8.statSync(file, { throwIfNoEntry: false });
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
    const rel = path9.relative(rootCanonical, canonical).split(path9.sep).join("/");
    if (rel.startsWith("../")) return null;
    if (!previousEntries[rel]) {
      continue;
    }
    let stat;
    try {
      stat = fs8.statSync(canonical);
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
        writeJson(graphStampIndexPath(rootDir), {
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
    writeJson(graphStampIndexPath(rootDir), {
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
function refreshCssDemandGraphContentStamp(rootDir, changedFiles) {
  return inDemandPass(rootDir, () => refreshCssDemandGraphContentStampInPass(rootDir, changedFiles));
}
function refreshCssDemandGraphContentStampInPass(rootDir, changedFiles) {
  const persisted = readJson(graphStampIndexPath(rootDir));
  if (persisted?.version !== 3 || persisted.extractorVersion !== CSS_CLASS_EXTRACTOR_VERSION || persisted.recipe !== demandRecipe(rootDir)) {
    return null;
  }
  return computePersistedStableTopologyStamp(rootDir, changedFiles, persisted);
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
  const persisted = readJson(indexPath);
  const layerHash = currentLayerHash(rootDir);
  const previousEntries = persisted?.version === 3 && persisted.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && persisted.recipe === recipe && (persisted.layerHash ?? "") === layerHash ? persisted.entries : {};
  const previousStamp = typeof persisted?.stamp === "string" && persisted.stamp.length > 0 ? persisted.stamp : (() => {
    const previousDemandEntries = Object.values(previousEntries).map((entry) => entry.demandEntry).sort();
    return previousDemandEntries.length > 0 ? getCacheKey(`css-demand-graph-stamp:v2
${previousDemandEntries.join("\n")}`) : null;
  })();
  const stableChangedFiles = options?.stableTopologyChangedFiles;
  if (stableChangedFiles && previousStamp && Object.keys(previousEntries).length === files.length) {
    const compact = computePersistedStableTopologyStamp(rootDir, stableChangedFiles, persisted);
    if (compact) return compact;
  }
  const nextEntries = {};
  const entries = [];
  for (const file of files) {
    const rel = path9.relative(rootCanonical, file).split(path9.sep).join("/");
    let stat;
    try {
      stat = fs8.statSync(file);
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
    const fact = loadOrExtractSourceFact(rootDir, file, profile);
    if (!fact) continue;
    const demandIdentity = demandIdentityOf(rootDir, fact);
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
var CSS_DEMAND_PARALLEL_MIN_FILES = 64;
var CSS_DEMAND_WORKER_FILE_BATCH = 16;
var CSS_DEMAND_WORKER_CANDIDATE_BATCH = 256;
function cssDemandWorkerExtractFile(rootDir, oracle, recipe, file) {
  let stat;
  try {
    stat = fs8.statSync(file);
  } catch {
    return { kind: "none", file };
  }
  if (!stat.isFile()) return { kind: "none", file };
  const statKey = statIdentityKey(stat);
  let raw;
  try {
    raw = fs8.readFileSync(file);
  } catch {
    return { kind: "none", file };
  }
  const contentHash = getCacheKey(raw);
  const canonical = canonicalPath(file);
  const disk = readJson(sourceFactPath(rootDir, file, contentHash, recipe));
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
function cssDemandWorkerCount(requested) {
  const fromEnv = Number.parseInt(process.env.IONIFY_CSS_DEMAND_WORKERS ?? "", 10);
  const value = requested ?? (Number.isFinite(fromEnv) ? fromEnv : void 0);
  if (value !== void 0) return Math.max(1, Math.min(32, value));
  return Math.max(1, Math.min(4, os2.availableParallelism() - 1));
}
function cssDemandWorkerEntry() {
  const here = fileURLToPath(import.meta.url);
  const dir = path9.dirname(here);
  for (const candidate of [
    path9.join(dir, "css-demand-worker.js"),
    path9.join(dir, "..", "css-demand-worker.js")
  ]) {
    if (fs8.existsSync(candidate)) return candidate;
  }
  const source = path9.join(dir, "css-demand-worker.ts");
  if (!here.endsWith(".ts") || !fs8.existsSync(source)) return null;
  let tsLoader;
  try {
    tsLoader = import.meta.resolve("tsx/esm/api");
  } catch {
    return null;
  }
  const tsconfig = path9.resolve(dir, "..", "..", "..", "tsconfig.json");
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
        env: process.env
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
  if (!files) return { files: 0 };
  computeCssDemandGraphContentStamp(rootDir);
  await awaitCssDemandFactWrites();
  return { files: files.length };
}
function startCssDemandColdPrefetch(rootDir, ionifyDir) {
  if (coldPrefetch) return { started: false, reason: "already-running" };
  const stateDir = path9.dirname(cssDemandRoot(rootDir));
  if (fs8.existsSync(cssDemandRoot(rootDir))) return { started: false, reason: "cssa-state" };
  if (fs8.existsSync(path9.join(stateDir, CONFIG_EFFECTS_STATE_ENTRY))) return { started: false, reason: "config-effects-state" };
  if (fs8.existsSync(path9.join(ionifyDir, "production-publication"))) return { started: false, reason: "publication-state" };
  try {
    const req = createRequire5(path9.join(rootDir, "package.json"));
    const version = String(JSON.parse(fs8.readFileSync(req.resolve("tailwindcss/package.json"), "utf8")).version ?? "");
    if (!version.startsWith("3.")) return { started: false, reason: `tailwind-${version.split(".")[0] || "unknown"}` };
  } catch {
    return { started: false, reason: "no-tailwind" };
  }
  const configNames = ["js", "cjs", "mjs", "ts", "cts", "mts"];
  if (!configNames.some((ext) => fs8.existsSync(path9.join(rootDir, `tailwind.config.${ext}`)))) {
    return { started: false, reason: "no-tailwind-config" };
  }
  const postcssConfig = [
    ...configNames.map((ext) => `postcss.config.${ext}`),
    ".postcssrc",
    ".postcssrc.json",
    ".postcssrc.js",
    ".postcssrc.cjs"
  ].map((name) => path9.join(rootDir, name)).find((file) => fs8.existsSync(file));
  let namesTailwind = false;
  try {
    namesTailwind = postcssConfig !== void 0 && /(^|[^@\w/-])tailwindcss\b/.test(fs8.readFileSync(postcssConfig, "utf8"));
  } catch {
    namesTailwind = false;
  }
  if (!namesTailwind) return { started: false, reason: "no-postcss-tailwind" };
  const entry = cssDemandWorkerEntry();
  if (!entry) return { started: false, reason: "worker-module-unavailable" };
  let worker;
  try {
    worker = new Worker(entry, { workerData: { rootDir, stateDir, prefetch: true }, env: process.env });
  } catch {
    return { started: false, reason: "worker-spawn-failed" };
  }
  worker.unref();
  const result = new Promise((resolve) => {
    worker.once(
      "message",
      (message) => resolve(
        message?.type === "prefetched" ? { ok: true, files: Number(message.files ?? 0) } : { ok: false, reason: String(message?.error ?? message?.type ?? "message") }
      )
    );
    worker.once("error", (err) => resolve({ ok: false, reason: err.message }));
    worker.once("exit", (code) => resolve({ ok: false, reason: `exit-${code}` }));
  });
  coldPrefetch = { worker, started: nowMs(), stateDir, result };
  return { started: true };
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
  } else {
    outcome = settled ? `failed:${settled.reason.replace(/\s+/g, "_").slice(0, 120)}` : "terminated";
    discardColdPrefetchState(running.stateDir);
  }
  const now = nowMs();
  return { outcome, files, ms: Math.round(now - running.started), waitMs: Math.round(now - waitStart) };
}
function discardColdPrefetchState(stateDir) {
  for (const dir of [path9.join(stateDir, "css-demand"), path9.join(stateDir, CONFIG_EFFECTS_STATE_ENTRY)]) {
    try {
      fs8.rmSync(dir, { recursive: true, force: true });
    } catch {
    }
  }
}
function discardCssDemandColdPrefetchState(rootDir) {
  discardColdPrefetchState(path9.dirname(cssDemandRoot(rootDir)));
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
async function writeFactFilesAsync(writes) {
  const dirs = new Set(writes.map(([diskPath]) => path9.dirname(diskPath)));
  for (const dir of dirs) {
    try {
      await fs8.promises.mkdir(dir, { recursive: true });
    } catch {
    }
  }
  let next = 0;
  const writer = async () => {
    while (next < writes.length) {
      const [diskPath, fact] = writes[next++];
      const tmp = `${diskPath}.${process.pid}.${threadId2}.${next}.tmp`;
      try {
        await fs8.promises.writeFile(tmp, serializeFactJson(fact), "utf8");
        await fs8.promises.rename(tmp, diskPath);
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
  const stateDir = path9.dirname(cssDemandRoot(rootDir));
  const writes = [];
  const outcome = await withTailwindDemandPassAsync(rootDir, stateDir, async (oracle, recipe) => {
    writes.length = 0;
    if (!oracle || !recipe) return "oracle-unavailable";
    const persisted = readJson(graphStampIndexPath(rootDir));
    const indexed = persisted?.version === 3 && persisted.extractorVersion === CSS_CLASS_EXTRACTOR_VERSION && persisted.recipe === recipe ? persisted.entries : {};
    const rootCanonical = canonicalPath(rootDir);
    const needed = [];
    for (const file of new Set(files)) {
      if (!isCssDemandSourceFile(file) && !contentSetMembers.has(file)) continue;
      let stat;
      try {
        stat = fs8.statSync(file);
      } catch {
        continue;
      }
      if (!stat.isFile()) continue;
      const statKey = statIdentityKey(stat);
      const rel = path9.relative(rootCanonical, file).split(path9.sep).join("/");
      if (indexed[rel]?.statKey === statKey) continue;
      const memo = statKeyedContentHashes.get(file);
      if (memo?.statKey === statKey && inMemorySourceFacts.has(`${canonicalPath(file)}:${memo.contentHash}:${recipe}`)) {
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
  loadSwc,
  loadPostcss,
  loadPostcssLoadConfig,
  loadPostcssModules,
  loadPostcssModulesFileLoader,
  loadSelfsigned,
  CSS_LIKE_EXTENSIONS,
  isCssLikeExt,
  isCssLikePath,
  isCssModuleLikePath,
  cssImportMode,
  cssImportModeInjects,
  stripModuleQuery,
  WS_MODULE_PREFIX,
  resolveWorkspaceRoot,
  toWsModuleId,
  fromWsModuleId,
  fileStatIdentity,
  sameFileStatIdentity,
  takePathObservationCounters,
  observePath,
  isSourceFreshnessScoped,
  containsCallable,
  callableSourceIdentity,
  CONFIG_EFFECTS_STATE_ENTRY,
  tailwind3PipelineAdmissionReason,
  pinTailwindDemandOracle,
  readRawPostcssPlugins,
  tailwindConfigDeclaration,
  tailwindContentOutsideGraph,
  classifyTailwindPostcssPlugins,
  resolveBuildOutDir,
  assertOutDirIsolated,
  TAILWIND4_POSTCSS_PLUGIN,
  pathAtOrInside,
  publishBuildOutDirForCss,
  unrecordedStateDirs,
  tailwind4Compiler,
  applyTailwind4SourcePolicy,
  walkCssDirDependency,
  postcssConfigDiscovery,
  cssConfigEffect,
  cssConfigEffectIdentity,
  cssMetaTailwindCompiled,
  postcssConfigRecordId,
  cssMetaConcealsUnloadedPostcssConfig,
  cssArtifactProofDeps,
  cssArtifactRecipeHash,
  computeDepsContentStampHash,
  buildCssCasDepProof,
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
  refreshCssDemandGraphContentStamp,
  requiresCssDemandGraphContentStamp,
  computeCssDemandGraphContentStamp,
  cssDemandWorkerExtractFile,
  runCssDemandColdPrefetch,
  startCssDemandColdPrefetch,
  settleCssDemandColdPrefetch,
  discardCssDemandColdPrefetchState,
  cancelCssDemandColdPrefetch,
  extractCssDemandSourceFactsParallel
};
