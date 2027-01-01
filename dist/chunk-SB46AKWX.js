#!/usr/bin/env node
import {
  WS_MODULE_PREFIX,
  fromWsModuleId,
  getCompiledSourceExtensions,
  isCssLikeExt,
  loadSwc,
  native,
  toWsModuleId,
  tryParseImports,
  tryParseModuleMetadata
} from "./chunk-3MCVXBBW.js";
import {
  init_esm_shims
} from "./chunk-N7RHLGQS.js";

// src/core/deps/registry.ts
init_esm_shims();
import fs from "fs";
import path from "path";
var registry = /* @__PURE__ */ new Map();
function computeStableDepFileName(options) {
  const pkgVersion = options.packageVersion || "0.0.0";
  const authority = native?.stableDepArtifactFileName;
  if (typeof authority !== "function") {
    throw new Error(
      "[Ionify] DPL dependency identity authority is unavailable; rebuild the native Ionify binding"
    );
  }
  const fileName = authority(
    options.entryPath,
    options.packageName,
    pkgVersion,
    options.subpath ?? void 0
  );
  if (typeof fileName !== "string" || fileName.length === 0) {
    throw new Error("[Ionify] DPL dependency identity authority returned an invalid artifact name");
  }
  return fileName;
}
function registerDepEntry(entry) {
  const fileName = computeStableDepFileName({
    entryPath: entry.entryPath,
    packageName: entry.packageName,
    packageVersion: entry.packageVersion,
    subpath: entry.subpath
  });
  const existing = registry.get(fileName);
  if (existing) {
    return existing;
  }
  const record = { ...entry, fileName };
  registry.set(fileName, record);
  return record;
}
function getDepEntry(fileName) {
  return registry.get(fileName);
}
function cacheDepRegistration(entry, workspaceRoot) {
  const entryModuleId = toWsModuleId(entry.entryPath, workspaceRoot);
  const relative = path.relative(path.resolve(workspaceRoot), path.resolve(entry.entryPath));
  const entryWorkspacePath = entryModuleId && relative && !path.isAbsolute(relative) && relative.split(path.sep).every((part) => part && part !== "." && part !== "..") ? relative.split(path.sep).join("/") : null;
  return {
    fileName: entry.fileName,
    entryModuleId,
    entryWorkspacePath,
    // Linked packages may live outside the workspace. Their local path is safe
    // only for this workspace instance; a cross-machine restore fails closed.
    localEntryPath: entryWorkspacePath ? null : entry.entryPath,
    packageName: entry.packageName,
    packageVersion: entry.packageVersion,
    subpath: entry.subpath ?? null
  };
}
function restoreCachedDepRegistrations(facts, workspaceRoot) {
  if (!Array.isArray(facts)) return false;
  const resolved = [];
  for (const fact of facts) {
    if (!fact || typeof fact.fileName !== "string" || typeof fact.packageName !== "string" || typeof fact.packageVersion !== "string" || fact.subpath !== null && typeof fact.subpath !== "string") {
      return false;
    }
    if (fact.entryWorkspacePath != null && (typeof fact.entryWorkspacePath !== "string" || fact.entryWorkspacePath.split("/").some((part) => !part || part === "." || part === "..") || fact.entryWorkspacePath.includes("\\"))) return false;
    const entryPath = fact.entryWorkspacePath != null ? fromWsModuleId(`ws://${fact.entryWorkspacePath}`, workspaceRoot) : fact.localEntryPath ?? (fact.entryModuleId ? fromWsModuleId(fact.entryModuleId, workspaceRoot) : null);
    if (!entryPath || !path.isAbsolute(entryPath) || !fs.existsSync(entryPath) || fact.entryModuleId && toWsModuleId(entryPath, workspaceRoot) !== fact.entryModuleId) {
      return false;
    }
    const expectedFileName = computeStableDepFileName({
      entryPath,
      packageName: fact.packageName,
      packageVersion: fact.packageVersion,
      subpath: fact.subpath
    });
    if (expectedFileName !== fact.fileName) return false;
    resolved.push({
      entryPath,
      fileName: fact.fileName,
      packageName: fact.packageName,
      packageVersion: fact.packageVersion,
      subpath: fact.subpath
    });
  }
  for (const fact of resolved) {
    if (!registry.has(fact.fileName)) registry.set(fact.fileName, { ...fact });
  }
  return true;
}
function isCoreSingletonDepFileName(fileName) {
  const normalized = String(fileName || "").trim().toLowerCase();
  return normalized.startsWith("react@") || normalized.startsWith("react-dom@") || normalized.startsWith("scheduler@") || normalized.startsWith("react-refresh@");
}
function computeSubpathFromEntryPath(entryPath) {
  const packageRoot = findPackageRoot(entryPath);
  if (!packageRoot) {
    if (process.env.DEBUG_DEPS) {
      console.log(`[computeSubpathFromEntryPath] No package root for: ${entryPath}`);
    }
    return "";
  }
  let rel = path.relative(packageRoot, entryPath).replace(/\\/g, "/");
  const extIndex = rel.lastIndexOf(".");
  if (extIndex !== -1) {
    rel = rel.substring(0, extIndex);
  }
  if (rel.endsWith("/index")) {
    rel = rel.substring(0, rel.length - "/index".length);
  }
  const pkgName = path.basename(packageRoot);
  if (process.env.DEBUG_DEPS) {
    console.log(`[subpath] entry: ${path.basename(entryPath)}, root: ${pkgName}, rel: "${rel}", isMain: ${rel === pkgName}`);
  }
  if (rel === pkgName || rel === "index" || rel === "" || rel === ".") {
    return "";
  }
  return rel || "";
}
function findPackageRoot(entryPath) {
  let currentDir = path.dirname(entryPath);
  let previousDir = entryPath;
  while (currentDir && currentDir !== previousDir) {
    const parent = path.dirname(currentDir);
    const grandparent = path.dirname(parent);
    if (path.basename(parent) === "node_modules") {
      const pkgJsonPath = path.join(currentDir, "package.json");
      if (fs.existsSync(pkgJsonPath)) {
        return currentDir;
      }
    }
    if (path.basename(grandparent) === "node_modules" && path.basename(parent).startsWith("@")) {
      const pkgJsonPath = path.join(currentDir, "package.json");
      if (fs.existsSync(pkgJsonPath)) {
        return currentDir;
      }
    }
    previousDir = currentDir;
    currentDir = parent;
  }
  let dir = path.dirname(entryPath);
  let prev = "";
  while (dir && dir !== prev) {
    if (fs.existsSync(path.join(dir, "package.json"))) {
      return dir;
    }
    prev = dir;
    dir = path.dirname(dir);
  }
  return null;
}

// src/core/deps/runtime-url.ts
init_esm_shims();
var DEPS_RUNTIME_PREFIX = "/@deps/";
function formatDepsRuntimeUrl(fileName, depsHash, chunkGroup) {
  const params = new URLSearchParams();
  const generation = String(depsHash ?? "").trim();
  if (generation) params.set("v", generation);
  const group = String(chunkGroup ?? "").trim();
  if (group) params.set("cg", group);
  const query = params.toString();
  return `${DEPS_RUNTIME_PREFIX}${fileName}${query ? `?${query}` : ""}`;
}
function depsFileNameFromRuntimeUrl(value) {
  if (!value.startsWith(DEPS_RUNTIME_PREFIX)) return null;
  let rest = value.slice(DEPS_RUNTIME_PREFIX.length);
  const queryIndex = rest.indexOf("?");
  const hashIndex = rest.indexOf("#");
  const splitIndex = queryIndex === -1 ? hashIndex : hashIndex === -1 ? queryIndex : Math.min(queryIndex, hashIndex);
  if (splitIndex !== -1) rest = rest.slice(0, splitIndex);
  return rest.endsWith(".js") ? rest : null;
}

// src/core/resolver.ts
init_esm_shims();
import fs3 from "fs";
import path3 from "path";
import { createRequire } from "module";
import { pathToFileURL, fileURLToPath } from "url";

// src/core/resolver/local-source-extensions.ts
init_esm_shims();
import fs2 from "fs";
import path2 from "path";
var LOCAL_SOURCE_EXTENSIONS_FALLBACK = [
  ".ts",
  ".tsx",
  ".mts",
  ".cts",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".json",
  ".css"
];
var cachedNative = null;
function localSourceExtensions() {
  if (cachedNative) return cachedNative;
  const fromNative = native?.localSourceExtensions?.();
  if (Array.isArray(fromNative) && fromNative.length > 0) {
    cachedNative = fromNative;
    return cachedNative;
  }
  return [...LOCAL_SOURCE_EXTENSIONS_FALLBACK];
}
var SOURCE_TWIN_EXTENSIONS_FALLBACK = [
  [".js", ".ts", ".tsx"],
  [".jsx", ".tsx"],
  [".mjs", ".mts"],
  [".cjs", ".cts"]
];
var cachedTwins = null;
function sourceTwinExtensions() {
  if (cachedTwins) return cachedTwins;
  const fromNative = native?.sourceTwinExtensions?.();
  if (Array.isArray(fromNative) && fromNative.length > 0) {
    cachedTwins = fromNative;
    return cachedTwins;
  }
  return SOURCE_TWIN_EXTENSIONS_FALLBACK;
}
function sourceTwinCandidates(file) {
  const name = path2.basename(file);
  const found = [];
  for (const [emitted, ...sources] of sourceTwinExtensions()) {
    if (!name.endsWith(emitted) || name.length === emitted.length) continue;
    for (const source of sources) found.push(file.slice(0, -emitted.length) + source);
  }
  return found;
}
function resolveSourceTwin(file) {
  const candidates = sourceTwinCandidates(file);
  if (!candidates.length) return null;
  let dir = path2.dirname(file);
  try {
    dir = fs2.realpathSync(dir);
  } catch {
  }
  if (dir.split(path2.sep).includes("node_modules")) return null;
  for (const candidate of candidates) {
    try {
      if (fs2.statSync(candidate).isFile()) return candidate;
    } catch {
    }
  }
  return null;
}

// src/core/resolver.ts
var CONFIG_FILES = ["tsconfig.json", "jsconfig.json"];
var swc;
function swcForDependencyExtraction() {
  if (swc === void 0) {
    try {
      swc = loadSwc();
    } catch {
      swc = null;
    }
  }
  return swc;
}
function extractImports(source, filename = "inline.ts") {
  if (native?.parseModuleIr) {
    try {
      const result = native.parseModuleIr(filename, source);
      return result.dependencies.map((dep) => dep.specifier);
    } catch {
    }
  }
  const meta = tryParseModuleMetadata(source, filename);
  if (meta && Array.isArray(meta.imports)) {
    return meta.imports;
  }
  const nativeImports = tryParseImports(source, filename);
  if (nativeImports && Array.isArray(nativeImports)) {
    return nativeImports;
  }
  const deps = /* @__PURE__ */ new Set();
  const fallbackRegex = () => {
    const re = /(?:import\s+(?:[^'"]+\s+from\s+)??['"]([^'"]+)['"])|(?:export\s+[^'"]+\s+from\s+['"]([^'"]+)['"])|(?:import\s*?\(\s*?['"]([^'"]+)['"]\s*?\))/g;
    let m;
    while (m = re.exec(source)) {
      const statement = m[0] ?? "";
      if (/^\s*(?:import|export)\s+type\b/.test(statement)) continue;
      const spec = m[1] || m[2] || m[3];
      if (spec) deps.add(spec);
    }
  };
  try {
    const parseSync = swcForDependencyExtraction()?.parseSync;
    if (parseSync) {
      const ast = parseSync(source, {
        filename,
        isModule: true,
        target: "es2022",
        syntax: "typescript",
        tsx: true,
        decorators: true,
        dynamicImport: true
      });
      const visit = (node) => {
        if (!node || typeof node !== "object") return;
        const anyNode = node;
        const type = anyNode.type;
        const specifiers = Array.isArray(anyNode.specifiers) ? anyNode.specifiers : [];
        const isTypeOnlyDecl = anyNode.typeOnly === true;
        const hasOnlyTypeSpecifiers = specifiers.length > 0 && specifiers.every((specifier) => {
          if (!specifier || typeof specifier !== "object") return false;
          return specifier.typeOnly === true;
        });
        if (type === "ImportDeclaration" && !isTypeOnlyDecl && !hasOnlyTypeSpecifiers && anyNode.source && typeof anyNode.source.value === "string") {
          deps.add(anyNode.source.value);
        } else if (type === "ExportAllDeclaration" && !isTypeOnlyDecl && anyNode.source && typeof anyNode.source.value === "string") {
          deps.add(anyNode.source.value);
        } else if (type === "ExportNamedDeclaration" && !isTypeOnlyDecl && !hasOnlyTypeSpecifiers && anyNode.source && typeof anyNode.source.value === "string") {
          deps.add(anyNode.source.value);
        } else if (type === "CallExpression") {
          const callee = anyNode.callee ?? {};
          if (callee.type === "Import") {
            const args = anyNode.arguments ?? [];
            const first = args[0];
            if (first && typeof first === "object") {
              const expr = first.expression;
              if (expr && expr.type === "StringLiteral" && typeof expr.value === "string") {
                deps.add(expr.value);
              }
            }
          }
        }
        for (const value of Object.values(anyNode)) {
          if (!value) continue;
          if (Array.isArray(value)) {
            for (const item of value) visit(item);
          } else if (typeof value === "object") {
            visit(value);
          }
        }
      };
      visit(ast);
    } else {
      fallbackRegex();
    }
  } catch {
    fallbackRegex();
  }
  if (!deps.size) {
    fallbackRegex();
  }
  return Array.from(deps);
}
function tryFile(p) {
  if (fs3.existsSync(p) && fs3.statSync(p).isFile()) return p;
  return null;
}
function tryWithExt(p) {
  if (tryFile(p)) return p;
  for (const ext of localSourceExtensions()) {
    const cand = p.endsWith(ext) ? p : p + ext;
    const found = tryFile(cand);
    if (found) return found;
  }
  if (fs3.existsSync(p) && fs3.statSync(p).isDirectory()) {
    const pkgPath = path3.join(p, "package.json");
    if (fs3.existsSync(pkgPath)) {
      try {
        const pkg = JSON.parse(fs3.readFileSync(pkgPath, "utf8"));
        if (pkg.main) {
          const mainPath = path3.join(p, pkg.main);
          const mainResolved = tryFile(mainPath) || tryWithExt(mainPath);
          if (mainResolved) return mainResolved;
        }
        if (pkg.module) {
          const modulePath = path3.join(p, pkg.module);
          const moduleResolved = tryFile(modulePath) || tryWithExt(modulePath);
          if (moduleResolved) return moduleResolved;
        }
      } catch {
      }
    }
    for (const ext of localSourceExtensions()) {
      const idx = path3.join(p, "index" + ext);
      const found = tryFile(idx);
      if (found) return found;
    }
  }
  return resolveSourceTwin(p);
}
var cachedTsconfigAliases;
var customAliasEntries = [];
var resolvePathCache = /* @__PURE__ */ new Map();
function resolverRootDir() {
  const fromEnv = process.env.IONIFY_PROJECT_ROOT;
  if (fromEnv && path3.isAbsolute(fromEnv)) return fromEnv;
  return process.cwd();
}
function createAliasEntry(pattern, targets) {
  const hasWildcard = pattern.includes("*");
  if (hasWildcard) {
    const escaped = pattern.replace(/[-/\\^$+?.()|[\]{}]/g, "\\$&");
    const matcher = new RegExp(`^${escaped.replace(/\*/g, "(.*)")}$`);
    return {
      pattern,
      resolveCandidates(specifier) {
        const match = matcher.exec(specifier);
        if (!match) return [];
        const wildcards = match.slice(1);
        return targets.map((target) => {
          if (!target.includes("*")) return target;
          const segments = target.split("*");
          let rebuilt = segments[0] ?? "";
          for (let i = 1; i < segments.length; i++) {
            const replacement = wildcards[i - 1] ?? wildcards[wildcards.length - 1] ?? "";
            rebuilt += replacement + segments[i];
          }
          return rebuilt;
        });
      }
    };
  }
  const normalizedPattern = pattern.endsWith("/") ? pattern.slice(0, -1) : pattern;
  return {
    pattern,
    resolveCandidates(specifier) {
      if (specifier === normalizedPattern) {
        return targets;
      }
      if (normalizedPattern && specifier.startsWith(normalizedPattern + "/")) {
        const remainder = specifier.slice(normalizedPattern.length + 1);
        return targets.map((target) => path3.join(target, remainder));
      }
      return [];
    }
  };
}
function buildAliasEntries(aliases, baseDir) {
  const entries = [];
  for (const [pattern, value] of Object.entries(aliases)) {
    const replacements = Array.isArray(value) ? value : [value];
    const targets = replacements.filter((rep) => typeof rep === "string" && rep.trim().length > 0).map((rep) => {
      if (rep.startsWith("/")) {
        return path3.resolve(baseDir, rep.slice(1));
      }
      return path3.isAbsolute(rep) ? rep : path3.resolve(baseDir, rep);
    });
    if (!targets.length) continue;
    entries.push(createAliasEntry(pattern, targets));
  }
  return entries;
}
function loadTsconfigAliases() {
  if (cachedTsconfigAliases !== void 0) {
    return cachedTsconfigAliases ?? [];
  }
  const rootDir = resolverRootDir();
  for (const configName of CONFIG_FILES) {
    const candidate = path3.resolve(rootDir, configName);
    if (!fs3.existsSync(candidate) || !fs3.statSync(candidate).isFile()) {
      continue;
    }
    try {
      const raw = fs3.readFileSync(candidate, "utf8");
      const parsed = JSON.parse(raw);
      const compilerOptions = parsed?.compilerOptions ?? {};
      const baseUrl = compilerOptions.baseUrl ? path3.resolve(path3.dirname(candidate), compilerOptions.baseUrl) : path3.dirname(candidate);
      const paths = compilerOptions.paths ?? {};
      cachedTsconfigAliases = buildAliasEntries(paths, baseUrl);
      return cachedTsconfigAliases;
    } catch {
    }
  }
  cachedTsconfigAliases = [];
  return cachedTsconfigAliases;
}
function resolveFromEntries(entries, specifier) {
  const debug = process.env.IONIFY_RESOLVE_DEBUG === "1";
  for (const entry of entries) {
    const candidates = entry.resolveCandidates(specifier);
    if (debug && candidates.length > 0) {
      console.log(`[RESOLVE] Candidates for ${specifier}:`, candidates);
    }
    for (const candidate of candidates) {
      const resolved = tryWithExt(candidate);
      if (resolved) {
        if (debug) console.log(`[RESOLVE] Found: ${resolved}`);
        return resolved;
      }
    }
  }
  return null;
}
function resolveWithAliases(specifier) {
  const debug = process.env.IONIFY_RESOLVE_DEBUG === "1";
  if (debug) {
    console.log(`[RESOLVE] Trying to resolve: ${specifier}`);
    console.log(`[RESOLVE] Custom aliases count: ${customAliasEntries.length}`);
  }
  const custom = resolveFromEntries(customAliasEntries, specifier);
  if (custom) {
    if (debug) console.log(`[RESOLVE] \u2705 Resolved via custom alias: ${custom}`);
    return custom;
  }
  const tsconfigEntries = loadTsconfigAliases();
  if (debug) console.log(`[RESOLVE] Tsconfig aliases count: ${tsconfigEntries.length}`);
  const result = resolveFromEntries(tsconfigEntries, specifier);
  if (debug) {
    if (result) console.log(`[RESOLVE] \u2705 Resolved via tsconfig: ${result}`);
    else console.log(`[RESOLVE] \u274C Not resolved`);
  }
  return result;
}
function configureResolverAliases(aliases, baseDir) {
  customAliasEntries = aliases ? buildAliasEntries(aliases, baseDir) : [];
}
function configureResolverContext(context) {
  customAliasEntries = context.entries.filter((entry) => entry.source === "config").map((entry) => createAliasEntry(entry.pattern, entry.targets));
  cachedTsconfigAliases = context.entries.filter((entry) => entry.source === "tsconfig").map((entry) => createAliasEntry(entry.pattern, entry.targets));
  resolvePathCache.clear();
}
function resolveAliasedImport(specifier) {
  if (specifier.startsWith(".") || specifier.startsWith("/")) return null;
  return resolveWithAliases(specifier);
}
function realpathOrSelf(p) {
  try {
    return fs3.realpathSync(p);
  } catch {
    return path3.resolve(p);
  }
}
function reachableFromImporter(specifier, importerAbs, file) {
  if (!path3.isAbsolute(file)) return true;
  const parts = specifier.split("/");
  const packageName = specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
  if (!packageName) return false;
  const target = realpathOrSelf(file);
  let dir = path3.dirname(path3.resolve(importerAbs));
  let selfChecked = false;
  for (; ; ) {
    if (!selfChecked && fs3.existsSync(path3.join(dir, "package.json"))) {
      selfChecked = true;
      try {
        const own = JSON.parse(fs3.readFileSync(path3.join(dir, "package.json"), "utf8"));
        if (own?.name === packageName) {
          const root = realpathOrSelf(dir);
          if (target.startsWith(root + path3.sep)) return true;
        }
      } catch {
      }
    }
    if (path3.basename(dir) !== "node_modules") {
      const candidate = path3.join(dir, "node_modules", packageName);
      if (fs3.existsSync(candidate)) {
        const root = realpathOrSelf(candidate);
        return target === root || target.startsWith(root + path3.sep);
      }
    }
    const parent = path3.dirname(dir);
    if (parent === dir) return false;
    dir = parent;
  }
}
function resolveImport(specifier, importerAbs) {
  const cacheKey = `${importerAbs}\0${specifier}`;
  if (resolvePathCache.has(cacheKey)) {
    return resolvePathCache.get(cacheKey) ?? null;
  }
  if (!specifier.startsWith(".") && !specifier.startsWith("/")) {
    const aliasResolved = resolveWithAliases(specifier);
    if (aliasResolved) {
      resolvePathCache.set(cacheKey, aliasResolved);
      return aliasResolved;
    }
    if (native?.resolveModule) {
      try {
        const resolved2 = native.resolveModule(specifier, importerAbs);
        const kind = resolved2?.kind;
        if (kind && kind !== "Builtin" && kind !== "Virtual" && kind !== "NotFound") {
          const fsPath = resolved2?.fsPath ?? resolved2?.fs_path ?? null;
          if (typeof fsPath === "string" && fsPath.length > 0) {
            resolvePathCache.set(cacheKey, fsPath);
            return fsPath;
          }
        }
      } catch {
      }
    }
    try {
      const require2 = createRequire(importerAbs);
      const resolved2 = require2.resolve(specifier);
      if (!reachableFromImporter(specifier, importerAbs, resolved2)) {
        throw new Error(`${specifier} is not reachable from ${importerAbs}`);
      }
      resolvePathCache.set(cacheKey, resolved2);
      return resolved2;
    } catch {
      try {
        const importerUrl = pathToFileURL(importerAbs).href;
        const resolvedUrl = import.meta.resolve(specifier, importerUrl);
        if (resolvedUrl.startsWith("file://")) {
          const resolved2 = fileURLToPath(resolvedUrl);
          if (!reachableFromImporter(specifier, importerAbs, resolved2)) {
            throw new Error(`${specifier} is not reachable from ${importerAbs}`);
          }
          resolvePathCache.set(cacheKey, resolved2);
          return resolved2;
        }
        resolvePathCache.set(cacheKey, resolvedUrl);
        return resolvedUrl;
      } catch {
        const nodeModulesPath = path3.join(path3.dirname(importerAbs), "node_modules", specifier);
        const resolvedNodeModules = tryWithExt(nodeModulesPath);
        if (resolvedNodeModules) {
          resolvePathCache.set(cacheKey, resolvedNodeModules);
          return resolvedNodeModules;
        }
        const srcPath = path3.join(resolverRootDir(), "src", specifier);
        const resolvedSrc = tryWithExt(srcPath);
        if (resolvedSrc) {
          resolvePathCache.set(cacheKey, resolvedSrc);
          return resolvedSrc;
        }
        const rootPath = path3.join(resolverRootDir(), specifier);
        const resolvedRoot = tryWithExt(rootPath);
        if (resolvedRoot) {
          resolvePathCache.set(cacheKey, resolvedRoot);
          return resolvedRoot;
        }
        resolvePathCache.set(cacheKey, null);
        return null;
      }
    }
  }
  const baseDir = path3.dirname(importerAbs);
  const target = path3.resolve(baseDir, specifier);
  const resolved = tryWithExt(target);
  resolvePathCache.set(cacheKey, resolved);
  return resolved;
}
function resolveImportFresh(specifier, importerAbs) {
  resolvePathCache.delete(`${importerAbs}\0${specifier}`);
  return resolveImport(specifier, importerAbs);
}
function forgetResolutionMisses() {
  for (const [key, value] of resolvePathCache) if (value === null) resolvePathCache.delete(key);
}
function forgetResolutionsTo(fileAbs) {
  for (const [key, value] of resolvePathCache) if (value === fileAbs) resolvePathCache.delete(key);
}
var withoutExtension = (name) => {
  const dot = name.lastIndexOf(".");
  return dot > 0 ? name.slice(0, dot) : name;
};
function resolutionsChangedBy(createdFiles) {
  const created = new Set(createdFiles.map((file) => path3.resolve(file)));
  if (!created.size) return [];
  const names = /* @__PURE__ */ new Set();
  for (const file of created) {
    const base = path3.basename(file);
    names.add(base);
    names.add(withoutExtension(base));
    if (withoutExtension(base) === "index") names.add(path3.basename(path3.dirname(file)));
  }
  const asked = [];
  for (const [key, before] of resolvePathCache) {
    if (before !== null && created.has(before)) continue;
    const split = key.indexOf("\0");
    const specifier = key.slice(split + 1);
    const tail = specifier.slice(specifier.lastIndexOf("/") + 1);
    let named = names.has(tail) || names.has(withoutExtension(tail));
    if (!named && before !== null) {
      const stem = withoutExtension(path3.basename(before));
      named = names.has(stem === "index" ? path3.basename(path3.dirname(before)) : stem);
    }
    if (named) asked.push([key, key.slice(0, split), specifier, before]);
  }
  const importers = /* @__PURE__ */ new Set();
  for (const [key, importer, specifier, before] of asked) {
    const candidates = ownImportCandidates(specifier, importer);
    if (candidates.length && !candidates.some((candidate) => created.has(candidate))) continue;
    resolvePathCache.delete(key);
    if (resolveImport(specifier, importer) !== before) importers.add(importer);
  }
  return [...importers];
}
function ownImportCandidates(specifier, importerAbs) {
  let bases;
  if (specifier.startsWith("./") || specifier.startsWith("../") || specifier === "." || specifier === "..") {
    bases = [path3.resolve(path3.dirname(importerAbs), specifier)];
  } else if (specifier.startsWith("/") || specifier.startsWith(".")) {
    return [];
  } else {
    bases = [...customAliasEntries, ...loadTsconfigAliases()].filter((entry) => entry.pattern !== "*").flatMap((entry) => entry.resolveCandidates(specifier)).filter((target) => path3.isAbsolute(target));
  }
  const found = /* @__PURE__ */ new Set();
  for (const base of bases) {
    found.add(base);
    for (const ext of localSourceExtensions()) {
      if (!base.endsWith(ext)) found.add(base + ext);
      found.add(path3.join(base, "index" + ext));
    }
    for (const source of sourceTwinCandidates(base)) found.add(source);
  }
  return [...found];
}

// src/core/linked-source.ts
init_esm_shims();
function linkedSourceServingEnabled() {
  return process.env.IONIFY_DEV_SERVER === "1" && process.env.IONIFY_LINKED_SOURCE !== "0";
}
function linkedSourceModulePath(fsPath) {
  if (!linkedSourceServingEnabled()) return null;
  const fn = native?.linkedSourceModulePath;
  if (typeof fn !== "function") return null;
  return fn(fsPath) ?? null;
}
var LINKED_DPL_RULES_MARKER = "linked-dpl-rules:1";
var runtimeGlobalNamesRaw;
var runtimeGlobalNames = [];
function configuredRuntimeGlobalNames() {
  const raw = process.env.IONIFY_BROWSER_RUNTIME_GLOBALS ?? "";
  if (raw === runtimeGlobalNamesRaw) return runtimeGlobalNames;
  runtimeGlobalNamesRaw = raw;
  runtimeGlobalNames = [];
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) runtimeGlobalNames = Object.keys(parsed);
    } catch {
    }
  }
  return runtimeGlobalNames;
}
function linkedSourceRuntimeGlobalImports(code, fsPath) {
  if (!linkedSourceServingEnabled()) return [];
  const names = configuredRuntimeGlobalNames();
  if (names.length === 0 || !names.some((name) => code.includes(name))) return [];
  const fn = native?.linkedSourceRuntimeGlobalImports;
  if (typeof fn !== "function") return [];
  return fn(code, fsPath).map((item) => ({
    global: item.global,
    specifier: item.specifier,
    exportName: typeof item.export === "string" && item.export ? item.export : null
  }));
}
function linkedSourceTakesDplRules(fsPath) {
  return (configuredRuntimeGlobalNames().length > 0 || builtinFallbackConfigured()) && linkedSourceModulePath(fsPath) !== null;
}
var builtinFallbackRaw;
var builtinFallbackNames = /* @__PURE__ */ new Set();
function configuredBuiltinFallbackNames() {
  const raw = process.env.IONIFY_BROWSER_BUILTIN_FALLBACK ?? "";
  if (raw === builtinFallbackRaw) return builtinFallbackNames;
  builtinFallbackRaw = raw;
  builtinFallbackNames = /* @__PURE__ */ new Set();
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) builtinFallbackNames = new Set(Object.keys(parsed));
    } catch {
    }
  }
  return builtinFallbackNames;
}
function builtinFallbackConfigured() {
  return configuredBuiltinFallbackNames().size > 0;
}
function browserBuiltinRefusal(specifier, fsPath) {
  const fn = native?.browserBuiltinRefusal;
  if (typeof fn === "function") {
    try {
      const text = fn(specifier, fsPath);
      if (typeof text === "string" && text.length > 0) return text;
    } catch {
    }
  }
  return `Browser builtin '${specifier}' has no DPL fallback (requested from ${fsPath})`;
}
function linkedSourceBuiltinImport(specifier, fsPath) {
  const names = configuredBuiltinFallbackNames();
  if (names.size === 0 || !linkedSourceServingEnabled()) return null;
  if (!names.has(specifier) && !names.has(specifier.startsWith("node:") ? specifier.slice(5) : specifier)) return null;
  const fn = native?.linkedSourceBuiltinImport;
  if (typeof fn !== "function") return null;
  const answer = fn(specifier, fsPath);
  if (!answer) return null;
  if (answer.empty) return { empty: true };
  return answer.resolved ? { empty: false, resolved: answer.resolved } : null;
}
var IDENTIFIER_NAME = /^[A-Za-z_$][\w$]*$/;
function importedNamesOfStatement(statement) {
  const open = statement.indexOf("{");
  const close = statement.lastIndexOf("}");
  if (open === -1 || close <= open) return [];
  const names = [];
  for (const part of statement.slice(open + 1, close).split(",")) {
    const text = part.trim();
    if (!text) continue;
    let name = null;
    if (text.startsWith('"') || text.startsWith("'")) {
      const end = text.indexOf(text[0], 1);
      if (end > 0) {
        try {
          name = JSON.parse('"' + text.slice(1, end).replace(/"/g, '\\"') + '"');
        } catch {
          name = null;
        }
      }
    } else {
      name = text.split(/\s+/)[0] ?? null;
    }
    if (name && name !== "default" && !names.includes(name)) names.push(name);
  }
  return names;
}
function browserEmptyModuleUrl(names) {
  let body = "const empty={};export default empty;";
  const plain = names.filter((name) => IDENTIFIER_NAME.test(name));
  const quoted = names.filter((name) => !IDENTIFIER_NAME.test(name));
  if (plain.length || quoted.length) {
    body += "const u=void 0;export{" + [...plain.map((name) => `u as ${name}`), ...quoted.map((name) => `u as ${JSON.stringify(name)}`)].join(",") + "};";
  }
  return "data:text/javascript," + encodeURIComponent(body);
}
function runtimeGlobalImportDeclarations(imports) {
  return imports.map(
    (item) => item.exportName === null ? `import ${item.global} from ${JSON.stringify(item.specifier)};` : item.exportName === item.global ? `import { ${item.global} } from ${JSON.stringify(item.specifier)};` : `import { ${item.exportName} as ${item.global} } from ${JSON.stringify(item.specifier)};`
  ).join("");
}

// src/core/utils/declaration-file.ts
init_esm_shims();
function isTypeDeclarationPath(filePath) {
  const normalized = filePath.replace(/\\/g, "/").toLowerCase().split("?")[0]?.split("#")[0] ?? "";
  return normalized.endsWith(".d.ts") || normalized.endsWith(".d.mts") || normalized.endsWith(".d.cts");
}

// src/core/utils/public-path.ts
init_esm_shims();
import path4 from "path";
import fs4 from "fs";
var MODULE_PREFIX = "/__ionify__/modules/";
function publicPathForFile(rootDir, absPath) {
  const normalizedRoot = path4.resolve(rootDir);
  const normalizedFile = path4.resolve(absPath);
  if (normalizedFile.startsWith(normalizedRoot + path4.sep) || normalizedFile === normalizedRoot) {
    const relative = path4.relative(normalizedRoot, normalizedFile).split(path4.sep).join("/");
    return "/" + (relative.length ? relative : "");
  }
  const linkedReal = linkedSourceModulePath(normalizedFile);
  if (linkedReal) return publicPathForSourceIdentity(normalizedRoot, linkedReal);
  const logicalNodeModulesPath = mapRealPathToProjectNodeModules(normalizedRoot, normalizedFile);
  if (logicalNodeModulesPath) {
    const relative = path4.relative(normalizedRoot, logicalNodeModulesPath).split(path4.sep).join("/");
    return "/" + relative;
  }
  const wsId = toWsModuleId(normalizedFile, null);
  const encoded = Buffer.from(wsId ?? "invalid").toString("base64url");
  return MODULE_PREFIX + encoded;
}
function publicPathForSourceIdentity(rootDir, realPath) {
  const normalizedRoot = path4.resolve(rootDir);
  const normalizedFile = path4.resolve(realPath);
  if (normalizedFile.startsWith(normalizedRoot + path4.sep)) {
    return "/" + path4.relative(normalizedRoot, normalizedFile).split(path4.sep).join("/");
  }
  const wsId = toWsModuleId(normalizedFile, null);
  return MODULE_PREFIX + Buffer.from(wsId ?? "invalid").toString("base64url");
}
function realpathOrResolve(absPath) {
  try {
    const fn = fs4.realpathSync.native;
    if (fn) return fn(absPath);
    return fs4.realpathSync(absPath);
  } catch {
    return path4.resolve(absPath);
  }
}
function mapRealPathToProjectNodeModules(rootDir, absPath) {
  const normalizedRoot = path4.resolve(rootDir);
  const normalizedFile = realpathOrResolve(absPath);
  const parts = normalizedFile.split(path4.sep).filter(Boolean);
  for (let index = 0; index < parts.length; index += 1) {
    if (parts[index] !== "node_modules") continue;
    if (index === parts.length - 1) continue;
    const suffix = parts.slice(index + 1);
    if (suffix[0]?.startsWith("@") && suffix.length < 2) continue;
    const candidate = path4.join(normalizedRoot, "node_modules", ...suffix);
    if (!fs4.existsSync(candidate)) continue;
    if (realpathOrResolve(candidate) !== normalizedFile) continue;
    return candidate;
  }
  return null;
}
function isWithinRoots(filePath, roots) {
  const exists2 = fs4.existsSync(filePath);
  const normalizedFile = exists2 ? realpathOrResolve(filePath) : path4.resolve(filePath);
  for (const root of roots) {
    const normalizedRoot = realpathOrResolve(root);
    if (normalizedFile === normalizedRoot) return true;
    if (normalizedFile.startsWith(normalizedRoot + path4.sep)) return true;
  }
  return false;
}
function isForbiddenPath(filePath) {
  const normalized = filePath.replace(/\\+/g, "/");
  return normalized.includes("/.git/") || normalized.includes("/.ionify/") || normalized.endsWith("/.git") || normalized.endsWith("/.ionify");
}
function isForbiddenFsPath(filePath) {
  return isForbiddenPath(filePath);
}
var OS_METADATA_FILE_NAMES = /* @__PURE__ */ new Set([".ds_store", "thumbs.db", "ehthumbs.db", "desktop.ini"]);
function isOsMetadataName(fileName) {
  return fileName.startsWith("._") || OS_METADATA_FILE_NAMES.has(fileName.toLowerCase());
}
function decodePublicPath(rootDir, urlPath, opts) {
  if (urlPath.startsWith(MODULE_PREFIX)) {
    const encoded = urlPath.slice(MODULE_PREFIX.length);
    try {
      const decoded = Buffer.from(encoded, "base64url").toString("utf8");
      if (!decoded || decoded.includes("\0")) return null;
      const abs = fromWsModuleId(decoded, opts?.workspaceRoot ?? null);
      if (!abs) return null;
      if (isForbiddenPath(abs)) return null;
      const allowedRoots = opts?.allowedRoots;
      if (Array.isArray(allowedRoots) && allowedRoots.length > 0) {
        if (!isWithinRoots(abs, allowedRoots)) return null;
      }
      return abs;
    } catch {
      return null;
    }
  }
  const normalizedRoot = path4.resolve(rootDir);
  const joined = path4.resolve(normalizedRoot, "." + urlPath);
  if (!joined.startsWith(normalizedRoot + path4.sep) && joined !== normalizedRoot) {
    return null;
  }
  if (isForbiddenPath(joined)) return null;
  return joined;
}

// src/core/loaders/asset.ts
init_esm_shims();
var JSON_MODULE_MARKER = "json-module:esm-v2";
var JSON_RESERVED = /* @__PURE__ */ new Set([
  "arguments",
  "await",
  "break",
  "case",
  "catch",
  "class",
  "const",
  "continue",
  "debugger",
  "default",
  "delete",
  "do",
  "else",
  "enum",
  "eval",
  "export",
  "extends",
  "false",
  "finally",
  "for",
  "function",
  "if",
  "implements",
  "import",
  "in",
  "instanceof",
  "interface",
  "let",
  "new",
  "null",
  "package",
  "private",
  "protected",
  "public",
  "return",
  "static",
  "super",
  "switch",
  "this",
  "throw",
  "true",
  "try",
  "typeof",
  "var",
  "void",
  "while",
  "with",
  "yield"
]);
function jsonNamedExportKey(key) {
  return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key) && !JSON_RESERVED.has(key);
}
function jsonToJs(value) {
  if (Array.isArray(value)) return `[${value.map(jsonToJs).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.keys(value).map((k) => `${k === "__proto__" ? `[${JSON.stringify(k)}]` : JSON.stringify(k)}:${jsonToJs(value[k])}`).join(",")}}`;
  }
  if (Object.is(value, -0)) return "-0";
  return JSON.stringify(value);
}
function jsonModuleSource(text) {
  const value = JSON.parse(text.replace(/^\uFEFF/, ""));
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return `// ionify:json
export default ${jsonToJs(value)};
`;
  }
  const record = value;
  const keys = Object.keys(record);
  let out = "// ionify:json\n";
  for (const k of keys.filter(jsonNamedExportKey)) out += `export const ${k} = ${jsonToJs(record[k])};
`;
  out += `export default {${keys.map((k) => `${k === "__proto__" ? `[${JSON.stringify(k)}]` : JSON.stringify(k)}:${jsonNamedExportKey(k) ? k : jsonToJs(record[k])}`).join(",")}};
`;
  return out;
}
function isJsonModulePath(id) {
  if (!id) return false;
  const [file, query = ""] = id.split("#")[0].split("?");
  if (!/\.json$/i.test(file)) return false;
  return !query.split("&").some((pair) => ["raw", "url"].includes(pair.split("=")[0]));
}
function assetAsModule(urlPath, hmrVersion) {
  const safe = urlPath.replace(/"/g, "%22");
  const version = hmrVersion && /^\d+$/.test(hmrVersion) ? `${safe.includes("?") ? "&" : "?"}ionify-hmr=${hmrVersion}` : "";
  return `export default "${safe}${version}";`;
}
function isAssetExt(ext) {
  return [
    ".png",
    ".jpg",
    ".jpeg",
    ".gif",
    ".svg",
    ".ico",
    ".webp",
    ".avif",
    ".woff",
    ".woff2",
    ".ttf",
    ".otf",
    ".eot"
  ].includes(ext.toLowerCase());
}
var MODULE_CODE_EXTS = /* @__PURE__ */ new Set([".js", ".mjs", ".cjs", ".jsx", ".ts", ".mts", ".cts", ".tsx", ".json"]);
function isAssetModuleExt(ext) {
  const lower = ext.toLowerCase();
  return !MODULE_CODE_EXTS.has(lower) && !isCssLikeExt(lower);
}
var ASSET_CONTENT_TYPES = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".bmp": "image/bmp",
  ".apng": "image/apng",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".eot": "application/vnd.ms-fontobject",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".ogv": "video/ogg",
  ".mov": "video/quicktime",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
  ".oga": "audio/ogg",
  ".m4a": "audio/mp4",
  ".aac": "audio/aac",
  ".flac": "audio/flac",
  ".pdf": "application/pdf",
  ".wasm": "application/wasm",
  ".zip": "application/zip",
  ".map": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".csv": "text/csv; charset=utf-8",
  ".yaml": "text/yaml; charset=utf-8",
  ".yml": "text/yaml; charset=utf-8",
  ".vtt": "text/vtt; charset=utf-8",
  ".htm": "text/html; charset=utf-8"
};
function knownAssetContentType(ext) {
  return ASSET_CONTENT_TYPES[ext.toLowerCase()] ?? null;
}
function contentTypeForAsset(ext) {
  return knownAssetContentType(ext) ?? "application/octet-stream";
}
function normalizeUrlFromFs(rootDir, fsPath) {
  return publicPathForFile(rootDir, fsPath);
}

// src/core/utils/cas.ts
init_esm_shims();
import path5 from "path";
var COMPRESSION_CAS_VERSION = 1;
function getCasArtifactPath(casRoot, versionHash, moduleHash) {
  return path5.join(casRoot, versionHash, moduleHash);
}
function getCompressionCasArtifactPath(casRoot, finalOutputHash, opts) {
  const shard = finalOutputHash.slice(0, 2) || "00";
  const settingsKey = `br${Math.max(0, Math.floor(opts.brotliQuality))}-gz${Math.max(0, Math.floor(opts.gzipLevel))}`;
  return path5.join(casRoot, "compression", `v${COMPRESSION_CAS_VERSION}`, shard, finalOutputHash, settingsKey);
}

// src/core/source-compiler-requirement.ts
init_esm_shims();
import path6 from "path";
var SOURCE_COMPILER_REQUIRED = "IONIFY_SOURCE_COMPILER_REQUIRED";
var SourceCompilerRequiredError = class extends Error {
  code = SOURCE_COMPILER_REQUIRED;
  constructor(message) {
    super(message);
    this.name = "SourceCompilerRequiredError";
  }
};
var COMPILED_SOURCE_LABELS = {
  ".vue": { name: "a Vue single-file component", compiler: "the Vue compiler" },
  ".svelte": { name: "a Svelte component", compiler: "the Svelte compiler" },
  ".astro": { name: "an Astro component", compiler: "the Astro compiler" }
};
var FALLBACK_COMPILED_SOURCE_EXTENSIONS = ["vue", "svelte", "astro"];
var compiledSourceClasses = null;
function classesByExtension() {
  if (compiledSourceClasses) return compiledSourceClasses;
  const extensions = getCompiledSourceExtensions() ?? FALLBACK_COMPILED_SOURCE_EXTENSIONS;
  compiledSourceClasses = new Map(
    extensions.map((raw) => {
      const ext = `.${raw.toLowerCase()}`;
      const label = COMPILED_SOURCE_LABELS[ext];
      return [ext, { ext, name: label?.name ?? `a ${ext} source component`, compiler: label?.compiler ?? `the ${raw} compiler` }];
    })
  );
  return compiledSourceClasses;
}
function splitQuery(id) {
  const noHash = id.split("#")[0];
  const at = noHash.indexOf("?");
  return at < 0 ? { file: noHash, query: "" } : { file: noHash.slice(0, at), query: noHash.slice(at + 1) };
}
function compiledSourceClass(id) {
  const ext = path6.posix.extname(splitQuery(id).file.replace(/\\/g, "/")).toLowerCase();
  if (!ext) return null;
  return classesByExtension().get(ext) ?? null;
}
function isExplicitAssetImport(id) {
  const { query } = splitQuery(id);
  if (!query) return false;
  return query.split("&").some((pair) => {
    const key = pair.split("=")[0];
    return key === "raw" || key === "url";
  });
}
function requiredSourceCompiler(id) {
  if (isExplicitAssetImport(id)) return null;
  return compiledSourceClass(id);
}
function declaredStaticLoaders(config) {
  const loaders = [];
  for (const plugin of config?.plugins ?? []) {
    if (plugin && Array.isArray(plugin.loaders)) loaders.push(...plugin.loaders);
  }
  if (Array.isArray(config?.loaders)) loaders.push(...config.loaders);
  return loaders;
}
function loaderAcceptsFile(loader, filePath) {
  try {
    return loader.test({ path: filePath, ext: filePath.slice(filePath.lastIndexOf(".")), code: "" }) === true;
  } catch {
    return false;
  }
}
var providers = /* @__PURE__ */ new Set();
function declareSourceCompilerProvider(provider) {
  providers.add(provider);
}
function sourceCompilerProvided(filePath) {
  for (const provider of providers) {
    try {
      if (provider(filePath)) return true;
    } catch {
    }
  }
  return false;
}
function sourceCompilerRequiredMessage(input) {
  const { sourceClass, source, specifier, importer } = input;
  const spec = specifier && specifier.length > 0 ? specifier : null;
  const how = spec && importer ? ` (imported by ${importer} as "${spec}")` : importer ? ` (imported by ${importer})` : "";
  const bare = spec ? splitQuery(spec).file : splitQuery(source).file;
  const why = input.devLoaderDeclared ? `Importing it as a module requires ${sourceClass.compiler}. A Dev loader is declared for it; no production compilation path is declared: declared loaders run in the Dev transform only, and the production build does not compile ${sourceClass.ext} files. ` : `Importing it as a module requires ${sourceClass.compiler}, and no declared capability provides one: Ionify compiles JavaScript, TypeScript, JSX and CSS and does not compile ${sourceClass.ext} files. `;
  return `${SOURCE_COMPILER_REQUIRED}: ${source}${how} is ${sourceClass.name}. ` + why + `Remove the import, or import the file's text or URL explicitly: "${bare}?raw" or "${bare}?url".`;
}
function assertPlanSourcesCompilable(modules, display, options = {}) {
  const all = [];
  const required = /* @__PURE__ */ new Map();
  let assets = 0;
  for (const mod of modules) {
    all.push(mod);
    if (mod.kind !== void 0 && mod.kind !== "asset") continue;
    assets += 1;
    const sourceClass2 = requiredSourceCompiler(mod.id);
    if (sourceClass2) required.set(mod.id, sourceClass2);
  }
  if (required.size === 0) return { modules: all.length, assets };
  const show = display ?? ((id) => id);
  const first = [...required.keys()].sort()[0];
  const sourceClass = required.get(first);
  let importer = null;
  let specifier = null;
  for (const mod of all) {
    const link = (mod.runtimeLinks ?? []).find((candidate) => candidate.targetId === first);
    if (link) {
      importer = mod.id;
      specifier = link.specifier;
      break;
    }
    if (!importer && ((mod.deps ?? []).includes(first) || (mod.dynamicDeps ?? []).includes(first))) importer = mod.id;
  }
  const firstModule = all.find((mod) => mod.id === first);
  const refusedPath = splitQuery(firstModule?.fsPath ?? show(first)).file;
  let devLoaderDeclared = false;
  try {
    devLoaderDeclared = options.devLoaderAccepts?.(refusedPath) === true;
  } catch {
    devLoaderDeclared = false;
  }
  throw new SourceCompilerRequiredError(
    sourceCompilerRequiredMessage({
      sourceClass,
      source: show(first),
      specifier,
      importer: importer ? show(importer) : null,
      devLoaderDeclared
    })
  );
}

// src/core/resolution-context.ts
init_esm_shims();
import fs5 from "fs";
import path7 from "path";
import { createRequire as createRequire2 } from "module";
var RESOLUTION_CONTEXT_ENV = "IONIFY_RESOLUTION_CONTEXT";
var TSCONFIG_NAMES = ["tsconfig.json", "jsconfig.json"];
var MAX_EXTENDS_DEPTH = 8;
function exists(candidate) {
  try {
    fs5.accessSync(candidate);
    return true;
  } catch {
    return false;
  }
}
function probePath(target) {
  const star = target.indexOf("*");
  if (star < 0) return target;
  const head = target.slice(0, star);
  return head.endsWith("/") || head.endsWith(path7.sep) ? head : path7.dirname(head);
}
function existsAsModuleOrDir(candidate) {
  const probe = probePath(candidate);
  if (exists(probe)) return true;
  const dir = path7.dirname(probe);
  const base = path7.basename(probe);
  try {
    return fs5.readdirSync(dir).some((name) => name === base || name.startsWith(`${base}.`));
  } catch {
    return false;
  }
}
function chooseAliasTarget(raw, ownerDir, workspaceRoot) {
  const trimmed = typeof raw === "string" ? raw.trim() : "";
  if (!trimmed) return null;
  if (trimmed.startsWith("/")) {
    const ownerRelative2 = path7.resolve(ownerDir, trimmed.replace(/^\/+/, ""));
    if (existsAsModuleOrDir(ownerRelative2)) return { target: ownerRelative2, choice: "owner" };
    if (existsAsModuleOrDir(trimmed)) return { target: path7.resolve(trimmed), choice: "absolute" };
    return { target: ownerRelative2, choice: "owner" };
  }
  if (path7.isAbsolute(trimmed)) return { target: path7.resolve(trimmed), choice: "owner" };
  const ownerRelative = path7.resolve(ownerDir, trimmed);
  if (workspaceRoot && path7.resolve(workspaceRoot) !== path7.resolve(ownerDir)) {
    if (!existsAsModuleOrDir(ownerRelative)) {
      const workspaceRelative = path7.resolve(workspaceRoot, trimmed);
      if (existsAsModuleOrDir(workspaceRelative)) return { target: workspaceRelative, choice: "workspace" };
    }
  }
  return { target: ownerRelative, choice: "owner" };
}
function normalizeAliasTarget(raw, ownerDir, workspaceRoot) {
  return chooseAliasTarget(raw, ownerDir, workspaceRoot)?.target ?? null;
}
function normalizeTargets(value, ownerDir, workspaceRoot, choices) {
  const list = Array.isArray(value) ? value : [value];
  const out = [];
  for (const item of list) {
    if (typeof item !== "string") continue;
    const chosen = chooseAliasTarget(item, ownerDir, workspaceRoot);
    if (!chosen) continue;
    out.push(chosen.target);
    choices?.push(chosen.choice);
  }
  return out;
}
function parseJsonc(text) {
  let out = "";
  let i = 0;
  const n = text.length;
  while (i < n) {
    const ch = text[i];
    if (ch === '"') {
      const start = i;
      i += 1;
      while (i < n && text[i] !== '"') i += text[i] === "\\" ? 2 : 1;
      i += 1;
      out += text.slice(start, i);
    } else if (ch === "/" && text[i + 1] === "/") {
      while (i < n && text[i] !== "\n") i += 1;
    } else if (ch === "/" && text[i + 1] === "*") {
      const end = text.indexOf("*/", i + 2);
      i = end < 0 ? n : end + 2;
    } else {
      out += ch;
      i += 1;
    }
  }
  let cleaned = "";
  i = 0;
  while (i < out.length) {
    const ch = out[i];
    if (ch === '"') {
      const start = i;
      i += 1;
      while (i < out.length && out[i] !== '"') i += out[i] === "\\" ? 2 : 1;
      i += 1;
      cleaned += out.slice(start, i);
      continue;
    }
    if (ch === ",") {
      let j = i + 1;
      while (j < out.length && /\s/.test(out[j])) j += 1;
      if (out[j] === "}" || out[j] === "]") {
        i += 1;
        continue;
      }
    }
    cleaned += ch;
    i += 1;
  }
  return JSON.parse(cleaned.replace(/^﻿/, ""));
}
function resolveExtends(spec, fromFile) {
  const fromDir = path7.dirname(fromFile);
  const candidates = [];
  if (spec.startsWith(".") || path7.isAbsolute(spec)) {
    const base = path7.resolve(fromDir, spec);
    candidates.push(base, `${base}.json`, path7.join(base, "tsconfig.json"));
  } else {
    try {
      const requireFrom = createRequire2(fromFile);
      for (const id of [spec, `${spec}.json`, `${spec}/tsconfig.json`]) {
        try {
          candidates.push(requireFrom.resolve(id));
        } catch {
        }
      }
    } catch {
    }
  }
  for (const candidate of candidates) {
    try {
      if (fs5.statSync(candidate).isFile()) return candidate;
    } catch {
    }
  }
  return null;
}
function readTsconfigPaths(entryFile) {
  const chain = [];
  let paths = null;
  let pathsFile = null;
  let baseUrlDir = null;
  let verbatim = null;
  let preserveValueImports = null;
  let include = null;
  const references = [];
  const queue = [entryFile];
  const seen = /* @__PURE__ */ new Set();
  while (queue.length > 0 && chain.length < MAX_EXTENDS_DEPTH) {
    const file = queue.shift();
    if (seen.has(file)) continue;
    seen.add(file);
    let parsed;
    try {
      parsed = parseJsonc(fs5.readFileSync(file, "utf8"));
    } catch {
      continue;
    }
    chain.push(file);
    if (file === entryFile && Array.isArray(parsed?.references)) {
      for (const reference of parsed.references) {
        const target = typeof reference?.path === "string" ? path7.resolve(path7.dirname(file), reference.path) : null;
        if (!target) continue;
        const configFile = /\.json$/i.test(target) ? target : path7.join(target, "tsconfig.json");
        references.push(configFile);
      }
    }
    if (!include) {
      const declared = Array.isArray(parsed?.include) ? parsed.include : Array.isArray(parsed?.files) ? parsed.files : null;
      if (declared) {
        include = {
          patterns: declared.filter((entry) => typeof entry === "string"),
          baseDir: path7.dirname(file)
        };
      }
    }
    const options = parsed?.compilerOptions;
    if (options && typeof options === "object") {
      if (verbatim === null && typeof options.verbatimModuleSyntax === "boolean") verbatim = options.verbatimModuleSyntax;
      if (preserveValueImports === null && typeof options.preserveValueImports === "boolean") {
        preserveValueImports = options.preserveValueImports;
      }
      if (!paths && options.paths && typeof options.paths === "object" && !Array.isArray(options.paths)) {
        paths = options.paths;
        pathsFile = file;
      }
      if (!baseUrlDir && typeof options.baseUrl === "string" && options.baseUrl.trim()) {
        baseUrlDir = path7.resolve(path7.dirname(file), options.baseUrl.trim());
      }
    }
    const parents = Array.isArray(parsed?.extends) ? parsed.extends : [parsed?.extends];
    for (const parent of parents) {
      if (typeof parent !== "string" || !parent) continue;
      const resolved = resolveExtends(parent, file);
      if (resolved) queue.push(resolved);
    }
  }
  return {
    chain,
    paths,
    pathsBase: paths ? baseUrlDir ?? path7.dirname(pathsFile) : null,
    keepValueImports: verbatim ?? preserveValueImports,
    include,
    references
  };
}
function includeScope(pattern, baseDir) {
  const segments = pattern.split(/[\\/]/);
  const fixed = [];
  for (const segment of segments) {
    if (/[*?]/.test(segment)) break;
    fixed.push(segment);
  }
  return path7.resolve(baseDir, fixed.join("/"));
}
function typeScriptImportScopes(projectRoot, root) {
  const scopes = [];
  if (root.chain.length > 0) {
    scopes.push({ scope: projectRoot, keepValueImports: root.keepValueImports === true, config: root.chain[0] });
  }
  for (const reference of root.references) {
    let read;
    try {
      if (!fs5.statSync(reference).isFile()) continue;
      read = readTsconfigPaths(reference);
    } catch {
      continue;
    }
    if (read.chain.length === 0) continue;
    const keep = read.keepValueImports ?? false;
    const covered = read.include ? read.include.patterns.map((pattern) => includeScope(pattern, read.include.baseDir)) : [path7.dirname(reference)];
    for (const scope of covered) scopes.push({ scope, keepValueImports: keep === true, config: reference });
  }
  return scopes.some((scope) => scope.keepValueImports) ? scopes : void 0;
}
function buildResolutionContext(input) {
  const projectRoot = path7.resolve(input.projectRoot);
  const entries = [];
  const aliasChoices = [];
  const alias = input.alias;
  if (alias && typeof alias === "object" && !Array.isArray(alias)) {
    for (const [pattern, value] of Object.entries(alias)) {
      const choices = [];
      const targets = normalizeTargets(value, projectRoot, input.workspaceRoot, choices);
      if (targets.length === 0) continue;
      entries.push({ pattern, targets, source: "config" });
      if (choices.some((choice) => choice !== "owner")) aliasChoices.push([pattern, choices]);
    }
  }
  let tsconfigChain = [];
  let typeScriptImports;
  for (const name of TSCONFIG_NAMES) {
    const candidate = path7.join(projectRoot, name);
    try {
      if (!fs5.statSync(candidate).isFile()) continue;
    } catch {
      continue;
    }
    const read = readTsconfigPaths(candidate);
    if (read.chain.length === 0) continue;
    tsconfigChain = read.chain;
    typeScriptImports = typeScriptImportScopes(projectRoot, read);
    if (read.paths && read.pathsBase) {
      for (const [pattern, value] of Object.entries(read.paths)) {
        const targets = normalizeTargets(value, read.pathsBase);
        if (targets.length > 0) entries.push({ pattern, targets, source: "tsconfig" });
      }
    }
    break;
  }
  return {
    version: 1,
    projectRoot,
    provenance: {
      config: input.configPath ? path7.resolve(input.configPath) : null,
      tsconfig: tsconfigChain
    },
    entries,
    ...typeScriptImports ? { typeScriptImports } : {},
    ...aliasChoices.length > 0 ? { aliasChoices } : {}
  };
}
var RuntimeGlobalProviderError = class extends Error {
  code;
  constructor(code, message) {
    super(`[resolve.runtimeGlobals] ${message}`);
    this.name = "RuntimeGlobalProviderError";
    this.code = code;
  }
};
var PROVIDER_EXTENSIONS = [".js", ".mjs", ".cjs", ".jsx", ".ts", ".tsx", ".mts", ".cts"];
function isLocalProviderSpecifier(specifier) {
  return specifier === "." || specifier === ".." || specifier.startsWith("./") || specifier.startsWith("../") || specifier.startsWith("/") || path7.isAbsolute(specifier);
}
function isFile(candidate) {
  try {
    return fs5.statSync(candidate).isFile();
  } catch {
    return false;
  }
}
function providerFile(target) {
  if (isFile(target)) return target;
  for (const ext of PROVIDER_EXTENSIONS) {
    if (isFile(`${target}${ext}`)) return `${target}${ext}`;
  }
  for (const ext of PROVIDER_EXTENSIONS) {
    const index = path7.join(target, `index${ext}`);
    if (isFile(index)) return index;
  }
  return null;
}
function isInside(root, file) {
  const rel = path7.relative(root, file);
  return rel !== "" && !rel.startsWith("..") && !path7.isAbsolute(rel);
}
function realpathOr(candidate) {
  try {
    return fs5.realpathSync(candidate);
  } catch {
    return path7.resolve(candidate);
  }
}
function resolveRuntimeGlobalProviders(input) {
  const declared = input.runtimeGlobals;
  if (!declared || typeof declared !== "object" || Array.isArray(declared)) return null;
  const projectRoot = path7.resolve(input.projectRoot);
  const roots = [realpathOr(projectRoot)];
  if (input.workspaceRoot) roots.push(realpathOr(input.workspaceRoot));
  const out = {};
  for (const [globalName, provider] of Object.entries(declared)) {
    const specifier = typeof provider === "string" ? provider : Array.isArray(provider) ? provider[0] : null;
    if (typeof specifier !== "string" || !isLocalProviderSpecifier(specifier)) {
      out[globalName] = provider;
      continue;
    }
    const target = normalizeAliasTarget(specifier, projectRoot, input.workspaceRoot);
    const file = target ? providerFile(target) : null;
    if (!file) {
      throw new RuntimeGlobalProviderError(
        "IONIFY_RUNTIME_GLOBAL_PROVIDER_UNRESOLVED",
        `the provider of '${globalName}' (${JSON.stringify(specifier)}) names no file: looked for ${target ?? specifier} relative to the project root ${projectRoot}. Use a path relative to the project root, or a package specifier such as "process/browser".`
      );
    }
    const real = realpathOr(file);
    if (!roots.some((root) => isInside(root, real))) {
      throw new RuntimeGlobalProviderError(
        "IONIFY_RUNTIME_GLOBAL_PROVIDER_OUTSIDE_PROJECT",
        `the provider of '${globalName}' (${JSON.stringify(specifier)}) resolves to ${real}, outside the project and its workspace. A local provider must be a file of the project; use a package specifier for a provider installed as a dependency.`
      );
    }
    out[globalName] = typeof provider === "string" ? file : [file, provider[1]];
  }
  return out;
}
var published = null;
function publishResolutionContext(context) {
  published = context;
  process.env[RESOLUTION_CONTEXT_ENV] = JSON.stringify(context);
}
function clearResolutionContext() {
  published = null;
  delete process.env[RESOLUTION_CONTEXT_ENV];
}
function getResolutionContext() {
  if (published) return published;
  const raw = process.env[RESOLUTION_CONTEXT_ENV];
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed?.version === 1 && Array.isArray(parsed.entries)) return parsed;
  } catch {
  }
  return null;
}
function tsconfigPathsIdentity(context) {
  if (!context) return null;
  const out = [];
  for (const entry of context.entries) {
    if (entry.source !== "tsconfig") continue;
    out.push([
      entry.pattern,
      entry.targets.map((target) => path7.relative(context.projectRoot, target).split(path7.sep).join("/"))
    ]);
  }
  return out.length > 0 ? out : null;
}
function typeScriptImportsIdentity(context) {
  if (!context?.typeScriptImports?.length) return void 0;
  return context.typeScriptImports.map((entry) => [
    path7.relative(context.projectRoot, entry.scope).split(path7.sep).join("/"),
    entry.keepValueImports
  ]);
}
function aliasChoicesIdentity(context) {
  return context?.aliasChoices?.length ? context.aliasChoices : void 0;
}

// src/core/runtime-global-provider-identity.ts
init_esm_shims();
import fs6 from "fs";
import path8 from "path";
var RUNTIME_GLOBAL_PROVIDER_IMPORTED = "IONIFY_RUNTIME_GLOBAL_PROVIDER_IMPORTED";
var PROVIDERS_ENV = "IONIFY_BROWSER_RUNTIME_GLOBALS";
var cached = null;
function realpathOr2(file) {
  try {
    return fs6.realpathSync(file);
  } catch {
    return path8.resolve(file);
  }
}
function localRuntimeGlobalProviderFiles(raw = process.env[PROVIDERS_ENV]) {
  if (!raw) return /* @__PURE__ */ new Map();
  if (cached?.raw === raw) return cached.files;
  const files = /* @__PURE__ */ new Map();
  try {
    const parsed = JSON.parse(raw);
    for (const [globalName, provider] of Object.entries(parsed ?? {})) {
      const specifier = typeof provider === "string" ? provider : Array.isArray(provider) ? provider[0] : null;
      if (typeof specifier !== "string" || !path8.isAbsolute(specifier)) continue;
      const real = realpathOr2(specifier);
      files.set(real, [...files.get(real) ?? [], globalName]);
    }
  } catch {
  }
  cached = { raw, files };
  return files;
}
function shown(rootDir, file) {
  const rel = path8.relative(rootDir, file);
  return (rel && !rel.startsWith("..") && !path8.isAbsolute(rel) ? rel : file).split(path8.sep).join("/");
}
function runtimeGlobalProviderImportedMessage(input) {
  const file = shown(input.rootDir, input.file);
  const globals = input.globals.map((name) => `'${name}'`).join(", ");
  const imported = `${RUNTIME_GLOBAL_PROVIDER_IMPORTED}: ${file} is declared as the provider of ${globals} for dependencies, `;
  if (input.obstacle) {
    const importing = `${imported}and the application imports it${input.importer ? ` (${input.importer})` : ""}. `;
    if ("projectImport" in input.obstacle) {
      return `${importing}It imports '${input.obstacle.projectImport}', a project file: the dependency layer would carry its own copy of that file, a second instance beside the application's.
fix: make ${file} import packages only, or name the provider by a package specifier and import that same specifier in the application (a package provider is one instance for both).`;
    }
    if ("reassignedExport" in input.obstacle) {
      return `${importing}It reassigns its export '${input.obstacle.reassignedExport}': the dependency layer reads an export once, so the application would keep the first value.
fix: keep the changing value on an exported object (for example \`export const state = { \u2026 }\`) in ${file}.`;
    }
    return `${importing}Its source could not be parsed: ${input.obstacle.unreadable}`;
  }
  return `${imported}and it is loaded as an application module${input.importer ? ` (${input.importer})` : ""}. Dependency code that uses ${globals} receives this file through the dependency layer, as its own module instance; the application's is a second instance, so state written through one is not seen through the other.
fix: import ${file} from an application module instead of loading it as an entry, or name the provider by a package specifier and import that same specifier in the application.`;
}
function providerSharingObstacle(file) {
  let facts;
  try {
    facts = native?.providerModuleFacts?.(file, fs6.readFileSync(file, "utf8"));
  } catch (error) {
    return { unreadable: error instanceof Error ? error.message : String(error) };
  }
  if (!facts) return { unreadable: "the native module reader is unavailable" };
  for (const specifier of facts.specifiers) {
    const local = specifier.startsWith(".") || specifier.startsWith("/") || specifier.startsWith("#");
    if (!local && !resolveAliasedImport(specifier)) continue;
    const target = resolveImport(specifier, file);
    if (target?.includes(`${path8.sep}node_modules${path8.sep}`)) continue;
    if (target && localRuntimeGlobalsProvidedBy(target)) continue;
    return { projectImport: specifier };
  }
  const reassignedExport = facts.reassignedExports[0];
  return reassignedExport === void 0 ? null : { reassignedExport };
}
function importableRuntimeGlobalProvider(filePath) {
  const globals = localRuntimeGlobalsProvidedBy(filePath);
  return globals && providerSharingObstacle(filePath) === null ? globals : null;
}
function runtimeGlobalProviderImportedError(input) {
  return new RuntimeGlobalProviderError(RUNTIME_GLOBAL_PROVIDER_IMPORTED, runtimeGlobalProviderImportedMessage(input));
}
function localRuntimeGlobalsProvidedBy(filePath) {
  const files = localRuntimeGlobalProviderFiles();
  if (files.size === 0) return null;
  return files.get(realpathOr2(filePath)) ?? null;
}
function withoutQuery(id) {
  const q = id.indexOf("?");
  return q === -1 ? id : id.slice(0, q);
}
function assertPlanImportsNoLocalRuntimeGlobalProvider(modules, input) {
  const files = localRuntimeGlobalProviderFiles();
  if (files.size === 0) return { providers: 0, modules: 0 };
  const byId = /* @__PURE__ */ new Map();
  for (const [file, globals] of files) {
    const id = toWsModuleId(file, input.workspaceRoot ?? null);
    if (id) byId.set(id, { file, globals });
  }
  const entries = new Set((input.entries ?? []).flatMap((entry) => [entry, toWsModuleId(entry, input.workspaceRoot ?? null) ?? entry]));
  const all = [];
  let hit = null;
  for (const mod of modules) {
    all.push(mod);
    if (hit || isExplicitAssetImport(mod.id)) continue;
    const provider = byId.get(withoutQuery(mod.id));
    if (!provider) continue;
    const obstacle = providerSharingObstacle(provider.file);
    if (input.bound || obstacle || entries.has(mod.id)) hit = { id: mod.id, ...provider, obstacle };
  }
  if (!hit) return { providers: files.size, modules: all.length };
  const target = hit.id;
  const importer = all.find(
    (mod) => (mod.runtimeLinks ?? []).some((link) => link.targetId === target) || (mod.deps ?? []).includes(target) || (mod.dynamicDeps ?? []).includes(target)
  );
  throw runtimeGlobalProviderImportedError({
    rootDir: input.rootDir,
    file: hit.file,
    globals: hit.globals,
    obstacle: hit.obstacle,
    importer: importer ? importer.id.startsWith(WS_MODULE_PREFIX) ? importer.id.slice(WS_MODULE_PREFIX.length) : importer.id : null
  });
}

// src/core/refresh/reactRefreshInstrumentation.ts
init_esm_shims();
var REACT_REFRESH_RUNTIME_MODULE = "/__ionify_hmr_client.js";
var REACT_REFRESH_HMR_CONTRACT_VERSION = "entry-root-full-reload-v2;reg-guard1";
function isPascalCaseIdentifier(name) {
  return /^[A-Z][A-Za-z0-9_$]*$/.test(name);
}
function hasRefreshRegistrationsAlready(code) {
  return /\$RefreshReg\$/.test(code);
}
function dedupeByExportName(items) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const it of items) {
    const key = `${it.exportName}::${it.localName}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(it);
  }
  return out;
}
function detectRefreshBoundaryExports(code) {
  const out = [];
  function isValidIdentifier(name) {
    return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name);
  }
  {
    const re = /export\s+(?:async\s+)?function\s+([A-Z][A-Za-z0-9_$]*)\s*\(/g;
    let m;
    while (m = re.exec(code)) {
      const name = m[1];
      out.push({ exportName: name, localName: name });
    }
  }
  {
    const re = /export\s+(?:const|let)\s+([A-Z][A-Za-z0-9_$]*)\s*=\s*(?:async\s*)?(?:function\b|\([^)]*\)\s*=>|[A-Za-z_$][A-Za-z0-9_$]*\s*=>)/g;
    let m;
    while (m = re.exec(code)) {
      const name = m[1];
      out.push({ exportName: name, localName: name });
    }
  }
  {
    const re = /export\s+default\s+(?:async\s+)?function\s+([A-Za-z_$][A-Za-z0-9_$]*)\b/g;
    const m = re.exec(code);
    if (m?.[1]) {
      const local = m[1];
      if (isPascalCaseIdentifier(local)) {
        out.push({ exportName: "default", localName: local });
      }
    }
  }
  {
    const re = /export\s+default\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*;?/g;
    let m;
    while (m = re.exec(code)) {
      const local = m[1];
      if (local === "function" || local === "class") continue;
      if (isPascalCaseIdentifier(local)) {
        out.push({ exportName: "default", localName: local });
      }
    }
  }
  {
    const re = /export\s+(default\s+)?class\s+([A-Z][A-Za-z0-9_$]*)\b/g;
    let m;
    while (m = re.exec(code)) {
      const isDefault = Boolean(m[1]);
      const local = m[2];
      if (!isPascalCaseIdentifier(local)) continue;
      out.push({ exportName: isDefault ? "default" : local, localName: local });
    }
  }
  {
    const re = /export\s+(?:const|let)\s+([A-Z][A-Za-z0-9_$]*)\s*=\s*class\b/g;
    let m;
    while (m = re.exec(code)) {
      const name = m[1];
      if (!isPascalCaseIdentifier(name)) continue;
      out.push({ exportName: name, localName: name });
    }
  }
  {
    const re = /export\s*{\s*([^}]+)\s*}\s*(?:from\s*(['"][^'"]+['"]))?\s*;?/g;
    let m;
    while (m = re.exec(code)) {
      const from = m[2];
      if (from) continue;
      const specList = m[1] ?? "";
      const parts = specList.split(",").map((p) => p.trim()).filter(Boolean);
      for (const part of parts) {
        if (part.startsWith("type ")) continue;
        const asMatch = part.split(/\s+as\s+/);
        const local = (asMatch[0] ?? "").trim();
        const exported = (asMatch[1] ?? local).trim();
        if (!local || !exported) continue;
        if (local === "default") continue;
        if (!isValidIdentifier(local) || !isValidIdentifier(exported)) continue;
        if (!isPascalCaseIdentifier(local)) continue;
        if (exported !== "default" && !isPascalCaseIdentifier(exported)) continue;
        out.push({ exportName: exported, localName: local });
      }
    }
  }
  return dedupeByExportName(out);
}
function detectLocalComponentNames(code, exported) {
  const names = /* @__PURE__ */ new Set();
  for (const match of code.matchAll(/^(?:(?:async\s+)?function|const|let|var|class)\s+([A-Z][A-Za-z0-9_$]*)/gm)) names.add(match[1]);
  for (const { localName } of exported) names.delete(localName);
  return [...names];
}
async function buildReactRefreshRegistrations(code, _filePath) {
  if (hasRefreshRegistrationsAlready(code)) return "";
  const candidates = detectRefreshBoundaryExports(code);
  const locals = detectLocalComponentNames(code, candidates);
  if (!candidates.length && !locals.length) return "";
  const lines = candidates.map(({ exportName, localName }) => {
    return `typeof ${localName} !== "undefined" && window.$RefreshReg$?.(${localName}, normalizeRefreshModuleId(import.meta.url) + ":" + ${JSON.stringify(exportName)});`;
  });
  for (const name of locals) {
    lines.push(`typeof ${name} !== "undefined" && __ionifyRefresh__?.registerLocal?.(${name}, ${JSON.stringify(name)});`);
  }
  return "\n" + lines.join("\n") + "\n";
}
function needsReactRefresh(ext, isDev) {
  if (!isDev) return false;
  return ext === ".jsx" || ext === ".tsx";
}
function hasReactRootRenderSideEffect(code) {
  const sample = code.slice(0, 64 * 1024);
  return /\bcreateRoot\s*\(/.test(sample) || /\bhydrateRoot\s*\(/.test(sample) || /\bReactDOM\s*\.\s*createRoot\s*\(/.test(sample) || /\bReactDOM\s*\.\s*hydrateRoot\s*\(/.test(sample) || /\bReactDOM\s*\.\s*render\s*\(/.test(sample);
}
async function instrumentReactRefresh(options) {
  const { code, filePath, ext, isDev, isEntry = false } = options;
  if (!needsReactRefresh(ext, isDev)) {
    return { shouldInstrument: false, prologue: "", registrations: "", epilogue: "" };
  }
  const registrations = isEntry ? "" : await buildReactRefreshRegistrations(code, filePath);
  const prologue = `import { setupReactRefresh, normalizeRefreshModuleId } from "${REACT_REFRESH_RUNTIME_MODULE}";
const __ionifyRefresh__ = setupReactRefresh(import.meta.hot ?? { accept() {}, dispose() {} }, normalizeRefreshModuleId(import.meta.url));
`;
  const shouldSelfAccept = !(isEntry && hasReactRootRenderSideEffect(code));
  const epilogue = shouldSelfAccept ? `
__ionifyRefresh__?.finalize?.();

if (import.meta.hot) {
  import.meta.hot.accept((newModule) => {
    __ionifyRefresh__?.refresh?.(newModule);
  });
  import.meta.hot.dispose(() => {
    __ionifyRefresh__?.dispose?.();
  });
}
` : `
__ionifyRefresh__?.finalize?.();
`;
  return { shouldInstrument: true, prologue, registrations, epilogue };
}

export {
  computeStableDepFileName,
  registerDepEntry,
  getDepEntry,
  cacheDepRegistration,
  restoreCachedDepRegistrations,
  isCoreSingletonDepFileName,
  computeSubpathFromEntryPath,
  DEPS_RUNTIME_PREFIX,
  formatDepsRuntimeUrl,
  depsFileNameFromRuntimeUrl,
  localSourceExtensions,
  resolveSourceTwin,
  extractImports,
  configureResolverAliases,
  configureResolverContext,
  resolveAliasedImport,
  resolveImport,
  resolveImportFresh,
  forgetResolutionMisses,
  forgetResolutionsTo,
  resolutionsChangedBy,
  ownImportCandidates,
  linkedSourceServingEnabled,
  linkedSourceModulePath,
  LINKED_DPL_RULES_MARKER,
  linkedSourceRuntimeGlobalImports,
  linkedSourceTakesDplRules,
  browserBuiltinRefusal,
  linkedSourceBuiltinImport,
  importedNamesOfStatement,
  browserEmptyModuleUrl,
  runtimeGlobalImportDeclarations,
  isTypeDeclarationPath,
  MODULE_PREFIX,
  publicPathForFile,
  publicPathForSourceIdentity,
  isForbiddenFsPath,
  isOsMetadataName,
  decodePublicPath,
  JSON_MODULE_MARKER,
  jsonModuleSource,
  isJsonModulePath,
  assetAsModule,
  isAssetExt,
  isAssetModuleExt,
  knownAssetContentType,
  contentTypeForAsset,
  normalizeUrlFromFs,
  COMPRESSION_CAS_VERSION,
  getCasArtifactPath,
  getCompressionCasArtifactPath,
  SourceCompilerRequiredError,
  compiledSourceClass,
  requiredSourceCompiler,
  declaredStaticLoaders,
  loaderAcceptsFile,
  declareSourceCompilerProvider,
  sourceCompilerProvided,
  sourceCompilerRequiredMessage,
  assertPlanSourcesCompilable,
  buildResolutionContext,
  resolveRuntimeGlobalProviders,
  publishResolutionContext,
  clearResolutionContext,
  getResolutionContext,
  tsconfigPathsIdentity,
  typeScriptImportsIdentity,
  aliasChoicesIdentity,
  localRuntimeGlobalProviderFiles,
  runtimeGlobalProviderImportedMessage,
  providerSharingObstacle,
  importableRuntimeGlobalProvider,
  localRuntimeGlobalsProvidedBy,
  assertPlanImportsNoLocalRuntimeGlobalProvider,
  REACT_REFRESH_RUNTIME_MODULE,
  REACT_REFRESH_HMR_CONTRACT_VERSION,
  hasReactRootRenderSideEffect,
  instrumentReactRefresh
};
