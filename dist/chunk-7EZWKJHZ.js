#!/usr/bin/env node
import {
  CONFIG_EFFECTS_STATE_ENTRY,
  CSS_DEMAND_VIRTUAL_EXTENSION,
  CSS_LIKE_EXTENSIONS,
  WS_MODULE_PREFIX,
  applyTailwind4SourcePolicy,
  assertOutDirIsolated,
  buildCssCasDepProof,
  buildCssDemandAnalysis,
  callableSourceIdentity,
  cancelCssDemandColdPrefetch,
  classifyTailwindPostcssPlugins,
  computeCssDemandGraphContentStamp,
  computeDepsContentStampHash,
  containsCallable,
  cssArtifactProofDeps,
  cssArtifactRecipeHash,
  cssConfigEffect,
  cssConfigEffectIdentity,
  cssDemandBearingFiles,
  cssDemandContentProof,
  cssDemandCountersLine,
  cssDemandVirtualContent,
  cssDepProofIsCurrent,
  cssDirMembershipCurrent,
  cssImportMode,
  cssImportModeInjects,
  cssMetaTailwindCompiled,
  discardCssDemandColdPrefetchState,
  extractCssDemandSourceFactsParallel,
  fileStatIdentity,
  formatCssDemandContentProofCounters,
  fromWsModuleId,
  isCssLikeExt,
  isCssLikePath,
  isCssModuleLikePath,
  isSourceFreshnessScoped,
  loadPostcss,
  loadPostcssLoadConfig,
  loadPostcssModules,
  loadPostcssModulesFileLoader,
  loadSwc,
  observePath,
  pathAtOrInside,
  postcssConfigDiscovery,
  readCssDemandVirtualContent,
  readRawPostcssPlugins,
  refreshCssDemandGraphContentStamp,
  registerCssDemandContentSet,
  registerCssDemandGraphSourceFiles,
  registerCssDemandStylesheets,
  requiresCssDemandGraphContentStamp,
  resolveBuildOutDir,
  resolveWorkspaceRoot,
  sameFileStatIdentity,
  settleCssDemandColdPrefetch,
  startCssDemandColdPrefetch,
  stripModuleQuery,
  tailwind3PipelineAdmissionReason,
  tailwindConfigDeclaration,
  tailwindContentOutsideGraph,
  takeCssDemandContentProofCounters,
  takePathObservationCounters,
  toWsModuleId,
  unrecordedStateDirs,
  walkCssDirDependency,
  warmCssDemandSourceFacts,
  withCssDemandContentTransaction
} from "./chunk-LWOYD5RV.js";
import {
  computeGraphVersion,
  ensureNativeGraph,
  getCacheKey,
  getDepsOptimizerOutputVersion,
  native,
  normalizeBuildExternal,
  tryNativeTransform,
  tryParseImports,
  tryParseModuleMetadata
} from "./chunk-DB7Q6ZUM.js";
import {
  logError,
  logInfo,
  logWarn
} from "./chunk-SNACSSNX.js";
import {
  __filename
} from "./chunk-FHXXO743.js";

// src/cli/commands/build.ts
import fs28 from "fs";
import os3 from "os";
import path30 from "path";
import crypto9 from "crypto";
import zlib2 from "zlib";

// src/core/routing-manifest.ts
import fs3 from "fs";
import path3 from "path";

// src/core/public-assets.ts
import fs2 from "fs";
import path2 from "path";
import zlib from "zlib";

// src/core/utils/public-path.ts
import path from "path";
import fs from "fs";
var MODULE_PREFIX = "/__ionify__/modules/";
function publicPathForFile(rootDir, absPath) {
  const normalizedRoot = path.resolve(rootDir);
  const normalizedFile = path.resolve(absPath);
  if (normalizedFile.startsWith(normalizedRoot + path.sep) || normalizedFile === normalizedRoot) {
    const relative = path.relative(normalizedRoot, normalizedFile).split(path.sep).join("/");
    return "/" + (relative.length ? relative : "");
  }
  const logicalNodeModulesPath = mapRealPathToProjectNodeModules(normalizedRoot, normalizedFile);
  if (logicalNodeModulesPath) {
    const relative = path.relative(normalizedRoot, logicalNodeModulesPath).split(path.sep).join("/");
    return "/" + relative;
  }
  const wsId = toWsModuleId(normalizedFile, null);
  const encoded = Buffer.from(wsId ?? "invalid").toString("base64url");
  return MODULE_PREFIX + encoded;
}
function realpathOrResolve(absPath) {
  try {
    const fn = fs.realpathSync.native;
    if (fn) return fn(absPath);
    return fs.realpathSync(absPath);
  } catch {
    return path.resolve(absPath);
  }
}
function mapRealPathToProjectNodeModules(rootDir, absPath) {
  const normalizedRoot = path.resolve(rootDir);
  const normalizedFile = realpathOrResolve(absPath);
  const parts = normalizedFile.split(path.sep).filter(Boolean);
  for (let index = 0; index < parts.length; index += 1) {
    if (parts[index] !== "node_modules") continue;
    if (index === parts.length - 1) continue;
    const suffix = parts.slice(index + 1);
    if (suffix[0]?.startsWith("@") && suffix.length < 2) continue;
    const candidate = path.join(normalizedRoot, "node_modules", ...suffix);
    if (!fs.existsSync(candidate)) continue;
    if (realpathOrResolve(candidate) !== normalizedFile) continue;
    return candidate;
  }
  return null;
}
function isWithinRoots(filePath, roots) {
  const exists = fs.existsSync(filePath);
  const normalizedFile = exists ? realpathOrResolve(filePath) : path.resolve(filePath);
  for (const root of roots) {
    const normalizedRoot = realpathOrResolve(root);
    if (normalizedFile === normalizedRoot) return true;
    if (normalizedFile.startsWith(normalizedRoot + path.sep)) return true;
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
  const normalizedRoot = path.resolve(rootDir);
  const joined = path.resolve(normalizedRoot, "." + urlPath);
  if (!joined.startsWith(normalizedRoot + path.sep) && joined !== normalizedRoot) {
    return null;
  }
  if (isForbiddenPath(joined)) return null;
  return joined;
}

// src/core/public-assets.ts
function writeFileAtomic(dest, bytes) {
  const dir = path2.dirname(dest);
  fs2.mkdirSync(dir, { recursive: true });
  const tmp = path2.join(dir, `.${path2.basename(dest)}.${process.pid}.${Date.now()}.ionify-tmp`);
  try {
    fs2.writeFileSync(tmp, bytes);
    fs2.renameSync(tmp, dest);
  } catch (err) {
    try {
      fs2.unlinkSync(tmp);
    } catch {
    }
    throw err;
  }
}
function removeOwnedSidecars(fileAbs, ownedHash) {
  const removed = [];
  for (const [suffix, decode] of [
    [".br", (b) => zlib.brotliDecompressSync(b)],
    [".gz", (b) => zlib.gunzipSync(b)]
  ]) {
    const sidecar = fileAbs + suffix;
    try {
      if (getCacheKey(decode(fs2.readFileSync(sidecar))) === ownedHash) {
        fs2.unlinkSync(sidecar);
        removed.push(sidecar);
      }
    } catch {
    }
  }
  return removed;
}
function lstatOrNull(filePath) {
  try {
    return fs2.lstatSync(filePath);
  } catch {
    return null;
  }
}
function listPublicSources(srcRoot, destRoot) {
  const out = [];
  const queue = [srcRoot];
  while (queue.length) {
    const dir = queue.pop();
    let entries;
    try {
      entries = fs2.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      const srcPath = path2.join(dir, entry.name);
      if (isForbiddenFsPath(srcPath)) continue;
      if (entry.isDirectory()) {
        queue.push(srcPath);
        continue;
      }
      if (!entry.isFile()) continue;
      if (isOsMetadataName(entry.name)) continue;
      const rel = path2.relative(srcRoot, srcPath);
      if (!rel || rel.startsWith("..")) continue;
      const destPath = path2.join(destRoot, rel);
      if (!destPath.startsWith(destRoot + path2.sep)) continue;
      out.push(rel.replace(/\\+/g, "/"));
    }
  }
  return out.sort();
}
function reconcilePublicAssets(input) {
  const destRoot = path2.resolve(input.outDirAbs);
  const result = {
    root: null,
    assets: [],
    conflicts: [],
    reserved: [],
    copied: [],
    removed: [],
    displaced: [],
    retained: [],
    deferred: [],
    claims: /* @__PURE__ */ new Set(),
    hashedSources: 0,
    hashedOutputs: 0
  };
  let srcRoot = input.publicDirAbs ? path2.resolve(input.publicDirAbs) : null;
  if (srcRoot) {
    try {
      if (!fs2.statSync(srcRoot).isDirectory()) srcRoot = null;
    } catch {
      srcRoot = null;
    }
  }
  result.root = srcRoot;
  const evidence = input.previous && (input.previous.outDir === null || path2.resolve(input.previous.outDir) === destRoot) ? input.previous : null;
  const previousByFile = new Map((evidence?.assets ?? []).map((asset) => [asset.file, asset]));
  const sourceStatsComparable = !!evidence && !!srcRoot && evidence.root === srcRoot;
  const hashOutput = (destPath, st, previous) => {
    if (previous && sameFileStatIdentity(previous.output, st)) return previous.hash;
    result.hashedOutputs += 1;
    return getCacheKey(fs2.readFileSync(destPath));
  };
  for (const rel of srcRoot ? listPublicSources(srcRoot, destRoot) : []) {
    result.claims.add(rel);
    if (input.reservedOutputs.has(rel)) {
      result.reserved.push(rel);
      continue;
    }
    const srcPath = path2.join(srcRoot, rel);
    const destPath = path2.join(destRoot, rel);
    const previous = previousByFile.get(rel);
    let srcStat;
    try {
      srcStat = fs2.statSync(srcPath);
    } catch {
      continue;
    }
    let srcBytes = null;
    let sourceHash;
    if (sourceStatsComparable && previous && sameFileStatIdentity(previous.source, srcStat)) {
      sourceHash = previous.hash;
    } else {
      srcBytes = fs2.readFileSync(srcPath);
      sourceHash = getCacheKey(srcBytes);
      result.hashedSources += 1;
    }
    const destStat = lstatOrNull(destPath);
    let displaced = false;
    if (destStat) {
      if (!destStat.isFile()) {
        result.conflicts.push(rel);
        continue;
      }
      let outputHash;
      try {
        outputHash = hashOutput(destPath, destStat, previous);
      } catch {
        result.conflicts.push(rel);
        continue;
      }
      if (outputHash === sourceHash) {
        result.assets.push({
          file: rel,
          bytes: srcBytes ? srcBytes.length : srcStat.size,
          hash: sourceHash,
          source: fileStatIdentity(srcStat),
          output: fileStatIdentity(destStat)
        });
        continue;
      }
      const ownedByPao = previous !== void 0 && outputHash === previous.hash;
      displaced = !ownedByPao && input.displaceableOutputs?.get(rel)?.has(outputHash) === true;
      if (!ownedByPao && !displaced) {
        result.conflicts.push(rel);
        continue;
      }
      removeOwnedSidecars(destPath, outputHash);
    }
    const bytes = srcBytes ?? fs2.readFileSync(srcPath);
    const hash = srcBytes ? sourceHash : getCacheKey(bytes);
    writeFileAtomic(destPath, bytes);
    (displaced ? result.displaced : result.copied).push(rel);
    result.assets.push({
      file: rel,
      bytes: bytes.length,
      hash,
      source: fileStatIdentity(srcStat),
      output: fileStatIdentity(fs2.statSync(destPath))
    });
  }
  for (const previous of evidence?.assets ?? []) {
    if (result.claims.has(previous.file)) continue;
    const destPath = path2.join(destRoot, previous.file);
    if (!destPath.startsWith(destRoot + path2.sep)) continue;
    const destStat = lstatOrNull(destPath);
    if (!destStat) continue;
    let outputHash = null;
    if (destStat.isFile()) {
      try {
        outputHash = hashOutput(destPath, destStat, previous);
      } catch {
        outputHash = null;
      }
    }
    if (outputHash !== previous.hash) {
      result.retained.push(previous.file);
      continue;
    }
    if (input.deferRemoval?.has(previous.file)) {
      result.deferred.push({ file: previous.file, bytes: destStat.size, hash: outputHash });
      continue;
    }
    removeOwnedSidecars(destPath, outputHash);
    fs2.unlinkSync(destPath);
    result.removed.push(previous.file);
  }
  result.assets.sort((a, b) => a.file < b.file ? -1 : a.file > b.file ? 1 : 0);
  result.conflicts.sort();
  result.reserved.sort();
  return result;
}
function publicAssetManifestEntries(assets) {
  return assets.map((asset) => ({ file: asset.file, bytes: asset.bytes, hash: asset.hash }));
}

// src/core/routing-manifest.ts
var ROUTING_MANIFEST_FILE = "ionify.manifest.json";
var COMPATIBILITY_ROUTING_MANIFEST_FILE = "manifest.json";
function reconcileCompatibilityRoutingManifest(input) {
  if (input.publicClaimsPath) return { state: "withheld-public", hash: null, wrote: false };
  const dest = path3.join(input.outDirAbs, COMPATIBILITY_ROUTING_MANIFEST_FILE);
  const canonicalHash = getCacheKey(input.canonicalBytes);
  let st;
  try {
    st = fs3.lstatSync(dest);
  } catch {
    st = void 0;
  }
  if (st && !st.isFile()) return { state: "withheld-unproven", hash: null, wrote: false };
  if (st) {
    let current;
    try {
      current = getCacheKey(fs3.readFileSync(dest));
    } catch {
      return { state: "withheld-unproven", hash: null, wrote: false };
    }
    if (current === canonicalHash) return { state: "projected", hash: canonicalHash, wrote: false };
    if (!input.provenEngineHashes.has(current)) return { state: "withheld-unproven", hash: null, wrote: false };
    removeOwnedSidecars(dest, current);
  }
  writeFileAtomic(dest, input.canonicalBytes);
  return { state: "projected", hash: canonicalHash, wrote: true };
}

// src/core/deps/vendor-request.ts
import fs5 from "fs";
import path5 from "path";

// src/core/deps/registry.ts
import fs4 from "fs";
import path4 from "path";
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
  const relative = path4.relative(path4.resolve(workspaceRoot), path4.resolve(entry.entryPath));
  const entryWorkspacePath = entryModuleId && relative && !path4.isAbsolute(relative) && relative.split(path4.sep).every((part) => part && part !== "." && part !== "..") ? relative.split(path4.sep).join("/") : null;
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
    if (!entryPath || !path4.isAbsolute(entryPath) || !fs4.existsSync(entryPath) || fact.entryModuleId && toWsModuleId(entryPath, workspaceRoot) !== fact.entryModuleId) {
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
    const restored = registerDepEntry({
      entryPath: fact.entryPath,
      packageName: fact.packageName,
      packageVersion: fact.packageVersion,
      subpath: fact.subpath
    });
    if (restored.fileName !== fact.fileName) return false;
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
  let rel = path4.relative(packageRoot, entryPath).replace(/\\/g, "/");
  const extIndex = rel.lastIndexOf(".");
  if (extIndex !== -1) {
    rel = rel.substring(0, extIndex);
  }
  if (rel.endsWith("/index")) {
    rel = rel.substring(0, rel.length - "/index".length);
  }
  const pkgName = path4.basename(packageRoot);
  if (process.env.DEBUG_DEPS) {
    console.log(`[subpath] entry: ${path4.basename(entryPath)}, root: ${pkgName}, rel: "${rel}", isMain: ${rel === pkgName}`);
  }
  if (rel === pkgName || rel === "index" || rel === "" || rel === ".") {
    return "";
  }
  return rel || "";
}
function findPackageRoot(entryPath) {
  let currentDir = path4.dirname(entryPath);
  let previousDir = entryPath;
  while (currentDir && currentDir !== previousDir) {
    const parent = path4.dirname(currentDir);
    const grandparent = path4.dirname(parent);
    if (path4.basename(parent) === "node_modules") {
      const pkgJsonPath = path4.join(currentDir, "package.json");
      if (fs4.existsSync(pkgJsonPath)) {
        return currentDir;
      }
    }
    if (path4.basename(grandparent) === "node_modules" && path4.basename(parent).startsWith("@")) {
      const pkgJsonPath = path4.join(currentDir, "package.json");
      if (fs4.existsSync(pkgJsonPath)) {
        return currentDir;
      }
    }
    previousDir = currentDir;
    currentDir = parent;
  }
  let dir = path4.dirname(entryPath);
  let prev = "";
  while (dir && dir !== prev) {
    if (fs4.existsSync(path4.join(dir, "package.json"))) {
      return dir;
    }
    prev = dir;
    dir = path4.dirname(dir);
  }
  return null;
}

// src/core/deps/vendor-request.ts
var VendorRequestError = class extends Error {
};
function vendorPackageName(specifier) {
  const parts = specifier.split("/");
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
}
function readJson(file) {
  try {
    return JSON.parse(fs5.readFileSync(file, "utf8"));
  } catch {
    return null;
  }
}
function realpath(p) {
  try {
    return fs5.realpathSync(p);
  } catch {
    return path5.resolve(p);
  }
}
function packageRootOf(file, name) {
  let dir = path5.dirname(realpath(file));
  for (; ; ) {
    const pkg = readJson(path5.join(dir, "package.json"));
    if (pkg?.name === name) return dir;
    const up = path5.dirname(dir);
    if (up === dir) return null;
    dir = up;
  }
}
function fsPathOf(r) {
  const p = r?.fsPath ?? r?.fs_path ?? null;
  return typeof p === "string" && p.length > 0 ? p : null;
}
function declares(pkg, name, fields) {
  for (const field of fields) {
    const deps = pkg?.[field];
    if (deps && Object.prototype.hasOwnProperty.call(deps, name)) return field;
  }
  return null;
}
var dplIdentity = (entryPath, packageName, packageVersion) => computeStableDepFileName({ entryPath, packageName, packageVersion, subpath: computeSubpathFromEntryPath(entryPath) });
function createVendorResolver(options) {
  const { rootDir, pkgJson, requestSpecifiers, resolve, engineRoot } = options;
  const warn = options.warn ?? (() => {
  });
  const identify = options.identify ?? dplIdentity;
  const memo = /* @__PURE__ */ new Map();
  const warned = /* @__PURE__ */ new Set();
  const direct = (name) => declares(pkgJson, name, ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"]) !== null;
  const tryResolve = (specifier, fromDir) => {
    try {
      const raw = resolve(specifier, fromDir);
      const kind = raw?.kind;
      if (kind === "NotFound" || kind === "Builtin" || kind === "Virtual") return null;
      const fsPath = fsPathOf(raw);
      return fsPath ? { fsPath, raw } : null;
    } catch {
      return null;
    }
  };
  const identityOf = (name, res) => {
    const root = packageRootOf(res.fsPath, name);
    const version = (root ? readJson(path5.join(root, "package.json"))?.version : null) ?? "0.0.0";
    return identify(realpath(res.fsPath), name, version);
  };
  const resolveVendor = (specifier) => {
    if (memo.has(specifier)) return memo.get(specifier);
    memo.set(specifier, null);
    const name = vendorPackageName(specifier);
    let res = null;
    if (direct(name)) {
      res = tryResolve(specifier, rootDir);
    } else {
      let decided = false;
      let via = null;
      const seenMembers = /* @__PURE__ */ new Set();
      for (const member of requestSpecifiers) {
        const memberName = vendorPackageName(member);
        if (memberName === name || seenMembers.has(memberName)) continue;
        seenMembers.add(memberName);
        const memberRes = resolveVendor(member);
        if (!memberRes) continue;
        const memberRoot = packageRootOf(memberRes.fsPath, memberName);
        if (!memberRoot) continue;
        const field = declares(readJson(path5.join(memberRoot, "package.json")), name, ["dependencies", "peerDependencies", "optionalDependencies"]);
        if (!field) continue;
        decided = true;
        const viaMember = tryResolve(specifier, memberRoot);
        if (!viaMember) {
          if (field !== "optionalDependencies" && !warned.has(`${specifier}<-${memberName}`)) {
            warned.add(`${specifier}<-${memberName}`);
            warn(`[deps] WARN: vendor ${specifier} is declared by ${memberName} (${field}) but does not resolve from ${memberRoot}; it is not a vendor member through ${memberName}.`);
          }
          continue;
        }
        if (!res) {
          res = viaMember;
          via = memberName;
          continue;
        }
        if (realpath(viaMember.fsPath) === realpath(res.fsPath)) continue;
        const first = identityOf(name, res);
        const other = identityOf(name, viaMember);
        if (first !== other) {
          throw new VendorRequestError(
            `[deps] vendor request: ${specifier} resolves to two different dependencies through ${via} (${realpath(res.fsPath)}, DPL ${first}) and ${memberName} (${realpath(viaMember.fsPath)}, DPL ${other}); one vendor request cannot hold both.`
          );
        }
      }
      if (!decided && engineRoot) {
        const enginePkg = readJson(path5.join(engineRoot, "package.json"));
        const field = declares(enginePkg, name, ["dependencies", "peerDependencies", "optionalDependencies"]);
        if (field) {
          decided = true;
          res = tryResolve(specifier, engineRoot);
          if (!res && field !== "optionalDependencies" && !warned.has(specifier)) {
            warned.add(specifier);
            warn(`[deps] WARN: vendor ${specifier} is an engine ${field} entry but does not resolve from ${engineRoot}; it is not a vendor member.`);
          }
        }
      }
      if (!decided) res = tryResolve(specifier, rootDir);
    }
    memo.set(specifier, res);
    return res;
  };
  return resolveVendor;
}
function findEngineRoot(fromFile) {
  return packageRootOf(fromFile, "@ionify/ionify") ?? packageRootOf(fromFile, "ionify");
}
function detectVendorSpecifiersFor(pkgJson, mode) {
  if (!pkgJson || typeof pkgJson !== "object") return [];
  const deps = { ...pkgJson.dependencies || {}, ...pkgJson.devDependencies || {}, ...pkgJson.peerDependencies || {} };
  const has = (name) => Object.prototype.hasOwnProperty.call(deps, name);
  if (has("react") || has("react-dom")) {
    const set = ["react", "react-dom", "react-dom/client", "scheduler", "react/jsx-runtime", "react/jsx-dev-runtime"];
    return mode === "dev" ? [...set, "react-refresh"] : set;
  }
  if (has("vue")) return ["vue", "@vue/runtime-dom", "@vue/runtime-core"];
  if (has("svelte")) return ["svelte", "svelte/internal"];
  return [];
}

// src/cli/commands/build.ts
import { fileURLToPath as fileURLToPath4 } from "url";

// src/cli/utils/config.ts
import fs9 from "fs";
import path9 from "path";

// src/core/resolver.ts
import fs6 from "fs";
import path6 from "path";
import { createRequire } from "module";
import { pathToFileURL, fileURLToPath } from "url";

// src/core/resolver/local-source-extensions.ts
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
  if (fs6.existsSync(p) && fs6.statSync(p).isFile()) return p;
  return null;
}
function tryWithExt(p) {
  if (tryFile(p)) return p;
  for (const ext of localSourceExtensions()) {
    const cand = p.endsWith(ext) ? p : p + ext;
    const found = tryFile(cand);
    if (found) return found;
  }
  if (fs6.existsSync(p) && fs6.statSync(p).isDirectory()) {
    const pkgPath = path6.join(p, "package.json");
    if (fs6.existsSync(pkgPath)) {
      try {
        const pkg = JSON.parse(fs6.readFileSync(pkgPath, "utf8"));
        if (pkg.main) {
          const mainPath = path6.join(p, pkg.main);
          const mainResolved = tryFile(mainPath) || tryWithExt(mainPath);
          if (mainResolved) return mainResolved;
        }
        if (pkg.module) {
          const modulePath = path6.join(p, pkg.module);
          const moduleResolved = tryFile(modulePath) || tryWithExt(modulePath);
          if (moduleResolved) return moduleResolved;
        }
      } catch {
      }
    }
    for (const ext of localSourceExtensions()) {
      const idx = path6.join(p, "index" + ext);
      const found = tryFile(idx);
      if (found) return found;
    }
  }
  return null;
}
var cachedTsconfigAliases;
var customAliasEntries = [];
var resolvePathCache = /* @__PURE__ */ new Map();
function resolverRootDir() {
  const fromEnv = process.env.IONIFY_PROJECT_ROOT;
  if (fromEnv && path6.isAbsolute(fromEnv)) return fromEnv;
  return process.cwd();
}
function createAliasEntry(pattern, targets) {
  const hasWildcard = pattern.includes("*");
  if (hasWildcard) {
    const escaped = pattern.replace(/[-/\\^$+?.()|[\]{}]/g, "\\$&");
    const matcher = new RegExp(`^${escaped.replace(/\*/g, "(.*)")}$`);
    return {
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
    resolveCandidates(specifier) {
      if (specifier === normalizedPattern) {
        return targets;
      }
      if (normalizedPattern && specifier.startsWith(normalizedPattern + "/")) {
        const remainder = specifier.slice(normalizedPattern.length + 1);
        return targets.map((target) => path6.join(target, remainder));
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
        return path6.resolve(baseDir, rep.slice(1));
      }
      return path6.isAbsolute(rep) ? rep : path6.resolve(baseDir, rep);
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
    const candidate = path6.resolve(rootDir, configName);
    if (!fs6.existsSync(candidate) || !fs6.statSync(candidate).isFile()) {
      continue;
    }
    try {
      const raw = fs6.readFileSync(candidate, "utf8");
      const parsed = JSON.parse(raw);
      const compilerOptions = parsed?.compilerOptions ?? {};
      const baseUrl = compilerOptions.baseUrl ? path6.resolve(path6.dirname(candidate), compilerOptions.baseUrl) : path6.dirname(candidate);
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
      resolvePathCache.set(cacheKey, resolved2);
      return resolved2;
    } catch {
      try {
        const importerUrl = pathToFileURL(importerAbs).href;
        const resolvedUrl = import.meta.resolve(specifier, importerUrl);
        if (resolvedUrl.startsWith("file://")) {
          const resolved2 = fileURLToPath(resolvedUrl);
          resolvePathCache.set(cacheKey, resolved2);
          return resolved2;
        }
        resolvePathCache.set(cacheKey, resolvedUrl);
        return resolvedUrl;
      } catch {
        const nodeModulesPath = path6.join(path6.dirname(importerAbs), "node_modules", specifier);
        const resolvedNodeModules = tryWithExt(nodeModulesPath);
        if (resolvedNodeModules) {
          resolvePathCache.set(cacheKey, resolvedNodeModules);
          return resolvedNodeModules;
        }
        const srcPath = path6.join(resolverRootDir(), "src", specifier);
        const resolvedSrc = tryWithExt(srcPath);
        if (resolvedSrc) {
          resolvePathCache.set(cacheKey, resolvedSrc);
          return resolvedSrc;
        }
        const rootPath = path6.join(resolverRootDir(), specifier);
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
  const baseDir = path6.dirname(importerAbs);
  const target = path6.resolve(baseDir, specifier);
  const resolved = tryWithExt(target);
  resolvePathCache.set(cacheKey, resolved);
  return resolved;
}

// src/cli/utils/env.ts
import fs7 from "fs";
import path7 from "path";
function parseValue(raw) {
  let value = raw.trim();
  if (!value) return "";
  if (value.startsWith('"') && value.endsWith('"') || value.startsWith("'") && value.endsWith("'")) {
    value = value.slice(1, -1);
  }
  value = value.replace(/\\n/g, "\n").replace(/\\r/g, "\r");
  return value;
}
function parseEnvFile(source) {
  const env = {};
  const lines = source.split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const match = trimmed.match(/^(?:export\s+)?([A-Za-z_][A-Za-z0-9_\.]*)\s*=\s*(.*)$/);
    if (!match) continue;
    const [, key, rest] = match;
    env[key] = parseValue(rest);
  }
  return env;
}
function getModeAliases(mode) {
  const normalized = typeof mode === "string" ? mode.trim() : "";
  return [normalized || "development"];
}
var injectedEnv = /* @__PURE__ */ new Map();
function withoutInjectedEnv(env = process.env) {
  const out = { ...env };
  for (const [key, value] of injectedEnv) {
    if (out[key] === value) delete out[key];
  }
  return out;
}
function loadEnv(mode = "development", rootDir = process.cwd()) {
  const [modeName] = getModeAliases(mode);
  const candidates = [".env", ".env.local", `.env.${modeName}`, `.env.${modeName}.local`];
  const merged = {};
  for (const name of candidates) {
    const filePath = path7.resolve(rootDir, name);
    if (!fs7.existsSync(filePath) || !fs7.statSync(filePath).isFile()) {
      continue;
    }
    const contents = fs7.readFileSync(filePath, "utf8");
    const parsed = parseEnvFile(contents);
    Object.assign(merged, parsed);
  }
  for (const [key, value] of Object.entries(merged)) {
    if (process.env[key] === void 0) {
      process.env[key] = value;
      injectedEnv.set(key, value);
    }
  }
  return {
    ...merged
  };
}

// src/cli/utils/native-config-loader.ts
import fs8 from "fs";
import path8 from "path";
import * as nodeModule from "module";
import { pathToFileURL as pathToFileURL2 } from "url";
var CONFIG_HELPER_SPECIFIER = "data:text/javascript," + encodeURIComponent("export function defineConfig(config) { return config; }\n");
async function importNativeConfigModule(configPath, options = {}) {
  const ext = path8.extname(configPath).toLowerCase();
  const source = fs8.readFileSync(configPath, "utf8");
  const usesHelper = importsIonifyConfigHelper(source);
  const isJavaScript = ext === ".js" || ext === ".mjs" || ext === ".cjs";
  if (isJavaScript && !usesHelper) return await import(pathToFileURL2(configPath).href);
  const rewritten = usesHelper ? rewriteIonifyConfigHelperImports(source, CONFIG_HELPER_SPECIFIER) : source;
  const code = isJavaScript ? rewritten : transpileConfigToEsm(rewritten, configPath);
  const registerHooks = options.syncModuleHooks === void 0 ? runningNodeSyncModuleHooks() : options.syncModuleHooks;
  if (registerHooks) {
    const fromMemory = await importFromMemory(registerHooks, configPath, code);
    if (fromMemory.served) return fromMemory.module;
  }
  return await importThroughTemporaryFile(configPath, code);
}
function runningNodeSyncModuleHooks() {
  const namespace = nodeModule;
  const candidate = namespace.registerHooks ?? namespace.default?.registerHooks;
  return typeof candidate === "function" ? candidate : null;
}
var configModuleLoads = /* @__PURE__ */ new Map();
function nextConfigModuleUrl(configPath) {
  const base = pathToFileURL2(
    path8.join(path8.dirname(configPath), `.ionify-config.${path8.basename(configPath)}.mjs`)
  ).href;
  const earlier = configModuleLoads.get(base) ?? 0;
  configModuleLoads.set(base, earlier + 1);
  return earlier === 0 ? base : `${base}?load=${earlier}`;
}
async function importFromMemory(registerHooks, configPath, code) {
  const url = nextConfigModuleUrl(configPath);
  let served = false;
  let hooks;
  try {
    hooks = registerHooks({
      // No file has this name: resolution ends here, and only for this one URL.
      resolve(specifier, context, nextResolve) {
        if (specifier === url) return { url, format: "module", shortCircuit: true };
        return nextResolve(specifier, context);
      },
      load(moduleUrl, context, nextLoad) {
        if (moduleUrl === url) {
          served = true;
          return { format: "module", source: code, shortCircuit: true };
        }
        return nextLoad(moduleUrl, context);
      }
    });
  } catch {
    return { served: false };
  }
  try {
    const module = await import(url);
    return served ? { served: true, module } : { served: false };
  } catch (err) {
    if (!served) return { served: false };
    throw err;
  } finally {
    try {
      hooks.deregister();
    } catch {
    }
  }
}
var temporaryConfigModules = 0;
async function importThroughTemporaryFile(configPath, code) {
  const tmpFile = path8.join(
    path8.dirname(configPath),
    `.ionify-config.${process.pid}.${Date.now()}.${temporaryConfigModules++}.mjs`
  );
  fs8.writeFileSync(tmpFile, code, "utf8");
  try {
    return await import(pathToFileURL2(tmpFile).href);
  } finally {
    try {
      fs8.rmSync(tmpFile, { force: true });
    } catch {
    }
  }
}
function importsIonifyConfigHelper(source) {
  return /\bfrom\s*["'](?:ionify|@ionify\/ionify)["']/.test(source);
}
function rewriteIonifyConfigHelperImports(source, helperSpecifier) {
  return source.replace(
    /(\bfrom\s*["'])(?:ionify|@ionify\/ionify)(["'])/g,
    (_match, open, close) => `${open}${helperSpecifier}${close}`
  );
}
function transpileConfigToEsm(source, filename) {
  let code = null;
  const native2 = tryNativeTransform("swc", source, { filename, typescript: true, jsx: false });
  if (native2?.code) {
    code = native2.code;
  } else {
    try {
      code = loadSwc().transformSync(source, {
        filename,
        jsc: { parser: { syntax: "typescript", tsx: false }, target: "es2022" },
        module: { type: "es6" },
        sourceMaps: false
      }).code;
    } catch (err) {
      throw new Error(`native transform unavailable and @swc/core fallback failed: ${String(err)}`);
    }
  }
  const usesDirname = /\b__dirname\b/.test(source) || /\b__filename\b/.test(source);
  const declaresDirname = /\b(?:const|let|var)\s+__(?:dir|file)name\b/.test(source);
  if (usesDirname && !declaresDirname) {
    const shim = `import { fileURLToPath as __ionifyFileURLToPath } from "url";
import { dirname as __ionifyDirname } from "path";
const __filename = __ionifyFileURLToPath(import.meta.url);
const __dirname = __ionifyDirname(__filename);
`;
    code = shim + code;
  }
  return code;
}

// src/cli/utils/config.ts
var CONFIG_BASENAMES = [
  "ionify.config.ts",
  "ionify.config.mts",
  "ionify.config.js",
  "ionify.config.mjs",
  "ionify.config.cjs"
];
var cachedConfig = null;
var configLoaded = false;
var configLoading = null;
var IonifyConfigLoadError = class extends Error {
  configPath;
  constructor(configPath, cause) {
    super(`Failed to load ${configPath}: ${cause instanceof Error ? cause.message : String(cause)}`, { cause });
    this.name = "IonifyConfigLoadError";
    this.configPath = configPath;
  }
};
function resolveConfigMode(mode) {
  return mode || process.env.MODE || process.env.IONIFY_MODE || process.env.NODE_ENV || "development";
}
function buildConfigEnv(mode, rootDir) {
  const env = loadEnv(mode, rootDir);
  const merged = {
    ...env,
    MODE: mode
  };
  if (typeof process.env.NODE_ENV === "string") {
    merged.NODE_ENV = process.env.NODE_ENV;
  }
  for (const [key, value] of Object.entries(process.env)) {
    if (typeof value !== "string") continue;
    if (key.startsWith("VITE_") || key.startsWith("IONIFY_")) {
      merged[key] = value;
    }
  }
  return merged;
}
function findProjectRoot(startDir) {
  let dir = path9.resolve(startDir);
  for (let i = 0; i < 15; i++) {
    const pkg = path9.join(dir, "package.json");
    try {
      if (fs9.existsSync(pkg) && fs9.statSync(pkg).isFile()) return dir;
    } catch {
    }
    const parent = path9.dirname(dir);
    if (!parent || parent === dir) break;
    dir = parent;
  }
  return null;
}
function findConfigFile(cwd) {
  for (const name of CONFIG_BASENAMES) {
    const candidate = path9.resolve(cwd, name);
    if (fs9.existsSync(candidate) && fs9.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}
async function loadIonifyConfig(cwd = process.cwd(), mode) {
  if (configLoaded) return cachedConfig;
  if (configLoading) return configLoading;
  const loading = loadIonifyConfigOnce(cwd, mode).then(
    (config) => {
      if (configLoading === loading) {
        configLoaded = true;
        configLoading = null;
      }
      return config;
    },
    (err) => {
      if (configLoading === loading) configLoading = null;
      throw err;
    }
  );
  configLoading = loading;
  return loading;
}
async function loadIonifyConfigOnce(cwd, mode) {
  const configMode = resolveConfigMode(mode);
  const configPath = findConfigFile(cwd);
  if (!configPath) {
    const projectRoot = findProjectRoot(cwd) ?? cwd;
    cachedConfig = { root: projectRoot };
    configureResolverAliases(void 0, projectRoot);
    delete process.env.IONIFY_RESOLVE_ALIAS;
    delete process.env.IONIFY_BROWSER_BUILTIN_FALLBACK;
    delete process.env.IONIFY_BROWSER_RUNTIME_GLOBALS;
    return cachedConfig;
  }
  try {
    const configDir = path9.dirname(configPath);
    const configEnv = buildConfigEnv(configMode, configDir);
    const imported = await importNativeConfigModule(configPath);
    let resolved = imported?.default ?? imported?.config ?? imported ?? null;
    if (resolved && typeof resolved === "function") {
      resolved = resolved({ mode: configMode, env: configEnv });
    }
    if (resolved && typeof resolved?.then === "function") {
      resolved = await resolved;
    }
    if (resolved && typeof resolved === "object") {
      if (resolved.root) {
        const rootPath = path9.isAbsolute(resolved.root) ? resolved.root : path9.resolve(path9.dirname(configPath), resolved.root);
        if (!fs9.existsSync(rootPath)) {
          logError(`Config error: root directory does not exist: ${rootPath}`);
          throw new Error(`Invalid root: ${rootPath}`);
        }
        if (!fs9.statSync(rootPath).isDirectory()) {
          logError(`Config error: root must be a directory: ${rootPath}`);
          throw new Error(`Invalid root: ${rootPath}`);
        }
        resolved.root = rootPath;
        logInfo(`Using project root: ${path9.relative(cwd, rootPath)}`);
      } else {
        resolved.root = path9.dirname(configPath);
      }
      if (resolved.optimizeDeps?.esbuildOptions) {
        logWarn("optimizeDeps.esbuildOptions is not supported in Ionify (uses native Rust optimizer). This option will be ignored.");
      }
      cachedConfig = resolved;
      const baseDir = typeof resolved.root === "string" && resolved.root.length > 0 ? resolved.root : path9.dirname(configPath);
      const aliases = resolved?.resolve?.alias;
      if (aliases && typeof aliases === "object") {
        configureResolverAliases(aliases, baseDir);
        try {
          process.env.IONIFY_RESOLVE_ALIAS = JSON.stringify(aliases);
        } catch {
          delete process.env.IONIFY_RESOLVE_ALIAS;
        }
      } else {
        configureResolverAliases(void 0, baseDir);
        delete process.env.IONIFY_RESOLVE_ALIAS;
      }
      const builtinFallback = resolved?.resolve?.builtinFallback;
      if (builtinFallback && typeof builtinFallback === "object" && !Array.isArray(builtinFallback)) {
        process.env.IONIFY_BROWSER_BUILTIN_FALLBACK = JSON.stringify(builtinFallback);
      } else {
        delete process.env.IONIFY_BROWSER_BUILTIN_FALLBACK;
      }
      const runtimeGlobals = resolved?.resolve?.runtimeGlobals;
      if (runtimeGlobals && typeof runtimeGlobals === "object" && !Array.isArray(runtimeGlobals)) {
        process.env.IONIFY_BROWSER_RUNTIME_GLOBALS = JSON.stringify(runtimeGlobals);
      } else {
        delete process.env.IONIFY_BROWSER_RUNTIME_GLOBALS;
      }
      logInfo(`Loaded ionify config from ${path9.relative(cwd, configPath)}`);
    } else {
      throw new Error("Config did not export an object");
    }
  } catch (err) {
    const failure = new IonifyConfigLoadError(configPath, err);
    logError(`${failure.message}; refusing to continue with default configuration`, err);
    cachedConfig = null;
    configureResolverAliases(void 0, cwd);
    delete process.env.IONIFY_RESOLVE_ALIAS;
    delete process.env.IONIFY_BROWSER_BUILTIN_FALLBACK;
    delete process.env.IONIFY_BROWSER_RUNTIME_GLOBALS;
    throw failure;
  }
  return cachedConfig;
}

// src/cli/utils/lockfile.ts
import fs10 from "fs";
import path10 from "path";
var LOCKFILE_ORDER = [
  "pnpm-lock.yaml",
  "package-lock.json",
  "yarn.lock",
  "bun.lockb"
];
function readLockfile(workspaceRoot, projectRoot) {
  const roots = [workspaceRoot, projectRoot].filter(Boolean);
  const uniqueRoots2 = [];
  for (const r of roots) {
    const abs = path10.resolve(r);
    if (!uniqueRoots2.includes(abs)) uniqueRoots2.push(abs);
  }
  for (const root of uniqueRoots2) {
    for (const name of LOCKFILE_ORDER) {
      const filePath = path10.join(root, name);
      if (!fs10.existsSync(filePath)) continue;
      const contents = fs10.readFileSync(filePath);
      return { name, path: filePath, contents, packageCount: estimateLockfilePackageCount(name, contents) };
    }
  }
  return null;
}
function estimateLockfilePackageCount(name, contents) {
  if (name === "package-lock.json") {
    try {
      const parsed = JSON.parse(contents.toString("utf8"));
      if (parsed?.packages && typeof parsed.packages === "object") {
        return Object.keys(parsed.packages).length;
      }
    } catch {
      return null;
    }
  }
  if (name === "pnpm-lock.yaml") {
    const text = contents.toString("utf8");
    const lines = text.split(/\r?\n/);
    const legacyCount = lines.filter((line) => line.trimStart().startsWith("/")).length;
    if (legacyCount > 0) return legacyCount;
    const packageSectionIndex = lines.findIndex((line) => line.trim() === "packages:");
    if (packageSectionIndex < 0) return null;
    let count = 0;
    for (let i = packageSectionIndex + 1; i < lines.length; i++) {
      const line = lines[i] ?? "";
      if (/^\S/.test(line)) break;
      if (/^\s{2}[^#\s].*:\s*$/.test(line)) count++;
    }
    return count;
  }
  if (name === "yarn.lock") {
    const text = contents.toString("utf8");
    return text.split("\n").filter((line) => line && !line.startsWith(" ") && line.endsWith(":")).length;
  }
  return null;
}

// src/core/utils/cas.ts
import path11 from "path";
var COMPRESSION_CAS_VERSION = 1;
function getCasArtifactPath(casRoot, versionHash, moduleHash) {
  return path11.join(casRoot, versionHash, moduleHash);
}
function getCompressionCasArtifactPath(casRoot, finalOutputHash, opts) {
  const shard = finalOutputHash.slice(0, 2) || "00";
  const settingsKey = `br${Math.max(0, Math.floor(opts.brotliQuality))}-gz${Math.max(0, Math.floor(opts.gzipLevel))}`;
  return path11.join(casRoot, "compression", `v${COMPRESSION_CAS_VERSION}`, shard, finalOutputHash, settingsKey);
}

// src/core/deps/dpl-publication-repair.ts
import fs12 from "fs";
import path13 from "path";
import crypto from "crypto";

// src/core/stage-text-reads.ts
import fs11 from "fs";
import path12 from "path";
var STAGE_TEXT_BUDGET = 2 * 1024 * 1024;
var STAGE_SHORT_TEXT = 4096;
var CONTENT_HASH_SHAPE = /^[0-9a-f]{64}$/;
function nativeBatchHash() {
  const binding = native;
  return typeof binding?.casBatchContentHash === "function" ? (filePaths) => binding.casBatchContentHash(filePaths) : null;
}
function createStageTextReads(options = {}) {
  const budget = options.textBudget ?? STAGE_TEXT_BUDGET;
  const shortText = options.shortText ?? STAGE_SHORT_TEXT;
  const batchHash = options.batchHash === void 0 ? nativeBatchHash() : options.batchHash;
  const kept = /* @__PURE__ */ new Map();
  const longTexts = [];
  let oldest = 0;
  let longChars = 0;
  let closed = false;
  const counts = { reads: 0, hashes: 0, reusedReads: 0, reusedHashes: 0, batchHashes: 0, batchAsked: 0 };
  const dropText = (entry) => {
    if (entry.text === null) return;
    if (entry.text.length > shortText) longChars -= entry.text.length;
    entry.text = null;
    if (entry.hash === null && kept.get(entry.key) === entry) kept.delete(entry.key);
  };
  const read = (key) => {
    const entry = { key, text: fs11.readFileSync(key, "utf8"), hash: null };
    counts.reads += 1;
    if (closed) return entry;
    kept.set(key, entry);
    if (entry.text.length > shortText) {
      longTexts.push(entry);
      longChars += entry.text.length;
      while (longChars > budget && oldest < longTexts.length - 1) dropText(longTexts[oldest++]);
    }
    return entry;
  };
  const textOf = (filePath) => {
    const key = path12.resolve(filePath);
    const known = closed ? void 0 : kept.get(key);
    if (known && known.text !== null) {
      counts.reusedReads += 1;
      return known;
    }
    return read(key);
  };
  const hashOf = (entry) => {
    if (entry.hash === null) {
      entry.hash = getCacheKey(entry.text);
      counts.hashes += 1;
    } else {
      counts.reusedHashes += 1;
    }
    return entry.hash;
  };
  return {
    text: (filePath) => textOf(filePath).text,
    hash: (filePath) => {
      const key = path12.resolve(filePath);
      const known = closed ? void 0 : kept.get(key);
      if (known && known.hash !== null) {
        counts.reusedReads += 1;
        counts.reusedHashes += 1;
        return known.hash;
      }
      return hashOf(textOf(key));
    },
    textAndHash: (filePath) => {
      const entry = textOf(filePath);
      return { text: entry.text, hash: hashOf(entry) };
    },
    prime: (filePaths) => {
      if (closed || !batchHash) return;
      const keys = [];
      const asked = /* @__PURE__ */ new Set();
      for (const filePath of filePaths) {
        const key = path12.resolve(filePath);
        if (asked.has(key) || kept.has(key)) continue;
        asked.add(key);
        keys.push(key);
      }
      if (keys.length === 0) return;
      let answers;
      try {
        answers = batchHash(keys);
      } catch {
        return;
      }
      counts.batchAsked += keys.length;
      if (!Array.isArray(answers) || answers.length !== keys.length) return;
      for (let i = 0; i < keys.length; i++) {
        const hash = answers[i];
        if (typeof hash !== "string" || !CONTENT_HASH_SHAPE.test(hash)) continue;
        kept.set(keys[i], { key: keys[i], text: null, hash });
        counts.batchHashes += 1;
      }
    },
    forget: (filePath) => {
      const key = path12.resolve(filePath);
      const known = kept.get(key);
      if (!known) return;
      dropText(known);
      kept.delete(key);
    },
    close: () => {
      closed = true;
      kept.clear();
      longTexts.length = 0;
      oldest = 0;
      longChars = 0;
    },
    counts: () => ({ ...counts })
  };
}
function readStageText(reads, filePath) {
  return reads ? reads.text(filePath) : fs11.readFileSync(filePath, "utf8");
}
function hashStageText(reads, filePath) {
  return reads ? reads.hash(filePath) : getCacheKey(fs11.readFileSync(filePath, "utf8"));
}

// src/core/deps/dpl-publication-repair.ts
function dplCasSlotHoldsContentHash(filePath, expectedHash, reads) {
  try {
    return hashStageText(reads, filePath) === expectedHash;
  } catch {
    return false;
  }
}
var slotWriteSequence = 0;
function slotTempPath(filePath) {
  return path13.join(path13.dirname(filePath), `.${path13.basename(filePath)}.tmp-${process.pid}-${slotWriteSequence++}`);
}
function writeDplCasSlotAtomic(filePath, bytes) {
  fs12.mkdirSync(path13.dirname(filePath), { recursive: true });
  const temp = slotTempPath(filePath);
  try {
    fs12.writeFileSync(temp, bytes, "utf8");
    fs12.renameSync(temp, filePath);
  } finally {
    fs12.rmSync(temp, { force: true });
  }
}
function createDplCasSlotExclusive(filePath, bytes) {
  fs12.mkdirSync(path13.dirname(filePath), { recursive: true });
  const temp = slotTempPath(filePath);
  try {
    fs12.writeFileSync(temp, bytes, "utf8");
    try {
      fs12.linkSync(temp, filePath);
    } catch {
    }
  } finally {
    fs12.rmSync(temp, { force: true });
  }
}
function ensureDplDerivedArtifactSlot(options) {
  const reads = options.reads;
  if (reads) {
    if (!dplCasSlotHoldsContentHash(options.sourceFile, options.contentHash, reads)) return false;
    if (path13.resolve(options.sourceFile) === path13.resolve(options.derivedFile)) return true;
    if (!dplCasSlotHoldsContentHash(options.derivedFile, options.contentHash, reads)) {
      let verified;
      try {
        verified = reads.textAndHash(options.sourceFile);
      } catch {
        return false;
      }
      if (verified.hash !== options.contentHash) return false;
      reads.forget(options.derivedFile);
      writeDplCasSlotAtomic(options.derivedFile, verified.text);
    }
    return dplCasSlotHoldsContentHash(options.derivedFile, options.contentHash, reads);
  }
  let bytes;
  try {
    bytes = fs12.readFileSync(options.sourceFile, "utf8");
  } catch {
    return false;
  }
  if (getCacheKey(bytes) !== options.contentHash) return false;
  if (path13.resolve(options.sourceFile) === path13.resolve(options.derivedFile)) return true;
  if (!dplCasSlotHoldsContentHash(options.derivedFile, options.contentHash)) {
    writeDplCasSlotAtomic(options.derivedFile, bytes);
  }
  return dplCasSlotHoldsContentHash(options.derivedFile, options.contentHash);
}
function createDplDerivedArtifactSlotExclusive(options) {
  if (!fs12.existsSync(options.derivedFile) && path13.resolve(options.sourceFile) !== path13.resolve(options.derivedFile)) {
    let bytes = null;
    try {
      bytes = fs12.readFileSync(options.sourceFile, "utf8");
    } catch {
      bytes = null;
    }
    if (bytes !== null && getCacheKey(bytes) === options.contentHash) {
      createDplCasSlotExclusive(options.derivedFile, bytes);
    }
  }
  return dplCasSlotHoldsContentHash(options.derivedFile, options.contentHash);
}
function materializeDplContentSlot(casRoot, configHash, code, hash) {
  const casFile = path13.join(getCasArtifactPath(casRoot, configHash, hash), "transformed.js");
  if (!dplCasSlotHoldsContentHash(casFile, hash)) {
    writeDplCasSlotAtomic(casFile, code);
  }
}
function classifyDplSweepFailure(message) {
  if (/DPL generation lock (failed|unavailable)/.test(message)) return "busy";
  if (/DPL W5 artifact sweep (made no progress|left unproven publications)/.test(message)) return "unproven";
  return "other";
}
function recordedArtifactHashes(depsRoot) {
  const recorded = /* @__PURE__ */ new Map();
  try {
    const manifest = JSON.parse(fs12.readFileSync(path13.join(depsRoot, "manifest.json"), "utf8"));
    for (const key of Object.values(manifest.activeEntries ?? {})) {
      const entry = manifest.entries?.[key];
      if (!entry) continue;
      if (typeof entry.outFile === "string") recorded.set(entry.outFile, entry.artifactHash);
      for (const member of entry.publicationMembers ?? []) {
        if (typeof member?.outFile === "string") recorded.set(member.outFile, member.artifactHash);
      }
    }
  } catch {
  }
  return recorded;
}
function dplOutputProof(depsRoot, recorded, fsPath) {
  const expected = recorded.get(path13.relative(depsRoot, path13.resolve(fsPath)).split(path13.sep).join("/"));
  if (!expected) return "unrecorded";
  try {
    return crypto.createHash("sha256").update(fs12.readFileSync(fsPath)).digest("hex") === expected ? "proven" : "unproven";
  } catch {
    return "unproven";
  }
}
function manifestGenerationHash(depsRoot) {
  try {
    return crypto.createHash("sha256").update(fs12.readFileSync(path13.join(depsRoot, "manifest.json"))).digest("hex");
  } catch {
    return null;
  }
}
function isWithin(root, file) {
  const relative = path13.relative(root, file);
  return relative.length > 0 && !relative.startsWith("..") && !path13.isAbsolute(relative);
}
async function repairDplGenerationForPublication(input, authority) {
  const depsRoot = path13.resolve(input.depsRoot);
  const fail = (reason, detail) => ({
    status: "failed",
    reason,
    detail,
    depsHash: input.depsHash,
    manifestHash: manifestGenerationHash(depsRoot)
  });
  if (depsRoot !== path13.resolve(input.ionifyDir, "deps", input.depsHash)) {
    return fail("generation-moved", `deps root ${depsRoot} is not the generation of depsHash=${input.depsHash}`);
  }
  if (!fs12.existsSync(path13.join(depsRoot, "manifest.json"))) {
    return fail("generation-moved", `no DPL generation at ${depsRoot}`);
  }
  const foreign = input.modules.filter((module) => !isWithin(depsRoot, path13.resolve(module.fsPath)));
  if (foreign.length > 0) {
    return fail("generation-moved", `DPL output outside the generation: ${foreign.map((module) => module.id).join(", ")}`);
  }
  const sweep = native?.depsRepairUnprovenPublications;
  if (!sweep) return fail("sweep-failed", "the DPL W5 repair authority is unavailable");
  let republished = 0;
  let groups = 0;
  let sweepError = null;
  try {
    const outcome = sweep(input.ionifyDir, input.depsHash);
    republished = outcome.republished;
    groups = outcome.groups;
  } catch (err) {
    sweepError = String(err?.message ?? err);
  }
  const sweepFailure = sweepError === null ? null : classifyDplSweepFailure(sweepError);
  if (sweepFailure === "busy") return fail("generation-busy", sweepError);
  const recorded = recordedArtifactHashes(depsRoot);
  const proofs = input.modules.map((module) => ({ module, proof: dplOutputProof(depsRoot, recorded, module.fsPath) }));
  const unproven = proofs.filter(({ proof }) => proof === "unproven").map(({ module }) => module.id);
  let admitted = false;
  if (republished + groups > 0 || sweepFailure === "unproven" || unproven.length > 0) {
    try {
      await authority.admitGeneration({
        rootDir: input.rootDir,
        depsRoot,
        depsHash: input.depsHash,
        resolvedEntries: input.resolvedEntries,
        allowedRoots: input.allowedRoots,
        config: input.config
      });
      admitted = true;
    } catch (err) {
      return fail(
        sweepError !== null ? "sweep-failed" : "admission-refused",
        `${sweepError !== null ? `${sweepError}; ` : ""}DPL admission refused: ${String(err?.message ?? err)}`
      );
    }
  }
  if (sweepError !== null) return fail("sweep-failed", sweepError);
  if (unproven.length > 0) return fail("sweep-failed", `DPL W5 left unproven outputs: ${unproven.join(", ")}`);
  const changed = proofs.filter(({ module, proof }) => proof === "unrecorded" || !dplCasSlotHoldsContentHash(module.fsPath, module.contentHash)).map(({ module }) => module.id);
  if (changed.length > 0) {
    return fail("identity-changed", `DPL output not at the plan's content hash: ${changed.join(", ")}`);
  }
  let mirrors = 0;
  for (const module of input.modules) {
    let bytes;
    try {
      bytes = fs12.readFileSync(module.fsPath, "utf8");
    } catch (err) {
      return fail("identity-changed", `DPL output of ${module.id} is unreadable: ${String(err?.message ?? err)}`);
    }
    if (getCacheKey(bytes) !== module.contentHash) {
      return fail("identity-changed", `DPL output of ${module.id} changed during the repair`);
    }
    const slots = /* @__PURE__ */ new Set([module.contentHash, module.loadedHash]);
    for (const hash of slots) {
      const slot = path13.join(getCasArtifactPath(input.casRoot, input.configHash, hash), "transformed.js");
      if (dplCasSlotHoldsContentHash(slot, module.contentHash)) continue;
      try {
        if (fs12.existsSync(slot)) writeDplCasSlotAtomic(slot, bytes);
        else createDplCasSlotExclusive(slot, bytes);
      } catch (err) {
        return fail("mirror-failed", `${module.id}: ${String(err?.message ?? err)}`);
      }
      if (!dplCasSlotHoldsContentHash(slot, module.contentHash)) {
        return fail("mirror-failed", `${module.id}: slot ${hash} does not hold DPL's bytes after the write`);
      }
      mirrors++;
    }
  }
  return {
    status: republished + groups + mirrors > 0 || admitted ? "repaired" : "healthy",
    depsHash: input.depsHash,
    manifestHash: manifestGenerationHash(depsRoot),
    republished,
    groups,
    mirrors,
    admitted
  };
}

// src/cli/utils/minifier.ts
function normalize(value) {
  if (value === "oxc" || value === "swc" || value === "auto") return value;
  if (typeof value === "string") {
    const v = value.toLowerCase();
    if (v === "oxc" || v === "swc" || v === "auto") return v;
  }
  return null;
}
function resolveMinifier(config, opts = {}) {
  const fromCli = normalize(opts.cliFlag);
  if (fromCli) return fromCli;
  const fromEnv = normalize(opts.envVar);
  if (fromEnv) return fromEnv;
  const fromConfig = normalize(config?.minifier);
  if (fromConfig) return fromConfig;
  return "auto";
}

// src/cli/utils/treeshake.ts
var DEFAULT_RESOLUTION = {
  mode: "safe",
  include: [],
  exclude: []
};
function parseMode(value) {
  if (!value) return null;
  switch (value.toLowerCase()) {
    case "off":
    case "false":
      return "off";
    case "aggressive":
      return "aggressive";
    case "safe":
    case "true":
      return "safe";
    default:
      return null;
  }
}
function normalizeList(value) {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value.filter((entry) => typeof entry === "string" && entry.length > 0);
  }
  return [];
}
function parseEnvList(raw) {
  if (!raw || !raw.trim()) return null;
  try {
    const parsed = JSON.parse(raw);
    return normalizeList(parsed);
  } catch {
    return null;
  }
}
function extractConfigObject(value) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value;
  }
  return null;
}
function resolveTreeshake(input, options = {}) {
  let resolved = { ...DEFAULT_RESOLUTION };
  const objectValue = extractConfigObject(input);
  if (objectValue) {
    resolved.include = normalizeList(objectValue.include);
    resolved.exclude = normalizeList(objectValue.exclude);
    if (objectValue.mode) {
      const objectMode = parseMode(objectValue.mode);
      if (objectMode) {
        resolved.mode = objectMode;
      }
    }
  } else if (typeof input === "boolean") {
    resolved.mode = input ? "safe" : "off";
  } else if (typeof input === "string") {
    resolved.mode = parseMode(input) ?? DEFAULT_RESOLUTION.mode;
  }
  const envMode = parseMode(options.envMode);
  if (envMode) {
    resolved.mode = envMode;
  }
  const includeOverride = parseEnvList(options.includeEnv);
  if (includeOverride) {
    resolved.include = includeOverride;
  }
  const excludeOverride = parseEnvList(options.excludeEnv);
  if (excludeOverride) {
    resolved.exclude = excludeOverride;
  }
  return resolved;
}

// src/cli/utils/scope-hoist.ts
var DEFAULT_SCOPE_HOIST = {
  enable: true,
  inlineFunctions: true,
  constantFolding: true,
  combineVariables: true
};
function parseBool(value) {
  if (value === true || value === false) return value;
  if (typeof value === "string") {
    const normalized = value.toLowerCase();
    if (["true", "1", "yes", "on", "enable"].includes(normalized)) return true;
    if (["false", "0", "no", "off", "disable"].includes(normalized)) return false;
  }
  return null;
}
function parseEnvFlag(value) {
  if (!value) return null;
  return parseBool(value);
}
function resolveScopeHoist(configValue, options = {}) {
  let resolved = { ...DEFAULT_SCOPE_HOIST };
  const scopeConfig = configValue;
  if (typeof scopeConfig === "boolean") {
    resolved.enable = scopeConfig;
  } else if (scopeConfig && typeof scopeConfig === "object") {
    resolved.enable = true;
    if (scopeConfig.inlineFunctions !== void 0) {
      resolved.inlineFunctions = !!scopeConfig.inlineFunctions;
    }
    if (scopeConfig.constantFolding !== void 0) {
      resolved.constantFolding = !!scopeConfig.constantFolding;
    }
    if (scopeConfig.combineVariables !== void 0) {
      resolved.combineVariables = !!scopeConfig.combineVariables;
    }
  }
  const envMode = parseEnvFlag(options.envMode);
  if (envMode !== null) {
    resolved.enable = envMode;
  }
  const inlineEnv = parseEnvFlag(options.inlineEnv);
  if (inlineEnv !== null) {
    resolved.inlineFunctions = inlineEnv;
  } else if (!resolved.enable) {
    resolved.inlineFunctions = false;
  }
  const constantEnv = parseEnvFlag(options.constantEnv);
  if (constantEnv !== null) {
    resolved.constantFolding = constantEnv;
  } else if (!resolved.enable) {
    resolved.constantFolding = false;
  }
  const combineEnv = parseEnvFlag(options.combineEnv);
  if (combineEnv !== null) {
    resolved.combineVariables = combineEnv;
  } else if (!resolved.enable) {
    resolved.combineVariables = false;
  }
  return resolved;
}

// src/cli/utils/optimization-level.ts
function getOptimizationPreset(level) {
  switch (level) {
    case 0:
      return {
        minifier: "swc",
        treeshake: {
          mode: "off",
          include: [],
          exclude: []
        },
        scopeHoist: {
          enable: false,
          inlineFunctions: false,
          constantFolding: false,
          combineVariables: false
        }
      };
    case 1:
      return {
        minifier: "oxc",
        treeshake: {
          mode: "safe",
          include: [],
          exclude: []
        },
        scopeHoist: {
          enable: true,
          inlineFunctions: true,
          constantFolding: false,
          combineVariables: false
        }
      };
    case 2:
      return {
        minifier: "oxc",
        treeshake: {
          mode: "safe",
          include: [],
          exclude: []
        },
        scopeHoist: {
          enable: true,
          inlineFunctions: true,
          constantFolding: true,
          combineVariables: true
        }
      };
    case 3:
      return {
        minifier: "oxc",
        treeshake: {
          mode: "aggressive",
          include: [],
          exclude: []
        },
        scopeHoist: {
          enable: true,
          inlineFunctions: true,
          constantFolding: true,
          combineVariables: true
        }
      };
    default:
      return getOptimizationPreset(2);
  }
}
function resolveOptimizationLevel(configLevel, options = {}) {
  if (options.cliLevel !== void 0) {
    const parsed = typeof options.cliLevel === "number" ? options.cliLevel : parseInt(options.cliLevel, 10);
    if ([0, 1, 2, 3].includes(parsed)) {
      return parsed;
    }
  }
  if (options.envLevel) {
    const parsed = parseInt(options.envLevel, 10);
    if ([0, 1, 2, 3].includes(parsed)) {
      return parsed;
    }
  }
  if (configLevel !== void 0 && [0, 1, 2, 3].includes(configLevel)) {
    return configLevel;
  }
  return null;
}
function resolveProductionOptimizationSettings(config, options = {}) {
  const env = options.env ?? process.env;
  const level = resolveOptimizationLevel(config?.optimizationLevel, {
    cliLevel: options.cliLevel,
    envLevel: env.IONIFY_OPTIMIZATION_LEVEL
  });
  if (level !== null) {
    const preset = getOptimizationPreset(level);
    return { level, minifier: preset.minifier, treeshake: preset.treeshake, scopeHoist: preset.scopeHoist, minify: level !== 0 };
  }
  return {
    level: null,
    minifier: resolveMinifier(config, { envVar: env.IONIFY_MINIFIER }),
    treeshake: resolveTreeshake(config?.treeshake, {
      envMode: env.IONIFY_TREESHAKE,
      includeEnv: env.IONIFY_TREESHAKE_INCLUDE,
      excludeEnv: env.IONIFY_TREESHAKE_EXCLUDE
    }),
    scopeHoist: resolveScopeHoist(config?.scopeHoist, {
      envMode: env.IONIFY_SCOPE_HOIST,
      inlineEnv: env.IONIFY_SCOPE_HOIST_INLINE,
      constantEnv: env.IONIFY_SCOPE_HOIST_CONST,
      combineEnv: env.IONIFY_SCOPE_HOIST_COMBINE
    }),
    minify: config?.build?.minify === false ? false : true
  };
}

// src/cli/utils/parser.ts
function normalize2(mode) {
  if (typeof mode !== "string") return null;
  const lower = mode.toLowerCase();
  if (lower === "swc") return "swc";
  if (lower === "hybrid") return "hybrid";
  if (lower === "oxc") return "oxc";
  return null;
}
function resolveParser(config, opts) {
  const envRaw = opts?.envMode ?? process.env.IONIFY_PARSER;
  const env = normalize2(envRaw);
  if (env) return env;
  const fromConfig = normalize2(config?.parser);
  return fromConfig ?? "hybrid";
}
function applyParserEnv(mode) {
  process.env.IONIFY_PARSER = mode;
}

// src/core/bundler.ts
import fs15 from "fs";
import path17 from "path";
import crypto4 from "crypto";

// src/core/chunk-link.ts
import crypto2 from "crypto";
var LOGICAL_TOKEN_RE = /\/chunks\/([A-Za-z0-9_-]+)\/\1\.native\.js/g;
var HASHED_URL_RE = /\/chunks\/([A-Za-z0-9_-]+)\/([0-9a-f]{16,64})\.native\.js/g;
var HASHED_BASENAME_RE = /^[0-9a-f]{16,64}\.native\.js$/;
var ChunkLinkError = class extends Error {
  code;
  constructor(code, message) {
    super(`[ChunkLink] ${message}`);
    this.name = "ChunkLinkError";
    this.code = code;
  }
};
var sha256 = (value) => crypto2.createHash("sha256").update(value, "utf8").digest("hex");
function chunkNameLength(id) {
  return Math.min(64, Math.max(16, id.length));
}
function chunkUrl(id, name) {
  return `/chunks/${id}/${name}.native.js`;
}
function chunkRelPath(id, name) {
  return `chunks/${id}/${name}.native.js`;
}
function isHashedChunkFile(rel) {
  const parts = rel.split("/");
  return parts.length === 3 && parts[0] === "chunks" && HASHED_BASENAME_RE.test(parts[2] ?? "");
}
function isLegacyChunkFile(rel) {
  const parts = rel.split("/");
  return parts.length === 3 && parts[0] === "chunks" && parts[2] === `${parts[1]}.native.js`;
}
var NATIVE_SUFFIX = ".native.js";
function planIdsByLength(planIds) {
  const byLength = /* @__PURE__ */ new Map();
  for (const id of planIds) {
    const set = byLength.get(id.length);
    if (set) set.add(id);
    else byLength.set(id.length, /* @__PURE__ */ new Set([id]));
  }
  return byLength;
}
var isIdByte = (c) => c >= 48 && c <= 57 || c >= 65 && c <= 90 || c >= 97 && c <= 122 || c === 95 || c === 45;
var HEX_NAME_RE = /^[0-9a-f]{16,64}$/;
var NATIVE_SUFFIX_BYTES = Buffer.from(".native.js", "latin1");
var CHUNKS_PREFIX_BYTES = Buffer.from("/chunks/", "latin1");
function observePublishedChunkRefs(bytes, planIds, byLength, knownUrls, suffixMemo = /* @__PURE__ */ new Map()) {
  const targets = /* @__PURE__ */ new Set();
  const lengths = [...byLength.keys()];
  const properSuffixId = (id) => {
    let hit = suffixMemo.get(id);
    if (hit !== void 0) return hit;
    hit = null;
    for (const length of lengths) {
      if (length < id.length && byLength.get(length).has(id.slice(id.length - length))) {
        hit = id.slice(id.length - length);
        break;
      }
    }
    suffixMemo.set(id, hit);
    return hit;
  };
  for (let e = bytes.indexOf(NATIVE_SUFFIX_BYTES); e !== -1; e = bytes.indexOf(NATIVE_SUFFIX_BYTES, e + 1)) {
    let j = e;
    while (j > 0 && isIdByte(bytes[j - 1])) j -= 1;
    let id = null;
    if (j > 0 && bytes[j - 1] === 47) {
      let k = j - 1;
      while (k > 0 && isIdByte(bytes[k - 1])) k -= 1;
      if (k < j - 1 && k >= 8 && bytes.compare(CHUNKS_PREFIX_BYTES, 0, 8, k - 8, k) === 0) id = bytes.toString("latin1", k, j - 1);
    }
    const name = bytes.toString("latin1", j, e);
    if (id !== null && id === name) return { targets, anomaly: `logical token /chunks/${id}/${id}.native.js` };
    if (id !== null && planIds.has(id) && HEX_NAME_RE.test(name)) {
      const url = chunkUrl(id, name);
      if (!knownUrls.has(url)) return { targets, anomaly: `unknown content-linked URL ${url}` };
      targets.add(id);
      const suffix = properSuffixId(id);
      if (suffix !== null) return { targets, anomaly: `non-token reference ${suffix}.native.js` };
      continue;
    }
    for (const length of lengths) {
      if (length > e) continue;
      const candidate = bytes.toString("latin1", e - length, e);
      if (byLength.get(length).has(candidate)) return { targets, anomaly: `non-token reference ${candidate}.native.js` };
    }
  }
  return { targets, anomaly: null };
}
function countNonOverlapping(starts, length) {
  let count = 0;
  let next = 0;
  for (const start of starts) {
    if (start < next) continue;
    count += 1;
    next = start + length;
  }
  return count;
}
function checkFullTokenReferences(chunkId, pre, planIds, byLength = planIdsByLength(planIds)) {
  const needleStarts = /* @__PURE__ */ new Map();
  for (let end = pre.indexOf(NATIVE_SUFFIX); end !== -1; end = pre.indexOf(NATIVE_SUFFIX, end + 1)) {
    for (const [length, ids] of byLength) {
      if (length > end) continue;
      const candidate = pre.slice(end - length, end);
      if (!ids.has(candidate)) continue;
      const starts = needleStarts.get(candidate);
      if (starts) starts.push(end - length);
      else needleStarts.set(candidate, [end - length]);
    }
  }
  if (needleStarts.size === 0) return;
  const violations = /* @__PURE__ */ new Map();
  for (const [id, starts] of needleStarts) {
    const occurrences = countNonOverlapping(starts, id.length + NATIVE_SUFFIX.length);
    const prefix = `/chunks/${id}/`;
    const tokenStarts = [];
    for (const start of starts) {
      const tokenStart = start - prefix.length;
      if (tokenStart >= 0 && pre.startsWith(prefix, tokenStart)) tokenStarts.push(tokenStart);
    }
    const tokens = countNonOverlapping(tokenStarts, prefix.length + id.length + NATIVE_SUFFIX.length);
    if (occurrences !== tokens) violations.set(id, { occurrences, tokens });
  }
  if (violations.size === 0) return;
  for (const id of planIds) {
    const violation = violations.get(id);
    if (!violation) continue;
    throw new ChunkLinkError(
      "IONIFY_CHUNK_LINK_NON_TOKEN_REFERENCE",
      `chunk ${chunkId} references ${id}.native.js ${violation.occurrences} time(s) but only ${violation.tokens} as a full /chunks/{id}/{id}.native.js token`
    );
  }
}
function scanTargets(input, planIds, byLength, foreign) {
  const targets = /* @__PURE__ */ new Set();
  for (const match of input.pre.matchAll(LOGICAL_TOKEN_RE)) {
    const id = match[1];
    if (planIds.has(id)) targets.add(id);
    else foreign.push({ chunk: input.id, token: match[0] });
  }
  checkFullTokenReferences(input.id, input.pre, planIds, byLength);
  return [...targets].sort();
}
function stronglyConnected(nodes, edges) {
  let index = 0;
  const indexOf = /* @__PURE__ */ new Map();
  const low = /* @__PURE__ */ new Map();
  const onStack = /* @__PURE__ */ new Set();
  const stack = [];
  const out = [];
  for (const root of nodes) {
    if (indexOf.has(root)) continue;
    const work = [{ node: root, next: 0 }];
    indexOf.set(root, index);
    low.set(root, index);
    index += 1;
    stack.push(root);
    onStack.add(root);
    while (work.length) {
      const frame = work[work.length - 1];
      const succ = edges.get(frame.node) ?? [];
      if (frame.next < succ.length) {
        const w = succ[frame.next++];
        if (!indexOf.has(w)) {
          indexOf.set(w, index);
          low.set(w, index);
          index += 1;
          stack.push(w);
          onStack.add(w);
          work.push({ node: w, next: 0 });
        } else if (onStack.has(w)) {
          low.set(frame.node, Math.min(low.get(frame.node), indexOf.get(w)));
        }
        continue;
      }
      work.pop();
      if (work.length) {
        const parent = work[work.length - 1].node;
        low.set(parent, Math.min(low.get(parent), low.get(frame.node)));
      }
      if (low.get(frame.node) === indexOf.get(frame.node)) {
        const scc = [];
        let w;
        do {
          w = stack.pop();
          onStack.delete(w);
          scc.push(w);
        } while (w !== frame.node);
        out.push(scc.sort());
      }
    }
  }
  return out;
}
function linkChunks(inputs, options) {
  const foreignTokens = [];
  const fixed = options.fixedUrls ?? /* @__PURE__ */ new Map();
  const inputById = /* @__PURE__ */ new Map();
  for (const input of inputs) {
    if (inputById.has(input.id)) {
      throw new ChunkLinkError("IONIFY_CHUNK_LINK_DUPLICATE_ID", `chunk ${input.id} is emitted twice`);
    }
    if (fixed.has(input.id)) {
      throw new ChunkLinkError("IONIFY_CHUNK_LINK_DUPLICATE_ID", `chunk ${input.id} is both emitted and fixed`);
    }
    inputById.set(input.id, input);
  }
  const edges = /* @__PURE__ */ new Map();
  const idsByLength = planIdsByLength(options.planIds);
  for (const input of inputs) {
    const targets = scanTargets(input, options.planIds, idsByLength, foreignTokens);
    for (const target of targets) {
      if (!inputById.has(target) && !fixed.has(target)) {
        throw new ChunkLinkError(
          "IONIFY_CHUNK_LINK_UNKNOWN_TARGET",
          `chunk ${input.id} references ${target}, which is neither emitted nor published`
        );
      }
      const allowed = options.allowedTargets?.get(input.id);
      if (allowed && target !== input.id && !allowed.has(target)) {
        throw new ChunkLinkError(
          "IONIFY_CHUNK_LINK_OUTSIDE_PLAN_GRAPH",
          `chunk ${input.id} references ${target}, which is not among its Planner edges (One Graph)`
        );
      }
    }
    edges.set(input.id, targets);
  }
  const internalEdges = /* @__PURE__ */ new Map();
  for (const [id, targets] of edges) internalEdges.set(id, targets.filter((t) => inputById.has(t)));
  const order = [...inputById.keys()].sort();
  const sccs = stronglyConnected(order, internalEdges);
  const urlOf = new Map(fixed);
  const byId = /* @__PURE__ */ new Map();
  const chunks = [];
  sccs.forEach((members, group) => {
    const memberSet = new Set(members);
    const pre = /* @__PURE__ */ new Map();
    for (const id of members) {
      const input = inputById.get(id);
      pre.set(id, sha256(`ionify.chunk-bytes.v1\0${input.pre}\0${input.mapHash ?? "-"}`));
    }
    const external = /* @__PURE__ */ new Set();
    for (const id of members) {
      for (const target of edges.get(id) ?? []) {
        if (!memberSet.has(target)) external.add(urlOf.get(target));
      }
    }
    const groupHash = sha256(
      `ionify.chunk-link.v1\0${members.map((id) => `${id}\0${pre.get(id)}`).sort().join("\n")}\0${[...external].sort().join("\n")}`
    );
    for (const id of members) {
      const name = sha256(`ionify.chunk-name.v1\0${id}\0${groupHash}`).slice(0, chunkNameLength(id));
      urlOf.set(id, chunkUrl(id, name));
    }
    for (const id of members) {
      const input = inputById.get(id);
      const code = input.pre.replace(
        LOGICAL_TOKEN_RE,
        (token, target) => options.planIds.has(target) ? urlOf.get(target) : token
      );
      const url = urlOf.get(id);
      const name = url.slice(url.lastIndexOf("/") + 1, -".native.js".length);
      const linked = {
        id,
        name,
        url,
        rel: chunkRelPath(id, name),
        code,
        group,
        groupSize: members.length,
        selfLoop: (edges.get(id) ?? []).includes(id)
      };
      if (delinkChunkCode(code, new Map([...urlOf].map(([k, v]) => [k, v]))) !== input.pre) {
        throw new ChunkLinkError("IONIFY_CHUNK_LINK_NOT_REVERSIBLE", `chunk ${id} does not delink to its pre-link bytes`);
      }
      byId.set(id, linked);
      chunks.push(linked);
    }
  });
  for (const linked of chunks) {
    for (const match of linked.code.matchAll(LOGICAL_TOKEN_RE)) {
      if (options.planIds.has(match[1])) {
        throw new ChunkLinkError("IONIFY_CHUNK_LINK_UNLINKED_TOKEN", `chunk ${linked.id} still holds ${match[0]}`);
      }
    }
  }
  const paths = /* @__PURE__ */ new Set();
  for (const linked of chunks) {
    if (paths.has(linked.rel)) throw new ChunkLinkError("IONIFY_CHUNK_LINK_PATH_COLLISION", `two chunks map to ${linked.rel}`);
    paths.add(linked.rel);
  }
  return { chunks, byId, foreignTokens };
}
function delinkChunkCode(code, urls) {
  const known = new Set(urls.values());
  return code.replace(HASHED_URL_RE, (url, id) => known.has(url) ? `/chunks/${id}/${id}.native.js` : url);
}

// src/core/production-artifact-publishing.ts
import fs13 from "fs";
import path14 from "path";

// src/core/utils/declaration-file.ts
function isTypeDeclarationPath(filePath) {
  const normalized = filePath.replace(/\\/g, "/").toLowerCase().split("?")[0]?.split("#")[0] ?? "";
  return normalized.endsWith(".d.ts") || normalized.endsWith(".d.mts") || normalized.endsWith(".d.cts");
}

// src/core/utils/transform-source-semantics.ts
var TRANSFORM_SOURCE_TYPE_MARKER = "ts-source-type:runtime-v1";
function isOxcDeclarationMisread(filePath) {
  if (!filePath) return false;
  const clean = filePath.replace(/\\/g, "/").split("?")[0].split("#")[0];
  const base = clean.slice(clean.lastIndexOf("/") + 1);
  if (!base.endsWith(".ts") || base.length <= 3) return false;
  const lastTwo = base.slice(0, -3).split(".").reverse().slice(0, 2);
  return lastTwo.includes("d") && !isTypeDeclarationPath(clean);
}
function transformLocationSourceHash(sourceHash, fold) {
  return fold ? getCacheKey(`${sourceHash}|${TRANSFORM_SOURCE_TYPE_MARKER}`) : sourceHash;
}
function sourceTypeFoldedHashes(metas) {
  const out = /* @__PURE__ */ new Set();
  for (const meta of metas) {
    if (meta.kind === "js" && meta.hash && isOxcDeclarationMisread(meta.fsPath)) out.add(meta.hash);
  }
  return out;
}

// src/core/loaders/asset.ts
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
function assetAsModule(urlPath) {
  const safe = urlPath.replace(/"/g, "%22");
  return `export default "${safe}";`;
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
  ].includes(ext);
}
function contentTypeForAsset(ext) {
  switch (ext) {
    case ".png":
      return "image/png";
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".gif":
      return "image/gif";
    case ".svg":
      return "image/svg+xml";
    case ".ico":
      return "image/x-icon";
    case ".webp":
      return "image/webp";
    case ".avif":
      return "image/avif";
    case ".woff":
      return "font/woff";
    case ".woff2":
      return "font/woff2";
    case ".ttf":
      return "font/ttf";
    case ".otf":
      return "font/otf";
    case ".eot":
      return "application/vnd.ms-fontobject";
    default:
      return "application/octet-stream";
  }
}
function normalizeUrlFromFs(rootDir, fsPath) {
  return publicPathForFile(rootDir, fsPath);
}

// src/core/production-artifact-publishing.ts
function planJsonModule(plan) {
  for (const chunk of plan?.chunks ?? []) {
    for (const mod of chunk.modules ?? []) {
      if (mod.kind === "asset" && isJsonModulePath(mod.id || mod.fsPath)) return JSON_MODULE_MARKER;
    }
  }
  return null;
}
function planTransformSourceType(plan) {
  for (const chunk of plan?.chunks ?? []) {
    for (const mod of chunk.modules ?? []) {
      if (isOxcDeclarationMisread(mod.fsPath || mod.id)) return TRANSFORM_SOURCE_TYPE_MARKER;
    }
  }
  return null;
}
var PRODUCTION_PLAN_OUTPUT_VERSION = 12;
function resolveProductionPublicationDir(ionifyDir) {
  return path14.join(ionifyDir, "production-publication");
}
function resolveProductionPublicationStatePath(ionifyDir) {
  return path14.join(resolveProductionPublicationDir(ionifyDir), "state.v2.json");
}
function resolveProductionPublicationPlanPath(ionifyDir, planHash) {
  return path14.join(resolveProductionPublicationDir(ionifyDir), "plans", "v2", `${planHash}.json`);
}
function resolveProductionPublicationProgressPath(ionifyDir) {
  return path14.join(resolveProductionPublicationDir(ionifyDir), "transaction.v2.json");
}
function readProductionPublicationState(ionifyDir) {
  const statePath = resolveProductionPublicationStatePath(ionifyDir);
  try {
    const parsed = JSON.parse(fs13.readFileSync(statePath, "utf8"));
    if (parsed?.version !== 2 || parsed?.noDistWrites !== true) return null;
    return parsed;
  } catch {
    return null;
  }
}
function samePlannerChunkPolicy(a, b) {
  if (!a || !b) return false;
  return a.sharedMin === b.sharedMin && a.maxChunkSize === b.maxChunkSize && a.vendorMaxChunkBytes === b.vendorMaxChunkBytes;
}
function samePublicationIdentity(a, b) {
  return a.mode === b.mode && a.productionPlanOutputVersion === b.productionPlanOutputVersion && a.nodeEnv === b.nodeEnv && a.configHash === b.configHash && a.depsHash === b.depsHash && a.depsOptimizerOutputVersion === b.depsOptimizerOutputVersion && a.entrySource === b.entrySource && JSON.stringify(a.entries ?? []) === JSON.stringify(b.entries ?? []) && samePlannerChunkPolicy(a.plannerChunkPolicy, b.plannerChunkPolicy);
}
function publicationPlannedUnderDefine(state, defineHash) {
  return typeof state?.plannedDefineHash === "string" && state.plannedDefineHash === defineHash;
}
function readProductionPublicationPlan(ionifyDir, expectedIdentity, committedState) {
  const state = committedState === void 0 ? readProductionPublicationState(ionifyDir) : committedState;
  if (!state || state.state !== "published" || state.tiers.plan.state !== "published" || !samePublicationIdentity(state.identity, expectedIdentity)) {
    return null;
  }
  try {
    if (!state.planHash) return null;
    const planFile = fs13.readFileSync(
      resolveProductionPublicationPlanPath(ionifyDir, state.planHash)
    );
    if (typeof state.planFileHash === "string" && state.planFileHash.length > 0 && getCacheKey(planFile) !== state.planFileHash) {
      return null;
    }
    const parsed = JSON.parse(planFile.toString("utf8"));
    if (parsed?.version !== 2 || !parsed.identity || !parsed.plan || !parsed.planHash) return null;
    if (!samePublicationIdentity(parsed.identity, expectedIdentity)) return null;
    if (parsed.planHash !== state.planHash) return null;
    if ((!state.planFileHash || state.planFileHash.length === 0) && parsed.planHash !== getCacheKey(JSON.stringify(parsed.plan))) {
      return null;
    }
    if (!Array.isArray(parsed.plan.entries) || !Array.isArray(parsed.plan.chunks)) return null;
    const requiredSourceType = planTransformSourceType(parsed.plan);
    if (requiredSourceType && parsed.transformSourceType !== requiredSourceType) {
      return null;
    }
    const requiredJsonModule = planJsonModule(parsed.plan);
    if (requiredJsonModule && parsed.jsonModule !== requiredJsonModule) {
      return null;
    }
    return parsed.plan;
  } catch {
    return null;
  }
}
function writeProductionPublicationPlanEnvelope(planPath, identity, planHash, plan) {
  const tmp = path14.join(path14.dirname(planPath), `.${planHash}.${process.pid}.${Date.now()}.tmp`);
  fs13.writeFileSync(
    tmp,
    `${JSON.stringify({
      version: 2,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      identity,
      planHash,
      plan,
      ...planTransformSourceType(plan) ? { transformSourceType: planTransformSourceType(plan) } : {},
      ...planJsonModule(plan) ? { jsonModule: planJsonModule(plan) } : {}
    })}
`,
    "utf8"
  );
  fs13.renameSync(tmp, planPath);
}
function writeProductionPublicationPlan(ionifyDir, identity, plan) {
  const planBytes = JSON.stringify(plan);
  const planHash = getCacheKey(planBytes);
  const planPath = resolveProductionPublicationPlanPath(ionifyDir, planHash);
  fs13.mkdirSync(path14.dirname(planPath), { recursive: true });
  if (fs13.existsSync(planPath)) return planHash;
  writeProductionPublicationPlanEnvelope(planPath, identity, planHash, plan);
  return planHash;
}
function productionPublicationPlanEnvelopeServes(planPath, planHash, planBytes, identity) {
  let raw;
  try {
    raw = fs13.readFileSync(planPath, "utf8");
  } catch (error) {
    if (error?.code === "ENOENT") return false;
    throw error;
  }
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return false;
  }
  return parsed?.version === 2 && parsed.planHash === planHash && !!parsed.identity && !!parsed.plan && Array.isArray(parsed.plan.entries) && Array.isArray(parsed.plan.chunks) && samePublicationIdentity(parsed.identity, identity) && JSON.stringify(parsed.plan) === planBytes && parsed.transformSourceType === (planTransformSourceType(parsed.plan) ?? void 0) && parsed.jsonModule === (planJsonModule(parsed.plan) ?? void 0);
}
function writeProductionBuildPublicationPlan(ionifyDir, identity, plan) {
  const planBytes = JSON.stringify(plan);
  const planHash = getCacheKey(planBytes);
  const planPath = resolveProductionPublicationPlanPath(ionifyDir, planHash);
  fs13.mkdirSync(path14.dirname(planPath), { recursive: true });
  if (productionPublicationPlanEnvelopeServes(planPath, planHash, planBytes, identity)) return planHash;
  writeProductionPublicationPlanEnvelope(planPath, identity, planHash, plan);
  return planHash;
}
function writeProductionBuildPlanProof(ionifyDir, identity, plan, plannedDefineHash, timingsMs = {}) {
  const planHash = writeProductionBuildPublicationPlan(ionifyDir, identity, plan);
  const state = createProductionPublicationState(identity, "A", "published");
  state.planHash = planHash;
  state.plannedDefineHash = plannedDefineHash;
  const summary = summarizePlanForPublication(plan);
  const planMs = timingsMs.plan ?? timingsMs.graph ?? 0;
  state.tiers.deps = {
    state: "published",
    reason: "Validated by direct production build before deploy-ready output was emitted"
  };
  state.tiers.graph = {
    state: "published",
    artifactCount: summary.modules,
    ms: planMs,
    reason: "Planner proof emitted by successful direct production build"
  };
  state.tiers.plan = {
    state: "published",
    artifactCount: summary.chunks,
    ms: planMs,
    reason: "Planner proof emitted by successful direct production build"
  };
  state.tiers.transforms = {
    state: "skipped",
    reason: "Direct build emitted deploy-ready output; this record carries planner proof only"
  };
  state.tiers.chunks = {
    state: "skipped",
    reason: "Direct build emitted deploy-ready output; this record carries planner proof only"
  };
  state.tiers.compression = {
    state: "skipped",
    reason: "Direct build emitted deploy-ready output; this record carries planner proof only"
  };
  state.timingsMs = { ...timingsMs, plan: planMs };
  writeProductionPublicationState(ionifyDir, state);
}
function writeProductionPublicationState(ionifyDir, state) {
  const statePath = resolveProductionPublicationStatePath(ionifyDir);
  const dir = path14.dirname(statePath);
  fs13.mkdirSync(dir, { recursive: true });
  const tmp = path14.join(dir, `.state.v2.${process.pid}.${Date.now()}.tmp`);
  const committedState = { ...state };
  if (committedState.planHash) {
    try {
      committedState.planFileHash = getCacheKey(
        fs13.readFileSync(resolveProductionPublicationPlanPath(ionifyDir, committedState.planHash))
      );
    } catch {
      committedState.planFileHash = null;
    }
  } else {
    committedState.planFileHash = null;
  }
  fs13.writeFileSync(tmp, `${JSON.stringify(committedState, null, 2)}
`, "utf8");
  fs13.renameSync(tmp, statePath);
}
function writeProductionPublicationProgress(ionifyDir, state) {
  const progressPath = resolveProductionPublicationProgressPath(ionifyDir);
  const dir = path14.dirname(progressPath);
  fs13.mkdirSync(dir, { recursive: true });
  const tmp = path14.join(dir, `.transaction.v2.${process.pid}.${Date.now()}.tmp`);
  fs13.writeFileSync(tmp, `${JSON.stringify(state, null, 2)}
`, "utf8");
  fs13.renameSync(tmp, progressPath);
}
function clearProductionPublicationProgress(ionifyDir) {
  try {
    fs13.unlinkSync(resolveProductionPublicationProgressPath(ionifyDir));
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }
}
function createProductionPublicationState(identity, phase, state) {
  return {
    version: 2,
    updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    state,
    phase,
    noDistWrites: true,
    planHash: null,
    planFileHash: null,
    identity,
    tiers: {
      deps: { state: "pending" },
      graph: { state: "pending" },
      plan: { state: "pending" },
      transforms: { state: "pending" },
      chunks: { state: phase === "B" ? "pending" : "skipped", reason: "Production Artifacts publishes chunk artifacts" },
      compression: { state: phase === "B" ? "pending" : "skipped", reason: "Production Artifacts publishes compression sidecars" }
    },
    timingsMs: {}
  };
}
function summarizePlanForPublication(plan) {
  return {
    chunks: plan.chunks.length,
    modules: plan.chunks.reduce((sum, chunk) => sum + chunk.modules.length, 0),
    entries: plan.entries.length
  };
}

// src/core/loaders/css.ts
import fs14 from "fs";
import path15 from "path";
import crypto3 from "crypto";
import { performance as performance2 } from "perf_hooks";
import { createRequire as createRequire2 } from "module";
import { pathToFileURL as pathToFileURL3, fileURLToPath as fileURLToPath2 } from "url";
function detectPreprocessorLang(filePath) {
  const ext = path15.extname(filePath.split("?")[0].split("#")[0]).toLowerCase();
  if (ext === ".scss") return "scss";
  if (ext === ".sass") return "sass";
  if (ext === ".less") return "less";
  if (ext === ".styl" || ext === ".stylus") return "styl";
  return null;
}
function loadProjectPreprocessor(name, rootDir, fromFile) {
  for (const base of [fromFile, path15.join(rootDir, "package.json")]) {
    try {
      const req = createRequire2(base);
      req.resolve(name);
      return req(name);
    } catch {
    }
  }
  try {
    return createRequire2(__filename ?? fromFile)(name);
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
        `[ionify:css] "${path15.basename(filePath)}" requires the "sass" package \u2014 install it in your project: pnpm add -D sass`
      );
    }
    const langOpts = options?.[lang] ?? options?.scss ?? {};
    const result = sass.compileString(code, {
      syntax: lang === "sass" ? "indented" : "scss",
      url: pathToFileURL3(filePath),
      loadPaths: [path15.dirname(filePath), rootDir, path15.join(rootDir, "node_modules")],
      ...langOpts
    });
    for (const u of result.loadedUrls ?? []) {
      try {
        const p = fileURLToPath2(u);
        if (p && p !== filePath) deps.push(p);
      } catch {
      }
    }
    return { css: result.css, deps, version: `sass:${String(sass.info ?? "").split("	")[1] ?? ""}` };
  }
  if (lang === "less") {
    const less = loadProjectPreprocessor("less", rootDir, filePath);
    if (!less) {
      throw new Error(
        `[ionify:css] "${path15.basename(filePath)}" requires the "less" package \u2014 install it in your project: pnpm add -D less`
      );
    }
    const langOpts = options?.less ?? {};
    const result = await less.render(code, {
      filename: filePath,
      paths: [path15.dirname(filePath), rootDir],
      ...langOpts
    });
    for (const p of result.imports ?? []) {
      if (p && p !== filePath) deps.push(p);
    }
    return { css: result.css, deps, version: `less:${String((less.version ?? []).join?.(".") ?? less.version ?? "")}` };
  }
  throw new Error(
    `[ionify:css] Stylus (.styl) is not yet wired into Ionify's preprocessor pre-pass \u2014 Sass/SCSS and Less are supported. (Native-Rust + Stylus are future-planned: css-pipeline-contract \xA78.)`
  );
}
var cachedPostcssConfigByRoot = /* @__PURE__ */ new Map();
var pendingPostcssConfigByRoot = /* @__PURE__ */ new Map();
var postcssConfigFailedRoots = /* @__PURE__ */ new Set();
async function getPostcssConfigProfiled(rootDir) {
  const key = `${path15.resolve(rootDir)}\0${postcssConfigDiscovery(rootDir).selected ?? ""}`;
  const cached = cachedPostcssConfigByRoot.get(key);
  if (cached) return { config: cached, loadMs: 0, waitMs: 0, cacheHit: true };
  const pending = pendingPostcssConfigByRoot.get(key);
  if (pending) {
    const started2 = cssProfileNow();
    return { config: await pending, loadMs: 0, waitMs: cssProfileNow() - started2, cacheHit: false };
  }
  if (postcssConfigFailedRoots.has(key)) {
    const empty = { plugins: [], options: {}, configFile: null };
    cachedPostcssConfigByRoot.set(key, empty);
    return { config: empty, loadMs: 0, waitMs: 0, cacheHit: true };
  }
  const started = cssProfileNow();
  const postcssLoadConfig = loadPostcssLoadConfig();
  const load = (async () => {
    try {
      const result = await postcssLoadConfig({}, rootDir);
      const configFile = typeof result?.file === "string" ? result.file : null;
      const loaded = {
        plugins: Array.isArray(result.plugins) ? result.plugins : [],
        options: result.options ?? {},
        configFile
      };
      cachedPostcssConfigByRoot.set(key, loaded);
      return loaded;
    } catch {
      postcssConfigFailedRoots.add(key);
      const empty = { plugins: [], options: {}, configFile: null };
      cachedPostcssConfigByRoot.set(key, empty);
      return empty;
    } finally {
      pendingPostcssConfigByRoot.delete(key);
    }
  })();
  pendingPostcssConfigByRoot.set(key, load);
  return { config: await load, loadMs: cssProfileNow() - started, waitMs: 0, cacheHit: false };
}
async function getPostcssConfig(rootDir) {
  return (await getPostcssConfigProfiled(rootDir)).config;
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
  return performance2.now();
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
function timeMaybePromise(timings, label, started, value) {
  if (value && typeof value.then === "function") {
    return value.finally(() => addCssTiming(timings, label, cssProfileNow() - started));
  }
  addCssTiming(timings, label, cssProfileNow() - started);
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
        const started = cssProfileNow();
        const result = value.apply(this, args);
        if (key === "prepare" && result && typeof result === "object" && typeof result.then !== "function") {
          addCssTiming(timings, label, cssProfileNow() - started);
          return wrapPostcssVisitorObject(result, label, timings);
        }
        if (key === "prepare" && result && typeof result.then === "function") {
          return result.then((prepared) => {
            addCssTiming(timings, label, cssProfileNow() - started);
            return wrapPostcssVisitorObject(prepared, label, timings);
          });
        }
        return timeMaybePromise(timings, label, started, result);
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
        const started = cssProfileNow();
        const result = original.apply(this, args);
        if (result && typeof result === "object" && typeof result.then !== "function") {
          addCssTiming(timings, label, cssProfileNow() - started);
          return wrapPostcssVisitorObject(result, label, timings);
        }
        if (result && typeof result.then === "function") {
          return result.then((prepared) => {
            addCssTiming(timings, label, cssProfileNow() - started);
            return wrapPostcssVisitorObject(prepared, label, timings);
          });
        }
        return timeMaybePromise(timings, label, started, result);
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
function findTailwindConfigPath(rootDir) {
  const candidates = [
    "tailwind.config.js",
    "tailwind.config.cjs",
    "tailwind.config.mjs",
    "tailwind.config.ts",
    "tailwind.config.cts",
    "tailwind.config.mts"
  ];
  for (const candidate of candidates) {
    const abs = path15.join(rootDir, candidate);
    if (fs14.existsSync(abs)) return abs;
  }
  return null;
}
function classifyTailwindPipeline(rootDir, plugins, configFile) {
  const raw = readRawPostcssPlugins(configFile);
  const classified = classifyTailwindPostcssPlugins(plugins, raw, tailwindConfigDeclaration(rootDir, raw));
  if (classified.reason !== null || classified.indexes.length === 0) return classified;
  const unadmitted = tailwind3PipelineAdmissionReason(rootDir);
  return unadmitted === null ? classified : { indexes: [], configPath: null, reason: unadmitted };
}
function cssMayUseTailwindSyntax(css) {
  return /@(?:tailwind|apply|config|import|layer|screen|variants|responsive|theme|utility|variant|custom-variant)\b|\b(?:theme|screen)\s*\(/.test(css);
}
function cssNeedsTailwindContentScan(css) {
  return /@tailwind\s+utilities\b|@(?:source|plugin)\b/.test(css);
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
function createTailwindGraphContentPipeline(rootDir, css, plugins, contentAuthority, configFile) {
  const tailwind = classifyTailwindPipeline(rootDir, plugins, configFile);
  const built = createTailwindGraphContentPipelineUnflagged(rootDir, css, plugins, contentAuthority, tailwind);
  built.profile.tailwindCompiled = tailwind.reason === null && cssMayUseTailwindSyntax(css);
  return built;
}
function createTailwindGraphContentPipelineUnflagged(rootDir, css, plugins, contentAuthority, tailwind) {
  const started = Date.now();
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
        ms: Date.now() - started,
        plugins: tailwindIndexes.length
      }
    };
  }
  if (contentAuthority.mode === "config-globs") {
    return { plugins, profile: emptyTailwindGraphContentProfile("content-authority-config-globs") };
  }
  const graphFiles = contentAuthority.files;
  if (graphFiles.length === 0) return { plugins, profile: emptyTailwindGraphContentProfile("no-graph-source-files") };
  const configPath = tailwind.configPath ?? findTailwindConfigPath(rootDir);
  if (!configPath) return { plugins, profile: emptyTailwindGraphContentProfile("no-tailwind-config") };
  try {
    const req = createRequire2(path15.join(rootDir, "package.json"));
    const tailwindFactory = req("tailwindcss");
    const tailwindEntry = req.resolve("tailwindcss");
    const loadConfigPath = [
      path15.join(path15.dirname(tailwindEntry), "lib", "load-config.js"),
      path15.join(path15.dirname(tailwindEntry), "lib", "lib", "load-config.js")
    ].find((candidate) => fs14.existsSync(candidate)) ?? path15.join(path15.dirname(tailwindEntry), "lib", "load-config.js");
    const loadConfigModule = req(loadConfigPath);
    if (typeof tailwindFactory !== "function" || typeof loadConfigModule.loadConfig !== "function") {
      return {
        plugins,
        profile: {
          ...emptyTailwindGraphContentProfile("tailwind-loader-unavailable"),
          attempted: true,
          ms: Date.now() - started,
          files: graphFiles.length,
          configPath
        }
      };
    }
    const userConfig = loadConfigModule.loadConfig(configPath);
    const narrowing = cssNeedsTailwindContentScan(css) ? cssDemandBearingFiles(rootDir, graphFiles) : null;
    const contentFiles = narrowing ? narrowing.files : [];
    const outside = narrowing ? tailwindContentOutsideGraph(rootDir, userConfig, configPath) : { files: [], raw: [] };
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
        ms: Date.now() - started,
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
        ms: Date.now() - started,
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
function resolveCssSpecifier(spec, filePath, rootDir) {
  const trimmed = spec.trim();
  if (!trimmed) return null;
  if (/^(data:|https?:|\/\/)/i.test(trimmed)) return null;
  if (trimmed.startsWith("/")) return path15.resolve(rootDir, "." + trimmed);
  if (trimmed.startsWith("@/")) return path15.resolve(rootDir, "src", trimmed.slice(2));
  if (trimmed.startsWith(".") || trimmed.startsWith("..")) return path15.resolve(path15.dirname(filePath), trimmed);
  const specifier = trimmed.startsWith("~") ? trimmed.slice(1) : trimmed;
  try {
    return createRequire2(filePath).resolve(specifier);
  } catch {
    return path15.resolve(path15.dirname(filePath), trimmed);
  }
}
function discoverUrlDeps(css, filePath, rootDir) {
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
    add(resolveCssSpecifier(spec, filePath, rootDir));
  }
  return deps;
}
function normalizeDependencyPath(depPath, rootDir, fromFile) {
  const value = String(depPath || "").trim();
  if (!value) return null;
  if (/^(?:data:|https?:|\/\/)/i.test(value)) return null;
  return path15.isAbsolute(value) ? path15.resolve(value) : path15.resolve(path15.dirname(fromFile) || rootDir, value);
}
function expandDirectoryDependency(dir, glob) {
  return walkCssDirDependency(dir, glob).files;
}
function collectPostcssMessageDeps(messages, rootDir, filePath, tailwindGraphFiles = null, dirDeps = null) {
  const deps = [];
  const seen = /* @__PURE__ */ new Set();
  const stateDirs = unrecordedStateDirs(messages, rootDir);
  const inEngineState = (target) => stateDirs.some((dir) => pathAtOrInside(path15.resolve(target), dir));
  const add = (depPath, plugin) => {
    if (!depPath) return;
    const normalized = path15.resolve(depPath).replace(/\\+/g, "/");
    if (inEngineState(normalized)) return;
    if (plugin === "tailwindcss" && tailwindGraphFiles?.has(normalized)) return;
    if (seen.has(normalized)) return;
    seen.add(normalized);
    deps.push(depPath);
  };
  for (const message of messages) {
    const msg = message;
    if (!msg || typeof msg !== "object") continue;
    if ((msg.type === "dependency" || msg.type === "build-dependency" || msg.type === "missing-dependency") && typeof msg.file === "string") {
      add(normalizeDependencyPath(msg.file, rootDir, filePath), msg.plugin);
      continue;
    }
    if (msg.type === "dir-dependency" && typeof msg.dir === "string") {
      const baseDir = normalizeDependencyPath(msg.dir, rootDir, filePath);
      if (!baseDir || inEngineState(baseDir)) continue;
      dirDeps?.push({ dir: baseDir, glob: typeof msg.glob === "string" ? msg.glob : null });
      for (const dep of expandDirectoryDependency(baseDir, typeof msg.glob === "string" ? msg.glob : null)) {
        add(dep, msg.plugin);
      }
      continue;
    }
    if (msg.type === "context-dependency") {
      const raw = typeof msg.dir === "string" ? msg.dir : typeof msg.file === "string" ? msg.file : null;
      const dep = raw ? normalizeDependencyPath(raw, rootDir, filePath) : null;
      if (!dep || inEngineState(dep)) continue;
      if (fs14.existsSync(dep) && fs14.statSync(dep).isDirectory()) {
        dirDeps?.push({ dir: dep, glob: typeof msg.glob === "string" ? msg.glob : null });
        for (const child of expandDirectoryDependency(dep, typeof msg.glob === "string" ? msg.glob : null)) {
          add(child, msg.plugin);
        }
      } else {
        add(dep, msg.plugin);
      }
    }
  }
  return deps;
}
function rewriteCssUrls(css, fromFsPath, rootDir, mapTarget) {
  const urlRe = /url\(\s*(?:'([^']*)'|"([^"]*)"|([^'")\s]+))\s*\)/gi;
  return css.replace(urlRe, (full, sQuote, dQuote, bare) => {
    const spec = (sQuote ?? dQuote ?? bare ?? "").trim();
    if (!spec) return full;
    if (/^(?:data:|https?:|\/\/|#|\/)/i.test(spec)) return full;
    const abs = resolveCssSpecifier(spec, fromFsPath, rootDir);
    if (!abs) return full;
    const replacement = mapTarget(abs, spec);
    if (!replacement || replacement === spec) return full;
    const quote = sQuote != null ? "'" : '"';
    return `url(${quote}${replacement}${quote})`;
  });
}
async function computePipelineHash(rootDir, modules, modulesOptions, preprocessor) {
  const { plugins, options, configFile } = await getPostcssConfig(rootDir);
  const pluginNames = plugins.map(stablePluginName).filter(Boolean).sort();
  let configFileHash = null;
  let configFileId = null;
  if (configFile && fs14.existsSync(configFile)) {
    try {
      const raw = fs14.readFileSync(configFile);
      configFileHash = getCacheKey(raw);
      const abs = path15.resolve(configFile);
      const rel = path15.relative(rootDir, abs).replace(/\\+/g, "/");
      configFileId = rel && !rel.startsWith("../") ? rel : path15.basename(abs);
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
  rootDir,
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
      const baseName = path15.basename(filename || filePath).replace(/\.[^.]+$/, "");
      const rel = path15.relative(rootDir, filename || filePath).replace(/\\+/g, "/");
      const hashHex = crypto3.createHash("sha256").update(`${rel}:${name}`).digest("hex");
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
    const relative = path15.relative(rootDir, filename || filePath).replace(/\\+/g, "/");
    const seed = crypto3.createHash("sha1").update(relative).digest("hex").slice(0, 6);
    return `${name}___${seed}`;
  };
}
var pendingDeferredCssDemand = /* @__PURE__ */ new Map();
var deferredCssDemandScheduled = false;
var deferredCssDemandBusy = null;
var DEFERRED_CSS_DEMAND_SLICE = 32;
var DEFERRED_CSS_DEMAND_BUSY_RETRY_MS = 50;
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
      warmCssDemandSourceFacts(job.options.rootDir, slice);
    } else {
      pendingDeferredCssDemand.delete(key);
      buildCssDemandAnalysis(job.options);
    }
  } catch {
    pendingDeferredCssDemand.delete(key);
  }
  scheduleNextDeferredCssDemandStep(false);
}
async function compileCss({
  code,
  filePath,
  rootDir,
  modules = false,
  modulesOptions,
  preprocessorOptions,
  // R1: fail closed. Absent authority = completeness unproven → config globs.
  tailwindContentAuthority = { mode: "config-globs" },
  cssDemandPass = "inline"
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
  if (preprocessorLang) {
    const started = cssProfileNow();
    const pre = await runPreprocessor(code, filePath, rootDir, preprocessorLang, preprocessorOptions);
    preprocessorMs += cssProfileNow() - started;
    sourceCss = pre.css;
    preprocessorDeps.push(...pre.deps);
    preprocessorIdentity = { lang: preprocessorLang, version: pre.version, options: preprocessorOptions };
  }
  const configProfile = await getPostcssConfigProfiled(rootDir);
  const { plugins, options, configFile } = configProfile.config;
  postcssConfigLoadMs += configProfile.loadMs;
  postcssConfigWaitMs += configProfile.waitMs;
  postcssConfigCacheHit = configProfile.cacheHit;
  const tailwindStart = cssProfileNow();
  const tailwindGraphContent = createTailwindGraphContentPipeline(
    rootDir,
    sourceCss,
    plugins,
    tailwindContentAuthority,
    configFile
  );
  tailwindGraphContentMs += cssProfileNow() - tailwindStart;
  const pipeline = [...tailwindGraphContent.plugins];
  applyTailwind4SourcePolicy(pipeline, rootDir);
  let tokens;
  const composedDependencies = /* @__PURE__ */ new Set();
  if (modules) {
    const scopedName = createScopedNameGenerator({ rootDir, filePath, modulesOptions });
    const CssModuleFileLoader = loadPostcssModulesFileLoader();
    pipeline.push(
      loadPostcssModules()({
        Loader: class extends CssModuleFileLoader {
          get finalSource() {
            for (const file of Object.keys(this.sources)) composedDependencies.add(file);
            return super.finalSource;
          }
        },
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
  const result = await runner.process(sourceCss, {
    ...options,
    from: filePath,
    map: false
  });
  postcssProcessMs += cssProfileNow() - processStart;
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
  const tailwindGraphFiles = tailwindGraphContent.profile.enabled && tailwindContentAuthority.mode === "graph" ? new Set(tailwindContentAuthority.files.map((item) => path15.resolve(item).replace(/\\+/g, "/"))) : null;
  const dirDeps = [];
  for (const dep of collectPostcssMessageDeps(result.messages || [], rootDir, filePath, tailwindGraphFiles, dirDeps)) {
    addDep(dep);
  }
  dependencyCollectionMs += cssProfileNow() - depStart;
  const importStart = cssProfileNow();
  const importRe = /@import\s+(?:url\(\s*)?(?:'([^']+)'|"([^"]+)"|([^'"\s)]+))\s*\)?[^;]*;/gi;
  let match;
  while (match = importRe.exec(sourceCss)) {
    const spec = (match[1] || match[2] || match[3] || "").trim();
    if (!spec) continue;
    const resolved = resolveCssSpecifier(spec, filePath, rootDir);
    if (resolved) addDep(resolved);
  }
  importDependencyDiscoveryMs += cssProfileNow() - importStart;
  const urlStart = cssProfileNow();
  for (const dep of discoverUrlDeps(result.css, filePath, rootDir)) {
    addUrlDep(dep);
  }
  urlDependencyDiscoveryMs += cssProfileNow() - urlStart;
  const pipelineHashStart = cssProfileNow();
  const pipelineHash = await computePipelineHash(rootDir, modules, modulesOptions, preprocessorIdentity);
  pipelineHashMs += cssProfileNow() - pipelineHashStart;
  const depsForDemand = Array.from(/* @__PURE__ */ new Set([...deps.map((dep) => dep.filePath), ...urlDeps.map((dep) => dep.filePath)]));
  const demandStart = cssProfileNow();
  const demandOptions = {
    rootDir,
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
  tailwindGraphContent.profile.stamp = tailwindGraphContent.profile.enabled && tailwindGraphContent.profile.files > 0 ? computeCssDemandGraphContentStamp(rootDir)?.stamp ?? null : null;
  const compiled = {
    css: result.css,
    tokens,
    deps,
    urlDeps,
    pipelineHash,
    cssDemand,
    tailwindGraphContent: tailwindGraphContent.profile,
    dirDeps,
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
${inject ? `let style = document.querySelector(\`style[data-ionify-id="\${styleId}"]\`);
if (!style) {
  style = document.createElement("style");
  style.setAttribute("data-ionify-id", styleId);
  document.head.appendChild(style);
}
style.textContent = cssText;` : ""}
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

// src/core/external-policy.ts
import path16 from "path";
function isRemoteUrlSpecifier(specifier) {
  return specifier.startsWith("http://") || specifier.startsWith("https://");
}
function matchesExternalSpecifier(specifier, externalSpecifiers) {
  for (const external of externalSpecifiers) {
    if (typeof external !== "string") continue;
    const trimmed = external.trim();
    if (!trimmed) continue;
    if (specifier === trimmed) return true;
    if (trimmed.endsWith("/")) {
      if (specifier.startsWith(trimmed)) return true;
      continue;
    }
    if (specifier.startsWith(`${trimmed}/`)) return true;
  }
  return false;
}
function normalizeConfiguredExternalSpecifiers(raw) {
  if (typeof raw === "string") return normalizeConfiguredExternalSpecifiers([raw]);
  if (!Array.isArray(raw)) return [];
  return Array.from(
    new Set(
      raw.filter((value) => typeof value === "string").map((value) => value.trim()).filter((value) => value.length > 0)
    )
  );
}
function collectFederationRemoteExternalSpecifiers(config) {
  const remotes = config?.federation?.remotes;
  if (!remotes || typeof remotes !== "object") return [];
  const externalSpecifiers = [];
  for (const [remoteName, remoteConfig] of Object.entries(remotes)) {
    const normalizedName = typeof remoteName === "string" ? remoteName.trim() : "";
    if (!normalizedName) continue;
    externalSpecifiers.push(normalizedName);
    if (remoteConfig && typeof remoteConfig === "object" && !Array.isArray(remoteConfig)) {
      externalSpecifiers.push(
        ...normalizeConfiguredExternalSpecifiers(remoteConfig.external)
      );
    }
  }
  return normalizeConfiguredExternalSpecifiers(externalSpecifiers);
}
function collectConfiguredExternalSpecifiers(config) {
  return normalizeConfiguredExternalSpecifiers([
    ...normalizeConfiguredExternalSpecifiers(config?.build?.external),
    ...collectFederationRemoteExternalSpecifiers(config)
  ]);
}
function isExternalGraphLeafId(id, externalSpecifiers = []) {
  return isRemoteUrlSpecifier(id) || matchesExternalSpecifier(id, externalSpecifiers);
}
function isGenericExternalSpecifier(id) {
  if (typeof id !== "string" || id.length === 0) return false;
  if (id.startsWith("ws://")) return false;
  if (path16.isAbsolute(id)) return false;
  if (id.startsWith("./") || id.startsWith("../") || id === "." || id === "..") {
    return false;
  }
  if (id.startsWith("/")) return false;
  return true;
}
function isPersistableExternalGraphLeafId(id) {
  return isRemoteUrlSpecifier(id) || isGenericExternalSpecifier(id);
}
function classifyImportSpecifiersForGraph(specs, importerAbs, externalSpecifiers) {
  const localDeps = /* @__PURE__ */ new Set();
  const externalDeps = /* @__PURE__ */ new Set();
  for (const rawSpec of specs) {
    if (typeof rawSpec !== "string") continue;
    const spec = rawSpec.trim();
    if (!spec) continue;
    if (isExternalGraphLeafId(spec, externalSpecifiers)) {
      externalDeps.add(spec);
      continue;
    }
    const resolved = resolveImport(spec, importerAbs);
    if (!resolved) continue;
    if (isExternalGraphLeafId(resolved, externalSpecifiers)) {
      externalDeps.add(resolved);
      continue;
    }
    localDeps.add(resolved);
  }
  return {
    localDeps: Array.from(localDeps),
    externalDeps: Array.from(externalDeps)
  };
}

// src/core/bundler.ts
function resolveIonifyDir() {
  const fromEnv = process.env.IONIFY_STATE_DIR;
  if (fromEnv && path17.isAbsolute(fromEnv)) return fromEnv;
  const projectRoot = process.env.IONIFY_PROJECT_ROOT;
  if (projectRoot && path17.isAbsolute(projectRoot)) return path17.join(projectRoot, ".ionify");
  return path17.join(process.cwd(), ".ionify");
}
var PLAN_CACHE_ENVELOPE_VERSION = 4;
function resolvePlanCacheInputIdentity(plannerDepsHash, entryIds) {
  if (!plannerDepsHash) return { identity: null, reason: "no-deps-generation" };
  const depsRootEnv = process.env.IONIFY_DEPS_ROOT?.trim();
  if (!depsRootEnv) return { identity: null, reason: "no-deps-root" };
  if (path17.resolve(depsRootEnv) !== path17.resolve(resolveIonifyDir(), "deps", plannerDepsHash)) {
    return { identity: null, reason: "deps-root-not-generation" };
  }
  if (entryIds.length === 0) return { identity: null, reason: "inferred-entries" };
  return {
    identity: {
      depsHash: plannerDepsHash,
      productionPlanOutputVersion: PRODUCTION_PLAN_OUTPUT_VERSION,
      entries: Array.from(new Set(entryIds)).sort(),
      chunkPolicy: {
        sharedMin: process.env.IONIFY_SHARED_MIN ?? null,
        maxChunkSize: process.env.IONIFY_MAX_CHUNK_SIZE ?? null,
        vendorMaxChunkBytes: process.env.IONIFY_VENDOR_MAX_CHUNK_BYTES ?? null
      }
    }
  };
}
function canonicalIdentityString(value) {
  return JSON.stringify(value, (_key, val) => {
    if (!val || typeof val !== "object" || Array.isArray(val)) return val;
    const out = {};
    for (const key of Object.keys(val).sort()) out[key] = val[key];
    return out;
  });
}
var JS_EXTENSIONS = /* @__PURE__ */ new Set([".js", ".mjs", ".cjs", ".ts", ".tsx", ".jsx"]);
var CSS_EXTENSIONS = new Set(CSS_LIKE_EXTENSIONS);
function classifyModuleKind(id) {
  const raw = stripModuleQuery(id.startsWith(WS_MODULE_PREFIX) ? id.slice(WS_MODULE_PREFIX.length) : id);
  const ext = path17.posix.extname(raw.replace(/\\/g, "/")).toLowerCase();
  if (CSS_EXTENSIONS.has(ext)) return "css";
  if (JS_EXTENSIONS.has(ext)) return "js";
  return "asset";
}
var isNonEmptyString = (value) => typeof value === "string" && value.length > 0;
var toPosix = (p) => p.split(path17.sep).join("/");
var isBundleProfileEnabled = () => process.env.IONIFY_BUNDLE_PROFILE === "1" || process.env.IONIFY_BUNDLE_PROFILE === "true";
var nsToMs = (value) => Number(value) / 1e6;
var profileLog = (message) => {
  if (isBundleProfileEnabled()) logInfo(`[BuildProfile] ${message}`);
};
async function writeTextFileIfChanged(filePath, contents) {
  const nextBytes = Buffer.byteLength(contents, "utf8");
  try {
    const stat = await fs15.promises.stat(filePath);
    if (stat.isFile() && stat.size === nextBytes) {
      const existing = await fs15.promises.readFile(filePath, "utf8");
      if (existing === contents) return false;
    }
  } catch (err) {
    if (err?.code !== "ENOENT") throw err;
  }
  await fs15.promises.mkdir(path17.dirname(filePath), { recursive: true });
  for (const sidecar of [`${filePath}.br`, `${filePath}.gz`]) {
    await fs15.promises.rm(sidecar, { force: true });
  }
  const tmp = path17.join(path17.dirname(filePath), `.${path17.basename(filePath)}.${process.pid}.${Date.now()}.ionify-tmp`);
  await fs15.promises.writeFile(tmp, contents, "utf8");
  await fs15.promises.rename(tmp, filePath);
  return true;
}
async function replaceOutputAtomically(filePath, contents) {
  await fs15.promises.mkdir(path17.dirname(filePath), { recursive: true });
  await fs15.promises.rm(`${filePath}.br`, { force: true });
  await fs15.promises.rm(`${filePath}.gz`, { force: true });
  const tmp = path17.join(path17.dirname(filePath), `.${path17.basename(filePath)}.${process.pid}.${Date.now()}.ionify-tmp`);
  try {
    await fs15.promises.writeFile(tmp, contents);
    await fs15.promises.rename(tmp, filePath);
  } catch (err) {
    await fs15.promises.rm(tmp, { force: true }).catch(() => {
    });
    throw err;
  }
}
function replaceOutputAtomicallySync(filePath, contents) {
  fs15.mkdirSync(path17.dirname(filePath), { recursive: true });
  fs15.rmSync(`${filePath}.br`, { force: true });
  fs15.rmSync(`${filePath}.gz`, { force: true });
  const tmp = path17.join(path17.dirname(filePath), `.${path17.basename(filePath)}.${process.pid}.${Date.now()}.ionify-tmp`);
  try {
    fs15.writeFileSync(tmp, contents);
    fs15.renameSync(tmp, filePath);
  } catch (err) {
    try {
      fs15.rmSync(tmp, { force: true });
    } catch {
    }
    throw err;
  }
}
async function writeBufferFileIfChanged(filePath, contents) {
  try {
    const stat = await fs15.promises.stat(filePath);
    if (stat.isFile() && stat.size === contents.length) {
      const existing = await fs15.promises.readFile(filePath);
      if (Buffer.compare(existing, contents) === 0) return false;
    }
  } catch (err) {
    if (err?.code !== "ENOENT") throw err;
  }
  await replaceOutputAtomically(filePath, contents);
  return true;
}
function loadPreviousOutputStats(outputDir) {
  const statsPath = path17.join(outputDir, "build.stats.json");
  try {
    const statsFile = fs15.statSync(statsPath);
    if (!statsFile.isFile()) return null;
    const raw = fs15.readFileSync(statsPath, "utf8");
    const parsed = JSON.parse(raw);
    const files = /* @__PURE__ */ new Map();
    for (const [rel, entry] of Object.entries(parsed)) {
      if (entry && typeof entry === "object" && typeof entry.bytes === "number" && Number.isFinite(entry.bytes) && typeof entry.hash === "string" && entry.hash.length > 0) {
        files.set(rel, { bytes: entry.bytes, hash: entry.hash });
      }
    }
    return { statsMtimeMs: statsFile.mtimeMs, files };
  } catch {
    return null;
  }
}
async function writeTextFileIfStatsMatch(outputDir, previousStats, filePath, contents, hash) {
  const rel = toPosix(path17.relative(outputDir, filePath));
  const bytes = Buffer.byteLength(contents, "utf8");
  const previous = previousStats?.files.get(rel);
  if (previous && previous.bytes === bytes && previous.hash === hash) {
    try {
      const stat = await fs15.promises.stat(filePath);
      if (stat.isFile() && stat.size === bytes && stat.mtimeMs <= previousStats.statsMtimeMs + 1) {
        return false;
      }
    } catch (err) {
      if (err?.code !== "ENOENT") throw err;
    }
  }
  await replaceOutputAtomically(filePath, contents);
  return true;
}
function toCssHexByte(value) {
  return Math.max(0, Math.min(255, value)).toString(16).padStart(2, "0");
}
function compactCssRgb(r, g, b, alpha) {
  const red = Number(r);
  const green = Number(g);
  const blue = Number(b);
  if (![red, green, blue].every((value) => Number.isFinite(value) && value >= 0 && value <= 255)) return "";
  const base = `#${toCssHexByte(red)}${toCssHexByte(green)}${toCssHexByte(blue)}`;
  if (alpha === void 0) return base;
  const opacity = alpha.startsWith(".") ? Number(`0${alpha}`) : Number(alpha);
  if (!Number.isFinite(opacity) || opacity < 0 || opacity > 1) return "";
  return `${base}${toCssHexByte(Math.round(opacity * 255))}`;
}
function compactCssColors(input) {
  return input.replace(/\btransparent\b/g, "#0000").replace(/rgb\((\d+) (\d+) (\d+)\)/gi, (match, r, g, b) => {
    const compact = compactCssRgb(r, g, b);
    return compact && compact.length < match.length ? compact : match;
  }).replace(/rgba\((\d+),(\d+),(\d+),([01]?(?:\.\d+)?)\)/gi, (match, r, g, b, a) => {
    const compact = compactCssRgb(r, g, b, a);
    return compact && compact.length < match.length ? compact : match;
  }).replace(/rgb\((\d+) (\d+) (\d+) \/ ?([01]?(?:\.\d+)?)\)/gi, (match, r, g, b, a) => {
    const compact = compactCssRgb(r, g, b, a);
    return compact && compact.length < match.length ? compact : match;
  }).replace(/#([0-9a-fA-F]{6})([0-9a-fA-F]{2})\b/g, (match, rgb, alpha) => {
    const value = `${rgb}${alpha}`.toLowerCase();
    if (value[0] !== value[1] || value[2] !== value[3] || value[4] !== value[5] || value[6] !== value[7]) {
      return match;
    }
    const compact = `#${value[0]}${value[2]}${value[4]}${value[6]}`;
    return compact.length < match.length ? compact : match;
  });
}
function compactCssTime(value) {
  const ms = Number(value);
  if (!Number.isFinite(ms) || ms <= 0 || ms >= 1e3) return `${value}ms`;
  const seconds = `${String(ms / 1e3).replace(/^0/, "")}s`;
  const millis = `${value}ms`;
  return seconds.length < millis.length ? seconds : millis;
}
function compactCssFunctionWhitespace(input) {
  return input.replace(
    /((?:-webkit-)?(?:backdrop-)?filter:[^;}]+)(?=[;}])/g,
    (match) => match.replace(/\)\s+(?=[a-zA-Z-]+\()/g, ")")
  );
}
function mergeAdjacentIdenticalCssRules(input) {
  let css = input;
  const adjacentRule = /(^|[}])([^@{}][^{}]*)\{([^{}]+)\}([^@{}][^{}]*)\{\3\}/g;
  for (; ; ) {
    const next = css.replace(adjacentRule, (_match, prefix, left, body, right) => {
      const leftSelector = String(left).trim();
      const rightSelector = String(right).trim();
      if (!leftSelector || !rightSelector) return _match;
      return `${prefix}${leftSelector},${rightSelector}{${body}}`;
    });
    if (next === css) return css;
    css = next;
  }
}
function isLazyPlanChunkId(chunkId) {
  return /^chunk-d(?:root|shared|vendor)-/.test(chunkId);
}
function chunkStylesheetAttachCode(relCss, lazy) {
  const rel = JSON.stringify(relCss);
  if (!lazy) {
    return `(()=>{const url=new URL(${rel},import.meta.url).toString();if(typeof document!=="undefined"&&!Array.prototype.some.call(document.querySelectorAll('link[rel="stylesheet"]'),(k)=>k.href===url)){const l=document.createElement("link");l.rel="stylesheet";l.href=url;l.setAttribute("data-ionify-css",url);document.head.appendChild(l);}})();`;
  }
  return `await (()=>{const url=new URL(${rel},import.meta.url).toString();if(typeof document==="undefined")return;const c=globalThis.__ionifyCss||(globalThis.__ionifyCss=new Map());let p=c.get(url);if(p)return p;if(Array.prototype.some.call(document.querySelectorAll('link[rel="stylesheet"]'),(k)=>k.href===url))return;const l=document.createElement("link");l.rel="stylesheet";l.href=url;l.setAttribute("data-ionify-css",url);p=new Promise((resolve,reject)=>{l.onload=()=>resolve();l.onerror=()=>{c.delete(url);l.remove();const err=new Error("[Ionify] stylesheet failed to load: "+url);const ev=new Event("ionify:preloadError",{cancelable:true});ev.payload=err;if(typeof window!=="undefined"&&!window.dispatchEvent(ev))resolve();else reject(err);};});c.set(url,p);document.head.appendChild(l);return p;})();`;
}
function minifyCss(input) {
  const compacted = input.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{};:,])\s*/g, "$1").replace(/\s*([>+~])\s*/g, "$1").replace(/;}/g, "}").replace(/(:|\s)0(?:px|em|rem|vh|vw|vmin|vmax|cm|mm|in|pt|pc|q|%)(?=[;}, ])/gi, "$10").replace(/(:|\s|\(|,)0\.(\d+)/g, "$1.$2").replace(/\b(\d+)ms\b/g, (_match, ms) => compactCssTime(ms)).replace(/(\b|[\s,])((?:\.\d+|\d+(?:\.\d+)?)s) ease(?=[,;} ])/g, "$1$2").replace(/border-width:([^;{}]+);border-style:([^;{}]+);border-color:([^;{}]+)(?=[;}])/g, "border:$1 $2 $3").replace(/\(\s+/g, "(").replace(/\s+\)/g, ")").replace(/\s*!important/g, "!important").replace(/\[([A-Za-z0-9_-]+)=['"]([A-Za-z0-9_-]+)['"]\]/g, "[$1=$2]").replace(/"([A-Za-z][A-Za-z0-9 -]*[A-Za-z0-9])"/g, "$1").replace(/::(before|after|first-letter|first-line)\b/g, ":$1").replace(/#([0-9a-fA-F])\1([0-9a-fA-F])\2([0-9a-fA-F])\3\b/g, "#$1$2$3").replace(/translateX\(([^()]+)\)/g, (match, value) => {
    const compact = `translate(${value})`;
    return compact.length < match.length ? compact : match;
  }).replace(/flex:1 1 0(?=[;}])/g, "flex:1").replace(/flex:1 1 auto(?=[;}])/g, "flex:auto").replace(/min\(calc\(([^()]+)\),([^()]+)\)/g, "min($1,$2)").replace(/\*:(focus-visible)/g, ":$1").replace(/\*::(-webkit-scrollbar)/g, "::$1").trim();
  return mergeAdjacentIdenticalCssRules(compactCssColors(compactCssFunctionWhitespace(compacted)));
}
function cssUrlAssetFileName(mod, bytes) {
  const source = stripModuleQuery((mod.fsPath && mod.fsPath.length > 0 ? mod.fsPath : mod.id).replace(/\\/g, "/"));
  const stem = path17.posix.basename(source).replace(/\.[^.]*$/, "");
  return `assets/${stem}.${getCacheKey(bytes).slice(0, 8)}.css`;
}
function cssUrlAssetPlaceholder(moduleId) {
  return `__IONIFY_CSS_URL_${crypto4.createHash("sha256").update(moduleId).digest("hex").slice(0, 16)}__`;
}
var CSS_URL_ASSET_PLACEHOLDER_RE = /__IONIFY_CSS_URL_[0-9a-f]{16}__/g;
function substituteCssUrlAssetPlaceholders(code, urls, chunkId) {
  return code.replace(CSS_URL_ASSET_PLACEHOLDER_RE, (token) => {
    const url = urls.get(token);
    if (!url) {
      throw new Error(`[Bundler] chunk ${chunkId} binds a CSS \`?url\` placeholder (${token}) that names no emitted asset`);
    }
    return url;
  });
}
function orderCssModules(chunk) {
  const seenFiles = /* @__PURE__ */ new Set();
  const cssModules = chunk.modules.filter((m) => {
    if (m.kind !== "css" || !cssImportModeInjects(cssImportMode(m.id))) return false;
    const file = stripModuleQuery(m.fsPath ?? m.id);
    if (seenFiles.has(file)) return false;
    seenFiles.add(file);
    return true;
  });
  const cssSet = new Set(cssModules.map((m) => m.id));
  const adj = /* @__PURE__ */ new Map();
  for (const mod of cssModules) {
    const deps = [...mod.deps || [], ...mod.dynamicDeps || []].filter((d) => cssSet.has(d));
    deps.sort();
    adj.set(mod.id, deps);
  }
  const visited = /* @__PURE__ */ new Set();
  const temp = /* @__PURE__ */ new Set();
  const ordered = [];
  const dfs = (id) => {
    if (visited.has(id) || temp.has(id)) return;
    temp.add(id);
    const edges = adj.get(id) || [];
    for (const dep of edges) dfs(dep);
    temp.delete(id);
    visited.add(id);
    ordered.push(id);
  };
  const sorted = [...cssModules.map((m) => m.id)].sort();
  for (const id of sorted) {
    dfs(id);
  }
  return ordered;
}
function normalizeModules(rawModules) {
  const modules = [];
  for (const raw of rawModules) {
    if (typeof raw === "string") {
      modules.push({
        id: raw,
        fsPath: null,
        hash: null,
        kind: classifyModuleKind(raw),
        deps: [],
        dynamicDeps: []
      });
      continue;
    }
    if (!raw || typeof raw !== "object") continue;
    const id = typeof raw.id === "string" ? raw.id : null;
    if (!id) continue;
    const rawKind = typeof raw.kind === "string" ? raw.kind : classifyModuleKind(id);
    const kind = rawKind === "dep" ? "dep" : rawKind === "asset" ? "asset" : rawKind.startsWith("css") ? "css" : "js";
    const deps = Array.isArray(raw.deps) ? raw.deps.filter(isNonEmptyString) : [];
    const dynamicSource = Array.isArray(raw.dynamicDeps) ? raw.dynamicDeps : Array.isArray(raw.dynamic_deps) ? raw.dynamic_deps : [];
    const dynamicDeps = dynamicSource.filter(isNonEmptyString);
    const fsPath = typeof raw.fsPath === "string" ? raw.fsPath : typeof raw.fs_path === "string" ? raw.fs_path : null;
    const hash = typeof raw.hash === "string" && raw.hash.length ? raw.hash : null;
    const runtimeDemandHash = typeof raw.runtimeDemandHash === "string" && raw.runtimeDemandHash.length ? raw.runtimeDemandHash : typeof raw.runtime_demand_hash === "string" && raw.runtime_demand_hash.length ? raw.runtime_demand_hash : void 0;
    const runtimeLinksSource = Array.isArray(raw.runtimeLinks) ? raw.runtimeLinks : Array.isArray(raw.runtime_links) ? raw.runtime_links : [];
    const runtimeLinks = runtimeLinksSource.flatMap((link) => {
      const specifier = typeof link?.specifier === "string" ? link.specifier : "";
      const targetId = typeof link?.targetId === "string" ? link.targetId : typeof link?.target_id === "string" ? link.target_id : "";
      if (!specifier || !targetId) return [];
      return [{
        specifier,
        targetId,
        isDynamic: link?.isDynamic === true || link?.is_dynamic === true
      }];
    });
    modules.push({
      id,
      fsPath,
      hash,
      kind,
      deps,
      dynamicDeps,
      runtimeDemandHash,
      runtimeMutationVerified: raw.runtimeMutationVerified === true || raw.runtime_mutation_verified === true,
      runtimeLinks,
      dependencyFormat: raw.dependencyFormat === "esm" || raw.dependencyFormat === "cjs" || raw.dependencyFormat === "unknown" ? raw.dependencyFormat : raw.dependency_format === "esm" || raw.dependency_format === "cjs" || raw.dependency_format === "unknown" ? raw.dependency_format : void 0,
      usedExports: Array.isArray(raw.usedExports) ? raw.usedExports.filter(isNonEmptyString) : Array.isArray(raw.used_exports) ? raw.used_exports.filter(isNonEmptyString) : void 0,
      dependencyAbiHash: typeof raw.dependencyAbiHash === "string" && raw.dependencyAbiHash.length ? raw.dependencyAbiHash : typeof raw.dependency_abi_hash === "string" && raw.dependency_abi_hash.length ? raw.dependency_abi_hash : void 0,
      dependencyAbi: (() => {
        const abi = raw.dependencyAbi ?? raw.dependency_abi;
        if (!abi || typeof abi !== "object") return void 0;
        const imports = Array.isArray(abi.imports) ? abi.imports.filter((item) => item && typeof item === "object" && isNonEmptyString(item.outFile ?? item.out_file)).map((item) => ({
          outFile: String(item.outFile ?? item.out_file),
          mode: typeof item.mode === "string" ? item.mode : "",
          names: Array.isArray(item.names) ? item.names.filter(isNonEmptyString) : [],
          hasDefault: Boolean(item.hasDefault ?? item.has_default),
          hasNamespace: Boolean(item.hasNamespace ?? item.has_namespace),
          hasSideEffect: Boolean(item.hasSideEffect ?? item.has_side_effect),
          hasExportStar: Boolean(item.hasExportStar ?? item.has_export_star),
          uncertain: Boolean(item.uncertain)
        })) : [];
        const abiHash = abi.abiHash ?? abi.abi_hash;
        if (Number(abi.version) <= 0 || !isNonEmptyString(abiHash)) return void 0;
        return {
          version: Number(abi.version),
          names: Array.isArray(abi.names) ? abi.names.filter(isNonEmptyString) : [],
          hasDefault: Boolean(abi.hasDefault ?? abi.has_default),
          uncertain: Boolean(abi.uncertain),
          abiHash,
          imports
        };
      })(),
      sideEffects: raw.sideEffects === "none" || raw.sideEffects === "present" || raw.sideEffects === "unknown" ? raw.sideEffects : raw.side_effects === "none" || raw.side_effects === "present" || raw.side_effects === "unknown" ? raw.side_effects : void 0,
      artifactTopology: raw.artifactTopology === "wrapper" || raw.artifactTopology === "esm-native" || raw.artifactTopology === "esm-native-slim" ? raw.artifactTopology : raw.artifact_topology === "wrapper" || raw.artifact_topology === "esm-native" || raw.artifact_topology === "esm-native-slim" ? raw.artifact_topology : void 0,
      admittedOutputHash: typeof raw.admittedOutputHash === "string" && raw.admittedOutputHash.length ? raw.admittedOutputHash : typeof raw.admitted_output_hash === "string" && raw.admitted_output_hash.length ? raw.admitted_output_hash : void 0,
      proofKind: raw.proofKind === "DplContentHash" || raw.proofKind === "TransformArtifactProof" ? raw.proofKind : raw.proof_kind === "DplContentHash" || raw.proof_kind === "TransformArtifactProof" ? raw.proof_kind : void 0
    });
  }
  return modules;
}
function normalizePlan(plan) {
  const entries = Array.isArray(plan?.entries) ? Array.from(new Set(plan.entries.filter(isNonEmptyString))) : [];
  const rawChunks = Array.isArray(plan?.chunks) ? plan.chunks : [];
  const normalizedChunks = rawChunks.map((chunk, index) => {
    const id = typeof chunk?.id === "string" && chunk.id.length ? chunk.id : `chunk-${index}`;
    const modules = normalizeModules(Array.isArray(chunk?.modules) ? chunk.modules : []);
    const consumersRaw = Array.isArray(chunk?.consumers) ? chunk.consumers.filter(isNonEmptyString) : null;
    const cssRaw = Array.isArray(chunk?.css) ? chunk.css.filter(isNonEmptyString) : null;
    const assetsRaw = Array.isArray(chunk?.assets) ? chunk.assets.filter(isNonEmptyString) : null;
    const consumers = consumersRaw && consumersRaw.length ? Array.from(new Set(consumersRaw)) : [...entries];
    const inferredCss = cssRaw && cssRaw.length ? cssRaw : modules.filter((m) => m.kind === "css").map((m) => m.id);
    const inferredAssets = assetsRaw && assetsRaw.length ? assetsRaw : modules.filter((m) => m.kind === "asset").map((m) => m.id);
    return {
      id,
      modules,
      entry: chunk?.entry === true,
      shared: chunk?.shared === true,
      consumers,
      css: inferredCss,
      assets: inferredAssets
    };
  });
  return {
    entries,
    chunks: normalizedChunks
  };
}
function normalizeNativeGraphMap(graph) {
  const out = /* @__PURE__ */ new Map();
  if (!graph) return out;
  for (const raw of Object.values(graph)) {
    if (!raw || typeof raw.id !== "string" || raw.id.length === 0) continue;
    out.set(raw.id, {
      id: raw.id,
      hash: typeof raw.hash === "string" ? raw.hash : null,
      deps: Array.isArray(raw.deps) ? raw.deps.filter(isNonEmptyString) : [],
      dynamicDeps: Array.isArray(raw.dynamicDeps) ? raw.dynamicDeps.filter(isNonEmptyString) : Array.isArray(raw.dynamic_deps) ? raw.dynamic_deps.filter(isNonEmptyString) : [],
      kind: typeof raw.kind === "string" ? raw.kind : void 0
    });
  }
  return out;
}
function resolveGraphSeedDeps(specs, importerAbs, externalSpecifiers) {
  return classifyImportSpecifiersForGraph(specs, importerAbs, externalSpecifiers);
}
function validateGraphForEntries(graph, entryIds, externalSpecifiers = []) {
  const nodes = normalizeNativeGraphMap(graph);
  if (nodes.size === 0) return { ok: false, reason: "empty" };
  if (entryIds.length === 0) return { ok: true, reason: "no explicit entries" };
  for (const entryId of entryIds) {
    if (!nodes.has(entryId)) {
      return { ok: false, reason: `entry missing: ${entryId}` };
    }
  }
  const queue = [...entryIds];
  const seen = /* @__PURE__ */ new Set();
  while (queue.length) {
    const id = queue.shift();
    if (seen.has(id)) continue;
    seen.add(id);
    const node = nodes.get(id);
    if (!node) {
      if (isExternalGraphLeafId(id, externalSpecifiers)) {
        continue;
      }
      return { ok: false, reason: `reachable node missing: ${id}` };
    }
    for (const dep of [...node.deps || [], ...node.dynamicDeps || []]) {
      if (!seen.has(dep)) queue.push(dep);
    }
  }
  return { ok: true, reason: `entry-reachable (${seen.size} modules)` };
}
function buildGraphSeedNodesFromEntries(entryPaths, workspaceRoot, depStopMap, externalSpecifiers = []) {
  const queue = [...entryPaths];
  const seen = new Set(queue);
  const graphSeedNodes = [];
  while (queue.length) {
    const file = queue.shift();
    if (!fs15.existsSync(file)) continue;
    const code = fs15.readFileSync(file, "utf8");
    let hash = getCacheKey(code);
    let specs = [];
    let dynamicSpecs = [];
    if (native?.parseModuleIr) {
      try {
        const ir = native.parseModuleIr(file, code);
        hash = ir.hash;
        const staticDeps = ir.dependencies.filter((d) => d.kind !== "Dynamic");
        const dynamicDeps = ir.dependencies.filter((d) => d.kind === "Dynamic");
        specs = staticDeps.map((d) => d.specifier);
        dynamicSpecs = dynamicDeps.map((d) => d.specifier);
      } catch {
        specs = extractImports(code, file);
      }
    } else {
      specs = extractImports(code, file);
    }
    const staticResolved = resolveGraphSeedDeps(specs, file, externalSpecifiers);
    const dynamicResolved = resolveGraphSeedDeps(dynamicSpecs, file, externalSpecifiers);
    const depsAbs = staticResolved.localDeps;
    const dynamicAbs = dynamicResolved.localDeps;
    const fileId = toWsModuleId(file, workspaceRoot);
    if (!fileId) continue;
    const depsIds = Array.from(/* @__PURE__ */ new Set([
      ...depsAbs.map((dep) => toWsModuleId(dep, workspaceRoot)).filter((id) => typeof id === "string" && id.length > 0),
      ...staticResolved.externalDeps
    ]));
    const dynamicIds = Array.from(/* @__PURE__ */ new Set([
      ...dynamicAbs.map((dep) => toWsModuleId(dep, workspaceRoot)).filter((id) => typeof id === "string" && id.length > 0),
      ...dynamicResolved.externalDeps
    ]));
    const runtimeLinks = [
      ...specs.map((specifier) => ({ specifier, isDynamic: false })),
      ...dynamicSpecs.map((specifier) => ({ specifier, isDynamic: true }))
    ].flatMap(({ specifier, isDynamic }) => {
      const resolved = resolveGraphSeedDeps([specifier], file, externalSpecifiers);
      const targetId = resolved.localDeps.map((dep) => toWsModuleId(dep, workspaceRoot)).find((id) => typeof id === "string" && id.length > 0) ?? resolved.externalDeps[0];
      return targetId ? [{ specifier, targetId, isDynamic }] : [];
    });
    graphSeedNodes.push({
      id: fileId,
      hash,
      deps: depsIds,
      dynamicDeps: dynamicIds,
      runtimeLinks,
      kind: classifyModuleKind(fileId)
    });
    for (const dep of [...depsAbs, ...dynamicAbs]) {
      if (!seen.has(dep)) {
        seen.add(dep);
        if (depStopMap && depStopMap.size > 0) {
          let canonical;
          try {
            canonical = fs15.realpathSync.native(dep);
          } catch {
            canonical = path17.resolve(dep);
          }
          const artifactHash = depStopMap.get(canonical);
          if (artifactHash) {
            const depId = toWsModuleId(dep, workspaceRoot) ?? canonical;
            graphSeedNodes.push({
              id: depId,
              hash: artifactHash,
              deps: [],
              dynamicDeps: [],
              runtimeLinks: [],
              kind: "dep"
            });
            continue;
          }
        }
        queue.push(dep);
      }
    }
  }
  return graphSeedNodes;
}
function recordGraphSeedNodes(nodes) {
  if (nodes.length === 0) return;
  if (typeof native?.graphRecordBatch === "function") {
    native.graphRecordBatch(nodes);
    return;
  }
  if (typeof native?.graphRecord === "function") {
    for (const node of nodes) {
      native.graphRecord(node.id, node.hash, node.deps, node.dynamicDeps, node.kind);
    }
    return;
  }
  if (typeof native?.recordFile === "function") {
    for (const node of nodes) {
      native.recordFile(node.id, node.hash, node.deps, node.dynamicDeps, node.kind);
    }
  }
}
function rebuildGraphFromEntries(entryPaths, workspaceRoot, depStops, externalSpecifiers = [], canonicalContext) {
  const depStopMap = depStops && depStops.length > 0 ? new Map(
    depStops.filter((s) => s.artifactHash.length > 0).map((s) => {
      let canonical;
      try {
        canonical = fs15.realpathSync.native(s.entryPath);
      } catch {
        canonical = path17.resolve(s.entryPath);
      }
      return [canonical, s.artifactHash];
    })
  ) : null;
  const canUseNativeBuilder = typeof native?.graphBuildFromEntries === "function";
  if (canUseNativeBuilder) {
    try {
      const result = native.graphBuildFromEntries(
        entryPaths,
        workspaceRoot,
        resolveIonifyDir(),
        depStops ?? null,
        externalSpecifiers.length ? Array.from(externalSpecifiers) : null
      );
      const moduleCount = typeof result?.moduleCount === "number" ? result.moduleCount : typeof result?.module_count === "number" ? result.module_count : 0;
      if (moduleCount > 0) {
        const equivPath = process.env.IONIFY_C3_EQUIV;
        if (equivPath && native?.canonicalSchedulerBegin && native.graphLoad) {
          try {
            const isAppJs = (id) => id.startsWith("ws://") && !id.startsWith("ws://.ionify/deps/");
            const legacyNodes = native.graphLoad() ?? [];
            const legacyById = new Map(legacyNodes.map((n) => [n.id, n]));
            const gOld = new Set(
              legacyNodes.filter((n) => n.kind === "js" && isAppJs(n.id)).map((n) => n.id)
            );
            const schedAppRecords = /* @__PURE__ */ new Map();
            const schedDepLeaves = /* @__PURE__ */ new Map();
            const schedId = native.canonicalSchedulerBegin(
              entryPaths,
              workspaceRoot,
              externalSpecifiers.length ? Array.from(externalSpecifiers) : null,
              canonicalContext?.defineRecipe?.replacements ?? [],
              canonicalContext?.defineRecipe?.importMetaEnvLiteral ?? void 0,
              "hybrid",
              depStops ?? null
            );
            const gNew = /* @__PURE__ */ new Set();
            const widths = [];
            let peakWaveMaterial = 0;
            let wholeClosureMaterial = 0;
            const schedulerDemands = {};
            const schedulerDepSpecifiers = {};
            const t0 = Date.now();
            for (; ; ) {
              const wave = native.canonicalSchedulerNextWave(schedId);
              if (wave.length === 0) break;
              let waveMaterial = 0;
              for (const g of wave) {
                gNew.add(g.id);
                waveMaterial += Buffer.byteLength(g.codeA, "utf8") + Buffer.byteLength(g.mapA ?? "", "utf8") + Buffer.byteLength(g.codeB, "utf8");
                let importerKey;
                try {
                  importerKey = fs15.realpathSync.native(g.filePath);
                } catch {
                  importerKey = g.filePath;
                }
                schedulerDemands[importerKey] = (g.demands ?? []).map((d) => ({
                  specifier: d.specifier,
                  usedExports: [...d.usedExports].sort(),
                  hasNamespace: d.hasNamespace,
                  hasExportStar: d.hasExportStar,
                  isDynamic: d.isDynamic
                }));
                schedulerDepSpecifiers[importerKey] = [...g.depSpecifiers ?? []];
                if (g.record) schedAppRecords.set(g.record.id, g.record);
                for (const dl of g.depLeafRecords ?? []) schedDepLeaves.set(dl.id, dl);
              }
              widths.push(wave.length);
              wholeClosureMaterial += waveMaterial;
              if (waveMaterial > peakWaveMaterial) peakWaveMaterial = waveMaterial;
              native.canonicalSchedulerAck(schedId, true);
            }
            const schedulerMs = Date.now() - t0;
            native.canonicalSchedulerEnd(schedId);
            const oldMinusNew = [...gOld].filter((x) => !gNew.has(x)).sort();
            const newMinusOld = [...gNew].filter((x) => !gOld.has(x)).sort();
            const normArr = (a) => [...a ?? []].sort();
            const eqArr = (a, b) => {
              const x = normArr(a), y = normArr(b);
              return x.length === y.length && x.every((v, i) => v === y[i]);
            };
            const recordMismatches = [];
            for (const [id, rec] of schedAppRecords) {
              const leg = legacyById.get(id);
              if (!leg) {
                recordMismatches.push({ id, why: "app-missing-in-legacy" });
                continue;
              }
              if ((leg.kind ?? null) !== (rec.kind ?? null) || (leg.hash ?? null) !== (rec.hash ?? null) || !eqArr(leg.deps, rec.deps) || !eqArr(leg.dynamicDeps, rec.dynamicDeps)) {
                recordMismatches.push({
                  id,
                  why: "app-record",
                  leg: { kind: leg.kind, hash: leg.hash, deps: normArr(leg.deps), dyn: normArr(leg.dynamicDeps) },
                  sched: { kind: rec.kind, hash: rec.hash, deps: normArr(rec.deps), dyn: normArr(rec.dynamicDeps) }
                });
              }
            }
            for (const [id, dl] of schedDepLeaves) {
              const leg = legacyById.get(id);
              if (!leg) {
                recordMismatches.push({ id, why: "depleaf-missing-in-legacy" });
                continue;
              }
              if ((leg.kind ?? null) !== "dep" || (leg.hash ?? null) !== (dl.hash ?? null)) {
                recordMismatches.push({
                  id,
                  why: "depleaf-record",
                  leg: { kind: leg.kind, hash: leg.hash },
                  sched: { kind: dl.kind, hash: dl.hash }
                });
              }
            }
            fs15.writeFileSync(
              equivPath,
              JSON.stringify(
                {
                  workspaceRoot,
                  entries: entryPaths.length,
                  depStops: depStops?.length ?? 0,
                  externals: externalSpecifiers.length,
                  gOld: gOld.size,
                  gNew: gNew.size,
                  equal: oldMinusNew.length === 0 && newMinusOld.length === 0,
                  oldMinusNew,
                  newMinusOld,
                  waves: widths.length,
                  maxWaveWidth: widths.length ? Math.max(...widths) : 0,
                  peakWaveMaterialBytes: peakWaveMaterial,
                  wholeClosureMaterialBytes: wholeClosureMaterial,
                  schedulerMs,
                  widths,
                  entryPaths,
                  recipeSize: canonicalContext?.defineRecipe?.replacements?.length ?? 0,
                  appRecordCount: schedAppRecords.size,
                  depLeafCount: schedDepLeaves.size,
                  legacyNodeCount: legacyById.size,
                  recordMismatchCount: recordMismatches.length,
                  recordMismatches: recordMismatches.slice(0, 20),
                  schedulerDemands,
                  schedulerDepSpecifiers
                },
                null,
                2
              ) + "\n"
            );
          } catch (e) {
            try {
              fs15.writeFileSync(equivPath, `ERROR ${String(e)}
`);
            } catch {
            }
          }
        }
        return { moduleCount, native: true };
      }
      logWarn("[Build] Native graph build returned no modules; falling back to TS graph rebuild.");
    } catch (err) {
      logWarn(`[Build] Native graph build failed; falling back to TS graph rebuild (${String(err)})`);
    }
  }
  const graphSeedNodes = buildGraphSeedNodesFromEntries(entryPaths, workspaceRoot, depStopMap, externalSpecifiers);
  recordGraphSeedNodes(graphSeedNodes);
  return { moduleCount: graphSeedNodes.length, native: false };
}
function collectGraphRuntimeMutationInputs(mutations, allowedPaths) {
  return mutations.flatMap((mutation) => {
    const filePath = mutation.filePath ?? mutation.file_path;
    const sourceHash = mutation.sourceHash ?? mutation.source_hash;
    const staticSpecifiers = mutation.staticSpecifiers ?? mutation.static_specifiers;
    const dynamicSpecifiers = mutation.dynamicSpecifiers ?? mutation.dynamic_specifiers;
    const runtimeDemands = mutation.runtimeDemands ?? mutation.runtime_demands;
    if (!filePath || !sourceHash || allowedPaths && !allowedPaths.has(path17.resolve(filePath)) || !Array.isArray(staticSpecifiers) || !Array.isArray(dynamicSpecifiers) || !Array.isArray(runtimeDemands)) {
      return [];
    }
    return [{ filePath, sourceHash, staticSpecifiers, dynamicSpecifiers, runtimeDemands }];
  });
}
function refreshChangedRuntimeGraphNodes(options) {
  const freshnessScanStart = Date.now();
  const ionifyDir = resolveIonifyDir();
  const freshnessCacheFile = path17.join(ionifyDir, "source-freshness.v1.json");
  let cache = {};
  try {
    const raw = JSON.parse(fs15.readFileSync(freshnessCacheFile, "utf8"));
    if (raw && typeof raw === "object") cache = raw;
  } catch {
  }
  const changedPaths = options.knownChangedSourcePaths ? Array.from(new Set(options.knownChangedSourcePaths.map((filePath) => path17.resolve(filePath)))) : [];
  const nextCache = { ...cache };
  for (const [id, node] of options.knownChangedSourcePaths ? [] : Object.entries(options.graph).sort(([a], [b]) => a.localeCompare(b))) {
    const kind = typeof node?.kind === "string" ? node.kind : "js";
    if (kind !== "js" && kind !== "css" && kind !== "asset") continue;
    const fsPath = id.startsWith(WS_MODULE_PREFIX) ? fromWsModuleId(id, options.workspaceRoot) : path17.isAbsolute(id) ? id : null;
    if (!fsPath || !isSourceFreshnessScoped(fsPath, kind)) {
      continue;
    }
    try {
      const stat = fs15.statSync(fsPath);
      const cacheKey = `${id}
${fsPath}`;
      const cached = cache[cacheKey];
      const diskHash = cached && cached.fsPath === fsPath && cached.dev === stat.dev && cached.ino === stat.ino && cached.mtimeMs === stat.mtimeMs && cached.ctimeMs === stat.ctimeMs && cached.size === stat.size && typeof cached.hash === "string" && cached.hash.length > 0 ? cached.hash : getCacheKey(fs15.readFileSync(fsPath));
      nextCache[cacheKey] = {
        fsPath,
        dev: stat.dev,
        ino: stat.ino,
        mtimeMs: stat.mtimeMs,
        ctimeMs: stat.ctimeMs,
        size: stat.size,
        hash: diskHash
      };
      if (diskHash !== node?.hash) changedPaths.push(fsPath);
    } catch {
    }
  }
  if (!options.knownChangedSourcePaths) {
    try {
      fs15.mkdirSync(ionifyDir, { recursive: true });
      const tempPath = `${freshnessCacheFile}.${process.pid}.${Date.now()}.tmp`;
      fs15.writeFileSync(tempPath, `${JSON.stringify(nextCache)}
`, "utf8");
      fs15.renameSync(tempPath, freshnessCacheFile);
    } catch {
    }
  }
  profileLog(`graphFreshnessScan_ms=${Date.now() - freshnessScanStart} changed=${changedPaths.length}`);
  if (changedPaths.length === 0) return 0;
  if (!native?.graphRefreshFromEntries) {
    throw new Error("Native emitted-runtime graph refresh authority is unavailable");
  }
  const nativeRefreshStart = Date.now();
  const changedSet = new Set(changedPaths.map((filePath) => path17.resolve(filePath)));
  const runtimeFacts = collectGraphRuntimeMutationInputs(
    options.runtimeMutations ?? [],
    changedSet
  );
  let closureNodes = 0;
  let refreshedFromFacts = /* @__PURE__ */ new Set();
  if (runtimeFacts.length > 0 && native.graphRefreshFromRuntimeFacts) {
    try {
      const result = native.graphRefreshFromRuntimeFacts(
        runtimeFacts,
        options.workspaceRoot,
        ionifyDir,
        options.depStops ?? null,
        options.externalSpecifiers.length ? Array.from(options.externalSpecifiers) : null
      );
      closureNodes += result.moduleCount;
      refreshedFromFacts = new Set(runtimeFacts.map((fact) => path17.resolve(fact.filePath)));
    } catch (error) {
      logWarn(
        `[Build] Canonical runtime mutation fact rejected; using full native graph refresh (${String(error)})`
      );
    }
  }
  const fallbackPaths = changedPaths.filter((filePath) => !refreshedFromFacts.has(path17.resolve(filePath)));
  if (fallbackPaths.length > 0) {
    const result = native.graphRefreshFromEntries(
      fallbackPaths,
      options.workspaceRoot,
      ionifyDir,
      options.depStops ?? null,
      options.externalSpecifiers.length ? Array.from(options.externalSpecifiers) : null
    );
    closureNodes += result.moduleCount;
  }
  profileLog(`graphRefreshDurable_ms=${Date.now() - nativeRefreshStart} seeds=${changedPaths.length} closure=${closureNodes} runtimeFacts=${refreshedFromFacts.size}`);
  logInfo(
    `[Build] Incremental graph refresh: ${changedPaths.length} changed source(s), ${closureNodes} changed/new closure node(s)`
  );
  return changedPaths.length;
}
async function generateBuildPlan(entries, versionInputs, depStops, externalSpecifiers = [], knownChangedSourcePaths, runtimeMutations, canonicalPlanCandidate, canonicalDepsRoot, dplPublicationEdges, canonicalContext, plannerDepsHash, coldGraphRecords) {
  const workspaceRoot = resolveWorkspaceRoot(null);
  const entryIds = Array.isArray(entries) ? entries.map((entry) => {
    if (typeof entry !== "string" || entry.length === 0) return null;
    if (entry.startsWith(WS_MODULE_PREFIX)) return entry;
    if (!path17.isAbsolute(entry)) return null;
    return toWsModuleId(entry, workspaceRoot);
  }).filter((id) => typeof id === "string" && id.length > 0) : [];
  const entryPaths = Array.isArray(entries) ? entries.map((entry) => {
    if (typeof entry !== "string" || entry.length === 0) return null;
    if (path17.isAbsolute(entry)) return entry;
    if (entry.startsWith(WS_MODULE_PREFIX)) return fromWsModuleId(entry, workspaceRoot);
    return null;
  }).filter((p) => typeof p === "string" && p.length > 0) : [];
  const version = versionInputs ? computeGraphVersion(versionInputs) : void 0;
  logInfo(`Graph version: ${version || "default"}`);
  const graphDbPath = path17.join(resolveIonifyDir(), "graph.db");
  const graphInitStart = Date.now();
  let nativeGraphReady;
  let usingBuildLocalGraph = false;
  if (coldGraphRecords && coldGraphRecords.length > 0) {
    const publicationGraphDbPath = path17.join(resolveIonifyDir(), "build", "publication-graph.db");
    fs15.rmSync(publicationGraphDbPath, { recursive: true, force: true });
    nativeGraphReady = ensureNativeGraph(publicationGraphDbPath, version ? `${version}-publication` : "publication");
    if (nativeGraphReady && native?.graphRecordBatch) {
      const admitted = native.graphRecordBatch([...coldGraphRecords]);
      if (admitted < 0) throw new Error("[Planner] cold canonical publication graph was not admitted");
    } else {
      throw new Error("[Planner] cold canonical publication graph is unavailable");
    }
    usingBuildLocalGraph = true;
    profileLog(`ensureNativeGraph_ms=${Date.now() - graphInitStart} graph=publication`);
    logInfo(`[Planner] Planning over the cold canonical records (${coldGraphRecords.length}) in a private publication graph`);
  } else {
    nativeGraphReady = ensureNativeGraph(graphDbPath, version, {
      retryMs: 1500,
      retryIntervalMs: 50
    });
    profileLog(`ensureNativeGraph_ms=${Date.now() - graphInitStart} graph=shared`);
  }
  let moduleCount = 0;
  let persistedGraph = null;
  if (nativeGraphReady && native?.graphLoadMap) {
    try {
      const graphLoadStart = Date.now();
      persistedGraph = native.graphLoadMap();
      profileLog(`graphLoadMap_ms=${Date.now() - graphLoadStart}`);
      const graphSize = persistedGraph ? Object.keys(persistedGraph).length : 0;
      moduleCount = graphSize;
      logInfo(`Native graph loaded: ${graphSize} modules`);
      if (persistedGraph && graphSize > 0) {
        logInfo(`Loaded persisted graph with ${graphSize} modules`);
      }
    } catch (err) {
      logWarn(`Failed to load persisted graph: ${String(err)}`);
      persistedGraph = null;
    }
  } else {
    logWarn(`graphLoadMap not available, native binding: ${!!native}`);
  }
  let graphValidation = nativeGraphReady ? validateGraphForEntries(persistedGraph, entryIds, externalSpecifiers) : { ok: false, reason: "native graph unavailable" };
  if (coldGraphRecords && coldGraphRecords.length > 0 && !graphValidation.ok) {
    throw new Error(`[Planner] cold canonical publication graph is not entry-reachable (${graphValidation.reason})`);
  }
  if (!graphValidation.ok && entryPaths.length > 0 && native) {
    if (!nativeGraphReady) {
      const buildGraphDbPath = path17.join(resolveIonifyDir(), "build", "graph.db");
      try {
        fs15.rmSync(buildGraphDbPath, { recursive: true, force: true });
      } catch {
      }
      const buildGraphVersion = version ? `${version}-build` : "build";
      const buildGraphInitStart = Date.now();
      nativeGraphReady = ensureNativeGraph(buildGraphDbPath, buildGraphVersion);
      profileLog(`ensureNativeGraph_ms=${Date.now() - buildGraphInitStart} graph=build-local`);
      usingBuildLocalGraph = nativeGraphReady;
      if (nativeGraphReady) {
        logWarn(`[Build] Shared graph unavailable (${graphValidation.reason}); using build-local planner graph.`);
      }
    }
    if (!nativeGraphReady) {
      throw new Error(`Build graph is not available and cannot be rebuilt (${graphValidation.reason})`);
    }
    logWarn(`[Build] Graph is not planner-ready (${graphValidation.reason}) \u2014 rebuilding from entries...`);
    const rebuild = rebuildGraphFromEntries(entryPaths, workspaceRoot, depStops, externalSpecifiers, canonicalContext);
    try {
      const reloadStart = Date.now();
      persistedGraph = native?.graphLoadMap ? native.graphLoadMap() : null;
      profileLog(`graphReloadAfterRebuild_ms=${Date.now() - reloadStart}`);
      moduleCount = persistedGraph ? Object.keys(persistedGraph).length : rebuild.moduleCount;
    } catch (err) {
      persistedGraph = null;
      moduleCount = rebuild.moduleCount;
      logWarn(`Failed to reload rebuilt graph: ${String(err)}`);
    }
    graphValidation = validateGraphForEntries(persistedGraph, entryIds, externalSpecifiers);
    if (!graphValidation.ok) {
      throw new Error(`Build graph rebuild did not produce an entry-reachable graph (${graphValidation.reason})`);
    }
    logInfo(`[Build] Dependency graph rebuilt: ${moduleCount} modules (${rebuild.native ? "native" : "ts"})`);
  }
  if (!nativeGraphReady) {
    throw new Error("Native graph is unavailable; refusing to emit build output from fallback graph state.");
  }
  if (persistedGraph) {
    const refreshed = refreshChangedRuntimeGraphNodes({
      graph: persistedGraph,
      workspaceRoot,
      depStops,
      externalSpecifiers,
      knownChangedSourcePaths,
      runtimeMutations
    });
    if (refreshed > 0) {
      persistedGraph = native.graphLoadMap ? native.graphLoadMap() : null;
      moduleCount = persistedGraph ? Object.keys(persistedGraph).length : moduleCount;
      graphValidation = validateGraphForEntries(persistedGraph, entryIds, externalSpecifiers);
      if (!graphValidation.ok) {
        throw new Error(`Incremental graph refresh produced an invalid planner graph (${graphValidation.reason})`);
      }
    }
  }
  if (canonicalPlanCandidate && canonicalDepsRoot && knownChangedSourcePaths && runtimeMutations && dplPublicationEdges && native?.plannerRefreshCanonicalPlan) {
    const changedSet = new Set(knownChangedSourcePaths.map((filePath) => path17.resolve(filePath)));
    const runtimeFacts = collectGraphRuntimeMutationInputs(runtimeMutations, changedSet);
    const factPaths = new Set(runtimeFacts.map((fact) => path17.resolve(fact.filePath)));
    const hasCompleteMutationSet = runtimeFacts.length === changedSet.size && factPaths.size === changedSet.size && Array.from(changedSet).every((filePath) => factPaths.has(filePath));
    if (hasCompleteMutationSet) {
      const refreshStart = Date.now();
      try {
        const refreshed = native.plannerRefreshCanonicalPlan(
          normalizePlan(canonicalPlanCandidate),
          runtimeFacts,
          Array.from(dplPublicationEdges),
          workspaceRoot,
          canonicalDepsRoot,
          externalSpecifiers.length ? Array.from(externalSpecifiers) : null
        );
        profileLog(`canonicalPlanRefresh_ms=${Date.now() - refreshStart} admitted=true`);
        logInfo("[Planner] Canonical publication plan admitted: emitted-runtime topology unchanged");
        return normalizePlan(refreshed.plan);
      } catch (error) {
        profileLog(`canonicalPlanRefresh_ms=${Date.now() - refreshStart} admitted=false`);
        logInfo(`[Planner] Canonical publication plan rejected; using normal planning (${String(error)})`);
      }
    }
  }
  let planCachePath = null;
  let planTopologyFingerprint = null;
  const planCacheInputs = resolvePlanCacheInputIdentity(plannerDepsHash, entryIds);
  const planCacheIdentity = planCacheInputs.identity;
  if (!planCacheIdentity) profileLog(`planCacheIdentity=unavailable reason=${planCacheInputs.reason}`);
  if (nativeGraphReady && version && planCacheIdentity && native?.planCacheTopologyFingerprint) {
    try {
      const fpStart = Date.now();
      const fp = native.planCacheTopologyFingerprint();
      profileLog(`planFingerprint_ms=${Date.now() - fpStart}`);
      if (fp) {
        planTopologyFingerprint = fp;
        planCachePath = path17.join(resolveIonifyDir(), "cas", version, "plan-v3", `${fp}.json`);
        if (fs15.existsSync(planCachePath)) {
          try {
            const planReadStart = Date.now();
            const cached = JSON.parse(fs15.readFileSync(planCachePath, "utf8"));
            if (cached.version !== PLAN_CACHE_ENVELOPE_VERSION || canonicalIdentityString(cached.inputIdentity ?? null) !== canonicalIdentityString(planCacheIdentity)) {
              throw new Error(
                "planned under other Planner inputs (envelope version, dependency generation, Planner output contract, entries or chunk policy)"
              );
            }
            if (cached.topologyFingerprint !== fp || !cached.plan || cached.planHash !== getCacheKey(JSON.stringify(cached.plan)) || !native.plannerRefreshPlanHashes) {
              throw new Error("invalid Planner topology-cache proof");
            }
            const cachedJsonModule = planJsonModule(cached.plan);
            if (cachedJsonModule && cached.jsonModule !== cachedJsonModule) {
              throw new Error("planned under other JSON module semantics");
            }
            const refreshed = native.plannerRefreshPlanHashes(normalizePlan(cached.plan), fp);
            profileLog(`planCacheRead_ms=${Date.now() - planReadStart}`);
            logInfo(`[Planner] Topology cache HIT (fp=${fp.slice(0, 8)}): refreshed graph-owned hashes, skipped BFS`);
            return normalizePlan(refreshed);
          } catch (error) {
            logInfo(
              `[Planner] Topology cache entry not admitted (fp=${fp.slice(0, 8)}): ${error instanceof Error ? error.message : String(error)}`
            );
          }
        }
        logInfo(`[Planner] Plan cache path ready (fp=${fp.slice(0, 8)})`);
      }
    } catch {
      planCachePath = null;
    }
  }
  if (nativeGraphReady && native?.plannerPlanBuild) {
    try {
      const start = Date.now();
      const graphLabel = usingBuildLocalGraph ? "build-local" : "shared";
      logInfo(`[Planner] Calling native plannerPlanBuild with ${entryIds.length} entries (${graphLabel} graph)`);
      const plan = native.plannerPlanBuild(entryIds);
      logInfo(`[Planner] Native plan returned: ${plan.entries.length} entries, ${plan.chunks.length} chunks in ${Date.now() - start}ms`);
      const normalized = normalizePlan(plan);
      if (planCachePath && planTopologyFingerprint) {
        try {
          fs15.mkdirSync(path17.dirname(planCachePath), { recursive: true });
          const envelope = {
            version: PLAN_CACHE_ENVELOPE_VERSION,
            topologyFingerprint: planTopologyFingerprint,
            inputIdentity: planCacheIdentity,
            planHash: getCacheKey(JSON.stringify(normalized)),
            plan: normalized,
            ...planJsonModule(normalized) ? { jsonModule: planJsonModule(normalized) } : {}
          };
          const tempPath = `${planCachePath}.${process.pid}.${Date.now()}.tmp`;
          fs15.writeFileSync(tempPath, JSON.stringify(envelope), "utf8");
          fs15.renameSync(tempPath, planCachePath);
        } catch {
        }
      }
      return normalized;
    } catch (err) {
      throw new Error(`plannerPlanBuild failed after graph validation: ${String(err)}`);
    }
  }
  throw new Error("native.plannerPlanBuild is unavailable; refusing to emit build output from fallback graph state.");
}
function admitCanonicalBuildPlanMutation(options) {
  if (options.changedSourcePaths.length === 0 && (options.cssStaleIds?.length ?? 0) > 0) {
    return admitCssOnlyBuildPlanMutation({
      plan: options.plan,
      cssStaleIds: options.cssStaleIds,
      cssSourceHashes: options.cssSourceHashes ?? {},
      consumer: options.consumer
    });
  }
  if (options.changedSourcePaths.length > 0 && options.runtimeMutations.length === 0 && (options.cssStaleIds?.length ?? 0) === 0) {
    const assetOnly = admitAssetOnlyBuildPlanMutation({
      plan: options.plan,
      changedSourcePaths: options.changedSourcePaths,
      consumer: options.consumer
    });
    if (assetOnly !== "not-asset-only") return assetOnly;
  }
  if ((options.consumer === "plan" ? !native?.plannerRefreshCanonicalPlan : !native?.plannerRefreshCanonicalPlanDelta && !native?.plannerRefreshCanonicalPlan) || !native.graphStageCanonicalMutations || options.changedSourcePaths.length === 0) {
    return null;
  }
  const workspaceRoot = resolveWorkspaceRoot(null);
  const changedSet = new Set(options.changedSourcePaths.map((filePath) => path17.resolve(filePath)));
  const runtimeFacts = collectGraphRuntimeMutationInputs(options.runtimeMutations, changedSet);
  const factPaths = new Set(runtimeFacts.map((fact) => path17.resolve(fact.filePath)));
  const hasCompleteMutationSet = runtimeFacts.length === changedSet.size && factPaths.size === changedSet.size && Array.from(changedSet).every((filePath) => factPaths.has(filePath));
  if (!hasCompleteMutationSet) return null;
  const refreshStart = Date.now();
  try {
    const externalSpecifiers = options.externalSpecifiers?.length ? Array.from(options.externalSpecifiers) : null;
    const nativeRefreshStart = process.hrtime.bigint();
    const refreshed = options.consumer !== "plan" && native.plannerRefreshCanonicalPlanDelta ? native.plannerRefreshCanonicalPlanDelta(
      options.plan,
      runtimeFacts,
      [],
      workspaceRoot,
      options.depsRoot,
      externalSpecifiers
    ) : native.plannerRefreshCanonicalPlan(
      normalizePlan(options.plan),
      runtimeFacts,
      [],
      workspaceRoot,
      options.depsRoot,
      externalSpecifiers
    );
    const nativeRefreshMs = nsToMs(process.hrtime.bigint() - nativeRefreshStart);
    const jsPlanIndexStart = process.hrtime.bigint();
    const moduleUpdates = "moduleUpdates" in refreshed ? refreshed.moduleUpdates : [];
    const updateRefs = /* @__PURE__ */ new Map();
    if (moduleUpdates.length > 0) {
      const expectedIds = new Set(moduleUpdates.map((update) => update.id));
      for (const chunk of options.plan.chunks) {
        for (const module of chunk.modules) {
          if (!expectedIds.has(module.id)) continue;
          if (updateRefs.has(module.id)) {
            throw new Error(`Planner delta targets duplicate module '${module.id}'`);
          }
          updateRefs.set(module.id, module);
        }
      }
      if (updateRefs.size !== expectedIds.size) {
        throw new Error("Planner delta targets a module absent from the canonical plan");
      }
    }
    const jsPlanIndexMs = nsToMs(process.hrtime.bigint() - jsPlanIndexStart);
    const graphVersion = computeGraphVersion(options.versionInputs);
    const graphCommitStart = process.hrtime.bigint();
    const stagedRecords = native.graphStageCanonicalMutations(
      path17.join(resolveIonifyDir(), "graph.db"),
      graphVersion,
      refreshed.graphRecords
    );
    const graphCommitMs = nsToMs(process.hrtime.bigint() - graphCommitStart);
    const jsPatchStart = process.hrtime.bigint();
    for (const update of moduleUpdates) {
      const module = updateRefs.get(update.id);
      module.hash = update.hash ?? null;
      module.runtimeDemandHash = update.runtimeDemandHash ?? null;
      module.runtimeMutationVerified = update.runtimeMutationVerified === true;
      module.runtimeLinks = update.runtimeLinks ?? [];
    }
    const jsPatchMs = nsToMs(process.hrtime.bigint() - jsPatchStart);
    profileLog(
      `canonicalPlanMutationBreakdown nativeRefresh_ms=${nativeRefreshMs.toFixed(2)} jsPlanIndex_ms=${jsPlanIndexMs.toFixed(2)} graphCommit_ms=${graphCommitMs.toFixed(2)} jsPatch_ms=${jsPatchMs.toFixed(2)}`
    );
    profileLog(
      `canonicalPlanMutation_ms=${Date.now() - refreshStart} admitted=true records=${refreshed.graphRecords.length}`
    );
    logInfo(
      `[Planner] Canonical publication plan admitted and Graph mutation staged (records=${stagedRecords})`
    );
    const affectedChunkIds = Array.from(new Set(refreshed.affectedChunkIds ?? [])).sort();
    if (affectedChunkIds.length === 0) return null;
    const canonicalChunkIds = new Set(options.plan.chunks.map((chunk) => chunk.id));
    if (affectedChunkIds.some((chunkId) => !canonicalChunkIds.has(chunkId))) return null;
    const publicationContext = "publicationContext" in refreshed && Number.isInteger(refreshed.publicationContext) && refreshed.publicationContext > 0 ? refreshed.publicationContext : null;
    return {
      plan: "plan" in refreshed ? normalizePlan(refreshed.plan) : options.plan,
      affectedChunkIds,
      publicationContext
    };
  } catch (error) {
    profileLog(`canonicalPlanMutation_ms=${Date.now() - refreshStart} admitted=false`);
    logInfo(`[Planner] Canonical publication plan mutation rejected; using normal planning (${String(error)})`);
    return null;
  }
}
function admitCssOnlyBuildPlanMutation(options) {
  if (options.consumer === "plan" || typeof native?.plannerIncrementalPublicationModules !== "function" || typeof native?.plannerPublishPublicationContext !== "function") {
    return null;
  }
  const start = Date.now();
  const stale = new Set(options.cssStaleIds);
  const staleModules = [];
  for (const chunk of options.plan.chunks) {
    for (const module of chunk.modules) {
      if (!stale.has(module.id)) continue;
      if (module.kind !== "css") return null;
      staleModules.push(module);
    }
  }
  if (new Set(staleModules.map((module) => module.id)).size !== stale.size) return null;
  let affectedChunkIds;
  try {
    const owners = native.plannerIncrementalPublicationModules(options.plan, [], Array.from(stale).sort());
    affectedChunkIds = Array.from(new Set(owners.affectedChunkIds ?? [])).sort();
  } catch (error) {
    logInfo(`[Planner] CSS-only mutation rejected; using normal planning (${String(error)})`);
    return null;
  }
  if (affectedChunkIds.length === 0) return null;
  const canonicalChunkIds = new Set(options.plan.chunks.map((chunk) => chunk.id));
  if (affectedChunkIds.some((chunkId) => !canonicalChunkIds.has(chunkId))) return null;
  let patched = 0;
  const recorded = /* @__PURE__ */ new Set();
  for (const module of staleModules) {
    const hash = options.cssSourceHashes[module.id];
    if (typeof hash !== "string" || hash.length === 0 || module.hash === hash) continue;
    module.hash = hash;
    patched += 1;
    if (recorded.has(module.id) || !native?.graphRecord) continue;
    recorded.add(module.id);
    try {
      native.graphRecord(module.id, hash, module.deps ?? [], module.dynamicDeps ?? [], module.kind, null);
    } catch {
    }
  }
  profileLog(
    `cssOnlyPlanMutation_ms=${Date.now() - start} stale=${stale.size} sourceHashesAdvanced=${patched} owners=${affectedChunkIds.length}`
  );
  logInfo(`[Planner] CSS-only mutation admitted on the published plan (stylesheets=${stale.size}, owners=${affectedChunkIds.length})`);
  return { plan: options.plan, affectedChunkIds, publicationContext: null, cssOnly: true };
}
function admitAssetOnlyBuildPlanMutation(options) {
  const workspaceRoot = resolveWorkspaceRoot(null);
  const changed = new Set(options.changedSourcePaths.map((filePath) => path17.resolve(filePath)));
  const assetModules = [];
  const matched = /* @__PURE__ */ new Set();
  const carrierChunkIds = /* @__PURE__ */ new Set();
  for (const chunk of options.plan.chunks) {
    for (const module of chunk.modules) {
      const fsPath = typeof module.fsPath === "string" && module.fsPath.length > 0 ? module.fsPath : typeof module.id === "string" && module.id.startsWith(WS_MODULE_PREFIX) ? fromWsModuleId(module.id, workspaceRoot) : null;
      if (!fsPath || !changed.has(path17.resolve(fsPath))) continue;
      if (module.kind !== "asset") return "not-asset-only";
      assetModules.push({ module, fsPath: path17.resolve(fsPath) });
      matched.add(path17.resolve(fsPath));
      carrierChunkIds.add(chunk.id);
    }
  }
  if (matched.size !== changed.size) return "not-asset-only";
  const changedAssetIds = new Set(assetModules.map(({ module }) => module.id));
  for (const chunk of options.plan.chunks) {
    for (const module of chunk.modules) {
      const imports = [...module.deps ?? [], ...module.dynamicDeps ?? []];
      if (imports.some((dep) => changedAssetIds.has(dep))) carrierChunkIds.add(chunk.id);
    }
  }
  if (options.consumer === "plan" || typeof native?.plannerIncrementalPublicationModules !== "function" || typeof native?.plannerPublishPublicationContext !== "function") {
    return null;
  }
  const start = Date.now();
  const hashes = /* @__PURE__ */ new Map();
  for (const filePath of matched) {
    try {
      hashes.set(filePath, getCacheKey(fs15.readFileSync(filePath)));
    } catch {
      return null;
    }
  }
  let affectedChunkIds;
  try {
    const owners = native.plannerIncrementalPublicationModules(options.plan, Array.from(carrierChunkIds).sort(), []);
    affectedChunkIds = Array.from(new Set(owners.affectedChunkIds ?? [])).sort();
  } catch (error) {
    logInfo(`[Planner] Asset-only mutation rejected; using normal planning (${String(error)})`);
    return null;
  }
  if (affectedChunkIds.length === 0) return null;
  const canonicalChunkIds = new Set(options.plan.chunks.map((chunk) => chunk.id));
  if (affectedChunkIds.some((chunkId) => !canonicalChunkIds.has(chunkId))) return null;
  const recorded = /* @__PURE__ */ new Set();
  for (const { module, fsPath } of assetModules) {
    const hash = hashes.get(fsPath);
    if (module.hash === hash) continue;
    module.hash = hash;
    if (recorded.has(module.id) || !native?.graphRecord) continue;
    recorded.add(module.id);
    try {
      native.graphRecord(module.id, hash, module.deps ?? [], module.dynamicDeps ?? [], module.kind, null);
    } catch {
    }
  }
  profileLog(`assetOnlyPlanMutation_ms=${Date.now() - start} assets=${matched.size} owners=${affectedChunkIds.length}`);
  logInfo(`[Planner] Asset-only mutation admitted on the published plan (assets=${matched.size}, owners=${affectedChunkIds.length})`);
  return { plan: options.plan, affectedChunkIds, publicationContext: null, assetOnly: matched.size };
}
async function writeBuildManifest(outputDir, plan, artifacts, options) {
  const filesByChunk = /* @__PURE__ */ new Map();
  for (const artifact of artifacts) {
    filesByChunk.set(artifact.id, artifact.files);
  }
  const manifest = {
    version: 3,
    entries: plan.entries,
    chunks: plan.chunks.map((chunk) => ({
      id: chunk.id,
      entry: chunk.entry,
      shared: chunk.shared,
      consumers: chunk.consumers,
      modules: chunk.modules.map((mod) => ({
        id: mod.id,
        kind: mod.kind,
        deps: mod.deps,
        dynamicDeps: mod.dynamicDeps
      })),
      files: filesByChunk.get(chunk.id) ?? { js: [], css: [], assets: [] }
    })),
    federation: options?.federation ?? void 0
  };
  const dir = path17.resolve(outputDir);
  await fs15.promises.mkdir(dir, { recursive: true });
  const file = path17.join(dir, ROUTING_MANIFEST_FILE);
  const contents = `${JSON.stringify(manifest)}
`;
  await writeTextFileIfChanged(file, contents);
  return {
    file: toPosix(path17.relative(dir, file)),
    bytes: Buffer.byteLength(contents, "utf8"),
    hash: getCacheKey(contents)
  };
}
var CSS_AT_IMPORT_RE_SRC = `@import\\s+(?:url\\(\\s*)?(['"]?)([^'")\\s]+)\\1\\s*\\)?\\s*([^;]*);`;
function makeCssSelfContained(css, fromFsPath, visited, ctx) {
  if (!fromFsPath) return css;
  const importRe = new RegExp(CSS_AT_IMPORT_RE_SRC, "gi");
  let out = "";
  let lastIndex = 0;
  let match;
  while (match = importRe.exec(css)) {
    out += rewriteCssUrls(css.slice(lastIndex, match.index), fromFsPath, ctx.rootDir, ctx.emitUrlAsset);
    out += inlineOneCssImport(match, fromFsPath, visited, ctx);
    lastIndex = match.index + match[0].length;
  }
  out += rewriteCssUrls(css.slice(lastIndex), fromFsPath, ctx.rootDir, ctx.emitUrlAsset);
  return out;
}
function inlineOneCssImport(match, fromFsPath, visited, ctx) {
  const full = match[0];
  const spec = (match[2] || "").trim();
  const mediaTail = (match[3] || "").trim();
  if (!spec) return full;
  if (/^(?:[a-z]+:)?\/\//i.test(spec) || spec.startsWith("data:")) return full;
  let target = null;
  if (spec.startsWith(".")) {
    target = path17.resolve(path17.dirname(fromFsPath), spec);
  } else {
    try {
      const r = native?.resolveModule?.(spec, fromFsPath);
      const fp = r?.fsPath ?? r?.fs_path ?? null;
      if (typeof fp === "string" && fp.toLowerCase().endsWith(".css")) target = fp;
    } catch {
    }
  }
  if (!target) return full;
  target = target.split("?")[0].split("#")[0];
  if (!fs15.existsSync(target)) return full;
  let real;
  try {
    real = fs15.realpathSync(target);
  } catch {
    real = target;
  }
  if (visited.has(real)) return "";
  visited.add(real);
  let imported;
  try {
    imported = fs15.readFileSync(target, "utf8");
  } catch {
    return full;
  }
  imported = makeCssSelfContained(imported, target, visited, ctx);
  return mediaTail ? `@media ${mediaTail} {
${imported}
}` : imported;
}
async function emitChunks(outputDir, plan, moduleOutputs, opts) {
  const emitOptions = { untrustedPreviousStats: opts?.untrustedPreviousStats === true };
  if (!native?.buildChunks) {
    logWarn("Native buildChunks binding is not available; using JS fallback emitter.");
    const rawArtifacts2 = buildJsFallbackArtifacts(plan, moduleOutputs);
    return emitChunksFromArtifacts(outputDir, plan, moduleOutputs, rawArtifacts2, void 0, emitOptions);
  }
  const start = Date.now();
  const plannerPublicationContext = opts?.nativePublicationContext;
  const nativePlan = plannerPublicationContext ? null : normalizePlan(plan);
  const nativeOptions = plannerPublicationContext ? { ...opts?.nativeOptions, plannerPublicationContext } : opts?.nativeOptions;
  const rawArtifacts = native.buildChunks(nativePlan, opts?.casRoot, opts?.versionHash, nativeOptions) ?? [];
  logInfo(`[Bundler] buildChunks completed in ${Date.now() - start}ms (native)`);
  return emitChunksFromArtifacts(outputDir, plan, moduleOutputs, rawArtifacts, opts?.incrementalBase, emitOptions);
}
function buildJsFallbackArtifacts(plan, moduleOutputs) {
  const artifacts = [];
  for (const chunk of plan.chunks) {
    const jsParts = [];
    const assets = [];
    const idToFsPath = /* @__PURE__ */ new Map();
    for (const mod of chunk.modules) {
      const fsPath = mod.fsPath;
      if (typeof fsPath === "string" && fsPath.length > 0) {
        idToFsPath.set(mod.id, fsPath);
      }
    }
    for (const mod of chunk.modules) {
      const output = moduleOutputs.get(mod.id);
      if (output?.type === "js") {
        jsParts.push(`// ${mod.id}
${output.code}`);
      }
    }
    for (const assetId of chunk.assets) {
      const assetPath = idToFsPath.get(assetId);
      if (!assetPath) continue;
      try {
        const data = fs15.readFileSync(assetPath);
        if (data.length < 4096) {
          const mime = contentTypeForAsset(path17.extname(assetPath).toLowerCase());
          const inline = `data:${mime};base64,${data.toString("base64")}`;
          jsParts.push(`// ${assetId}
export const __ionify_asset = "${inline}";`);
          continue;
        }
        const hash = crypto4.createHash("sha256").update(data).digest("hex").slice(0, 16);
        const ext = path17.extname(assetPath) || ".bin";
        const fileName = `assets/${hash}${ext}`;
        assets.push({
          source: assetPath,
          file_name: fileName
        });
      } catch {
        const fileName = path17.basename(assetPath) || "asset";
        assets.push({
          source: assetPath,
          file_name: fileName
        });
      }
    }
    const code = jsParts.length ? jsParts.join("\n\n") : `// Ionify JS fallback for ${chunk.id}
export default {};`;
    artifacts.push({
      id: chunk.id,
      file_name: `${chunk.id}.fallback.js`,
      code,
      map: null,
      assets,
      code_bytes: Buffer.byteLength(code, "utf8"),
      map_bytes: 0
    });
  }
  return artifacts;
}
function normalizeNativeArtifact(raw) {
  const id = raw.id;
  if (!id) {
    throw new Error("Native artifact missing id");
  }
  const file_name = raw.file_name ?? `${id.replace(/::/g, ".")}.native.js`;
  const code = raw.code ?? "";
  const map = raw.map ?? null;
  const code_bytes = typeof raw.code_bytes === "number" ? raw.code_bytes : Buffer.byteLength(code, "utf8");
  const map_bytes = typeof raw.map_bytes === "number" ? raw.map_bytes : map ? Buffer.byteLength(map, "utf8") : 0;
  const assets = Array.isArray(raw.assets) ? raw.assets.map((asset) => ({
    source: asset.source,
    file_name: asset.file_name ?? asset.fileName ?? path17.basename(asset.source ?? "asset")
  })) : [];
  return { id, file_name, code, map, assets, code_bytes, map_bytes };
}
var CssArtifactUnavailableError = class extends Error {
  constructor(moduleId, chunkId) {
    super(
      `[Bundler] compiled CSS artifact is unavailable for ${moduleId} in chunk ${chunkId}; the raw stylesheet source is never emitted in its place. Every stylesheet of an emitted chunk must be hydrated or compiled.`
    );
    this.moduleId = moduleId;
    this.chunkId = chunkId;
    this.name = "CssArtifactUnavailableError";
  }
  code = "IONIFY_CSS_ARTIFACT_UNAVAILABLE";
};
function compiledCssOutput(moduleOutputs, moduleId, chunkId) {
  const output = moduleOutputs.get(moduleId);
  if (!output || typeof output.code !== "string") {
    throw new CssArtifactUnavailableError(moduleId, chunkId);
  }
  return output.code;
}
async function writeFileAtomicIfDifferent(outputDir, previousStats, absPath, contents, hash) {
  const rel = toPosix(path17.relative(outputDir, absPath));
  const bytes = typeof contents === "string" ? Buffer.byteLength(contents, "utf8") : contents.length;
  const previous = previousStats?.files.get(rel);
  if (previous && previous.bytes === bytes && previous.hash === hash) {
    try {
      const stat = await fs15.promises.stat(absPath);
      if (stat.isFile() && stat.size === bytes && stat.mtimeMs <= previousStats.statsMtimeMs + 1) return false;
    } catch (err) {
      if (err?.code !== "ENOENT") throw err;
    }
  }
  try {
    const existing = await fs15.promises.readFile(absPath);
    if (getCacheKey(existing) === hash) return false;
  } catch (err) {
    if (err?.code !== "ENOENT") throw err;
  }
  await fs15.promises.mkdir(path17.dirname(absPath), { recursive: true });
  const tmp = path17.join(path17.dirname(absPath), `.${path17.basename(absPath)}.${process.pid}.${Date.now()}.ionify-tmp`);
  await fs15.promises.writeFile(tmp, contents);
  await fs15.promises.rename(tmp, absPath);
  return true;
}
var SOURCE_MAP_TRAILER_RE = /\n\/\/# sourceMappingURL=([^\s]+)$/;
var SOURCE_MAP_TRAILER_BYTES = Buffer.from("\n//# sourceMappingURL=", "utf8");
async function linkAndWriteChunkJs(input) {
  const { outputDir, plan, buildStats } = input;
  const planIds = new Set(plan.chunks.map((chunk) => chunk.id));
  const ownerOf = /* @__PURE__ */ new Map();
  for (const chunk of plan.chunks) for (const mod of chunk.modules) ownerOf.set(mod.id, chunk.id);
  const allowedTargets = /* @__PURE__ */ new Map();
  for (const chunk of plan.chunks) {
    const allowed = /* @__PURE__ */ new Set();
    for (const mod of chunk.modules) {
      for (const dep of [...mod.deps ?? [], ...mod.dynamicDeps ?? []]) {
        const owner = ownerOf.get(dep);
        if (owner && owner !== chunk.id) allowed.add(owner);
      }
    }
    allowedTargets.set(chunk.id, allowed);
  }
  const baseUrls = /* @__PURE__ */ new Map();
  for (const artifact of input.baseArtifacts) {
    const rel = artifact.files.js.find((file) => !file.endsWith(".map"));
    if (!rel || !planIds.has(artifact.id)) continue;
    if (!isHashedChunkFile(rel) && !/^chunks\/[^/]+\/[0-9a-f]{16,64}\.fallback\.js$/.test(rel)) continue;
    const name = path17.posix.basename(rel).replace(/\.(native|fallback)\.js$/, "");
    baseUrls.set(artifact.id, chunkUrl(artifact.id, name));
  }
  const reusedRel = /* @__PURE__ */ new Map();
  for (const { chunk, result } of input.reusedForLink) {
    const rel = result.files.js.find((file) => !file.endsWith(".map"));
    if (!rel || !isHashedChunkFile(rel) && !/^chunks\/[^/]+\/[0-9a-f]{16,64}\.fallback\.js$/.test(rel)) {
      throw new ChunkLinkError("IONIFY_CHUNK_LINK_BASE_UNPROVEN", `reused chunk ${chunk.id} has no content-linked file (${rel ?? "none"})`);
    }
    const name = path17.posix.basename(rel).replace(/\.(native|fallback)\.js$/, "");
    baseUrls.set(chunk.id, chunkUrl(chunk.id, name));
    reusedRel.set(chunk.id, {
      rel,
      map: result.files.js.find((file) => file.endsWith(".map")) ?? null,
      suffix: rel.endsWith(".fallback.js") ? ".fallback.js" : ".native.js"
    });
  }
  const profile = isBundleProfileEnabled();
  const linkPhaseStart = profile ? process.hrtime.bigint() : 0n;
  const inputs = [];
  for (const pending of input.pendingLink) {
    inputs.push({ id: pending.chunk.id, pre: pending.pre, mapHash: pending.map ? getCacheKey(pending.map) : null });
  }
  const knownUrls = new Set(baseUrls.values());
  const idsByLength = planIdsByLength(planIds);
  const suffixMemo = /* @__PURE__ */ new Map();
  const proven = /* @__PURE__ */ new Map();
  const reverse = /* @__PURE__ */ new Map();
  const addReverse = (from, to) => {
    if (to === from) return;
    const set = reverse.get(to);
    if (set) set.add(from);
    else reverse.set(to, /* @__PURE__ */ new Set([from]));
  };
  for (const [from, targets] of allowedTargets) for (const to of targets) addReverse(from, to);
  const seeds = new Set(input.pendingLink.map((pending) => pending.chunk.id));
  const unproven = (message) => ({ ok: false, error: new ChunkLinkError("IONIFY_CHUNK_LINK_BASE_UNPROVEN", message) });
  const proveReused = async (chunkId) => {
    const base = reusedRel.get(chunkId);
    const expected = input.baseStats?.[base.rel]?.hash;
    let bytes;
    try {
      bytes = await fs15.promises.readFile(path17.join(outputDir, base.rel));
    } catch {
      return unproven(`reused chunk file ${base.rel} is missing`);
    }
    if (typeof expected !== "string" || getCacheKey(bytes) !== expected) {
      return unproven(`reused chunk file ${base.rel} does not match its recorded hash`);
    }
    let mapHash = null;
    let trailerLength = 0;
    const trailerAt = bytes.lastIndexOf(SOURCE_MAP_TRAILER_BYTES);
    const trailer = trailerAt === -1 ? null : bytes.toString("utf8", trailerAt).match(SOURCE_MAP_TRAILER_RE);
    if (trailer) {
      if (!base.map) return unproven(`reused chunk ${base.rel} names a map that is not recorded`);
      const mapBytes = await fs15.promises.readFile(path17.join(outputDir, base.map)).catch(() => null);
      const actualMapHash = mapBytes ? getCacheKey(mapBytes) : null;
      if (!actualMapHash || actualMapHash !== input.baseStats?.[base.map]?.hash) {
        return unproven(`reused chunk map ${base.map} does not match its recorded hash`);
      }
      mapHash = actualMapHash;
      trailerLength = bytes.length - trailerAt;
    }
    return { ok: true, bytes, mapHash, trailerLength };
  };
  const reusedProofs = await Promise.all(input.reusedForLink.map(({ chunk }) => proveReused(chunk.id)));
  for (const proof of reusedProofs) if (!proof.ok) throw proof.error;
  for (const [index, { chunk }] of input.reusedForLink.entries()) {
    const { bytes, mapHash, trailerLength } = reusedProofs[index];
    proven.set(chunk.id, { bytes, mapHash, trailerLength });
    const observed = observePublishedChunkRefs(bytes, planIds, idsByLength, knownUrls, suffixMemo);
    if (observed.anomaly) seeds.add(chunk.id);
    const allowed = allowedTargets.get(chunk.id);
    for (const target of observed.targets) {
      addReverse(chunk.id, target);
      if (target !== chunk.id && !allowed?.has(target)) seeds.add(chunk.id);
    }
  }
  const affected = new Set(seeds);
  const queue = [...seeds];
  while (queue.length) {
    for (const from of reverse.get(queue.pop()) ?? []) {
      if (!affected.has(from)) {
        affected.add(from);
        queue.push(from);
      }
    }
  }
  const proofEnd = profile ? process.hrtime.bigint() : 0n;
  const fixedUrls = /* @__PURE__ */ new Map();
  let relinkCandidates = 0;
  for (const { chunk } of input.reusedForLink) {
    if (!affected.has(chunk.id)) {
      fixedUrls.set(chunk.id, baseUrls.get(chunk.id));
      continue;
    }
    relinkCandidates += 1;
    const { bytes, mapHash, trailerLength } = proven.get(chunk.id);
    const pre = delinkChunkCode(bytes.toString("utf8", 0, bytes.length - trailerLength), baseUrls);
    for (const match of pre.matchAll(HASHED_URL_RE)) {
      if (planIds.has(match[1])) {
        throw new ChunkLinkError(
          "IONIFY_CHUNK_LINK_BASE_UNPROVEN",
          `reused chunk ${chunk.id} references ${match[0]}, which no chunk of the incremental base publishes`
        );
      }
    }
    inputs.push({ id: chunk.id, pre, mapHash });
  }
  const prepEnd = profile ? process.hrtime.bigint() : 0n;
  const linked = linkChunks(inputs, { planIds, allowedTargets, fixedUrls });
  const linkEnd = profile ? process.hrtime.bigint() : 0n;
  for (const foreign of linked.foreignTokens) {
    logWarn(`[Bundler] ${foreign.chunk} holds ${foreign.token}, which names no chunk of this build; left unchanged`);
  }
  const pendingById = new Map(input.pendingLink.map((pending) => [pending.chunk.id, pending]));
  const reusedById = new Map(input.reusedForLink.map((reused) => [reused.chunk.id, reused]));
  let relinked = 0;
  for (const chunk of linked.chunks) {
    const pending = pendingById.get(chunk.id);
    const reused = reusedById.get(chunk.id);
    const suffix = pending?.suffix ?? reusedRel.get(chunk.id).suffix;
    const rel = `chunks/${chunk.id}/${chunk.name}${suffix}`;
    const base = reused ? reusedRel.get(chunk.id) : null;
    if (base && base.rel === rel) continue;
    let mapContents = pending?.map ?? null;
    if (base?.map) mapContents = await fs15.promises.readFile(path17.join(outputDir, base.map), "utf8");
    let code = chunk.code;
    const files = [];
    if (mapContents) {
      const relMap = `${rel}.map`;
      const mapHash = getCacheKey(mapContents);
      await writeFileAtomicIfDifferent(outputDir, input.previousStats, path17.join(outputDir, relMap), mapContents, mapHash);
      code = `${code}
//# sourceMappingURL=${path17.posix.basename(relMap)}`;
      buildStats[relMap] = { bytes: Buffer.byteLength(mapContents, "utf8"), hash: mapHash, emitter: "native", type: "map" };
      files.push(relMap);
    }
    const hash = getCacheKey(code);
    await writeFileAtomicIfDifferent(outputDir, input.previousStats, path17.join(outputDir, rel), code, hash);
    buildStats[rel] = { bytes: Buffer.byteLength(code, "utf8"), hash, emitter: "native", type: "js" };
    const target = (pending ?? reused).result.files;
    if (base) {
      delete buildStats[base.rel];
      if (base.map) delete buildStats[base.map];
      relinked += 1;
    }
    target.js.splice(0, target.js.length, rel, ...files);
  }
  if (profile) {
    const groups = new Set(linked.chunks.filter((chunk) => chunk.groupSize > 1).map((chunk) => chunk.group)).size;
    const ms = (a, b) => (Number(b - a) / 1e6).toFixed(1);
    const end = process.hrtime.bigint();
    console.error(
      `[BundlerProfile][link] emitted=${input.pendingLink.length} reused=${input.reusedForLink.length} relinked=${relinked} scc_groups=${groups} link_set=${relinkCandidates} fixed=${fixedUrls.size} proof_ms=${ms(linkPhaseStart, proofEnd)} prep_ms=${ms(proofEnd, prepEnd)} link_ms=${ms(prepEnd, linkEnd)} write_ms=${ms(linkEnd, end)} total_ms=${ms(linkPhaseStart, end)}`
    );
  }
}
async function emitChunksFromArtifacts(outputDir, plan, moduleOutputs, rawArtifacts, incrementalBase, emitOptions = {}) {
  const publicationProfileStart = isBundleProfileEnabled() ? process.hrtime.bigint() : 0n;
  let publicationSetupEnd = publicationProfileStart;
  let publicationReusedNs = 0n;
  let publicationChangedNs = 0n;
  let publicationReusedChunks = 0;
  let publicationChangedChunks = 0;
  const chunkDir = path17.join(outputDir, "chunks");
  await fs15.promises.mkdir(chunkDir, { recursive: true });
  const assetsDir = path17.join(outputDir, "assets");
  await fs15.promises.mkdir(assetsDir, { recursive: true });
  const previousOutputStats = emitOptions.untrustedPreviousStats ? null : loadPreviousOutputStats(outputDir);
  const enableSourceMaps = process.env.IONIFY_SOURCEMAPS === "true";
  const cssProfile = isBundleProfileEnabled() ? {
    chunksWithCss: 0,
    cssModulesVisited: 0,
    cssFsFallbackReads: 0,
    cssDedupedModules: 0,
    cssFilesWritten: 0,
    cssInputBytes: 0,
    cssOutputBytes: 0,
    nsOrder: 0n,
    nsMinify: 0n,
    nsEmit: 0n
  } : null;
  const grouped = /* @__PURE__ */ new Map();
  for (const raw of rawArtifacts) {
    const artifact = normalizeNativeArtifact(raw);
    const baseId = artifact.id.split("::")[0] ?? artifact.id;
    const bucket = grouped.get(baseId);
    if (bucket) bucket.push(artifact);
    else grouped.set(baseId, [artifact]);
  }
  const buildStats = incrementalBase ? { ...incrementalBase.stats } : {};
  delete buildStats.__cssPipelineProfile;
  const incrementalBaseById = new Map(
    (incrementalBase?.artifacts ?? []).map((artifact) => [artifact.id, artifact.files])
  );
  const verifiedResourceStableChunkIds = new Set(
    incrementalBase?.verifiedResourceStableChunkIds ?? []
  );
  const results = [];
  const cssUrlRootDir = process.env.IONIFY_PROJECT_ROOT || process.cwd();
  const emittedUrlAssets = /* @__PURE__ */ new Set();
  let cssUrlAssetSink = null;
  const cssCtx = {
    rootDir: cssUrlRootDir,
    emitUrlAsset: (absPath) => {
      try {
        if (isForbiddenFsPath(absPath) || !fs15.existsSync(absPath)) return null;
        const data = fs15.readFileSync(absPath);
        const ext = path17.extname(absPath);
        const safeBase = path17.basename(absPath, ext).replace(/[^a-zA-Z0-9._-]/g, "_") || "asset";
        const hash = getCacheKey(data).slice(0, 8);
        const fileName = `${safeBase}.${hash}${ext}`;
        if (!emittedUrlAssets.has(fileName)) {
          const destAbs = path17.join(assetsDir, fileName);
          let needWrite = true;
          try {
            if (fs15.existsSync(destAbs) && fs15.readFileSync(destAbs).equals(data)) needWrite = false;
          } catch {
          }
          if (needWrite) replaceOutputAtomicallySync(destAbs, data);
          buildStats[`assets/${fileName}`] = {
            bytes: data.length,
            hash: getCacheKey(data),
            emitter: "css-url",
            type: "asset"
          };
          emittedUrlAssets.add(fileName);
        }
        const rel = `assets/${fileName}`;
        if (cssUrlAssetSink && !cssUrlAssetSink.includes(rel)) cssUrlAssetSink.push(rel);
        return `./${fileName}`;
      } catch {
        return null;
      }
    }
  };
  if (publicationProfileStart) publicationSetupEnd = process.hrtime.bigint();
  const pendingLink = [];
  const reusedForLink = [];
  for (const chunk of plan.chunks) {
    const chunkPublicationStart = publicationProfileStart ? process.hrtime.bigint() : 0n;
    const artifacts = grouped.get(chunk.id);
    if (!artifacts || !artifacts.length) {
      const reused = incrementalBaseById.get(chunk.id);
      if (!reused) {
        throw new Error(`Native bundler did not emit artifacts for ${chunk.id}`);
      }
      const reusedResult = {
        id: chunk.id,
        files: {
          js: [...reused.js],
          css: [...reused.css],
          assets: [...reused.assets]
        }
      };
      results.push(reusedResult);
      reusedForLink.push({ chunk, result: reusedResult });
      if (publicationProfileStart) {
        publicationReusedNs += process.hrtime.bigint() - chunkPublicationStart;
        publicationReusedChunks += 1;
      }
      continue;
    }
    const replaced = incrementalBaseById.get(chunk.id);
    const reuseVerifiedResources = replaced !== void 0 && verifiedResourceStableChunkIds.has(chunk.id) && // The current emitter publishes at most one CSS artifact per chunk. An
    // unknown legacy shape fails closed to normal resource assembly.
    replaced.css.length <= 1;
    if (replaced) {
      const replacedFiles = reuseVerifiedResources ? replaced.js : [...replaced.js, ...replaced.css, ...replaced.assets];
      for (const rel of replacedFiles) {
        delete buildStats[rel];
      }
    }
    const chunkOutDir = path17.join(chunkDir, chunk.id);
    await fs15.promises.mkdir(chunkOutDir, { recursive: true });
    artifacts.sort((a, b) => {
      if (a.id === chunk.id) return -1;
      if (b.id === chunk.id) return 1;
      return a.id.localeCompare(b.id);
    });
    const jsFiles = [];
    const cssFiles = reuseVerifiedResources ? [...replaced.css] : [];
    const assetFiles = reuseVerifiedResources ? [...replaced.assets] : [];
    const assetWritten = /* @__PURE__ */ new Set();
    const idToFsPath = /* @__PURE__ */ new Map();
    for (const mod of chunk.modules) {
      const fsPath = mod.fsPath;
      if (typeof fsPath === "string" && fsPath.length > 0) {
        idToFsPath.set(mod.id, fsPath);
      }
    }
    const copyAssets = async (assets) => {
      for (const asset of assets) {
        if (!asset?.source) continue;
        const relName = asset.file_name ?? path17.basename(asset.source);
        const assetFile = path17.join(outputDir, relName);
        if (assetWritten.has(assetFile)) continue;
        try {
          const data = await fs15.promises.readFile(asset.source);
          await writeBufferFileIfChanged(assetFile, data);
          const rel = toPosix(path17.relative(outputDir, assetFile));
          buildStats[rel] = {
            bytes: data.length,
            hash: getCacheKey(data),
            emitter: "native",
            type: "asset"
          };
          assetFiles.push(rel);
          assetWritten.add(assetFile);
        } catch (err) {
          logWarn(`Failed to emit asset ${asset.source}: ${String(err)}`);
        }
      }
    };
    const cssOrderStart = cssProfile ? process.hrtime.bigint() : 0n;
    const cssOrder = reuseVerifiedResources ? [] : orderCssModules(chunk);
    if (cssProfile) {
      cssProfile.nsOrder += process.hrtime.bigint() - cssOrderStart;
      if (cssOrder.length) cssProfile.chunksWithCss += 1;
    }
    let cssFileRel = reuseVerifiedResources ? cssFiles[0] ?? null : null;
    cssUrlAssetSink = reuseVerifiedResources ? null : assetFiles;
    if (!reuseVerifiedResources && cssOrder.length) {
      const seenCss = /* @__PURE__ */ new Set();
      const cssPieces = [];
      for (const cssId of cssOrder) {
        if (cssProfile) cssProfile.cssModulesVisited += 1;
        let cssSource = compiledCssOutput(moduleOutputs, cssId, chunk.id);
        const cssPath = idToFsPath.get(cssId) ?? null;
        if (!cssSource) continue;
        cssSource = makeCssSelfContained(cssSource, cssPath, /* @__PURE__ */ new Set(), cssCtx);
        if (cssProfile) cssProfile.cssInputBytes += Buffer.byteLength(cssSource, "utf8");
        const minifyStart = cssProfile ? process.hrtime.bigint() : 0n;
        const minified = minifyCss(cssSource);
        if (cssProfile) cssProfile.nsMinify += process.hrtime.bigint() - minifyStart;
        if (!minified.length) continue;
        const key = getCacheKey(minified);
        if (seenCss.has(key)) {
          if (cssProfile) cssProfile.cssDedupedModules += 1;
          continue;
        }
        seenCss.add(key);
        cssPieces.push(minified);
      }
      if (cssPieces.length) {
        const combinedCss = cssPieces.join("\n");
        if (cssProfile) cssProfile.cssOutputBytes += Buffer.byteLength(combinedCss, "utf8");
        const cssHash = getCacheKey(combinedCss).slice(0, 8);
        const cssFileName = `assets/${chunk.id}.${cssHash}.css`;
        const cssFilePath = path17.join(outputDir, cssFileName);
        const cssFullHash = getCacheKey(combinedCss);
        const emitStart = cssProfile ? process.hrtime.bigint() : 0n;
        const cssChanged = await writeTextFileIfStatsMatch(
          outputDir,
          previousOutputStats,
          cssFilePath,
          combinedCss,
          cssFullHash
        );
        if (cssProfile) {
          cssProfile.nsEmit += process.hrtime.bigint() - emitStart;
          if (cssChanged) cssProfile.cssFilesWritten += 1;
        }
        cssFileRel = toPosix(path17.relative(outputDir, cssFilePath));
        buildStats[cssFileRel] = {
          bytes: Buffer.byteLength(combinedCss),
          hash: cssFullHash,
          emitter: "native",
          type: "css"
        };
        cssFiles.push(cssFileRel);
      }
    }
    const cssUrlAssetUrls = /* @__PURE__ */ new Map();
    for (const mod of chunk.modules) {
      if (mod.kind !== "css" || cssImportMode(mod.id) !== "url") continue;
      const cssSource = compiledCssOutput(moduleOutputs, mod.id, chunk.id);
      const cssPath = idToFsPath.get(mod.id) ?? null;
      const selfContained = minifyCss(makeCssSelfContained(cssSource, cssPath, /* @__PURE__ */ new Set(), cssCtx));
      const fileName = cssUrlAssetFileName(mod, selfContained);
      cssUrlAssetUrls.set(cssUrlAssetPlaceholder(mod.id), `/${fileName}`);
      if (reuseVerifiedResources && !assetFiles.includes(fileName)) {
        throw new Error(
          `[Bundler] chunk ${chunk.id} reuses its verified resources, but its CSS \`?url\` module ${mod.id} now names ${fileName}, which the base did not publish`
        );
      }
      if (!reuseVerifiedResources) {
        const assetFile = path17.join(outputDir, fileName);
        const assetHash = getCacheKey(selfContained);
        await writeTextFileIfStatsMatch(outputDir, previousOutputStats, assetFile, selfContained, assetHash);
        const rel = toPosix(path17.relative(outputDir, assetFile));
        buildStats[rel] = {
          bytes: Buffer.byteLength(selfContained, "utf8"),
          hash: assetHash,
          emitter: "native",
          type: "css"
        };
        if (!assetFiles.includes(rel)) assetFiles.push(rel);
      }
    }
    cssUrlAssetSink = null;
    if (artifacts.length !== 1 || artifacts[0].id !== chunk.id) {
      throw new ChunkLinkError(
        "IONIFY_CHUNK_LINK_MULTI_ARTIFACT",
        `chunk ${chunk.id} produced ${artifacts.length} JS artifact(s) (${artifacts.map((a) => a.file_name).join(", ")}); content-linked naming requires exactly one`
      );
    }
    const chunkResult = { id: chunk.id, files: { js: jsFiles, css: cssFiles, assets: assetFiles } };
    for (const artifact of artifacts) {
      const nativeFile = path17.join(chunkOutDir, `${chunk.id}.native.js`);
      let nativeCode = substituteCssUrlAssetPlaceholders(artifact.code, cssUrlAssetUrls, chunk.id);
      if (cssFileRel && !chunk.entry) {
        const absCss = path17.join(outputDir, cssFileRel);
        const relCss = toPosix(path17.relative(path17.dirname(nativeFile), absCss));
        nativeCode = `${chunkStylesheetAttachCode(relCss, isLazyPlanChunkId(chunk.id))}
${nativeCode}`;
      }
      pendingLink.push({
        chunk,
        result: chunkResult,
        pre: nativeCode,
        map: enableSourceMaps && artifact.map ? artifact.map : null,
        suffix: artifact.file_name.endsWith(".fallback.js") ? ".fallback.js" : ".native.js"
      });
      if (!reuseVerifiedResources) {
        await copyAssets(artifact.assets);
      }
    }
    results.push(chunkResult);
    if (publicationProfileStart) {
      publicationChangedNs += process.hrtime.bigint() - chunkPublicationStart;
      publicationChangedChunks += 1;
    }
  }
  await linkAndWriteChunkJs({
    outputDir,
    plan,
    pendingLink,
    reusedForLink,
    buildStats,
    baseArtifacts: incrementalBase?.artifacts ?? [],
    baseStats: incrementalBase?.stats ?? null,
    previousStats: previousOutputStats
  });
  for (const result of results) {
    for (const rel of result.files.assets) {
      if (buildStats[rel]) continue;
      try {
        const data = fs15.readFileSync(path17.join(outputDir, rel));
        buildStats[rel] = {
          bytes: data.length,
          hash: getCacheKey(data),
          emitter: emittedUrlAssets.has(path17.basename(rel)) ? "css-url" : "native",
          type: "asset"
        };
      } catch {
      }
    }
  }
  if (incrementalBase) {
    const currentFiles = /* @__PURE__ */ new Set();
    for (const result of results) {
      for (const rel of result.files.js) currentFiles.add(rel);
      for (const rel of result.files.css) currentFiles.add(rel);
      for (const rel of result.files.assets) currentFiles.add(rel);
    }
    for (const key of Object.keys(buildStats)) {
      if (key.startsWith("__") || key === "publicAssets") continue;
      if (!currentFiles.has(key)) delete buildStats[key];
    }
  }
  if (cssProfile) {
    buildStats.__cssPipelineProfile = {
      chunksWithCss: cssProfile.chunksWithCss,
      cssModulesVisited: cssProfile.cssModulesVisited,
      cssFsFallbackReads: cssProfile.cssFsFallbackReads,
      cssDedupedModules: cssProfile.cssDedupedModules,
      cssFilesWritten: cssProfile.cssFilesWritten,
      cssInputBytes: cssProfile.cssInputBytes,
      cssOutputBytes: cssProfile.cssOutputBytes,
      orderMs: nsToMs(cssProfile.nsOrder),
      minifyMs: nsToMs(cssProfile.nsMinify),
      emitMs: nsToMs(cssProfile.nsEmit)
    };
    console.error(
      `[BundlerProfile][css] chunks=${cssProfile.chunksWithCss} modules=${cssProfile.cssModulesVisited} fs_reads=${cssProfile.cssFsFallbackReads} deduped=${cssProfile.cssDedupedModules} writes=${cssProfile.cssFilesWritten} order_ms=${nsToMs(
        cssProfile.nsOrder
      ).toFixed(2)} minify_ms=${nsToMs(cssProfile.nsMinify).toFixed(2)} emit_ms=${nsToMs(
        cssProfile.nsEmit
      ).toFixed(2)} bytes_in=${cssProfile.cssInputBytes} bytes_out=${cssProfile.cssOutputBytes}`
    );
    const publicationEnd = process.hrtime.bigint();
    console.error(
      `[BundlerProfile][publication] total_ms=${nsToMs(publicationEnd - publicationProfileStart).toFixed(2)} setup_ms=${nsToMs(publicationSetupEnd - publicationProfileStart).toFixed(2)} changed_ms=${nsToMs(publicationChangedNs).toFixed(2)} changed_chunks=${publicationChangedChunks} reused_ms=${nsToMs(publicationReusedNs).toFixed(2)} reused_chunks=${publicationReusedChunks}`
    );
  }
  return { artifacts: results, stats: buildStats };
}
async function writeAssetsManifest(outputDir, artifacts) {
  const dir = path17.resolve(outputDir);
  await fs15.promises.mkdir(dir, { recursive: true });
  const file = path17.join(dir, "manifest.assets.json");
  const payload = {
    chunks: artifacts
  };
  const contents = JSON.stringify(payload, null, 2);
  await writeTextFileIfChanged(file, contents);
  return {
    file: toPosix(path17.relative(dir, file)),
    bytes: Buffer.byteLength(contents, "utf8"),
    hash: getCacheKey(contents)
  };
}

// src/core/worker/pool.ts
import { Worker } from "worker_threads";
import os from "os";
import { fileURLToPath as fileURLToPath3 } from "url";
var workerPath = fileURLToPath3(new URL("./worker.cjs", import.meta.url));
var TransformWorkerPool = class {
  workers = [];
  queue = [];
  active = /* @__PURE__ */ new Map();
  callbacks = /* @__PURE__ */ new Map();
  waiters = [];
  pendingBytes = 0;
  closed = false;
  size;
  maxQueueBytes;
  constructor(options = {}) {
    const cpuDefault = Math.max(1, os.cpus().length - 1);
    this.size = Math.max(1, options.size ?? cpuDefault);
    this.maxQueueBytes = options.maxQueueBytes;
    for (let i = 0; i < this.size; i++) {
      this.spawnWorker();
    }
  }
  spawnWorker() {
    const worker = new Worker(workerPath, { env: process.env });
    const id = worker.threadId;
    worker.on("message", (message) => {
      const item = this.active.get(id);
      if (item) {
        this.active.delete(id);
        this.pendingBytes -= item.size;
        this.resolveWaiters();
      }
      const cb = message ? this.callbacks.get(message.id) : void 0;
      if (message && cb) cb(message);
      if (message) this.callbacks.delete(message.id);
      this.dequeue(worker);
    });
    worker.on("error", (err) => {
      logWarn(`Transform worker error: ${String(err)}`);
      const item = this.active.get(id);
      if (item) {
        this.active.delete(id);
        this.queue.unshift(item);
      }
      this.spawnWorker();
    });
    worker.on("exit", (code) => {
      const item = this.active.get(id);
      if (item) {
        this.active.delete(id);
        this.queue.unshift(item);
      }
      if (!this.closed && code !== 0) {
        logWarn(`Transform worker exited unexpectedly (${code}), respawning`);
        this.spawnWorker();
      }
    });
    this.workers.push(worker);
  }
  dequeue(worker) {
    if (this.queue.length === 0) return;
    const item = this.queue.shift();
    this.active.set(worker.threadId, item);
    worker.postMessage(item.job);
  }
  resolveWaiters() {
    if (!this.maxQueueBytes) return;
    while (this.waiters.length && this.pendingBytes < this.maxQueueBytes) {
      const resolve = this.waiters.shift();
      resolve && resolve();
    }
  }
  async run(job) {
    if (this.closed) {
      throw new Error("Worker pool already closed");
    }
    const size = Buffer.byteLength(job.code, "utf8");
    if (this.maxQueueBytes) {
      while (this.pendingBytes + size > this.maxQueueBytes) {
        await new Promise((resolve) => this.waiters.push(resolve));
        await new Promise((r) => setTimeout(r, 50 + Math.random() * 100));
      }
    }
    this.pendingBytes += size;
    return new Promise((resolve) => {
      this.callbacks.set(job.id, resolve);
      const idleWorker = this.workers.find((w) => !this.active.has(w.threadId));
      const item = { job, size };
      if (idleWorker) {
        this.active.set(idleWorker.threadId, item);
        idleWorker.postMessage(job);
      } else {
        this.queue.push(item);
      }
    });
  }
  async runMany(jobs) {
    const resultMap = /* @__PURE__ */ new Map();
    await Promise.all(
      jobs.map(async (job) => {
        const res = await this.run(job);
        resultMap.set(job.id, res);
      })
    );
    return jobs.map((job) => resultMap.get(job.id));
  }
  async close() {
    this.closed = true;
    await Promise.all(this.workers.map((worker) => worker.terminate()));
    this.workers = [];
    this.queue = [];
    this.active.clear();
    this.callbacks.clear();
    this.waiters.forEach((resolve) => resolve());
    this.waiters = [];
    this.pendingBytes = 0;
  }
  async drain() {
    while (!this.closed && (this.queue.length || this.active.size)) {
      await new Promise((r) => setTimeout(r, 100));
    }
  }
};

// src/core/transform-artifact-proof.ts
import fs16 from "fs";
import path18 from "path";
var TRANSFORM_PROOF_VERSION = 1;
var TRANSFORM_PROOF_FILE = "transform.proof.json";
function proofPathOf(dir) {
  return path18.join(dir, TRANSFORM_PROOF_FILE);
}
function jsPathOf(dir) {
  return path18.join(dir, "transformed.js");
}
function mapPathOf(dir) {
  return path18.join(dir, "transformed.js.map");
}
function writeTemp(target, data) {
  const tmp = `${target}.tmp-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  fs16.writeFileSync(tmp, data);
  return tmp;
}
function writeTransformArtifact(opts) {
  fs16.mkdirSync(opts.dir, { recursive: true });
  const jsPath = jsPathOf(opts.dir);
  const mapPath = mapPathOf(opts.dir);
  const proofPath = proofPathOf(opts.dir);
  const tmpJs = writeTemp(jsPath, opts.bytes);
  const tmpMap = opts.map != null ? writeTemp(mapPath, opts.map) : null;
  const proof = {
    proofVersion: TRANSFORM_PROOF_VERSION,
    outputHash: getCacheKey(opts.bytes),
    map: opts.map != null ? { mapHash: getCacheKey(opts.map) } : { authoritativeAbsence: true },
    ...opts.identity
  };
  fs16.renameSync(tmpJs, jsPath);
  if (tmpMap) {
    fs16.renameSync(tmpMap, mapPath);
  } else if (fs16.existsSync(mapPath)) {
    fs16.rmSync(mapPath);
  }
  fs16.renameSync(writeTemp(proofPath, `${JSON.stringify(proof)}
`), proofPath);
  return proof;
}
function admitTransformArtifact(dir, exp, reads) {
  const proofPath = proofPathOf(dir);
  const jsPath = jsPathOf(dir);
  const mapPath = mapPathOf(dir);
  if (!fs16.existsSync(proofPath) || !fs16.existsSync(jsPath)) {
    return { admissible: false, reason: "missing artifact or proof" };
  }
  let proof;
  try {
    proof = JSON.parse(readStageText(reads, proofPath));
  } catch {
    return { admissible: false, reason: "malformed proof" };
  }
  if (proof.proofVersion !== TRANSFORM_PROOF_VERSION) {
    return { admissible: false, reason: "unsupported proofVersion" };
  }
  if (proof.sourceHash !== exp.sourceHash) {
    return { admissible: false, reason: "sourceHash mismatch" };
  }
  if (exp.recomputeArtifactHash(proof.sourceHash, proof.artifactKind, proof.defineHash) !== exp.artifactHash) {
    return { admissible: false, reason: "proof/location mismatch" };
  }
  if (proof.recipeConfigHash !== exp.recipeConfigHash || proof.defineHash !== exp.defineHash) {
    return { admissible: false, reason: "recipe mismatch" };
  }
  if (proof.artifactKind !== exp.artifactKind || proof.variant !== exp.variant) {
    return { admissible: false, reason: "kind/variant mismatch" };
  }
  if (hashStageText(reads, jsPath) !== proof.outputHash) {
    return { admissible: false, reason: "outputHash mismatch" };
  }
  if ("authoritativeAbsence" in proof.map) {
    if (fs16.existsSync(mapPath)) {
      return { admissible: false, reason: "unexpected map present" };
    }
  } else if (!fs16.existsSync(mapPath) || hashStageText(reads, mapPath) !== proof.map.mapHash) {
    return { admissible: false, reason: "map integrity mismatch" };
  }
  return { admissible: true, proof };
}

// src/core/utils/define-signature.ts
function stableStringify(value) {
  return JSON.stringify(value, (_key, val) => {
    if (!val || typeof val !== "object") return val;
    if (Array.isArray(val)) return val;
    const out = {};
    for (const k of Object.keys(val).sort()) {
      out[k] = val[k];
    }
    return out;
  });
}
var DEFINE_REWRITE_SEMANTICS = "define-rewrite:v3-sites";
function computeDefineSignature(defineConfig) {
  const keys = Object.keys(defineConfig).sort();
  if (keys.length === 0) return "";
  const parts = [DEFINE_REWRITE_SEMANTICS];
  for (const key of keys) {
    parts.push(`${key}=${stableStringify(defineConfig[key])}`);
  }
  return parts.join("|");
}

// src/core/define-consumption.ts
function moduleDefineHash(fired) {
  if (fired.length === 0) return "";
  return getCacheKey(`${DEFINE_REWRITE_SEMANTICS}|module-define:v2
${[...fired].sort().join("\n")}`);
}
function moduleDefineArtifactHash(baseHash, moduleDefine) {
  return moduleDefine ? getCacheKey(`${baseHash}|define:${moduleDefine}`) : baseHash;
}

// src/core/canonical-materialize.ts
function materializeCanonicalGeneration(gen, ctx) {
  const baseHash = gen.sourceHash;
  const baseLocation = transformLocationSourceHash(baseHash, isOxcDeclarationMisread(gen.modulePath ?? null));
  const baseProof = writeTransformArtifact({
    dir: getCasArtifactPath(ctx.casRoot, ctx.configHash, baseLocation),
    bytes: gen.codeA,
    map: gen.mapA ?? null,
    identity: {
      sourceHash: baseHash,
      recipeConfigHash: ctx.configHash,
      defineHash: "",
      artifactKind: "js",
      variant: "base"
    }
  });
  const result = { baseArtifactHash: baseLocation, baseProof };
  const moduleDefine = ctx.defineHash ? ctx.defineRecipe ? moduleDefineHash(requireDefineFired(gen)) : ctx.defineHash : "";
  if (moduleDefine) {
    const artifactHash = moduleDefineArtifactHash(baseLocation, moduleDefine);
    const mapB = gen.codeB === gen.codeA ? gen.mapA ?? null : null;
    result.defineProof = writeTransformArtifact({
      dir: getCasArtifactPath(ctx.casRoot, ctx.configHash, artifactHash),
      bytes: gen.codeB,
      map: mapB,
      identity: {
        sourceHash: baseHash,
        recipeConfigHash: ctx.configHash,
        defineHash: moduleDefine,
        artifactKind: "js",
        variant: "define"
      }
    });
    result.defineArtifactHash = artifactHash;
  }
  return result;
}
function requireDefineFired(gen) {
  if (!Array.isArray(gen.defineFired)) {
    throw new Error("[define] canonical generation carries no defineFired (native older than R-depdef L3); fail closed");
  }
  return gen.defineFired;
}

// src/core/workspace.ts
import fs17 from "fs";
import os2 from "os";
import path19 from "path";
import crypto5 from "crypto";
var WORKSPACE_MARKERS = [
  "pnpm-workspace.yaml",
  "turbo.json",
  "lerna.json",
  "nx.json",
  "rush.json",
  ".gitmodules"
];
var LOCKFILE_MARKERS = ["pnpm-lock.yaml", "package-lock.json", "yarn.lock", "bun.lockb"];
function realpathOrResolve2(absPath) {
  try {
    const fn = fs17.realpathSync.native;
    if (fn) return fn(absPath);
    return fs17.realpathSync(absPath);
  } catch {
    return path19.resolve(absPath);
  }
}
function fileExists(filePath) {
  try {
    return fs17.existsSync(filePath) && fs17.statSync(filePath).isFile();
  } catch {
    return false;
  }
}
function dirExists(dirPath) {
  try {
    return fs17.existsSync(dirPath) && fs17.statSync(dirPath).isDirectory();
  } catch {
    return false;
  }
}
function hasGitRootMarker(dir) {
  const dotGit = path19.join(dir, ".git");
  return fileExists(dotGit) || dirExists(dotGit);
}
function hasWorkspacesField(dir) {
  const pkgPath = path19.join(dir, "package.json");
  if (!fileExists(pkgPath)) return false;
  try {
    const raw = fs17.readFileSync(pkgPath, "utf8");
    const parsed = JSON.parse(raw);
    const ws = parsed?.workspaces;
    if (Array.isArray(ws) && ws.length > 0) return true;
    if (ws && typeof ws === "object") return true;
  } catch {
    return false;
  }
  return false;
}
function findUp(startDir, predicate) {
  let current = path19.resolve(startDir);
  for (let i = 0; i < 50; i++) {
    const markers = predicate(current);
    if (markers && markers.length) return { dir: current, markers };
    const parent = path19.dirname(current);
    if (!parent || parent === current) break;
    current = parent;
  }
  return null;
}
function findNearestPackageRoot(startDir) {
  const found = findUp(startDir, (dir) => fileExists(path19.join(dir, "package.json")) ? ["package.json"] : null);
  return found?.dir ?? null;
}
function detectWorkspaceRoot(projectRoot) {
  const explicit = findUp(projectRoot, (dir) => {
    const markers = [];
    for (const name of WORKSPACE_MARKERS) {
      if (fileExists(path19.join(dir, name))) markers.push(name);
    }
    if (hasWorkspacesField(dir)) markers.push("package.json#workspaces");
    for (const name of LOCKFILE_MARKERS) {
      if (fileExists(path19.join(dir, name))) markers.push(name);
    }
    return markers.length ? markers : null;
  });
  if (explicit) return explicit;
  const git = findUp(projectRoot, (dir) => hasGitRootMarker(dir) ? [".git"] : null);
  if (git) return git;
  return { dir: projectRoot, markers: [] };
}
function readGitSubmoduleRoots(workspaceRoot) {
  const gitmodulesPath = path19.join(workspaceRoot, ".gitmodules");
  if (!fileExists(gitmodulesPath)) return [];
  let text;
  try {
    text = fs17.readFileSync(gitmodulesPath, "utf8");
  } catch {
    return [];
  }
  const roots = [];
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*path\s*=\s*(.+)\s*$/);
    if (!m) continue;
    const raw = m[1] ? String(m[1]).trim() : "";
    if (!raw) continue;
    const abs = path19.resolve(workspaceRoot, raw);
    const normalizedWs = realpathOrResolve2(workspaceRoot);
    const normalizedAbs = realpathOrResolve2(abs);
    if (normalizedAbs === normalizedWs || normalizedAbs.startsWith(normalizedWs + path19.sep)) {
      roots.push(abs);
    }
  }
  return Array.from(new Set(roots.map((p) => realpathOrResolve2(p)))).sort();
}
function computeWorkspaceId(workspaceRoot) {
  const hash = crypto5.createHash("sha256");
  hash.update("ionify:workspace:v1\n");
  const identityFiles = [
    "package.json",
    "pnpm-workspace.yaml",
    "turbo.json",
    "lerna.json",
    "nx.json",
    "rush.json",
    ".gitmodules"
  ];
  for (const name of identityFiles) {
    const p = path19.join(workspaceRoot, name);
    if (!fileExists(p)) continue;
    try {
      hash.update(name);
      hash.update("\0");
      hash.update(fs17.readFileSync(p));
      hash.update("\0");
    } catch {
    }
  }
  return hash.digest("hex").slice(0, 12);
}
function computeProjectId(workspaceRoot, projectRoot) {
  const rel = path19.relative(workspaceRoot, projectRoot).split(path19.sep).join("/");
  const normalizedRel = rel && rel !== "." ? rel : "root";
  const hash = crypto5.createHash("sha256").update(`ionify:project:v1:${normalizedRel}`).digest("hex");
  return { id: hash.slice(0, 10), rel: normalizedRel };
}
function uniqueRoots(roots) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const r of roots) {
    const normalized = realpathOrResolve2(path19.resolve(r));
    if (seen.has(normalized)) continue;
    seen.add(normalized);
    out.push(normalized);
  }
  return out;
}
var STATE_ROOT_MARKER = "state-root.v1.json";
var PATH_BOUND_STATE_ENTRIES = [
  "graph.db",
  "graph.json",
  "graph-mutations-v2",
  "build",
  "source-freshness.v1.json",
  "production-publication",
  "production-readiness",
  "css-demand",
  "deps",
  "route-hints.v1.json",
  "startup-observations.v1.json",
  "startup-policy.v1.json",
  CONFIG_EFFECTS_STATE_ENTRY
];
var PATH_BOUND_CAS_ENTRY = "plan-v3";
var USER_LEVEL_PROTECTED_ENTRIES = ["global"];
function canonicalPath(p) {
  return realpathOrResolve2(path19.resolve(p));
}
function samePath(a, b) {
  return process.platform === "win32" ? a.toLowerCase() === b.toLowerCase() : a === b;
}
function isWithin2(child, parent) {
  const rel = path19.relative(parent, child);
  return rel === "" || !rel.startsWith("..") && !path19.isAbsolute(rel);
}
function removeOwnedEntry(entryPath) {
  let stat;
  try {
    stat = fs17.lstatSync(entryPath);
  } catch {
    return false;
  }
  if (stat.isSymbolicLink() || !stat.isDirectory()) {
    fs17.unlinkSync(entryPath);
  } else {
    fs17.rmSync(entryPath, { recursive: true, force: true });
  }
  return true;
}
function workspaceStateBoundElsewhere(workspace) {
  let raw;
  try {
    raw = fs17.readFileSync(path19.join(workspace.ionifyDir, STATE_ROOT_MARKER), "utf8");
  } catch {
    return null;
  }
  try {
    const parsed = JSON.parse(raw);
    if (parsed?.version === 1 && typeof parsed.workspaceRoot === "string") {
      return samePath(parsed.workspaceRoot, canonicalPath(workspace.workspaceRoot)) ? null : parsed.workspaceRoot;
    }
  } catch {
  }
  return "(an unreadable state-root marker)";
}
function admitWorkspaceStateDir(workspace) {
  const { ionifyDir } = workspace;
  const workspaceRoot = canonicalPath(workspace.workspaceRoot);
  fs17.mkdirSync(ionifyDir, { recursive: true });
  const markerPath = path19.join(ionifyDir, STATE_ROOT_MARKER);
  const writeMarker = () => {
    const tmp = `${markerPath}.${process.pid}.tmp`;
    fs17.writeFileSync(tmp, JSON.stringify({ version: 1, workspaceRoot }), "utf8");
    fs17.renameSync(tmp, markerPath);
  };
  let raw;
  try {
    raw = fs17.readFileSync(markerPath, "utf8");
  } catch {
    writeMarker();
    return { status: "adopted" };
  }
  let previousRoot = null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed?.version === 1 && typeof parsed.workspaceRoot === "string") {
      previousRoot = parsed.workspaceRoot;
    }
  } catch {
  }
  if (previousRoot !== null && samePath(previousRoot, workspaceRoot)) {
    return { status: "current" };
  }
  const stateDir = canonicalPath(ionifyDir);
  const userStateDir = canonicalPath(path19.join(os2.homedir(), ".ionify"));
  for (const protectedEntry of USER_LEVEL_PROTECTED_ENTRIES) {
    const protectedDir = canonicalPath(path19.join(userStateDir, protectedEntry));
    if (isWithin2(stateDir, protectedDir)) {
      throw new Error(
        `[Ionify] Refusing to admit ${ionifyDir}: it resolves into protected user-level state (${protectedDir}).`
      );
    }
  }
  const removed = [];
  for (const entry of PATH_BOUND_STATE_ENTRIES) {
    if (removeOwnedEntry(path19.join(stateDir, entry))) removed.push(entry);
  }
  const casDir = path19.join(stateDir, "cas");
  let casVersions = [];
  try {
    if (fs17.lstatSync(casDir).isDirectory()) casVersions = fs17.readdirSync(casDir);
  } catch {
    casVersions = [];
  }
  for (const version of casVersions) {
    const versionDir = path19.join(casDir, version);
    try {
      if (!fs17.lstatSync(versionDir).isDirectory()) continue;
    } catch {
      continue;
    }
    if (removeOwnedEntry(path19.join(versionDir, PATH_BOUND_CAS_ENTRY))) {
      removed.push(`cas/${version}/${PATH_BOUND_CAS_ENTRY}`);
    }
  }
  writeMarker();
  return { status: "discarded", previousRoot, removed };
}
function resolveWorkspace(startDir, opts = {}) {
  const startAbs = realpathOrResolve2(path19.resolve(startDir));
  const projectRoot = opts.projectRootOverride ? realpathOrResolve2(path19.resolve(opts.projectRootOverride)) : realpathOrResolve2(findNearestPackageRoot(startAbs) ?? startAbs);
  const ws = detectWorkspaceRoot(projectRoot);
  const workspaceRoot = realpathOrResolve2(ws.dir);
  const ionifyDir = path19.join(workspaceRoot, ".ionify");
  const submoduleRoots = readGitSubmoduleRoots(workspaceRoot);
  const markers = ws.markers;
  const workspaceId = computeWorkspaceId(workspaceRoot);
  const { id: projectId, rel: projectRelPath } = computeProjectId(workspaceRoot, projectRoot);
  const allowedRoots = uniqueRoots([workspaceRoot, projectRoot, ...submoduleRoots]);
  return {
    projectRoot,
    workspaceRoot,
    ionifyDir,
    workspaceId,
    projectId,
    projectRelPath,
    markers,
    submoduleRoots,
    allowedRoots
  };
}

// src/core/css-jobs.ts
function cloneWorkerSafe(value) {
  if (value == null) return void 0;
  try {
    return JSON.parse(JSON.stringify(value));
  } catch {
    return void 0;
  }
}
async function executeCssJobs(jobs, cssOptions, options = {}) {
  if (jobs.length === 0) return [];
  const modulesOptions = cssOptions?.modules;
  const preprocessorOptions = cssOptions?.preprocessorOptions;
  if (containsCallable(modulesOptions) || containsCallable(preprocessorOptions)) {
    const results = [];
    for (const job of jobs) {
      const compiled = await compileCss({
        code: job.code,
        filePath: job.filePath,
        rootDir: job.rootDir ?? process.env.IONIFY_PROJECT_ROOT ?? process.cwd(),
        // Same module rule as the worker producer.
        modules: typeof job.cssModules === "boolean" ? job.cssModules : /\.module\.(css|scss|sass|less|styl)$/i.test(job.filePath),
        modulesOptions,
        preprocessorOptions,
        tailwindContentAuthority: Array.isArray(job.cssDemandGraphFiles) ? { mode: "graph", files: job.cssDemandGraphFiles, virtual: job.cssDemandVirtualContent ?? null } : { mode: "config-globs" }
      });
      results.push({
        id: job.id,
        filePath: job.filePath,
        code: compiled.css,
        type: "css",
        tokens: compiled.tokens ?? null,
        deps: compiled.deps.map((dep) => dep.filePath),
        urlDeps: compiled.urlDeps.map((dep) => dep.filePath),
        pipelineHash: compiled.pipelineHash,
        tailwindGraphContent: compiled.tailwindGraphContent ?? null,
        dirDeps: compiled.dirDeps ?? null,
        cssProfile: compiled.profile
      });
    }
    return results;
  }
  const pool = new TransformWorkerPool({ size: options.workers });
  try {
    return await pool.runMany(
      jobs.map((job) => ({
        ...job,
        cssModulesOptions: cloneWorkerSafe(modulesOptions),
        cssPreprocessorOptions: cloneWorkerSafe(preprocessorOptions)
      }))
    );
  } finally {
    await pool.close();
  }
}

// src/core/output-retention.ts
import fs18 from "fs";
import path20 from "path";
import crypto6 from "crypto";
var ROOTS_KEY = "__roots";
var RETAINED_OUTPUTS_KEY = "__retainedOutputs";
var RETAINED_OUTPUTS_VERSION = 2;
var OUTPUT_REFS_KEY = "__outputRefs";
var OUTPUT_REFS_VERSION = 1;
var TEXT_EXTENSIONS = /* @__PURE__ */ new Set([".js", ".mjs", ".cjs", ".css", ".html", ".htm", ".json", ".svg", ".webmanifest", ".xml", ".txt", ".map"]);
var FILENAME_TOKEN_RE = /[A-Za-z0-9_@-][A-Za-z0-9_.@-]*\.[A-Za-z0-9]{1,12}/g;
var REGULAR_BASENAME_RE = /^[A-Za-z0-9_@-][A-Za-z0-9_.@-]*\.[A-Za-z0-9]{1,12}$/;
var SHAPED_TOKEN_RE = /[0-9a-f]{8}/;
var OUTPUT_REFS_GRAMMAR = crypto6.createHash("sha256").update(
  `ionify.output-refs.grammar.v1\0${FILENAME_TOKEN_RE.source}\0${REGULAR_BASENAME_RE.source}\0${SHAPED_TOKEN_RE.source}\0${[...TEXT_EXTENSIONS].sort().join(",")}\0latin1-tokens;irregular:raw|encodeURI|encodeURIComponent`,
  "utf8"
).digest("hex").slice(0, 32);
var isAlnumCode = (c) => c >= 48 && c <= 57 || c >= 65 && c <= 90 || c >= 97 && c <= 122;
var isNameCode = (c) => isAlnumCode(c) || c === 95 || c === 64 || c === 45 || c === 46;
function forEachFilenameToken(text, visit) {
  const n = text.length;
  let i = 0;
  while (i < n) {
    if (!isNameCode(text.charCodeAt(i))) {
      i += 1;
      continue;
    }
    const runStart = i;
    while (i < n && isNameCode(text.charCodeAt(i))) i += 1;
    const runEnd = i;
    let start = runStart;
    while (start < runEnd && text.charCodeAt(start) === 46) start += 1;
    if (start >= runEnd) continue;
    let dot = -1;
    for (let p = runEnd - 2; p > start; p -= 1) {
      if (text.charCodeAt(p) === 46 && isAlnumCode(text.charCodeAt(p + 1))) {
        dot = p;
        break;
      }
    }
    if (dot < 0) continue;
    const limit = Math.min(runEnd, dot + 13);
    let end = dot + 1;
    while (end < limit && isAlnumCode(text.charCodeAt(end))) end += 1;
    visit(text.slice(start, end));
  }
}
function isSafeOutputRel(rel) {
  return rel.length > 0 && !path20.isAbsolute(rel) && !rel.includes("\\") && !rel.includes("\0") && !rel.split("/").includes("..");
}
function listedOutputs(stats) {
  const out = /* @__PURE__ */ new Map();
  for (const [rel, entry] of Object.entries(stats)) {
    if (rel.startsWith("__") || rel === "publicAssets") continue;
    const hash = entry?.hash;
    const bytes = entry?.bytes;
    if (typeof hash !== "string" || !hash || !isSafeOutputRel(rel)) continue;
    out.set(rel, { bytes: typeof bytes === "number" ? bytes : 0, hash });
  }
  return out;
}
function publicOutputs(stats) {
  const out = /* @__PURE__ */ new Map();
  const list = Array.isArray(stats.publicAssets) ? stats.publicAssets : [];
  for (const entry of list) {
    if (typeof entry?.file !== "string" || typeof entry?.hash !== "string" || !isSafeOutputRel(entry.file)) continue;
    out.set(entry.file, { bytes: typeof entry.bytes === "number" ? entry.bytes : 0, hash: entry.hash });
  }
  return out;
}
function statsRoots(stats) {
  const out = /* @__PURE__ */ new Map();
  const roots = stats?.[ROOTS_KEY];
  if (!roots || typeof roots !== "object" || Array.isArray(roots)) return out;
  for (const [rel, hash] of Object.entries(roots)) {
    if (typeof hash === "string" && isSafeOutputRel(rel)) out.set(rel, hash);
  }
  return out;
}
function generationId(listed) {
  const lines = [...listed].map(([rel, proof]) => `${rel}\0${proof.hash}`).sort();
  return crypto6.createHash("sha256").update(`ionify.output-generation.v1
${lines.join("\n")}`, "utf8").digest("hex");
}
function readVerified(outDirAbs, rel, hash) {
  try {
    const bytes = fs18.readFileSync(path20.join(outDirAbs, ...rel.split("/")));
    return getCacheKey(bytes) === hash ? bytes : null;
  } catch {
    return null;
  }
}
var isTextOutput = (rel) => TEXT_EXTENSIONS.has(path20.posix.extname(rel).toLowerCase());
function candidateNames(candidates) {
  const byBasename = /* @__PURE__ */ new Map();
  const irregularByBase = /* @__PURE__ */ new Map();
  const tracked = /* @__PURE__ */ new Set();
  for (const rel of candidates) {
    const base = path20.posix.basename(rel);
    if (REGULAR_BASENAME_RE.test(base)) {
      const list = byBasename.get(base);
      if (list) list.push(rel);
      else byBasename.set(base, [rel]);
      if (!SHAPED_TOKEN_RE.test(base)) tracked.add(base);
    } else {
      const entry = irregularByBase.get(base);
      if (entry) entry.rels.push(rel);
      else {
        const needles = /* @__PURE__ */ new Set([base, encodeURI(base), encodeURIComponent(base)]);
        irregularByBase.set(base, { rels: [rel], needles: [...needles].map((n) => Buffer.from(n, "utf8")) });
      }
      tracked.add(base);
    }
  }
  return { byBasename, irregularByBase, tracked };
}
var isSubset = (a, b) => {
  if (a.size > b.size) return false;
  for (const x of a) if (!b.has(x)) return false;
  return true;
};
function computeReachableClosure(outDirAbs, candidates, roots, refs, counters) {
  const names = candidateNames(candidates.keys());
  let facts = refs ?? null;
  if (counters) counters.refs = facts ? "used" : "absent";
  if (facts && !isSubset(names.tracked, facts.tracked)) {
    facts = null;
    if (counters) counters.refs = "rejected";
  }
  const reached = /* @__PURE__ */ new Set();
  const queue = [...roots.values()];
  for (const rel of roots.keys()) if (candidates.has(rel)) reached.add(rel);
  const reach = (rel) => {
    if (reached.has(rel)) return;
    reached.add(rel);
    if (!isTextOutput(rel)) return;
    const hash = candidates.get(rel).hash;
    const fact = facts?.files.get(rel);
    if (fact && fact.h === hash) {
      if (counters) counters.fromRecords += 1;
      queue.push(fact);
      return;
    }
    const bytes = readVerified(outDirAbs, rel, hash);
    if (bytes) {
      if (counters) {
        counters.scanned += 1;
        counters.scannedBytes += bytes.length;
      }
      queue.push(bytes);
    }
  };
  while (queue.length) {
    const item = queue.pop();
    if (Buffer.isBuffer(item)) {
      forEachFilenameToken(item.toString("latin1"), (token) => {
        for (const rel of names.byBasename.get(token) ?? []) reach(rel);
      });
      for (const entry of names.irregularByBase.values()) {
        if (entry.rels.every((rel) => reached.has(rel))) continue;
        if (entry.needles.some((needle) => item.includes(needle))) for (const rel of entry.rels) reach(rel);
      }
    } else {
      for (const token of item.r) for (const rel of names.byBasename.get(token) ?? []) reach(rel);
      for (const base of item.i) for (const rel of names.irregularByBase.get(base)?.rels ?? []) reach(rel);
    }
  }
  if (counters) counters.reached = reached.size;
  return reached;
}
function newClosureCounters() {
  return { refs: "absent", reached: 0, fromRecords: 0, scanned: 0, scannedBytes: 0 };
}
function readOutputRefs(stats) {
  const raw = stats?.[OUTPUT_REFS_KEY];
  if (!raw || typeof raw !== "object" || raw.v !== OUTPUT_REFS_VERSION || raw.grammar !== OUTPUT_REFS_GRAMMAR) return null;
  if (!Array.isArray(raw.tracked) || !raw.files || typeof raw.files !== "object" || Array.isArray(raw.files)) return null;
  if (!raw.tracked.every((n) => typeof n === "string")) return null;
  const files = /* @__PURE__ */ new Map();
  for (const [rel, rec] of Object.entries(raw.files)) {
    if (!isSafeOutputRel(rel) || typeof rec?.h !== "string" || !rec.h || typeof rec.r !== "string") continue;
    if (rec.i !== void 0 && !(Array.isArray(rec.i) && rec.i.every((n) => typeof n === "string"))) continue;
    files.set(rel, { h: rec.h, r: rec.r ? rec.r.split(" ") : [], i: rec.i ?? [] });
  }
  return { tracked: new Set(raw.tracked), files };
}
function recordOutputReferences(input) {
  const names = candidateNames(input.candidates.keys());
  const regular = names.byBasename;
  const previousByHash = /* @__PURE__ */ new Map();
  if (input.previous && isSubset(names.tracked, input.previous.tracked)) {
    for (const rec of input.previous.files.values()) previousByHash.set(rec.h, rec);
  }
  const out = {
    value: { v: OUTPUT_REFS_VERSION, grammar: OUTPUT_REFS_GRAMMAR, tracked: [...names.tracked].sort(), files: {} },
    reused: 0,
    scanned: 0,
    scannedBytes: 0,
    unverified: 0
  };
  const keep = (token) => regular.has(token) || SHAPED_TOKEN_RE.test(token);
  for (const rel of [...input.candidates.keys()].sort()) {
    if (input.roots.has(rel) || !isTextOutput(rel)) continue;
    const hash = input.candidates.get(rel).hash;
    let r;
    let i;
    const prev = previousByHash.get(hash);
    if (prev) {
      r = prev.r.filter(keep);
      i = prev.i.filter((base) => names.irregularByBase.has(base));
      out.reused += 1;
    } else {
      const bytes = readVerified(input.outDirAbs, rel, hash);
      if (!bytes) {
        out.unverified += 1;
        continue;
      }
      out.scanned += 1;
      out.scannedBytes += bytes.length;
      const tokens = /* @__PURE__ */ new Set();
      forEachFilenameToken(bytes.toString("latin1"), (token) => {
        if (keep(token)) tokens.add(token);
      });
      r = [...tokens].sort();
      i = [];
      for (const [base, entry] of names.irregularByBase) if (entry.needles.some((needle) => bytes.includes(needle))) i.push(base);
      i.sort();
    }
    out.value.files[rel] = i.length ? { h: hash, r: r.join(" "), i } : { h: hash, r: r.join(" ") };
  }
  return out;
}
function refreshOutputReferencesForPublicView(outDirAbs, stats) {
  const facts = readOutputRefs(stats);
  const candidates = new Map([...listedOutputs(stats), ...publicOutputs(stats)]);
  if (!facts || !isSubset(candidateNames(candidates.keys()).tracked, facts.tracked)) {
    delete stats[OUTPUT_REFS_KEY];
    return { action: "removed", recording: null };
  }
  const recording = recordOutputReferences({ outDirAbs, candidates, roots: new Set(statsRoots(stats).keys()), previous: facts });
  stats[OUTPUT_REFS_KEY] = recording.value;
  return { action: "recorded", recording };
}
function parseProofMap(raw) {
  const files = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return files;
  for (const [rel, proof] of Object.entries(raw)) {
    if (isSafeOutputRel(rel) && typeof proof?.hash === "string" && proof.hash) {
      files[rel] = { bytes: typeof proof.bytes === "number" ? proof.bytes : 0, hash: proof.hash };
    }
  }
  return files;
}
function readRetainedRecord(stats) {
  const raw = stats?.[RETAINED_OUTPUTS_KEY];
  const record = { v: 2, generations: [] };
  if (raw?.v !== RETAINED_OUTPUTS_VERSION || !Array.isArray(raw.generations)) return record;
  for (const g of raw.generations) {
    if (typeof g?.gen !== "string" || !g.gen) continue;
    record.generations.push({
      gen: g.gen,
      kind: g.kind === "legacy" ? "legacy" : "hashed",
      unclosable: g.unclosable === true,
      supersededAt: typeof g.supersededAt === "string" ? g.supersededAt : "",
      roots: Array.isArray(g.roots) ? g.roots.filter((r) => typeof r === "string" && isSafeOutputRel(r)) : [],
      files: parseProofMap(g.files)
    });
  }
  const unreachable = parseProofMap(raw.unreachable);
  if (Object.keys(unreachable).length) record.unreachable = unreachable;
  if (typeof raw.lastWarningBytes === "number" && raw.lastWarningBytes >= 0) record.lastWarningBytes = raw.lastWarningBytes;
  return record;
}
function snapshotPreviousGeneration(outDirAbs, evidence) {
  if (!evidence) return null;
  if (evidence.outDir && path20.resolve(evidence.outDir) !== path20.resolve(outDirAbs)) return null;
  const t0 = performance.now();
  let statsBytes;
  try {
    statsBytes = fs18.readFileSync(path20.join(outDirAbs, "build.stats.json"));
  } catch {
    return null;
  }
  const statsHash = getCacheKey(statsBytes);
  const proving = [evidence.buildStatsHash, evidence.supersededBuildStatsHash, evidence.pendingBuildStatsHash];
  if (!proving.some((hash) => typeof hash === "string" && hash.length > 0 && hash === statsHash)) return null;
  let stats;
  try {
    stats = JSON.parse(statsBytes.toString("utf8"));
  } catch {
    return null;
  }
  const listed = listedOutputs(stats);
  const publicFiles = publicOutputs(stats);
  const legacy = [...listed.keys()].some(isLegacyChunkFile);
  const t1 = performance.now();
  const rootHashes = stats[ROOTS_KEY];
  let roots = null;
  if (rootHashes && typeof rootHashes === "object" && !Array.isArray(rootHashes)) {
    roots = /* @__PURE__ */ new Map();
    for (const [rel, hash] of Object.entries(rootHashes)) {
      if (typeof hash !== "string" || !isSafeOutputRel(rel)) {
        roots = null;
        break;
      }
      const bytes = readVerified(outDirAbs, rel, hash);
      if (!bytes) {
        roots = null;
        break;
      }
      roots.set(rel, bytes);
    }
    if (roots && roots.size === 0) roots = null;
  }
  const t2 = performance.now();
  const candidates = new Map([...listed, ...publicFiles]);
  const refs = readOutputRefs(stats);
  const closureCounters = newClosureCounters();
  const closure = roots ? computeReachableClosure(outDirAbs, candidates, roots, refs, closureCounters) : null;
  if (stats[OUTPUT_REFS_KEY] !== void 0 && !refs) closureCounters.refs = "rejected";
  const t3 = performance.now();
  const carried = readRetainedRecord(stats);
  const present = (rel) => {
    try {
      return fs18.statSync(path20.join(outDirAbs, ...rel.split("/"))).isFile();
    } catch {
      return false;
    }
  };
  carried.generations = carried.generations.map((g) => ({ ...g, files: Object.fromEntries(Object.entries(g.files).filter(([rel]) => present(rel))) })).filter((g) => Object.keys(g.files).length > 0);
  if (carried.unreachable) {
    carried.unreachable = Object.fromEntries(Object.entries(carried.unreachable).filter(([rel]) => present(rel)));
  }
  const t4 = performance.now();
  return {
    statsHash,
    gen: generationId(listed),
    listed,
    publicFiles,
    unclosable: closure === null,
    roots: roots ? [...roots.keys()].sort() : [],
    closure,
    carried: carried.generations,
    carriedUnreachable: new Map(Object.entries(carried.unreachable ?? {})),
    lastWarningBytes: carried.lastWarningBytes ?? null,
    legacy,
    refs,
    closureCounters,
    split: { statsMs: t1 - t0, rootsMs: t2 - t1, closureMs: t3 - t2, retainedPresenceMs: t4 - t3 }
  };
}
function retainedOutputPaths(stats) {
  const out = /* @__PURE__ */ new Set();
  for (const g of readRetainedRecord(stats).generations) for (const rel of Object.keys(g.files)) out.add(rel);
  return out;
}
function planRetention(input) {
  const { snapshot } = input;
  if (!snapshot) {
    return { record: { v: 2, generations: [] }, retainedPaths: /* @__PURE__ */ new Set(), relinquish: [] };
  }
  const currentGen = generationId(input.currentListed);
  const generations = [];
  if (snapshot.gen !== currentGen) {
    const files = {};
    const source = snapshot.closure ?? /* @__PURE__ */ new Set([...snapshot.listed.keys(), ...snapshot.publicFiles.keys()]);
    for (const rel of [...source].sort()) {
      const proof = snapshot.listed.get(rel) ?? snapshot.publicFiles.get(rel);
      if (proof) files[rel] = proof;
    }
    generations.push({
      gen: snapshot.gen,
      kind: snapshot.legacy ? "legacy" : "hashed",
      unclosable: snapshot.unclosable,
      supersededAt: input.now,
      roots: snapshot.roots,
      files
    });
  }
  for (const carried of snapshot.carried) {
    if (carried.gen === currentGen) continue;
    const existing = generations.find((g) => g.gen === carried.gen);
    if (existing) {
      if (carried.supersededAt > existing.supersededAt) existing.supersededAt = carried.supersededAt;
      continue;
    }
    generations.push(carried);
  }
  const retainedPaths = /* @__PURE__ */ new Set();
  for (const g of generations) for (const rel of Object.keys(g.files)) retainedPaths.add(rel);
  const relinquish = /* @__PURE__ */ new Map();
  for (const [rel, proof] of [...snapshot.listed, ...snapshot.carriedUnreachable]) {
    if (input.currentListed.has(rel) || retainedPaths.has(rel) || relinquish.has(rel)) continue;
    relinquish.set(rel, { rel, hash: proof.hash, bytes: proof.bytes });
  }
  const record = { v: 2, generations };
  if (snapshot.lastWarningBytes !== null) record.lastWarningBytes = snapshot.lastWarningBytes;
  return {
    record,
    retainedPaths,
    relinquish: [...relinquish.values()].sort((a, b) => a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0)
  };
}
function accountRetention(record, currentListed, outDirAbs, currentPaths) {
  const isCurrent = (rel) => currentListed.has(rel) || !!currentPaths?.has(rel);
  const unique = /* @__PURE__ */ new Map();
  const perGeneration = [];
  for (const g of record.generations) {
    let files = 0;
    let bytes2 = 0;
    for (const [rel, proof] of Object.entries(g.files)) {
      if (isCurrent(rel)) continue;
      files += 1;
      bytes2 += proof.bytes;
      unique.set(rel, proof.bytes);
    }
    perGeneration.push({ gen: g.gen, supersededAt: g.supersededAt, kind: g.kind, unclosable: g.unclosable, files, bytes: bytes2 });
  }
  let currentBytes = 0;
  for (const proof of currentListed.values()) currentBytes += proof.bytes;
  let bytes = 0;
  for (const value of unique.values()) bytes += value;
  let sidecarBytes = 0;
  if (outDirAbs) {
    for (const rel of unique.keys()) {
      for (const suffix of [".br", ".gz"]) {
        try {
          sidecarBytes += fs18.statSync(path20.join(outDirAbs, ...rel.split("/")) + suffix).size;
        } catch {
        }
      }
    }
  }
  const last = record.lastWarningBytes;
  const warn = record.generations.length > 0 && (bytes > 2 * Math.max(1, currentBytes) || typeof last === "number" && last > 0 && bytes > 1.5 * last);
  return { generations: record.generations.length, files: unique.size, bytes, sidecarBytes, currentBytes, perGeneration, warn };
}
function relinquishUnreachable(input) {
  const outDirAbs = path20.resolve(input.outDirAbs);
  const outcome = { removed: [], sidecars: [], changed: [], failed: /* @__PURE__ */ new Map() };
  const touchedDirs = /* @__PURE__ */ new Set();
  for (const candidate of input.candidates) {
    if (!isSafeOutputRel(candidate.rel) || input.isProtected(candidate.rel)) continue;
    const abs = path20.join(outDirAbs, ...candidate.rel.split("/"));
    if (!isInside(outDirAbs, abs) || abs === outDirAbs || isInside(input.ionifyDir, abs)) continue;
    let bytes = null;
    try {
      bytes = fs18.lstatSync(abs).isFile() ? fs18.readFileSync(abs) : null;
    } catch {
      bytes = null;
    }
    if (bytes && getCacheKey(bytes) === candidate.hash) {
      try {
        fs18.unlinkSync(abs);
        outcome.removed.push(candidate.rel);
        touchedDirs.add(path20.dirname(abs));
      } catch {
        outcome.failed.set(candidate.rel, { bytes: candidate.bytes, hash: candidate.hash });
        continue;
      }
    } else if (bytes) {
      outcome.changed.push(candidate.rel);
    }
    for (const sidecar of input.removeOwnedSidecars(abs, candidate.hash)) {
      outcome.sidecars.push(path20.relative(outDirAbs, sidecar).split(path20.sep).join("/"));
      touchedDirs.add(path20.dirname(abs));
    }
  }
  for (const dir of [...touchedDirs].sort((a, b) => b.length - a.length)) {
    if (dir === outDirAbs || !isInside(outDirAbs, dir) || isInside(input.ionifyDir, dir)) continue;
    try {
      fs18.rmdirSync(dir);
    } catch {
    }
  }
  return outcome;
}
function isInside(dir, abs) {
  const rel = path20.relative(path20.resolve(dir), path20.resolve(abs));
  return rel === "" || !rel.startsWith("..") && !path20.isAbsolute(rel);
}

// src/core/utils/define.ts
function applyDefineReplacements(code, definitions, filePath = "<define>.js") {
  return applyDefineTransformation(code, definitions, filePath).code;
}
function applyDefineTransformation(code, definitions, filePath = "<define>.js") {
  if (!definitions || Object.keys(definitions).length === 0) {
    return { code, fired: [] };
  }
  if (!native?.defineModule) {
    throw new Error("[define] canonical native defineModule binding is unavailable");
  }
  const { replacements, importMetaEnvLiteral } = buildDefineRecipe(definitions);
  const out = native.defineModule(code, filePath, true, replacements, importMetaEnvLiteral ?? void 0);
  return { code: out.code, fired: out.fired };
}
function buildDefineRecipe(definitions) {
  const sortedKeys = Object.keys(definitions).sort((a, b) => b.length - a.length);
  const replacements = [];
  for (const key of sortedKeys) {
    if (key === "import.meta.env") continue;
    const value = definitions[key];
    let replacement;
    if (typeof value === "string") {
      if (value.startsWith('"') && value.endsWith('"') || value.startsWith("'") && value.endsWith("'")) {
        replacement = value;
      } else {
        replacement = JSON.stringify(value);
      }
    } else if (typeof value === "number" || typeof value === "boolean") {
      replacement = String(value);
    } else if (value === null || value === void 0) {
      replacement = "null";
    } else {
      replacement = JSON.stringify(value);
    }
    replacements.push({ key, replacement, isMember: key.includes(".") });
  }
  let importMetaEnvLiteral = null;
  if ("import.meta.env" in definitions) {
    const envObj = definitions["import.meta.env"];
    importMetaEnvLiteral = typeof envObj === "string" && envObj.startsWith("{") ? envObj : JSON.stringify(envObj);
  }
  return { replacements, importMetaEnvLiteral };
}
function buildDefineConfig(userDefine, envValues, envPrefix = ["VITE_", "IONIFY_"]) {
  const define = { ...userDefine || {} };
  for (const key of Object.keys(define)) {
    if (!DEFINE_KEY_PATTERN.test(key)) {
      throw new DefineConfigError("define-key-invalid", `define key ${JSON.stringify(key)} must be an identifier or a dotted identifier path`);
    }
  }
  const prefixes = normalizeEnvPrefixes(envPrefix);
  const prefixedEnvVars = {};
  for (const [key, value] of Object.entries(envValues)) {
    const hasPrefix = prefixes.some((prefix) => key.startsWith(prefix));
    if (hasPrefix || key === "NODE_ENV" || key === "MODE") {
      prefixedEnvVars[key] = value;
    }
  }
  if (!("process.env.NODE_ENV" in define) && typeof envValues.NODE_ENV === "string") {
    define["process.env.NODE_ENV"] = envValues.NODE_ENV;
  }
  if (!("process.env.MODE" in define) && typeof envValues.MODE === "string") {
    define["process.env.MODE"] = envValues.MODE;
  }
  const explicitPerKey = Object.keys(define).filter((key) => key.startsWith(IMPORT_META_ENV_PREFIX));
  let envObj;
  if ("import.meta.env" in define) {
    envObj = readExplicitEnvObject(define["import.meta.env"]);
    for (const key of explicitPerKey) {
      const name = key.slice(IMPORT_META_ENV_PREFIX.length);
      const value = defineValueOf(define[key]);
      if (Object.prototype.hasOwnProperty.call(envObj, name)) {
        if (JSON.stringify(envObj[name]) !== JSON.stringify(value)) {
          throw new DefineConfigError(
            "define-env-conflict",
            `import.meta.env.${name}: the whole import.meta.env object says ${JSON.stringify(envObj[name])}, the key says ${JSON.stringify(value)}`
          );
        }
      } else {
        envObj[name] = value;
      }
    }
  } else {
    const isProductionRuntime = envValues.NODE_ENV === "production";
    envObj = {
      MODE: envValues.MODE ?? "development",
      DEV: !isProductionRuntime,
      PROD: isProductionRuntime,
      BASE_URL: "/",
      SSR: false
    };
    for (const [key, value] of Object.entries(prefixedEnvVars)) envObj[key] = value;
    for (const key of explicitPerKey) envObj[key.slice(IMPORT_META_ENV_PREFIX.length)] = defineValueOf(define[key]);
  }
  for (const [name, value] of Object.entries(envObj)) {
    assertJsonValue(`import.meta.env.${name}`, value);
    const key = `${IMPORT_META_ENV_PREFIX}${name}`;
    if (!(key in define)) define[key] = typeof value === "string" ? JSON.stringify(value) : value;
  }
  define["import.meta.env"] = envObj;
  assertDefineValuesAreExpressions(define);
  return define;
}
function assertDefineValuesAreExpressions(define) {
  if (!native?.defineModule) return;
  const { replacements } = buildDefineRecipe(define);
  const isJson = (text) => {
    try {
      JSON.parse(text);
      return true;
    } catch {
      return false;
    }
  };
  const toProbe = replacements.filter((entry) => !isJson(entry.replacement));
  if (toProbe.length === 0) return;
  const probe = toProbe.map((entry) => `void ${entry.key};`).join("\n");
  try {
    native.defineModule(probe, "<define-config>.js", true, toProbe, void 0);
  } catch (error) {
    const message = String(error?.message ?? error);
    const code = /define-[a-z-]+/.exec(message)?.[0] ?? "define-value-not-expression";
    throw new DefineConfigError(code, message.replace(/^.*?define-[a-z-]+:\s*/, ""));
  }
}
var DefineConfigError = class extends Error {
  code;
  constructor(code, message) {
    super(`[define] ${code}: ${message}`);
    this.name = "DefineConfigError";
    this.code = code;
  }
};
var IMPORT_META_ENV_PREFIX = "import.meta.env.";
var DEFINE_KEY_PATTERN = /^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*$/;
function normalizeEnvPrefixes(envPrefix) {
  const prefixes = Array.isArray(envPrefix) ? envPrefix : [envPrefix];
  if (prefixes.length === 0 || prefixes.some((prefix) => typeof prefix !== "string" || prefix.length === 0)) {
    throw new DefineConfigError("define-env-prefix-empty", "envPrefix must not be empty or contain an empty string (it would expose every .env key)");
  }
  return prefixes;
}
function defineValueOf(value) {
  if (typeof value !== "string" || value.length < 2) return value;
  const first = value[0], last = value[value.length - 1];
  if (first === '"' && last === '"') {
    try {
      return JSON.parse(value);
    } catch {
      throw new DefineConfigError("define-value-not-json-literal", `${value.slice(0, 40)} is a quoted literal that is not a valid JSON string (its JS and JSON readings could differ)`);
    }
  }
  if (first === "'" && last === "'") {
    const inner = value.slice(1, -1);
    if (/[\\'\n\r\u2028\u2029]/.test(inner)) {
      throw new DefineConfigError("define-value-not-json-literal", `${value.slice(0, 40)} is a single-quoted literal with escapes; use JSON.stringify(...)`);
    }
    return inner;
  }
  return value;
}
function assertJsonValue(where, value) {
  const ok = (v) => v === null || typeof v === "string" || typeof v === "boolean" || typeof v === "number" && Number.isFinite(v) || Array.isArray(v) && v.every(ok) || typeof v === "object" && v !== null && Object.getPrototypeOf(v) === Object.prototype && Object.values(v).every(ok);
  if (!ok(value)) {
    throw new DefineConfigError("define-value-not-json", `${where} must be a JSON value (string, finite number, boolean, null, array or plain object); got ${typeof value === "number" ? String(value) : typeof value}`);
  }
}
function readExplicitEnvObject(value) {
  let parsed = value;
  if (typeof value === "string") {
    try {
      parsed = JSON.parse(value);
    } catch {
      parsed = void 0;
    }
  }
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new DefineConfigError("define-env-not-object", "define['import.meta.env'] must be an object or a JSON object string");
  }
  return { ...parsed };
}
var ENV_PLACEHOLDER_PATTERN = /%([A-Z0-9_]+)%/g;
function substituteEnvPlaceholders(input, envValues, envPrefix = ["VITE_", "IONIFY_"]) {
  const prefixes = normalizeEnvPrefixes(envPrefix);
  return input.replace(ENV_PLACEHOLDER_PATTERN, (match, key) => {
    const known = key === "NODE_ENV" || key === "MODE" || prefixes.some((prefix) => key.startsWith(prefix));
    if (!known) return match;
    const replacement = envValues[key];
    return replacement !== void 0 ? replacement : match;
  });
}

// src/core/deps/publication-css-demand.ts
import fs19 from "fs";
var PUBLICATION_MODULE_REQUEST_PREFIX = "/__ionify__/modules/";
var PUBLICATION_HEADER_BYTES = 256 * 1024;
var HEADER_IMPORT = /^import\s+(?:[A-Za-z_$][\w$]*\s+from\s+)?["'](\/__ionify__\/modules\/[A-Za-z0-9_-]+\?[A-Za-z0-9_&=-]*)["'];?/gm;
function parsePublicationCssRequests(code) {
  const found = /* @__PURE__ */ new Set();
  for (const match of code.matchAll(HEADER_IMPORT)) {
    const url = match[1];
    if (cssImportMode(url) !== null) found.add(url);
  }
  return Array.from(found).sort();
}
function decodePublicationCssRequest(url, workspaceRoot) {
  if (!url.startsWith(PUBLICATION_MODULE_REQUEST_PREFIX)) return null;
  const mode = cssImportMode(url);
  if (!mode) return null;
  const encoded = url.slice(PUBLICATION_MODULE_REQUEST_PREFIX.length).split("?")[0];
  let wsId;
  try {
    wsId = Buffer.from(encoded, "base64url").toString("utf8");
  } catch {
    return null;
  }
  if (!wsId.startsWith(WS_MODULE_PREFIX) || !isCssLikePath(wsId)) return null;
  const id = `${wsId}?${mode}`;
  const fsPath = fromWsModuleId(id, workspaceRoot);
  if (!fsPath) return null;
  return { url, id, wsId, mode, fsPath };
}
function readPublicationHeader(artifactPath) {
  const fd = fs19.openSync(artifactPath, "r");
  try {
    const buffer = Buffer.alloc(PUBLICATION_HEADER_BYTES);
    const read = fs19.readSync(fd, buffer, 0, PUBLICATION_HEADER_BYTES, 0);
    return buffer.subarray(0, read).toString("utf8");
  } finally {
    fs19.closeSync(fd);
  }
}
function publicationCssDemand(artifactPath, workspaceRoot) {
  const header = readPublicationHeader(artifactPath);
  const demands = [];
  for (const url of parsePublicationCssRequests(header)) {
    const demand = decodePublicationCssRequest(url, workspaceRoot);
    if (demand) demands.push(demand);
  }
  return demands;
}

// src/core/deps/vendor-pack-utils.ts
import crypto7 from "crypto";
function computeChunkGroupIdFromStableIds(stableIds) {
  const ids = stableIds.map((v) => String(v)).filter(Boolean).slice().sort();
  const unique = [];
  for (const id of ids) {
    if (unique.length === 0 || unique[unique.length - 1] !== id) unique.push(id);
  }
  const hash = crypto7.createHash("sha256");
  for (const id of unique) {
    hash.update(id);
    hash.update("|");
  }
  const digest = hash.digest("hex");
  return `sc${digest.slice(0, 8)}`;
}

// src/core/deps/dep-stops.ts
import fs20 from "fs";
import path21 from "path";
function loadDepStopsFromManifest(depsRoot) {
  const manifestPath = path21.join(depsRoot, "manifest.json");
  if (!fs20.existsSync(manifestPath)) return [];
  try {
    const raw = fs20.readFileSync(manifestPath, "utf8");
    const parsed = JSON.parse(raw);
    const entries = parsed?.entries ?? {};
    const stops = [];
    for (const [entryPath, entry] of Object.entries(entries)) {
      const artifactHash = entry?.artifactHash ?? "";
      if (!artifactHash) continue;
      stops.push({ entryPath, artifactHash });
    }
    return stops;
  } catch {
    return [];
  }
}

// src/core/deps/feature-pack-planner.ts
import fs21 from "fs";
import path22 from "path";
function realpathOrSelf(filePath) {
  try {
    return fs21.realpathSync(filePath);
  } catch {
    return filePath;
  }
}
function sortPackEntries(entries) {
  return entries.slice().sort((a, b) => {
    const labelDelta = a.packageLabel.localeCompare(b.packageLabel);
    if (labelDelta !== 0) return labelDelta;
    return a.fileName.localeCompare(b.fileName);
  });
}
function dedupeSortedStrings(values) {
  const unique = /* @__PURE__ */ new Set();
  for (const value of values) {
    if (typeof value !== "string" || value.length === 0) continue;
    unique.add(value);
  }
  return Array.from(unique).sort();
}
function deriveFamilyKey(packageName, packageLabel) {
  const pkg = String(packageName ?? "").trim();
  if (pkg.startsWith("@")) {
    const scope = pkg.split("/", 1)[0];
    if (scope) return scope;
  }
  if (pkg) {
    const base = pkg.split("/", 1)[0];
    if (base) return base;
  }
  const label = String(packageLabel ?? "").trim();
  if (label.startsWith("@")) {
    const parts = label.split("/");
    if (parts[0]) return parts[0];
  }
  if (label) {
    const base = label.split("/", 1)[0];
    if (base) return base;
  }
  return "";
}
function countIntersection(a, b) {
  if (!a?.length || !b?.length) return 0;
  const set = new Set(a);
  let count = 0;
  for (const value of b) {
    if (set.has(value)) count += 1;
  }
  return count;
}
function dominantRouteKeys(candidatesByFileName, entries) {
  const totals = /* @__PURE__ */ new Map();
  const support = /* @__PURE__ */ new Map();
  for (const entry of entries) {
    const candidate = candidatesByFileName.get(entry.fileName);
    const routeRequestCounts = candidate?.routeRequestCounts ?? null;
    if (routeRequestCounts) {
      const seenForEntry = /* @__PURE__ */ new Set();
      for (const [routeKey, count] of Object.entries(routeRequestCounts)) {
        if (!routeKey || !Number.isFinite(count) || count <= 0) continue;
        totals.set(routeKey, (totals.get(routeKey) ?? 0) + count);
        if (!seenForEntry.has(routeKey)) {
          seenForEntry.add(routeKey);
          support.set(routeKey, (support.get(routeKey) ?? 0) + 1);
        }
      }
    }
  }
  const minSupport = entries.length <= 1 ? 1 : 2;
  return Array.from(totals.entries()).filter(([routeKey]) => (support.get(routeKey) ?? 0) >= minSupport).sort((a, b) => {
    const countDelta = b[1] - a[1];
    if (countDelta !== 0) return countDelta;
    return a[0].localeCompare(b[0]);
  }).slice(0, 3).map(([routeKey]) => routeKey);
}
function routeAffinityScore(candidate, anchorRouteKeys) {
  if (!anchorRouteKeys?.length || !candidate.routeKeys?.length) return 0;
  return countIntersection(candidate.routeKeys, anchorRouteKeys);
}
function routeBreadthPenalty(candidate) {
  const routeCount = Array.isArray(candidate.routeKeys) ? candidate.routeKeys.length : 0;
  const rootCount = Array.isArray(candidate.entryRootKeys) ? candidate.entryRootKeys.length : 0;
  const importerCount = Array.isArray(candidate.importerKeys) ? candidate.importerKeys.length : 0;
  return Math.max(0, routeCount - 1) * 90 + Math.max(0, rootCount - 2) * 30 + Math.max(0, importerCount - 3) * 12;
}
function collectAnchorSignals(candidatesByFileName, entries) {
  const families = /* @__PURE__ */ new Set();
  const importerKeys = /* @__PURE__ */ new Set();
  const entryRootKeys = /* @__PURE__ */ new Set();
  for (const entry of entries) {
    const candidate = candidatesByFileName.get(entry.fileName);
    const familyKey = deriveFamilyKey(candidate?.packageName, candidate?.packageLabel ?? entry.packageLabel);
    if (familyKey) families.add(familyKey);
    for (const importer of candidate?.importerKeys ?? []) {
      if (importer) importerKeys.add(importer);
    }
    for (const entryRoot of candidate?.entryRootKeys ?? []) {
      if (entryRoot) entryRootKeys.add(entryRoot);
    }
  }
  return {
    families: dedupeSortedStrings(families),
    importerKeys: dedupeSortedStrings(importerKeys),
    entryRootKeys: dedupeSortedStrings(entryRootKeys)
  };
}
function boostedCandidateOrder(candidates, getBoost) {
  return candidates.slice().sort((a, b) => {
    const scoreDelta = b.score + getBoost(b) - (a.score + getBoost(a));
    if (scoreDelta !== 0) return scoreDelta;
    const labelDelta = a.packageLabel.localeCompare(b.packageLabel);
    if (labelDelta !== 0) return labelDelta;
    return a.fileName.localeCompare(b.fileName);
  });
}
function reconcilePackEntries(entries, canonicalizeFileName, canonicalPathOf = realpathOrSelf) {
  const byEntryPath = /* @__PURE__ */ new Map();
  for (const entry of entries ?? []) {
    if (!entry?.entryPath || !entry?.fileName) continue;
    const next = {
      ...entry,
      fileName: canonicalizeFileName(entry.fileName, entry.entryPath) || entry.fileName
    };
    byEntryPath.set(canonicalPathOf(next.entryPath), next);
  }
  const deduped = [];
  const seenFileNames = /* @__PURE__ */ new Set();
  for (const entry of sortPackEntries(Array.from(byEntryPath.values()))) {
    if (seenFileNames.has(entry.fileName)) continue;
    seenFileNames.add(entry.fileName);
    deduped.push(entry);
  }
  return deduped;
}
function resolveChunkedPackEntries(entries, chunkedEntries) {
  const outByEntryPath = /* @__PURE__ */ new Map();
  for (const item of chunkedEntries ?? []) {
    const entryPath = typeof item?.entryPath === "string" ? item.entryPath : "";
    const outPath = typeof item?.outPath === "string" ? item.outPath : "";
    if (!entryPath || !outPath) continue;
    outByEntryPath.set(realpathOrSelf(entryPath), path22.basename(outPath));
  }
  const resolved = (entries ?? []).map((entry) => {
    const nextFileName = outByEntryPath.get(realpathOrSelf(entry.entryPath)) ?? entry.fileName;
    return { ...entry, fileName: nextFileName };
  });
  return reconcilePackEntries(resolved, (fileName) => fileName);
}
function deriveFeaturePackRoutingMap(states) {
  const routing = /* @__PURE__ */ new Map();
  for (const state of states) {
    if (!state || state.status !== "ready" || !state.chunkGroupId) continue;
    for (const entry of Array.isArray(state.entries) ? state.entries : []) {
      if (!entry?.fileName) continue;
      routing.set(entry.fileName, state.chunkGroupId);
    }
  }
  return routing;
}
function isFeaturePackSlimAligned(baseEntries, slimEntries) {
  const base = Array.isArray(baseEntries) ? baseEntries : [];
  const slim = Array.isArray(slimEntries) ? slimEntries : [];
  if (base.length === 0 || slim.length === 0) return false;
  const baseFileNames = base.map((entry) => entry?.fileName ?? "").filter(Boolean).slice().sort();
  const slimBaseFileNames = slim.map((entry) => entry?.baseFileName ?? "").filter(Boolean).slice().sort();
  if (baseFileNames.length !== slimBaseFileNames.length) return false;
  for (let i = 0; i < baseFileNames.length; i += 1) {
    if (baseFileNames[i] !== slimBaseFileNames[i]) return false;
  }
  return true;
}
function selectStableFeaturePackEntries(options) {
  const selected = [];
  const seen = /* @__PURE__ */ new Set();
  let totalBytes = 0;
  const forced = options.forcedFileNames ?? null;
  const candidateByFileName = /* @__PURE__ */ new Map();
  for (const candidate of options.candidates) {
    if (!candidate?.fileName || candidateByFileName.has(candidate.fileName)) continue;
    candidateByFileName.set(candidate.fileName, candidate);
  }
  const pushCandidate = (candidate) => {
    seen.add(candidate.fileName);
    totalBytes += Math.max(0, candidate.sizeBytes);
    selected.push({
      entryPath: candidate.entryPath,
      fileName: candidate.fileName,
      packageLabel: candidate.packageLabel
    });
  };
  if (forced && forced.size > 0) {
    for (const fileName of forced) {
      const candidate = candidateByFileName.get(fileName);
      if (!candidate || seen.has(candidate.fileName)) continue;
      pushCandidate(candidate);
    }
  }
  for (const entry of options.currentReadyEntries ?? []) {
    if (options.preserveReadyFileNames && !options.preserveReadyFileNames.has(entry.fileName)) continue;
    const candidate = candidateByFileName.get(entry.fileName);
    if (!candidate || seen.has(candidate.fileName)) continue;
    pushCandidate(candidate);
  }
  for (const candidate of options.candidates) {
    if (selected.length >= options.maxMembers) break;
    if (seen.has(candidate.fileName)) continue;
    const nextTotal = totalBytes + Math.max(0, candidate.sizeBytes);
    if (nextTotal > options.maxBytes) continue;
    pushCandidate(candidate);
  }
  return selected;
}
function expandSelectionByCoupling(selected, ctx) {
  if (ctx.couplingClusters.length === 0) return;
  const inSelection = new Set(selected.map((e) => e.fileName));
  let changed = true;
  while (changed) {
    changed = false;
    for (const fileName of Array.from(inSelection)) {
      const idx = ctx.fileToClusterIdx.get(fileName);
      if (idx === void 0 || ctx.claimedClusters.has(idx)) continue;
      ctx.claimedClusters.add(idx);
      for (const peerFile of ctx.couplingClusters[idx]) {
        if (inSelection.has(peerFile) || ctx.assigned.has(peerFile)) continue;
        const candidate = ctx.candidatesByFileName.get(peerFile);
        if (!candidate) continue;
        selected.push({
          entryPath: candidate.entryPath,
          fileName: candidate.fileName,
          packageLabel: candidate.packageLabel
        });
        inSelection.add(peerFile);
        changed = true;
      }
    }
  }
}
function planAutoFeaturePackGroups(options) {
  const candidatesByFileName = /* @__PURE__ */ new Map();
  for (const candidate of options.candidates) {
    if (!candidate?.fileName || candidatesByFileName.has(candidate.fileName)) continue;
    candidatesByFileName.set(candidate.fileName, candidate);
  }
  const candidates = Array.from(candidatesByFileName.values()).sort((a, b) => {
    const scoreDelta = b.score - a.score;
    if (scoreDelta !== 0) return scoreDelta;
    const labelDelta = a.packageLabel.localeCompare(b.packageLabel);
    if (labelDelta !== 0) return labelDelta;
    return a.fileName.localeCompare(b.fileName);
  });
  if (candidates.length === 0) return [];
  const minMembers = Math.max(1, Math.floor(options.minMembers));
  const maxGroups = Math.max(1, Math.floor(options.maxGroups ?? 4));
  const readyGroups = (options.currentReadyGroups ?? []).filter((group) => group?.group && Array.isArray(group.entries) && group.entries.length > 0).slice().sort((a, b) => a.group.localeCompare(b.group));
  const couplingClusters = [];
  const fileToClusterIdx = /* @__PURE__ */ new Map();
  for (const rawCluster of options.coupledGroups ?? []) {
    if (!rawCluster) continue;
    const filtered = /* @__PURE__ */ new Set();
    for (const fileName of rawCluster) {
      if (typeof fileName !== "string") continue;
      if (!candidatesByFileName.has(fileName)) continue;
      filtered.add(fileName);
    }
    if (filtered.size < 2) continue;
    const idx = couplingClusters.length;
    couplingClusters.push(filtered);
    for (const fileName of filtered) {
      if (!fileToClusterIdx.has(fileName)) fileToClusterIdx.set(fileName, idx);
    }
  }
  const claimedClusters = /* @__PURE__ */ new Set();
  const familyToReadyGroup = /* @__PURE__ */ new Map();
  const fileToReadyGroup = /* @__PURE__ */ new Map();
  for (const ready of readyGroups) {
    for (const entry of ready.entries) {
      if (!entry?.fileName) continue;
      fileToReadyGroup.set(entry.fileName, ready.group);
      const candidate = candidatesByFileName.get(entry.fileName);
      const familyKey = deriveFamilyKey(candidate?.packageName, candidate?.packageLabel ?? entry.packageLabel);
      if (familyKey && !familyToReadyGroup.has(familyKey)) {
        familyToReadyGroup.set(familyKey, ready.group);
      }
    }
  }
  const assigned = /* @__PURE__ */ new Set();
  const plans = [];
  for (const ready of readyGroups) {
    const anchors = collectAnchorSignals(candidatesByFileName, ready.entries);
    const anchorRouteKeys = dominantRouteKeys(candidatesByFileName, ready.entries);
    const forcedFiles = /* @__PURE__ */ new Set();
    for (const entry of ready.entries) {
      const idx = fileToClusterIdx.get(entry.fileName);
      if (idx === void 0 || claimedClusters.has(idx)) continue;
      claimedClusters.add(idx);
      for (const f of couplingClusters[idx]) {
        if (!assigned.has(f) && candidatesByFileName.has(f)) forcedFiles.add(f);
      }
    }
    const preserveReadyFileNames = /* @__PURE__ */ new Set();
    const strongestReadyFileName = ready.entries.map((entry) => candidatesByFileName.get(entry.fileName)).filter((candidate) => !!candidate).sort((a, b) => b.score - a.score || a.fileName.localeCompare(b.fileName))[0]?.fileName ?? null;
    for (const entry of ready.entries) {
      const candidate = candidatesByFileName.get(entry.fileName);
      if (!candidate) continue;
      const sharedRoutes = routeAffinityScore(candidate, anchorRouteKeys) > 0;
      const hasPeerAffinity = ready.entries.some((peer) => {
        if (peer.fileName === candidate.fileName) return false;
        const peerCandidate = candidatesByFileName.get(peer.fileName);
        if (!peerCandidate) return false;
        const candidateFamily = deriveFamilyKey(candidate.packageName, candidate.packageLabel);
        const peerFamily = deriveFamilyKey(peerCandidate.packageName, peerCandidate.packageLabel);
        return !!candidateFamily && candidateFamily === peerFamily || countIntersection(candidate.entryRootKeys, peerCandidate.entryRootKeys) > 0 || countIntersection(candidate.importerKeys, peerCandidate.importerKeys) > 0;
      });
      if (forcedFiles.has(candidate.fileName) || candidate.fileName === strongestReadyFileName || hasPeerAffinity || anchorRouteKeys.length === 0 && ready.entries.length <= 1 || sharedRoutes) {
        preserveReadyFileNames.add(candidate.fileName);
      }
    }
    const ordered = boostedCandidateOrder(
      candidates.filter((candidate) => {
        if (assigned.has(candidate.fileName)) return false;
        if (forcedFiles.has(candidate.fileName)) return true;
        const reservedGroup = fileToReadyGroup.get(candidate.fileName);
        if (reservedGroup && reservedGroup !== ready.group) return false;
        const familyKey2 = deriveFamilyKey(candidate.packageName, candidate.packageLabel);
        const reservedFamilyGroup = familyKey2 ? familyToReadyGroup.get(familyKey2) : null;
        if (reservedFamilyGroup && reservedFamilyGroup !== ready.group) return false;
        const candidateClusterIdx = fileToClusterIdx.get(candidate.fileName);
        if (candidateClusterIdx !== void 0 && claimedClusters.has(candidateClusterIdx) && !forcedFiles.has(candidate.fileName)) {
          return false;
        }
        const sameReadyMember = ready.entries.some((entry) => entry.fileName === candidate.fileName);
        if (sameReadyMember && !forcedFiles.has(candidate.fileName) && !preserveReadyFileNames.has(candidate.fileName)) {
          return false;
        }
        const sameFamily = !!familyKey2 && anchors.families.includes(familyKey2);
        const sharedRoots = countIntersection(candidate.entryRootKeys, anchors.entryRootKeys) > 0;
        const sharedImporters = countIntersection(candidate.importerKeys, anchors.importerKeys) > 0;
        const sharedRoutes = routeAffinityScore(candidate, anchorRouteKeys) > 0;
        if (sameReadyMember && !forcedFiles.has(candidate.fileName) && anchorRouteKeys.length > 0 && !sharedRoutes && !sameFamily && !sharedRoots && !sharedImporters) {
          return false;
        }
        if (!sameReadyMember && !sameFamily && !sharedRoots && !sharedImporters && !sharedRoutes) return false;
        return true;
      }),
      (candidate) => {
        let boost = 0;
        if (forcedFiles.has(candidate.fileName)) boost += 5e3;
        if (ready.entries.some((entry) => entry.fileName === candidate.fileName)) boost += 2e3;
        const familyKey2 = deriveFamilyKey(candidate.packageName, candidate.packageLabel);
        if (familyKey2 && anchors.families.includes(familyKey2)) boost += 800;
        boost += Math.min(3, routeAffinityScore(candidate, anchorRouteKeys)) * 260;
        boost += Math.min(3, countIntersection(candidate.entryRootKeys, anchors.entryRootKeys)) * 140;
        boost += Math.min(4, countIntersection(candidate.importerKeys, anchors.importerKeys)) * 50;
        boost -= routeBreadthPenalty(candidate);
        return boost;
      }
    );
    const selected = selectStableFeaturePackEntries({
      currentReadyEntries: ready.entries,
      candidates: ordered,
      maxMembers: options.maxMembers,
      maxBytes: options.maxBytes,
      forcedFileNames: forcedFiles,
      preserveReadyFileNames
    });
    expandSelectionByCoupling(selected, {
      candidatesByFileName,
      couplingClusters,
      fileToClusterIdx,
      claimedClusters,
      assigned
    });
    if (selected.length < minMembers) continue;
    for (const entry of selected) assigned.add(entry.fileName);
    const familyKey = anchors.families[0] || deriveFamilyKey(candidatesByFileName.get(selected[0]?.fileName ?? "")?.packageName, selected[0]?.packageLabel);
    plans.push({
      group: ready.group,
      seedFileName: selected[0]?.fileName ?? "",
      familyKey,
      entries: selected
    });
  }
  for (const seed of candidates) {
    if (plans.length >= maxGroups) break;
    if (assigned.has(seed.fileName)) continue;
    const reservedGroup = fileToReadyGroup.get(seed.fileName);
    if (reservedGroup) continue;
    const seedFamily = deriveFamilyKey(seed.packageName, seed.packageLabel);
    const reservedFamilyGroup = seedFamily ? familyToReadyGroup.get(seedFamily) : null;
    if (reservedFamilyGroup) continue;
    const seedClusterIdx = fileToClusterIdx.get(seed.fileName);
    const forcedFiles = /* @__PURE__ */ new Set();
    if (seedClusterIdx !== void 0 && !claimedClusters.has(seedClusterIdx)) {
      claimedClusters.add(seedClusterIdx);
      for (const f of couplingClusters[seedClusterIdx]) {
        if (!assigned.has(f) && candidatesByFileName.has(f)) forcedFiles.add(f);
      }
    } else if (seedClusterIdx !== void 0 && claimedClusters.has(seedClusterIdx)) {
      continue;
    }
    const ordered = boostedCandidateOrder(
      candidates.filter((candidate) => {
        if (assigned.has(candidate.fileName)) return false;
        if (forcedFiles.has(candidate.fileName)) return true;
        if (fileToReadyGroup.has(candidate.fileName)) return false;
        const candidateFamily = deriveFamilyKey(candidate.packageName, candidate.packageLabel);
        if (candidateFamily && familyToReadyGroup.has(candidateFamily)) return false;
        const candidateClusterIdx = fileToClusterIdx.get(candidate.fileName);
        if (candidateClusterIdx !== void 0 && claimedClusters.has(candidateClusterIdx) && candidateClusterIdx !== seedClusterIdx) {
          return false;
        }
        const sharedRoots = countIntersection(candidate.entryRootKeys, seed.entryRootKeys) > 0;
        const sharedImporters = countIntersection(candidate.importerKeys, seed.importerKeys) > 0;
        const sharedRoutes = routeAffinityScore(candidate, seed.routeKeys) > 0;
        const sameFamily = !!seedFamily && candidateFamily === seedFamily;
        if (candidate.fileName !== seed.fileName && !sameFamily && !sharedRoots && !sharedImporters && !sharedRoutes) {
          return false;
        }
        return true;
      }),
      (candidate) => {
        let boost = 0;
        const candidateFamily = deriveFamilyKey(candidate.packageName, candidate.packageLabel);
        if (forcedFiles.has(candidate.fileName)) boost += 5e3;
        if (candidate.fileName === seed.fileName) boost += 2e3;
        if (seedFamily && candidateFamily === seedFamily) boost += 900;
        boost += Math.min(3, routeAffinityScore(candidate, seed.routeKeys)) * 260;
        boost += Math.min(3, countIntersection(candidate.entryRootKeys, seed.entryRootKeys)) * 180;
        boost += Math.min(4, countIntersection(candidate.importerKeys, seed.importerKeys)) * 60;
        boost -= routeBreadthPenalty(candidate);
        return boost;
      }
    );
    const selected = selectStableFeaturePackEntries({
      candidates: ordered,
      maxMembers: options.maxMembers,
      maxBytes: options.maxBytes,
      forcedFileNames: forcedFiles
    });
    expandSelectionByCoupling(selected, {
      candidatesByFileName,
      couplingClusters,
      fileToClusterIdx,
      claimedClusters,
      assigned
    });
    if (selected.length < minMembers) continue;
    for (const entry of selected) assigned.add(entry.fileName);
    plans.push({
      group: null,
      seedFileName: selected[0]?.fileName ?? seed.fileName,
      familyKey: seedFamily,
      entries: selected
    });
  }
  return plans;
}
function analyzeFeaturePackSharedClosurePressure(options) {
  const entries = Array.isArray(options.entries) ? options.entries : [];
  const deliveredMembers = entries.map((entry) => ({
    entry,
    candidate: options.candidatesByFileName.get(entry.fileName) ?? null
  })).filter(
    (item) => !!item.entry?.fileName
  );
  const logicalDeliveredBytes = deliveredMembers.reduce(
    (sum, item) => sum + Math.max(0, item.candidate?.sizeBytes ?? 0),
    0
  );
  if (deliveredMembers.length === 0 || logicalDeliveredBytes <= 0) {
    return {
      routeCount: 0,
      logicalDeliveredBytes,
      peakLogicalUnusedBytes: 0,
      peakLogicalUnusedRouteKey: null,
      peakLogicalUnusedRatio: 0,
      estimatedPeakSharedPressureBytes: null,
      routes: []
    };
  }
  const routeScores = /* @__PURE__ */ new Map();
  for (const item of deliveredMembers) {
    const routeRequestCounts = item.candidate?.routeRequestCounts ?? null;
    if (!routeRequestCounts) continue;
    for (const [routeKey, requestCount] of Object.entries(routeRequestCounts)) {
      if (!routeKey || !Number.isFinite(requestCount) || requestCount <= 0) continue;
      routeScores.set(routeKey, (routeScores.get(routeKey) ?? 0) + requestCount);
    }
  }
  const maxUnusedMembersPerRoute = Math.max(1, Math.floor(options.maxUnusedMembersPerRoute ?? 5));
  const activeSharedBytes = typeof options.activeSharedBytes === "number" && Number.isFinite(options.activeSharedBytes) && options.activeSharedBytes > 0 ? Math.floor(options.activeSharedBytes) : null;
  const routes = Array.from(routeScores.entries()).map(([routeKey, routeRequestCount]) => {
    const usedMembers = deliveredMembers.filter((item) => {
      const count = item.candidate?.routeRequestCounts?.[routeKey] ?? 0;
      return Number.isFinite(count) && count > 0;
    });
    const logicalUsedBytes = usedMembers.reduce(
      (sum, item) => sum + Math.max(0, item.candidate?.sizeBytes ?? 0),
      0
    );
    const logicalUnusedBytes = Math.max(0, logicalDeliveredBytes - logicalUsedBytes);
    const logicalUnusedRatio = logicalDeliveredBytes > 0 ? logicalUnusedBytes / logicalDeliveredBytes : 0;
    const unusedMembers = deliveredMembers.filter((item) => !usedMembers.includes(item)).map((item) => ({
      fileName: item.entry.fileName,
      packageLabel: item.entry.packageLabel,
      sizeBytes: Math.max(0, item.candidate?.sizeBytes ?? 0)
    })).sort((a, b) => b.sizeBytes - a.sizeBytes || a.fileName.localeCompare(b.fileName));
    const estimatedSharedPressureBytes = activeSharedBytes && logicalDeliveredBytes > 0 ? Math.round(activeSharedBytes * logicalUnusedRatio) : null;
    return {
      routeKey,
      routeRequestCount,
      logicalDeliveredBytes,
      logicalUsedBytes,
      logicalUnusedBytes,
      logicalUnusedRatio,
      deliveredMemberCount: deliveredMembers.length,
      usedMemberCount: usedMembers.length,
      unusedMemberCount: Math.max(0, deliveredMembers.length - usedMembers.length),
      estimatedSharedPressureBytes,
      topUnusedMembers: unusedMembers.slice(0, maxUnusedMembersPerRoute)
    };
  }).sort((a, b) => {
    const unusedDelta = b.logicalUnusedBytes - a.logicalUnusedBytes;
    if (unusedDelta !== 0) return unusedDelta;
    const requestDelta = b.routeRequestCount - a.routeRequestCount;
    if (requestDelta !== 0) return requestDelta;
    return a.routeKey.localeCompare(b.routeKey);
  });
  const limitedRoutes = routes.slice(0, Math.max(1, Math.floor(options.maxRoutes ?? 8)));
  const peak = limitedRoutes[0] ?? null;
  return {
    routeCount: routes.length,
    logicalDeliveredBytes,
    peakLogicalUnusedBytes: peak?.logicalUnusedBytes ?? 0,
    peakLogicalUnusedRouteKey: peak?.routeKey ?? null,
    peakLogicalUnusedRatio: peak?.logicalUnusedRatio ?? 0,
    estimatedPeakSharedPressureBytes: peak?.estimatedSharedPressureBytes ?? null,
    routes: limitedRoutes
  };
}

// src/core/deps/usage.ts
import fs22 from "fs";
import path23 from "path";
var SCAN_EXTS = /* @__PURE__ */ new Set([
  ".js",
  ".jsx",
  ".ts",
  ".tsx",
  ".mjs",
  ".cjs",
  ".mts",
  ".cts"
]);
function isBareSpecifier(spec) {
  if (!spec) return false;
  return !spec.startsWith(".") && !spec.startsWith("/") && !spec.startsWith("http://") && !spec.startsWith("https://");
}
function compareCodeUnitStrings(left, right) {
  if (left === right) return 0;
  return left < right ? -1 : 1;
}
function getStringLiteralValue(node) {
  if (!node || typeof node !== "object") return null;
  const type = node.type;
  if (type === "StringLiteral" || type === "Str") {
    const value = node.value;
    return typeof value === "string" ? value : null;
  }
  if (type === "Literal") {
    const value = node.value;
    return typeof value === "string" ? value : null;
  }
  return null;
}
function collectDynamicImports(node, out) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const item of node) collectDynamicImports(item, out);
    return;
  }
  if (node.type === "CallExpression" || node.type === "CallExpr") {
    const callee = node.callee;
    if (callee && typeof callee === "object" && callee.type === "Import") {
      const args = node.arguments ?? node.args ?? [];
      const first = Array.isArray(args) ? args[0] : null;
      const expr = first?.expression ?? first?.expr ?? first;
      const value = getStringLiteralValue(expr);
      if (value) out.push(value);
    }
  }
  for (const value of Object.values(node)) {
    collectDynamicImports(value, out);
  }
}
function identifierName(node) {
  if (!node || typeof node !== "object") return null;
  const value = node.value ?? node.sym ?? node.name;
  return typeof value === "string" && value.length > 0 ? value : null;
}
function collectBindingNames(node, out) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const item of node) collectBindingNames(item, out);
    return;
  }
  const type = typeof node.type === "string" ? node.type : "";
  if (type === "Identifier" || type === "BindingIdentifier") {
    const name = identifierName(node);
    if (name) out.add(name);
    return;
  }
  for (const key of ["id", "left", "argument", "arguments", "properties", "elements", "params", "pattern", "pat"]) {
    const value = node[key];
    if (value) collectBindingNames(value, out);
  }
}
function collectScopeDeclaredNames(body, out) {
  for (const item of body) {
    if (!item || typeof item.type !== "string") continue;
    if (item.type === "VariableDeclaration") {
      const declarations = Array.isArray(item.declarations) ? item.declarations : [];
      for (const declaration of declarations) collectBindingNames(declaration?.id, out);
    } else if (item.type === "FunctionDeclaration" || item.type === "ClassDeclaration") {
      collectBindingNames(item.identifier ?? item.id, out);
    }
  }
}
function collectImportedBindingValueReferences(node, importedLocals, out, shadowed = /* @__PURE__ */ new Set()) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const item of node) collectImportedBindingValueReferences(item, importedLocals, out, shadowed);
    return;
  }
  const type = typeof node.type === "string" ? node.type : "";
  if (type === "ImportDeclaration") return;
  if (type === "TsAsExpression" || type === "TSAsExpression" || type === "TsTypeAssertion" || type === "TSTypeAssertion") {
    collectImportedBindingValueReferences(node.expression ?? node.expr, importedLocals, out, shadowed);
    return;
  }
  if (type === "TsNonNullExpression" || type === "TSNonNullExpression" || type === "TsInstantiation" || type === "TSInstantiation") {
    collectImportedBindingValueReferences(node.expression ?? node.expr, importedLocals, out, shadowed);
    return;
  }
  if (type.startsWith("Ts") || type.startsWith("TS")) return;
  if (type === "ClassImplements" || type === "TypeScriptClassImplements" || type === "TSTypeParameterDeclaration" || type === "TSTypeParameterInstantiation" || type === "TypeParameterDeclaration" || type === "TypeParameterInstantiation") {
    return;
  }
  if (type === "Program" || type === "Module" || type === "BlockStatement") {
    const body = Array.isArray(node.body) ? node.body : Array.isArray(node.stmts) ? node.stmts : [];
    const nextShadowed = new Set(shadowed);
    collectScopeDeclaredNames(body, nextShadowed);
    for (const item of body) collectImportedBindingValueReferences(item, importedLocals, out, nextShadowed);
    return;
  }
  if (type === "FunctionDeclaration" || type === "FunctionExpression" || type === "ArrowFunctionExpression") {
    const nextShadowed = new Set(shadowed);
    collectBindingNames(node.params, nextShadowed);
    collectImportedBindingValueReferences(node.body, importedLocals, out, nextShadowed);
    return;
  }
  if (type === "ExportNamedDeclaration") {
    if (node.typeOnly === true || node.source) return;
    const specs = Array.isArray(node.specifiers) ? node.specifiers : [];
    for (const spec of specs) {
      if (!spec || spec.isTypeOnly === true) continue;
      if (spec.type === "ExportSpecifier") {
        const name = identifierName(spec.orig ?? spec.local);
        if (name && importedLocals.has(name) && !shadowed.has(name)) out.add(name);
      }
    }
    return;
  }
  if (type === "Identifier" || type === "JSXIdentifier") {
    const name = identifierName(node);
    if (name && importedLocals.has(name) && !shadowed.has(name)) out.add(name);
    return;
  }
  for (const value of Object.values(node)) {
    collectImportedBindingValueReferences(value, importedLocals, out, shadowed);
  }
}
function parseModuleForUsage(absPath, code) {
  const ext = path23.extname(absPath).toLowerCase();
  const isTypeScript = ext === ".ts" || ext === ".tsx" || ext === ".mts" || ext === ".cts";
  const isTsx = ext === ".tsx";
  const isJsx = ext === ".jsx";
  let ast;
  try {
    ast = loadSwc().parseSync(code, {
      syntax: isTypeScript ? "typescript" : "ecmascript",
      tsx: isTypeScript ? isTsx : false,
      jsx: !isTypeScript ? isJsx : false,
      decorators: true,
      dynamicImport: true,
      importAssertions: true
    });
  } catch {
    return null;
  }
  const out = [];
  const body = Array.isArray(ast?.body) ? ast.body : [];
  const importedLocals = /* @__PURE__ */ new Set();
  for (const item of body) {
    if (!item || item.type !== "ImportDeclaration" || item.typeOnly === true) continue;
    const specs = Array.isArray(item.specifiers) ? item.specifiers : [];
    for (const spec of specs) {
      if (!spec || spec.isTypeOnly === true || spec.type === "ImportNamespaceSpecifier") continue;
      const localName = identifierName(spec.local);
      if (localName) importedLocals.add(localName);
    }
  }
  const valueReferences = /* @__PURE__ */ new Set();
  collectImportedBindingValueReferences(ast, importedLocals, valueReferences);
  for (const item of body) {
    if (!item || typeof item.type !== "string") continue;
    if (item.type === "ImportDeclaration") {
      const source = item.source?.value;
      if (typeof source !== "string") continue;
      if (item.typeOnly === true) continue;
      const imported = [];
      const specs = Array.isArray(item.specifiers) ? item.specifiers : [];
      for (const spec of specs) {
        if (!spec || typeof spec.type !== "string") continue;
        if (spec.isTypeOnly === true) continue;
        if (spec.type === "ImportDefaultSpecifier") {
          imported.push({ kind: "default" });
        } else if (spec.type === "ImportNamespaceSpecifier") {
          imported.push({ kind: "namespace" });
        } else if (spec.type === "ImportSpecifier") {
          const importedName = identifierName(spec.imported ?? spec.local);
          const localName = identifierName(spec.local);
          if (typeof importedName === "string" && importedName.length > 0 && (!localName || valueReferences.has(localName))) {
            imported.push({
              kind: importedName === "default" ? "default" : "named",
              name: importedName
            });
          }
        }
      }
      if (specs.length > 0 && imported.length === 0) continue;
      out.push({ source, imported, isDynamic: false });
      continue;
    }
    if (item.type === "ExportNamedDeclaration") {
      const source = item.source?.value;
      if (typeof source !== "string") continue;
      if (item.typeOnly === true) continue;
      const imported = [];
      const specs = Array.isArray(item.specifiers) ? item.specifiers : [];
      for (const spec of specs) {
        if (!spec || typeof spec.type !== "string") continue;
        if (spec.isTypeOnly === true) continue;
        if (spec.type === "ExportSpecifier") {
          const named = spec?.orig ?? spec?.local ?? spec?.exported;
          const exported = spec?.exported ?? named;
          const name = exported?.value ?? named?.value;
          if (typeof name === "string" && name.length > 0) {
            imported.push({
              kind: name === "default" ? "default" : "named",
              name
            });
          }
        } else if (spec.type === "ExportNamespaceSpecifier") {
          imported.push({ kind: "namespace" });
        }
      }
      out.push({ source, imported, isDynamic: false });
      continue;
    }
    if (item.type === "ExportAllDeclaration") {
      const source = item.source?.value;
      if (typeof source !== "string") continue;
      out.push({ source, imported: [{ kind: "export-star" }], isDynamic: false });
      continue;
    }
  }
  const dynamic = [];
  collectDynamicImports(ast, dynamic);
  for (const source of dynamic) {
    if (typeof source === "string" && source.length > 0) {
      out.push({ source, imported: [], isDynamic: true });
    }
  }
  return out;
}
function collectRuntimeMutationFactsForFiles(files, parserMode) {
  if (files.length === 0) return { demands: [], mutations: [] };
  if (!native?.nativeRuntimeMutationBatch) return null;
  const inputReadStart = performance.now();
  const jobs = [];
  for (const filePath of Array.from(new Set(files.map((file) => safeRealpath(file)))).sort()) {
    try {
      jobs.push({
        id: filePath,
        filePath,
        ext: path23.extname(filePath).toLowerCase(),
        code: fs22.readFileSync(filePath, "utf8")
      });
    } catch {
      return null;
    }
  }
  const inputReadMs = performance.now() - inputReadStart;
  const nativeMutationStart = performance.now();
  const transformed = native.nativeRuntimeMutationBatch(jobs, parserMode);
  const nativeMutationMs = performance.now() - nativeMutationStart;
  if (transformed.length !== jobs.length || transformed.some((result) => result.error)) {
    return null;
  }
  const aggregationStart = performance.now();
  const aggregated = /* @__PURE__ */ new Map();
  for (const result of transformed) {
    const importerPath = result.filePath ?? result.file_path ?? result.id;
    const sourceHash = result.sourceHash ?? result.source_hash;
    const staticSpecifiers = result.staticSpecifiers ?? result.static_specifiers;
    const dynamicSpecifiers = result.dynamicSpecifiers ?? result.dynamic_specifiers;
    const runtimeDemands = result.runtimeDemands ?? result.runtime_demands;
    if (!sourceHash || !Array.isArray(staticSpecifiers) || !Array.isArray(dynamicSpecifiers) || !Array.isArray(runtimeDemands)) {
      return null;
    }
    for (const record of runtimeDemands) {
      if (!isBareSpecifier(record.specifier)) continue;
      const key = `${importerPath}\0${record.specifier}`;
      let fact = aggregated.get(key);
      if (!fact) {
        fact = {
          importerPath,
          specifier: record.specifier,
          usedExports: [],
          hasNamespace: false,
          hasExportStar: false,
          isDynamic: false
        };
        aggregated.set(key, fact);
      }
      const exports = new Set(fact.usedExports);
      for (const imported of record.usedExports ?? []) exports.add(imported);
      fact.usedExports = Array.from(exports).sort();
      fact.hasNamespace = fact.hasNamespace || record.hasNamespace;
      fact.hasExportStar = fact.hasExportStar || record.hasExportStar;
      fact.isDynamic = fact.isDynamic || record.isDynamic;
    }
  }
  const demands = Array.from(aggregated.values()).sort((left, right) => {
    const importerOrder = compareCodeUnitStrings(left.importerPath, right.importerPath);
    return importerOrder !== 0 ? importerOrder : compareCodeUnitStrings(left.specifier, right.specifier);
  });
  const aggregationMs = performance.now() - aggregationStart;
  return {
    demands,
    mutations: transformed,
    profile: { inputReadMs, nativeMutationMs, aggregationMs }
  };
}
function resolveDepEntryForBareImport(spec, importerAbs) {
  const resolved = native?.resolveModule ? native.resolveModule(spec, importerAbs) : null;
  const kind = resolved?.kind;
  if (!resolved || kind === "Builtin" || kind === "Virtual" || kind === "NotFound") return null;
  const fsPath = resolved?.fsPath ?? resolved?.fs_path ?? null;
  if (typeof fsPath !== "string" || fsPath.length === 0) return null;
  const pkg = resolved?.pkg ?? null;
  const packageName = pkg && typeof pkg.name === "string" && pkg.name.length > 0 ? pkg.name : spec;
  const packageVersion = pkg && typeof pkg.version === "string" && pkg.version.length > 0 ? pkg.version : "0.0.0";
  const subpath = computeSubpathFromEntryPath(fsPath);
  const dep = registerDepEntry({
    entryPath: fsPath,
    packageName,
    packageVersion,
    subpath
  });
  const moduleFormat = kind === "PkgEsm" ? "esm" : kind === "PkgCjs" ? "cjs" : "unknown";
  return { fileName: dep.fileName, entryPath: fsPath, packageName, packageVersion, moduleFormat };
}
function safeRealpath(absPath) {
  const resolved = path23.resolve(absPath);
  try {
    const nativeFn = fs22.realpathSync.native;
    return nativeFn ? nativeFn(resolved) : fs22.realpathSync(resolved);
  } catch {
    return resolved;
  }
}
function dedupeSortedStrings2(values) {
  const sorted = Array.from(values).map((value) => typeof value === "string" ? value : "").filter(Boolean).sort();
  const unique = [];
  for (const name of sorted) {
    if (unique.length === 0 || unique[unique.length - 1] !== name) unique.push(name);
  }
  return unique;
}
function buildCanonicalDepFileNameIndex(entries) {
  const out = /* @__PURE__ */ new Map();
  for (const entry of entries) {
    const fileName = typeof entry?.fileName === "string" ? entry.fileName : "";
    const entryPath = typeof entry?.entryPath === "string" ? entry.entryPath : "";
    if (!fileName || !entryPath) continue;
    const key = safeRealpath(entryPath);
    if (!out.has(key)) out.set(key, fileName);
  }
  return out;
}
function canonicalDepEntryPath(entryPath) {
  return safeRealpath(entryPath);
}
function canonicalizeDepFileName(fileName, entryPath, canonicalFileNamesByEntryPath, canonicalPathOf = safeRealpath) {
  if (!fileName || !entryPath || !canonicalFileNamesByEntryPath || canonicalFileNamesByEntryPath.size === 0) {
    return fileName;
  }
  return canonicalFileNamesByEntryPath.get(canonicalPathOf(entryPath)) ?? fileName;
}
function canonicalizeDepUsageIndex(index, canonicalFileNamesByEntryPath) {
  if (!canonicalFileNamesByEntryPath || canonicalFileNamesByEntryPath.size === 0) {
    return index;
  }
  const out = /* @__PURE__ */ new Map();
  for (const usage of index.values()) {
    const canonicalFileName = canonicalizeDepFileName(
      usage.fileName,
      usage.entryPath,
      canonicalFileNamesByEntryPath
    );
    const existing = out.get(canonicalFileName);
    if (!existing) {
      out.set(canonicalFileName, {
        ...usage,
        fileName: canonicalFileName,
        usedExports: dedupeSortedStrings2(usage.usedExports),
        importerKeys: dedupeSortedStrings2(usage.importerKeys),
        entryRootKeys: dedupeSortedStrings2(usage.entryRootKeys)
      });
      continue;
    }
    existing.usedExports = dedupeSortedStrings2([
      ...existing.usedExports,
      ...Array.isArray(usage.usedExports) ? usage.usedExports : []
    ]);
    existing.hasNamespace = existing.hasNamespace || usage.hasNamespace;
    existing.hasExportStar = existing.hasExportStar || usage.hasExportStar;
    existing.importerKeys = dedupeSortedStrings2([
      ...Array.isArray(existing.importerKeys) ? existing.importerKeys : [],
      ...Array.isArray(usage.importerKeys) ? usage.importerKeys : []
    ]);
    existing.entryRootKeys = dedupeSortedStrings2([
      ...Array.isArray(existing.entryRootKeys) ? existing.entryRootKeys : [],
      ...Array.isArray(usage.entryRootKeys) ? usage.entryRootKeys : []
    ]);
  }
  return out;
}
function normalizeAllowedRoots(roots) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const root of roots) {
    if (typeof root !== "string" || root.length === 0) continue;
    const normalized = safeRealpath(root).replace(/[\\\/]+$/, "");
    if (!normalized) continue;
    if (seen.has(normalized)) continue;
    seen.add(normalized);
    out.push(normalized);
  }
  out.sort();
  return out;
}
function isWithinAllowedRoots(absPath, allowedRoots) {
  for (const root of allowedRoots) {
    if (absPath === root) return true;
    if (absPath.startsWith(root + path23.sep)) return true;
  }
  return false;
}
function normalizeProjectKey(rootDir, absPath) {
  const normalizedRoot = safeRealpath(rootDir);
  const normalizedPath = safeRealpath(absPath);
  const rel = path23.relative(normalizedRoot, normalizedPath).replace(/\\/g, "/");
  if (!rel || rel === ".") return ".";
  return rel;
}
async function scanDepUsageFacts(options) {
  const { rootDir, entries } = options;
  const allowedRoots = normalizeAllowedRoots(
    Array.isArray(options.allowedRoots) && options.allowedRoots.length ? options.allowedRoots : [rootDir]
  );
  const usage = /* @__PURE__ */ new Map();
  const queue = [];
  const visitedFiles = /* @__PURE__ */ new Set();
  const runtimeDemands = /* @__PURE__ */ new Map();
  for (const entry of entries) {
    if (typeof entry !== "string" || entry.length === 0) continue;
    const abs = path23.isAbsolute(entry) ? entry : path23.resolve(rootDir, entry);
    queue.push({
      absPath: abs,
      entryRootKey: normalizeProjectKey(rootDir, abs)
    });
  }
  while (queue.length) {
    const queued = queue.shift();
    const absPath = safeRealpath(queued.absPath);
    const entryRootKey = queued.entryRootKey;
    const visitKey = `${absPath}\0${entryRootKey}`;
    if (visitedFiles.has(visitKey)) continue;
    visitedFiles.add(visitKey);
    if (!isWithinAllowedRoots(absPath, allowedRoots)) continue;
    if (absPath.includes(`${path23.sep}node_modules${path23.sep}`)) continue;
    const ext = path23.extname(absPath).toLowerCase();
    if (!SCAN_EXTS.has(ext)) continue;
    if (absPath.endsWith(".d.ts")) continue;
    if (!fs22.existsSync(absPath)) continue;
    let code = "";
    try {
      code = fs22.readFileSync(absPath, "utf8");
    } catch {
      continue;
    }
    const records = parseModuleForUsage(absPath, code);
    if (!records) continue;
    for (const record of records) {
      const source = record.source;
      if (typeof source !== "string" || source.length === 0) continue;
      const resolvedImport = resolveImport(source, absPath);
      const resolvedLocalImport = resolvedImport && isWithinAllowedRoots(safeRealpath(resolvedImport), allowedRoots) && !resolvedImport.includes(`${path23.sep}node_modules${path23.sep}`) ? resolvedImport : null;
      if (resolvedLocalImport) {
        queue.push({ absPath: resolvedLocalImport, entryRootKey });
        continue;
      }
      if (isBareSpecifier(source)) {
        const demandKey = `${absPath}\0${source}`;
        let demand = runtimeDemands.get(demandKey);
        if (!demand) {
          demand = {
            importerPath: absPath,
            specifier: source,
            usedExports: [],
            hasNamespace: false,
            hasExportStar: false,
            isDynamic: false
          };
          runtimeDemands.set(demandKey, demand);
        }
        const demandedExports = new Set(demand.usedExports);
        for (const imported of record.imported) {
          if (imported.kind === "namespace") demand.hasNamespace = true;
          if (imported.kind === "export-star") demand.hasExportStar = true;
          if (imported.kind === "default") demandedExports.add("default");
          if (imported.kind === "named" && imported.name) demandedExports.add(imported.name);
        }
        demand.usedExports = Array.from(demandedExports).sort(compareCodeUnitStrings);
        demand.isDynamic = demand.isDynamic || record.isDynamic;
        const resolved = resolveDepEntryForBareImport(source, absPath);
        if (!resolved) continue;
        const key = resolved.fileName;
        let item = usage.get(key);
        if (!item) {
          item = {
            fileName: resolved.fileName,
            entryPath: resolved.entryPath,
            packageName: resolved.packageName,
            packageVersion: resolved.packageVersion,
            moduleFormat: resolved.moduleFormat,
            used: /* @__PURE__ */ new Set(),
            hasNamespace: false,
            hasExportStar: false,
            importers: /* @__PURE__ */ new Set(),
            entryRoots: /* @__PURE__ */ new Set()
          };
          usage.set(key, item);
        }
        item.importers.add(normalizeProjectKey(rootDir, absPath));
        item.entryRoots.add(entryRootKey);
        for (const imp of record.imported) {
          if (imp.kind === "namespace") item.hasNamespace = true;
          if (imp.kind === "export-star") item.hasExportStar = true;
          if (imp.kind === "default") item.used.add("default");
          if (imp.kind === "named" && imp.name) item.used.add(imp.name);
        }
        const recordNames = record.imported.filter(
          (imp) => imp.kind === "default" || imp.kind === "named" && Boolean(imp.name)
        ).length;
        if (record.isDynamic || recordNames === 0) item.hasNamespace = true;
        continue;
      }
    }
  }
  const out = /* @__PURE__ */ new Map();
  for (const item of usage.values()) {
    out.set(item.fileName, {
      fileName: item.fileName,
      entryPath: item.entryPath,
      packageName: item.packageName,
      packageVersion: item.packageVersion,
      moduleFormat: item.moduleFormat,
      usedExports: dedupeSortedStrings2(item.used.values()),
      hasNamespace: item.hasNamespace,
      hasExportStar: item.hasExportStar,
      importerKeys: dedupeSortedStrings2(item.importers.values()),
      entryRootKeys: dedupeSortedStrings2(item.entryRoots.values())
    });
  }
  const orderedRuntimeDemands = Array.from(runtimeDemands.values()).sort((left, right) => {
    const importerOrder = compareCodeUnitStrings(left.importerPath, right.importerPath);
    return importerOrder !== 0 ? importerOrder : compareCodeUnitStrings(left.specifier, right.specifier);
  });
  return { usage: out, runtimeDemands: orderedRuntimeDemands };
}
function demandNeedsCompleteEntry(d) {
  return d.isDynamic === true || (d.usedExports ?? []).every((name) => typeof name !== "string" || name.trim() === "");
}
function usageIndexFromRuntimeDemands(demands, rootDir, entryRoots) {
  const entryRootKeys = entryRoots.map((e) => normalizeProjectKey(rootDir, e));
  const usage = /* @__PURE__ */ new Map();
  for (const d of demands) {
    if (!isBareSpecifier(d.specifier)) continue;
    const resolved = resolveDepEntryForBareImport(d.specifier, d.importerPath);
    if (!resolved) continue;
    const key = resolved.fileName;
    let item = usage.get(key);
    if (!item) {
      item = {
        fileName: resolved.fileName,
        entryPath: resolved.entryPath,
        packageName: resolved.packageName,
        packageVersion: resolved.packageVersion,
        moduleFormat: resolved.moduleFormat,
        used: /* @__PURE__ */ new Set(),
        hasNamespace: false,
        hasExportStar: false,
        importers: /* @__PURE__ */ new Set(),
        entryRoots: /* @__PURE__ */ new Set()
      };
      usage.set(key, item);
    }
    item.importers.add(normalizeProjectKey(rootDir, d.importerPath));
    for (const r of entryRootKeys) item.entryRoots.add(r);
    if (d.hasNamespace || demandNeedsCompleteEntry(d)) item.hasNamespace = true;
    if (d.hasExportStar) item.hasExportStar = true;
    for (const e of d.usedExports ?? []) item.used.add(e);
  }
  const out = /* @__PURE__ */ new Map();
  for (const item of usage.values()) {
    out.set(item.fileName, {
      fileName: item.fileName,
      entryPath: item.entryPath,
      packageName: item.packageName,
      packageVersion: item.packageVersion,
      moduleFormat: item.moduleFormat,
      usedExports: dedupeSortedStrings2(item.used.values()),
      hasNamespace: item.hasNamespace,
      hasExportStar: item.hasExportStar,
      importerKeys: dedupeSortedStrings2(item.importers.values()),
      entryRootKeys: dedupeSortedStrings2(item.entryRoots.values())
    });
  }
  return out;
}
async function scanDepUsage(options) {
  return (await scanDepUsageFacts(options)).usage;
}
async function scanDepEntryPaths(options) {
  const { rootDir, entries } = options;
  const allowedRoots = normalizeAllowedRoots(
    Array.isArray(options.allowedRoots) && options.allowedRoots.length ? options.allowedRoots : [rootDir]
  );
  const queue = [];
  const visitedFiles = /* @__PURE__ */ new Set();
  const entryPaths = /* @__PURE__ */ new Map();
  for (const entry of entries) {
    if (typeof entry !== "string" || entry.length === 0) continue;
    queue.push(path23.isAbsolute(entry) ? entry : path23.resolve(rootDir, entry));
  }
  while (queue.length) {
    const absPath = safeRealpath(queue.shift());
    if (visitedFiles.has(absPath)) continue;
    visitedFiles.add(absPath);
    if (!isWithinAllowedRoots(absPath, allowedRoots)) continue;
    if (absPath.includes(`${path23.sep}node_modules${path23.sep}`)) continue;
    const ext = path23.extname(absPath).toLowerCase();
    if (!SCAN_EXTS.has(ext)) continue;
    if (absPath.endsWith(".d.ts")) continue;
    if (!fs22.existsSync(absPath)) continue;
    let code = "";
    try {
      code = fs22.readFileSync(absPath, "utf8");
    } catch {
      continue;
    }
    const records = parseModuleForUsage(absPath, code);
    if (!records) continue;
    for (const record of records) {
      const source = record.source;
      if (typeof source !== "string" || source.length === 0) continue;
      const resolvedImport = resolveImport(source, absPath);
      const resolvedLocalImport = resolvedImport && isWithinAllowedRoots(safeRealpath(resolvedImport), allowedRoots) && !resolvedImport.includes(`${path23.sep}node_modules${path23.sep}`) ? resolvedImport : null;
      if (resolvedLocalImport) {
        queue.push(resolvedLocalImport);
        continue;
      }
      if (!isBareSpecifier(source)) continue;
      const resolved = resolveDepEntryForBareImport(source, absPath);
      if (!resolved || !resolved.entryPath.includes("node_modules")) continue;
      const canonicalEntryPath = safeRealpath(resolved.entryPath);
      if (!entryPaths.has(canonicalEntryPath)) {
        entryPaths.set(canonicalEntryPath, {
          entryPath: canonicalEntryPath,
          packageName: resolved.packageName
        });
      }
    }
  }
  return Array.from(entryPaths.values()).sort((a, b) => a.entryPath.localeCompare(b.entryPath));
}

// src/core/production-readiness-authority.ts
import fs23 from "fs";
import path24 from "path";
var PRODUCTION_READINESS_AUTHORITY_VERSION = 1;
var PRODUCTION_READINESS_RECORD_KIND = "deploy-ready.v1";
var PRODUCTION_OUTPUT_LAYOUT_0139_MEMBERSHIP = `routing-manifest:${ROUTING_MANIFEST_FILE};compatibility-projection:${COMPATIBILITY_ROUTING_MANIFEST_FILE}`;
var PRODUCTION_OUTPUT_LAYOUT = `${PRODUCTION_OUTPUT_LAYOUT_0139_MEMBERSHIP};chunk-url:content-linked.v1`;
var LEGACY_PRODUCTION_OUTPUT_LAYOUT = `routing-manifest:${COMPATIBILITY_ROUTING_MANIFEST_FILE}`;
function isCompressionEvidenceComplete(compression) {
  if (compression.state === "disabled") return compression.manifestHash === null;
  return compression.state === "verified" && !!compression.manifestHash;
}
function resolveProductionReadinessRecordPath(ionifyDir) {
  return path24.join(ionifyDir, "production-readiness", "deploy-ready.v1.json");
}
function stableJson(value) {
  return JSON.stringify(normalizeForStableJson(value));
}
function hashStable(value) {
  return getCacheKey(stableJson(value));
}
function hashFileIfExists(filePath) {
  try {
    const stat = fs23.statSync(filePath);
    if (!stat.isFile()) return null;
    return getCacheKey(fs23.readFileSync(filePath));
  } catch {
    return null;
  }
}
var planHashOfReadinessProof = /* @__PURE__ */ new WeakMap();
var productionPlanHashComputations = 0;
function takeProductionPlanHashComputations() {
  const count = productionPlanHashComputations;
  productionPlanHashComputations = 0;
  return count;
}
function computeProductionPlanHash(plan) {
  productionPlanHashComputations += 1;
  return hashStable({
    entries: [...plan.entries].sort(),
    chunks: plan.chunks.map((chunk) => ({
      id: chunk.id,
      entry: chunk.entry,
      shared: chunk.shared,
      consumers: [...chunk.consumers ?? []].sort(),
      css: [...chunk.css ?? []].sort(),
      assets: [...chunk.assets ?? []].sort(),
      modules: chunk.modules.map((mod) => ({
        id: mod.id,
        fsPath: mod.fsPath ?? null,
        hash: mod.hash ?? null,
        kind: mod.kind,
        deps: [...mod.deps ?? []].sort(),
        dynamicDeps: [...mod.dynamicDeps ?? []].sort(),
        dependencyFormat: mod.dependencyFormat ?? null,
        usedExports: mod.usedExports ? [...mod.usedExports].sort() : null,
        dependencyAbiHash: mod.dependencyAbiHash ?? null,
        sideEffects: mod.sideEffects ?? null
      }))
    }))
  });
}
function computeCssPublicationHash(artifacts) {
  return hashStable({ version: 1, artifacts });
}
function readRecordedCssPublication(record) {
  const artifacts = record?.proofs.css?.artifacts;
  const bound = record?.identity.cssPublicationHash;
  if (!artifacts || typeof artifacts !== "object" || !bound) return null;
  return computeCssPublicationHash(artifacts) === bound ? artifacts : null;
}
function computeTier4ChunkManifestHash(artifacts) {
  return hashStable(
    artifacts.map((artifact) => ({
      id: artifact.id,
      files: {
        js: [...artifact.files.js ?? []].sort(),
        css: [...artifact.files.css ?? []].sort(),
        assets: [...artifact.files.assets ?? []].sort()
      }
    }))
  );
}
function computeDistOutputManifestHash(input) {
  return hashStable({
    manifestHash: input.manifestHash,
    buildStatsHash: input.buildStatsHash,
    assetsManifestHash: input.assetsManifestHash ?? null,
    indexHtmlHash: input.indexHtmlHash ?? null,
    compatibilityManifestHash: input.compatibilityManifestHash ?? null
  });
}
function computePublicAssetManifestHash(input) {
  return hashStable({
    assets: input.assets.map((asset) => ({
      file: asset.file,
      bytes: asset.bytes,
      hash: asset.hash
    })),
    conflicts: [...input.conflicts].sort(),
    reserved: [...input.reserved ?? []].sort()
  });
}
var PRODUCTION_EMISSION_INPUTS_VERSION = 2;
var CSS_LAZY_ATTACH_MODE = "route-await-load-v1";
function computeProductionEmissionInputsHash(inputs) {
  const sourcemaps = typeof inputs.sourcemaps === "string" ? inputs.sourcemaps : "";
  return hashStable({
    version: PRODUCTION_EMISSION_INPUTS_VERSION,
    mode: inputs.mode,
    defineHash: inputs.defineHash,
    indexHtmlHash: inputs.indexHtml === null ? null : getCacheKey(inputs.indexHtml),
    minify: inputs.minify,
    // Only minified output is printed under a print mode.
    minifyPrintMode: inputs.minify ? inputs.minifyPrintMode : null,
    treeshakeMode: inputs.treeshakeMode,
    // OB-49 (C-lazy): lazy-route stylesheets ship with their route chunk, which awaits them.
    // Engines before C-lazy promoted them to the eager HTML surface under the same version,
    // so their records must not grant W0/W0b/incremental-base reuse to this engine.
    cssLazyAttach: CSS_LAZY_ATTACH_MODE,
    // Native applies `enable && flag`.
    scopeHoist: {
      inlineFunctions: inputs.scopeHoist.enable && inputs.scopeHoist.inlineFunctions,
      constantFolding: inputs.scopeHoist.enable && inputs.scopeHoist.constantFolding,
      combineVariables: inputs.scopeHoist.enable && inputs.scopeHoist.combineVariables
    },
    sourcemaps: {
      // The bundler writes .map files only for exactly "true"; native accepts any ASCII case.
      emit: sourcemaps === "true",
      native: sourcemaps.toLowerCase() === "true"
    }
  });
}
function requireNativeMinifyPrintMode(native2) {
  const report = typeof native2?.minifyPrintMode === "function" ? native2.minifyPrintMode() : void 0;
  if (typeof report !== "string" || report.trim().length === 0) {
    throw new Error(
      "[Build] The native engine does not report its minify print mode, so it does not match this @ionify/ionify CLI. Reinstall @ionify/ionify so the CLI and its native binary come from the same release."
    );
  }
  return report;
}
function provenCompatibilityPathHashes(record) {
  const hashes = /* @__PURE__ */ new Set();
  if (!record) return hashes;
  const layout = record.proofs.dist.layout ?? record.identity.outputLayout ?? LEGACY_PRODUCTION_OUTPUT_LAYOUT;
  if (layout === PRODUCTION_OUTPUT_LAYOUT || layout === PRODUCTION_OUTPUT_LAYOUT_0139_MEMBERSHIP) {
    if (record.proofs.dist.compatibilityManifestHash) hashes.add(record.proofs.dist.compatibilityManifestHash);
  } else if (layout === LEGACY_PRODUCTION_OUTPUT_LAYOUT) {
    if (record.proofs.dist.manifestHash) hashes.add(record.proofs.dist.manifestHash);
  }
  return hashes;
}
function createProductionReadinessRecord(input) {
  const workspaceHash = hashStable({
    workspaceRoot: input.workspaceRoot,
    projectRoot: input.projectRoot
  });
  const productionPlanHash = (input.planProvenByReadinessProof ? planHashOfReadinessProof.get(input.plan) : void 0) ?? computeProductionPlanHash(input.plan);
  const tier4ChunkManifestHash = computeTier4ChunkManifestHash(input.artifacts);
  const distOutputManifestHash = computeDistOutputManifestHash(input.dist);
  const publicAssetManifestHash = computePublicAssetManifestHash(input.publicAssets);
  const compressionManifestHash = input.compression.manifestHash ?? null;
  const compressionState = input.compression.state;
  const hasRequiredOutputProofs = input.configHash.length > 0 && input.depsHash.length > 0 && input.emissionInputsHash.length > 0 && input.dist.manifestHash.length > 0 && input.dist.buildStatsHash.length > 0 && input.artifacts.length > 0;
  const state = hasRequiredOutputProofs && isCompressionEvidenceComplete({ state: compressionState, manifestHash: compressionManifestHash }) && input.publicAssets.conflicts.length === 0 ? "verified" : "partial";
  const identity = {
    praVersion: PRODUCTION_READINESS_AUTHORITY_VERSION,
    kind: PRODUCTION_READINESS_RECORD_KIND,
    productionPlanOutputVersion: PRODUCTION_PLAN_OUTPUT_VERSION,
    configHash: input.configHash,
    workspaceHash,
    depsHash: input.depsHash,
    productionPlanHash,
    tier4ChunkManifestHash,
    distOutputManifestHash,
    compressionManifestHash,
    compressionState,
    publicAssetManifestHash,
    integrityPolicyHash: input.integrityPolicyHash ?? null,
    engineVersion: input.engineVersion ?? getIonifyEngineVersion(),
    depsOptimizerOutputVersion: String(input.depsOptimizerOutputVersion),
    outputLayout: PRODUCTION_OUTPUT_LAYOUT,
    emissionInputsHash: input.emissionInputsHash,
    ...input.cssPublication ? { cssPublicationHash: computeCssPublicationHash(input.cssPublication) } : {}
  };
  return {
    version: PRODUCTION_READINESS_AUTHORITY_VERSION,
    kind: PRODUCTION_READINESS_RECORD_KIND,
    state,
    identityHash: hashStable(identity),
    identity,
    proofs: {
      workspace: {
        workspaceRoot: input.workspaceRoot,
        projectRoot: input.projectRoot
      },
      dist: {
        manifestHash: input.dist.manifestHash,
        buildStatsHash: input.dist.buildStatsHash,
        assetsManifestHash: input.dist.assetsManifestHash ?? null,
        indexHtmlHash: input.dist.indexHtmlHash ?? null,
        compatibilityManifestHash: input.dist.compatibilityManifestHash ?? null,
        ...input.dist.outDir ? { outDir: input.dist.outDir } : {},
        ...input.dist.supersededBuildStatsHash ? { supersededBuildStatsHash: input.dist.supersededBuildStatsHash } : {},
        ...input.dist.pendingBuildStatsHash ? { pendingBuildStatsHash: input.dist.pendingBuildStatsHash } : {}
      },
      compression: {
        state: compressionState,
        manifestHash: compressionManifestHash
      },
      publicAssets: {
        assets: input.publicAssets.assets.map((asset) => ({ ...asset })),
        conflicts: [...input.publicAssets.conflicts].sort(),
        reserved: [...input.publicAssets.reserved ?? []].sort(),
        root: input.publicAssets.root ?? null
      },
      ...input.cssPublication ? { css: { artifacts: { ...input.cssPublication } } } : {}
    },
    metadata: {
      updatedAt: input.updatedAt ?? (/* @__PURE__ */ new Date()).toISOString(),
      producer: "build"
    }
  };
}
function createPartialProductionReadinessRecord(input) {
  const workspaceHash = hashStable({
    workspaceRoot: input.workspaceRoot,
    projectRoot: input.projectRoot
  });
  const identity = {
    praVersion: PRODUCTION_READINESS_AUTHORITY_VERSION,
    kind: PRODUCTION_READINESS_RECORD_KIND,
    productionPlanOutputVersion: PRODUCTION_PLAN_OUTPUT_VERSION,
    configHash: input.configHash,
    workspaceHash,
    depsHash: input.depsHash,
    productionPlanHash: computeProductionPlanHash(input.plan),
    tier4ChunkManifestHash: input.tier4ChunkManifestHash ?? null,
    distOutputManifestHash: null,
    compressionManifestHash: null,
    compressionState: "missing",
    publicAssetManifestHash: null,
    integrityPolicyHash: input.integrityPolicyHash ?? null,
    engineVersion: input.engineVersion ?? getIonifyEngineVersion(),
    depsOptimizerOutputVersion: String(input.depsOptimizerOutputVersion),
    outputLayout: PRODUCTION_OUTPUT_LAYOUT
  };
  return {
    version: PRODUCTION_READINESS_AUTHORITY_VERSION,
    kind: PRODUCTION_READINESS_RECORD_KIND,
    state: "partial",
    identityHash: hashStable(identity),
    identity,
    proofs: {
      workspace: {
        workspaceRoot: input.workspaceRoot,
        projectRoot: input.projectRoot
      },
      dist: {
        manifestHash: null,
        buildStatsHash: null,
        assetsManifestHash: null,
        indexHtmlHash: null
      },
      compression: {
        state: "missing",
        manifestHash: null
      },
      publicAssets: {
        assets: [],
        conflicts: []
      }
    },
    metadata: {
      updatedAt: input.updatedAt ?? (/* @__PURE__ */ new Date()).toISOString(),
      producer: input.producer
    }
  };
}
function resolveDistContentProofStampDir(ionifyDir) {
  return path24.join(ionifyDir, "production-readiness", "dist-content-proof-required");
}
function stampDistContentProofRequired(ionifyDir, producer) {
  const dir = resolveDistContentProofStampDir(ionifyDir);
  fs23.mkdirSync(dir, { recursive: true });
  const token = `${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const tmpPath = path24.join(dir, `.${token}.tmp`);
  const fd = fs23.openSync(tmpPath, "w");
  try {
    fs23.writeFileSync(fd, `${JSON.stringify({ version: 1, producer, token, at: (/* @__PURE__ */ new Date()).toISOString() })}
`, "utf8");
    fs23.fsyncSync(fd);
  } finally {
    fs23.closeSync(fd);
  }
  fs23.renameSync(tmpPath, path24.join(dir, `${token}.json`));
  try {
    const dirFd = fs23.openSync(dir, "r");
    try {
      fs23.fsyncSync(dirFd);
    } finally {
      fs23.closeSync(dirFd);
    }
  } catch {
  }
}
function readDistContentProofStamps(ionifyDir) {
  try {
    return fs23.readdirSync(resolveDistContentProofStampDir(ionifyDir)).filter((name) => name.endsWith(".json") && !name.startsWith(".")).map((name) => name.slice(0, -".json".length)).sort();
  } catch {
    return [];
  }
}
function clearDistContentProofStamps(ionifyDir, tokens) {
  const dir = resolveDistContentProofStampDir(ionifyDir);
  for (const token of tokens) fs23.rmSync(path24.join(dir, `${token}.json`), { force: true });
}
function writeProductionReadinessRecord(ionifyDir, record) {
  writeProductionReadinessRecordAtomic(ionifyDir, record);
}
function writeProductionReadinessRecordIfChanged(ionifyDir, record, current) {
  if (current && sameRecordExceptUpdatedAt(record, current) && fs23.existsSync(resolveProductionReadinessRecordPath(ionifyDir))) {
    return "unchanged";
  }
  writeProductionReadinessRecordAtomic(ionifyDir, record);
  return "written";
}
function sameRecordExceptUpdatedAt(a, b) {
  const { metadata: am, ...ar } = a;
  const { metadata: bm, ...br } = b;
  const { updatedAt: _au, ...amRest } = am ?? {};
  const { updatedAt: _bu, ...bmRest } = bm ?? {};
  return jsonValueEqual(ar, br) && jsonValueEqual(amRest, bmRest);
}
function jsonValueEqual(a, b) {
  if (a === b) return true;
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    const bb = b;
    return a.length === bb.length && a.every((value, index) => jsonValueEqual(value, bb[index]));
  }
  const ao = a;
  const bo = b;
  const ak = Object.keys(ao).filter((key) => ao[key] !== void 0);
  const bk = Object.keys(bo).filter((key) => bo[key] !== void 0);
  if (ak.length !== bk.length) return false;
  return ak.every((key) => bo[key] !== void 0 && jsonValueEqual(ao[key], bo[key]));
}
function writeProductionPublicationReadinessRecord(ionifyDir, record, publication) {
  if (record.state !== "partial" || record.metadata.producer !== "publish-contracts" && record.metadata.producer !== "publish-artifacts") {
    throw new Error("PRA publication admission requires a PAP-owned partial record");
  }
  const current = readProductionReadinessRecord(ionifyDir);
  if (current?.state === "verified" && publication.producedTransformArtifacts === 0 && sameProductionContractIdentity(current.identity, record.identity)) {
    return "verified-preserved";
  }
  const carried = carryOutputOwnershipEvidence(current, record);
  const claim = deriveOutputBaseClaim(current, record, publication.priorPublication ?? null);
  writeProductionReadinessRecordAtomic(
    ionifyDir,
    claim ? { ...carried, proofs: { ...carried.proofs, outputBaseClaim: claim } } : carried
  );
  return "partial-published";
}
function deriveOutputBaseClaim(current, record, prior) {
  let claim = null;
  if (current?.state === "verified") {
    if (prior && nonEmpty(prior.planHash) && nonEmpty(prior.planFileHash) && nonEmpty(prior.plannedDefineHash)) {
      const { outputBaseClaim: _nested, ...proofs } = current.proofs;
      claim = {
        version: 1,
        publication: { planHash: prior.planHash, planFileHash: prior.planFileHash, plannedDefineHash: prior.plannedDefineHash },
        record: { ...current, proofs }
      };
    }
  } else if (current?.state === "partial") {
    claim = readOutputBaseClaim(current);
  }
  if (!claim || !sameOutputBaseContract(claim.record.identity, record.identity)) return null;
  if (current?.proofs.workspace.workspaceRoot !== record.proofs.workspace.workspaceRoot) return null;
  if (current?.proofs.workspace.projectRoot !== record.proofs.workspace.projectRoot) return null;
  return claim;
}
function nonEmpty(value) {
  return typeof value === "string" && value.length > 0;
}
function sameOutputBaseContract(left, right) {
  return left.praVersion === right.praVersion && left.kind === right.kind && left.productionPlanOutputVersion === right.productionPlanOutputVersion && left.configHash === right.configHash && left.workspaceHash === right.workspaceHash && left.depsHash === right.depsHash && left.integrityPolicyHash === right.integrityPolicyHash && left.engineVersion === right.engineVersion && left.depsOptimizerOutputVersion === right.depsOptimizerOutputVersion && left.outputLayout === right.outputLayout;
}
function readOutputBaseClaim(record) {
  const claim = record?.state === "partial" ? record.proofs.outputBaseClaim : void 0;
  if (!claim || claim.version !== 1 || !claim.publication || !claim.record) return null;
  const { planHash, planFileHash, plannedDefineHash } = claim.publication;
  if (!nonEmpty(planHash) || !nonEmpty(planFileHash) || !nonEmpty(plannedDefineHash)) return null;
  const inner = claim.record;
  if (inner.state !== "verified" || !isProductionReadinessRecord(inner)) return null;
  if (inner.proofs.outputBaseClaim) return null;
  return claim;
}
function carryOutputOwnershipEvidence(current, record) {
  if (!current || current.proofs.workspace.workspaceRoot !== record.proofs.workspace.workspaceRoot || current.proofs.workspace.projectRoot !== record.proofs.workspace.projectRoot) {
    return record;
  }
  const hasDistEvidence = !!current.proofs.dist.manifestHash || !!current.proofs.dist.compatibilityManifestHash;
  const hasPublicEvidence = current.proofs.publicAssets.assets.length > 0;
  const carriedCompressionManifestHash = current.proofs.compression?.manifestHash ?? null;
  const hasCompressionEvidence = carriedCompressionManifestHash !== null;
  if (!hasDistEvidence && !hasPublicEvidence && !hasCompressionEvidence) return record;
  return {
    ...record,
    proofs: {
      ...record.proofs,
      compression: hasCompressionEvidence ? { state: "missing", manifestHash: carriedCompressionManifestHash } : record.proofs.compression,
      dist: hasDistEvidence ? {
        ...current.proofs.dist,
        layout: current.proofs.dist.layout ?? current.identity.outputLayout ?? LEGACY_PRODUCTION_OUTPUT_LAYOUT
      } : record.proofs.dist,
      publicAssets: hasPublicEvidence ? {
        ...current.proofs.publicAssets,
        assets: current.proofs.publicAssets.assets.map((asset) => ({ ...asset }))
      } : record.proofs.publicAssets
    }
  };
}
function writeProductionReadinessRecordAtomic(ionifyDir, record) {
  const recordPath = resolveProductionReadinessRecordPath(ionifyDir);
  fs23.mkdirSync(path24.dirname(recordPath), { recursive: true });
  const tmpPath = `${recordPath}.${process.pid}.${Date.now()}.tmp`;
  fs23.writeFileSync(tmpPath, `${JSON.stringify(record, null, 2)}
`, "utf8");
  fs23.renameSync(tmpPath, recordPath);
}
function sameProductionContractIdentity(left, right) {
  return left.praVersion === right.praVersion && left.kind === right.kind && left.productionPlanOutputVersion === right.productionPlanOutputVersion && left.configHash === right.configHash && left.workspaceHash === right.workspaceHash && left.depsHash === right.depsHash && left.productionPlanHash === right.productionPlanHash && left.integrityPolicyHash === right.integrityPolicyHash && left.engineVersion === right.engineVersion && left.depsOptimizerOutputVersion === right.depsOptimizerOutputVersion && left.outputLayout === right.outputLayout;
}
function readProductionReadinessRecord(ionifyDir) {
  const recordPath = resolveProductionReadinessRecordPath(ionifyDir);
  try {
    const raw = JSON.parse(fs23.readFileSync(recordPath, "utf8"));
    if (!isProductionReadinessRecord(raw)) return null;
    return raw;
  } catch {
    return null;
  }
}
function isVerifiedProductionReadinessForPlan(record, input) {
  if (!record || record.state !== "verified") return false;
  const identity = record.identity;
  if (identity.productionPlanOutputVersion !== PRODUCTION_PLAN_OUTPUT_VERSION) return false;
  if (identity.outputLayout !== PRODUCTION_OUTPUT_LAYOUT) return false;
  if (!identity.emissionInputsHash || identity.emissionInputsHash !== input.emissionInputsHash) return false;
  if (identity.configHash !== input.configHash) return false;
  if (identity.depsHash !== input.depsHash) return false;
  if (identity.depsOptimizerOutputVersion !== String(input.depsOptimizerOutputVersion)) return false;
  if (identity.engineVersion !== (input.engineVersion ?? getIonifyEngineVersion())) return false;
  if (identity.workspaceHash !== hashStable({
    workspaceRoot: input.workspaceRoot,
    projectRoot: input.projectRoot
  })) {
    return false;
  }
  const productionPlanHash = computeProductionPlanHash(input.plan);
  if (identity.productionPlanHash !== productionPlanHash) return false;
  planHashOfReadinessProof.set(input.plan, productionPlanHash);
  return true;
}
function isProductionReadinessRecord(value) {
  if (!value || typeof value !== "object") return false;
  const record = value;
  if (record.version !== PRODUCTION_READINESS_AUTHORITY_VERSION) return false;
  if (record.kind !== PRODUCTION_READINESS_RECORD_KIND) return false;
  if (typeof record.identityHash !== "string" || record.identityHash.length === 0) return false;
  if (!record.identity || typeof record.identity !== "object") return false;
  if (hashStable(record.identity) !== record.identityHash) return false;
  return true;
}
function normalizeForStableJson(value) {
  if (Array.isArray(value)) return value.map(normalizeForStableJson);
  if (!value || typeof value !== "object") return value;
  const out = {};
  for (const key of Object.keys(value).sort()) {
    out[key] = normalizeForStableJson(value[key]);
  }
  return out;
}
function getIonifyEngineVersion() {
  const candidates = ["../package.json", "../../package.json"];
  for (const candidate of candidates) {
    try {
      const pkgUrl = new URL(candidate, import.meta.url);
      const pkg = JSON.parse(fs23.readFileSync(pkgUrl, "utf8"));
      if (typeof pkg.version === "string" && pkg.version.length > 0) return pkg.version;
    } catch {
    }
  }
  try {
    const pkgPath = path24.resolve(process.cwd(), "node_modules", "ionify", "package.json");
    const pkg = JSON.parse(fs23.readFileSync(pkgPath, "utf8"));
    if (typeof pkg.version === "string" && pkg.version.length > 0) return pkg.version;
  } catch {
  }
  return "unknown";
}

// src/core/deps/vendor-pack-v2.ts
import fs24 from "fs";
import path25 from "path";

// src/core/deps/runtime-url.ts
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

// src/core/deps/vendor-pack-v2.ts
var DEPS_PREFIX = "/@deps/";
var IONIFY_VENDOR_PACK_V2_MARKER = "// ionify:vendor-pack-v2";
function readJsonFile(filePath) {
  if (!fs24.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs24.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}
function writeJsonFile(filePath, data) {
  try {
    fs24.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
  } catch {
  }
}
function vendorPackV2MemberKey(fileName) {
  return getCacheKey(`vp2:${fileName}`).slice(0, 12);
}
var VENDOR_PACK_EXPORT_READER = "function __ionifyReadExport(source, name) { try { return source[name]; } catch (_error) { return undefined; } }";
function vendorPackExportSnapshot(prefix, name) {
  return `export const ${prefix}__${name} = __ionifyReadExport(${prefix}__ns, ${JSON.stringify(name)});`;
}
function readVendorPackV2KeyFromDisk(depsRoot, packFileName) {
  const packPath = path25.join(depsRoot, packFileName);
  if (!fs24.existsSync(packPath)) return null;
  try {
    const head = fs24.readFileSync(packPath, "utf8").slice(0, 256);
    const match = head.match(/\/\/\s*ionify:vendor-pack-v2\s+([0-9a-fA-F]{32,})/);
    const key = match?.[1] ? String(match[1]).toLowerCase() : null;
    return key && /^[0-9a-f]{32,}$/.test(key) ? key : null;
  } catch {
    return null;
  }
}
function uniqueSorted(values) {
  const normalized = values.map((v) => String(v)).filter(Boolean).slice().sort();
  const unique = [];
  for (const v of normalized) {
    if (unique.length === 0 || unique[unique.length - 1] !== v) unique.push(v);
  }
  return unique;
}
function isPublishedArtifactFile(depsRoot, fileName) {
  if (!fileName.endsWith(".js") || path25.isAbsolute(fileName)) return false;
  const relative = path25.relative(path25.resolve(depsRoot), path25.resolve(depsRoot, fileName));
  if (!relative || path25.isAbsolute(relative) || relative === ".." || relative.startsWith(`..${path25.sep}`)) {
    return false;
  }
  return fs24.existsSync(path25.join(depsRoot, relative));
}
function createWrapperExportAbiReader(depsRoot) {
  let firstEntryByOutFile = null;
  const readManifest = () => {
    const index = /* @__PURE__ */ new Map();
    const manifestPath = path25.join(depsRoot, "manifest.json");
    if (!fs24.existsSync(manifestPath)) return index;
    try {
      const raw = JSON.parse(fs24.readFileSync(manifestPath, "utf8"));
      const entries = raw?.entries && typeof raw.entries === "object" ? raw.entries : {};
      for (const entry of Object.values(entries)) {
        const outFile = entry?.outFile ?? entry?.out_file;
        if (typeof outFile === "string" && !index.has(outFile)) index.set(outFile, entry);
      }
    } catch {
      return /* @__PURE__ */ new Map();
    }
    return index;
  };
  return (fileName) => {
    if (!firstEntryByOutFile) firstEntryByOutFile = readManifest();
    if (!firstEntryByOutFile.has(fileName)) return null;
    try {
      const entry = firstEntryByOutFile.get(fileName);
      const abi = entry?.exportAbi ?? entry?.export_abi;
      if (!abi || abi.version !== 1 || abi.uncertain === true) return null;
      const names = Array.isArray(abi.names) ? abi.names.filter((name) => typeof name === "string" && name.length > 0) : [];
      return uniqueSorted(names);
    } catch {
      return null;
    }
  };
}
function vendorPackV2MemberRegistryFile(code) {
  if (/\bfunction\s+__ionifyRequire\s*\(/.test(code)) return null;
  if (/\b(?:const|let|var)\s+__ionifyRequire\s*=/.test(code)) return null;
  const importRe = /^\s*import\s*\{([^}]*)\}\s*from\s*["']\/@deps\/([^"'?#]+)(?:[?#][^"']*)?["']\s*;?\s*$/gm;
  let registry2 = null;
  for (const match of code.matchAll(importRe)) {
    const names = match[1].split(",").map((part) => part.trim().split(/\s+as\s+/)[0]?.trim());
    if (!names.includes("__ionifyRequire")) continue;
    if (registry2 !== null && registry2 !== match[2]) return null;
    registry2 = match[2];
  }
  return registry2;
}
function parseWrapperForVendorPackV2(depsRoot, fileName, exportAbiNamesOf) {
  const wrapperPath = path25.join(depsRoot, fileName);
  if (!fs24.existsSync(wrapperPath)) return null;
  let code = "";
  try {
    code = fs24.readFileSync(wrapperPath, "utf8");
  } catch {
    return null;
  }
  const abiExportNames = exportAbiNamesOf(fileName);
  if (code.includes("export * from") && !abiExportNames) return null;
  const entryIdMatch = code.match(/const __exports = __ionifyRequire\(["']([^"']+)["']\);/);
  const entryId = entryIdMatch?.[1] ?? null;
  if (!entryId) return null;
  const cssImports = [];
  for (const match of code.matchAll(/import\s+["']([^"']+\?inline)["'];\s*/g)) {
    const url = match[1];
    if (typeof url === "string" && url.length > 0) cssImports.push(url);
  }
  const exportNames = abiExportNames ?? [];
  if (!abiExportNames) {
    for (const match of code.matchAll(
      /export\s+\{\s*__ionify_export_[A-Za-z0-9_$]+\s+as\s+([A-Za-z0-9_$]+)\s*\}\s*;\s*/g
    )) {
      const name = match[1];
      if (typeof name === "string" && name.length > 0) exportNames.push(name);
    }
  }
  return {
    entryId,
    cssImports: uniqueSorted(cssImports),
    exportNames: uniqueSorted(exportNames),
    registryFile: vendorPackV2MemberRegistryFile(code)
  };
}
var VendorPackV2IndexManager = class {
  depsRoot;
  depsHash;
  outputVersion;
  indexPath;
  allowPackFilePrefix;
  log;
  packFileToSharedFile = /* @__PURE__ */ new Map();
  packFileToKey = /* @__PURE__ */ new Map();
  packFileToChunkFiles = /* @__PURE__ */ new Map();
  fileNameToPackFile = /* @__PURE__ */ new Map();
  usageIndexHash = null;
  constructor(options) {
    this.depsRoot = options.depsRoot;
    this.depsHash = options.depsHash;
    this.outputVersion = options.outputVersion;
    this.indexPath = path25.join(this.depsRoot, "vendor-pack.v2.index.json");
    this.allowPackFilePrefix = options.allowPackFilePrefix ?? null;
    this.log = options.log ?? {};
  }
  setUsageIndexHash(hash) {
    const cleaned = hash && typeof hash === "string" ? hash.trim().toLowerCase() : "";
    const next = cleaned && /^[0-9a-f]{32,}$/.test(cleaned) ? cleaned : null;
    if (this.usageIndexHash === next) return;
    this.usageIndexHash = next;
    this.writeIndex();
  }
  writeIndex() {
    const packKeys = Array.from(this.packFileToSharedFile.keys()).sort();
    const packObj = {};
    const keyObj = {};
    const chunkObj = {};
    for (const packFile of packKeys) {
      const shared = this.packFileToSharedFile.get(packFile);
      if (shared) packObj[packFile] = shared;
      const key = this.packFileToKey.get(packFile);
      if (key) {
        const cleaned = key.trim().toLowerCase();
        keyObj[packFile] = cleaned;
      }
      const chunkFiles = this.packFileToChunkFiles.get(packFile);
      if (chunkFiles && chunkFiles.length > 0) {
        const unique = uniqueSorted(chunkFiles);
        chunkObj[packFile] = unique;
      }
    }
    const fileObj = {};
    const fileKeys = Array.from(this.fileNameToPackFile.keys()).sort();
    for (const fileName of fileKeys) {
      const packFile = this.fileNameToPackFile.get(fileName);
      if (packFile) fileObj[fileName] = packFile;
    }
    let routingBody = `vendor-pack-v2-index:v1:${this.depsHash}
`;
    for (const packFile of packKeys) {
      const shared = packObj[packFile];
      if (shared) routingBody += `shared:${packFile}=${shared}
`;
    }
    for (const packFile of packKeys) {
      const key = keyObj[packFile];
      if (key) routingBody += `key:${packFile}=${key}
`;
    }
    for (const packFile of packKeys) {
      const files = chunkObj[packFile];
      if (files && files.length > 0) routingBody += `chunks:${packFile}=${files.join(",")}
`;
    }
    for (const fileName of fileKeys) {
      const packFile = fileObj[fileName];
      if (packFile) routingBody += `route:${fileName}=${packFile}
`;
    }
    const payload = {
      version: 1,
      depsHash: this.depsHash,
      outputVersion: this.outputVersion,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      usageIndexHash: this.usageIndexHash,
      packFileToSharedFile: packObj,
      packFileToKey: keyObj,
      packFileToChunkFiles: chunkObj,
      fileNameToPackFile: fileObj
    };
    payload.packIndexHash = getCacheKey(routingBody);
    writeJsonFile(this.indexPath, payload);
  }
  loadFromDisk() {
    this.packFileToSharedFile.clear();
    this.packFileToKey.clear();
    this.packFileToChunkFiles.clear();
    this.fileNameToPackFile.clear();
    const raw = readJsonFile(this.indexPath);
    if (!raw || raw.version !== 1 || raw.depsHash !== this.depsHash || raw.outputVersion !== this.outputVersion) {
      return;
    }
    this.usageIndexHash = typeof raw.usageIndexHash === "string" ? raw.usageIndexHash.trim().toLowerCase() : null;
    const rawPackMap = raw.packFileToSharedFile;
    const rawKeyMap = raw.packFileToKey;
    const rawChunkMap = raw.packFileToChunkFiles;
    const rawFileMap = raw.fileNameToPackFile;
    const packFileToShared = /* @__PURE__ */ new Map();
    const packFileToKey = /* @__PURE__ */ new Map();
    const packFileToChunkFiles = /* @__PURE__ */ new Map();
    const fileNameToPackFile = /* @__PURE__ */ new Map();
    const validPackFiles = /* @__PURE__ */ new Set();
    let rawPackCount = 0;
    if (rawPackMap && typeof rawPackMap === "object") {
      for (const [packFileName, sharedFileName] of Object.entries(rawPackMap)) {
        if (typeof packFileName !== "string" || typeof sharedFileName !== "string") continue;
        if (!packFileName.endsWith(".js") || !sharedFileName.endsWith(".js")) continue;
        rawPackCount += 1;
        const packPath = path25.join(this.depsRoot, packFileName);
        const sharedPath = path25.join(this.depsRoot, sharedFileName);
        if (!fs24.existsSync(packPath) || !fs24.existsSync(sharedPath)) continue;
        packFileToShared.set(packFileName, sharedFileName);
        validPackFiles.add(packFileName);
      }
    }
    let rawKeyCount = 0;
    if (rawKeyMap && typeof rawKeyMap === "object") {
      for (const [packFileName, key] of Object.entries(rawKeyMap)) {
        if (typeof packFileName !== "string" || typeof key !== "string") continue;
        if (!validPackFiles.has(packFileName)) continue;
        rawKeyCount += 1;
        const cleaned = key.trim().toLowerCase();
        if (!/^[0-9a-f]{32,}$/.test(cleaned)) continue;
        packFileToKey.set(packFileName, cleaned);
      }
    }
    let rawChunkCount = 0;
    if (rawChunkMap && typeof rawChunkMap === "object") {
      for (const [packFileName, chunkFiles] of Object.entries(rawChunkMap)) {
        if (typeof packFileName !== "string" || !Array.isArray(chunkFiles)) continue;
        if (!validPackFiles.has(packFileName)) continue;
        rawChunkCount += 1;
        const normalized = chunkFiles.map((v) => typeof v === "string" ? v : "").filter(Boolean);
        if (normalized.length > 0) packFileToChunkFiles.set(packFileName, uniqueSorted(normalized));
      }
    }
    let needsRewrite = false;
    for (const packFileName of Array.from(validPackFiles.values())) {
      const sharedFileName = packFileToShared.get(packFileName);
      if (!sharedFileName) continue;
      const expectedKey = packFileToKey.get(packFileName) ?? readVendorPackV2KeyFromDisk(this.depsRoot, packFileName);
      if (expectedKey && !packFileToKey.has(packFileName)) {
        packFileToKey.set(packFileName, expectedKey);
        needsRewrite = true;
      }
      const chunkFiles = packFileToChunkFiles.get(packFileName) ?? [sharedFileName];
      if (!packFileToChunkFiles.has(packFileName)) {
        packFileToChunkFiles.set(packFileName, chunkFiles);
        needsRewrite = true;
      }
      const packPath = path25.join(this.depsRoot, packFileName);
      const sharedPath = path25.join(this.depsRoot, sharedFileName);
      const chunksOk = fs24.existsSync(packPath) && fs24.existsSync(sharedPath) && chunkFiles.every((f) => typeof f === "string" && f.endsWith(".js") && fs24.existsSync(path25.join(this.depsRoot, f)));
      if (!chunksOk) {
        validPackFiles.delete(packFileName);
        packFileToShared.delete(packFileName);
        packFileToKey.delete(packFileName);
        packFileToChunkFiles.delete(packFileName);
        needsRewrite = true;
        continue;
      }
      if (expectedKey) {
        try {
          const head = fs24.readFileSync(packPath, "utf8").slice(0, 256);
          if (!head.includes(`${IONIFY_VENDOR_PACK_V2_MARKER} ${expectedKey}`)) {
            validPackFiles.delete(packFileName);
            packFileToShared.delete(packFileName);
            packFileToKey.delete(packFileName);
            packFileToChunkFiles.delete(packFileName);
            needsRewrite = true;
          }
        } catch {
          validPackFiles.delete(packFileName);
          packFileToShared.delete(packFileName);
          packFileToKey.delete(packFileName);
          packFileToChunkFiles.delete(packFileName);
          needsRewrite = true;
        }
      }
    }
    let rawFileCount = 0;
    if (rawFileMap && typeof rawFileMap === "object") {
      for (const [fileName, packFileName] of Object.entries(rawFileMap)) {
        if (typeof fileName !== "string" || typeof packFileName !== "string") continue;
        if (!fileName.endsWith(".js") || !packFileName.endsWith(".js")) continue;
        rawFileCount += 1;
        if (!validPackFiles.has(packFileName)) continue;
        const wrapperPath = path25.join(this.depsRoot, fileName);
        if (!fs24.existsSync(wrapperPath)) continue;
        fileNameToPackFile.set(fileName, packFileName);
      }
    }
    if (this.allowPackFilePrefix) {
      for (const packFileName of Array.from(validPackFiles.values())) {
        if (packFileName.startsWith(this.allowPackFilePrefix)) continue;
        validPackFiles.delete(packFileName);
        packFileToShared.delete(packFileName);
        packFileToKey.delete(packFileName);
        packFileToChunkFiles.delete(packFileName);
        needsRewrite = true;
      }
      for (const [fileName, packFileName] of Array.from(fileNameToPackFile.entries())) {
        if (packFileName.startsWith(this.allowPackFilePrefix)) continue;
        fileNameToPackFile.delete(fileName);
        needsRewrite = true;
      }
    }
    for (const [packFileName, sharedFileName] of packFileToShared.entries()) {
      this.packFileToSharedFile.set(packFileName, sharedFileName);
    }
    for (const [packFileName, key] of packFileToKey.entries()) {
      this.packFileToKey.set(packFileName, key);
    }
    for (const [packFileName, chunkFiles] of packFileToChunkFiles.entries()) {
      this.packFileToChunkFiles.set(packFileName, chunkFiles);
    }
    for (const [fileName, packFileName] of fileNameToPackFile.entries()) {
      this.fileNameToPackFile.set(fileName, packFileName);
    }
    if (needsRewrite || rawPackCount > 0 && this.packFileToSharedFile.size !== rawPackCount || rawKeyCount > 0 && this.packFileToKey.size !== rawKeyCount || rawChunkCount > 0 && this.packFileToChunkFiles.size !== rawChunkCount || rawFileCount > 0 && this.fileNameToPackFile.size !== rawFileCount) {
      this.writeIndex();
    }
  }
  prunePackPrefix(prefix) {
    const cleanedPrefix = typeof prefix === "string" ? prefix.trim() : "";
    if (!cleanedPrefix) return;
    let indexChanged = false;
    for (const [fileName, packFileName] of Array.from(this.fileNameToPackFile.entries())) {
      if (!packFileName.startsWith(cleanedPrefix)) continue;
      this.fileNameToPackFile.delete(fileName);
      indexChanged = true;
    }
    for (const packFileName of Array.from(this.packFileToSharedFile.keys())) {
      if (!packFileName.startsWith(cleanedPrefix)) continue;
      this.packFileToSharedFile.delete(packFileName);
      this.packFileToKey.delete(packFileName);
      this.packFileToChunkFiles.delete(packFileName);
      indexChanged = true;
    }
    if (indexChanged || !fs24.existsSync(this.indexPath)) {
      this.writeIndex();
    }
  }
  ensurePackModuleFromEntries(options) {
    const { label, packFileName, sharedFileName, entries, prunePackPrefix } = options;
    if (!packFileName.endsWith(".js") || !sharedFileName.endsWith(".js")) return null;
    const chunkFiles = uniqueSorted(options.chunkFiles ?? [sharedFileName]);
    if (!chunkFiles.includes(sharedFileName)) return null;
    if (chunkFiles.length === 0 || chunkFiles.some((fileName) => !isPublishedArtifactFile(this.depsRoot, fileName))) {
      return null;
    }
    const parsedByFile = /* @__PURE__ */ new Map();
    const safeMembers = [];
    const memberSet = /* @__PURE__ */ new Set();
    const exportAbiNamesOf = createWrapperExportAbiReader(this.depsRoot);
    for (const entry of entries) {
      const fileName = entry.fileName;
      if (!fileName || !fileName.endsWith(".js")) continue;
      memberSet.add(fileName);
      const parsed = parseWrapperForVendorPackV2(this.depsRoot, fileName, exportAbiNamesOf);
      if (!parsed || parsed.registryFile !== sharedFileName) continue;
      const memberKey = vendorPackV2MemberKey(fileName);
      parsedByFile.set(fileName, { ...parsed, memberKey });
      safeMembers.push(fileName);
    }
    safeMembers.sort();
    if (safeMembers.length === 0) return null;
    const cssSet = /* @__PURE__ */ new Set();
    for (const fileName of safeMembers) {
      const parsed = parsedByFile.get(fileName);
      if (!parsed) continue;
      for (const url of parsed.cssImports) cssSet.add(url);
    }
    const cssImports = Array.from(cssSet).sort();
    const vendorKey = getCacheKey(
      // v2 (OB-36): members re-export through the guarded snapshot reader; a v1 module on disk is never reused.
      `vendor-pack-v2:v2:${this.depsHash}:${packFileName}:${chunkFiles.join("|")}:${safeMembers.join("|")}`
    );
    const outPath = path25.join(this.depsRoot, packFileName);
    let wroteModule = false;
    const moduleIsValidOnDisk = () => {
      if (!fs24.existsSync(outPath)) return false;
      try {
        const head = fs24.readFileSync(outPath, "utf8").slice(0, 256);
        return head.includes(`${IONIFY_VENDOR_PACK_V2_MARKER} ${vendorKey}`);
      } catch {
        return false;
      }
    };
    if (!moduleIsValidOnDisk()) {
      const lines = [];
      lines.push(`${IONIFY_VENDOR_PACK_V2_MARKER} ${vendorKey}`);
      lines.push(`// depsHash: ${this.depsHash}`);
      lines.push(`// pack: ${label}`);
      lines.push(`// shared: ${sharedFileName}`);
      lines.push(`// chunks: ${chunkFiles.join(",")}`);
      lines.push(`// members: ${safeMembers.length}`);
      lines.push(`import { __ionifyRequire } from "${formatDepsRuntimeUrl(sharedFileName, this.depsHash)}";`);
      for (const chunkFile of chunkFiles) {
        if (chunkFile === sharedFileName) continue;
        lines.push(`import "${formatDepsRuntimeUrl(chunkFile, this.depsHash)}";`);
      }
      for (const url of cssImports) {
        lines.push(`import "${url}";`);
      }
      lines.push(VENDOR_PACK_EXPORT_READER);
      lines.push("");
      for (const fileName of safeMembers) {
        const parsed = parsedByFile.get(fileName);
        if (!parsed) continue;
        const { entryId, exportNames, memberKey } = parsed;
        const prefix = `__ionify_vp_${memberKey}`;
        lines.push(`// member: ${fileName}`);
        lines.push(`const ${prefix}__ns = __ionifyRequire("${entryId}");`);
        lines.push(
          `const ${prefix}__default = ${prefix}__ns && ${prefix}__ns.__esModule && Object.prototype.hasOwnProperty.call(${prefix}__ns, "default") ? ${prefix}__ns.default : ${prefix}__ns;`
        );
        lines.push(`export { ${prefix}__default, ${prefix}__ns };`);
        for (const name of exportNames) {
          lines.push(vendorPackExportSnapshot(prefix, name));
        }
        lines.push("");
      }
      const body = lines.join("\n") + "\n";
      try {
        fs24.writeFileSync(outPath, body, "utf8");
      } catch (err) {
        this.log.warn?.(
          `[deps] WARN: Failed to write vendor pack v2 module (${label}): ${String(err)}`
        );
        return null;
      }
      wroteModule = true;
    }
    if (!moduleIsValidOnDisk()) return null;
    let indexChanged = false;
    if (prunePackPrefix) {
      for (const [fileName, existingPackFile] of Array.from(this.fileNameToPackFile.entries())) {
        if (existingPackFile === packFileName) continue;
        if (!existingPackFile.startsWith(prunePackPrefix)) continue;
        this.fileNameToPackFile.delete(fileName);
        indexChanged = true;
      }
    }
    const previousShared = this.packFileToSharedFile.get(packFileName);
    if (previousShared !== sharedFileName) {
      this.packFileToSharedFile.set(packFileName, sharedFileName);
      indexChanged = true;
    }
    const previousKey = this.packFileToKey.get(packFileName);
    if (previousKey !== vendorKey) {
      this.packFileToKey.set(packFileName, vendorKey);
      indexChanged = true;
    }
    const previousChunks = this.packFileToChunkFiles.get(packFileName);
    const nextChunks = chunkFiles;
    if (!previousChunks || previousChunks.length !== nextChunks.length || previousChunks.some((v, i) => v !== nextChunks[i])) {
      this.packFileToChunkFiles.set(packFileName, nextChunks);
      indexChanged = true;
    }
    for (const fileName of safeMembers) {
      const prev = this.fileNameToPackFile.get(fileName);
      if (prev !== packFileName) {
        this.fileNameToPackFile.set(fileName, packFileName);
        indexChanged = true;
      }
    }
    if (prunePackPrefix) {
      for (const fileName of memberSet) {
        if (safeMembers.includes(fileName)) continue;
        const prev = this.fileNameToPackFile.get(fileName);
        if (prev && prev.startsWith(prunePackPrefix)) {
          this.fileNameToPackFile.delete(fileName);
          indexChanged = true;
        }
      }
    }
    if (prunePackPrefix) {
      const referenced = new Set(this.fileNameToPackFile.values());
      for (const packFile of Array.from(this.packFileToSharedFile.keys())) {
        if (!packFile.startsWith(prunePackPrefix)) continue;
        if (referenced.has(packFile)) continue;
        this.packFileToSharedFile.delete(packFile);
        this.packFileToKey.delete(packFile);
        this.packFileToChunkFiles.delete(packFile);
        indexChanged = true;
      }
    }
    if (indexChanged || !fs24.existsSync(this.indexPath)) {
      this.writeIndex();
    }
    if (wroteModule) {
      this.log.info?.(
        `[deps] \u2713 Vendor pack v2 module ready (${label}): ${DEPS_PREFIX}${packFileName} members=${safeMembers.length}`
      );
    }
    return { packFileName, safeMembers };
  }
  ensurePackModuleFromWrappers(options) {
    const { label, packFileName, sharedFileName, members, prunePackPrefix } = options;
    if (!packFileName.endsWith(".js") || !sharedFileName.endsWith(".js")) return null;
    const sharedPath = path25.join(this.depsRoot, sharedFileName);
    if (!fs24.existsSync(sharedPath)) return null;
    const parsedByBase = /* @__PURE__ */ new Map();
    const safeMembers = [];
    const memberSet = /* @__PURE__ */ new Set();
    const wrapperByBase = /* @__PURE__ */ new Map();
    const exportAbiNamesOf = createWrapperExportAbiReader(this.depsRoot);
    for (const member of members) {
      const baseFileName = member.baseFileName;
      const wrapperFileName = member.wrapperFileName;
      if (!baseFileName || !baseFileName.endsWith(".js")) continue;
      if (!wrapperFileName || !wrapperFileName.endsWith(".js")) continue;
      memberSet.add(baseFileName);
      wrapperByBase.set(baseFileName, wrapperFileName);
      const parsed = parseWrapperForVendorPackV2(this.depsRoot, wrapperFileName, exportAbiNamesOf);
      if (!parsed || parsed.registryFile !== sharedFileName) continue;
      const memberKey = vendorPackV2MemberKey(baseFileName);
      parsedByBase.set(baseFileName, { ...parsed, memberKey, wrapperFileName });
      safeMembers.push(baseFileName);
    }
    safeMembers.sort();
    if (safeMembers.length === 0) return null;
    const cssSet = /* @__PURE__ */ new Set();
    for (const baseFileName of safeMembers) {
      const parsed = parsedByBase.get(baseFileName);
      if (!parsed) continue;
      for (const url of parsed.cssImports) cssSet.add(url);
    }
    const cssImports = Array.from(cssSet).sort();
    const mappingKey = safeMembers.map((base) => `${base}=>${wrapperByBase.get(base) ?? ""}`).sort().join("|");
    const vendorKey = getCacheKey(
      // v2 (OB-36): see above.
      `vendor-pack-v2:usage:v2:${this.depsHash}:${packFileName}:${sharedFileName}:${mappingKey}`
    );
    const outPath = path25.join(this.depsRoot, packFileName);
    let wroteModule = false;
    const moduleIsValidOnDisk = () => {
      if (!fs24.existsSync(outPath)) return false;
      try {
        const head = fs24.readFileSync(outPath, "utf8").slice(0, 256);
        return head.includes(`${IONIFY_VENDOR_PACK_V2_MARKER} ${vendorKey}`);
      } catch {
        return false;
      }
    };
    if (!moduleIsValidOnDisk()) {
      const lines = [];
      lines.push(`${IONIFY_VENDOR_PACK_V2_MARKER} ${vendorKey}`);
      lines.push(`// depsHash: ${this.depsHash}`);
      lines.push(`// pack: ${label}`);
      lines.push(`// shared: ${sharedFileName}`);
      lines.push(`// members: ${safeMembers.length}`);
      lines.push(`import { __ionifyRequire } from "${formatDepsRuntimeUrl(sharedFileName, this.depsHash)}";`);
      for (const url of cssImports) {
        lines.push(`import "${url}";`);
      }
      lines.push(VENDOR_PACK_EXPORT_READER);
      lines.push("");
      for (const baseFileName of safeMembers) {
        const parsed = parsedByBase.get(baseFileName);
        if (!parsed) continue;
        const { entryId, exportNames, memberKey, wrapperFileName } = parsed;
        const prefix = `__ionify_vp_${memberKey}`;
        lines.push(`// member: ${baseFileName} (wrapper: ${wrapperFileName})`);
        lines.push(`const ${prefix}__ns = __ionifyRequire("${entryId}");`);
        lines.push(
          `const ${prefix}__default = ${prefix}__ns && ${prefix}__ns.__esModule && Object.prototype.hasOwnProperty.call(${prefix}__ns, "default") ? ${prefix}__ns.default : ${prefix}__ns;`
        );
        lines.push(`export { ${prefix}__default, ${prefix}__ns };`);
        for (const name of exportNames) {
          lines.push(vendorPackExportSnapshot(prefix, name));
        }
        lines.push("");
      }
      const body = lines.join("\n") + "\n";
      try {
        fs24.writeFileSync(outPath, body, "utf8");
      } catch (err) {
        this.log.warn?.(
          `[deps] WARN: Failed to write vendor pack v2 module (${label}): ${String(err)}`
        );
        return null;
      }
      wroteModule = true;
    }
    if (!moduleIsValidOnDisk()) return null;
    let indexChanged = false;
    if (prunePackPrefix) {
      for (const [fileName, existingPackFile] of Array.from(this.fileNameToPackFile.entries())) {
        if (existingPackFile === packFileName) continue;
        if (!existingPackFile.startsWith(prunePackPrefix)) continue;
        this.fileNameToPackFile.delete(fileName);
        indexChanged = true;
      }
    }
    const previousShared = this.packFileToSharedFile.get(packFileName);
    if (previousShared !== sharedFileName) {
      this.packFileToSharedFile.set(packFileName, sharedFileName);
      indexChanged = true;
    }
    const previousKey = this.packFileToKey.get(packFileName);
    if (previousKey !== vendorKey) {
      this.packFileToKey.set(packFileName, vendorKey);
      indexChanged = true;
    }
    const previousChunks = this.packFileToChunkFiles.get(packFileName);
    const nextChunks = [sharedFileName];
    if (!previousChunks || previousChunks.length !== nextChunks.length || previousChunks.some((v, i) => v !== nextChunks[i])) {
      this.packFileToChunkFiles.set(packFileName, nextChunks);
      indexChanged = true;
    }
    for (const baseFileName of safeMembers) {
      const prev = this.fileNameToPackFile.get(baseFileName);
      if (prev !== packFileName) {
        this.fileNameToPackFile.set(baseFileName, packFileName);
        indexChanged = true;
      }
    }
    if (prunePackPrefix) {
      for (const fileName of memberSet) {
        if (safeMembers.includes(fileName)) continue;
        const prev = this.fileNameToPackFile.get(fileName);
        if (prev && prev.startsWith(prunePackPrefix)) {
          this.fileNameToPackFile.delete(fileName);
          indexChanged = true;
        }
      }
    }
    if (prunePackPrefix) {
      const referenced = new Set(this.fileNameToPackFile.values());
      for (const packFile of Array.from(this.packFileToSharedFile.keys())) {
        if (!packFile.startsWith(prunePackPrefix)) continue;
        if (referenced.has(packFile)) continue;
        this.packFileToSharedFile.delete(packFile);
        this.packFileToKey.delete(packFile);
        this.packFileToChunkFiles.delete(packFile);
        indexChanged = true;
      }
    }
    if (indexChanged || !fs24.existsSync(this.indexPath)) {
      this.writeIndex();
    }
    if (wroteModule) {
      this.log.info?.(
        `[deps] \u2713 Vendor pack v2 module ready (${label}): ${DEPS_PREFIX}${packFileName} members=${safeMembers.length}`
      );
    }
    return { packFileName, safeMembers };
  }
};

// src/cli/utils/deps-hash.ts
import { createHash } from "crypto";
var DPL_TOPOLOGY_IDENTITY_VERSION = 1;
var DPL_TOPOLOGY_KEYS = ["include", "exclude", "vendor", "vendorPacks", "packSlimming", "vendorPackMaxBytes", "vendorPackMaxMembers"];
function resolveDplTopologyIdentity(optimizeDeps) {
  const raw = optimizeDeps && typeof optimizeDeps === "object" && !Array.isArray(optimizeDeps) ? optimizeDeps : {};
  const projection = {};
  for (const key of DPL_TOPOLOGY_KEYS) {
    const value = raw[key];
    if (value !== void 0 && value !== null) projection[key] = value;
  }
  const digest = createHash("sha256").update(JSON.stringify(projection)).digest("hex").slice(0, 16);
  return `dpl-topology-v${DPL_TOPOLOGY_IDENTITY_VERSION}:${digest}`;
}
function computeDepsHash(configHash, lockfile, opts) {
  if (!native?.depsStoreHash) {
    throw new Error("DPL dependency store identity authority is unavailable");
  }
  return native.depsStoreHash(
    `${configHash}+${resolveDplTopologyIdentity(opts.optimizeDeps)}`,
    lockfile?.contents ?? null,
    opts.nodeEnv ?? null,
    opts.sourcemap,
    opts.bundleEsm,
    opts.sharedChunks,
    opts.outputVersion
  );
}

// src/core/federation.ts
import fs25 from "fs";
import path26 from "path";
var FEDERATION_GRAPH_PREFIX = "ionify:federation:";
var FEDERATION_GRAPH_KIND_REMOTE_APP = "remote_app";
var FEDERATION_GRAPH_KIND_REMOTE_MANIFEST = "remote_manifest";
var FEDERATION_GRAPH_KIND_REMOTE_EXPOSE = "remote_expose";
var FEDERATION_GRAPH_KIND_REMOTE_SHARED_DEP = "remote_shared_dep";
function readProjectPackageJson(rootDir) {
  const filePath = path26.join(rootDir, "package.json");
  if (!fs25.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs25.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}
function normalizeRemoteConfig(remoteName, remoteConfig) {
  if (typeof remoteConfig === "string") {
    return { entry: remoteConfig, external: remoteName };
  }
  return {
    ...remoteConfig,
    external: remoteConfig.external ?? remoteName
  };
}
function normalizeSharedConfig(sharedConfig) {
  if (sharedConfig === true || sharedConfig === void 0) {
    return {};
  }
  if (sharedConfig === false) {
    return null;
  }
  return sharedConfig;
}
function mergeChunkFiles(target, next) {
  return {
    js: Array.from(/* @__PURE__ */ new Set([...target.js, ...next.js])),
    css: Array.from(/* @__PURE__ */ new Set([...target.css, ...next.css])),
    assets: Array.from(/* @__PURE__ */ new Set([...target.assets, ...next.assets]))
  };
}
function relativeToRoot(rootDir, targetPath) {
  const relative = path26.relative(rootDir, targetPath).split(path26.sep).join("/");
  return relative.startsWith(".") ? relative : `./${relative}`;
}
function toPosixRelative(target) {
  const normalized = target.split(path26.sep).join("/");
  return normalized.startsWith(".") ? normalized : `./${normalized}`;
}
function synthNamespaceExportName(moduleId) {
  return `__ionify_ns_${getCacheKey(moduleId).slice(0, 8)}`;
}
function federationGraphNodeId(kind, appName, key) {
  const parts = [FEDERATION_GRAPH_PREFIX, kind, ":", encodeURIComponent(appName)];
  if (typeof key === "string" && key.length > 0) {
    parts.push(":", encodeURIComponent(key));
  }
  return parts.join("");
}
function resolveFederationHostName(config, rootDir) {
  const packageJson = readProjectPackageJson(rootDir);
  const packageName = typeof packageJson?.name === "string" && packageJson.name.trim().length > 0 ? packageJson.name.trim() : path26.basename(rootDir);
  return typeof config?.federation?.host === "string" && config.federation.host.trim().length > 0 ? config.federation.host.trim() : packageName;
}
function buildFederationSharedContractHash(sharedName, appName, entry) {
  return getCacheKey(
    JSON.stringify({
      sharedName,
      appName,
      singleton: entry.singleton,
      requiredVersion: entry.requiredVersion ?? null,
      providedVersion: entry.providedVersion ?? null,
      strictVersion: entry.strictVersion,
      eager: entry.eager,
      shareScope: entry.shareScope
    })
  );
}
function federationContainerChunkId(contractHash) {
  return `federation-container-${contractHash.slice(0, 12)}`;
}
function federationContainerEntryFile(chunkId) {
  return `chunks/${chunkId}/${chunkId}.native.js`;
}
function federationContainerVirtualModuleId(outDir, contractHash) {
  void outDir;
  return `ionify:virtual-module:container.${contractHash.slice(0, 12)}.mjs`;
}
function buildFederationVersionContract(federation) {
  if (!federation) return null;
  const remotes = Object.entries(federation.remotes ?? {}).map(([remoteName, remoteConfig]) => {
    const normalized = normalizeRemoteConfig(remoteName, remoteConfig);
    return {
      name: remoteName,
      entry: normalized.entry,
      external: normalizeConfiguredExternalSpecifiers(normalized.external ?? remoteName),
      version: normalized.version ?? null,
      integrity: normalized.integrity ?? null,
      hash: normalized.hash ?? null
    };
  }).filter((remote) => typeof remote.entry === "string" && remote.entry.trim().length > 0).sort((a, b) => a.name.localeCompare(b.name));
  const exposes = Object.entries(federation.exposes ?? {}).filter(([, exposeSource]) => typeof exposeSource === "string" && exposeSource.trim().length > 0).map(([exposeName, exposeSource]) => ({
    name: exposeName,
    source: exposeSource
  })).sort((a, b) => a.name.localeCompare(b.name));
  const shared = Object.entries(federation.shared ?? {}).map(([sharedName, sharedConfigRaw]) => {
    const sharedConfig = normalizeSharedConfig(sharedConfigRaw);
    if (!sharedConfig) return null;
    return {
      name: sharedName,
      singleton: sharedConfig.singleton === true,
      requiredVersion: typeof sharedConfig.requiredVersion === "string" && sharedConfig.requiredVersion.trim().length > 0 ? sharedConfig.requiredVersion.trim() : null,
      version: typeof sharedConfig.version === "string" && sharedConfig.version.trim().length > 0 ? sharedConfig.version.trim() : null,
      strictVersion: sharedConfig.strictVersion === true,
      eager: sharedConfig.eager === true,
      shareScope: typeof sharedConfig.shareScope === "string" && sharedConfig.shareScope.trim().length > 0 ? sharedConfig.shareScope.trim() : null
    };
  }).filter((value) => value !== null).sort((a, b) => a.name.localeCompare(b.name));
  return {
    host: typeof federation.host === "string" && federation.host.trim().length > 0 ? federation.host.trim() : null,
    remotes,
    exposes,
    shared
  };
}
function isFederationGraphNodeId(id) {
  return typeof id === "string" && id.startsWith(FEDERATION_GRAPH_PREFIX);
}
function collectFederationRemoteImportBindings(config, rootDir) {
  const federation = config?.federation;
  if (!federation?.remotes || typeof federation.remotes !== "object") return [];
  const hostName = resolveFederationHostName(config, rootDir);
  void hostName;
  return Object.entries(federation.remotes).map(([remoteName, remoteConfig]) => {
    const normalized = normalizeRemoteConfig(remoteName, remoteConfig);
    const externalSpecifiers = normalizeConfiguredExternalSpecifiers(normalized.external ?? remoteName);
    if (externalSpecifiers.length === 0) return null;
    return {
      remoteName,
      appNodeId: federationGraphNodeId(FEDERATION_GRAPH_KIND_REMOTE_APP, remoteName),
      externalSpecifiers
    };
  }).filter((binding) => binding !== null).sort((a, b) => a.remoteName.localeCompare(b.remoteName));
}
function rewriteFederationGraphEdgeIds(deps, bindings) {
  if (!Array.isArray(deps) || deps.length === 0 || bindings.length === 0) return Array.from(new Set(deps));
  const out = /* @__PURE__ */ new Set();
  for (const dep of deps) {
    let rewritten = dep;
    for (const binding of bindings) {
      if (binding.externalSpecifiers.some(
        (specifier) => dep === specifier || dep.startsWith(`${specifier}/`)
      )) {
        rewritten = binding.appNodeId;
        break;
      }
    }
    out.add(rewritten);
  }
  return Array.from(out);
}
function buildFederationConfigGraphNodes(config, rootDir) {
  const federation = config?.federation;
  if (!federation) return [];
  const hostName = resolveFederationHostName(config, rootDir);
  const nodes = /* @__PURE__ */ new Map();
  const sharedEntries = {};
  for (const [sharedName, sharedConfigRaw] of Object.entries(federation.shared ?? {})) {
    const sharedConfig = normalizeSharedConfig(sharedConfigRaw);
    if (!sharedConfig) continue;
    const entry = {
      singleton: sharedConfig.singleton === true,
      requiredVersion: typeof sharedConfig.requiredVersion === "string" && sharedConfig.requiredVersion.trim().length > 0 ? sharedConfig.requiredVersion.trim() : void 0,
      providedVersion: typeof sharedConfig.version === "string" && sharedConfig.version.trim().length > 0 ? sharedConfig.version.trim() : void 0,
      strictVersion: sharedConfig.strictVersion === true,
      eager: sharedConfig.eager === true,
      shareScope: typeof sharedConfig.shareScope === "string" && sharedConfig.shareScope.trim().length > 0 ? sharedConfig.shareScope.trim() : "default",
      contractHash: ""
    };
    entry.contractHash = buildFederationSharedContractHash(sharedName, hostName, entry);
    sharedEntries[sharedName] = entry;
  }
  const localExposeNodeIds = [];
  for (const [exposeKey, exposeSource] of Object.entries(federation.exposes ?? {})) {
    if (typeof exposeSource !== "string" || exposeSource.trim().length === 0) continue;
    const sourcePath = exposeSource.startsWith("/") ? path26.join(rootDir, exposeSource) : path26.resolve(rootDir, exposeSource);
    const source = relativeToRoot(rootDir, sourcePath);
    const hash = getCacheKey(JSON.stringify({ app: hostName, exposeKey, source }));
    const nodeId = federationGraphNodeId(FEDERATION_GRAPH_KIND_REMOTE_EXPOSE, hostName, exposeKey);
    nodes.set(nodeId, {
      id: nodeId,
      hash,
      deps: [],
      dynamicDeps: [],
      kind: FEDERATION_GRAPH_KIND_REMOTE_EXPOSE
    });
    localExposeNodeIds.push(nodeId);
  }
  const localSharedNodeIds = [];
  for (const [sharedName, entry] of Object.entries(sharedEntries)) {
    const nodeId = federationGraphNodeId(FEDERATION_GRAPH_KIND_REMOTE_SHARED_DEP, hostName, sharedName);
    nodes.set(nodeId, {
      id: nodeId,
      hash: entry.contractHash,
      deps: [],
      dynamicDeps: [],
      kind: FEDERATION_GRAPH_KIND_REMOTE_SHARED_DEP
    });
    localSharedNodeIds.push(nodeId);
  }
  if (localExposeNodeIds.length > 0 || localSharedNodeIds.length > 0) {
    const manifestNodeId = federationGraphNodeId(FEDERATION_GRAPH_KIND_REMOTE_MANIFEST, hostName);
    const manifestHash = getCacheKey(
      JSON.stringify({
        hostName,
        exposes: localExposeNodeIds,
        shared: localSharedNodeIds
      })
    );
    nodes.set(manifestNodeId, {
      id: manifestNodeId,
      hash: manifestHash,
      deps: [],
      dynamicDeps: [],
      kind: FEDERATION_GRAPH_KIND_REMOTE_MANIFEST
    });
    const appNodeId = federationGraphNodeId(FEDERATION_GRAPH_KIND_REMOTE_APP, hostName);
    nodes.set(appNodeId, {
      id: appNodeId,
      hash: getCacheKey(JSON.stringify({ hostName, manifestHash })),
      deps: [manifestNodeId, ...localExposeNodeIds, ...localSharedNodeIds],
      dynamicDeps: [],
      kind: FEDERATION_GRAPH_KIND_REMOTE_APP
    });
  }
  for (const [remoteName, remoteConfig] of Object.entries(federation.remotes ?? {})) {
    const normalized = normalizeRemoteConfig(remoteName, remoteConfig);
    if (typeof normalized.entry !== "string" || normalized.entry.trim().length === 0) continue;
    const external = normalizeConfiguredExternalSpecifiers(normalized.external ?? remoteName);
    const manifestNodeId = federationGraphNodeId(FEDERATION_GRAPH_KIND_REMOTE_MANIFEST, remoteName);
    const manifestHash = getCacheKey(
      JSON.stringify({
        remoteName,
        entry: normalized.entry,
        external,
        version: normalized.version ?? null,
        integrity: normalized.integrity ?? null,
        hash: normalized.hash ?? null
      })
    );
    nodes.set(manifestNodeId, {
      id: manifestNodeId,
      hash: manifestHash,
      deps: [],
      dynamicDeps: [],
      kind: FEDERATION_GRAPH_KIND_REMOTE_MANIFEST
    });
    const remoteSharedNodeIds = [];
    for (const [sharedName, entry] of Object.entries(sharedEntries)) {
      const sharedNodeId = federationGraphNodeId(FEDERATION_GRAPH_KIND_REMOTE_SHARED_DEP, remoteName, sharedName);
      nodes.set(sharedNodeId, {
        id: sharedNodeId,
        hash: buildFederationSharedContractHash(sharedName, remoteName, entry),
        deps: [],
        dynamicDeps: [],
        kind: FEDERATION_GRAPH_KIND_REMOTE_SHARED_DEP
      });
      remoteSharedNodeIds.push(sharedNodeId);
    }
    const appNodeId = federationGraphNodeId(FEDERATION_GRAPH_KIND_REMOTE_APP, remoteName);
    nodes.set(appNodeId, {
      id: appNodeId,
      hash: getCacheKey(JSON.stringify({ remoteName, manifestHash, external })),
      deps: [manifestNodeId, ...remoteSharedNodeIds],
      dynamicDeps: [],
      kind: FEDERATION_GRAPH_KIND_REMOTE_APP
    });
  }
  return Array.from(nodes.values()).sort((a, b) => a.id.localeCompare(b.id));
}
function buildFederationManifestGraphNodes(manifest) {
  if (!manifest?.host?.name) return [];
  const nodes = /* @__PURE__ */ new Map();
  const hostName = manifest.host.name;
  const localManifestNodeId = federationGraphNodeId(FEDERATION_GRAPH_KIND_REMOTE_MANIFEST, hostName);
  const localExposeNodeIds = [];
  const localSharedNodeIds = [];
  for (const [exposeKey, expose] of Object.entries(manifest.exposes ?? {})) {
    const nodeId = federationGraphNodeId(FEDERATION_GRAPH_KIND_REMOTE_EXPOSE, hostName, exposeKey);
    nodes.set(nodeId, {
      id: nodeId,
      hash: expose.contractHash,
      deps: [],
      dynamicDeps: [],
      kind: FEDERATION_GRAPH_KIND_REMOTE_EXPOSE
    });
    localExposeNodeIds.push(nodeId);
  }
  for (const [sharedName, shared] of Object.entries(manifest.shared ?? {})) {
    const nodeId = federationGraphNodeId(FEDERATION_GRAPH_KIND_REMOTE_SHARED_DEP, hostName, sharedName);
    nodes.set(nodeId, {
      id: nodeId,
      hash: shared.contractHash,
      deps: [],
      dynamicDeps: [],
      kind: FEDERATION_GRAPH_KIND_REMOTE_SHARED_DEP
    });
    localSharedNodeIds.push(nodeId);
  }
  nodes.set(localManifestNodeId, {
    id: localManifestNodeId,
    hash: getCacheKey(
      JSON.stringify({
        host: manifest.host.contractHash,
        container: manifest.container?.contractHash ?? null
      })
    ),
    deps: [],
    dynamicDeps: [],
    kind: FEDERATION_GRAPH_KIND_REMOTE_MANIFEST
  });
  const localAppNodeId = federationGraphNodeId(FEDERATION_GRAPH_KIND_REMOTE_APP, hostName);
  nodes.set(localAppNodeId, {
    id: localAppNodeId,
    hash: manifest.container?.contractHash ?? manifest.host.contractHash,
    deps: [localManifestNodeId, ...localExposeNodeIds, ...localSharedNodeIds],
    dynamicDeps: [],
    kind: FEDERATION_GRAPH_KIND_REMOTE_APP
  });
  for (const [remoteName, remote] of Object.entries(manifest.remotes ?? {})) {
    const manifestNodeId = federationGraphNodeId(FEDERATION_GRAPH_KIND_REMOTE_MANIFEST, remoteName);
    nodes.set(manifestNodeId, {
      id: manifestNodeId,
      hash: remote.contractHash,
      deps: [],
      dynamicDeps: [],
      kind: FEDERATION_GRAPH_KIND_REMOTE_MANIFEST
    });
    const appNodeId = federationGraphNodeId(FEDERATION_GRAPH_KIND_REMOTE_APP, remoteName);
    nodes.set(appNodeId, {
      id: appNodeId,
      hash: remote.hash ?? remote.contractHash,
      deps: [manifestNodeId],
      dynamicDeps: [],
      kind: FEDERATION_GRAPH_KIND_REMOTE_APP
    });
  }
  return Array.from(nodes.values()).sort((a, b) => a.id.localeCompare(b.id));
}
function collectFederationExposeEntryPaths(config, rootDir) {
  const federation = config?.federation;
  if (!federation?.exposes || typeof federation.exposes !== "object") return [];
  const paths = Object.values(federation.exposes).filter((exposeSource) => typeof exposeSource === "string" && exposeSource.trim().length > 0).map(
    (exposeSource) => exposeSource.startsWith("/") ? path26.join(rootDir, exposeSource) : path26.resolve(rootDir, exposeSource)
  );
  return Array.from(new Set(paths)).sort((a, b) => a.localeCompare(b));
}
function buildFederationBuildManifest(options) {
  const { config, rootDir, workspaceRoot, outDir, plan, artifacts, hostEntryIds } = options;
  const federation = config?.federation;
  if (!federation) return null;
  const filesByChunk = /* @__PURE__ */ new Map();
  for (const artifact of artifacts) {
    filesByChunk.set(artifact.id, artifact.files);
  }
  const packageJson = readProjectPackageJson(rootDir);
  const packageName = typeof packageJson?.name === "string" && packageJson.name.trim().length > 0 ? packageJson.name.trim() : path26.basename(rootDir);
  const hostName = typeof federation.host === "string" && federation.host.trim().length > 0 ? federation.host.trim() : packageName;
  const hostEntryIdSet = new Set(hostEntryIds);
  const entryChunkIds = plan.chunks.filter((chunk) => chunk.entry && chunk.consumers.some((consumer) => hostEntryIdSet.has(consumer))).map((chunk) => chunk.id);
  const hostContractHash = getCacheKey(
    JSON.stringify({
      hostName,
      entryIds: hostEntryIds,
      entryChunkIds
    })
  );
  const remoteManifestEntries = {};
  for (const [remoteName, remoteConfig] of Object.entries(federation.remotes ?? {})) {
    const normalized = normalizeRemoteConfig(remoteName, remoteConfig);
    if (typeof normalized.entry !== "string" || normalized.entry.trim().length === 0) continue;
    const external = normalizeConfiguredExternalSpecifiers(normalized.external ?? remoteName);
    const contractHash = getCacheKey(
      JSON.stringify({
        remoteName,
        entry: normalized.entry,
        external,
        version: normalized.version ?? null,
        integrity: normalized.integrity ?? null
      })
    );
    remoteManifestEntries[remoteName] = {
      entry: normalized.entry,
      external,
      format: "esm",
      version: normalized.version,
      integrity: normalized.integrity,
      hash: normalized.hash ?? contractHash,
      contractHash
    };
  }
  const exposeManifestEntries = {};
  for (const [exposeName, exposeSource] of Object.entries(federation.exposes ?? {})) {
    if (typeof exposeSource !== "string" || exposeSource.trim().length === 0) continue;
    const absPath = exposeSource.startsWith("/") ? path26.join(rootDir, exposeSource) : path26.resolve(rootDir, exposeSource);
    const moduleId = toWsModuleId(absPath, workspaceRoot);
    if (!moduleId) continue;
    let artifactHash;
    const chunkIds = [];
    let files = { js: [], css: [], assets: [] };
    let entryChunkId;
    let entryFile;
    const entryNamespace = synthNamespaceExportName(moduleId);
    for (const chunk of plan.chunks) {
      const matchedModule = chunk.modules.find((mod) => mod.id === moduleId);
      if (!matchedModule) continue;
      chunkIds.push(chunk.id);
      artifactHash = artifactHash ?? matchedModule.hash ?? void 0;
      const chunkFiles = filesByChunk.get(chunk.id) ?? { js: [], css: [], assets: [] };
      files = mergeChunkFiles(files, chunkFiles);
      if (!entryChunkId || chunk.entry) {
        entryChunkId = chunk.id;
        entryFile = chunkFiles.js[0] ?? entryFile;
      }
    }
    const contractHash = getCacheKey(
      JSON.stringify({
        exposeName,
        source: relativeToRoot(rootDir, absPath),
        id: moduleId,
        artifactHash: artifactHash ?? null,
        entryChunkId: entryChunkId ?? null,
        entryFile: entryFile ?? null,
        entryNamespace,
        chunkIds: chunkIds.slice().sort()
      })
    );
    exposeManifestEntries[exposeName] = {
      source: relativeToRoot(rootDir, absPath),
      id: moduleId,
      artifactHash,
      entryChunkId,
      entryFile,
      entryNamespace,
      chunkIds: Array.from(new Set(chunkIds)).sort(),
      files,
      contractHash
    };
  }
  const dependencyVersions = {
    ...packageJson?.dependencies ?? {},
    ...packageJson?.peerDependencies ?? {},
    ...packageJson?.optionalDependencies ?? {}
  };
  const sharedManifestEntries = {};
  for (const [sharedName, sharedConfigRaw] of Object.entries(federation.shared ?? {})) {
    const sharedConfig = normalizeSharedConfig(sharedConfigRaw);
    if (!sharedConfig) continue;
    const providedVersion = typeof sharedConfig.version === "string" && sharedConfig.version.trim().length > 0 ? sharedConfig.version.trim() : typeof dependencyVersions[sharedName] === "string" ? dependencyVersions[sharedName] : void 0;
    const requiredVersion = typeof sharedConfig.requiredVersion === "string" && sharedConfig.requiredVersion.trim().length > 0 ? sharedConfig.requiredVersion.trim() : providedVersion;
    const singleton = sharedConfig.singleton === true;
    const strictVersion = sharedConfig.strictVersion === true;
    const eager = sharedConfig.eager === true;
    const shareScope = typeof sharedConfig.shareScope === "string" && sharedConfig.shareScope.trim().length > 0 ? sharedConfig.shareScope.trim() : "default";
    const contractHash = getCacheKey(
      JSON.stringify({
        sharedName,
        singleton,
        requiredVersion: requiredVersion ?? null,
        providedVersion: providedVersion ?? null,
        strictVersion,
        eager,
        shareScope
      })
    );
    sharedManifestEntries[sharedName] = {
      singleton,
      requiredVersion,
      providedVersion,
      strictVersion,
      eager,
      shareScope,
      contractHash
    };
  }
  const shareScopes = Array.from(
    new Set(Object.values(sharedManifestEntries).map((entry) => entry.shareScope).filter(Boolean))
  ).sort();
  const containerExposes = Object.keys(exposeManifestEntries).sort();
  const containerContractHash = getCacheKey(
    JSON.stringify({
      hostName,
      exposes: containerExposes.map((key) => ({
        key,
        entryFile: exposeManifestEntries[key]?.entryFile ?? null,
        files: exposeManifestEntries[key]?.files ?? { js: [], css: [], assets: [] }
      })),
      shareScopes
    })
  );
  const containerChunkId = containerExposes.length > 0 ? federationContainerChunkId(containerContractHash) : void 0;
  const emittedContainerJs = containerChunkId ? (filesByChunk.get(containerChunkId)?.js ?? []).find((file) => file.endsWith(".js") && !file.endsWith(".map")) : void 0;
  const containerEntry = containerChunkId ? toPosixRelative(emittedContainerJs ?? federationContainerEntryFile(containerChunkId)) : void 0;
  return {
    version: 1,
    host: {
      name: hostName,
      entryIds: hostEntryIds,
      entryChunkIds,
      contractHash: hostContractHash
    },
    container: containerEntry ? {
      entry: containerEntry,
      format: "esm",
      exposes: containerExposes,
      shareScopes,
      contractHash: containerContractHash
    } : void 0,
    remotes: remoteManifestEntries,
    exposes: exposeManifestEntries,
    shared: sharedManifestEntries
  };
}
function renderFederationContainerModule(manifest) {
  const container = manifest.container;
  if (!container) {
    throw new Error("Federation container metadata is required to render a remote container module");
  }
  const containerDir = path26.posix.dirname(container.entry);
  const relativeFromContainer = (target) => {
    const relative = path26.posix.relative(containerDir, target);
    return relative.startsWith(".") ? relative : `./${relative}`;
  };
  const exposes = Object.fromEntries(
    Object.entries(manifest.exposes).filter(([, entry]) => typeof entry.entryFile === "string" && entry.entryFile.length > 0).map(([key, entry]) => [
      key,
      {
        id: entry.id,
        entryFile: relativeFromContainer(entry.entryFile),
        entryNamespace: entry.entryNamespace ?? null,
        files: {
          js: entry.files.js.map(relativeFromContainer),
          css: entry.files.css.map(relativeFromContainer),
          assets: entry.files.assets.map(relativeFromContainer)
        },
        contractHash: entry.contractHash
      }
    ])
  );
  const shared = Object.fromEntries(
    Object.entries(manifest.shared).map(([key, entry]) => [
      key,
      {
        singleton: entry.singleton,
        requiredVersion: entry.requiredVersion ?? null,
        providedVersion: entry.providedVersion ?? null,
        strictVersion: entry.strictVersion,
        eager: entry.eager,
        shareScope: entry.shareScope,
        contractHash: entry.contractHash
      }
    ])
  );
  const payload = JSON.stringify(
    {
      version: manifest.version,
      host: manifest.host,
      container,
      exposes,
      shared
    },
    null,
    2
  );
  return `const __ionify_container = ${payload};
const __ionify_scope_state = new Map();

function __ionify_to_absolute(target) {
  try {
    return new URL(target).toString();
  } catch {}
  const registry = globalThis && typeof globalThis === "object"
    ? globalThis.__IONIFY_FEDERATION_CONTAINER_BASE_URLS__
    : undefined;
  const registeredBase =
    registry && typeof registry === "object"
      ? registry[__ionify_container.container.contractHash]
      : undefined;
  const fallbackBase =
    typeof registeredBase === "string" && registeredBase.length > 0
      ? registeredBase
      : typeof document !== "undefined" &&
          document.currentScript &&
          typeof document.currentScript.src === "string" &&
          document.currentScript.src.length > 0
        ? document.currentScript.src
        : typeof location !== "undefined" && typeof location.href === "string" && location.href.length > 0
          ? location.href
          : null;
  if (!fallbackBase) {
    throw new Error("Ionify federation container base URL is unavailable");
  }
  return new URL(target, fallbackBase).toString();
}

function __ionify_append_module_preload(href) {
  if (typeof document === "undefined") return;
  const existing = document.querySelector(\`link[rel="modulepreload"][href="\${href}"]\`);
  if (existing) return;
  const link = document.createElement("link");
  link.rel = "modulepreload";
  link.href = href;
  document.head.appendChild(link);
}

function __ionify_append_stylesheet(href) {
  if (typeof document === "undefined") return;
  const existing = document.querySelector(\`link[rel="stylesheet"][href="\${href}"]\`);
  if (existing) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
}

function __ionify_set_scope(scopeName, scopeValue) {
  if (!scopeValue || typeof scopeValue !== "object") return;
  __ionify_scope_state.set(scopeName, { ...scopeValue });
}

async function __ionify_preload_expose(entry) {
  for (const href of entry.files.js || []) __ionify_append_module_preload(__ionify_to_absolute(href));
  for (const href of entry.files.css || []) __ionify_append_stylesheet(__ionify_to_absolute(href));
}

async function __ionify_import_expose(entry) {
  await __ionify_preload_expose(entry);
  const mod = await import(/* @vite-ignore */ __ionify_to_absolute(entry.entryFile));
  if (entry.entryNamespace && mod && typeof mod === "object" && entry.entryNamespace in mod) {
    return mod[entry.entryNamespace];
  }
  return mod;
}

export async function init(sharedScopes = {}) {
  __ionify_scope_state.clear();
  for (const [scopeName, scopeValue] of Object.entries(sharedScopes || {})) {
    __ionify_set_scope(scopeName, scopeValue);
  }
  return Object.fromEntries(__ionify_scope_state.entries());
}

export async function get(exposeKey) {
  const expose = __ionify_container.exposes[exposeKey];
  if (!expose || !expose.entryFile) {
    throw new Error(\`Ionify federation expose not found: \${String(exposeKey)}\`);
  }
  return async () => __ionify_import_expose(expose);
}

export function describe() {
  return {
    version: __ionify_container.version,
    host: __ionify_container.host,
    container: __ionify_container.container,
    exposes: Object.keys(__ionify_container.exposes),
    shared: __ionify_container.shared,
    scopes: Object.fromEntries(__ionify_scope_state.entries()),
  };
}

export default {
  init,
  get,
  describe,
};
`;
}
function buildFederationContainerBuildSpec(manifest, outDir) {
  const container = manifest.container;
  if (!container?.entry) return null;
  return {
    moduleId: federationContainerVirtualModuleId(outDir, container.contractHash),
    chunkId: federationContainerChunkId(container.contractHash),
    entry: container.entry,
    source: renderFederationContainerModule(manifest),
    contractHash: container.contractHash
  };
}

// src/core/graph.ts
import fs26 from "fs";
import path28 from "path";
import crypto8 from "crypto";

// src/core/graph-kind.ts
import path27 from "path";
var GRAPH_KIND_DEPENDENCY = "dependency";
var GRAPH_KIND_VIRTUAL = "virtual";
var GRAPH_KIND_CONFIG = "config";
var GRAPH_KIND_TOOLCHAIN = "toolchain";
var RUNTIME_GRAPH_KINDS = /* @__PURE__ */ new Set(["js", "css", "asset", "dep"]);
function isRuntimeGraphKind(kind) {
  return typeof kind === "string" && RUNTIME_GRAPH_KINDS.has(kind);
}
function classifyStructuralGraphKind(absPath) {
  const base = path27.basename(absPath).toLowerCase();
  if (/^postcss\.config\./.test(base) || /^tailwind\.config\./.test(base) || /^dga\.config\./.test(base)) {
    return GRAPH_KIND_TOOLCHAIN;
  }
  if (/^ionify\.config\./.test(base) || base === "package.json" || base === "pnpm-lock.yaml" || base === "package-lock.json" || base === "yarn.lock" || base === "tsconfig.json" || base === "jsconfig.json") {
    return GRAPH_KIND_CONFIG;
  }
  return GRAPH_KIND_DEPENDENCY;
}

// src/core/graph.ts
function resolveIonifyDir2(explicit) {
  if (explicit) return path28.resolve(explicit);
  const fromEnv = process.env.IONIFY_STATE_DIR;
  if (fromEnv && path28.isAbsolute(fromEnv)) return fromEnv;
  return path28.join(process.cwd(), ".ionify");
}
var Graph = class {
  ionifyDir;
  graphFile;
  graphDbPath;
  workspaceRoot;
  nodes = /* @__PURE__ */ new Map();
  dirty = false;
  saveTimer = null;
  native = native ?? null;
  nativeFlushTimer = null;
  queueSave() {
    if (this.native) return;
    this.dirty = true;
    if (this.saveTimer) return;
    this.saveTimer = setTimeout(() => this.save(), 300);
  }
  constructor(versionInputs, opts = {}) {
    this.ionifyDir = resolveIonifyDir2(opts.ionifyDir ?? null);
    this.graphFile = path28.join(this.ionifyDir, "graph.json");
    this.graphDbPath = path28.join(this.ionifyDir, "graph.db");
    this.workspaceRoot = resolveWorkspaceRoot(null);
    if (!fs26.existsSync(this.ionifyDir)) {
      fs26.mkdirSync(this.ionifyDir, { recursive: true });
    }
    if (this.native) {
      const version = versionInputs ? computeGraphVersion(versionInputs) : void 0;
      const ok = ensureNativeGraph(this.graphDbPath, version);
      if (!ok) {
        this.native = null;
      }
    }
    this.load();
  }
  load() {
    if (this.native) {
      try {
        const snapshot = this.native.graphLoad();
        for (const node of snapshot) {
          const id = node.id;
          const fsPath = fromWsModuleId(id, this.workspaceRoot);
          const stat = fsPath && fs26.existsSync(fsPath) ? fs26.statSync(fsPath) : null;
          const dynamicDeps = Array.isArray(node.dynamicDeps) ? node.dynamicDeps : Array.isArray(node.dynamic_deps) ? node.dynamic_deps : [];
          this.nodes.set(id, {
            id,
            hash: node.hash,
            deps: Array.isArray(node.deps) ? node.deps : [],
            dynamicDeps,
            kind: node.kind,
            configHash: node.config_hash ?? node.configHash ?? null,
            mtimeMs: stat ? stat.mtimeMs : null
          });
        }
      } catch {
        this.loadFromDisk();
      }
      return;
    }
    this.loadFromDisk();
  }
  loadFromDisk() {
    if (!fs26.existsSync(this.graphFile)) return;
    try {
      const raw = fs26.readFileSync(this.graphFile, "utf8");
      const snap = JSON.parse(raw);
      if (snap.version === 2 && snap.nodes) {
        for (const [id, node] of Object.entries(snap.nodes)) {
          if (!id.startsWith("ws://") && !isFederationGraphNodeId(id)) continue;
          this.nodes.set(id, node);
        }
      }
    } catch {
    }
  }
  scheduleNativeFlush() {
    if (!this.native?.graphFlush) return;
    if (this.nativeFlushTimer) return;
    this.nativeFlushTimer = setTimeout(() => {
      this.nativeFlushTimer = null;
      try {
        this.native?.graphFlush?.();
      } catch {
      }
    }, 250);
  }
  scheduleSave() {
    if (this.native) return;
    this.queueSave();
  }
  save() {
    if (this.native) return;
    try {
      const snap = {
        version: 2,
        nodes: Object.fromEntries(this.nodes.entries())
      };
      fs26.writeFileSync(this.graphFile, JSON.stringify(snap, null, 2), "utf8");
      this.dirty = false;
    } catch {
    } finally {
      if (this.saveTimer) {
        clearTimeout(this.saveTimer);
        this.saveTimer = null;
      }
    }
  }
  moduleIdForPath(absPath) {
    return toWsModuleId(absPath, this.workspaceRoot);
  }
  pathForModuleId(moduleId) {
    return fromWsModuleId(moduleId, this.workspaceRoot);
  }
  depsToPaths(ids) {
    const out = [];
    for (const id of ids) {
      if (isPersistableExternalGraphLeafId(id) || isFederationGraphNodeId(id)) {
        out.push(id);
        continue;
      }
      const abs = this.pathForModuleId(id);
      if (abs) out.push(abs);
    }
    return out;
  }
  listNodeIdsByPrefix(prefix) {
    if (typeof prefix !== "string" || prefix.length === 0) return [];
    return Array.from(this.nodes.keys()).filter((id) => id.startsWith(prefix)).sort((a, b) => a.localeCompare(b));
  }
  recordNodeById(id, hash, deps, dynamicDeps = [], kind = "virtual", configHash) {
    if (typeof id !== "string" || id.length === 0) return false;
    const prev = this.nodes.get(id);
    const normalizedDeps = Array.from(new Set(deps.filter((dep) => typeof dep === "string" && dep.length > 0)));
    const normalizedDynamicDeps = Array.from(
      new Set(dynamicDeps.filter((dep) => typeof dep === "string" && dep.length > 0))
    );
    const node = {
      id,
      hash,
      deps: normalizedDeps,
      dynamicDeps: normalizedDynamicDeps,
      kind,
      configHash: configHash ?? process.env.IONIFY_CONFIG_HASH ?? null,
      mtimeMs: null
    };
    this.nodes.set(id, node);
    let changed = !prev || prev.hash !== node.hash || prev.kind !== node.kind || prev.configHash !== node.configHash || JSON.stringify(prev.deps) !== JSON.stringify(node.deps) || JSON.stringify(prev.dynamicDeps ?? []) !== JSON.stringify(node.dynamicDeps ?? []);
    if (this.native) {
      try {
        changed = this.native.graphRecord(
          id,
          hash,
          normalizedDeps,
          normalizedDynamicDeps,
          kind,
          node.configHash ?? null
        );
        this.scheduleNativeFlush();
      } catch (err) {
        console.error(`[Graph] Failed to record virtual node ${id}:`, err);
      }
    }
    this.scheduleSave();
    return changed;
  }
  removeNodeById(id) {
    if (typeof id !== "string" || id.length === 0) return;
    const existed = this.nodes.delete(id);
    if (!existed) return;
    for (const node of this.nodes.values()) {
      if (node.deps.includes(id)) {
        node.deps = node.deps.filter((dep) => dep !== id);
      }
      if (node.dynamicDeps?.includes(id)) {
        node.dynamicDeps = node.dynamicDeps.filter((dep) => dep !== id);
      }
    }
    if (this.native) {
      try {
        this.native.graphRemove(id);
        this.scheduleNativeFlush();
      } catch {
      }
    }
    this.queueSave();
  }
  /** Upsert a node and its deps; returns true if hash changed */
  recordFile(absPath, contentHash, depsAbs, dynamicDeps, kind) {
    const moduleId = this.moduleIdForPath(absPath);
    if (!moduleId) return false;
    const stat = fs26.existsSync(absPath) ? fs26.statSync(absPath) : null;
    const mtimeMs = stat ? stat.mtimeMs : null;
    const configHash = process.env.IONIFY_CONFIG_HASH || null;
    const prev = this.nodes.get(moduleId);
    let changed = !prev || prev.hash !== contentHash;
    const deps = Array.from(new Set(
      depsAbs.map((p) => {
        if (isPersistableExternalGraphLeafId(p) || isFederationGraphNodeId(p)) return p;
        return this.moduleIdForPath(p);
      }).filter((v) => !!v)
    ));
    const dyn = dynamicDeps ? Array.from(new Set(
      dynamicDeps.map((p) => {
        if (isPersistableExternalGraphLeafId(p) || isFederationGraphNodeId(p)) return p;
        return this.moduleIdForPath(p);
      }).filter((v) => !!v)
    )) : void 0;
    const node = {
      id: moduleId,
      hash: contentHash,
      deps,
      dynamicDeps: dyn,
      kind: kind || this.inferKind(absPath),
      configHash,
      mtimeMs
    };
    this.nodes.set(moduleId, node);
    if (this.native) {
      try {
        changed = this.native.graphRecord(
          moduleId,
          contentHash,
          deps,
          dyn || [],
          node.kind,
          node.configHash ?? null
        );
        this.scheduleNativeFlush();
      } catch (err) {
        console.error(`[Graph] Failed to record ${moduleId}:`, err);
      }
    }
    this.scheduleSave();
    return changed;
  }
  recordStructuralFile(absPath, kind = classifyStructuralGraphKind(absPath)) {
    const moduleId = this.moduleIdForPath(absPath);
    if (!moduleId) return false;
    const prev = this.nodes.get(moduleId);
    if (prev && isRuntimeGraphKind(prev.kind)) return false;
    if (!fs26.existsSync(absPath)) {
      return this.recordNodeById(moduleId, null, [], [], GRAPH_KIND_VIRTUAL);
    }
    const stat = fs26.statSync(absPath);
    if (!stat.isFile()) return false;
    const hash = crypto8.createHash("sha256").update(fs26.readFileSync(absPath)).digest("hex");
    return this.recordNodeById(moduleId, hash, [], [], kind);
  }
  recordStructuralFiles(absPaths) {
    let changed = 0;
    const seen = /* @__PURE__ */ new Set();
    for (const absPath of absPaths) {
      if (typeof absPath !== "string" || absPath.length === 0) continue;
      if (!path28.isAbsolute(absPath) || seen.has(absPath)) continue;
      seen.add(absPath);
      if (this.recordStructuralFile(absPath)) changed++;
    }
    return changed;
  }
  /** Infer module kind from file extension */
  inferKind(absPath) {
    const ext = path28.extname(absPath).toLowerCase();
    if ([".js", ".mjs", ".cjs", ".ts", ".tsx", ".jsx"].includes(ext)) return "js";
    if (isCssLikeExt(ext)) return "css";
    if ([".json"].includes(ext)) return "json";
    return "asset";
  }
  getNode(absPath) {
    const moduleId = this.moduleIdForPath(absPath);
    if (!moduleId) return void 0;
    const node = this.nodes.get(moduleId);
    if (!node) return void 0;
    return {
      id: absPath,
      hash: node.hash,
      deps: this.depsToPaths(node.deps),
      dynamicDeps: node.dynamicDeps ? this.depsToPaths(node.dynamicDeps) : void 0,
      kind: node.kind,
      configHash: node.configHash,
      mtimeMs: node.mtimeMs
    };
  }
  getDeps(absPath) {
    return this.getNode(absPath)?.deps ?? [];
  }
  listFilesByKind(kind) {
    const out = [];
    for (const node of this.nodes.values()) {
      if (node.kind !== kind) continue;
      const abs = this.pathForModuleId(node.id);
      if (abs) out.push(abs);
    }
    return out.sort((a, b) => a.localeCompare(b));
  }
  /** Reverse edges: who depends on target? */
  getDependents(targetAbs) {
    const targetId = this.moduleIdForPath(targetAbs);
    if (!targetId) return [];
    const candidates = /* @__PURE__ */ new Set();
    if (this.native?.graphDependents) {
      try {
        for (const dep of this.native.graphDependents(targetId) ?? []) {
          candidates.add(dep);
        }
      } catch {
      }
    }
    for (const [id, node] of this.nodes) {
      if (node.deps.includes(targetId)) candidates.add(id);
    }
    const out = [];
    for (const id of candidates) {
      const abs = this.pathForModuleId(id);
      if (abs) out.push(abs);
    }
    return out;
  }
  /** Collect dependents recursively (breadth-first) */
  collectDependentsDeep(targetAbs) {
    const targetId = this.moduleIdForPath(targetAbs);
    if (!targetId) return [];
    const result = /* @__PURE__ */ new Set();
    const queue = [targetId];
    while (queue.length) {
      const current = queue.shift();
      const abs = this.pathForModuleId(current);
      if (!abs) continue;
      const deps = this.getDependents(abs);
      for (const depAbs of deps) {
        const depId = this.moduleIdForPath(depAbs);
        if (!depId) continue;
        if (!result.has(depId)) {
          result.add(depId);
          queue.push(depId);
        }
      }
    }
    const out = [];
    for (const id of result) {
      const abs = this.pathForModuleId(id);
      if (abs) out.push(abs);
    }
    return out;
  }
  /** Includes changed files and all dependents */
  collectAffected(changed) {
    const resultIds = /* @__PURE__ */ new Set();
    const resultAbs = /* @__PURE__ */ new Set();
    const changedIds = changed.map((p) => this.moduleIdForPath(p)).filter((v) => !!v);
    let usedNative = false;
    if (this.native?.graphCollectAffected) {
      try {
        const nativeList = this.native.graphCollectAffected(changedIds);
        for (const item of nativeList ?? []) {
          resultIds.add(item);
        }
        usedNative = true;
      } catch {
      }
    }
    for (const targetAbs of changed) {
      resultAbs.add(targetAbs);
      const id = this.moduleIdForPath(targetAbs);
      if (id) resultIds.add(id);
    }
    if (!usedNative || resultIds.size === 0) {
      for (const targetAbs of changed) {
        const targetId = this.moduleIdForPath(targetAbs);
        if (targetId) resultIds.add(targetId);
        for (const depAbs of this.collectDependentsDeep(targetAbs)) {
          resultAbs.add(depAbs);
          const depId = this.moduleIdForPath(depAbs);
          if (depId) resultIds.add(depId);
        }
      }
    }
    for (const id of resultIds) {
      const abs = this.pathForModuleId(id);
      if (abs) resultAbs.add(abs);
    }
    return Array.from(resultAbs);
  }
  /** Remove file from graph and clean up dependents lists */
  removeFile(absPath) {
    const moduleId = this.moduleIdForPath(absPath);
    if (!moduleId) return;
    const existed = this.nodes.delete(moduleId);
    if (existed) {
      for (const node of this.nodes.values()) {
        if (node.deps.includes(moduleId)) {
          node.deps = node.deps.filter((dep) => dep !== moduleId);
        }
      }
      if (this.native) {
        try {
          this.native.graphRemove(moduleId);
          this.scheduleNativeFlush();
        } catch {
        }
      }
      this.queueSave();
    }
  }
  /** Persist immediately (e.g., on shutdown) */
  flush() {
    if (this.nativeFlushTimer) {
      clearTimeout(this.nativeFlushTimer);
      this.nativeFlushTimer = null;
    }
    if (this.native?.graphFlush) {
      try {
        this.native.graphFlush();
      } catch {
      }
    }
    if (this.dirty) this.save();
  }
};

// src/core/build-entry-inference.ts
import fs27 from "fs";
import path29 from "path";
function resolveConfiguredBuildEntries(config, rootDir) {
  const configured = config?.entry ? (Array.isArray(config.entry) ? config.entry : [config.entry]).map((entry) => entry.startsWith("/") ? path29.join(rootDir, entry) : path29.resolve(rootDir, entry)).filter((entry) => typeof entry === "string" && entry.length > 0) : [];
  return configured.length > 0 ? configured : void 0;
}
function resolveHtmlModuleEntryPath(htmlInput, rootDir, src) {
  const trimmed = typeof src === "string" ? src.trim() : "";
  if (!trimmed) return null;
  if (/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(trimmed)) return null;
  if (trimmed.startsWith("data:") || trimmed.startsWith("javascript:") || trimmed.startsWith("#")) return null;
  const withoutQuery = trimmed.split("#", 1)[0]?.split("?", 1)[0]?.trim() ?? "";
  if (!withoutQuery) return null;
  if (withoutQuery.startsWith("/")) {
    return path29.join(rootDir, withoutQuery.replace(/^[/\\]+/, ""));
  }
  return path29.resolve(path29.dirname(htmlInput), withoutQuery);
}
function inferBuildEntriesFromHtml(rootDir, onWarn) {
  const htmlInput = path29.join(rootDir, "index.html");
  if (!fs27.existsSync(htmlInput)) return [];
  let html = "";
  try {
    html = fs27.readFileSync(htmlInput, "utf8");
  } catch {
    return [];
  }
  const moduleScriptRe = /<script\b[^>]*\btype=["']module["'][^>]*\bsrc=["']([^"']+)["'][^>]*>\s*<\/script>/gi;
  const entries = [];
  const seen = /* @__PURE__ */ new Set();
  for (const match of html.matchAll(moduleScriptRe)) {
    const src = typeof match[1] === "string" ? match[1] : "";
    const resolved = resolveHtmlModuleEntryPath(htmlInput, rootDir, src);
    if (!resolved) continue;
    if (!fs27.existsSync(resolved)) {
      onWarn?.(`[Build] Skipping inferred entry "${src}" from index.html because the file does not exist`);
      continue;
    }
    if (seen.has(resolved)) continue;
    seen.add(resolved);
    entries.push(resolved);
  }
  return entries;
}
function resolveProductionBuildEntries(config, rootDir, onWarn) {
  const configured = resolveConfiguredBuildEntries(config, rootDir);
  if (configured?.length) return { entries: configured, source: "config" };
  const inferred = inferBuildEntriesFromHtml(rootDir, onWarn);
  if (inferred.length > 0) return { entries: inferred, source: "html" };
  return { entries: void 0, source: "graph" };
}

// src/core/refresh/reactRefreshInstrumentation.ts
var REACT_REFRESH_RUNTIME_MODULE = "/__ionify_hmr_client.js";
var REACT_REFRESH_HMR_CONTRACT_VERSION = "entry-root-full-reload-v1";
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
async function buildReactRefreshRegistrations(code, _filePath) {
  if (hasRefreshRegistrationsAlready(code)) return "";
  const candidates = detectRefreshBoundaryExports(code);
  if (!candidates.length) return "";
  const lines = candidates.map(({ exportName, localName }) => {
    return `window.$RefreshReg$?.(${localName}, normalizeRefreshModuleId(import.meta.url) + ":" + ${JSON.stringify(exportName)});`;
  });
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

// src/core/chunk-policy.ts
var DEFAULT_VENDOR_CHUNK_MAX_BYTES = 4 * 1024 * 1024;
function normalizePositiveInteger(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  const rounded = Math.floor(value);
  return rounded > 0 ? rounded : null;
}
function resolveProductionChunkPolicy(config) {
  const raw = config?.build?.vendorChunkMaxBytes;
  if (raw === false || raw === null) return { vendorMaxBytes: null };
  const explicit = normalizePositiveInteger(raw);
  return { vendorMaxBytes: explicit ?? DEFAULT_VENDOR_CHUNK_MAX_BYTES };
}
function readPlannerChunkPolicyIdentity(env = process.env) {
  return {
    sharedMin: env.IONIFY_SHARED_MIN ?? null,
    maxChunkSize: env.IONIFY_MAX_CHUNK_SIZE ?? null,
    vendorMaxChunkBytes: env.IONIFY_VENDOR_MAX_CHUNK_BYTES ?? null
  };
}

// src/core/production-build-identity.ts
function createProductionGraphVersionInputs(options) {
  const { config, parserMode, minifier, treeshake, scopeHoist, entries } = options;
  const pluginNames = Array.isArray(config?.plugins) ? config.plugins.map((p) => typeof p === "string" ? p : p?.name).filter((name) => typeof name === "string" && name.length > 0) : void 0;
  return {
    parserMode,
    minifier,
    treeshake,
    scopeHoist,
    plugins: pluginNames,
    entry: entries ?? null,
    resolveOptions: {
      alias: config?.resolve?.alias,
      builtinFallback: config?.resolve?.builtinFallback,
      runtimeGlobals: config?.resolve?.runtimeGlobals,
      extensions: config?.resolve?.extensions,
      conditions: config?.resolve?.conditions,
      mainFields: config?.resolve?.mainFields
    },
    // Callable CSS options (e.g. generateScopedName) are identified by their
    // source; callable-free options keep their exact previous identity.
    cssOptions: containsCallable(config?.css) ? callableSourceIdentity(config?.css) : config?.css,
    assetOptions: config?.assets ?? config?.asset,
    // OB-42: Graph-shaping. Passed already canonical (undefined when none, including `[]`), so
    // JSON.stringify of these raw inputs (the AST cache key) stays byte-identical without externals.
    buildExternal: normalizeBuildExternal(config?.build?.external),
    // Planner-only: computeCanonicalVersionInputs drops it ON PURPOSE (no Graph/CAS/DPL/Tier-4 rotation);
    // ProductionPublicationIdentity.plannerChunkPolicy and the plan-v3 identity bind it.
    chunkPolicy: resolveProductionChunkPolicy(config),
    runtimeContracts: {
      reactRefreshRuntimeModule: REACT_REFRESH_RUNTIME_MODULE,
      federation: buildFederationVersionContract(config?.federation)
    }
  };
}

// src/cli/commands/build.ts
var DEPS_OPTIMIZER_OUTPUT_VERSION = getDepsOptimizerOutputVersion();
var TOPOLOGY_PROOF_VERSION = 1;
var PACKAGE_GRAPH_VERSION = 5;
var topologyValidationProfile = {
  proofValidationTimeMs: 0,
  byteScanTimeMs: 0,
  packageGraphCacheHit: 0
};
var depsMeasurementProfile = {
  cacheMode: "unknown",
  promoted: 0,
  promotionSkipped: 0,
  outputVersionMismatchSeen: false
};
function isBuildProfileEnabled() {
  return process.env.IONIFY_BUNDLE_PROFILE === "1" || process.env.IONIFY_BUNDLE_PROFILE === "true";
}
function logBuildProfile(label, startedAt) {
  if (!isBuildProfileEnabled()) return;
  logInfo(`[BuildProfile] ${label}_ms=${Date.now() - startedAt}`);
}
function logBuildProfileDuration(label, elapsedMs) {
  if (!isBuildProfileEnabled()) return;
  logInfo(`[BuildProfile] ${label}_ms=${elapsedMs}`);
}
function logDefineSitesProfile() {
  const p = native?.defineSitesProfile?.(false);
  if (!p) return;
  logBuildProfileText(
    "defineSites",
    `prefilterSkips:${p[0]},resolverRuns:${p[1]},sitesFound:${p[2]},sitesFired:${p[3]},factReparse:${p[4]},defineParses:${p[5]}`
  );
}
function logBuildProfileValue(label, value) {
  if (!isBuildProfileEnabled()) return;
  logInfo(`[BuildProfile] ${label}=${value}`);
}
function logBuildProfileText(label, value) {
  if (!isBuildProfileEnabled()) return;
  logInfo(`[BuildProfile] ${label}=${value}`);
}
function createTransformCasProfile() {
  return {
    nativeJsTransformMs: 0,
    nativeJsTransformJobs: 0,
    nativeJsTransformReuseJobs: 0,
    cssCompileWallMs: 0,
    cssCompileTotalMs: 0,
    cssPostcssConfigLoadMs: 0,
    cssPostcssConfigWaitMs: 0,
    cssPostcssConfigCacheHits: 0,
    cssTailwindGraphSetupMs: 0,
    cssPostcssProcessMs: 0,
    cssPostcssPluginMs: 0,
    cssTailwindPluginMs: 0,
    cssAutoprefixerPluginMs: 0,
    cssRtlcssPluginMs: 0,
    cssOtherPostcssPluginMs: 0,
    cssDependencyCollectionMs: 0,
    cssImportDependencyDiscoveryMs: 0,
    cssUrlDependencyDiscoveryMs: 0,
    cssPipelineHashMs: 0,
    cssDemandProofMs: 0,
    cssWorkerJobs: 0,
    cssGlobalCacheRestoreMs: 0,
    cssGlobalCacheRestoreHit: 0,
    cssGlobalCacheRestoreMiss: 0,
    cssGlobalCacheWriteMs: 0,
    cssGlobalCacheWriteFiles: 0,
    workerTransformJobs: 0,
    workerTransformMs: 0,
    defineReplacementMs: 0,
    defineReplacementCalls: 0,
    artifactHashBookkeepingMs: 0,
    artifactHashBookkeepingCalls: 0,
    casMkdirMs: 0,
    casMkdirCalls: 0,
    casWriteMs: 0,
    casWriteFiles: 0,
    casWriteBytes: 0,
    baseArtifactWriteMs: 0,
    baseArtifactWriteFiles: 0,
    baseArtifactWriteBytes: 0,
    variantArtifactWriteMs: 0,
    variantArtifactWriteFiles: 0,
    variantArtifactWriteBytes: 0,
    cssDemandExtractionMs: 0,
    cssDemandFilesScanned: 0,
    cssDemandCacheHit: 0,
    cssDemandCacheMiss: 0,
    cssDemandTokens: 0,
    cssDemandProofWriteMs: 0,
    cssTailwindGraphContentMs: 0,
    cssTailwindGraphContentFiles: 0,
    cssTailwindGraphContentPlugins: 0,
    cssTailwindGraphContentOptimized: 0,
    cssTailwindGraphContentFallbacks: 0,
    cssTailwindGraphContentGraphFiles: 0,
    cssTailwindGraphContentNarrowed: 0,
    cssTailwindGraphContentNarrowReason: null
  };
}
function profileElapsed(profile, key, fn) {
  const started = Date.now();
  try {
    return fn();
  } finally {
    profile[key] += Date.now() - started;
  }
}
function profileCasMkdir(profile, dir) {
  const started = Date.now();
  try {
    fs28.mkdirSync(dir, { recursive: true });
  } finally {
    profile.casMkdirMs += Date.now() - started;
    profile.casMkdirCalls += 1;
  }
}
function byteLengthOfWriteData(data) {
  if (typeof data === "string") return Buffer.byteLength(data, "utf8");
  return data.byteLength;
}
function profileCasWrite(profile, filePath, data, kind) {
  const started = Date.now();
  try {
    fs28.writeFileSync(filePath, data, "utf8");
  } finally {
    const elapsed = Date.now() - started;
    const bytes = byteLengthOfWriteData(data);
    profile.casWriteMs += elapsed;
    profile.casWriteFiles += 1;
    profile.casWriteBytes += bytes;
    if (kind === "base") {
      profile.baseArtifactWriteMs += elapsed;
      profile.baseArtifactWriteFiles += 1;
      profile.baseArtifactWriteBytes += bytes;
    } else {
      profile.variantArtifactWriteMs += elapsed;
      profile.variantArtifactWriteFiles += 1;
      profile.variantArtifactWriteBytes += bytes;
    }
  }
}
function profileJsonCasWrite(profile, filePath, data, kind) {
  const bytes = Buffer.byteLength(JSON.stringify(data, null, 2) + "\n", "utf8");
  const started = Date.now();
  try {
    writeJsonFile2(filePath, data);
  } finally {
    const elapsed = Date.now() - started;
    profile.casWriteMs += elapsed;
    profile.casWriteFiles += 1;
    profile.casWriteBytes += bytes;
    if (kind === "base") {
      profile.baseArtifactWriteMs += elapsed;
      profile.baseArtifactWriteFiles += 1;
      profile.baseArtifactWriteBytes += bytes;
    } else {
      profile.variantArtifactWriteMs += elapsed;
      profile.variantArtifactWriteFiles += 1;
      profile.variantArtifactWriteBytes += bytes;
    }
  }
}
function logTransformCasProfile(profile) {
  if (!isBuildProfileEnabled()) return;
  logInfo(
    `[BuildProfile][transformCas] nativeJsTransform_ms=${profile.nativeJsTransformMs} jobs=${profile.nativeJsTransformJobs} reusedMutationFacts=${profile.nativeJsTransformReuseJobs}`
  );
  logInfo(
    `[BuildProfile][transformCas] cssCompileWall_ms=${profile.cssCompileWallMs.toFixed(2)} cssJobs=${profile.cssWorkerJobs} workerTransform_ms=${profile.workerTransformMs.toFixed(2)} workerJobs=${profile.workerTransformJobs}`
  );
  logInfo(
    `[BuildProfile][cssCompile] total_ms=${profile.cssCompileTotalMs.toFixed(2)} postcssConfigLoad_ms=${profile.cssPostcssConfigLoadMs.toFixed(2)} postcssConfigWait_ms=${profile.cssPostcssConfigWaitMs.toFixed(2)} postcssConfigCacheHits=${profile.cssPostcssConfigCacheHits} tailwindGraphSetup_ms=${profile.cssTailwindGraphSetupMs.toFixed(2)} postcssProcess_ms=${profile.cssPostcssProcessMs.toFixed(2)} pluginTotal_ms=${profile.cssPostcssPluginMs.toFixed(2)}`
  );
  logInfo(
    `[BuildProfile][cssCompile][plugins] tailwind_ms=${profile.cssTailwindPluginMs.toFixed(2)} autoprefixer_ms=${profile.cssAutoprefixerPluginMs.toFixed(2)} rtlcss_ms=${profile.cssRtlcssPluginMs.toFixed(2)} other_ms=${profile.cssOtherPostcssPluginMs.toFixed(2)}`
  );
  logInfo(
    `[BuildProfile][cssCompile][proof] dependencyCollection_ms=${profile.cssDependencyCollectionMs.toFixed(2)} importDiscovery_ms=${profile.cssImportDependencyDiscoveryMs.toFixed(2)} urlDiscovery_ms=${profile.cssUrlDependencyDiscoveryMs.toFixed(2)} pipelineHash_ms=${profile.cssPipelineHashMs.toFixed(2)} demandProof_ms=${profile.cssDemandProofMs.toFixed(2)}`
  );
  logInfo(
    `[BuildProfile][cssGlobalCache] restore_ms=${profile.cssGlobalCacheRestoreMs.toFixed(2)} hit=${profile.cssGlobalCacheRestoreHit} miss=${profile.cssGlobalCacheRestoreMiss} write_ms=${profile.cssGlobalCacheWriteMs.toFixed(2)} files=${profile.cssGlobalCacheWriteFiles}`
  );
  logInfo(
    `[BuildProfile][transformCas] defineReplacement_ms=${profile.defineReplacementMs} calls=${profile.defineReplacementCalls}`
  );
  logInfo(
    `[BuildProfile][transformCas] artifactHashBookkeeping_ms=${profile.artifactHashBookkeepingMs} calls=${profile.artifactHashBookkeepingCalls}`
  );
  logInfo(
    `[BuildProfile][transformCas] casMkdir_ms=${profile.casMkdirMs} calls=${profile.casMkdirCalls}`
  );
  logInfo(
    `[BuildProfile][transformCas] casWrite_ms=${profile.casWriteMs} files=${profile.casWriteFiles} bytes=${profile.casWriteBytes}`
  );
  logInfo(
    `[BuildProfile][transformCas] baseArtifactWrite_ms=${profile.baseArtifactWriteMs} files=${profile.baseArtifactWriteFiles} bytes=${profile.baseArtifactWriteBytes}`
  );
  logInfo(
    `[BuildProfile][transformCas] variantArtifactWrite_ms=${profile.variantArtifactWriteMs} files=${profile.variantArtifactWriteFiles} bytes=${profile.variantArtifactWriteBytes}`
  );
  logInfo(
    `[BuildProfile][cssDemand] extraction_ms=${profile.cssDemandExtractionMs} filesScanned=${profile.cssDemandFilesScanned} cacheHit=${profile.cssDemandCacheHit} cacheMiss=${profile.cssDemandCacheMiss} tokens=${profile.cssDemandTokens} proofWrite_ms=${profile.cssDemandProofWriteMs}`
  );
  logInfo(
    `[BuildProfile][cssTailwindGraphContent] override_ms=${profile.cssTailwindGraphContentMs} files=${profile.cssTailwindGraphContentFiles} graphFiles=${profile.cssTailwindGraphContentGraphFiles} narrowed=${profile.cssTailwindGraphContentNarrowed} plugins=${profile.cssTailwindGraphContentPlugins} optimized=${profile.cssTailwindGraphContentOptimized} fallbacks=${profile.cssTailwindGraphContentFallbacks} narrowReason=${profile.cssTailwindGraphContentNarrowReason ?? "-"}`
  );
}
function addCssCompileProfile(profile, cssProfile) {
  if (!cssProfile || typeof cssProfile !== "object") return;
  const p = cssProfile;
  profile.cssCompileTotalMs += Number(p.totalMs ?? 0);
  profile.cssPostcssConfigLoadMs += Number(p.postcssConfigLoadMs ?? 0);
  profile.cssPostcssConfigWaitMs += Number(p.postcssConfigWaitMs ?? 0);
  if (p.postcssConfigCacheHit === true) profile.cssPostcssConfigCacheHits += 1;
  profile.cssTailwindGraphSetupMs += Number(p.tailwindGraphContentMs ?? 0);
  profile.cssPostcssProcessMs += Number(p.postcssProcessMs ?? 0);
  profile.cssPostcssPluginMs += Number(p.postcssPluginMs ?? 0);
  profile.cssTailwindPluginMs += Number(p.tailwindPluginMs ?? 0);
  profile.cssAutoprefixerPluginMs += Number(p.autoprefixerPluginMs ?? 0);
  profile.cssRtlcssPluginMs += Number(p.rtlcssPluginMs ?? 0);
  profile.cssOtherPostcssPluginMs += Number(p.otherPostcssPluginMs ?? 0);
  profile.cssDependencyCollectionMs += Number(p.dependencyCollectionMs ?? 0);
  profile.cssImportDependencyDiscoveryMs += Number(p.importDependencyDiscoveryMs ?? 0);
  profile.cssUrlDependencyDiscoveryMs += Number(p.urlDependencyDiscoveryMs ?? 0);
  profile.cssPipelineHashMs += Number(p.pipelineHashMs ?? 0);
  profile.cssDemandProofMs += Number(p.cssDemandProofMs ?? 0);
}
function resetTopologyValidationProfile() {
  topologyValidationProfile.proofValidationTimeMs = 0;
  topologyValidationProfile.byteScanTimeMs = 0;
  topologyValidationProfile.packageGraphCacheHit = 0;
  depsMeasurementProfile.cacheMode = "unknown";
  depsMeasurementProfile.promoted = 0;
  depsMeasurementProfile.promotionSkipped = 0;
  depsMeasurementProfile.outputVersionMismatchSeen = false;
  native?.depsOptimizerTopologyProfileReset?.();
}
function logTopologyValidationProfile(depsRoot) {
  if (!isBuildProfileEnabled()) return;
  const nativeProfile = native?.depsOptimizerTopologyProfile?.();
  const manifestCounts = countDepsManifestTopologies(depsRoot);
  logBuildProfileDuration("topologyDecisionTime", nativeProfile?.topologyDecisionTimeMs ?? 0);
  logBuildProfileDuration(
    "esmNativeSlimEmissionTime",
    nativeProfile?.esmNativeSlimEmissionTimeMs ?? nativeProfile?.esm_native_slim_emission_time_ms ?? 0
  );
  logBuildProfileDuration(
    "esmNativeSlimDceTime",
    nativeProfile?.esmNativeSlimDceTimeMs ?? nativeProfile?.esm_native_slim_dce_time_ms ?? 0
  );
  logBuildProfileValue(
    "esmNativeSlimDceRemovedDeclarations",
    nativeProfile?.esmNativeSlimDceRemovedDeclarations ?? nativeProfile?.esm_native_slim_dce_removed_declarations ?? 0
  );
  logBuildProfileValue(
    "esmNativeSlimDceRemovedPureExpressions",
    nativeProfile?.esmNativeSlimDceRemovedPureExpressions ?? nativeProfile?.esm_native_slim_dce_removed_pure_expressions ?? 0
  );
  logBuildProfileValue(
    "esmNativeSlimDceFoldedBranches",
    nativeProfile?.esmNativeSlimDceFoldedBranches ?? nativeProfile?.esm_native_slim_dce_folded_branches ?? 0
  );
  logBuildProfileDuration(
    "topologyProofValidationTime",
    topologyValidationProfile.proofValidationTimeMs + (nativeProfile?.topologyProofValidationTimeMs ?? 0)
  );
  logBuildProfileDuration(
    "topologyByteScanTime",
    topologyValidationProfile.byteScanTimeMs + (nativeProfile?.topologyByteScanTimeMs ?? 0)
  );
  logBuildProfileValue(
    "esmNativeArtifactCount",
    manifestCounts.esmNative + manifestCounts.esmNativeSlim || nativeProfile?.esmNativeArtifactCount || 0
  );
  logBuildProfileValue("esmNativeSlimArtifactCount", manifestCounts.esmNativeSlim);
  logBuildProfileValue(
    "wrapperArtifactCount",
    manifestCounts.wrapper || nativeProfile?.wrapperArtifactCount || 0
  );
  logBuildProfileDuration("packageGraphBuildTime", nativeProfile?.packageGraphBuildTimeMs ?? 0);
  logBuildProfileValue(
    "packageGraphCacheHit",
    topologyValidationProfile.packageGraphCacheHit + (nativeProfile?.packageGraphCacheHit ?? 0)
  );
  logBuildProfileValue("packageGraphCacheMiss", nativeProfile?.packageGraphCacheMiss ?? 0);
  logBuildProfileText("depsCacheMode", depsMeasurementProfile.cacheMode);
  logBuildProfileValue("depsPromotedArtifactCount", depsMeasurementProfile.promoted);
  logBuildProfileValue("depsPromotionSkippedCount", depsMeasurementProfile.promotionSkipped);
  logBuildProfileValue("depsOutputVersionMismatchSeen", depsMeasurementProfile.outputVersionMismatchSeen ? 1 : 0);
}
function readJsonFile2(filePath) {
  if (!fs28.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs28.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}
function writeJsonFile2(filePath, data) {
  try {
    const next = JSON.stringify(data, null, 2) + "\n";
    try {
      if (fs28.existsSync(filePath)) {
        const prev = fs28.readFileSync(filePath, "utf8");
        if (prev === next) return;
      }
    } catch {
    }
    fs28.writeFileSync(filePath, next, "utf8");
  } catch {
  }
}
async function writeTextFileIfChanged2(filePath, contents) {
  const nextBytes = Buffer.byteLength(contents, "utf8");
  try {
    const stat = await fs28.promises.stat(filePath);
    if (stat.isFile() && stat.size === nextBytes) {
      const existing = await fs28.promises.readFile(filePath, "utf8");
      if (existing === contents) return;
    }
  } catch (err) {
    if (err?.code !== "ENOENT") throw err;
  }
  await fs28.promises.mkdir(path30.dirname(filePath), { recursive: true });
  for (const sidecar of [`${filePath}.br`, `${filePath}.gz`]) {
    await fs28.promises.rm(sidecar, { force: true });
  }
  const tmp = path30.join(path30.dirname(filePath), `.${path30.basename(filePath)}.${process.pid}.${Date.now()}.ionify-tmp`);
  await fs28.promises.writeFile(tmp, contents, "utf8");
  await fs28.promises.rename(tmp, filePath);
}
function syncFederationGraphNodes(graph, nodes) {
  const nextIds = new Set(nodes.map((node) => node.id));
  for (const existingId of graph.listNodeIdsByPrefix(FEDERATION_GRAPH_PREFIX)) {
    if (!nextIds.has(existingId)) {
      graph.removeNodeById(existingId);
    }
  }
  for (const node of nodes) {
    graph.recordNodeById(node.id, node.hash, node.deps, node.dynamicDeps ?? [], node.kind);
  }
}
function mergeFederationGraphNodes(...groups) {
  const merged = /* @__PURE__ */ new Map();
  for (const group of groups) {
    for (const node of group) merged.set(node.id, node);
  }
  return Array.from(merged.values()).sort((a, b) => a.id.localeCompare(b.id));
}
function resolvePublicDir(rootDir, value) {
  if (value === false) return null;
  const dir = typeof value === "string" && value.trim().length > 0 ? value.trim() : "public";
  return path30.isAbsolute(dir) ? dir : path30.resolve(rootDir, dir);
}
var ENGINE_RESERVED_PUBLIC_OUTPUTS = /* @__PURE__ */ new Set([
  "index.html",
  ROUTING_MANIFEST_FILE,
  "manifest.assets.json",
  "build.stats.json"
]);
function readOutputOwnershipEvidence(ionifyDir, workspaceRoot, projectRoot) {
  const record = readProductionReadinessRecord(ionifyDir);
  if (!record) return null;
  if (record.proofs.workspace.workspaceRoot !== workspaceRoot || record.proofs.workspace.projectRoot !== projectRoot) {
    return null;
  }
  return record;
}
function samePublicAssetView(left, right) {
  if (!left || left.length !== right.length) return false;
  const byFile = new Map(left.map((asset) => [asset.file, asset]));
  return right.every((asset) => {
    const other = byFile.get(asset.file);
    return !!other && other.bytes === asset.bytes && other.hash === asset.hash;
  });
}
function admitPublicOutputs(input) {
  const start = Date.now();
  const proven = provenCompatibilityPathHashes(input.evidence);
  const displaceable = new Set(proven);
  displaceable.add(getCacheKey(input.canonicalManifestBytes));
  const evidence = input.evidence;
  const pao = reconcilePublicAssets({
    publicDirAbs: input.publicDirAbs,
    outDirAbs: input.outDirAbs,
    previous: evidence ? {
      root: evidence.proofs.publicAssets.root ?? null,
      outDir: evidence.proofs.dist.outDir ?? null,
      assets: evidence.proofs.publicAssets.assets
    } : null,
    reservedOutputs: ENGINE_RESERVED_PUBLIC_OUTPUTS,
    displaceableOutputs: /* @__PURE__ */ new Map([[COMPATIBILITY_ROUTING_MANIFEST_FILE, displaceable]]),
    deferRemoval: input.deferRemoval
  });
  const compat = reconcileCompatibilityRoutingManifest({
    outDirAbs: input.outDirAbs,
    canonicalBytes: input.canonicalManifestBytes,
    publicClaimsPath: pao.claims.has(COMPATIBILITY_ROUTING_MANIFEST_FILE),
    provenEngineHashes: proven
  });
  const conflicts = [...pao.conflicts];
  if (compat.state === "withheld-unproven" && !conflicts.includes(COMPATIBILITY_ROUTING_MANIFEST_FILE)) {
    conflicts.push(COMPATIBILITY_ROUTING_MANIFEST_FILE);
    conflicts.sort();
  }
  const outName = path30.basename(input.outDirAbs);
  if (pao.copied.length) {
    logInfo(`[PAO] Published ${pao.copied.length} new or changed public file(s) into ${outName}/`);
  }
  if (pao.removed.length) {
    logInfo(`[PAO] Removed ${pao.removed.length} public file(s) whose source was deleted (${pao.removed.join(", ")})`);
  }
  if (pao.displaced.length) {
    logInfo(
      `[PAO] publicDir ${pao.displaced.join(", ")} now owns ${outName}/${COMPATIBILITY_ROUTING_MANIFEST_FILE}; the routing manifest stays at ${outName}/${ROUTING_MANIFEST_FILE}`
    );
  }
  if (pao.retained.length) {
    logWarn(
      `[PAO] Left ${pao.retained.length} output file(s) in place whose publicDir source was deleted but whose bytes this engine cannot prove it published (${pao.retained.join(", ")}); remove them or clean ${outName}/`
    );
  }
  if (pao.conflicts.length) {
    logWarn(
      `[PAO] Skipped ${pao.conflicts.length} publicDir file(s) because ${outName}/ holds other bytes at that path this engine cannot prove it wrote (${pao.conflicts.join(", ")}); deploy readiness stays partial`
    );
  }
  if (pao.reserved.length) {
    logWarn(
      `[PAO] Not publishing ${pao.reserved.length} publicDir file(s) at engine-reserved output paths (${pao.reserved.join(", ")}); rename them to deploy them`
    );
  }
  if (compat.state === "withheld-unproven") {
    logWarn(
      `[Build][output] ${outName}/${COMPATIBILITY_ROUTING_MANIFEST_FILE} holds bytes this engine cannot prove it wrote; it was left untouched and deploy readiness stays partial. The routing manifest is ${outName}/${ROUTING_MANIFEST_FILE}; remove the stale file or clean ${outName}/.`
    );
  }
  if (input.federation && compat.state === "withheld-public") {
    logWarn(
      `[Build][federation] publicDir ${COMPATIBILITY_ROUTING_MANIFEST_FILE} owns ${outName}/${COMPATIBILITY_ROUTING_MANIFEST_FILE}, so it is not this remote's routing manifest: federation hosts must load <remote base>/${ROUTING_MANIFEST_FILE} as the remote entry.`
    );
  }
  const view = publicAssetManifestEntries(pao.assets);
  const publicViewChanged = !samePublicAssetView(input.previousView, view) || !samePublicNameSet(input.previousConflicts ?? [], conflicts) || !samePublicNameSet(input.previousReserved ?? [], pao.reserved);
  return {
    publicAssets: { assets: pao.assets, conflicts, reserved: pao.reserved, root: pao.root },
    compatibilityManifestHash: compat.hash,
    publicViewChanged,
    publicClaims: pao.claims,
    elapsedMs: Date.now() - start
  };
}
function samePublicNameSet(left, right) {
  if (left.length !== right.length) return false;
  const set = new Set(left);
  return right.every((value) => set.has(value));
}
async function writeBuildStatsWithPublicAssets(outDirAbs, stats, assets) {
  const next = { ...stats };
  delete next.publicAssets;
  if (assets.length > 0) next.publicAssets = publicAssetManifestEntries(assets);
  const refsStart = Date.now();
  const refs = refreshOutputReferencesForPublicView(outDirAbs, next);
  logBuildProfile("publicViewOutputRefs", refsStart);
  logBuildProfileText(
    "publicViewOutputRefsFacts",
    refs.recording ? `${refs.action} reused:${refs.recording.reused} scanned:${refs.recording.scanned} scanned_bytes:${refs.recording.scannedBytes} unverified:${refs.recording.unverified}` : refs.action
  );
  const statsJson = JSON.stringify(next, null, 2);
  await writeTextFileIfChanged2(path30.join(outDirAbs, "build.stats.json"), statsJson);
  return getCacheKey(statsJson);
}
function cssPublicationArtifactIdentity(input) {
  const cssMeta = readJsonFile2(
    path30.join(getCasArtifactPath(input.casRoot, input.configHash, input.baseHash), "meta.json")
  );
  if (!cssMeta || cssMeta.version !== CSS_CAS_META_VERSION || cssMeta.baseHash !== input.baseHash || typeof cssMeta.pipelineHash !== "string" || cssMeta.pipelineHash.length === 0) {
    return { artifactHash: null, materialized: false, reason: "css-meta-stale" };
  }
  if (!cssDirMembershipCurrent(cssMeta.depsProof)) {
    return { artifactHash: null, materialized: false, reason: "css-dir-membership-stale" };
  }
  const graphContent = cssMeta.tailwindGraphContent;
  if (input.cssDemandStateDir && graphContent?.enabled === true && Number(graphContent.files ?? 0) > 0) {
    const proof = typeof graphContent.stamp === "string" ? cssDemandContentProof(input.cssDemandStateDir, graphContent.stamp, input.pathObservations) : { proven: false, reason: "stamp", movedMembers: [] };
    if (!proof.proven) {
      return {
        artifactHash: null,
        materialized: false,
        reason: "css-content-stale",
        ...proof.reason === "members" ? { contentMovedMembers: proof.movedMembers } : {}
      };
    }
  }
  const configEffect = cssConfigEffectIdentity(input.cssConfigEffect(), cssMetaTailwindCompiled(cssMeta.tailwindGraphContent));
  let artifactHash;
  if (cssMeta.artifactHash && cssMeta.depsStampHash && cssMeta.configEffect === configEffect && cssDepProofIsCurrent(cssMeta.depsProof)) {
    artifactHash = cssMeta.artifactHash;
  } else {
    const depsAbs = Array.from(
      new Set(
        [...cssMeta.deps ?? [], ...cssMeta.urlDeps ?? []].filter(
          (p) => typeof p === "string" && p.length > 0
        )
      )
    );
    artifactHash = cssArtifactRecipeHash({
      id: input.id,
      baseHash: input.baseHash,
      pipelineHash: cssMeta.pipelineHash,
      depsStampHash: computeDepsContentStampHash(depsAbs, /* @__PURE__ */ new Map(), input.workspaceRoot),
      modules: cssMeta.modules === true,
      tailwindStamp: metaTailwindStampForRecipe(cssMeta),
      configEffect
    });
  }
  const materialized = fs28.existsSync(
    path30.join(getCasArtifactPath(input.casRoot, input.configHash, artifactHash), "transformed.css")
  );
  return { artifactHash, materialized };
}
function computePlanCssPublication(input) {
  const artifacts = {};
  for (const chunk of input.plan.chunks) {
    for (const mod of chunk.modules) {
      if (mod.kind !== "css") continue;
      if (typeof mod.hash !== "string" || mod.hash.length === 0) return null;
      const identity = cssPublicationArtifactIdentity({ ...input, id: mod.id, baseHash: mod.hash });
      if (!identity.artifactHash) return null;
      artifacts[mod.id] = identity.artifactHash;
    }
  }
  return artifacts;
}
function bindEmittedCssPublication(input) {
  if (!input.recomputed) return { binding: null, mismatch: "unbound" };
  for (const id of input.cssIds) {
    const emitted = input.hydratedArtifactById.has(id) ? input.hydratedArtifactById.get(id) ?? null : input.previousBinding?.[id] ?? null;
    if (!emitted || input.recomputed[id] !== emitted) return { binding: null, mismatch: id };
  }
  return { binding: input.recomputed };
}
function auditProductionSourceFreshness(plan, ionifyDir, workspaceRoot, casRoot, configHash, publishedCss) {
  const freshnessCacheFile = path30.join(ionifyDir, "source-freshness.v1.json");
  let currentCssConfigEffect = null;
  const cssConfigEffect2 = () => currentCssConfigEffect ??= cssConfigEffect(process.env.IONIFY_PROJECT_ROOT ?? workspaceRoot, ionifyDir);
  const observedPaths = /* @__PURE__ */ new Map();
  let cssArtifactEvicted = false;
  const evictedCss = /* @__PURE__ */ new Map();
  let freshnessCache = {};
  try {
    const parsed = JSON.parse(fs28.readFileSync(freshnessCacheFile, "utf8"));
    if (parsed && typeof parsed === "object") {
      freshnessCache = parsed;
    }
  } catch {
    return { current: false, changedPaths: [], reason: "missing-source-freshness-cache" };
  }
  const changedPaths = [];
  const cssStale = /* @__PURE__ */ new Map();
  const changedJsCanonical = /* @__PURE__ */ new Set();
  const contentMemberStale = [];
  const canonicalFsPath2 = (p) => {
    try {
      return fs28.realpathSync.native(path30.resolve(p));
    } catch {
      return path30.resolve(p);
    }
  };
  for (const chunk of plan.chunks) {
    for (const mod of chunk.modules) {
      if (mod.kind !== "js" && mod.kind !== "css" && mod.kind !== "asset") continue;
      let fsPath = typeof mod.fsPath === "string" && mod.fsPath.length > 0 ? mod.fsPath : null;
      if (!fsPath && typeof mod.id === "string" && mod.id.startsWith(WS_MODULE_PREFIX)) {
        fsPath = fromWsModuleId(mod.id, workspaceRoot);
      }
      if (!fsPath || !path30.isAbsolute(fsPath)) continue;
      if (!isSourceFreshnessScoped(fsPath, mod.kind)) continue;
      try {
        const st = observePath(observedPaths, fsPath);
        if (!st) throw new Error("source not observable");
        const cacheKey = `${mod.id}
${fsPath}`;
        const cached = freshnessCache[cacheKey];
        const statMatches = cached && cached.fsPath === fsPath && cached.dev === st.dev && cached.ino === st.ino && cached.mtimeMs === st.mtimeMs && cached.ctimeMs === st.ctimeMs && cached.size === st.size && typeof cached.hash === "string" && cached.hash.length > 0;
        const diskHash = statMatches ? cached.hash : getCacheKey(fs28.readFileSync(fsPath));
        if (!cached || cached.hash !== diskHash) {
          if (mod.kind === "css") cssStale.set(mod.id, diskHash);
          else {
            changedPaths.push(fsPath);
            if (mod.kind === "js") changedJsCanonical.add(canonicalFsPath2(fsPath));
          }
          continue;
        }
        if (mod.kind !== "css" && typeof mod.hash === "string" && mod.hash.length > 0 && mod.hash !== diskHash) {
          changedPaths.push(fsPath);
          if (mod.kind === "js") changedJsCanonical.add(canonicalFsPath2(fsPath));
          continue;
        }
        if (mod.kind === "css") {
          const identity = cssPublicationArtifactIdentity({
            id: mod.id,
            baseHash: cached.hash,
            casRoot,
            configHash,
            workspaceRoot,
            cssConfigEffect: cssConfigEffect2,
            cssDemandStateDir: ionifyDir,
            pathObservations: observedPaths
          });
          if (!identity.artifactHash) {
            if (identity.reason === "css-dir-membership-stale") {
              cssStale.set(mod.id, cached.hash);
              continue;
            }
            if (identity.reason === "css-content-stale") {
              const moved = "contentMovedMembers" in identity ? identity.contentMovedMembers : void 0;
              if (moved && moved.length > 0) {
                contentMemberStale.push({ id: mod.id, baseHash: cached.hash, moved });
              } else {
                cssStale.set(mod.id, cached.hash);
              }
              continue;
            }
            if (identity.reason === "css-meta-stale") {
              cssStale.set(mod.id, cached.hash);
              continue;
            }
            return { current: false, changedPaths: [], reason: identity.reason };
          }
          if (!identity.materialized) {
            cssArtifactEvicted = true;
            evictedCss.set(mod.id, cached.hash);
          }
          if (!publishedCss || publishedCss[mod.id] !== identity.artifactHash) {
            cssStale.set(mod.id, cached.hash);
          }
        }
      } catch {
        if (mod.kind === "asset") {
          if (freshnessCache[`${mod.id}
${fsPath}`]) changedPaths.push(fsPath);
          continue;
        }
        return { current: false, changedPaths: [], reason: "source-unreadable" };
      }
    }
  }
  for (const entry of contentMemberStale) {
    const explained = entry.moved.every((member) => changedJsCanonical.has(member));
    const identity = explained ? cssPublicationArtifactIdentity({
      id: entry.id,
      baseHash: entry.baseHash,
      casRoot,
      configHash,
      workspaceRoot,
      cssConfigEffect: cssConfigEffect2
    }) : null;
    if (!identity?.artifactHash || !publishedCss || publishedCss[entry.id] !== identity.artifactHash) {
      cssStale.set(entry.id, entry.baseHash);
    }
  }
  if (cssArtifactEvicted && changedPaths.length === 0) {
    for (const [id, hash] of evictedCss) if (!cssStale.has(id)) cssStale.set(id, hash);
    cssArtifactEvicted = false;
  }
  const cssStaleIds = Array.from(cssStale.keys()).sort();
  return {
    current: changedPaths.length === 0 && cssStaleIds.length === 0 && !cssArtifactEvicted,
    changedPaths: Array.from(new Set(changedPaths)).sort(),
    cssStaleIds,
    cssSourceHashes: Object.fromEntries(cssStaleIds.map((id) => [id, cssStale.get(id)])),
    reason: changedPaths.length > 0 ? "source-content-changed" : cssStaleIds.length > 0 ? "css-publication-stale" : cssArtifactEvicted ? "css-artifact-stale" : void 0
  };
}
function updateSourceFreshnessCacheForCanonicalMutation(plan, ionifyDir, workspaceRoot, changedPaths) {
  if (changedPaths.length === 0) return;
  const freshnessCacheFile = path30.join(ionifyDir, "source-freshness.v1.json");
  let freshnessCache;
  try {
    const parsed = JSON.parse(fs28.readFileSync(freshnessCacheFile, "utf8"));
    if (!parsed || typeof parsed !== "object") return;
    freshnessCache = parsed;
  } catch {
    return;
  }
  const changed = new Set(changedPaths.map((filePath) => path30.resolve(filePath)));
  let updated = false;
  for (const chunk of plan.chunks) {
    for (const mod of chunk.modules) {
      if (mod.kind !== "js" && mod.kind !== "css" && mod.kind !== "asset" || typeof mod.hash !== "string" || mod.hash.length === 0) continue;
      let fsPath = typeof mod.fsPath === "string" && mod.fsPath.length > 0 ? mod.fsPath : null;
      if (!fsPath && typeof mod.id === "string" && mod.id.startsWith(WS_MODULE_PREFIX)) {
        fsPath = fromWsModuleId(mod.id, workspaceRoot);
      }
      if (!fsPath || !changed.has(path30.resolve(fsPath))) continue;
      try {
        const bytes = fs28.readFileSync(fsPath);
        if (getCacheKey(bytes) !== mod.hash) continue;
        const st = fs28.statSync(fsPath);
        freshnessCache[`${mod.id}
${fsPath}`] = {
          fsPath,
          dev: st.dev,
          ino: st.ino,
          mtimeMs: st.mtimeMs,
          ctimeMs: st.ctimeMs,
          size: st.size,
          hash: mod.hash
        };
        updated = true;
      } catch {
      }
    }
  }
  if (!updated) return;
  try {
    const tmp = `${freshnessCacheFile}.${process.pid}.${Date.now()}.tmp`;
    fs28.writeFileSync(tmp, `${JSON.stringify(freshnessCache)}
`, "utf8");
    fs28.renameSync(tmp, freshnessCacheFile);
  } catch {
  }
}
function canonicalCssTokens(tokens) {
  if (!tokens || typeof tokens !== "object" || Array.isArray(tokens)) return null;
  const keys = Object.keys(tokens).sort();
  return JSON.stringify(keys.map((key) => [key, String(tokens[key])]));
}
async function proveCssOnlyBoundValuesUnchanged(input) {
  const stale = new Set(input.cssStaleIds);
  const fsPathById = /* @__PURE__ */ new Map();
  for (const chunk of input.plan.chunks) {
    for (const mod of chunk.modules) {
      if (mod.kind !== "css" || !stale.has(mod.id) || fsPathById.has(mod.id)) continue;
      let fsPath = typeof mod.fsPath === "string" && mod.fsPath.length > 0 ? mod.fsPath : null;
      if (!fsPath && typeof mod.id === "string" && mod.id.startsWith(WS_MODULE_PREFIX)) {
        fsPath = fromWsModuleId(mod.id, input.workspaceRoot);
      }
      if (fsPath) fsPathById.set(mod.id, fsPath);
    }
  }
  const publishedTokens = /* @__PURE__ */ new Map();
  const toPredict = [];
  let exact = 0;
  for (const id of input.cssStaleIds) {
    const fsPath = fsPathById.get(id);
    if (!fsPath) return { ok: false, reason: "css-owner-unknown", id };
    const mode = cssImportMode(id);
    if (mode === "raw" || mode === "url" || mode === "inline") {
      return { ok: false, reason: "css-bound-value-changed", id };
    }
    if (!(isCssModuleFile(fsPath) || mode === "module")) continue;
    const publishedArtifact = input.publishedCss?.[id];
    const published = publishedArtifact ? canonicalCssTokens(
      readJsonFile2(
        path30.join(getCasArtifactPath(input.casRoot, input.configHash, publishedArtifact), "tokens.json")
      )
    ) : null;
    if (published === null) return { ok: false, reason: "css-module-tokens-changed", id };
    publishedTokens.set(id, published);
    const baseHash = input.cssSourceHashes[id];
    const identity = baseHash ? cssPublicationArtifactIdentity({
      id,
      baseHash,
      casRoot: input.casRoot,
      configHash: input.configHash,
      workspaceRoot: input.workspaceRoot,
      cssConfigEffect: input.cssConfigEffect
    }) : null;
    const current = identity?.artifactHash && identity.materialized ? canonicalCssTokens(
      readJsonFile2(
        path30.join(getCasArtifactPath(input.casRoot, input.configHash, identity.artifactHash), "tokens.json")
      )
    ) : null;
    if (current === null) {
      toPredict.push({ id, fsPath });
      continue;
    }
    exact += 1;
    if (current !== published) return { ok: false, reason: "css-module-tokens-changed", id };
  }
  if (toPredict.length > 0) {
    let results;
    try {
      results = await executeCssJobs(
        toPredict.map(({ id, fsPath }) => ({
          id,
          filePath: fsPath,
          ext: path30.extname(fsPath),
          code: fs28.readFileSync(fsPath, "utf8"),
          rootDir: input.rootDir,
          cssModules: true,
          cssDemandGraphFiles: []
        })),
        input.cssOptions,
        { workers: 1 }
      );
    } catch {
      return { ok: false, reason: "css-module-tokens-unproven", id: toPredict[0].id };
    }
    const byId = new Map(results.map((result) => [result.id, result]));
    for (const { id } of toPredict) {
      const result = byId.get(id);
      const tailwind = result?.tailwindGraphContent;
      if (!result || result.error || tailwind?.tailwindCompiled === true) {
        return { ok: false, reason: "css-module-tokens-unproven", id };
      }
      if ((canonicalCssTokens(result.tokens ?? {}) ?? "") !== publishedTokens.get(id)) {
        return { ok: false, reason: "css-module-tokens-changed", id };
      }
    }
  }
  return { ok: true, publishedTokens, exact, predicted: toPredict.length };
}
function collectSourceOnlyMutationProof(plan, workspaceRoot, parserMode, changedPaths, cssStaleIds = []) {
  if (changedPaths.length === 0 && cssStaleIds.length > 0) {
    return {
      ok: true,
      changed: cssStaleIds.length,
      changedPaths: [],
      runtimeMutations: [],
      cssOnly: true,
      cssStaleIds: Array.from(cssStaleIds)
    };
  }
  if (cssStaleIds.length > 0) {
    return { ok: false, changed: changedPaths.length + cssStaleIds.length, changedPaths: [], runtimeMutations: [], reason: "mixed-js-css-cause" };
  }
  if (changedPaths.length === 0) {
    return { ok: false, changed: 0, changedPaths: [], runtimeMutations: [], reason: "no-source-changes" };
  }
  const planScanStart = performance.now();
  const changedSet = new Set(changedPaths.map((filePath) => path30.resolve(filePath)));
  const changedJsPaths = [];
  for (const chunk of plan.chunks) {
    for (const mod of chunk.modules) {
      if (mod.kind !== "js" && mod.kind !== "css") continue;
      let fsPath = typeof mod.fsPath === "string" && mod.fsPath.length > 0 ? mod.fsPath : null;
      if (!fsPath && typeof mod.id === "string" && mod.id.startsWith(WS_MODULE_PREFIX)) {
        fsPath = fromWsModuleId(mod.id, workspaceRoot);
      }
      if (!fsPath || !path30.isAbsolute(fsPath)) continue;
      if (!isSourceFreshnessScoped(fsPath, mod.kind)) continue;
      if (!changedSet.has(path30.resolve(fsPath))) continue;
      if (mod.kind !== "css") changedJsPaths.push(fsPath);
    }
  }
  const planScanMs = performance.now() - planScanStart;
  const runtimeFactsStart = performance.now();
  const runtimeFacts = collectRuntimeMutationFactsForFiles(changedJsPaths, parserMode);
  const runtimeFactsMs = performance.now() - runtimeFactsStart;
  logBuildProfileText(
    "sourceOnlyMutationProofBreakdown",
    `planScan_ms=${planScanMs.toFixed(2)} nativeFacts_ms=${runtimeFactsMs.toFixed(2)} files=${changedJsPaths.length}`
  );
  if (runtimeFacts?.profile) {
    logBuildProfileText(
      "runtimeMutationFactBreakdown",
      `inputRead_ms=${runtimeFacts.profile.inputReadMs.toFixed(2)} nativeCall_ms=${runtimeFacts.profile.nativeMutationMs.toFixed(2)} aggregation_ms=${runtimeFacts.profile.aggregationMs.toFixed(2)}`
    );
  }
  if (!runtimeFacts) {
    return { ok: false, changed: changedPaths.length, changedPaths: [], runtimeMutations: [], reason: "runtime-demand-facts-unavailable" };
  }
  return {
    ok: true,
    changed: changedPaths.length,
    changedPaths: Array.from(changedPaths),
    runtimeMutations: runtimeFacts.mutations
  };
}
var CSS_CAS_META_VERSION = 2;
function metaTailwindStampForRecipe(cssMeta) {
  const tw = cssMeta?.tailwindGraphContent;
  return tw?.enabled === true && typeof tw.stamp === "string" && tw.stamp.length > 0 ? tw.stamp : "none";
}
function isCssModuleFile(filePath) {
  return isCssModuleLikePath(filePath);
}
function recordStructuralGraphFiles(absPaths, workspaceRoot, configHash) {
  if (!native?.graphRecord) return;
  const seen = /* @__PURE__ */ new Set();
  for (const absPath of absPaths) {
    if (typeof absPath !== "string" || absPath.length === 0 || !path30.isAbsolute(absPath)) continue;
    if (seen.has(absPath)) continue;
    seen.add(absPath);
    const id = toWsModuleId(absPath, workspaceRoot);
    if (!id) continue;
    try {
      const existing = typeof native.graphGet === "function" ? native.graphGet(id) : null;
      if (existing && isRuntimeGraphKind(existing.kind)) continue;
      if (!fs28.existsSync(absPath)) {
        native.graphRecord(id, null, [], [], GRAPH_KIND_VIRTUAL, configHash);
        continue;
      }
      const stat = fs28.statSync(absPath);
      if (!stat.isFile()) continue;
      const hash = crypto9.createHash("sha256").update(fs28.readFileSync(absPath)).digest("hex");
      native.graphRecord(id, hash, [], [], classifyStructuralGraphKind(absPath), configHash);
    } catch {
    }
  }
}
function cssMetaAdmitsCurrentTailwindGraph(cssMeta, currentGraphStamp) {
  if (cssMeta.tailwindGraphContent?.enabled !== true || Number(cssMeta.tailwindGraphContent.files ?? 0) <= 0) {
    return true;
  }
  const stamp = cssMeta.tailwindGraphContent.stamp;
  if (typeof stamp !== "string" || stamp.length === 0) return false;
  return currentGraphStamp !== null && stamp === currentGraphStamp;
}
function copyFileWithHardlinkFallback(src, dst) {
  try {
    fs28.mkdirSync(path30.dirname(dst), { recursive: true });
    if (fs28.existsSync(dst)) return true;
    try {
      fs28.linkSync(src, dst);
    } catch {
      fs28.copyFileSync(src, dst);
    }
    return true;
  } catch {
    return false;
  }
}
function canonicalFsPath(value) {
  try {
    return fs28.realpathSync.native(value);
  } catch {
    return path30.resolve(value);
  }
}
function loadDepsManifestIndex(depsRoot) {
  const manifestPath = path30.join(depsRoot, "manifest.json");
  if (!fs28.existsSync(manifestPath)) return /* @__PURE__ */ new Map();
  try {
    const raw = fs28.readFileSync(manifestPath, "utf8");
    const parsed = JSON.parse(raw);
    const entries = parsed?.entries ?? {};
    const activeEntriesRaw = parsed?.activeEntries ?? parsed?.active_entries;
    const activeManifestKeys = activeEntriesRaw && typeof activeEntriesRaw === "object" ? new Set(Object.values(activeEntriesRaw).filter((value) => typeof value === "string")) : null;
    const map = /* @__PURE__ */ new Map();
    for (const [manifestKey, entry] of Object.entries(entries)) {
      if (activeManifestKeys && !activeManifestKeys.has(manifestKey)) continue;
      const outFile = entry?.outFile ?? entry?.out_file ?? null;
      if (typeof outFile !== "string" || !outFile.endsWith(".js")) continue;
      const sizeBytes = typeof entry.sizeBytes === "number" ? entry.sizeBytes : typeof entry.size_bytes === "number" ? entry.size_bytes : 0;
      const moduleCount = typeof entry.moduleCount === "number" ? entry.moduleCount : typeof entry.module_count === "number" ? entry.module_count : 0;
      const edgeCount = typeof entry.edgeCount === "number" ? entry.edgeCount : typeof entry.edge_count === "number" ? entry.edge_count : 0;
      const externalCount = typeof entry.externalCount === "number" ? entry.externalCount : typeof entry.external_count === "number" ? entry.external_count : 0;
      const chunkGroup = typeof entry.chunkGroup === "string" ? entry.chunkGroup : typeof entry.chunk_group === "string" ? entry.chunk_group : null;
      const chunkFilesRaw = Array.isArray(entry.chunkFiles) ? entry.chunkFiles : Array.isArray(entry.chunk_files) ? entry.chunk_files : [];
      const chunkFiles = (Array.isArray(chunkFilesRaw) ? chunkFilesRaw : []).map((v) => typeof v === "string" ? v : null).filter((v) => typeof v === "string" && v.length > 0);
      const artifactTopologyReasonRaw = entry.artifactTopologyReason ?? entry.artifact_topology_reason;
      map.set(outFile, {
        entryPath: typeof entry?.entryPath === "string" ? entry.entryPath : typeof entry?.entry_path === "string" ? entry.entry_path : manifestKey.split("::usage::", 1)[0],
        packageLabel: entry.package || "unknown",
        hasSourcemap: entry.hasSourcemap === true,
        sizeBytes,
        moduleCount,
        edgeCount,
        externalCount,
        chunkGroup,
        chunkFiles,
        artifactTopologyReason: typeof artifactTopologyReasonRaw === "string" && artifactTopologyReasonRaw.length > 0 ? artifactTopologyReasonRaw : null
      });
    }
    return map;
  } catch {
    return /* @__PURE__ */ new Map();
  }
}
function normalizeManifestString(value) {
  return typeof value === "string" ? value : "";
}
function normalizeManifestStringArray(value) {
  return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
}
function countDepsManifestTopologies(depsRoot) {
  try {
    const parsed = JSON.parse(fs28.readFileSync(path30.join(depsRoot, "manifest.json"), "utf8"));
    const entries = parsed?.entries && typeof parsed.entries === "object" ? Object.values(parsed.entries) : [];
    let esmNative = 0;
    let esmNativeSlim = 0;
    let wrapper = 0;
    for (const entry of entries) {
      const topology = normalizeManifestString(entry?.artifactTopology ?? entry?.artifact_topology);
      if (topology === "esm-native") esmNative++;
      else if (topology === "esm-native-slim") esmNativeSlim++;
      else if (topology === "wrapper") wrapper++;
    }
    return { esmNative, esmNativeSlim, wrapper };
  } catch {
    return { esmNative: 0, esmNativeSlim: 0, wrapper: 0 };
  }
}
function hasForbiddenFactoryTokens(code) {
  return code.includes("__ionifyModules") || code.includes("__ionifyRequire") || code.includes("shared.sc");
}
function validateDepsPackageGraphFact(entry, depsRoot) {
  const graph = entry?.packageGraph ?? entry?.package_graph;
  if (!graph || typeof graph !== "object") return { ok: true, graphOutFiles: [] };
  if (graph.version !== PACKAGE_GRAPH_VERSION) return { ok: false, reason: "package-graph-version", graphOutFiles: [] };
  if (graph.status !== "ready") return { ok: true, graphOutFiles: [] };
  if (normalizeManifestString(graph.identityHash ?? graph.identity_hash).length === 0 || normalizeManifestString(graph.entryFile ?? graph.entry_file).length === 0) {
    return { ok: false, reason: "package-graph-identity", graphOutFiles: [] };
  }
  const files = Array.isArray(graph.files) ? graph.files : [];
  const reachableFilesRaw = graph.reachableFiles ?? graph.reachable_files;
  const reachableFiles = Array.isArray(reachableFilesRaw) ? reachableFilesRaw : [];
  if (files.length === 0 || reachableFiles.length === 0) {
    return { ok: false, reason: "package-graph-files", graphOutFiles: [] };
  }
  const graphOutFiles = [];
  for (const file of files) {
    const graphOutFile = normalizeManifestString(file?.outFile ?? file?.out_file);
    const graphSourceFile = normalizeManifestString(file?.file);
    const graphHash = normalizeManifestString(file?.hash);
    if (!graphOutFile.endsWith(".js") || graphSourceFile.length === 0 || graphHash.length === 0) {
      return { ok: false, reason: "package-graph-file-invalid", graphOutFiles: [] };
    }
    if (!fs28.existsSync(path30.join(depsRoot, graphOutFile))) {
      return { ok: false, reason: "package-graph-artifact-missing", graphOutFiles: [] };
    }
    graphOutFiles.push(graphOutFile);
  }
  topologyValidationProfile.packageGraphCacheHit += 1;
  return { ok: true, graphOutFiles };
}
function validateDepsManifestEntryTopology(entry, depsRoot, outputVersion = DEPS_OPTIMIZER_OUTPUT_VERSION) {
  const proofStarted = Date.now();
  try {
    if (!entry || typeof entry !== "object") return { ok: false, reason: "entry-invalid" };
    const entryOutputVersion = typeof entry.outputVersion === "number" ? entry.outputVersion : typeof entry.output_version === "number" ? entry.output_version : 0;
    if (entryOutputVersion !== outputVersion) {
      depsMeasurementProfile.outputVersionMismatchSeen = true;
      return { ok: false, reason: "output-version-mismatch" };
    }
    const topology = normalizeManifestString(entry.artifactTopology ?? entry.artifact_topology);
    if (topology !== "wrapper" && topology !== "esm-native" && topology !== "esm-native-slim") {
      return { ok: false, reason: "artifact-topology-missing-or-invalid" };
    }
    const topologyReason = normalizeManifestString(entry.artifactTopologyReason ?? entry.artifact_topology_reason);
    if (topologyReason.length === 0) {
      return { ok: false, reason: "artifact-topology-reason-missing" };
    }
    const outFile = normalizeManifestString(entry.outFile ?? entry.out_file);
    if (!outFile.endsWith(".js")) return { ok: false, reason: "topology-out-file" };
    if (!fs28.existsSync(path30.join(depsRoot, outFile))) {
      return { ok: false, reason: "topology-artifact-missing" };
    }
    const artifactHash = normalizeManifestString(entry.artifactHash ?? entry.artifact_hash);
    if (artifactHash.length === 0) return { ok: false, reason: "topology-artifact-hash-missing" };
    const proofVersion = typeof entry.proofVersion === "number" ? entry.proofVersion : typeof entry.proof_version === "number" ? entry.proof_version : 0;
    if (topology === "wrapper") {
      return proofVersion === TOPOLOGY_PROOF_VERSION ? { ok: true } : { ok: false, reason: "topology-proof-version" };
    }
    if (entry.runtimeFormat !== "esm" && entry.runtime_format !== "esm") {
      return { ok: false, reason: "esm-native-runtime-format" };
    }
    if (entry.productionEsmSafe !== true && entry.production_esm_safe !== true) {
      return { ok: false, reason: "esm-native-production-safe" };
    }
    const sharedImportsRaw = entry.sharedImports ?? entry.shared_imports;
    if (!Array.isArray(sharedImportsRaw)) return { ok: false, reason: "esm-native-shared-imports-missing" };
    const sharedImports = normalizeManifestStringArray(sharedImportsRaw);
    if (sharedImports.length > 0) return { ok: false, reason: "esm-native-shared-imports" };
    const chunkGroup = normalizeManifestString(entry.chunkGroup ?? entry.chunk_group);
    if (chunkGroup.length > 0) return { ok: false, reason: "esm-native-chunk-group" };
    const chunkFilesRaw = entry.chunkFiles ?? entry.chunk_files;
    if (!Array.isArray(chunkFilesRaw)) return { ok: false, reason: "esm-native-chunk-files-missing" };
    const chunkFiles = normalizeManifestStringArray(chunkFilesRaw);
    if (chunkFiles.length > 0) return { ok: false, reason: "esm-native-chunk-files" };
    const forbiddenFactoryTokensAbsent = entry.forbiddenFactoryTokensAbsent === true || entry.forbidden_factory_tokens_absent === true;
    const graphValidation = validateDepsPackageGraphFact(entry, depsRoot);
    if (!graphValidation.ok) return { ok: false, reason: graphValidation.reason };
    if (proofVersion === TOPOLOGY_PROOF_VERSION && forbiddenFactoryTokensAbsent) {
      return { ok: true };
    }
    const scanStarted = Date.now();
    let code = "";
    try {
      code = fs28.readFileSync(path30.join(depsRoot, outFile), "utf8");
    } catch {
      return { ok: false, reason: "esm-native-artifact-missing" };
    } finally {
      topologyValidationProfile.byteScanTimeMs += Date.now() - scanStarted;
    }
    if (code.includes("__ionifyModules")) return { ok: false, reason: "esm-native-factory-modules" };
    if (code.includes("__ionifyRequire")) return { ok: false, reason: "esm-native-factory-require" };
    if (code.includes("shared.sc")) return { ok: false, reason: "esm-native-shared-factory" };
    for (const graphOutFile of graphValidation.graphOutFiles) {
      if (graphOutFile === outFile) continue;
      const graphScanStarted = Date.now();
      let graphCode = "";
      try {
        graphCode = fs28.readFileSync(path30.join(depsRoot, graphOutFile), "utf8");
      } catch {
        return { ok: false, reason: "esm-native-graph-artifact-missing" };
      } finally {
        topologyValidationProfile.byteScanTimeMs += Date.now() - graphScanStarted;
      }
      if (hasForbiddenFactoryTokens(graphCode)) {
        return { ok: false, reason: "esm-native-graph-factory-topology" };
      }
    }
    return { ok: true, reason: "topology-proof-fallback-byte-scan" };
  } finally {
    topologyValidationProfile.proofValidationTimeMs += Date.now() - proofStarted;
  }
}
function manifestHasDifferentOutputVersion(manifestPath, outputVersion = DEPS_OPTIMIZER_OUTPUT_VERSION) {
  try {
    const parsed = JSON.parse(fs28.readFileSync(manifestPath, "utf8"));
    const entries = parsed?.entries && typeof parsed.entries === "object" ? Object.values(parsed.entries) : [];
    return entries.some((entry) => {
      const entryOutputVersion = typeof entry?.outputVersion === "number" ? entry.outputVersion : typeof entry?.output_version === "number" ? entry.output_version : 0;
      return entryOutputVersion > 0 && entryOutputVersion !== outputVersion;
    });
  } catch {
    return false;
  }
}
function hasPriorDepsOutputVersionMismatch(ionifyDir, currentDepsRoot) {
  const localDepsDir = path30.join(ionifyDir, "deps");
  const checkParent = (parent) => {
    if (!fs28.existsSync(parent)) return false;
    try {
      for (const entry of fs28.readdirSync(parent, { withFileTypes: true })) {
        if (!entry.isDirectory()) continue;
        const dirPath = path30.join(parent, entry.name);
        if (path30.resolve(dirPath) === path30.resolve(currentDepsRoot)) continue;
        if (manifestHasDifferentOutputVersion(path30.join(dirPath, "manifest.json"))) return true;
      }
    } catch {
      return false;
    }
    return false;
  };
  if (checkParent(localDepsDir)) return true;
  const globalParent = getGlobalDepCacheParentDir();
  return globalParent !== null && checkParent(globalParent);
}
function statFileBytes(filePath) {
  try {
    const stat = fs28.statSync(filePath);
    return stat.isFile() ? stat.size : null;
  } catch {
    return null;
  }
}
function sortedDirectoryFiles(root) {
  const out = [];
  if (!fs28.existsSync(root)) return out;
  const visit = (dir) => {
    for (const name of fs28.readdirSync(dir).sort()) {
      const filePath = path30.join(dir, name);
      let stat;
      try {
        stat = fs28.statSync(filePath);
      } catch {
        continue;
      }
      if (stat.isDirectory()) visit(filePath);
      else if (stat.isFile()) out.push(filePath);
    }
  };
  visit(root);
  return out;
}
function depsRootRelativePath(depsRoot, filePath) {
  return path30.relative(depsRoot, filePath).split(path30.sep).join("/");
}
function collectManifestReferencedJsFiles(entry) {
  const out = /* @__PURE__ */ new Set();
  const outFile = normalizeManifestString(entry?.outFile ?? entry?.out_file);
  if (outFile.endsWith(".js")) out.add(outFile);
  const graph = entry?.packageGraph ?? entry?.package_graph;
  const graphFiles = graph && typeof graph === "object" && Array.isArray(graph.files) ? graph.files : [];
  for (const file of graphFiles) {
    const graphOutFile = normalizeManifestString(file?.outFile ?? file?.out_file);
    if (graphOutFile.endsWith(".js")) out.add(graphOutFile);
  }
  return Array.from(out).sort();
}
function sumFilesBytes(depsRoot, files) {
  let total = 0;
  for (const file of files) total += statFileBytes(path30.join(depsRoot, file)) ?? 0;
  return total;
}
function writeGate4ValueAccountingArtifact(depsRoot) {
  const started = Date.now();
  const manifestPath = path30.join(depsRoot, "manifest.json");
  if (!fs28.existsSync(manifestPath)) return { bytes: 0, timeMs: Date.now() - started };
  try {
    const parsed = JSON.parse(fs28.readFileSync(manifestPath, "utf8"));
    const entriesRaw = parsed?.entries && typeof parsed.entries === "object" ? Object.values(parsed.entries) : [];
    const dependencyJsFiles = /* @__PURE__ */ new Set();
    const dependencyGzipFiles = /* @__PURE__ */ new Set();
    const summary = {
      totalEntries: 0,
      wrapperEntries: 0,
      esmNativeEntries: 0,
      esmNativeSlimEntries: 0,
      wrapperJsBytes: 0,
      esmNativeJsBytes: 0,
      esmNativeSlimJsBytes: 0,
      realDependencyJsBytes: 0,
      realDependencyGzipBytes: 0,
      realDependencyFileCount: 0,
      allDependencyJsBytes: 0,
      allDependencyGzipBytes: 0,
      allDependencyFileCount: 0,
      nonManifestDependencyJsBytes: 0,
      nonManifestDependencyGzipBytes: 0,
      nonManifestDependencyFileCount: 0,
      packageGraphJsBytes: 0,
      packageGraphFileCount: 0,
      diagnosticReportBytes: 0,
      diagnosticReportFileCount: 0,
      contractMetadataBytes: 0,
      contractMetadataFileCount: 0,
      otherNonValueBytes: 0,
      otherNonValueFileCount: 0
    };
    const entries = entriesRaw.map((entry) => {
      const topology = normalizeManifestString(entry?.artifactTopology ?? entry?.artifact_topology) || "wrapper";
      const files = collectManifestReferencedJsFiles(entry);
      for (const file of files) {
        dependencyJsFiles.add(file);
        const gzipFile = `${file}.gz`;
        if (fs28.existsSync(path30.join(depsRoot, gzipFile))) dependencyGzipFiles.add(gzipFile);
      }
      const graph = entry?.packageGraph ?? entry?.package_graph;
      const graphFiles = graph && typeof graph === "object" && Array.isArray(graph.files) ? graph.files : [];
      const outFile = normalizeManifestString(entry?.outFile ?? entry?.out_file);
      const entryJsBytes = sumFilesBytes(depsRoot, files);
      const graphOnlyFiles = graphFiles.map((file) => normalizeManifestString(file?.outFile ?? file?.out_file)).filter((file) => file.endsWith(".js") && file !== outFile).sort();
      const graphJsBytes = sumFilesBytes(depsRoot, graphOnlyFiles);
      summary.totalEntries += 1;
      if (topology === "wrapper") {
        summary.wrapperEntries += 1;
        summary.wrapperJsBytes += entryJsBytes;
      } else if (topology === "esm-native-slim") {
        summary.esmNativeEntries += 1;
        summary.esmNativeSlimEntries += 1;
        summary.esmNativeJsBytes += entryJsBytes;
        summary.esmNativeSlimJsBytes += entryJsBytes;
      } else if (topology === "esm-native") {
        summary.esmNativeEntries += 1;
        summary.esmNativeJsBytes += entryJsBytes;
      }
      summary.packageGraphJsBytes += graphJsBytes;
      summary.packageGraphFileCount += graphOnlyFiles.length;
      return {
        package: normalizeManifestString(entry?.package) || `${normalizeManifestString(entry?.packageName ?? entry?.package_name)}@${normalizeManifestString(entry?.packageVersion ?? entry?.package_version)}`,
        packageName: normalizeManifestString(entry?.packageName ?? entry?.package_name),
        packageVersion: normalizeManifestString(entry?.packageVersion ?? entry?.package_version),
        packageSubpath: normalizeManifestString(entry?.packageSubpath ?? entry?.package_subpath),
        topology,
        artifactJsBytes: entryJsBytes,
        packageGraphJsBytes: graphJsBytes,
        dependencyFiles: files,
        fallbackReason: topology === "wrapper" ? normalizeManifestString(entry?.artifactTopologyReason ?? entry?.artifact_topology_reason) : null
      };
    }).sort((a, b) => {
      const packageCompare = a.package.localeCompare(b.package);
      if (packageCompare !== 0) return packageCompare;
      return a.packageSubpath.localeCompare(b.packageSubpath);
    });
    summary.realDependencyJsBytes = sumFilesBytes(depsRoot, dependencyJsFiles);
    summary.realDependencyGzipBytes = sumFilesBytes(depsRoot, dependencyGzipFiles);
    summary.realDependencyFileCount = dependencyJsFiles.size;
    const dependencyValueFiles = /* @__PURE__ */ new Set([...dependencyJsFiles, ...dependencyGzipFiles]);
    const diagnosticReportFiles = /* @__PURE__ */ new Set([
      "deps-usage.v2.json",
      "gate3-profile.json",
      "gate4-value-accounting.json"
    ]);
    for (const filePath of sortedDirectoryFiles(depsRoot)) {
      const rel = depsRootRelativePath(depsRoot, filePath);
      const bytes = statFileBytes(filePath) ?? 0;
      if (dependencyValueFiles.has(rel)) {
        if (rel.endsWith(".js")) summary.allDependencyJsBytes += bytes;
        else if (rel.endsWith(".js.gz")) summary.allDependencyGzipBytes += bytes;
        summary.allDependencyFileCount += 1;
        continue;
      }
      if (rel.endsWith(".js") || rel.endsWith(".js.gz")) {
        if (rel.endsWith(".js")) {
          summary.allDependencyJsBytes += bytes;
          summary.nonManifestDependencyJsBytes += bytes;
        } else {
          summary.allDependencyGzipBytes += bytes;
          summary.nonManifestDependencyGzipBytes += bytes;
        }
        summary.allDependencyFileCount += 1;
        summary.nonManifestDependencyFileCount += 1;
        continue;
      }
      if (rel === "manifest.json" || rel === ".verified" || rel.startsWith("vendor-pack.")) {
        summary.contractMetadataBytes += bytes;
        summary.contractMetadataFileCount += 1;
      } else if (diagnosticReportFiles.has(rel)) {
        summary.diagnosticReportBytes += bytes;
        summary.diagnosticReportFileCount += 1;
      } else {
        summary.otherNonValueBytes += bytes;
        summary.otherNonValueFileCount += 1;
      }
    }
    const artifactPath = path30.join(depsRoot, "gate4-value-accounting.json");
    writeJsonFile2(artifactPath, {
      version: 1,
      diagnostic: true,
      valueBytesExcludeReports: true,
      depsHash: normalizeManifestString(parsed?.depsHash ?? parsed?.deps_hash),
      outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
      packageGraphVersion: PACKAGE_GRAPH_VERSION,
      cacheMode: depsMeasurementProfile.cacheMode,
      promotedArtifacts: depsMeasurementProfile.promoted,
      promotionSkippedArtifacts: depsMeasurementProfile.promotionSkipped,
      outputVersionMismatchSeen: depsMeasurementProfile.outputVersionMismatchSeen,
      summary,
      entries
    });
    return { bytes: statFileBytes(artifactPath) ?? 0, timeMs: Date.now() - started };
  } catch (err) {
    logWarn(`[deps] WARN: Failed to write Gate 4 value accounting artifact: ${String(err)}`);
    return { bytes: 0, timeMs: Date.now() - started };
  }
}
function writeGate3ProfileArtifact(depsRoot) {
  const started = Date.now();
  const manifestPath = path30.join(depsRoot, "manifest.json");
  if (!fs28.existsSync(manifestPath)) return { bytes: 0, timeMs: Date.now() - started };
  try {
    const parsed = JSON.parse(fs28.readFileSync(manifestPath, "utf8"));
    const entriesRaw = parsed?.entries && typeof parsed.entries === "object" ? Object.values(parsed.entries) : [];
    const entries = entriesRaw.map((entry) => {
      const topology = normalizeManifestString(entry?.artifactTopology ?? entry?.artifact_topology);
      const outFile = normalizeManifestString(entry?.outFile ?? entry?.out_file);
      const artifactPath2 = outFile ? path30.join(depsRoot, outFile) : "";
      const artifactBytes = artifactPath2 ? statFileBytes(artifactPath2) : null;
      const graph = entry?.packageGraph ?? entry?.package_graph;
      const graphFiles = graph && typeof graph === "object" && Array.isArray(graph.files) ? graph.files : [];
      const graphBytes = graphFiles.reduce((total, file) => {
        const graphOutFile = normalizeManifestString(file?.outFile ?? file?.out_file);
        if (!graphOutFile || graphOutFile === outFile) return total;
        return total + (statFileBytes(path30.join(depsRoot, graphOutFile)) ?? 0);
      }, 0);
      const wrapperBytes = topology === "wrapper" ? artifactBytes : null;
      const esmNativeBytes = (topology === "esm-native" || topology === "esm-native-slim") && artifactBytes !== null ? artifactBytes + graphBytes : null;
      const esmNativeSlimBytes = topology === "esm-native-slim" ? artifactBytes : null;
      const deltaBytes = typeof wrapperBytes === "number" && typeof esmNativeBytes === "number" ? wrapperBytes - esmNativeBytes : null;
      const reachableRaw = graph?.reachableFiles ?? graph?.reachable_files;
      const exportDemandRaw = entry?.exportDemand ?? entry?.export_demand ?? graph?.usedExports ?? graph?.used_exports;
      return {
        package: normalizeManifestString(entry?.package) || `${normalizeManifestString(entry?.packageName ?? entry?.package_name)}@${normalizeManifestString(entry?.packageVersion ?? entry?.package_version)}`,
        entry: normalizeManifestString(entry?.entryPath ?? entry?.entry_path),
        packageName: normalizeManifestString(entry?.packageName ?? entry?.package_name),
        packageVersion: normalizeManifestString(entry?.packageVersion ?? entry?.package_version),
        packageSubpath: normalizeManifestString(entry?.packageSubpath ?? entry?.package_subpath),
        topology,
        wrapperBytes,
        esmNativeBytes,
        esmNativeSlimBytes,
        deltaBytes,
        reachableFiles: normalizeManifestStringArray(reachableRaw),
        usedExports: normalizeManifestStringArray(exportDemandRaw),
        fallbackReason: topology === "wrapper" ? normalizeManifestString(entry?.artifactTopologyReason ?? entry?.artifact_topology_reason) : null
      };
    }).sort((a, b) => {
      const packageCompare = a.package.localeCompare(b.package);
      if (packageCompare !== 0) return packageCompare;
      return a.entry.localeCompare(b.entry);
    });
    const summary = entries.reduce(
      (acc, entry) => {
        acc.total += 1;
        if (entry.topology === "esm-native") acc.esmNative += 1;
        else if (entry.topology === "esm-native-slim") acc.esmNativeSlim += 1;
        else if (entry.topology === "wrapper") acc.wrapper += 1;
        if (typeof entry.wrapperBytes === "number") acc.wrapperBytes += entry.wrapperBytes;
        if (typeof entry.esmNativeBytes === "number") acc.esmNativeBytes += entry.esmNativeBytes;
        if (typeof entry.esmNativeSlimBytes === "number") acc.esmNativeSlimBytes += entry.esmNativeSlimBytes;
        return acc;
      },
      { total: 0, wrapper: 0, esmNative: 0, esmNativeSlim: 0, wrapperBytes: 0, esmNativeBytes: 0, esmNativeSlimBytes: 0 }
    );
    const artifactPath = path30.join(depsRoot, "gate3-profile.json");
    writeJsonFile2(artifactPath, {
      version: 1,
      diagnostic: true,
      valueBytesExcludeReports: true,
      depsHash: normalizeManifestString(parsed?.depsHash ?? parsed?.deps_hash),
      outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
      summary,
      entries
    });
    return { bytes: statFileBytes(artifactPath) ?? 0, timeMs: Date.now() - started };
  } catch (err) {
    logWarn(`[deps] WARN: Failed to write Gate 3 profile artifact: ${String(err)}`);
    return { bytes: 0, timeMs: Date.now() - started };
  }
}
function writeDepsMeasurementArtifacts(depsRoot) {
  const started = Date.now();
  const gate3 = writeGate3ProfileArtifact(depsRoot);
  const gate4 = writeGate4ValueAccountingArtifact(depsRoot);
  if (!isBuildProfileEnabled()) return;
  logBuildProfileDuration("profileReportWriteTime", Date.now() - started);
  logBuildProfileValue("gate3ProfileBytes", gate3.bytes);
  logBuildProfileValue("gate4ValueAccountingBytes", gate4.bytes);
  logBuildProfileDuration("gate3ProfileWriteTime", gate3.timeMs);
  logBuildProfileDuration("gate4ValueAccountingWriteTime", gate4.timeMs);
}
function readDplSnapshotPublicationFacts(depsRoot, outputVersion = DEPS_OPTIMIZER_OUTPUT_VERSION) {
  const readActivePublications = native?.depsActivePublications;
  if (!readActivePublications) return null;
  try {
    const publications = readActivePublications(depsRoot);
    if (publications.some((publication) => publication.outputVersion !== outputVersion)) return null;
    return publications;
  } catch {
    return null;
  }
}
async function checkVerifiedDepsSnapshotFreshness(options) {
  if (!native?.depsRuntimeDemandCovered) {
    return { fresh: false, checked: 0, missing: [], reason: "dpl-demand-authority-unavailable" };
  }
  const usageDemand = await scanDplUsageDemand(options);
  const demandFacts = await collectDplGenerationDemandFacts({
    ...options,
    runtimeDemands: options.runtimeDemands ?? usageDemand.runtimeDemands ?? void 0
  });
  if (!demandFacts.ok) return demandFacts.failure;
  try {
    const coverage = native.depsRuntimeDemandCovered(
      options.depsRoot,
      demandFacts.demands,
      "exact",
      await collectDplExactRequest(options)
    );
    if (!coverage.covered) {
      return {
        fresh: false,
        checked: coverage.checked,
        missing: [],
        reason: "dpl-runtime-demand-uncovered",
        detail: coverage.reason ?? void 0
      };
    }
    return { fresh: true, checked: coverage.checked, missing: [], reason: void 0 };
  } catch {
    return { fresh: false, checked: 0, missing: [], reason: "manifest-missing-or-invalid" };
  }
}
async function collectDplGenerationDemandFacts(options) {
  const usageEntries = await resolveUsageEntries(options.rootDir, options.resolvedEntries);
  if (usageEntries.length === 0) return { ok: true, demands: [] };
  let runtimeDemands = options.runtimeDemands;
  try {
    if (!runtimeDemands) {
      const coldPump = __c3ColdPumpDemand && __c3ColdPumpDemand.rootDir === options.rootDir ? __c3ColdPumpDemand : null;
      runtimeDemands = coldPump ? coldPump.demands : (await scanDepUsageFacts({
        rootDir: options.rootDir,
        entries: usageEntries,
        allowedRoots: options.allowedRoots
      })).runtimeDemands;
    }
  } catch {
    return {
      ok: false,
      failure: { fresh: false, checked: 0, missing: [], reason: "runtime-demand-scan-failed" }
    };
  }
  const optimizeExclude = Array.isArray(options.config?.optimizeDeps?.exclude) ? new Set(options.config.optimizeDeps.exclude.map((value) => String(value))) : null;
  if (!optimizeExclude || optimizeExclude.size === 0) return { ok: true, demands: runtimeDemands };
  const isExcluded = (specifier) => {
    for (const excluded of optimizeExclude) {
      if (specifier === excluded || specifier.startsWith(`${excluded}/`)) return true;
    }
    return false;
  };
  let routeActiveEntries;
  const servedOnDemand = (demand) => {
    if (!options.depsRoot || !native?.resolveModule || !native?.depsActivePublications) return false;
    if (routeActiveEntries === void 0) {
      try {
        routeActiveEntries = /* @__PURE__ */ new Set();
        for (const publication of native.depsActivePublications(options.depsRoot)) {
          if (publication.routeActive && publication.entryPath) routeActiveEntries.add(canonicalFsPath(publication.entryPath));
        }
      } catch {
        routeActiveEntries = null;
      }
    }
    if (!routeActiveEntries || routeActiveEntries.size === 0) return false;
    try {
      const resolved = native.resolveModule(demand.specifier, demand.importerPath);
      const fsPath = resolved?.fsPath ?? resolved?.fs_path ?? null;
      return typeof fsPath === "string" && fsPath.length > 0 && routeActiveEntries.has(canonicalFsPath(fsPath));
    } catch {
      return false;
    }
  };
  return {
    ok: true,
    demands: runtimeDemands.filter((demand) => !isExcluded(demand.specifier) || servedOnDemand(demand))
  };
}
async function publishVerifiedDepsGeneration(options) {
  const sentinelPath = path30.join(options.depsRoot, ".verified");
  const publishGeneration = native?.depsPublishVerifiedGeneration;
  if (!publishGeneration) {
    removeSnapshotMarker(sentinelPath);
    throw new Error("[deps] DPL generation publication authority is unavailable");
  }
  const demandFacts = await collectDplGenerationDemandFacts(options);
  if (!demandFacts.ok) {
    removeSnapshotMarker(sentinelPath);
    throw new Error(`[deps] Cannot publish DPL generation: ${demandFacts.failure.reason ?? "unknown"}`);
  }
  const coverage = publishGeneration(
    options.depsRoot,
    demandFacts.demands,
    "exact",
    await collectDplExactRequest(options)
  );
  if (!coverage.covered) {
    throw new Error(
      `[deps] DPL did not admit the optimized generation (dpl-runtime-demand-uncovered, checked=${coverage.checked}${coverage.reason ? `, detail=${coverage.reason}` : ""})`
    );
  }
  writeDepArtifactsToGlobalCache(
    options.depsHash,
    options.depsRoot,
    DEPS_OPTIMIZER_OUTPUT_VERSION
  );
}
async function publishUpFrontDepsGeneration(options) {
  const { ionifyDir, ...publication } = options;
  await reformServedOnDemandPublications({ ...publication, ionifyDir });
  await publishVerifiedDepsGeneration(publication);
}
var servedOnDemandReformCounters = { submitted: 0 };
function dplServedOnDemandReformCountersForTests() {
  return { ...servedOnDemandReformCounters };
}
async function reformServedOnDemandPublications(options) {
  const readActivePublications = native?.depsActivePublications;
  const optimizeBatch = native?.optimizeDependenciesBatch;
  if (!readActivePublications || !optimizeBatch) return;
  if (!fs28.existsSync(path30.join(options.depsRoot, "manifest.json"))) return;
  let projected;
  try {
    projected = readActivePublications(options.depsRoot).filter(
      (publication) => publication.routeActive && !!publication.entryPath && !publication.chunkGroup && Array.isArray(publication.exportDemand) && publication.exportDemand.length > 0
    );
  } catch {
    return;
  }
  if (projected.length === 0) return;
  const requested = /* @__PURE__ */ new Set();
  for (const entryPath of await collectDplRequestedEntryPaths({
    rootDir: options.rootDir,
    config: options.config,
    resolvedEntries: options.resolvedEntries,
    allowedRoots: options.allowedRoots
  })) {
    requested.add(entryPath);
    requested.add(canonicalFsPath(entryPath));
  }
  const outside = projected.filter(
    (publication) => !requested.has(publication.entryPath) && !requested.has(canonicalFsPath(publication.entryPath))
  );
  if (outside.length === 0) return;
  const dplDemand = await scanDplUsageDemand({
    rootDir: options.rootDir,
    depsRoot: options.depsRoot,
    depsHash: options.depsHash,
    resolvedEntries: options.resolvedEntries,
    allowedRoots: options.allowedRoots
  });
  const sameNames = (a, b) => {
    if (a.length !== b.length) return false;
    const left = a.slice().sort();
    const right = b.slice().sort();
    return left.every((name, index) => name === right[index]);
  };
  const entries = outside.filter(
    (publication) => !sameNames(publication.exportDemand, dplDemand.demandByEntryPath.get(canonicalFsPath(publication.entryPath)) ?? [])
  ).map((publication) => withDplUsageDemand(publication.entryPath, options.depsHash, dplDemand.demandByEntryPath));
  if (entries.length === 0) return;
  servedOnDemandReformCounters.submitted += entries.length;
  try {
    const results = optimizeBatch(entries, options.ionifyDir) ?? [];
    const failure = results.find((result) => result?.error);
    if (failure?.error) {
      logWarn(`[deps] WARN: an on-demand dependency publication could not be formed again: ${failure.error}`);
    }
  } catch (err) {
    logWarn(`[deps] WARN: on-demand dependency publications could not be formed again: ${String(err)}`);
  }
}
async function verifyRestoredDepsSnapshot(options) {
  if (!removeSnapshotMarker(options.sentinelPath)) {
    throw new Error(
      `[Ionify] Cannot invalidate restored dependency marker ${options.sentinelPath}`
    );
  }
  const publishGeneration = native?.depsPublishVerifiedGeneration;
  if (!publishGeneration) return false;
  const demandFacts = await collectDplGenerationDemandFacts({
    rootDir: options.rootDir,
    depsRoot: options.depsRoot,
    resolvedEntries: options.resolvedEntries,
    allowedRoots: options.allowedRoots,
    config: options.config
  });
  if (!demandFacts.ok) {
    logWarn(
      `[deps] Restored global snapshot does not cover current demand (${demandFacts.failure.reason ?? "unknown"}); repairing`
    );
    return false;
  }
  try {
    const coverage = publishGeneration(
      options.depsRoot,
      demandFacts.demands,
      "exact",
      await collectDplExactRequest(options)
    );
    if (!coverage.covered) {
      logWarn(
        `[deps] Restored global snapshot does not cover current demand (dpl-runtime-demand-uncovered${coverage.reason ? `, detail=${coverage.reason}` : ""}); repairing`
      );
      return false;
    }
  } catch {
    return false;
  }
  return true;
}
function collectNativeExternalModules(plan, configuredExternals) {
  const externals = /* @__PURE__ */ new Set();
  for (const chunk of plan.chunks) {
    for (const mod of chunk.modules) {
      for (const dep of [...mod.deps ?? [], ...mod.dynamicDeps ?? []]) {
        if (isExternalGraphLeafId(dep, configuredExternals)) {
          externals.add(dep);
        }
      }
    }
  }
  return Array.from(externals).sort();
}
function classifyWorkspacePathMembership(workspaceRoot, modulePath, pathApi = path30) {
  const comparisonRoot = pathApi.toNamespacedPath(pathApi.resolve(workspaceRoot));
  const comparisonModule = pathApi.toNamespacedPath(pathApi.resolve(modulePath));
  const relative = pathApi.relative(comparisonRoot, comparisonModule);
  const inside = relative === "" || !relative.startsWith(`..${pathApi.sep}`) && relative !== ".." && !pathApi.isAbsolute(relative);
  return { inside, relative };
}
function stampWorkspaceTransformProofKinds(plan, workspaceRoot) {
  const root = path30.resolve(workspaceRoot);
  let stamped = 0;
  for (const chunk of plan.chunks) {
    for (const mod of chunk.modules) {
      if (mod.kind !== "js") continue;
      let fsPath = typeof mod.fsPath === "string" && mod.fsPath.length > 0 ? mod.fsPath : null;
      if (!fsPath && mod.id.startsWith(WS_MODULE_PREFIX)) {
        fsPath = fromWsModuleId(mod.id, root);
      } else if (!fsPath && path30.isAbsolute(mod.id)) {
        fsPath = mod.id;
      }
      if (!fsPath) continue;
      const absolute = path30.resolve(fsPath);
      const { inside: insideWorkspace, relative } = classifyWorkspacePathMembership(root, absolute);
      if (!insideWorkspace) continue;
      const segments = relative.split(path30.sep);
      if (segments.includes("node_modules") || segments.includes(".ionify")) continue;
      if (mod.proofKind && mod.proofKind !== "TransformArtifactProof") continue;
      if (mod.proofKind !== "TransformArtifactProof") stamped += 1;
      mod.proofKind = "TransformArtifactProof";
    }
  }
  return stamped;
}
function rerouteDepsArtifacts(options) {
  const { plan, depsRoot, casRoot, configHash, workspaceRoot } = options;
  const depsArtifactsByEntry = /* @__PURE__ */ new Map();
  const existingRouteEntryPath = /* @__PURE__ */ new Map();
  const publishedArtifacts = [];
  const readActivePublications = native?.depsActivePublications;
  if (!readActivePublications) {
    throw new Error("[deps] DPL publication-closure authority is unavailable");
  }
  try {
    const publications = readActivePublications(depsRoot);
    for (const publication of publications) {
      const outFile = publication.outFile;
      if (path30.basename(outFile) !== outFile || !outFile.endsWith(".js")) {
        throw new Error(`[deps] DPL published an invalid artifact path: ${outFile}`);
      }
      const artifactPath = path30.join(depsRoot, outFile);
      const topology = normalizeManifestString(publication.artifactTopology);
      const artifactTopology = topology === "esm-native" || topology === "esm-native-slim" || topology === "wrapper" ? topology : "wrapper";
      const exportAbi = publication.exportAbi;
      if (!exportAbi || !Number.isInteger(exportAbi.version) || exportAbi.version <= 0 || typeof exportAbi.abiHash !== "string" || exportAbi.abiHash.length === 0) {
        throw new Error(`[deps] DPL publication ${outFile} has no transportable export ABI`);
      }
      const dependencyAbi = {
        version: exportAbi.version,
        names: Array.from(new Set(exportAbi.names)).sort(),
        hasDefault: exportAbi.hasDefault,
        uncertain: exportAbi.uncertain,
        abiHash: exportAbi.abiHash,
        imports: publication.dependencyImportAbi.map((dependency) => ({
          outFile: dependency.outFile,
          mode: dependency.mode,
          names: Array.from(new Set(dependency.names)).sort(),
          hasDefault: dependency.hasDefault,
          hasNamespace: dependency.hasNamespace,
          hasSideEffect: dependency.hasSideEffect,
          hasExportStar: dependency.hasExportStar,
          uncertain: dependency.uncertain
        }))
      };
      const graphAbiByOutFile = new Map(
        publication.packageGraphFileAbi.map((file) => [file.outFile, file])
      );
      const artifact = {
        outFile,
        artifactPath,
        artifactHash: publication.artifactHash,
        artifactTopology,
        dependencyAbi,
        sharedImports: Array.from(new Set(publication.sharedImports)).sort(),
        dependencyImports: Array.from(new Set(publication.dependencyImports)).sort(),
        graphFiles: Array.from(new Set(publication.packageGraphFiles)).filter((graphOutFile) => graphOutFile !== outFile).sort().map((graphOutFile) => ({
          outFile: graphOutFile,
          artifactPath: path30.join(depsRoot, graphOutFile),
          dependencyAbi: {
            version: exportAbi.version,
            names: Array.from(new Set(graphAbiByOutFile.get(graphOutFile)?.exports ?? [])).sort(),
            hasDefault: (graphAbiByOutFile.get(graphOutFile)?.exports ?? []).includes("default"),
            uncertain: false,
            abiHash: exportAbi.abiHash,
            imports: []
          }
        }))
      };
      publishedArtifacts.push(artifact);
      for (const member of publication.publicationMembers ?? []) {
        const memberTopology = normalizeManifestString(member.artifactTopology);
        const artifactTopology2 = memberTopology === "esm-native" || memberTopology === "esm-native-slim" || memberTopology === "wrapper" ? memberTopology : "wrapper";
        const memberAbi = member.exportAbi;
        if (path30.basename(member.outFile) !== member.outFile || !member.outFile.endsWith(".js") || !member.artifactHash || !memberAbi || !Number.isInteger(memberAbi.version) || memberAbi.version <= 0 || !memberAbi.abiHash) {
          throw new Error(`[deps] DPL publication member ${member.outFile} has an invalid artifact contract`);
        }
        const memberDependencyAbi = {
          version: memberAbi.version,
          names: Array.from(new Set(memberAbi.names)).sort(),
          hasDefault: memberAbi.hasDefault,
          uncertain: memberAbi.uncertain,
          abiHash: memberAbi.abiHash,
          imports: member.dependencyImportAbi.map((dependency) => ({
            outFile: dependency.outFile,
            mode: dependency.mode,
            names: Array.from(new Set(dependency.names)).sort(),
            hasDefault: dependency.hasDefault,
            hasNamespace: dependency.hasNamespace,
            hasSideEffect: dependency.hasSideEffect,
            hasExportStar: dependency.hasExportStar,
            uncertain: dependency.uncertain
          }))
        };
        publishedArtifacts.push({
          outFile: member.outFile,
          artifactPath: path30.join(depsRoot, member.outFile),
          artifactHash: member.artifactHash,
          artifactTopology: artifactTopology2,
          dependencyAbi: memberDependencyAbi,
          sharedImports: [],
          dependencyImports: memberDependencyAbi.imports.map((dependency) => dependency.outFile),
          graphFiles: []
        });
      }
      if (!publication.routeActive) continue;
      const canonicalEntry = canonicalFsPath(publication.entryPath);
      const existing = depsArtifactsByEntry.get(canonicalEntry);
      if (existing) {
        const existingCanonical = existingRouteEntryPath.get(canonicalEntry) === canonicalEntry;
        const thisCanonical = path30.resolve(publication.entryPath) === canonicalEntry;
        if (existingCanonical === thisCanonical) {
          throw new Error(`[deps] DPL published multiple active routes for ${publication.entryPath}`);
        }
        if (existingCanonical) continue;
      }
      depsArtifactsByEntry.set(canonicalEntry, artifact);
      existingRouteEntryPath.set(canonicalEntry, path30.resolve(publication.entryPath));
    }
  } catch (error) {
    throw new Error(`[deps] Failed to consume DPL publication closure: ${String(error)}`);
  }
  if (depsArtifactsByEntry.size === 0)
    return { rerouted: 0, pruned: 0, sharedPrewarmed: 0, idRewritten: 0, cssDemandAdmitted: 0, routeAssertionsChecked: 0 };
  let routeAssertionsChecked = 0;
  if (options.assertDemandedRoutes) {
    const canonicalOf = (mod) => {
      let fsPath = typeof mod.fsPath === "string" && mod.fsPath.length > 0 ? mod.fsPath : null;
      if (!fsPath && typeof mod.id === "string" && mod.id.startsWith(WS_MODULE_PREFIX)) fsPath = fromWsModuleId(mod.id, workspaceRoot);
      if (!fsPath && typeof mod.id === "string" && path30.isAbsolute(mod.id)) fsPath = mod.id;
      if (!fsPath) return null;
      try {
        return fs28.realpathSync.native(fsPath);
      } catch {
        return path30.resolve(fsPath);
      }
    };
    const installed = (canonical) => canonical !== null && canonical.split(path30.sep).includes("node_modules");
    const applicationTargets = /* @__PURE__ */ new Set();
    const routedInstalled = [];
    for (const chunk of plan.chunks) {
      for (const mod of chunk.modules) {
        const canonical = canonicalOf(mod);
        if (!installed(canonical)) {
          for (const dep of mod.deps ?? []) applicationTargets.add(dep);
          for (const dep of mod.dynamicDeps ?? []) applicationTargets.add(dep);
        } else if (canonical && depsArtifactsByEntry.has(canonical)) {
          routedInstalled.push({ id: mod.id, canonical });
        }
      }
    }
    const entryIds = new Set(plan.entries ?? []);
    const stale = routedInstalled.filter(({ id }) => !applicationTargets.has(id) && !entryIds.has(id));
    routeAssertionsChecked = routedInstalled.length;
    if (stale.length > 0) {
      throw new Error(
        `[deps] Q-ID D2: stale internal dependency route(s) in the production plan (${stale.length}): ` + stale.slice(0, 3).map(({ id, canonical }) => `${id} -> ${depsArtifactsByEntry.get(canonical)?.outFile}`).join("; ")
      );
    }
  }
  const depsArtifactsByOutFile = /* @__PURE__ */ new Map();
  for (const artifact of publishedArtifacts) {
    const existing = depsArtifactsByOutFile.get(artifact.outFile);
    if (existing) {
      const existingContract = JSON.stringify({
        hash: existing.artifactHash,
        topology: existing.artifactTopology,
        shared: existing.sharedImports,
        dependencies: existing.dependencyImports,
        graph: existing.graphFiles.map((file) => file.outFile),
        abi: existing.dependencyAbi.abiHash
      });
      const nextContract = JSON.stringify({
        hash: artifact.artifactHash,
        topology: artifact.artifactTopology,
        shared: artifact.sharedImports,
        dependencies: artifact.dependencyImports,
        graph: artifact.graphFiles.map((file) => file.outFile),
        abi: artifact.dependencyAbi.abiHash
      });
      if (existingContract !== nextContract) {
        throw new Error(`[deps] DPL publication conflict for ${artifact.outFile}`);
      }
      continue;
    }
    depsArtifactsByOutFile.set(artifact.outFile, artifact);
  }
  let rerouted = 0;
  let pruned = 0;
  let idRewritten = 0;
  const idRemap = /* @__PURE__ */ new Map();
  const claimedNewIds = /* @__PURE__ */ new Set();
  const dplArtifactByModuleId = /* @__PURE__ */ new Map();
  let cssDemandAdmitted = 0;
  const planModuleIds = /* @__PURE__ */ new Set();
  for (const chunk of plan.chunks) {
    for (const mod of chunk.modules) planModuleIds.add(mod.id);
  }
  const cssDemandByPublication = /* @__PURE__ */ new Map();
  const admitPublicationCssDemand = (artifact, publication, keptModules) => {
    for (const demand of publicationCssDemand(artifact.artifactPath, workspaceRoot)) {
      if (!planModuleIds.has(demand.id)) {
        if (!fs28.existsSync(demand.fsPath)) {
          throw new Error(
            `[deps] DPL publication ${artifact.outFile} imports ${demand.wsId} (${demand.mode}) but the stylesheet is missing on disk: ${demand.fsPath}`
          );
        }
        planModuleIds.add(demand.id);
        keptModules.push({
          id: demand.id,
          fsPath: demand.fsPath,
          hash: getCacheKey(fs28.readFileSync(demand.fsPath)),
          kind: "css",
          deps: [],
          dynamicDeps: []
        });
        cssDemandAdmitted += 1;
      }
      if (!publication.deps.includes(demand.id)) publication.deps.push(demand.id);
      const demanded = cssDemandByPublication.get(publication.id);
      if (!demanded) cssDemandByPublication.set(publication.id, [demand.id]);
      else if (!demanded.includes(demand.id)) demanded.push(demand.id);
    }
  };
  for (const chunk of plan.chunks) {
    const keptModules = [];
    for (const mod of chunk.modules) {
      let fsPath = typeof mod.fsPath === "string" && mod.fsPath.length > 0 ? mod.fsPath : null;
      if (!fsPath && typeof mod.id === "string" && mod.id.startsWith(WS_MODULE_PREFIX)) {
        fsPath = fromWsModuleId(mod.id, workspaceRoot);
      }
      if (!fsPath && typeof mod.id === "string" && path30.isAbsolute(mod.id)) {
        fsPath = mod.id;
      }
      let canonical = null;
      if (fsPath) {
        try {
          canonical = fs28.realpathSync.native(fsPath);
        } catch {
          canonical = path30.resolve(fsPath);
        }
      }
      const artifact = canonical ? depsArtifactsByEntry.get(canonical) : null;
      const isNodeModules = fsPath ? fsPath.includes("node_modules") : mod.id.includes("node_modules");
      if (!artifact && !isNodeModules) {
        keptModules.push(mod);
        continue;
      }
      if (!artifact && (mod.kind === "css" || mod.kind === "asset")) {
        keptModules.push(mod);
        continue;
      }
      if (artifact) {
        let resolvedHash;
        const artifactCasDir = artifact.artifactHash ? getCasArtifactPath(casRoot, configHash, artifact.artifactHash) : null;
        const artifactCasFile = artifactCasDir ? path30.join(artifactCasDir, "transformed.js") : null;
        if (artifact.artifactHash && artifactCasFile && fs28.existsSync(artifactCasFile) && casTextFileMatchesHash(artifactCasFile, artifact.artifactHash)) {
          resolvedHash = artifact.artifactHash;
        } else {
          const artifactCode = fs28.readFileSync(artifact.artifactPath, "utf8");
          resolvedHash = artifact.artifactHash || getCacheKey(artifactCode);
          const casDir = getCasArtifactPath(casRoot, configHash, resolvedHash);
          const casFile = path30.join(casDir, "transformed.js");
          fs28.mkdirSync(casDir, { recursive: true });
          fs28.writeFileSync(casFile, artifactCode, "utf8");
        }
        mod.fsPath = artifact.artifactPath;
        mod.hash = resolvedHash;
        mod.artifactTopology = artifact.artifactTopology;
        mod.dependencyAbi = artifact.dependencyAbi;
        mod.dependencyAbiHash = artifact.dependencyAbi.abiHash;
        mod.kind = "js";
        const oldId = typeof mod.id === "string" ? mod.id : null;
        let newId = null;
        try {
          newId = toWsModuleId(artifact.artifactPath, workspaceRoot);
        } catch {
          newId = null;
        }
        if (oldId && newId && oldId !== newId) {
          idRemap.set(oldId, newId);
          if (claimedNewIds.has(newId)) {
            pruned += 1;
            continue;
          }
          claimedNewIds.add(newId);
          mod.id = newId;
          idRewritten += 1;
        }
        if (newId) dplArtifactByModuleId.set(newId, artifact);
        mod.proofKind = "DplContentHash";
        keptModules.push(mod);
        rerouted += 1;
        admitPublicationCssDemand(artifact, mod, keptModules);
      } else {
        pruned += 1;
      }
    }
    chunk.modules = keptModules;
  }
  if (idRemap.size > 0 || pruned > 0) {
    const survivingIds = /* @__PURE__ */ new Set();
    for (const chunk of plan.chunks) for (const mod of chunk.modules) survivingIds.add(mod.id);
    const remapDepList = (list) => {
      const out = [];
      const seen = /* @__PURE__ */ new Set();
      for (const dep of list) {
        let mapped = dep;
        if (idRemap.has(dep)) {
          mapped = idRemap.get(dep);
        } else if (survivingIds.has(dep)) {
          mapped = dep;
        } else if (typeof dep === "string" && dep.includes("node_modules")) {
          mapped = null;
        }
        if (mapped && !seen.has(mapped)) {
          seen.add(mapped);
          out.push(mapped);
        }
      }
      return out;
    };
    for (const chunk of plan.chunks) {
      for (const mod of chunk.modules) {
        if (Array.isArray(mod.deps)) mod.deps = remapDepList(mod.deps);
        if (Array.isArray(mod.dynamicDeps)) {
          mod.dynamicDeps = remapDepList(mod.dynamicDeps);
        }
        if (Array.isArray(mod.runtimeLinks)) {
          mod.runtimeLinks = mod.runtimeLinks.flatMap((link) => {
            const [targetId] = remapDepList([link.targetId]);
            return targetId ? [{ ...link, targetId }] : [];
          });
        }
      }
    }
  }
  let sharedPrewarmed = 0;
  const owners = /* @__PURE__ */ new Map();
  for (const chunk of plan.chunks) {
    for (const mod of chunk.modules) {
      const existing = owners.get(mod.id);
      if (existing && dplArtifactByModuleId.has(mod.id)) {
        throw new Error(`[deps] DPL artifact has multiple plan owners: ${mod.id}`);
      }
      if (!existing) owners.set(mod.id, { chunk, mod });
    }
  }
  const moduleIdByOutFile = /* @__PURE__ */ new Map();
  const moduleIdForOutFile = (outFile) => {
    const known = moduleIdByOutFile.get(outFile);
    if (known !== void 0) return known;
    if (path30.basename(outFile) !== outFile || !outFile.endsWith(".js")) {
      throw new Error(`[deps] Invalid DPL topology outFile: ${outFile}`);
    }
    const artifactPath = path30.join(depsRoot, outFile);
    const id = toWsModuleId(artifactPath, workspaceRoot) ?? artifactPath;
    moduleIdByOutFile.set(outFile, id);
    return id;
  };
  const hydrateArtifact = (artifactPath, expectedHash = "") => {
    if (!fs28.existsSync(artifactPath)) {
      throw new Error(`[deps] DPL topology artifact is missing: ${path30.basename(artifactPath)}`);
    }
    const code = fs28.readFileSync(artifactPath, "utf8");
    const hash = getCacheKey(code);
    if (expectedHash && expectedHash !== hash) {
      throw new Error(`[deps] DPL artifact hash mismatch: ${path30.basename(artifactPath)}`);
    }
    materializeDplContentSlot(casRoot, configHash, code, hash);
    return hash;
  };
  const queue = Array.from(dplArtifactByModuleId.keys());
  const visited = /* @__PURE__ */ new Set();
  const sharedInjected = /* @__PURE__ */ new Set();
  while (queue.length > 0) {
    const moduleId = queue.shift();
    if (!visited.add(moduleId)) continue;
    const artifact = dplArtifactByModuleId.get(moduleId);
    const owner = owners.get(moduleId);
    if (!artifact || !owner) {
      throw new Error(`[deps] DPL topology owner is missing for ${moduleId}`);
    }
    const declared = [
      ...artifact.dependencyImports.map((outFile) => ({
        outFile,
        kind: "dependency",
        dependencyAbi: void 0
      })),
      ...artifact.sharedImports.map((outFile) => ({
        outFile,
        kind: "shared",
        dependencyAbi: void 0
      })),
      ...artifact.graphFiles.map((file) => ({
        outFile: file.outFile,
        kind: "graph",
        dependencyAbi: file.dependencyAbi
      }))
    ];
    const dependencyIds = [];
    for (const target of declared) {
      const targetPath = path30.join(depsRoot, target.outFile);
      const targetId = moduleIdForOutFile(target.outFile);
      dependencyIds.push(targetId);
      const targetArtifact = depsArtifactsByOutFile.get(target.outFile);
      if (target.kind === "dependency" && !targetArtifact) {
        throw new Error(`[deps] DPL dependencyImport is unpublished: ${target.outFile}`);
      }
      if (!owners.has(targetId)) {
        const hash = hydrateArtifact(targetPath, targetArtifact?.artifactHash ?? "");
        const targetModule = {
          id: targetId,
          fsPath: targetPath,
          hash,
          kind: "js",
          deps: [],
          dynamicDeps: [],
          artifactTopology: targetArtifact?.artifactTopology ?? (target.kind === "graph" ? "esm-native" : void 0),
          dependencyAbi: targetArtifact?.dependencyAbi ?? target.dependencyAbi,
          dependencyAbiHash: targetArtifact?.dependencyAbi.abiHash ?? target.dependencyAbi?.abiHash,
          // DPL-injected dependency/shared/graph target uses the DPL contract.
          proofKind: "DplContentHash"
        };
        owner.chunk.modules.push(targetModule);
        owners.set(targetId, { chunk: owner.chunk, mod: targetModule });
        if (target.kind === "shared" && sharedInjected.add(targetId)) sharedPrewarmed += 1;
        if (target.kind === "dependency" && targetArtifact) {
          admitPublicationCssDemand(targetArtifact, targetModule, owner.chunk.modules);
        }
      }
      if (targetArtifact) {
        dplArtifactByModuleId.set(targetId, targetArtifact);
        queue.push(targetId);
      }
    }
    owner.mod.deps = Array.from(/* @__PURE__ */ new Set([...dependencyIds, ...cssDemandByPublication.get(moduleId) ?? []]));
    owner.mod.dynamicDeps = [];
  }
  placeDplArtifactsInVendorTier(plan, cssDemandByPublication);
  return { rerouted, pruned, sharedPrewarmed, idRewritten, cssDemandAdmitted, routeAssertionsChecked };
}
var LAZY_PLAN_CHUNK_PREFIXES = ["chunk-droot", "chunk-dshared", "chunk-dvendor"];
function publishedPlanBoundToDepsGeneration(plan, depsRoot, workspaceRoot) {
  const roots = [depsRoot];
  try {
    const real = fs28.realpathSync(depsRoot);
    if (real !== depsRoot) roots.push(real);
  } catch {
  }
  const artifacts = /* @__PURE__ */ new Map();
  for (const chunk of plan.chunks) {
    for (const mod of chunk.modules) {
      if (mod.proofKind !== "DplContentHash") continue;
      const location = typeof mod.fsPath === "string" && path30.isAbsolute(mod.fsPath) ? mod.fsPath : fromWsModuleId(mod.id, workspaceRoot);
      const relative = location ? roots.map((root) => path30.relative(root, location)).find((candidate) => candidate.length > 0 && !candidate.startsWith("..") && !path30.isAbsolute(candidate)) : void 0;
      if (!relative || typeof mod.hash !== "string" || mod.hash.length === 0) return false;
      const outFile = relative.split(path30.sep).join("/");
      const known = artifacts.get(outFile);
      if (known !== void 0 && known !== mod.hash) return false;
      artifacts.set(outFile, mod.hash);
    }
  }
  if (artifacts.size === 0) return true;
  const authority = native?.depsArtifactsInAdmittedGeneration;
  if (typeof authority !== "function") return false;
  try {
    return authority(
      depsRoot,
      Array.from(artifacts, ([outFile, artifactHash]) => ({ outFile, artifactHash }))
    ) === true;
  } catch {
    return false;
  }
}
function placeDplArtifactsInVendorTier(plan, cssDemandByPublication) {
  const isLazy = (chunk) => LAZY_PLAN_CHUNK_PREFIXES.some((prefix) => chunk.id.startsWith(prefix));
  const isDpl = (mod) => mod.proofKind === "DplContentHash";
  const home = /* @__PURE__ */ new Map();
  for (const chunk of plan.chunks) {
    for (const mod of chunk.modules) {
      if (!home.has(mod.id)) home.set(mod.id, { chunk, mod });
    }
  }
  const imports = (mod) => [
    ...(mod.deps ?? []).filter((dep) => {
      const target = home.get(dep)?.mod;
      return !!target && isDpl(target);
    }),
    ...(cssDemandByPublication.get(mod.id) ?? []).filter((dep) => home.has(dep))
  ];
  const close = (tier, seeds, excluded) => {
    const queue = [...seeds];
    while (queue.length > 0) {
      const mod = home.get(queue.pop())?.mod;
      if (!mod) continue;
      for (const dep of imports(mod)) {
        if (tier.has(dep) || excluded?.has(dep)) continue;
        tier.add(dep);
        queue.push(dep);
      }
    }
  };
  const eager = /* @__PURE__ */ new Set();
  const lazy = /* @__PURE__ */ new Set();
  for (const chunk of plan.chunks) {
    if (isLazy(chunk)) continue;
    for (const mod of chunk.modules) if (isDpl(mod)) eager.add(mod.id);
  }
  close(eager, Array.from(eager));
  for (const chunk of plan.chunks) {
    if (!isLazy(chunk)) continue;
    for (const mod of chunk.modules) if (isDpl(mod) && !eager.has(mod.id)) lazy.add(mod.id);
  }
  close(lazy, Array.from(lazy), eager);
  for (const id of Array.from(lazy)) {
    const located = home.get(id);
    if (located && !isDpl(located.mod) && !isLazy(located.chunk)) lazy.delete(id);
  }
  const tiers = [
    { prefix: "chunk-vendor", members: eager, shared: true, splitStylesheets: true },
    { prefix: "chunk-dvendor", members: lazy, shared: false, splitStylesheets: false }
  ];
  const touched = /* @__PURE__ */ new Set();
  let moved = 0;
  const isStylesheet = (mod) => mod.kind === "css";
  for (const tier of tiers) {
    for (const stylesheets of tier.splitStylesheets ? [false, true] : [null]) {
      const selects = (mod) => stylesheets === null || isStylesheet(mod) === stylesheets;
      const inTier = (chunk) => chunk.id.startsWith(tier.prefix) && chunk.modules.length > 0 && (stylesheets === null ? chunk.modules.some((mod) => !isStylesheet(mod)) : chunk.modules.every((mod) => isStylesheet(mod) === stylesheets));
      const misplaced = [];
      for (const id of tier.members) {
        const located = home.get(id);
        if (!located || !selects(located.mod)) continue;
        if (!inTier(located.chunk)) misplaced.push(located);
      }
      if (misplaced.length === 0) continue;
      misplaced.sort((left, right) => left.mod.id.localeCompare(right.mod.id));
      let target = plan.chunks.find(inTier);
      if (!target) {
        target = { id: tier.prefix, modules: [], entry: false, shared: tier.shared, consumers: [], css: [], assets: [] };
        const firstLazy = tier.shared ? plan.chunks.findIndex(isLazy) : -1;
        if (firstLazy >= 0) plan.chunks.splice(firstLazy, 0, target);
        else plan.chunks.push(target);
      }
      const leaving = new Set(misplaced.map(({ mod }) => mod.id));
      const consumers = new Set(target.consumers ?? []);
      for (const source of new Set(misplaced.map(({ chunk }) => chunk))) {
        source.modules = source.modules.filter((kept) => !leaving.has(kept.id));
        for (const consumer of source.consumers ?? []) consumers.add(consumer);
        touched.add(source);
      }
      for (const { mod } of misplaced) {
        target.modules.push(mod);
        home.set(mod.id, { chunk: target, mod });
        moved += 1;
      }
      target.consumers = Array.from(consumers).sort();
      touched.add(target);
    }
  }
  for (const chunk of touched) {
    const tier = tiers.find((candidate) => chunk.id.startsWith(candidate.prefix));
    if (tier && chunk.modules.length > 0) {
      chunk.id = stablePlanChunkId(tier.prefix, chunk.modules.map((mod) => mod.id));
    }
  }
  if (moved === 0) return 0;
  for (const chunk of touched) {
    chunk.css = chunk.modules.filter((mod) => mod.kind === "css").map((mod) => mod.id).sort();
  }
  plan.chunks = plan.chunks.filter((chunk) => chunk.modules.length > 0);
  return moved;
}
function compareUtf8(left, right) {
  return Buffer.compare(Buffer.from(left, "utf8"), Buffer.from(right, "utf8"));
}
function generationStableModuleId(moduleId) {
  const mark = ".ionify/deps/";
  const at = moduleId.indexOf(mark);
  if (at < 0) return moduleId;
  const start = at + mark.length;
  if (!/^[0-9a-fA-F]{16}\//.test(moduleId.slice(start))) return moduleId;
  const tail = moduleId.slice(start + 16);
  const cut = tail.lastIndexOf("/");
  const content = /^(.+)\.[0-9a-f]{10}\.js$/s.exec(tail.slice(cut + 1));
  return `${moduleId.slice(0, start)}~${content ? `${tail.slice(0, cut)}/${content[1]}.~.js` : tail}`;
}
function stablePlanChunkId(prefix, moduleIds) {
  const sorted = moduleIds.map(generationStableModuleId).sort(compareUtf8);
  const digest = crypto9.createHash("sha256").update(sorted.join("")).digest("hex");
  return `${prefix}-${digest.slice(0, 8)}`;
}
var CANONICAL_CHUNK_KINDS = [
  "chunk-shared2",
  "chunk-dshared",
  "chunk-dvendor",
  "chunk-droot",
  "chunk-shared",
  "chunk-vendor",
  "chunk-entry"
];
function canonicalChunkKind(id) {
  for (const kind of CANONICAL_CHUNK_KINDS) {
    if (id === kind || id.startsWith(`${kind}-`)) return kind;
  }
  throw new Error(`Final chunk membership admission: chunk '${id}' has no canonical kind`);
}
function admitFinalChunkMembership(plan) {
  const kept = [];
  let dropped = 0;
  for (const chunk of plan.chunks) {
    if (chunk.modules.length > 0) {
      kept.push(chunk);
      continue;
    }
    if (chunk.entry) {
      throw new Error(`Final chunk membership admission: entry chunk '${chunk.id}' has no modules`);
    }
    dropped += 1;
  }
  const owners = /* @__PURE__ */ new Map();
  const ids = /* @__PURE__ */ new Map();
  let renamed = 0;
  for (const chunk of kept) {
    for (const mod of chunk.modules) {
      const previous = owners.get(mod.id);
      if (previous !== void 0) {
        throw new Error(
          `Final chunk membership admission: module '${mod.id}' is owned by both '${previous}' and '${chunk.id}'`
        );
      }
      owners.set(mod.id, chunk.id);
    }
    const next = stablePlanChunkId(canonicalChunkKind(chunk.id), chunk.modules.map((mod) => mod.id));
    const collision = ids.get(next);
    if (collision !== void 0) {
      throw new Error(
        `Final chunk membership admission: chunks '${collision}' and '${chunk.id}' would both be named '${next}'`
      );
    }
    ids.set(next, chunk.id);
    if (next !== chunk.id) {
      chunk.id = next;
      renamed += 1;
    }
    chunk.css = chunk.modules.filter((mod) => mod.kind === "css").map((mod) => mod.id).sort(compareUtf8);
    chunk.assets = chunk.modules.filter((mod) => mod.kind === "asset").map((mod) => mod.id).sort(compareUtf8);
  }
  plan.chunks = kept;
  return { renamed, dropped };
}
function estimateCanonicalPlanModuleBytes(mod, workspaceRoot) {
  let fsPath = typeof mod.fsPath === "string" && mod.fsPath.length > 0 ? mod.fsPath : "";
  if (!fsPath && typeof mod.id === "string" && mod.id.startsWith(WS_MODULE_PREFIX)) {
    fsPath = fromWsModuleId(mod.id, workspaceRoot) ?? "";
  }
  if (!fsPath && typeof mod.id === "string" && path30.isAbsolute(mod.id)) {
    fsPath = mod.id;
  }
  if (!fsPath || !path30.isAbsolute(fsPath)) return 1;
  try {
    const stat = fs28.statSync(fsPath);
    return Math.max(1, stat.size);
  } catch {
    return 1;
  }
}
var CanonicalVendorPlanError = class extends Error {
  code;
  constructor(code, message) {
    super(`[Planner] ${code}: ${message}`);
    this.name = "CanonicalVendorPlanError";
    this.code = code;
  }
};
function buildDepsArtifactCostIndex(depsRoot, population, dplModuleCount) {
  const out = /* @__PURE__ */ new Map();
  const manifestPath = path30.join(depsRoot, "manifest.json");
  let entries = null;
  let unavailable = "is missing";
  if (fs28.existsSync(manifestPath)) {
    try {
      const parsed = JSON.parse(fs28.readFileSync(manifestPath, "utf8"));
      const raw = parsed?.entries;
      if (raw && typeof raw === "object" && !Array.isArray(raw)) entries = raw;
      else unavailable = "has no entries object";
    } catch (error) {
      unavailable = `is unparsable (${error instanceof Error ? error.message : String(error)})`;
    }
  }
  if (!entries) {
    if (dplModuleCount > 0) {
      throw new CanonicalVendorPlanError(
        "IONIFY_PLAN_GROUPING_UNAVAILABLE",
        `the DPL manifest ${manifestPath} ${unavailable}, but the vendor plan carries ${dplModuleCount} DPL module(s); their chunk groups cannot be read`
      );
    }
    return out;
  }
  const claim = (file, chunkGroup, claimant) => {
    if (!population.has(file)) return;
    const existing = out.get(file);
    if (!existing) {
      out.set(file, { chunkGroup, claimant });
      return;
    }
    if (existing.chunkGroup === chunkGroup) return;
    throw new CanonicalVendorPlanError(
      "IONIFY_PLAN_GROUPING_CONFLICT",
      `${file} is claimed by group ${existing.chunkGroup ?? "(none)"} (from ${existing.claimant}) and by group ${chunkGroup ?? "(none)"} (from ${claimant})`
    );
  };
  for (const entry of Object.values(entries)) {
    const outFile = entry?.outFile ?? entry?.out_file;
    if (typeof outFile !== "string" || outFile.length === 0) continue;
    if (!population.has(outFile)) continue;
    const chunkGroupRaw = entry?.chunkGroup ?? entry?.chunk_group;
    const declaredChunkGroup = typeof chunkGroupRaw === "string" && chunkGroupRaw.length > 0 ? chunkGroupRaw : null;
    const packageGraph = entry?.packageGraph ?? entry?.package_graph;
    const packageGraphFiles = packageGraph && packageGraph.status === "ready" && Array.isArray(packageGraph.files) ? packageGraph.files : [];
    const chunkGroup = declaredChunkGroup ?? (packageGraphFiles.length > 0 ? `package-graph:${outFile}` : null);
    claim(outFile, chunkGroup, outFile);
    if (chunkGroup && packageGraphFiles.length > 0) {
      for (const graphFile of packageGraphFiles) {
        const graphOutFile = graphFile?.outFile ?? graphFile?.out_file;
        if (typeof graphOutFile !== "string" || !graphOutFile.endsWith(".js")) continue;
        claim(graphOutFile, chunkGroup, outFile);
      }
    }
    const chunkFilesRaw = entry?.chunkFiles ?? entry?.chunk_files;
    if (declaredChunkGroup && Array.isArray(chunkFilesRaw)) {
      const runtimeGroup = `runtime:${declaredChunkGroup}`;
      for (const chunkFile of chunkFilesRaw) {
        if (typeof chunkFile !== "string" || !chunkFile.endsWith(".js")) continue;
        claim(chunkFile, runtimeGroup, outFile);
      }
    }
  }
  return out;
}
function orderCanonicalVendorPlanningUnits(units) {
  if (units.length < 2) return units;
  const unitByModuleId = /* @__PURE__ */ new Map();
  units.forEach((unit, index) => {
    for (const mod of unit.modules) unitByModuleId.set(mod.id, index);
  });
  const edges = units.map(() => /* @__PURE__ */ new Set());
  units.forEach((unit, index) => {
    for (const dependency of unit.dependencies) {
      const target = unitByModuleId.get(dependency);
      if (target !== void 0 && target !== index) edges[index].add(target);
    }
  });
  let nextIndex = 0;
  const indices = new Array(units.length).fill(-1);
  const lowLinks = new Array(units.length).fill(0);
  const stack = [];
  const onStack = new Array(units.length).fill(false);
  const components = [];
  const visit = (node) => {
    indices[node] = nextIndex;
    lowLinks[node] = nextIndex;
    nextIndex += 1;
    stack.push(node);
    onStack[node] = true;
    for (const target of edges[node]) {
      if (indices[target] === -1) {
        visit(target);
        lowLinks[node] = Math.min(lowLinks[node], lowLinks[target]);
      } else if (onStack[target]) {
        lowLinks[node] = Math.min(lowLinks[node], indices[target]);
      }
    }
    if (lowLinks[node] !== indices[node]) return;
    const component = [];
    while (stack.length > 0) {
      const member = stack.pop();
      onStack[member] = false;
      component.push(member);
      if (member === node) break;
    }
    component.sort((a, b) => units[a].order - units[b].order);
    components.push(component);
  };
  for (let index = 0; index < units.length; index += 1) {
    if (indices[index] === -1) visit(index);
  }
  const componentByUnit = new Array(units.length);
  components.forEach((component, componentIndex) => {
    for (const unitIndex of component) componentByUnit[unitIndex] = componentIndex;
  });
  const merged = components.map((component) => {
    const members = component.map((index) => units[index]);
    return {
      modules: members.flatMap((unit) => unit.modules),
      cost: members.reduce((sum, unit) => sum + unit.cost, 0),
      dependencies: new Set(members.flatMap((unit) => [...unit.dependencies])),
      order: Math.min(...members.map((unit) => unit.order))
    };
  });
  const consumers = merged.map(() => /* @__PURE__ */ new Set());
  const indegree = new Array(merged.length).fill(0);
  edges.forEach((targets, sourceUnit) => {
    const source = componentByUnit[sourceUnit];
    for (const targetUnit of targets) {
      const dependency = componentByUnit[targetUnit];
      if (source === dependency || consumers[dependency].has(source)) continue;
      consumers[dependency].add(source);
      indegree[source] += 1;
    }
  });
  const ready = merged.map((_, index) => index).filter((index) => indegree[index] === 0).sort((a, b) => merged[a].order - merged[b].order);
  const ordered = [];
  while (ready.length > 0) {
    const component = ready.shift();
    ordered.push(merged[component]);
    for (const consumer of consumers[component]) {
      indegree[consumer] -= 1;
      if (indegree[consumer] === 0) {
        ready.push(consumer);
        ready.sort((a, b) => merged[a].order - merged[b].order);
      }
    }
  }
  return ordered.length === merged.length ? ordered : merged.sort((a, b) => a.order - b.order);
}
function canonicalPlanModuleCost(mod, workspaceRoot) {
  const bytes = estimateCanonicalPlanModuleBytes(mod, workspaceRoot);
  return { bytes, cost: bytes };
}
function rebalanceCanonicalVendorChunks(options) {
  const none = { edges: 0, stylesheetEdgesExcluded: 0 };
  const maxBytes = typeof options.maxBytes === "number" && options.maxBytes > 0 ? options.maxBytes : null;
  if (maxBytes === null) return { before: 0, after: 0, modules: 0, totalEstimatedBytes: 0, ...none };
  const vendorEntries = options.plan.chunks.map((chunk, index) => ({ chunk, index })).filter(
    ({ chunk }) => chunk.id.startsWith("chunk-vendor") && chunk.modules.some((mod) => mod.kind !== "css")
  );
  if (vendorEntries.length === 0) return { before: 0, after: 0, modules: 0, totalEstimatedBytes: 0, ...none };
  const seenModules = /* @__PURE__ */ new Set();
  const vendorModules = [];
  const consumers = /* @__PURE__ */ new Set();
  for (const { chunk } of vendorEntries) {
    for (const consumer of chunk.consumers ?? []) consumers.add(consumer);
    for (const mod of chunk.modules) {
      if (seenModules.has(mod.id)) continue;
      seenModules.add(mod.id);
      vendorModules.push(mod);
    }
  }
  if (vendorModules.length === 0) {
    return { before: vendorEntries.length, after: 0, modules: 0, totalEstimatedBytes: 0, ...none };
  }
  const populationIds = new Set(vendorModules.map((mod) => mod.id));
  const populationFiles = new Set(vendorModules.map((mod) => path30.basename(mod.id)));
  const dplModuleCount = vendorModules.filter((mod) => mod.proofKind === "DplContentHash").length;
  const costIndex = buildDepsArtifactCostIndex(options.depsRoot, populationFiles, dplModuleCount);
  const estimated = vendorModules.map((mod) => ({
    mod,
    ...canonicalPlanModuleCost(mod, options.workspaceRoot),
    chunkGroup: costIndex.get(path30.basename(mod.id))?.chunkGroup ?? null
  }));
  const totalEstimatedBytes = estimated.reduce((sum, entry) => sum + entry.bytes, 0);
  const totalPlanningCost = estimated.reduce((sum, entry) => sum + entry.cost, 0);
  const planModuleKind = /* @__PURE__ */ new Map();
  for (const chunk of options.plan.chunks) {
    for (const mod of chunk.modules) {
      if (!planModuleKind.has(mod.id)) planModuleKind.set(mod.id, mod.kind);
    }
  }
  let edges = 0;
  let stylesheetEdgesExcluded = 0;
  const planningUnits = [];
  const unitByKey = /* @__PURE__ */ new Map();
  for (const [order, entry] of estimated.entries()) {
    const key = entry.chunkGroup ? `dpl:${entry.chunkGroup}` : `module:${entry.mod.id}`;
    let unit = unitByKey.get(key);
    if (!unit) {
      unit = { modules: [], cost: 0, dependencies: /* @__PURE__ */ new Set(), order };
      unitByKey.set(key, unit);
      planningUnits.push(unit);
    }
    unit.modules.push(entry.mod);
    unit.cost += entry.cost;
    for (const dependency of entry.mod.deps ?? []) {
      if (dependency === entry.mod.id) continue;
      if (populationIds.has(dependency)) {
        unit.dependencies.add(dependency);
        edges += 1;
        continue;
      }
      const kind = planModuleKind.get(dependency);
      if (kind === "css") {
        stylesheetEdgesExcluded += 1;
        continue;
      }
      throw new CanonicalVendorPlanError(
        "IONIFY_PLAN_EDGE_UNRESOLVED",
        `vendor plan module ${entry.mod.id} imports ${dependency}, which is ${kind === void 0 ? "not a plan module" : `a ${kind} plan module outside the vendor tier`}; the vendor partition order cannot honour this edge`
      );
    }
  }
  const orderedUnits = orderCanonicalVendorPlanningUnits(planningUnits);
  const binCountFor = (cap) => {
    let bins = 0;
    let cost = 0;
    let open = false;
    for (const unit of orderedUnits) {
      if (open && cost + unit.cost > cap) {
        open = false;
        cost = 0;
      }
      if (!open) {
        bins += 1;
        open = true;
      }
      cost += unit.cost;
    }
    return bins;
  };
  const targetBins = binCountFor(maxBytes);
  let low = 1;
  let high = Math.min(
    maxBytes,
    orderedUnits.reduce((sum, unit) => sum + unit.cost, 0)
  );
  let balancedCap = high;
  while (low <= high) {
    const cap = Math.floor((low + high) / 2);
    if (binCountFor(cap) <= targetBins) {
      balancedCap = cap;
      high = cap - 1;
    } else {
      low = cap + 1;
    }
  }
  const groups = [];
  let current = [];
  let currentCost = 0;
  for (const unit of orderedUnits) {
    if (current.length > 0 && currentCost + unit.cost > balancedCap) {
      groups.push(current);
      current = [];
      currentCost = 0;
    }
    current.push(...unit.modules);
    currentCost += unit.cost;
  }
  if (current.length > 0) groups.push(current);
  const sortedConsumers = Array.from(consumers).sort();
  const nextVendorChunks = groups.map((modules) => ({
    id: stablePlanChunkId("chunk-vendor", modules.map((mod) => mod.id)),
    modules,
    entry: false,
    shared: true,
    consumers: sortedConsumers,
    css: modules.filter((mod) => mod.kind === "css").map((mod) => mod.id).sort(),
    assets: modules.filter((mod) => mod.kind === "asset").map((mod) => mod.id).sort()
  }));
  const firstVendorIndex = vendorEntries[0].index;
  const vendorIndexSet = new Set(vendorEntries.map(({ index }) => index));
  const nextChunks = options.plan.chunks.filter((_, index) => !vendorIndexSet.has(index));
  nextChunks.splice(firstVendorIndex, 0, ...nextVendorChunks);
  options.plan.chunks = nextChunks;
  if (isBuildProfileEnabled()) {
    const top = estimated.slice().sort((a, b) => b.bytes - a.bytes || a.mod.id.localeCompare(b.mod.id)).slice(0, 8).map((entry) => `${entry.mod.id}=${entry.bytes}/${entry.cost}`).join(",");
    logInfo(
      `[BuildProfile][canonicalVendorRebalance] before=${vendorEntries.length} after=${nextVendorChunks.length} modules=${vendorModules.length} edges=${edges} stylesheetEdgesExcluded=${stylesheetEdgesExcluded} maxBytes=${maxBytes} totalEstimatedBytes=${totalEstimatedBytes} totalPlanningCost=${totalPlanningCost} top=${top}`
    );
  }
  return {
    before: vendorEntries.length,
    after: nextVendorChunks.length,
    modules: vendorModules.length,
    totalEstimatedBytes,
    edges,
    stylesheetEdgesExcluded
  };
}
var canonicalDependencyPlanProbeForTests = null;
function setCanonicalDependencyPlanProbeForTests(probe) {
  canonicalDependencyPlanProbeForTests = probe;
}
async function prepareCanonicalProductionDependencyPlan(options) {
  stampWorkspaceTransformProofKinds(options.plan, options.workspaceRoot);
  const artifactProofStart = Date.now();
  const artifactRepairs = repairUnprovenDplPublications(options.ionifyDir, options.depsHash);
  logBuildProfile("dplArtifactBytesProof", artifactProofStart);
  const coverageRepairStart = Date.now();
  if (!options.skipDependencyCoverageRepair) {
    await repairMissingPlanDependencyArtifacts({
      plan: options.plan,
      rootDir: options.rootDir,
      ionifyDir: options.ionifyDir,
      depsRoot: options.depsRoot,
      depsHash: options.depsHash,
      resolvedEntries: options.resolvedEntries,
      allowedRoots: options.allowedRoots,
      workspaceRoot: options.workspaceRoot,
      config: options.config
    });
  }
  logBuildProfile("dependencyCoverageRepair", coverageRepairStart);
  if (artifactRepairs.repairs > 0 || artifactRepairs.failure === "unproven") {
    try {
      await publishVerifiedDepsGeneration({
        rootDir: options.rootDir,
        depsRoot: options.depsRoot,
        depsHash: options.depsHash,
        resolvedEntries: options.resolvedEntries,
        allowedRoots: options.allowedRoots,
        config: options.config
      });
    } catch (err) {
      logWarn(`[deps] W5: the repaired dependency generation is not re-admitted yet: ${String(err)}`);
    }
  }
  writeDepsMeasurementArtifacts(options.depsRoot);
  const rerouteStart = Date.now();
  const { rerouted, pruned, sharedPrewarmed, idRewritten, cssDemandAdmitted, routeAssertionsChecked } = rerouteDepsArtifacts({
    plan: options.plan,
    depsRoot: options.depsRoot,
    casRoot: options.casRoot,
    configHash: options.configHash,
    workspaceRoot: options.workspaceRoot,
    assertDemandedRoutes: true
  });
  logInfo(`[deps] Q-ID D2 route assertion: checked=${routeAssertionsChecked} refused=0`);
  const rebalance = rebalanceCanonicalVendorChunks({
    plan: options.plan,
    depsRoot: options.depsRoot,
    workspaceRoot: options.workspaceRoot,
    maxBytes: options.vendorMaxBytes
  });
  const admission = admitFinalChunkMembership(options.plan);
  if (admission.renamed > 0 || admission.dropped > 0) {
    logInfo(
      `[Build] Final chunk membership: renamed ${admission.renamed}, dropped ${admission.dropped} empty`
    );
  }
  const rerouteMs = Date.now() - rerouteStart;
  return {
    rerouted,
    pruned,
    sharedPrewarmed,
    idRewritten,
    cssDemandAdmitted,
    rerouteMs,
    rebalancedVendorChunks: rebalance.after
  };
}
async function repairMissingPlanDependencyArtifacts(options) {
  if (!native?.optimizeDependenciesBatch && !native?.optimizeDependency) return;
  const coveredEntryPaths = /* @__PURE__ */ new Set();
  const demandlessWrapperByEntryPath = /* @__PURE__ */ new Map();
  const readActivePublications = native?.depsActivePublications;
  if (!readActivePublications) {
    throw new Error("[deps] DPL publication-closure authority is unavailable during plan coverage repair");
  }
  const currentPublications = readActivePublications(options.depsRoot);
  for (const publication of currentPublications) {
    if (!publication.routeActive || !publication.entryPath) continue;
    const canonical = canonicalFsPath(publication.entryPath);
    coveredEntryPaths.add(canonical);
    if (publication.artifactTopologyReason === "package-graph-no-export-demand") {
      demandlessWrapperByEntryPath.set(canonical, publication.entryPath);
    }
  }
  const missing = /* @__PURE__ */ new Set();
  const demandlessInPlan = /* @__PURE__ */ new Set();
  for (const chunk of options.plan.chunks) {
    for (const mod of chunk.modules) {
      let fsPath = typeof mod.fsPath === "string" && mod.fsPath.length > 0 ? mod.fsPath : null;
      if (!fsPath && typeof mod.id === "string" && mod.id.startsWith(WS_MODULE_PREFIX)) {
        fsPath = fromWsModuleId(mod.id, options.workspaceRoot);
      }
      if (!fsPath && typeof mod.id === "string" && path30.isAbsolute(mod.id)) {
        fsPath = mod.id;
      }
      if (!fsPath || !fsPath.includes(`${path30.sep}node_modules${path30.sep}`)) continue;
      if (!isOptimizableDepEntryPath(fsPath)) continue;
      const canonical = canonicalFsPath(fsPath);
      if (!coveredEntryPaths.has(canonical)) missing.add(canonical);
      else if (demandlessWrapperByEntryPath.has(canonical)) demandlessInPlan.add(canonical);
    }
  }
  if (missing.size === 0 && demandlessInPlan.size === 0) return;
  fs28.mkdirSync(options.depsRoot, { recursive: true });
  const dplDemand = await scanDplUsageDemand({
    rootDir: options.rootDir,
    depsRoot: options.depsRoot,
    depsHash: options.depsHash,
    resolvedEntries: options.resolvedEntries,
    allowedRoots: options.allowedRoots
  });
  if (dplDemand.demandByEntryPath.size > 0) {
    for (const canonical of demandlessInPlan) missing.add(canonical);
  }
  if (missing.size === 0) return;
  const sentinelPath = path30.join(options.depsRoot, ".verified");
  try {
    fs28.unlinkSync(sentinelPath);
  } catch {
  }
  const repairEntries = Array.from(missing).map(
    (entryPath) => withDplUsageDemand(entryPath, options.depsHash, dplDemand.demandByEntryPath)
  );
  const repairAttempt = typeof native?.depsGenerationBegin === "function" && typeof native?.depsGenerationEnd === "function";
  if (repairAttempt && native.depsGenerationBegin(options.depsRoot)) {
    logWarn(`[deps] Rolled back an unfinished dependency generation attempt (depsHash=${options.depsHash})`);
  }
  let repairAdmitted = false;
  try {
    let failed = 0;
    let firstFailure = null;
    let singleRepairEntries = [];
    if (native?.optimizeDependenciesBatch) {
      try {
        const results = native.optimizeDependenciesBatch(repairEntries, options.ionifyDir) ?? [];
        for (let index = 0; index < repairEntries.length; index++) {
          const result = results[index];
          if (result?.error) {
            failed += 1;
            firstFailure ??= result.error;
            singleRepairEntries.push(repairEntries[index]);
          }
        }
      } catch (err) {
        failed = repairEntries.length;
        singleRepairEntries = repairEntries.slice();
        logWarn(`[deps] WARN: Plan dependency coverage repair batch failed: ${String(err)}`);
      }
    } else {
      singleRepairEntries = repairEntries.slice();
    }
    if (singleRepairEntries.length > 0 && native?.optimizeDependency) {
      let singleFailures = 0;
      for (const entry of singleRepairEntries) {
        try {
          native.optimizeDependency(entry.entryPath, options.depsHash, false, true, options.ionifyDir);
        } catch (err) {
          singleFailures += 1;
          firstFailure = `${path30.basename(entry.entryPath)}: ${String(err)}`;
        }
      }
      failed = singleFailures;
    }
    const repairedEntryPaths = /* @__PURE__ */ new Set();
    const repairedPublications = readActivePublications(options.depsRoot);
    for (const publication of repairedPublications) {
      if (!publication.routeActive || !publication.entryPath) continue;
      repairedEntryPaths.add(canonicalFsPath(publication.entryPath));
    }
    const stillMissing = repairEntries.filter((entry) => !repairedEntryPaths.has(canonicalFsPath(entry.entryPath)));
    if (failed === 0 && stillMissing.length === 0) {
      await publishVerifiedDepsGeneration({
        rootDir: options.rootDir,
        depsRoot: options.depsRoot,
        depsHash: options.depsHash,
        resolvedEntries: options.resolvedEntries,
        allowedRoots: options.allowedRoots,
        config: options.config,
        runtimeDemands: dplDemand.runtimeDemands ?? void 0
      });
      repairAdmitted = true;
      logInfo(`[deps] Repaired ${repairEntries.length} plan dependency artifact(s) before canonical reroute`);
    } else {
      const failedLabel = failed > 0 ? `, failed=${failed}` : "";
      const sample = stillMissing.slice(0, 5).map((entry) => path30.basename(entry.entryPath)).join(", ");
      logWarn(
        `[deps] WARN: Plan dependency coverage repair incomplete (missing=${stillMissing.length}${failedLabel}${sample ? `, sample=${sample}` : ""}${firstFailure ? `, firstError=${firstFailure.slice(0, 300)}` : ""}); DBI will fail closed if raw deps remain`
      );
    }
  } finally {
    if (repairAttempt) native.depsGenerationEnd(options.depsRoot, repairAdmitted);
  }
}
function casTextFileMatchesHash(filePath, expectedHash, reads) {
  try {
    return hashStageText(reads, filePath) === expectedHash;
  } catch {
    return false;
  }
}
var dplGenerationAdmissionAuthority = {
  admitGeneration: (options) => publishVerifiedDepsGeneration({ ...options, config: options.config })
};
function computeBuildSlimmingSavedPercent(depsRoot, depsHash) {
  let entries = [];
  try {
    entries = fs28.readdirSync(depsRoot);
  } catch {
    return null;
  }
  let totalFull = 0;
  let totalSlim = 0;
  const slimFiles = entries.filter((name) => name.startsWith("vendor-pack.manual.") && name.endsWith(".slim.json"));
  for (const fileName of slimFiles) {
    const group = fileName.slice("vendor-pack.manual.".length, -".slim.json".length);
    if (!group) continue;
    const baseStatePath = path30.join(depsRoot, `vendor-pack.manual.${group}.json`);
    const slimStatePath = path30.join(depsRoot, fileName);
    if (!fs28.existsSync(baseStatePath) || !fs28.existsSync(slimStatePath)) continue;
    try {
      const base = JSON.parse(fs28.readFileSync(baseStatePath, "utf8"));
      const slim = JSON.parse(fs28.readFileSync(slimStatePath, "utf8"));
      if (!base || !slim) continue;
      if (base.depsHash !== depsHash || slim.depsHash !== depsHash) continue;
      if (base.status !== "ready" || slim.status !== "ready") continue;
      const fullShared = typeof base.sharedFileName === "string" ? base.sharedFileName : null;
      const slimShared = typeof slim.sharedFileName === "string" ? slim.sharedFileName : null;
      if (!fullShared || !slimShared) continue;
      const fullPath = path30.join(depsRoot, fullShared);
      const slimPath = path30.join(depsRoot, slimShared);
      if (!fs28.existsSync(fullPath) || !fs28.existsSync(slimPath)) continue;
      const fullBytes = fs28.statSync(fullPath).size;
      const slimBytes = fs28.statSync(slimPath).size;
      if (fullBytes > 0 && slimBytes > 0 && slimBytes <= fullBytes) {
        totalFull += fullBytes;
        totalSlim += slimBytes;
      }
    } catch {
    }
  }
  if (totalFull <= 0 || totalSlim <= 0) return null;
  const saved = totalFull - totalSlim;
  if (saved <= 0) return 0;
  return Math.round(saved * 100 / totalFull);
}
function computeBuildVendorPackRequestsSavedPercent(depsRoot, depsHash) {
  const indexPath = path30.join(depsRoot, "vendor-pack.v2.index.json");
  if (!fs28.existsSync(indexPath)) return null;
  try {
    const raw = JSON.parse(fs28.readFileSync(indexPath, "utf8"));
    if (!raw || raw.version !== 1 || raw.depsHash !== depsHash) return null;
    const fileMap = raw.fileNameToPackFile;
    if (!fileMap || typeof fileMap !== "object") return null;
    const memberFiles = Object.keys(fileMap).filter((k) => typeof k === "string" && k.endsWith(".js"));
    const baseline = memberFiles.length;
    if (baseline === 0) return null;
    const packFiles = /* @__PURE__ */ new Set();
    for (const fileName of memberFiles) {
      const packFile = fileMap[fileName];
      if (typeof packFile === "string" && packFile.endsWith(".js")) {
        packFiles.add(packFile);
      }
    }
    const chunkMap = raw.packFileToChunkFiles ?? null;
    const sharedMap = raw.packFileToSharedFile ?? null;
    const chunks = /* @__PURE__ */ new Set();
    for (const packFile of Array.from(packFiles)) {
      const list = chunkMap && typeof chunkMap === "object" ? chunkMap[packFile] : null;
      if (Array.isArray(list)) {
        for (const entry of list) {
          if (typeof entry === "string" && entry.endsWith(".js")) chunks.add(entry);
        }
      } else if (sharedMap && typeof sharedMap === "object") {
        const shared = sharedMap[packFile];
        if (typeof shared === "string" && shared.endsWith(".js")) chunks.add(shared);
      }
    }
    const withPack = packFiles.size + chunks.size;
    if (withPack <= 0) return null;
    const saved = baseline - withPack;
    if (saved <= 0) return 0;
    return Math.round(saved * 100 / baseline);
  } catch {
    return null;
  }
}
function dplArtifactRelativePath(depsRoot, artifactPath) {
  const absolute = path30.resolve(artifactPath);
  const relative = path30.relative(path30.resolve(depsRoot), absolute);
  if (!relative || path30.isAbsolute(relative) || relative === ".." || relative.startsWith(`..${path30.sep}`)) {
    return null;
  }
  return toPosixPath(relative);
}
function validateDplArtifactClosure(depsRoot, files) {
  const normalized = [];
  const seen = /* @__PURE__ */ new Set();
  for (const file of files) {
    const value = toPosixPath(String(file).trim());
    if (!value || seen.has(value)) continue;
    seen.add(value);
    normalized.push(value);
  }
  if (normalized.length === 0) return null;
  for (const file of normalized) {
    const relative = path30.normalize(file);
    if (path30.isAbsolute(relative) || relative === ".." || relative.startsWith(`..${path30.sep}`)) return null;
    if (!relative.endsWith(".js") || !fs28.existsSync(path30.join(depsRoot, relative))) return null;
  }
  return normalized;
}
function sameStringSet(left, right) {
  if (left.length !== right.length) return false;
  const leftSorted = Array.from(new Set(left)).sort();
  const rightSorted = Array.from(new Set(right)).sort();
  return leftSorted.length === rightSorted.length && leftSorted.every((value, index) => value === rightSorted[index]);
}
function resolveDplChunkedPackPublication(options) {
  const { depsRoot, requests, result } = options;
  const chunkGroupId = String(result.chunkGroup ?? result.chunk_group ?? "").trim();
  const chunkFiles = validateDplArtifactClosure(
    depsRoot,
    Array.isArray(result.chunkFiles) ? result.chunkFiles : Array.isArray(result.chunk_files) ? result.chunk_files : []
  );
  if (!chunkGroupId || !chunkFiles) return null;
  const publications = Array.isArray(result.entries) ? result.entries : [];
  if (publications.length !== requests.length) return null;
  const byEntryPath = /* @__PURE__ */ new Map();
  for (const publication of publications) {
    const entryPath = publication.entryPath ?? publication.entry_path;
    const outPath = publication.outPath ?? publication.out_path;
    if (typeof entryPath !== "string" || typeof outPath !== "string") return null;
    const key = canonicalFsPath(entryPath);
    const fileName = dplArtifactRelativePath(depsRoot, outPath);
    if (!fileName || !fileName.endsWith(".js") || !fs28.existsSync(path30.join(depsRoot, fileName))) return null;
    if (byEntryPath.has(key)) return null;
    byEntryPath.set(key, fileName);
  }
  const entries = [];
  const seenRequests = /* @__PURE__ */ new Set();
  for (const request of requests) {
    const key = canonicalFsPath(request.entryPath);
    if (seenRequests.has(key)) return null;
    seenRequests.add(key);
    const fileName = byEntryPath.get(key);
    if (!fileName) return null;
    entries.push({ ...request, entryPath: key, fileName });
  }
  if (seenRequests.size !== byEntryPath.size) return null;
  return {
    chunkGroupId,
    chunkFiles,
    sharedFileName: chunkFiles[0],
    entries
  };
}
function readDplChunkedPackPublication(options) {
  const { depsRoot, requests, nodeEnv } = options;
  const readActivePublications = native?.depsActivePublications;
  if (!readActivePublications) return null;
  let publications;
  try {
    publications = readActivePublications(depsRoot);
  } catch {
    return null;
  }
  const byEntryPath = /* @__PURE__ */ new Map();
  for (const publication of publications) {
    if (!publication.routeActive) continue;
    const key = canonicalFsPath(publication.entryPath);
    if (byEntryPath.has(key)) return null;
    byEntryPath.set(key, publication);
  }
  let chunkGroupId = null;
  let chunkFiles = null;
  const entries = [];
  const seenRequests = /* @__PURE__ */ new Set();
  for (const request of requests) {
    const key = canonicalFsPath(request.entryPath);
    if (seenRequests.has(key)) return null;
    seenRequests.add(key);
    const publication = byEntryPath.get(key);
    if (!publication) return null;
    const fileName = publication.outFile;
    if (!publication.chunkGroup || publication.outputVersion !== DEPS_OPTIMIZER_OUTPUT_VERSION || publication.nodeEnv.toLowerCase() !== nodeEnv.toLowerCase() || !fs28.existsSync(path30.join(depsRoot, fileName))) {
      return null;
    }
    const publicationChunkFiles = validateDplArtifactClosure(depsRoot, publication.chunkFiles);
    if (!publicationChunkFiles) return null;
    if (chunkGroupId === null) {
      chunkGroupId = publication.chunkGroup;
      chunkFiles = publicationChunkFiles;
    } else if (chunkGroupId !== publication.chunkGroup || !sameStringSet(chunkFiles ?? [], publicationChunkFiles)) {
      return null;
    }
    entries.push({ ...request, entryPath: key, fileName });
  }
  if (!chunkGroupId || !chunkFiles || entries.length !== requests.length) return null;
  return {
    chunkGroupId,
    chunkFiles,
    sharedFileName: chunkFiles[0],
    entries
  };
}
function normalizeManualPackGroup(raw) {
  const base = String(raw ?? "").trim().toLowerCase();
  if (!base) return null;
  const normalized = base.replace(/[^a-z0-9_-]+/g, "-").replace(/^-+/, "").replace(/-+$/, "");
  return normalized || null;
}
function normalizeMatchSubpath(subpath) {
  if (!subpath) return null;
  const cleaned = String(subpath).trim().replace(/^\.\//, "").replace(/^\/+/, "");
  if (!cleaned || cleaned === "." || cleaned === "index") return null;
  return cleaned;
}
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function compileManualPackMatchers(patterns) {
  const matchers = [];
  for (const rawPattern of patterns) {
    const pattern = String(rawPattern ?? "").trim();
    if (!pattern) continue;
    if (pattern.includes("*")) {
      const source = `^${escapeRegExp(pattern).replace(/\\\*/g, ".*")}$`;
      let re = null;
      try {
        re = new RegExp(source);
      } catch {
        re = null;
      }
      if (!re) continue;
      matchers.push({
        raw: pattern,
        test: (pkgName, subpath) => {
          const pkg = String(pkgName ?? "");
          if (re.test(pkg)) return true;
          const sp = normalizeMatchSubpath(subpath);
          if (!sp) return false;
          return re.test(`${pkg}/${sp}`);
        }
      });
      continue;
    }
    matchers.push({
      raw: pattern,
      test: (pkgName, subpath) => {
        const pkg = String(pkgName ?? "");
        if (pkg === pattern) return true;
        const sp = normalizeMatchSubpath(subpath);
        if (!sp) return false;
        return `${pkg}/${sp}` === pattern;
      }
    });
  }
  return matchers;
}
function compileManualPackDefs(vendorPacksManualRaw, optimizeExclude) {
  const defsByGroup = /* @__PURE__ */ new Map();
  const defs = [];
  for (const [rawGroup, rawPatterns] of Object.entries(vendorPacksManualRaw)) {
    const group = normalizeManualPackGroup(rawGroup);
    if (!group) continue;
    const patterns = Array.isArray(rawPatterns) ? rawPatterns : [];
    const matchers = compileManualPackMatchers(
      patterns.map((v) => String(v ?? "").trim()).filter(Boolean).filter((spec) => !optimizeExclude?.has(spec))
    );
    if (matchers.length === 0) continue;
    const existing = defsByGroup.get(group);
    if (existing) {
      existing.matchers.push(...matchers);
      continue;
    }
    const def = { group, matchers };
    defsByGroup.set(group, def);
    defs.push(def);
  }
  return defs;
}
function classifyManualPackGroup(defs, pkgName, subpath, optimizeExclude) {
  if (!pkgName) return null;
  const pkg = String(pkgName);
  const sp = normalizeMatchSubpath(subpath);
  if (optimizeExclude?.has(pkg)) return null;
  if (sp && optimizeExclude?.has(`${pkg}/${sp}`)) return null;
  for (const def of defs) {
    for (const matcher of def.matchers) {
      try {
        if (matcher.test(pkg, sp)) return def.group;
      } catch {
      }
    }
  }
  return null;
}
function formatDepLabel(pkgName, subpath) {
  const sp = normalizeMatchSubpath(subpath);
  return sp ? `${pkgName}/${sp}` : pkgName;
}
function loadDepUsageIndexFromDisk(depsRoot, depsHash) {
  const depUsagePath = path30.join(depsRoot, "deps-usage.v2.json");
  const legacyDepUsagePath = path30.join(depsRoot, "deps-usage.v1.json");
  const raw = readJsonFile2(depUsagePath) ?? readJsonFile2(legacyDepUsagePath);
  if (!raw || raw.version !== 1 && raw.version !== 2 || raw.depsHash !== depsHash) return null;
  const out = /* @__PURE__ */ new Map();
  const deps = raw.deps && typeof raw.deps === "object" ? raw.deps : {};
  for (const [fileName, value] of Object.entries(deps)) {
    const item = value;
    if (!item || typeof item !== "object") continue;
    if (typeof item.entryPath !== "string" || typeof item.packageName !== "string") continue;
    if (typeof item.packageVersion !== "string" || !Array.isArray(item.usedExports)) continue;
    const usedExports = item.usedExports.map((v) => typeof v === "string" ? v : "").filter(Boolean).slice().sort();
    const unique = [];
    for (const name of usedExports) {
      if (unique.length === 0 || unique[unique.length - 1] !== name) unique.push(name);
    }
    out.set(fileName, {
      fileName,
      entryPath: item.entryPath,
      packageName: item.packageName,
      packageVersion: item.packageVersion,
      moduleFormat: item.moduleFormat === "esm" || item.moduleFormat === "cjs" ? item.moduleFormat : "unknown",
      usedExports: unique,
      hasNamespace: item.hasNamespace === true,
      hasExportStar: item.hasExportStar === true,
      importerKeys: Array.isArray(item.importerKeys) ? item.importerKeys.map((v) => typeof v === "string" ? v : "").filter(Boolean) : [],
      entryRootKeys: Array.isArray(item.entryRootKeys) ? item.entryRootKeys.map((v) => typeof v === "string" ? v : "").filter(Boolean) : []
    });
  }
  return out;
}
function saveDepUsageIndexToDisk(depsRoot, depsHash, index) {
  const depUsagePath = path30.join(depsRoot, "deps-usage.v2.json");
  const depsObj = {};
  const keys = Array.from(index.keys()).sort();
  for (const fileName of keys) {
    const item = index.get(fileName);
    if (!item) continue;
    depsObj[fileName] = {
      entryPath: item.entryPath,
      packageName: item.packageName,
      packageVersion: item.packageVersion,
      moduleFormat: item.moduleFormat ?? "unknown",
      usedExports: item.usedExports.slice(),
      hasNamespace: item.hasNamespace,
      hasExportStar: item.hasExportStar,
      importerKeys: Array.isArray(item.importerKeys) ? item.importerKeys.slice() : [],
      entryRootKeys: Array.isArray(item.entryRootKeys) ? item.entryRootKeys.slice() : []
    };
  }
  writeJsonFile2(depUsagePath, {
    version: 2,
    depsHash,
    updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    deps: depsObj
  });
}
function depUsageDemandByEntryPath(index) {
  const out = /* @__PURE__ */ new Map();
  if (!index) return out;
  for (const usage of index.values()) {
    if (!usage) continue;
    if (usage.hasNamespace || usage.hasExportStar) continue;
    if (!Array.isArray(usage.usedExports) || usage.usedExports.length === 0) continue;
    const demand = Array.from(new Set(usage.usedExports.map((value) => typeof value === "string" ? value.trim() : "").filter(Boolean))).sort();
    if (demand.length > 0) out.set(canonicalFsPath(usage.entryPath), demand);
  }
  return out;
}
var dplUsageDemandMemo = null;
function coldCanonicalGraphRecords(coldDerivation, depStops, workspaceRoot) {
  const depStopById = /* @__PURE__ */ new Map();
  for (const s of depStops) {
    if (!s.artifactHash) continue;
    const depId = toWsModuleId(canonicalFsPath(s.entryPath), workspaceRoot);
    if (depId) depStopById.set(depId, s.artifactHash);
  }
  const appIds = new Set(coldDerivation.appRecords.map((r) => r.id));
  const depLeafRecords = [];
  const emittedLeaf = /* @__PURE__ */ new Set();
  for (const rec of coldDerivation.appRecords) {
    for (const edge of [...rec.deps ?? [], ...rec.dynamicDeps ?? []]) {
      if (emittedLeaf.has(edge) || appIds.has(edge)) continue;
      const artifactHash = depStopById.get(edge);
      if (artifactHash) {
        emittedLeaf.add(edge);
        depLeafRecords.push({ id: edge, hash: artifactHash, deps: [], dynamicDeps: [], runtimeLinks: [], kind: "dep" });
        continue;
      }
      const edgeAbs = edge.startsWith(WS_MODULE_PREFIX) ? fromWsModuleId(edge, workspaceRoot) : null;
      if (!edgeAbs || !fs28.existsSync(edgeAbs)) continue;
      const ext = path30.extname(edgeAbs).toLowerCase();
      const isCss = ext === ".css" || ext === ".scss" || ext === ".sass" || ext === ".less";
      emittedLeaf.add(edge);
      depLeafRecords.push({
        id: edge,
        hash: getCacheKey(fs28.readFileSync(edgeAbs)),
        deps: [],
        dynamicDeps: [],
        runtimeLinks: [],
        kind: isCss ? "css" : "asset"
      });
    }
  }
  return [...coldDerivation.appRecords, ...depLeafRecords];
}
var __c3ColdPumpDemand = null;
function runCanonicalColdDerivation(opts) {
  const { entryPaths, workspaceRoot, externalSpecifiers, context } = opts;
  if (!native?.canonicalSchedulerBegin || !native.canonicalSchedulerNextWave || !native.canonicalSchedulerAck || !native.canonicalSchedulerEnd) {
    throw new Error("[C3-c] canonical scheduler unavailable; cannot run cold derivation (fail-closed)");
  }
  const materializeCtx = {
    casRoot: context.casRoot,
    configHash: context.configHash,
    defineHash: context.defineHash,
    defineRecipe: context.defineRecipe
  };
  const schedId = native.canonicalSchedulerBegin(
    entryPaths,
    workspaceRoot,
    externalSpecifiers.length ? Array.from(externalSpecifiers) : null,
    context.defineRecipe?.replacements ?? [],
    context.defineRecipe?.importMetaEnvLiteral ?? void 0,
    opts.parserMode ?? "hybrid",
    // Phase A runs BEFORE DPL publication: no depStops yet. ResolveKind bounds the
    // frontier (Fact A); dep-leaf artifact identity (Fact B) is joined in Phase C.
    []
  );
  const appRecords = [];
  const depBoundaryTargets = /* @__PURE__ */ new Set();
  const dplDemand = [];
  let moduleCount = 0;
  let waves = 0;
  let peakWaveMaterialBytes = 0;
  const equivPath = process.env.IONIFY_C3_EQUIV;
  const equivDemands = equivPath ? {} : null;
  const equivDepSpecifiers = {};
  try {
    for (; ; ) {
      const wave = native.canonicalSchedulerNextWave(schedId);
      if (wave.length === 0) break;
      waves += 1;
      let waveMaterialBytes = 0;
      let ok = true;
      for (const g of wave) {
        try {
          materializeCanonicalGeneration(
            { sourceHash: g.sourceHash, codeA: g.codeA, mapA: g.mapA ?? null, codeB: g.codeB, modulePath: g.record?.id ?? null, defineFired: g.defineFired },
            materializeCtx
          );
        } catch {
          ok = false;
          break;
        }
        waveMaterialBytes += Buffer.byteLength(g.codeA, "utf8") + Buffer.byteLength(g.mapA ?? "", "utf8") + Buffer.byteLength(g.codeB, "utf8");
        appRecords.push(g.record);
        for (const t of g.depBoundaryTargets ?? []) depBoundaryTargets.add(t);
        const depSpecSet = new Set(g.depSpecifiers ?? []);
        let importerPath;
        try {
          importerPath = fs28.realpathSync.native(g.filePath);
        } catch {
          importerPath = g.filePath;
        }
        if (equivDemands) {
          equivDemands[importerPath] = (g.demands ?? []).map((d) => ({
            specifier: d.specifier,
            usedExports: [...d.usedExports ?? []].sort(),
            hasNamespace: !!d.hasNamespace,
            hasExportStar: !!d.hasExportStar,
            isDynamic: !!d.isDynamic
          }));
          equivDepSpecifiers[importerPath] = [...g.depSpecifiers ?? []];
        }
        for (const d of g.demands ?? []) {
          if (depSpecSet.has(d.specifier)) {
            dplDemand.push({
              importerPath,
              specifier: d.specifier,
              usedExports: [...d.usedExports ?? []],
              hasNamespace: !!d.hasNamespace,
              hasExportStar: !!d.hasExportStar,
              isDynamic: !!d.isDynamic
            });
          }
        }
        moduleCount += 1;
      }
      if (waveMaterialBytes > peakWaveMaterialBytes) peakWaveMaterialBytes = waveMaterialBytes;
      native.canonicalSchedulerAck(schedId, ok);
      if (!ok) {
        throw new Error("[C3-c] canonical materialization failed; build fails closed");
      }
    }
  } finally {
    try {
      native.canonicalSchedulerEnd(schedId);
    } catch {
    }
  }
  if (equivPath && equivDemands) {
    try {
      fs28.writeFileSync(
        equivPath,
        JSON.stringify(
          {
            source: "cold-canonical-derivation",
            workspaceRoot,
            entries: entryPaths.length,
            entryPaths,
            moduleCount,
            waves,
            schedulerDemands: equivDemands,
            schedulerDepSpecifiers: equivDepSpecifiers
          },
          null,
          2
        )
      );
    } catch (e) {
      try {
        fs28.writeFileSync(equivPath, `ERROR ${String(e)}
`);
      } catch {
      }
    }
  }
  return { moduleCount, waves, peakWaveMaterialBytes, appRecords, depBoundaryTargets, dplDemand };
}
async function scanDplUsageDemand(options) {
  const memoKey = `${options.depsHash}
${path30.resolve(options.rootDir)}`;
  if (dplUsageDemandMemo && dplUsageDemandMemo.key === memoKey) return dplUsageDemandMemo.value;
  const result = await scanDplUsageDemandUncached(options);
  dplUsageDemandMemo = { key: memoKey, value: result };
  return result;
}
async function scanDplUsageDemandUncached(options) {
  const usageEntries = await resolveUsageEntries(options.rootDir, options.resolvedEntries);
  if (usageEntries.length === 0 || !native?.resolveModule) {
    const cached = loadDepUsageIndexFromDisk(options.depsRoot, options.depsHash);
    return {
      index: cached,
      demandByEntryPath: depUsageDemandByEntryPath(cached),
      runtimeDemands: usageEntries.length === 0 ? [] : null
    };
  }
  try {
    const manifestIndex = loadDepsManifestIndex(options.depsRoot);
    const canonicalFileNames = buildCanonicalDepFileNameIndex(
      Array.from(manifestIndex, ([fileName, entry]) => ({ fileName, entryPath: entry.entryPath }))
    );
    const coldPump = __c3ColdPumpDemand && __c3ColdPumpDemand.rootDir === options.rootDir && __c3ColdPumpDemand.depsHash === options.depsHash ? __c3ColdPumpDemand : null;
    if (coldPump) {
      const pumpUsage = usageIndexFromRuntimeDemands(
        coldPump.demands,
        options.rootDir,
        coldPump.entryRoots
      );
      const index2 = canonicalizeDepUsageIndex(pumpUsage, canonicalFileNames);
      saveDepUsageIndexToDisk(options.depsRoot, options.depsHash, index2);
      logInfo(`[C3-c] Phase B DPL demand authority: Parser(B)+Resolver (deps=${index2.size}, demands=${coldPump.demands.length}) \u2014 source scanner retired`);
      return {
        index: index2,
        demandByEntryPath: depUsageDemandByEntryPath(index2),
        runtimeDemands: coldPump.demands
      };
    }
    const scanned = await scanDepUsageFacts({
      rootDir: options.rootDir,
      entries: usageEntries,
      allowedRoots: options.allowedRoots
    });
    const index = canonicalizeDepUsageIndex(
      scanned.usage,
      canonicalFileNames
    );
    saveDepUsageIndexToDisk(options.depsRoot, options.depsHash, index);
    return {
      index,
      demandByEntryPath: depUsageDemandByEntryPath(index),
      runtimeDemands: scanned.runtimeDemands
    };
  } catch (err) {
    logWarn(`[deps] WARN: DPL usage demand scan failed; using complete dep artifacts (${String(err)})`);
    const cached = loadDepUsageIndexFromDisk(options.depsRoot, options.depsHash);
    return { index: cached, demandByEntryPath: /* @__PURE__ */ new Map(), runtimeDemands: null };
  }
}
function withDplUsageDemand(entryPath, depsHash, demandByEntryPath) {
  const usedExports = demandByEntryPath?.get(canonicalFsPath(entryPath));
  return usedExports && usedExports.length > 0 ? { entryPath, depsHash, usedExports: usedExports.slice() } : { entryPath, depsHash };
}
async function resolveUsageEntries(rootDir, resolvedEntries) {
  const usageEntries = [];
  if (Array.isArray(resolvedEntries) && resolvedEntries.length > 0) {
    usageEntries.push(...resolvedEntries);
    return usageEntries;
  }
  for (const candidate of [
    path30.join(rootDir, "src", "main.tsx"),
    path30.join(rootDir, "src", "main.ts"),
    path30.join(rootDir, "src", "index.tsx"),
    path30.join(rootDir, "src", "index.ts")
  ]) {
    if (fs28.existsSync(candidate)) usageEntries.push(candidate);
  }
  return usageEntries;
}
function isReadyManualPackState(raw, depsRoot, depsHash, group) {
  if (!raw || typeof raw !== "object") return false;
  if (raw.version !== 1 || raw.depsHash !== depsHash || raw.group !== group) return false;
  if (raw.outputVersion !== DEPS_OPTIMIZER_OUTPUT_VERSION) return false;
  if (raw.status !== "ready") return false;
  if (typeof raw.chunkGroupId !== "string" || raw.chunkGroupId.length === 0) return false;
  if (typeof raw.sharedFileName !== "string" || raw.sharedFileName.length === 0) return false;
  if (!Array.isArray(raw.entries) || raw.entries.length === 0) return false;
  if (!fs28.existsSync(path30.join(depsRoot, raw.sharedFileName))) return false;
  return raw.entries.every((e) => e?.fileName && fs28.existsSync(path30.join(depsRoot, String(e.fileName))));
}
function isReadyManualSlimState(raw, depsRoot, depsHash, group) {
  if (!raw || typeof raw !== "object") return false;
  if (raw.version !== 1 || raw.depsHash !== depsHash || raw.group !== group) return false;
  if (raw.outputVersion !== DEPS_OPTIMIZER_OUTPUT_VERSION) return false;
  if (raw.status !== "ready") return false;
  if (typeof raw.chunkGroupId !== "string" || raw.chunkGroupId.length === 0) return false;
  if (typeof raw.sharedFileName !== "string" || raw.sharedFileName.length === 0) return false;
  if (!Array.isArray(raw.entries) || raw.entries.length === 0) return false;
  if (!fs28.existsSync(path30.join(depsRoot, raw.sharedFileName))) return false;
  return raw.entries.every((e) => e?.wrapperFileName && fs28.existsSync(path30.join(depsRoot, String(e.wrapperFileName))));
}
async function prepareProductionAutoCorePack(options) {
  const profileStart = Date.now();
  const { rootDir, ionifyDir, depsHash, depsRoot, config } = options;
  const optimizeDeps = config?.optimizeDeps ?? {};
  const vendorPacksRaw = optimizeDeps.vendorPacks ?? false;
  if (vendorPacksRaw !== "auto") return { enabled: false, didWork: false };
  const depsSourcemapEnabled = optimizeDeps.sourcemap === true;
  const depsBundleEsmEnabled = optimizeDeps.bundleEsm !== false;
  const depsSharedChunksRaw = optimizeDeps.sharedChunks;
  const depsSharedChunksMode = depsSharedChunksRaw === void 0 || depsSharedChunksRaw === "auto" ? "auto" : depsSharedChunksRaw === true ? "1" : depsSharedChunksRaw === false ? "0" : String(depsSharedChunksRaw);
  const depsSharedChunksEnabled = depsSharedChunksMode !== "0";
  const autoEnabled = depsSharedChunksEnabled && !!native?.optimizeDependenciesChunked && !depsSourcemapEnabled && depsBundleEsmEnabled;
  if (!autoEnabled) {
    const reasons = [];
    if (!depsSharedChunksEnabled) reasons.push("sharedChunks=0");
    if (depsSourcemapEnabled) reasons.push("sourcemap=1");
    if (!depsBundleEsmEnabled) reasons.push("bundleEsm=0");
    if (!native?.optimizeDependenciesChunked) reasons.push("nativeChunked=0");
    return { enabled: true, didWork: false, reasons };
  }
  const optimizeExclude = Array.isArray(optimizeDeps.exclude) ? new Set(optimizeDeps.exclude.map((s) => String(s))) : null;
  const pkgJson = readProjectPackageJson2(rootDir);
  const vendorSpecifiers = detectVendorSpecifiers(pkgJson).map((s) => String(s ?? "").trim()).filter(Boolean).filter((s) => !optimizeExclude?.has(s));
  if (!native?.resolveModule) {
    logWarn("[deps] vendorPacks:auto enabled but native.resolveModule is unavailable; skipping production pack prep.");
    return { enabled: true, didWork: false };
  }
  const requests = [];
  const seen = /* @__PURE__ */ new Set();
  const requestResolutionStart = Date.now();
  const resolveVendor = vendorResolverFor(rootDir, pkgJson, vendorSpecifiers);
  for (const spec of vendorSpecifiers) {
    try {
      const resolved = resolveVendor(spec)?.raw;
      const kind = resolved?.kind;
      if (!kind || kind === "Builtin" || kind === "Virtual" || kind === "NotFound") continue;
      const fsPath = resolved?.fsPath ?? resolved?.fs_path ?? null;
      if (!fsPath || typeof fsPath !== "string") continue;
      if (!fsPath.includes("node_modules")) continue;
      if (!isOptimizableDepEntryPath(fsPath)) continue;
      const canonicalEntryPath = canonicalFsPath(fsPath);
      if (seen.has(canonicalEntryPath)) continue;
      seen.add(canonicalEntryPath);
      requests.push({ entryPath: canonicalEntryPath, packageLabel: spec });
    } catch (err) {
      if (err instanceof VendorRequestError) throw err;
    }
  }
  logBuildProfile("productionAutoPackRequestResolution", requestResolutionStart);
  if (requests.length <= 1) return { enabled: true, didWork: false };
  requests.sort((a, b) => a.packageLabel.localeCompare(b.packageLabel));
  const statePath = path30.join(depsRoot, "vendor-pack.feature.core.json");
  const currentNodeEnv = process.env.NODE_ENV ?? "development";
  const activePublicationStart = Date.now();
  const activePublication = readDplChunkedPackPublication({
    depsRoot,
    requests,
    nodeEnv: currentNodeEnv
  });
  logBuildProfile("productionAutoPackDplPublicationRead", activePublicationStart);
  const routingIndexStart = Date.now();
  const vendorPackV2 = new VendorPackV2IndexManager({
    depsRoot,
    depsHash,
    outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
    allowPackFilePrefix: "vendor-pack.feature.",
    log: { info: logInfo, warn: logWarn }
  });
  vendorPackV2.loadFromDisk();
  logBuildProfile("productionAutoPackRoutingIndexRead", routingIndexStart);
  if (activePublication) {
    const publicationAdmissionStart = Date.now();
    writeJsonFile2(statePath, {
      version: 1,
      depsHash,
      outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
      nodeEnv: process.env.NODE_ENV,
      group: "core",
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      status: "ready",
      chunkGroupId: activePublication.chunkGroupId,
      sharedFileName: activePublication.sharedFileName,
      entries: activePublication.entries
    });
    const pack = vendorPackV2.ensurePackModuleFromEntries({
      label: "feature/core",
      packFileName: `vendor-pack.feature.core.${activePublication.chunkGroupId}.js`,
      sharedFileName: activePublication.sharedFileName,
      chunkFiles: activePublication.chunkFiles,
      entries: activePublication.entries,
      prunePackPrefix: "vendor-pack.feature.core."
    });
    logBuildProfile("productionAutoPackPublicationAdmission", publicationAdmissionStart);
    logBuildProfile("productionAutoPackTotal", profileStart);
    if (!pack) {
      vendorPackV2.prunePackPrefix("vendor-pack.feature.core.");
      writeJsonFile2(statePath, {
        version: 1,
        depsHash,
        outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
        nodeEnv: currentNodeEnv,
        group: "core",
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        status: "failed",
        chunkGroupId: activePublication.chunkGroupId,
        sharedFileName: activePublication.sharedFileName,
        entries: activePublication.entries,
        error: "DPL chunked publication could not prove a pack-compatible export ABI"
      });
      return { enabled: true, didWork: false, reasons: ["core-pack-abi-unproven"] };
    }
    return { enabled: true, didWork: false };
  }
  writeJsonFile2(statePath, {
    version: 1,
    depsHash,
    outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
    nodeEnv: currentNodeEnv,
    group: "core",
    updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    status: "building",
    chunkGroupId: null,
    sharedFileName: null,
    entries: []
  });
  let didWork = false;
  let attemptedPublication = null;
  try {
    const chunked = native?.optimizeDependenciesChunked;
    if (!chunked) throw new Error("native.optimizeDependenciesChunked is not available");
    didWork = true;
    const result = chunked(requests.map((entry) => ({ entryPath: entry.entryPath, depsHash })), ionifyDir, "exact");
    attemptedPublication = resolveDplChunkedPackPublication({ depsRoot, requests, result });
    if (!attemptedPublication) {
      throwIfVendorMembershipSplit(depsRoot, requests);
      throw new Error("DPL chunked optimizer returned an incomplete publication closure");
    }
    const active = readDplChunkedPackPublication({ depsRoot, requests, nodeEnv: currentNodeEnv });
    if (!active || active.chunkGroupId !== attemptedPublication.chunkGroupId || !sameStringSet(active.chunkFiles, attemptedPublication.chunkFiles) || active.entries.some((entry, index) => entry.fileName !== attemptedPublication.entries[index]?.fileName)) {
      throwIfVendorMembershipSplit(depsRoot, requests);
      throw new Error("DPL active publication does not select the optimizer-returned chunked closure");
    }
    attemptedPublication = active;
    writeJsonFile2(statePath, {
      version: 1,
      depsHash,
      outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
      nodeEnv: currentNodeEnv,
      group: "core",
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      status: "ready",
      chunkGroupId: active.chunkGroupId,
      sharedFileName: active.sharedFileName,
      entries: active.entries
    });
    const pack = vendorPackV2.ensurePackModuleFromEntries({
      label: "feature/core",
      packFileName: `vendor-pack.feature.core.${active.chunkGroupId}.js`,
      sharedFileName: active.sharedFileName,
      chunkFiles: active.chunkFiles,
      entries: active.entries,
      prunePackPrefix: "vendor-pack.feature.core."
    });
    if (!pack) throw new Error("DPL chunked publication could not prove a pack-compatible export ABI");
  } catch (err) {
    vendorPackV2.prunePackPrefix("vendor-pack.feature.core.");
    writeJsonFile2(statePath, {
      version: 1,
      depsHash,
      outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
      nodeEnv: currentNodeEnv,
      group: "core",
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      status: "failed",
      chunkGroupId: attemptedPublication?.chunkGroupId ?? null,
      sharedFileName: attemptedPublication?.sharedFileName ?? null,
      entries: attemptedPublication?.entries ?? [],
      error: String(err)
    });
    if (err instanceof VendorPackMembershipError) throw err;
    logWarn(`[deps] WARN: Auto core production pack build failed: ${String(err)}`);
  }
  logBuildProfile("productionAutoPackTotal", profileStart);
  return { enabled: true, didWork };
}
async function prepareProductionManualPacks(options) {
  const { rootDir, ionifyDir, depsHash, depsRoot, config, resolvedEntries, allowedRoots, depsManifestIndex } = options;
  const optimizeDeps = config?.optimizeDeps ?? {};
  const vendorPacksRaw = optimizeDeps.vendorPacks ?? false;
  const vendorPacksManualRaw = vendorPacksRaw && typeof vendorPacksRaw === "object" && !Array.isArray(vendorPacksRaw) && vendorPacksRaw !== true ? vendorPacksRaw : null;
  if (!vendorPacksManualRaw) return { enabled: false, didWork: false };
  const depsSourcemapEnabled = optimizeDeps.sourcemap === true;
  const depsBundleEsmEnabled = optimizeDeps.bundleEsm !== false;
  const depsSharedChunksRaw = optimizeDeps.sharedChunks;
  const depsSharedChunksMode = depsSharedChunksRaw === void 0 || depsSharedChunksRaw === "auto" ? "auto" : depsSharedChunksRaw === true ? "1" : depsSharedChunksRaw === false ? "0" : String(depsSharedChunksRaw);
  const depsSharedChunksEnabled = depsSharedChunksMode !== "0";
  const manualPacksEnabled = depsSharedChunksEnabled && !!native?.optimizeDependenciesChunked && !depsSourcemapEnabled && depsBundleEsmEnabled;
  if (!manualPacksEnabled) {
    const reasons = [];
    if (!depsSharedChunksEnabled) reasons.push("sharedChunks=0");
    if (depsSourcemapEnabled) reasons.push("sourcemap=1");
    if (!depsBundleEsmEnabled) reasons.push("bundleEsm=0");
    if (!native?.optimizeDependenciesChunked) reasons.push("nativeChunked=0");
    return { enabled: true, didWork: false, reasons };
  }
  const packSlimmingRaw = optimizeDeps.packSlimming ?? "auto";
  const packSlimmingEnabled = packSlimmingRaw === true || packSlimmingRaw === "auto" || packSlimmingRaw === void 0;
  const optimizeExclude = Array.isArray(optimizeDeps.exclude) ? new Set(optimizeDeps.exclude.map((s) => String(s))) : null;
  const defs = compileManualPackDefs(vendorPacksManualRaw, optimizeExclude);
  if (defs.length === 0) return { enabled: false, didWork: false };
  const vendorPackMaxBytes = typeof optimizeDeps.vendorPackMaxBytes === "number" && optimizeDeps.vendorPackMaxBytes > 0 ? Math.floor(optimizeDeps.vendorPackMaxBytes) : 600 * 1024;
  const vendorPackMaxMembers = typeof optimizeDeps.vendorPackMaxMembers === "number" && optimizeDeps.vendorPackMaxMembers > 0 ? Math.floor(optimizeDeps.vendorPackMaxMembers) : 25;
  const vendorPackV2 = new VendorPackV2IndexManager({
    depsRoot,
    depsHash,
    outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
    allowPackFilePrefix: "vendor-pack.manual.",
    log: { info: logInfo, warn: logWarn }
  });
  vendorPackV2.loadFromDisk();
  const depsManifestCanonicalFileNames = buildCanonicalDepFileNameIndex(
    Array.from(depsManifestIndex, ([fileName, entry]) => ({ fileName, entryPath: entry.entryPath }))
  );
  const usageEntries = await resolveUsageEntries(rootDir, resolvedEntries);
  let depUsageIndex = loadDepUsageIndexFromDisk(depsRoot, depsHash);
  if (!native?.resolveModule) {
    if (!depUsageIndex) {
      logWarn(
        "[deps] vendorPacks manual enabled but native.resolveModule is unavailable; skipping production pack prep."
      );
      return { enabled: true, didWork: false };
    }
  } else if (usageEntries.length === 0) {
    if (!depUsageIndex) {
      logWarn("[deps] vendorPacks manual enabled but no entry files were detected; skipping production pack prep.");
      return { enabled: true, didWork: false };
    }
  } else {
    try {
      const index = canonicalizeDepUsageIndex(
        await scanDepUsage({ rootDir, entries: usageEntries, allowedRoots }),
        depsManifestCanonicalFileNames
      );
      depUsageIndex = index;
      saveDepUsageIndexToDisk(depsRoot, depsHash, index);
    } catch (err) {
      logWarn(`[deps] WARN: Usage scan failed during production pack prep: ${String(err)}`);
      if (!depUsageIndex) {
        return { enabled: true, didWork: false };
      }
    }
  }
  if (!depUsageIndex) return { enabled: true, didWork: false };
  depUsageIndex = canonicalizeDepUsageIndex(depUsageIndex, depsManifestCanonicalFileNames);
  const manualObserved = /* @__PURE__ */ new Map();
  for (const def of defs) manualObserved.set(def.group, /* @__PURE__ */ new Map());
  for (const usage of depUsageIndex.values()) {
    if (!usage.fileName || !usage.entryPath || !usage.packageName) continue;
    const reg = getDepEntry(usage.fileName);
    const computedSubpath = computeSubpathFromEntryPath(usage.entryPath);
    const subpath = typeof reg?.subpath === "string" ? reg.subpath : computedSubpath ? computedSubpath : null;
    const group = classifyManualPackGroup(defs, usage.packageName, subpath, optimizeExclude);
    if (!group) continue;
    const groupMap = manualObserved.get(group);
    if (!groupMap) continue;
    if (!fs28.existsSync(usage.entryPath)) continue;
    const fileName = canonicalizeDepFileName(usage.fileName, usage.entryPath, depsManifestCanonicalFileNames);
    groupMap.set(fileName, {
      entryPath: usage.entryPath,
      fileName,
      packageLabel: formatDepLabel(usage.packageName, subpath)
    });
  }
  const planManualPackEntries = (group) => {
    const entries = reconcilePackEntries(
      Array.from(manualObserved.get(group)?.values() ?? []),
      (fileName, entryPath) => canonicalizeDepFileName(fileName, entryPath, depsManifestCanonicalFileNames)
    );
    const selected = [];
    const seen = /* @__PURE__ */ new Set();
    let totalBytes = 0;
    for (const entry of entries) {
      if (selected.length >= vendorPackMaxMembers) break;
      if (seen.has(entry.fileName)) continue;
      if (!entry.entryPath || !fs28.existsSync(entry.entryPath)) continue;
      const sizeBytes = depsManifestIndex.get(entry.fileName)?.sizeBytes ?? 0;
      if (totalBytes + sizeBytes > vendorPackMaxBytes) continue;
      seen.add(entry.fileName);
      totalBytes += sizeBytes;
      selected.push(entry);
    }
    return selected;
  };
  const manualPackStatePathFor = (group) => path30.join(depsRoot, `vendor-pack.manual.${group}.json`);
  const manualPackSlimStatePathFor = (group) => path30.join(depsRoot, `vendor-pack.manual.${group}.slim.json`);
  let didWork = false;
  const chunked = native?.optimizeDependenciesChunked;
  const formationOrder = [...defs].sort((a, b) => a.group < b.group ? -1 : a.group > b.group ? 1 : 0);
  for (const def of formationOrder) {
    const group = def.group;
    const entries = planManualPackEntries(group);
    if (entries.length === 0) continue;
    const plannedChunkGroupId = computeChunkGroupIdFromStableIds(entries.map((e) => e.fileName));
    const plannedSharedFileName = `shared.${plannedChunkGroupId}.js`;
    const statePath = manualPackStatePathFor(group);
    const existing = readJsonFile2(statePath);
    const isCached = isReadyManualPackState(existing, depsRoot, depsHash, group);
    const sharedOk = isCached && existing.entries.every(
      (entry) => entry?.entryPath && canonicalizeDepFileName(entry.fileName, entry.entryPath, depsManifestCanonicalFileNames) === entry.fileName
    ) && existing.sharedFileName === plannedSharedFileName && fs28.existsSync(path30.join(depsRoot, plannedSharedFileName));
    let baseState = null;
    if (sharedOk) {
      baseState = existing;
    } else {
      didWork = true;
      writeJsonFile2(statePath, {
        version: 1,
        depsHash,
        outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
        group,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        status: "building",
        chunkGroupId: plannedChunkGroupId,
        sharedFileName: plannedSharedFileName,
        entries
      });
      try {
        if (!chunked) throw new Error("native.optimizeDependenciesChunked is not available");
        const result = chunked(entries.map((e) => ({ entryPath: e.entryPath, depsHash })), ionifyDir, "exact");
        const groupId = result?.chunk_group ?? result?.chunkGroup ?? plannedChunkGroupId;
        const resolvedEntries2 = resolveChunkedPackEntries(
          entries,
          Array.isArray(result?.entries) ? result.entries.map((item) => ({
            entryPath: item?.entry_path ?? item?.entryPath ?? null,
            outPath: item?.out_path ?? item?.outPath ?? null
          })) : []
        );
        const sharedFileName = `shared.${groupId}.js`;
        const sharedOut = path30.join(depsRoot, sharedFileName);
        const ok = fs28.existsSync(sharedOut) && resolvedEntries2.every((entry) => fs28.existsSync(path30.join(depsRoot, entry.fileName)));
        if (!ok) throw new Error("Manual pack optimizer did not produce expected outputs");
        const readyState = {
          version: 1,
          depsHash,
          outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
          group,
          updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
          status: "ready",
          chunkGroupId: groupId,
          sharedFileName,
          entries: resolvedEntries2
        };
        writeJsonFile2(statePath, readyState);
        baseState = readyState;
      } catch (err) {
        writeJsonFile2(statePath, {
          version: 1,
          depsHash,
          outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
          group,
          updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
          status: "failed",
          chunkGroupId: plannedChunkGroupId,
          sharedFileName: plannedSharedFileName,
          entries,
          error: String(err)
        });
        logWarn(`[deps] WARN: Manual production pack build failed (${group}): ${String(err)}`);
      }
    }
    if (!isReadyManualPackState(baseState, depsRoot, depsHash, group)) continue;
    const baseEntries = Array.isArray(baseState.entries) ? baseState.entries : [];
    if (baseEntries.length === 0) continue;
    if (packSlimmingEnabled && group !== "core") {
      const usedByBase = /* @__PURE__ */ new Map();
      for (const entry of baseEntries) {
        const u = depUsageIndex.get(entry.fileName);
        if (!u) continue;
        if (u.hasNamespace || u.hasExportStar) continue;
        if (!Array.isArray(u.usedExports) || u.usedExports.length === 0) continue;
        usedByBase.set(entry.fileName, u.usedExports.slice());
      }
      if (usedByBase.size > 0) {
        const slimPath = manualPackSlimStatePathFor(group);
        const existingSlim = readJsonFile2(slimPath);
        if (isReadyManualSlimState(existingSlim, depsRoot, depsHash, group) && existingSlim.entries.every(
          (entry) => entry?.entryPath && canonicalizeDepFileName(entry.baseFileName, entry.entryPath, depsManifestCanonicalFileNames) === entry.baseFileName
        )) {
          const sharedPath = path30.join(depsRoot, existingSlim.sharedFileName);
          const byBase = new Map(existingSlim.entries.map((e) => [e.baseFileName, e]));
          const baseSet = new Set(baseEntries.map((e) => e.fileName));
          const inputsMatch = fs28.existsSync(sharedPath) && existingSlim.entries.every((e) => baseSet.has(e.baseFileName)) && baseEntries.every((base) => {
            const entry = byBase.get(base.fileName);
            if (!entry) return false;
            if (entry.entryPath !== base.entryPath) return false;
            if (!fs28.existsSync(path30.join(depsRoot, entry.wrapperFileName))) return false;
            const expected = (usedByBase.get(base.fileName) ?? []).slice().sort();
            const actual = Array.isArray(entry.usedExports) ? entry.usedExports.slice().sort() : [];
            if (expected.length !== actual.length) return false;
            for (let i = 0; i < expected.length; i++) {
              if (expected[i] !== actual[i]) return false;
            }
            return true;
          });
          if (inputsMatch) {
            const ok = vendorPackV2.ensurePackModuleFromWrappers({
              label: `manual/${group}/slim`,
              packFileName: `vendor-pack.manual.${group}.${existingSlim.chunkGroupId}.js`,
              sharedFileName: existingSlim.sharedFileName,
              members: existingSlim.entries.map((e) => ({
                baseFileName: e.baseFileName,
                wrapperFileName: e.wrapperFileName,
                packageLabel: e.packageLabel
              })),
              prunePackPrefix: `vendor-pack.manual.${group}.`
            });
            if (ok) continue;
          }
        }
        didWork = true;
        writeJsonFile2(slimPath, {
          version: 1,
          depsHash,
          outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
          group,
          updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
          status: "building",
          chunkGroupId: null,
          sharedFileName: null,
          entries: baseEntries.map((e) => ({
            baseFileName: e.fileName,
            wrapperFileName: e.fileName,
            entryPath: e.entryPath,
            packageLabel: e.packageLabel,
            usedExports: usedByBase.get(e.fileName) ?? []
          }))
        });
        try {
          if (!chunked) throw new Error("native.optimizeDependenciesChunked is not available");
          const result = chunked(
            baseEntries.map((e) => {
              const usedExports = usedByBase.get(e.fileName);
              return usedExports && usedExports.length > 0 ? { entryPath: e.entryPath, depsHash, usedExports } : { entryPath: e.entryPath, depsHash };
            }),
            ionifyDir,
            "exact"
          );
          const groupId = result?.chunk_group ?? result?.chunkGroup ?? null;
          if (!groupId || typeof groupId !== "string") throw new Error("Missing chunkGroupId");
          const sharedFileName = `shared.${groupId}.js`;
          const sharedOut = path30.join(depsRoot, sharedFileName);
          if (!fs28.existsSync(sharedOut)) throw new Error("Slim shared chunk not found on disk");
          const resultsArr = Array.isArray(result?.entries) ? result.entries : [];
          const outByEntryPath = /* @__PURE__ */ new Map();
          for (const item of resultsArr) {
            const entryPath = item?.entry_path ?? item?.entryPath ?? null;
            const outPath = item?.out_path ?? item?.outPath ?? null;
            if (typeof entryPath !== "string" || typeof outPath !== "string") continue;
            const canonicalEntryPath = (() => {
              try {
                return fs28.realpathSync(entryPath);
              } catch {
                return entryPath;
              }
            })();
            outByEntryPath.set(canonicalEntryPath, path30.basename(outPath));
          }
          const slimMembers = [];
          const slimEntries = [];
          for (const base of baseEntries) {
            const canonicalBaseEntryPath = (() => {
              try {
                return fs28.realpathSync(base.entryPath);
              } catch {
                return base.entryPath;
              }
            })();
            const wrapperFileName = outByEntryPath.get(canonicalBaseEntryPath) ?? base.fileName;
            if (!fs28.existsSync(path30.join(depsRoot, wrapperFileName))) {
              throw new Error(`Slim wrapper missing for ${base.packageLabel}: ${wrapperFileName}`);
            }
            slimMembers.push({
              baseFileName: base.fileName,
              wrapperFileName,
              packageLabel: base.packageLabel
            });
            slimEntries.push({
              baseFileName: base.fileName,
              wrapperFileName,
              entryPath: base.entryPath,
              packageLabel: base.packageLabel,
              usedExports: usedByBase.get(base.fileName) ?? []
            });
          }
          const ok = vendorPackV2.ensurePackModuleFromWrappers({
            label: `manual/${group}/slim`,
            packFileName: `vendor-pack.manual.${group}.${groupId}.js`,
            sharedFileName,
            members: slimMembers,
            prunePackPrefix: `vendor-pack.manual.${group}.`
          });
          writeJsonFile2(slimPath, {
            version: 1,
            depsHash,
            outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
            group,
            updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
            status: "ready",
            chunkGroupId: groupId,
            sharedFileName,
            entries: slimEntries
          });
          if (ok) continue;
        } catch (err) {
          writeJsonFile2(slimPath, {
            version: 1,
            depsHash,
            outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
            group,
            updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
            status: "failed",
            chunkGroupId: null,
            sharedFileName: null,
            entries: readJsonFile2(slimPath)?.entries ?? [],
            error: String(err)
          });
          logWarn(`[deps] WARN: Manual production pack slimming failed (${group}): ${String(err)}`);
        }
      }
    }
    vendorPackV2.ensurePackModuleFromEntries({
      label: `manual/${group}`,
      packFileName: `vendor-pack.manual.${group}.${baseState.chunkGroupId}.js`,
      sharedFileName: baseState.sharedFileName,
      entries: baseState.entries,
      prunePackPrefix: `vendor-pack.manual.${group}.`
    });
  }
  return { enabled: true, didWork };
}
function flushSharedNativeGraph(stage) {
  if (!native?.graphFlush) return;
  try {
    native.graphFlush();
  } catch (err) {
    if (!/no active|not initialized|inactive/i.test(String(err))) logWarn(`[Graph] durable flush after ${stage} failed: ${String(err)}`);
  }
}
async function runBuildCommand(options = {}) {
  try {
    return await withCssDemandContentTransaction(() => runBuildCommandBody(options));
  } finally {
    try {
      await cancelCssDemandColdPrefetch();
    } finally {
      flushSharedNativeGraph("build");
    }
  }
}
async function runBuildCommandBody(options = {}) {
  try {
    native?.defineSitesProfile?.(true);
    const buildStart = Date.now();
    const setupStart = Date.now();
    const buildMode = options.mode ?? process.env.IONIFY_MODE ?? process.env.MODE ?? (options.depsOnly ? process.env.NODE_ENV ?? "development" : "production");
    if (!options.depsOnly) {
      process.env.NODE_ENV = "production";
    } else if (process.env.NODE_ENV !== "development" && process.env.NODE_ENV !== "production") {
      process.env.NODE_ENV = "development";
    }
    process.env.MODE = buildMode;
    process.env.IONIFY_MODE = buildMode;
    const config = await loadIonifyConfig(process.cwd(), buildMode);
    const projectRootOverride = config?.root ? path30.resolve(config.root) : null;
    const workspace = resolveWorkspace(projectRootOverride ?? process.cwd(), {
      projectRootOverride
    });
    const rootDir = workspace.projectRoot;
    const ionifyDir = workspace.ionifyDir;
    const publicDirAbs = resolvePublicDir(rootDir, config?.publicDir);
    const resolvedOutDir = resolveBuildOutDir({ cliOutDir: options.outDir, config, cwd: process.cwd(), projectRoot: rootDir });
    assertOutDirIsolated(resolvedOutDir, { projectRoot: rootDir, ionifyDir });
    if (resolvedOutDir.source !== "cli" && resolvedOutDir.source !== "default") {
      logInfo(`[Build] Output directory ${path30.relative(process.cwd(), resolvedOutDir.outDirAbs) || "."} (config ${resolvedOutDir.source})`);
    }
    if (resolvedOutDir.overridden) {
      logInfo(`[Build] config build.outDir takes precedence over config outDir (${resolvedOutDir.overridden.value})`);
    }
    const stateAdmission = admitWorkspaceStateDir(workspace);
    if (stateAdmission.status === "discarded") {
      logWarn(
        `[state] State was created for ${stateAdmission.previousRoot ?? "an unknown root"}; rebuilding path-bound state (${stateAdmission.removed.join(", ") || "none present"}); CAS is kept`
      );
    }
    process.env.IONIFY_PROJECT_ROOT = rootDir;
    process.env.IONIFY_WORKSPACE_ROOT = workspace.workspaceRoot;
    process.env.IONIFY_STATE_DIR = ionifyDir;
    process.env.IONIFY_OUT_DIR = resolvedOutDir.outDirAbs;
    let buildCssConfigEffect = null;
    const cssConfigEffect2 = () => buildCssConfigEffect ??= cssConfigEffect(rootDir, ionifyDir);
    process.env.IONIFY_WORKSPACE_ID = workspace.workspaceId;
    process.env.IONIFY_PROJECT_ID = workspace.projectId;
    try {
      const preOpts = config?.css?.preprocessorOptions;
      process.env.IONIFY_CSS_PREPROCESSOR_OPTIONS = preOpts ? JSON.stringify(preOpts) : "";
    } catch {
      process.env.IONIFY_CSS_PREPROCESSOR_OPTIONS = "";
    }
    process.env.MODE = buildMode;
    const envFromFiles = loadEnv(process.env.MODE, rootDir);
    if (!options.depsOnly) {
      process.env.NODE_ENV = "production";
    }
    const envValues = {
      ...envFromFiles,
      NODE_ENV: process.env.NODE_ENV,
      MODE: process.env.MODE
    };
    const envPrefix = config?.envPrefix || ["VITE_", "IONIFY_"];
    const defineConfig = buildDefineConfig(config?.define, envValues, envPrefix);
    logInfo(`[define] ${Object.keys(defineConfig).length} replacements configured`);
    const canonicalDefineRecipe = buildDefineRecipe(defineConfig);
    const optimization = resolveProductionOptimizationSettings(config, { cliLevel: options.level });
    const optLevel = optimization.level;
    const minifier = optimization.minifier;
    const parserMode = resolveParser(config, { envMode: process.env.IONIFY_PARSER });
    const treeshake = optimization.treeshake;
    const scopeHoist = optimization.scopeHoist;
    if (optLevel !== null) {
      logInfo(`Using optimization level ${optLevel} (preset)`);
    }
    applyParserEnv(parserMode);
    const resolvedBuildEntries = resolveProductionBuildEntries(config, rootDir, (message) => logWarn(message));
    let entries = resolvedBuildEntries.entries;
    if (entries?.length && resolvedBuildEntries.source === "config") {
      logInfo(`Build entries: ${entries.join(", ")}`);
    } else if (entries?.length && resolvedBuildEntries.source === "html") {
      logInfo(`Build entries inferred from index.html: ${entries.join(", ")}`);
    } else {
      logInfo(`No entries in config or index.html, planner will infer from graph`);
    }
    const rawVersionInputs = createProductionGraphVersionInputs({
      config,
      parserMode,
      minifier,
      treeshake,
      scopeHoist,
      entries
    });
    const configHash = computeGraphVersion(rawVersionInputs);
    logInfo(`[Build] Version hash: ${configHash}`);
    process.env.IONIFY_CONFIG_HASH = configHash;
    const casRoot = path30.join(ionifyDir, "cas");
    const defineSignature = computeDefineSignature(defineConfig);
    const defineHash = defineSignature ? getCacheKey(defineSignature) : "";
    const canonicalBuildContext = {
      defineRecipe: canonicalDefineRecipe,
      defineHash,
      configHash,
      casRoot
    };
    const productionChunkPolicy = resolveProductionChunkPolicy(config);
    if (productionChunkPolicy.vendorMaxBytes !== null) {
      process.env.IONIFY_VENDOR_MAX_CHUNK_BYTES = String(productionChunkPolicy.vendorMaxBytes);
    } else {
      delete process.env.IONIFY_VENDOR_MAX_CHUNK_BYTES;
    }
    const indexHtmlInputPath = path30.join(rootDir, "index.html");
    const indexHtmlSource = fs28.existsSync(indexHtmlInputPath) ? fs28.readFileSync(indexHtmlInputPath, "utf8") : null;
    const productionEmissionInputsHash = computeProductionEmissionInputsHash({
      mode: buildMode,
      defineHash,
      indexHtml: indexHtmlSource === null ? null : substituteEnvPlaceholders(indexHtmlSource, envValues, envPrefix),
      minify: optimization.minify,
      // G6: fails closed when the native predates the print-mode contract.
      minifyPrintMode: requireNativeMinifyPrintMode(native),
      treeshakeMode: treeshake.mode,
      scopeHoist,
      sourcemaps: process.env.IONIFY_SOURCEMAPS
    });
    logBuildProfile("setupConfigIdentity", setupStart);
    const depsPhaseStart = Date.now();
    const cssDemandColdPrefetchDecision = options.depsOnly ? { started: false, reason: "deps-only" } : startCssDemandColdPrefetch(rootDir, ionifyDir);
    if (!cssDemandColdPrefetchDecision.started && isBuildProfileEnabled()) {
      logInfo(`[BuildProfile][cssDemandPrefetch] outcome=skipped:${cssDemandColdPrefetchDecision.reason}`);
    }
    resetTopologyValidationProfile();
    const lockfile = readLockfile(workspace.workspaceRoot, rootDir);
    const depsSourcemapEnabled = config?.optimizeDeps?.sourcemap === true;
    const depsBundleEsmEnabled = config?.optimizeDeps?.bundleEsm !== false;
    const depsSharedChunksRaw = config?.optimizeDeps?.sharedChunks;
    const depsSharedChunksMode = depsSharedChunksRaw === void 0 || depsSharedChunksRaw === "auto" ? "auto" : depsSharedChunksRaw === true ? "1" : depsSharedChunksRaw === false ? "0" : String(depsSharedChunksRaw);
    const depsHash = computeDepsHash(configHash, lockfile, {
      nodeEnv: process.env.NODE_ENV,
      sourcemap: depsSourcemapEnabled,
      bundleEsm: depsBundleEsmEnabled,
      sharedChunks: depsSharedChunksMode,
      outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
      optimizeDeps: config?.optimizeDeps
    });
    process.env.IONIFY_DEPS_HASH = depsHash;
    const depsRoot = path30.join(ionifyDir, "deps", depsHash);
    process.env.IONIFY_DEPS_ROOT = depsRoot;
    fs28.mkdirSync(depsRoot, { recursive: true });
    const buildExternalSpecifiers = collectConfiguredExternalSpecifiers(config);
    const productionPublicationIdentity = {
      productionPlanOutputVersion: PRODUCTION_PLAN_OUTPUT_VERSION,
      mode: buildMode,
      nodeEnv: "production",
      configHash,
      depsHash,
      depsOptimizerOutputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
      entries: entries ?? [],
      entrySource: resolvedBuildEntries.source,
      // OB-42: the chunk policy this build plans under, read after IONIFY_VENDOR_MAX_CHUNK_BYTES was
      // exported from build.vendorChunkMaxBytes above -- exactly what the native Planner reads.
      plannerChunkPolicy: readPlannerChunkPolicyIdentity()
    };
    const earlyAbsOutDir = resolvedOutDir.outDirAbs;
    const earlyPlanStart = Date.now();
    const earlyPublicationState = readProductionPublicationState(ionifyDir);
    const earlyPlannedUnderDefine = publicationPlannedUnderDefine(earlyPublicationState, defineHash);
    if (earlyPublicationState?.state === "published" && !earlyPlannedUnderDefine) {
      logInfo("[Planner] Published Production Plan was planned under another define; re-deriving import edges");
    }
    const statePublishedPlan = earlyPlannedUnderDefine ? readProductionPublicationPlan(ionifyDir, productionPublicationIdentity, earlyPublicationState) : null;
    const recordOnDisk = statePublishedPlan ? readProductionReadinessRecord(ionifyDir) : null;
    const praVerifiedFor = (record, plan2) => isVerifiedProductionReadinessForPlan(record, {
      configHash,
      workspaceRoot: workspace.workspaceRoot,
      projectRoot: rootDir,
      depsHash,
      plan: plan2,
      depsOptimizerOutputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
      emissionInputsHash: productionEmissionInputsHash
    });
    let earlyPublishedPlan = statePublishedPlan;
    let earlyProductionReadinessRecord = recordOnDisk;
    let outputBaseClaimInUse = false;
    let outputBaseClaimPublication = null;
    if (!options.depsOnly && statePublishedPlan && earlyPublicationState && recordOnDisk?.state === "partial") {
      const claim = readOutputBaseClaim(recordOnDisk);
      let claimRefusal = claim ? null : recordOnDisk.proofs.outputBaseClaim ? "malformed" : null;
      if (claim) {
        const claimPlan = claim.publication.plannedDefineHash !== defineHash ? null : readProductionPublicationPlan(ionifyDir, productionPublicationIdentity, {
          ...earlyPublicationState,
          planHash: claim.publication.planHash,
          planFileHash: claim.publication.planFileHash,
          plannedDefineHash: claim.publication.plannedDefineHash
        });
        if (claim.publication.plannedDefineHash !== defineHash) claimRefusal = "define-changed";
        else if (!claimPlan) claimRefusal = "p0-envelope-unproven";
        else if (!praVerifiedFor(claim.record, claimPlan)) claimRefusal = "record-not-verified-for-p0";
        else {
          earlyPublishedPlan = claimPlan;
          earlyProductionReadinessRecord = claim.record;
          outputBaseClaimInUse = true;
          outputBaseClaimPublication = claim.publication;
        }
      }
      if (claimRefusal) logBuildProfileText("outputBaseClaim", `refused:${claimRefusal}`);
    }
    if (earlyPublishedPlan && earlyPublishedPlan.derivation !== "cold-canonical") {
      logInfo("[PRA] Published Production Plan was not derived cold-canonically; planning cold (clean = warm)");
      logBuildProfileText("publishedPlanDerivation", "refused:not-cold-canonical");
      earlyPublishedPlan = null;
      earlyProductionReadinessRecord = null;
      outputBaseClaimInUse = false;
      outputBaseClaimPublication = null;
    }
    let earlyPraIdentityVerified = earlyPublishedPlan !== null && praVerifiedFor(earlyProductionReadinessRecord, earlyPublishedPlan);
    let outputBaseClaimW0Readiness = null;
    let distContentReproofFailed = false;
    const papDistContentProofTokens = readDistContentProofStamps(ionifyDir);
    const papDistContentProof = papDistContentProofTokens.length > 0;
    let papDistContentProofRan = false;
    let sourceMutationOutputBase = null;
    let earlySourceFreshnessAudit = null;
    let earlyPublishedDplGenerationCurrent = false;
    let dplLinkedSourcesCurrentProof = null;
    const dplLinkedSourcesCurrent = () => {
      if (dplLinkedSourcesCurrentProof === null) {
        const linkedSourceProofStart = Date.now();
        try {
          dplLinkedSourcesCurrentProof = native?.depsLinkedSourcesCurrent?.(depsRoot) === true;
        } catch {
          dplLinkedSourcesCurrentProof = false;
        }
        logBuildProfile("dplLinkedSourceProof", linkedSourceProofStart);
      }
      return dplLinkedSourcesCurrentProof;
    };
    let earlyPublishedPlanBoundProof = null;
    const earlyPublishedPlanBound = () => {
      if (earlyPublishedPlanBoundProof === null) {
        const bindingStart = Date.now();
        earlyPublishedPlanBoundProof = earlyPublishedPlan !== null && publishedPlanBoundToDepsGeneration(earlyPublishedPlan, depsRoot, workspace.workspaceRoot);
        logBuildProfile("dplPublishedPlanGenerationBinding", bindingStart);
      }
      return earlyPublishedPlanBoundProof;
    };
    if (earlyPublishedPlan) {
      logBuildProfile("publishedProductionPlanRead", earlyPlanStart);
      const sourceFreshnessPreflightStart2 = Date.now();
      takeCssDemandContentProofCounters();
      takePathObservationCounters();
      earlySourceFreshnessAudit = auditProductionSourceFreshness(
        earlyPublishedPlan,
        ionifyDir,
        workspace.workspaceRoot,
        path30.join(ionifyDir, "cas"),
        configHash,
        readRecordedCssPublication(earlyProductionReadinessRecord)
      );
      logBuildProfile("praSourceFreshnessPreflight", sourceFreshnessPreflightStart2);
      const publishedNow = earlyPublicationState;
      const claimP1EqualsP0 = outputBaseClaimInUse && earlySourceFreshnessAudit.current && outputBaseClaimPublication !== null && publishedNow !== null && publishedNow.planHash === outputBaseClaimPublication.planHash && publishedNow.planFileHash === outputBaseClaimPublication.planFileHash && publishedNow.plannedDefineHash === outputBaseClaimPublication.plannedDefineHash;
      if (claimP1EqualsP0) {
        const reproofEligible = earlyPraIdentityVerified && dplLinkedSourcesCurrent() && earlyPublishedPlanBound() && earlyProductionReadinessRecord !== null;
        outputBaseClaimW0Readiness = reproofEligible ? tryVerifyProductionReadinessMaterializedOutputs(earlyAbsOutDir, earlyProductionReadinessRecord, {
          contentHashes: true
        }) : null;
        if (reproofEligible && !outputBaseClaimW0Readiness) distContentReproofFailed = true;
        logBuildProfileText(
          "outputBaseClaim",
          outputBaseClaimW0Readiness ? "w0:p1-equals-p0" : "refused:w0-unproven"
        );
      }
      if (outputBaseClaimInUse && earlySourceFreshnessAudit.current && !outputBaseClaimW0Readiness) {
        if (!claimP1EqualsP0) logBuildProfileText("outputBaseClaim", "unused:no-change-against-p0");
        outputBaseClaimInUse = false;
        earlyPublishedPlan = statePublishedPlan;
        earlyProductionReadinessRecord = recordOnDisk;
        earlyPraIdentityVerified = false;
        earlySourceFreshnessAudit = auditProductionSourceFreshness(
          earlyPublishedPlan,
          ionifyDir,
          workspace.workspaceRoot,
          path30.join(ionifyDir, "cas"),
          configHash,
          readRecordedCssPublication(earlyProductionReadinessRecord)
        );
      }
      if (isBuildProfileEnabled()) {
        const observations = takePathObservationCounters();
        logBuildProfileText("praSourcePathObservations", `observed:${observations.observed},reused:${observations.reused}`);
        logInfo(`[BuildProfile][cssDemandContentProof] at=w0-audit ${formatCssDemandContentProofCounters(takeCssDemandContentProofCounters())}`);
      }
      const sourceFreshnessCurrent2 = earlySourceFreshnessAudit.current;
      if (!sourceFreshnessCurrent2 && earlyPraIdentityVerified && earlyProductionReadinessRecord) {
        sourceMutationOutputBase = tryVerifyProductionReadinessMaterializedOutputs(
          earlyAbsOutDir,
          earlyProductionReadinessRecord,
          // G1: a build that failed after PAP may have touched dist; re-prove every byte, not stat accelerators.
          // s v6: the same after any PAP run that kept the record verified (the stamp).
          { contentHashes: outputBaseClaimInUse || papDistContentProof }
        );
        if (outputBaseClaimInUse || papDistContentProof) papDistContentProofRan = true;
        if (outputBaseClaimInUse) {
          logBuildProfileText("outputBaseClaim", sourceMutationOutputBase ? "admitted:p0" : "refused:dist-unproven");
          if (!sourceMutationOutputBase) distContentReproofFailed = true;
        } else if (papDistContentProof && !sourceMutationOutputBase) {
          distContentReproofFailed = true;
        }
      }
      const verifiedPraForDeployReadyOutput = sourceFreshnessCurrent2 && earlyPraIdentityVerified && dplLinkedSourcesCurrent() && earlyPublishedPlanBound();
      const materializedReadiness = outputBaseClaimW0Readiness ? verifiedPraForDeployReadyOutput ? outputBaseClaimW0Readiness : null : verifiedPraForDeployReadyOutput && !outputBaseClaimInUse && earlyProductionReadinessRecord ? tryVerifyProductionReadinessMaterializedOutputs(earlyAbsOutDir, earlyProductionReadinessRecord, {
        // s v6: after a PAP run (stamp), W0 proves every dist byte by content once.
        contentHashes: papDistContentProof
      }) : null;
      if (papDistContentProof && verifiedPraForDeployReadyOutput && !outputBaseClaimInUse && earlyProductionReadinessRecord) {
        papDistContentProofRan = true;
        logBuildProfileText("papDistContentProof", materializedReadiness ? "w0:content-proven" : "refused:dist-unproven");
        if (!materializedReadiness) distContentReproofFailed = true;
      }
      if (outputBaseClaimInUse || outputBaseClaimW0Readiness) papDistContentProofRan = true;
      if (papDistContentProof && !papDistContentProofRan && !materializedReadiness) {
        papDistContentProofRan = true;
        const proven = earlyProductionReadinessRecord !== null && tryVerifyProductionReadinessMaterializedOutputs(earlyAbsOutDir, earlyProductionReadinessRecord, { contentHashes: true }) !== null;
        logBuildProfileText("papDistContentProof", proven ? "content-proven" : "refused:dist-unproven");
        if (!proven) distContentReproofFailed = true;
      }
      if (!options.depsOnly && materializedReadiness) {
        logInfo("Building...");
        logInfo(`[Build] Using published Production Plan (${earlyPublishedPlan.chunks.length} chunk(s), identity verified)`);
        const totalPlannedModules2 = earlyPublishedPlan.chunks.reduce((acc, chunk) => acc + chunk.modules.length, 0);
        logInfo(
          `[Build] Plan ready: entries=${earlyPublishedPlan.entries.length}, chunks=${earlyPublishedPlan.chunks.length}, modules=${totalPlannedModules2}`
        );
        logInfo("[PRA] Verified deploy-ready identity for current Production Plan; skipping dependency/CAS/dist readiness probes");
        logBuildProfileDuration("depsAuthorityAndPacks", 0);
        logBuildProfileDuration("generateBuildPlan", 0);
        logBuildProfileDuration("depsReroute", 0);
        logBuildProfileDuration("canonicalDependencyPlan", 0);
        logBuildProfileDuration("moduleIndex", 0);
        logBuildProfileDuration("freshnessScan", 0);
        logBuildProfileDuration("praOutputReadinessProbe", 0);
        logBuildProfileDuration("casBatchCheck", 0);
        logBuildProfileDuration("casHydration", 0);
        logBuildProfileDuration("distReuseProbe", 0);
        logBuildProfileDuration("emitChunksAndFiles", 0);
        logBuildProfileDuration("writeBuildManifest", 0);
        logBuildProfileDuration("writeAssetsManifest", 0);
        logBuildProfileDuration("emitIndexHtml", 0);
        logBuildProfileDuration("manifestAssetsStats", 0);
        const outputHashHints2 = collectOutputHashHints(materializedReadiness.stats);
        const distProof = earlyProductionReadinessRecord.proofs.dist;
        const publicAdmission2 = admitPublicOutputs({
          publicDirAbs,
          outDirAbs: earlyAbsOutDir,
          evidence: earlyProductionReadinessRecord,
          canonicalManifestBytes: fs28.readFileSync(path30.join(earlyAbsOutDir, ROUTING_MANIFEST_FILE)),
          federation: !!config?.federation,
          previousView: earlyProductionReadinessRecord.proofs.publicAssets.assets,
          previousConflicts: earlyProductionReadinessRecord.proofs.publicAssets.conflicts,
          previousReserved: earlyProductionReadinessRecord.proofs.publicAssets.reserved ?? [],
          deferRemoval: retainedOutputPaths(materializedReadiness.stats)
        });
        logBuildProfileDuration("publicAssetObservation", publicAdmission2.elapsedMs);
        let w0BuildStatsHash = distProof.buildStatsHash ?? "";
        if (publicAdmission2.publicViewChanged) {
          const statsWriteStart2 = Date.now();
          w0BuildStatsHash = await writeBuildStatsWithPublicAssets(
            earlyAbsOutDir,
            materializedReadiness.stats,
            publicAdmission2.publicAssets.assets
          );
          logBuildProfileDuration("publicAssetReadiness", publicAdmission2.elapsedMs);
          logBuildProfile("writeBuildStats", statsWriteStart2);
          logInfo("[PAO] Public assets changed; JS/CSS outputs reused, public outputs and build.stats.json updated");
        } else {
          logBuildProfileDuration("publicAssetReadiness", 0);
          logBuildProfileDuration("writeBuildStats", 0);
        }
        if (distProof.manifestHash) outputHashHints2.set(ROUTING_MANIFEST_FILE, distProof.manifestHash);
        if (publicAdmission2.compatibilityManifestHash) {
          outputHashHints2.set(COMPATIBILITY_ROUTING_MANIFEST_FILE, publicAdmission2.compatibilityManifestHash);
        }
        outputHashHints2.set("build.stats.json", w0BuildStatsHash);
        if (distProof.assetsManifestHash) outputHashHints2.set("manifest.assets.json", distProof.assetsManifestHash);
        if (distProof.indexHtmlHash) outputHashHints2.set("index.html", distProof.indexHtmlHash);
        for (const asset of publicAdmission2.publicAssets.assets) {
          outputHashHints2.set(toPosixPath(asset.file), asset.hash);
        }
        const coreBuildElapsed2 = Date.now() - buildStart;
        logInfo(`Build plan generated \u2192 ${path30.join(earlyAbsOutDir, ROUTING_MANIFEST_FILE)}`);
        logInfo(`Entries: ${earlyPublishedPlan.entries.length}, Chunks: ${earlyPublishedPlan.chunks.length}`);
        logInfo(`Modules in plan: ${totalPlannedModules2}`);
        logInfo(`CAS hits: PRA verified \u2022 transforms needed: 0`);
        logInfo(`Build complete in ${coreBuildElapsed2}ms`);
        logInfo(`[Build] Time-to-deploy-ready: ${coreBuildElapsed2}ms`);
        logBuildProfileDuration("timeToDeployReady", coreBuildElapsed2);
        logDefineSitesProfile();
        const compression2 = await runPostBuildCompression({
          config,
          absOutDir: earlyAbsOutDir,
          casRoot: path30.join(ionifyDir, "cas"),
          outputHashHints: outputHashHints2,
          publicClaims: publicAdmission2.publicClaims,
          previousCompressionManifestHash: earlyProductionReadinessRecord?.proofs.compression?.manifestHash ?? null,
          buildStart
        });
        const praEmitStart2 = Date.now();
        try {
          const readinessRecord = createProductionReadinessRecord({
            configHash,
            workspaceRoot: workspace.workspaceRoot,
            projectRoot: rootDir,
            depsHash,
            plan: earlyPublishedPlan,
            artifacts: materializedReadiness.artifacts,
            dist: {
              manifestHash: distProof.manifestHash ?? "",
              buildStatsHash: w0BuildStatsHash,
              assetsManifestHash: distProof.assetsManifestHash,
              indexHtmlHash: distProof.indexHtmlHash,
              compatibilityManifestHash: publicAdmission2.compatibilityManifestHash,
              outDir: earlyAbsOutDir
            },
            compression: compression2,
            publicAssets: publicAdmission2.publicAssets,
            depsOptimizerOutputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
            emissionInputsHash: productionEmissionInputsHash,
            // D5: W0 reused the dist after the audit re-proved this exact binding.
            cssPublication: readRecordedCssPublication(earlyProductionReadinessRecord),
            // W-d: this branch is reached only after praVerifiedFor held for this plan object (the
            // identity proof above), and the steps between only read the plan.
            planProvenByReadinessProof: true
          });
          logBuildProfileText(
            "praEmitWrite",
            // G1b: under a claim W0 the record on disk is PAP's partial one, so the verified record is written.
            writeProductionReadinessRecordIfChanged(
              ionifyDir,
              readinessRecord,
              outputBaseClaimW0Readiness ? recordOnDisk : earlyProductionReadinessRecord
            )
          );
          clearDistContentProofStamps(ionifyDir, papDistContentProofTokens);
        } catch (err) {
          logWarn(`[PRA] Skipped deploy-ready.v1 emit: ${err instanceof Error ? err.message : String(err)}`);
        }
        logBuildProfile("praEmit", praEmitStart2);
        logBuildProfileValue("praPlanHashComputations", takeProductionPlanHashComputations());
        const slimmingSaved2 = computeBuildSlimmingSavedPercent(depsRoot, depsHash);
        const vendorPacksSaved2 = computeBuildVendorPackRequestsSavedPercent(depsRoot, depsHash);
        logInfo(`Slimming saved: ${typeof slimmingSaved2 === "number" ? `${slimmingSaved2}%` : "0%"}`);
        logInfo(`Vendor packs saved: ${typeof vendorPacksSaved2 === "number" ? `${vendorPacksSaved2}%` : "0%"} requests`);
        return;
      }
    }
    if (papDistContentProof && !papDistContentProofRan) distContentReproofFailed = true;
    if (!options.depsOnly && earlyPublishedPlan && earlySourceFreshnessAudit?.current === true && earlyPublicationState?.tiers.deps.state === "published") {
      const dplPublishedGenerationProofStart = Date.now();
      try {
        earlyPublishedDplGenerationCurrent = native?.depsVerifiedGenerationCurrent?.(depsRoot) === true;
      } catch {
        earlyPublishedDplGenerationCurrent = false;
      }
      logBuildProfile("dplPublishedGenerationProof", dplPublishedGenerationProofStart);
    }
    if (process.env.NODE_ENV === "development" || process.env.NODE_ENV === "production") {
      process.env.IONIFY_NODE_ENV = process.env.NODE_ENV;
    }
    if (native?.initAstCache) {
      const versionHash = JSON.stringify(rawVersionInputs);
      native.initAstCache(versionHash);
      logInfo(`AST cache initialized with version hash`);
    }
    const sourceOnlyMutationProofStart = Date.now();
    const sourceOnlyMutationProof = earlyPublishedPlan && (!options.depsOnly || options.publicationContracts === true) ? !dplLinkedSourcesCurrent() ? { ok: false, changed: 0, changedPaths: [], runtimeMutations: [], reason: "linked-dependency-source-changed" } : !earlyPublishedPlanBound() ? { ok: false, changed: 0, changedPaths: [], runtimeMutations: [], reason: "dependency-generation-moved" } : collectSourceOnlyMutationProof(
      earlyPublishedPlan,
      workspace.workspaceRoot,
      parserMode,
      earlySourceFreshnessAudit?.changedPaths ?? [],
      earlySourceFreshnessAudit?.cssStaleIds ?? []
    ) : { ok: false, changed: 0, changedPaths: [], runtimeMutations: [], reason: "no-published-plan" };
    logBuildProfile("sourceOnlyMutationProof", sourceOnlyMutationProofStart);
    const cssOnlyCause = sourceOnlyMutationProof.ok && sourceOnlyMutationProof.cssOnly === true;
    let cssOnlyRefusal = null;
    let cssOnlyPublishedTokens = null;
    if (cssOnlyCause) {
      const cssOnlyGateStart = Date.now();
      if (options.depsOnly) cssOnlyRefusal = "deps-only";
      else if (sourceMutationOutputBase === null) cssOnlyRefusal = "no-verified-output-base";
      else if (config?.federation) cssOnlyRefusal = "federation";
      else if (typeof native?.plannerPublishPublicationContext !== "function" || typeof native?.plannerIncrementalPublicationModules !== "function") {
        cssOnlyRefusal = "planner-publication-apis-absent";
      } else {
        const bound = await proveCssOnlyBoundValuesUnchanged({
          plan: earlyPublishedPlan,
          cssStaleIds: earlySourceFreshnessAudit?.cssStaleIds ?? [],
          cssSourceHashes: earlySourceFreshnessAudit?.cssSourceHashes ?? {},
          publishedCss: readRecordedCssPublication(earlyProductionReadinessRecord),
          casRoot: path30.join(ionifyDir, "cas"),
          configHash,
          rootDir,
          workspaceRoot: workspace.workspaceRoot,
          cssConfigEffect: cssConfigEffect2,
          cssOptions: config?.css
        });
        if (!bound.ok) {
          cssOnlyRefusal = bound.reason;
          logInfo(`[Build] CSS-only path refused (${bound.reason}: ${bound.id}); using the full path`);
        } else {
          cssOnlyPublishedTokens = bound.publishedTokens;
          logBuildProfileText("cssOnlyBoundValues", `modules:${bound.publishedTokens.size},exact:${bound.exact},predicted:${bound.predicted}`);
        }
      }
      logBuildProfile("cssOnlyAdmissionGate", cssOnlyGateStart);
    }
    if (!sourceOnlyMutationProof.ok) {
      logBuildProfileText("sourceOnlyAdmission", `dpl-rejected:${sourceOnlyMutationProof.reason ?? "unknown"}`);
    } else if (cssOnlyRefusal) {
      logBuildProfileText("sourceOnlyAdmission", `css-only-refused:${cssOnlyRefusal}`);
    }
    const sourceOnlyCanonicalMutation = sourceOnlyMutationProof.ok && earlyPublishedPlan && !cssOnlyRefusal ? admitCanonicalBuildPlanMutation({
      plan: earlyPublishedPlan,
      versionInputs: rawVersionInputs,
      changedSourcePaths: sourceOnlyMutationProof.changedPaths,
      runtimeMutations: sourceOnlyMutationProof.runtimeMutations,
      depsRoot,
      externalSpecifiers: buildExternalSpecifiers,
      consumer: options.depsOnly ? "plan" : "bundler",
      cssStaleIds: cssOnlyCause ? earlySourceFreshnessAudit?.cssStaleIds ?? [] : void 0,
      cssSourceHashes: cssOnlyCause ? earlySourceFreshnessAudit?.cssSourceHashes ?? {} : void 0
    }) : null;
    const cssOnlyMutation = sourceOnlyCanonicalMutation?.cssOnly === true ? {
      cssStaleIds: earlySourceFreshnessAudit?.cssStaleIds ?? [],
      publishedTokens: cssOnlyPublishedTokens ?? /* @__PURE__ */ new Map()
    } : null;
    const sourceOnlyCanonicalPlan = sourceOnlyCanonicalMutation?.plan ?? null;
    const sourceMutationPlannerChunkIds = sourceOnlyCanonicalMutation?.affectedChunkIds ?? null;
    let sourceMutationPublicationContext = null;
    const skipDepsAuthorityForSourceOnlyEdit = sourceOnlyCanonicalPlan !== null;
    const skipDepsAuthorityForPublishedPlan = !options.depsOnly && earlyPublishedPlan !== null && earlySourceFreshnessAudit?.current === true && earlyPublishedDplGenerationCurrent && earlyPublishedPlanBound();
    const skipDepsAuthorityForCanonicalPlan = skipDepsAuthorityForSourceOnlyEdit || skipDepsAuthorityForPublishedPlan;
    if (sourceOnlyMutationProof.ok && !cssOnlyRefusal && !skipDepsAuthorityForSourceOnlyEdit) {
      logBuildProfileText("sourceOnlyAdmission", cssOnlyCause ? "css-only-refused:planner-rejected" : "planner-rejected");
    } else if (skipDepsAuthorityForSourceOnlyEdit) {
      logBuildProfileText(
        "sourceOnlyAdmission",
        cssOnlyMutation ? `css-only:${cssOnlyMutation.cssStaleIds.length}` : sourceOnlyCanonicalMutation?.assetOnly ? `asset-only:${sourceOnlyCanonicalMutation.assetOnly}` : "dpl-and-planner-admitted"
      );
      const freshnessCacheUpdateStart = Date.now();
      const cssEditedPaths = cssOnlyMutation ? sourceOnlyCanonicalPlan.chunks.flatMap(
        (chunk) => chunk.modules.filter((mod) => mod.kind === "css" && earlySourceFreshnessAudit?.cssSourceHashes?.[mod.id] === mod.hash).map(
          (mod) => typeof mod.fsPath === "string" && mod.fsPath.length > 0 ? mod.fsPath : typeof mod.id === "string" && mod.id.startsWith(WS_MODULE_PREFIX) ? fromWsModuleId(mod.id, workspace.workspaceRoot) : null
        ).filter((fsPath) => typeof fsPath === "string" && fsPath.length > 0)
      ) : [];
      updateSourceFreshnessCacheForCanonicalMutation(
        sourceOnlyCanonicalPlan,
        ionifyDir,
        workspace.workspaceRoot,
        cssOnlyMutation ? cssEditedPaths : sourceOnlyMutationProof.changedPaths
      );
      logBuildProfile("sourceFreshnessDeltaWrite", freshnessCacheUpdateStart);
    }
    let coldDerivation = null;
    __c3ColdPumpDemand = null;
    dplUsageDemandMemo = null;
    dplExactRequestMemo = null;
    dplRequestedEntryPathsMemo = null;
    dplRequestedEntryCollections.collections = 0;
    dplRequestedEntryCollections.answers = 0;
    servedOnDemandReformCounters.submitted = 0;
    if (!skipDepsAuthorityForCanonicalPlan && (!options.depsOnly || options.publicationContracts === true)) {
      const coldWsRoot = workspace.workspaceRoot;
      const coldEntrySet = Array.from(
        /* @__PURE__ */ new Set([...entries ?? [], ...collectFederationExposeEntryPaths(config, rootDir)])
      );
      const coldEntryAbs = coldEntrySet.map(
        (e) => path30.isAbsolute(e) ? e : e.startsWith(WS_MODULE_PREFIX) ? fromWsModuleId(e, coldWsRoot) : path30.resolve(rootDir, e)
      ).filter((p) => typeof p === "string" && p.length > 0 && fs28.existsSync(p));
      if (coldEntryAbs.length > 0) {
        const coldStart = Date.now();
        coldDerivation = runCanonicalColdDerivation({
          entryPaths: coldEntryAbs,
          workspaceRoot: coldWsRoot,
          externalSpecifiers: buildExternalSpecifiers,
          context: canonicalBuildContext
        });
        logBuildProfile("coldCanonicalDerivation", coldStart);
        logInfo(
          `[C3-c] cold canonical derivation: modules=${coldDerivation.moduleCount} waves=${coldDerivation.waves} peakWaveBytes=${coldDerivation.peakWaveMaterialBytes} depBoundary=${coldDerivation.depBoundaryTargets.size} demand=${coldDerivation.dplDemand.length}`
        );
        __c3ColdPumpDemand = {
          rootDir,
          depsHash,
          demands: coldDerivation.dplDemand,
          entryRoots: coldEntryAbs
        };
      }
    }
    const vendorPacksRaw = config?.optimizeDeps?.vendorPacks ?? false;
    const vendorPacksManualConfigured = vendorPacksRaw && typeof vendorPacksRaw === "object" && !Array.isArray(vendorPacksRaw) && Object.keys(vendorPacksRaw).length > 0;
    const vendorPacksAutoConfigured = vendorPacksRaw === "auto";
    if (skipDepsAuthorityForSourceOnlyEdit) {
      depsMeasurementProfile.cacheMode = "local-verified-warm-source-only";
      logInfo(
        `[deps] Skipping dependency freshness scan for source-only edit (changed=${sourceOnlyMutationProof.changed}, depsHash=${depsHash}, DPL publication identity and Planner topology admitted)`
      );
    } else if (skipDepsAuthorityForPublishedPlan) {
      depsMeasurementProfile.cacheMode = "pap-contract-current";
      logInfo(
        `[deps] Reusing DPL-verified Production Contracts generation (depsHash=${depsHash}, Planner identity and source proof current)`
      );
    } else if (vendorPacksAutoConfigured) {
      const packsStart = Date.now();
      const vendorExclude = resolveAutoVendorEntryFsPaths(rootDir, config);
      if (vendorExclude !== null && vendorExclude.size > 1 && native?.optimizeDepsParallelSplit) {
        const sentinelPath = path30.join(depsRoot, ".verified");
        let depsSnapshotAlreadyFresh = false;
        let skipGlobalRestore = false;
        if (fs28.existsSync(sentinelPath)) {
          const freshness = await checkVerifiedDepsSnapshotFreshness({
            rootDir,
            depsRoot,
            depsHash,
            resolvedEntries: entries,
            allowedRoots: workspace.allowedRoots,
            config
          });
          if (freshness.fresh) {
            const checkedLabel = freshness.checked > 0 ? `, checked=${freshness.checked}` : "";
            logInfo(`[deps] Skipping optimization (depsHash=${depsHash} already verified${checkedLabel})`);
            depsMeasurementProfile.cacheMode = "local-verified-warm";
            depsSnapshotAlreadyFresh = true;
          } else {
            try {
              fs28.unlinkSync(sentinelPath);
            } catch {
            }
            skipGlobalRestore = true;
            const missingLabel = freshness.missing.length > 0 ? `, missing=${freshness.missing.length}` : "";
            logWarn(
              `[deps] Verified deps snapshot is stale (${freshness.reason ?? "unknown"}${freshness.detail ? `: ${freshness.detail}` : ""}${missingLabel}); repairing`
            );
          }
        }
        if (depsSnapshotAlreadyFresh) {
        } else if (!skipGlobalRestore && restoreDepArtifactsFromGlobalCache(depsHash, depsRoot, DEPS_OPTIMIZER_OUTPUT_VERSION) && await verifyRestoredDepsSnapshot({
          rootDir,
          depsRoot,
          sentinelPath,
          resolvedEntries: entries,
          allowedRoots: workspace.allowedRoots,
          config
        })) {
          logInfo(`[deps] Restored from global cache (depsHash=${depsHash})`);
          depsMeasurementProfile.cacheMode = "global-cache-restored-cold";
        } else {
          repairUnprovenDplPublications(ionifyDir, depsHash);
          depsMeasurementProfile.cacheMode = depsMeasurementProfile.outputVersionMismatchSeen || hasPriorDepsOutputVersionMismatch(ionifyDir, depsRoot) ? "first-run-after-output-version-bump" : "no-cache-true-cold";
          if (native?.depsPromoteArtifacts) {
            const prevRoot = findPreviousDepsRoot(ionifyDir, depsRoot);
            try {
              const r = native.depsPromoteArtifacts(prevRoot, depsRoot, depsHash, DEPS_OPTIMIZER_OUTPUT_VERSION, resolveDplTopologyIdentity(config?.optimizeDeps));
              depsMeasurementProfile.promoted += r.promoted;
              depsMeasurementProfile.promotionSkipped += r.skipped;
              if (r.promoted > 0) {
                depsMeasurementProfile.cacheMode = "cross-depshash-promotion";
                logInfo(`[deps] Promoted ${r.promoted} artifacts from previous deps dir (${r.skipped} need re-optimization)`);
              } else if (prevRoot && r.skipped > 0) {
                logInfo(`[deps] Previous deps generation not promoted (${r.skipped} entries): another optimizeDeps topology or an unproven entry`);
              }
            } catch {
            }
          }
          const batchEntryPaths = new Set(
            Array.from(
              await collectDplRequestedEntryPaths({ rootDir, config, resolvedEntries: entries, allowedRoots: workspace.allowedRoots })
            ).filter((entryPath) => !vendorExclude.has(entryPath))
          );
          const splitAttempt = typeof native?.depsGenerationBegin === "function" && typeof native?.depsGenerationEnd === "function";
          if (splitAttempt && native.depsGenerationBegin(depsRoot)) {
            logWarn(`[deps] Rolled back an unfinished dependency generation attempt (depsHash=${depsHash})`);
          }
          let splitAdmitted = false;
          try {
            if (batchEntryPaths.size > 0 || vendorExclude.size > 0) {
              fs28.mkdirSync(depsRoot, { recursive: true });
              const dplDemand = await scanDplUsageDemand({
                rootDir,
                depsRoot,
                depsHash,
                resolvedEntries: entries,
                allowedRoots: workspace.allowedRoots
              });
              const batchEntries = Array.from(batchEntryPaths).map(
                (entryPath) => withDplUsageDemand(entryPath, depsHash, dplDemand.demandByEntryPath)
              );
              const chunkedEntries = Array.from(vendorExclude).map(
                (entryPath) => withDplUsageDemand(entryPath, depsHash, dplDemand.demandByEntryPath)
              );
              try {
                const splitResult = native.optimizeDepsParallelSplit(batchEntries, chunkedEntries, ionifyDir, "exact");
                for (const err of splitResult.errors ?? []) {
                  logWarn(`[deps] WARN (parallel split): ${err}`);
                }
              } catch (err) {
                logWarn(`[deps] WARN: Parallel split failed, falling back: ${String(err)}`);
                await ensureOptimizedDeps({
                  rootDir,
                  ionifyDir,
                  depsHash,
                  depsRoot,
                  config,
                  resolvedEntries: entries,
                  allowedRoots: workspace.allowedRoots,
                  excludeEntryPaths: vendorExclude,
                  publishGeneration: false
                });
              }
              await publishUpFrontDepsGeneration({
                ionifyDir,
                rootDir,
                depsRoot,
                depsHash,
                resolvedEntries: entries,
                allowedRoots: workspace.allowedRoots,
                config,
                runtimeDemands: dplDemand.runtimeDemands ?? void 0
              });
            } else {
              await publishUpFrontDepsGeneration({
                ionifyDir,
                rootDir,
                depsRoot,
                depsHash,
                resolvedEntries: entries,
                allowedRoots: workspace.allowedRoots,
                config
              });
            }
            splitAdmitted = true;
          } finally {
            if (splitAttempt) native.depsGenerationEnd(depsRoot, splitAdmitted);
          }
        }
        try {
          const packs = await prepareProductionAutoCorePack({ rootDir, ionifyDir, depsHash, depsRoot, config });
          if (packs.reasons && packs.reasons.length) {
            logWarn(`[deps] Production packs unavailable (${packs.reasons.join(", ")}). Skipping.`);
          } else if (packs.didWork) {
            logInfo(`Production packs ready in ${Date.now() - packsStart}ms (CAS-first, rust-parallel)`);
          } else {
            logInfo(`Production packs ready in ${Date.now() - packsStart}ms (cached)`);
          }
        } catch (err) {
          if (err instanceof VendorPackMembershipError) throw err;
          logWarn(`[deps] WARN: Production pack prep failed: ${String(err)}`);
        }
      } else {
        await ensureOptimizedDeps({
          rootDir,
          ionifyDir,
          depsHash,
          depsRoot,
          config,
          resolvedEntries: entries,
          allowedRoots: workspace.allowedRoots,
          excludeEntryPaths: vendorExclude ?? void 0
        });
        const packsStart2 = Date.now();
        try {
          const packs = await prepareProductionAutoCorePack({
            rootDir,
            ionifyDir,
            depsHash,
            depsRoot,
            config
          });
          if (packs.reasons && packs.reasons.length) {
            logWarn(`[deps] Production packs unavailable (${packs.reasons.join(", ")}). Skipping.`);
          } else if (packs.didWork) {
            logInfo(`Production packs ready in ${Date.now() - packsStart2}ms (CAS-first)`);
          } else {
            logInfo("Production packs ready (cached)");
          }
        } catch (err) {
          if (err instanceof VendorPackMembershipError) throw err;
          logWarn(`[deps] WARN: Production pack prep failed: ${String(err)}`);
        }
      }
    } else {
      await ensureOptimizedDeps({
        rootDir,
        ionifyDir,
        depsHash,
        depsRoot,
        config,
        resolvedEntries: entries,
        allowedRoots: workspace.allowedRoots
      });
      if (vendorPacksManualConfigured) {
        const depsManifestIndexForPacks = loadDepsManifestIndex(depsRoot);
        const packsStart = Date.now();
        try {
          const packs = await prepareProductionManualPacks({
            rootDir,
            ionifyDir,
            depsHash,
            depsRoot,
            config,
            resolvedEntries: entries,
            allowedRoots: workspace.allowedRoots,
            depsManifestIndex: depsManifestIndexForPacks
          });
          if (packs.reasons && packs.reasons.length) {
            logWarn(`[deps] Production packs unavailable (${packs.reasons.join(", ")}). Skipping.`);
          } else if (packs.didWork) {
            logInfo(`Production packs ready in ${Date.now() - packsStart}ms (CAS-first)`);
          } else {
            logInfo("Production packs ready (cached)");
          }
        } catch (err) {
          logWarn(`[deps] WARN: Production pack prep failed: ${String(err)}`);
        }
      }
    }
    const depStops = skipDepsAuthorityForCanonicalPlan ? [] : loadDepStopsFromManifest(depsRoot);
    logBuildProfile("depsAuthorityAndPacks", depsPhaseStart);
    if (coldDerivation && !options.depsOnly && !skipDepsAuthorityForCanonicalPlan && native?.graphRecordBatch) {
      const phaseCStart = Date.now();
      const phaseCGraphReady = ensureNativeGraph(
        path30.join(ionifyDir, "graph.db"),
        computeGraphVersion(rawVersionInputs),
        { retryMs: 1500, retryIntervalMs: 50 }
      );
      const coldRecords = coldCanonicalGraphRecords(coldDerivation, depStops, workspace.workspaceRoot);
      const admitted = phaseCGraphReady ? native.graphRecordBatch(coldRecords) : -1;
      if (admitted >= 0) flushSharedNativeGraph("cold graph projection");
      logBuildProfile("coldCanonicalGraphProjection", phaseCStart);
      logInfo(
        `[C3-c] Phase C graph projection: ready=${phaseCGraphReady} app=${coldDerivation.appRecords.length} depLeaf=${coldRecords.length - coldDerivation.appRecords.length} admitted=${admitted}`
      );
    }
    logTopologyValidationProfile(depsRoot);
    if (options.depsOnly) {
      writeDepsMeasurementArtifacts(depsRoot);
      logInfo(
        `[deps] optimize-all: snapshot ready at .ionify/deps/${depsHash}/ (skipping bundler, no dist/ output).`
      );
      return {
        depsHash,
        canonicalPlan: sourceOnlyCanonicalPlan,
        derivation: coldDerivation ? "cold-canonical" : void 0,
        coldGraphRecords: coldDerivation ? coldCanonicalGraphRecords(coldDerivation, depStops, workspace.workspaceRoot) : void 0
      };
    }
    const federationExposeEntries = collectFederationExposeEntryPaths(config, rootDir);
    const buildEntries = Array.from(
      /* @__PURE__ */ new Set([...entries ?? [], ...federationExposeEntries])
    );
    logInfo("Building...");
    const planStart = Date.now();
    const publishedPlanCandidate = earlyPublishedPlan;
    logBuildProfileDuration("publishedProductionPlanReread", 0);
    const publishedPlan = publishedPlanCandidate && !sourceOnlyCanonicalPlan && earlySourceFreshnessAudit?.current === true && dplLinkedSourcesCurrent() && publishedPlanBoundToDepsGeneration(publishedPlanCandidate, depsRoot, workspace.workspaceRoot) ? publishedPlanCandidate : null;
    if (publishedPlanCandidate && !publishedPlan && cssOnlyMutation) {
      logInfo(
        `[PRA] Published Production Plan admitted for a CSS-only change (${cssOnlyMutation.cssStaleIds.length} stylesheet(s)); no graph refresh`
      );
    } else if (publishedPlanCandidate && !publishedPlan) {
      logInfo("[PRA] Published Production Plan source proof is stale; refreshing graph before planning");
    }
    const canonicalMutationPlan = !publishedPlan ? sourceOnlyCanonicalPlan : null;
    let plan = publishedPlan ? publishedPlan : canonicalMutationPlan ? canonicalMutationPlan : await generateBuildPlan(
      buildEntries.length > 0 ? buildEntries : void 0,
      rawVersionInputs,
      depStops,
      buildExternalSpecifiers,
      skipDepsAuthorityForSourceOnlyEdit ? sourceOnlyMutationProof.changedPaths : void 0,
      skipDepsAuthorityForSourceOnlyEdit ? sourceOnlyMutationProof.runtimeMutations : void 0,
      skipDepsAuthorityForSourceOnlyEdit ? publishedPlanCandidate ?? void 0 : void 0,
      skipDepsAuthorityForSourceOnlyEdit ? depsRoot : void 0,
      void 0,
      canonicalBuildContext,
      // OB-35: the DPL generation the Planner measures (IONIFY_DEPS_ROOT, set above).
      depsHash
    );
    logBuildProfile("generateBuildPlan", planStart);
    if (!plan.derivation && (coldDerivation || canonicalMutationPlan || publishedPlan?.derivation === "cold-canonical")) {
      plan.derivation = "cold-canonical";
    }
    if (publishedPlan) {
      logInfo(`[Build] Using published Production Plan (${plan.chunks.length} chunk(s), identity verified)`);
    }
    const totalPlannedModules = plan.chunks.reduce((acc, chunk) => acc + chunk.modules.length, 0);
    logInfo(
      `[Build] Plan ready: entries=${plan.entries.length}, chunks=${plan.chunks.length}, modules=${totalPlannedModules}`
    );
    const readinessRecordReadStart = Date.now();
    const productionReadinessRecord = outputBaseClaimInUse ? recordOnDisk : earlyProductionReadinessRecord;
    logBuildProfile("productionReadinessRecordRead", readinessRecordReadStart);
    const sourceFreshnessPreflightStart = Date.now();
    const sourceFreshnessCurrent = publishedPlan !== null && earlySourceFreshnessAudit?.current === true;
    logBuildProfile("praSourceFreshnessPreflight", sourceFreshnessPreflightStart);
    const verifiedPraForPublishedPlan = publishedPlan !== null && sourceFreshnessCurrent && isVerifiedProductionReadinessForPlan(productionReadinessRecord, {
      configHash,
      workspaceRoot: workspace.workspaceRoot,
      projectRoot: rootDir,
      depsHash,
      plan,
      depsOptimizerOutputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
      emissionInputsHash: productionEmissionInputsHash
    });
    if (verifiedPraForPublishedPlan) {
      logInfo("[PRA] Verified deploy-ready identity for current Production Plan; skipping duplicate canonical dependency readiness probe");
    } else if (productionReadinessRecord?.state === "verified" && publishedPlan !== null && !sourceFreshnessCurrent) {
      logInfo("[PRA] Verified deploy-ready identity found, but source freshness proof is missing or stale; using normal canonical dependency probe");
    }
    const federationGraphStart = Date.now();
    const federationGraph = config?.federation ? new Graph(rawVersionInputs, { ionifyDir }) : null;
    const federationRemoteBindings = config?.federation ? collectFederationRemoteImportBindings(config, rootDir) : /* @__PURE__ */ new Map();
    logBuildProfile("federationGraphSetup", federationGraphStart);
    if (config?.federation && federationGraph) {
      syncFederationGraphNodes(federationGraph, buildFederationConfigGraphNodes(config, rootDir));
      for (const chunk of plan.chunks) {
        for (const mod of chunk.modules) {
          if (mod.kind !== "js") continue;
          let fsPath = typeof mod.fsPath === "string" && mod.fsPath.length > 0 ? mod.fsPath : null;
          if (!fsPath && typeof mod.id === "string" && mod.id.startsWith(WS_MODULE_PREFIX)) {
            fsPath = fromWsModuleId(mod.id, workspace.workspaceRoot);
          }
          const existingNode = fsPath ? federationGraph.getNode(fsPath) : void 0;
          let nextStaticDeps = existingNode?.deps ?? mod.deps ?? [];
          let nextDynamicDeps = existingNode?.dynamicDeps ?? mod.dynamicDeps ?? [];
          if (fsPath && path30.isAbsolute(fsPath) && fs28.existsSync(fsPath)) {
            try {
              const code = fs28.readFileSync(fsPath, "utf8");
              const specs = native?.parseModuleIr ? (native.parseModuleIr(fsPath, code)?.dependencies ?? []).map((dep) => dep.specifier) : extractImports(code, fsPath);
              const { localDeps, externalDeps } = classifyImportSpecifiersForGraph(
                specs,
                fsPath,
                buildExternalSpecifiers
              );
              nextStaticDeps = [...localDeps, ...externalDeps];
              nextDynamicDeps = [];
            } catch {
            }
          }
          const deps = rewriteFederationGraphEdgeIds(nextStaticDeps, federationRemoteBindings);
          const dynamicDeps = rewriteFederationGraphEdgeIds(
            nextDynamicDeps,
            federationRemoteBindings
          );
          if (JSON.stringify(deps) === JSON.stringify(nextStaticDeps) && JSON.stringify(dynamicDeps) === JSON.stringify(nextDynamicDeps)) {
            continue;
          }
          if (fsPath && path30.isAbsolute(fsPath)) {
            federationGraph.recordFile(fsPath, mod.hash ?? existingNode?.hash ?? getCacheKey(mod.id), deps, dynamicDeps, mod.kind);
          } else {
            federationGraph.recordNodeById(mod.id, mod.hash ?? null, deps, dynamicDeps, mod.kind);
          }
        }
      }
    }
    let readinessPlanForIdentity = null;
    if (!verifiedPraForPublishedPlan && !skipDepsAuthorityForCanonicalPlan) {
      const casRoot2 = path30.join(ionifyDir, "cas");
      const canonicalDeps = await prepareCanonicalProductionDependencyPlan({
        plan,
        rootDir,
        ionifyDir,
        depsRoot,
        depsHash,
        resolvedEntries: entries,
        allowedRoots: workspace.allowedRoots,
        casRoot: casRoot2,
        configHash,
        workspaceRoot: workspace.workspaceRoot,
        config,
        vendorMaxBytes: productionChunkPolicy.vendorMaxBytes,
        skipDependencyCoverageRepair: skipDepsAuthorityForCanonicalPlan
      });
      if (canonicalDeps.rerouted > 0 || canonicalDeps.pruned > 0) {
        logInfo(
          `[Build] Deps artifact rerouting: ${canonicalDeps.rerouted} entries rerouted (${canonicalDeps.idRewritten} ids \u2192 artifact identity), ${canonicalDeps.pruned} internal modules pruned${canonicalDeps.sharedPrewarmed > 0 ? `, ${canonicalDeps.sharedPrewarmed} shared artifacts pre-warmed` : ""}, ${canonicalDeps.cssDemandAdmitted} publication CSS modules admitted`
        );
      }
      logBuildProfileDuration("depsReroute", canonicalDeps.rerouteMs);
      logBuildProfileDuration("canonicalDependencyPlan", canonicalDeps.rerouteMs);
    } else {
      logBuildProfileDuration("depsReroute", 0);
      logBuildProfileDuration("canonicalDependencyPlan", 0);
    }
    canonicalDependencyPlanProbeForTests?.(depsRoot);
    const absOutDir = resolvedOutDir.outDirAbs;
    const readinessPlanCloneStart = Date.now();
    readinessPlanForIdentity = plan;
    plan = createEmissionPlanProjection(plan);
    logBuildProfile("readinessPlanClone", readinessPlanCloneStart);
    const moduleRefsById = /* @__PURE__ */ new Map();
    const moduleMetaById = /* @__PURE__ */ new Map();
    const moduleIndexStart = Date.now();
    for (const chunk of plan.chunks) {
      for (const mod of chunk.modules) {
        if (mod.kind !== "js" && mod.kind !== "css") continue;
        let fsPath = typeof mod.fsPath === "string" && mod.fsPath.length > 0 ? mod.fsPath : null;
        if (!fsPath && typeof mod.id === "string" && mod.id.startsWith(WS_MODULE_PREFIX)) {
          fsPath = fromWsModuleId(mod.id, workspace.workspaceRoot);
        }
        if (!fsPath && typeof mod.id === "string" && path30.isAbsolute(mod.id)) {
          fsPath = mod.id;
        }
        if (!fsPath || !path30.isAbsolute(fsPath)) continue;
        mod.fsPath = fsPath;
        const existing = moduleMetaById.get(mod.id);
        if (!existing) {
          moduleMetaById.set(mod.id, {
            fsPath,
            kind: mod.kind,
            hash: typeof mod.hash === "string" && mod.hash.length > 0 ? mod.hash : null,
            proofKind: mod.proofKind ?? null
          });
        }
        const bucket = moduleRefsById.get(mod.id);
        if (bucket) bucket.push(mod);
        else moduleRefsById.set(mod.id, [mod]);
      }
    }
    logBuildProfile("moduleIndex", moduleIndexStart);
    const cssDemandColdPrefetch = await settleCssDemandColdPrefetch();
    if (cssDemandColdPrefetch && isBuildProfileEnabled()) {
      logInfo(
        `[BuildProfile][cssDemandPrefetch] outcome=${cssDemandColdPrefetch.outcome} files=${cssDemandColdPrefetch.files} ms=${cssDemandColdPrefetch.ms} wait_ms=${cssDemandColdPrefetch.waitMs}`
      );
    }
    const cssDemandGraphRegisterStart = Date.now();
    registerCssDemandStylesheets(
      rootDir,
      Array.from(moduleMetaById.values()).filter((meta) => meta.kind === "css" && !meta.fsPath.includes(`${path30.sep}.ionify${path30.sep}`)).map((meta) => meta.fsPath)
    );
    if (skipDepsAuthorityForSourceOnlyEdit) takeCssDemandContentProofCounters();
    const compactCssDemandGraphContent = skipDepsAuthorityForSourceOnlyEdit ? refreshCssDemandGraphContentStamp(
      rootDir,
      sourceOnlyMutationProof.changedPaths
    ) : null;
    if (skipDepsAuthorityForSourceOnlyEdit && isBuildProfileEnabled()) {
      logInfo(`[BuildProfile][cssDemandContentProof] at=compact-refresh ${formatCssDemandContentProofCounters(takeCssDemandContentProofCounters())}`);
    }
    let cssDemandGraphRequired;
    let cssDemandRegisteredFiles;
    let cssDemandNarrowing = null;
    const cssDemandContentFiles = () => {
      if (cssDemandRegisteredFiles.length === 0 && compactCssDemandGraphContent) {
        cssDemandRegisteredFiles = registerCssDemandGraphSourceFiles(rootDir, [], { stableTopology: true });
        if (isBuildProfileEnabled()) logInfo(`[BuildProfile][cssDemandGraph] lateRegistration=${cssDemandRegisteredFiles.length}`);
      }
      cssDemandNarrowing ??= cssDemandBearingFiles(rootDir, cssDemandRegisteredFiles);
      return cssDemandNarrowing.files;
    };
    let cssDemandVirtual;
    const cssDemandVirtualContentRef = () => {
      if (cssDemandVirtual === void 0) {
        cssDemandContentFiles();
        cssDemandVirtual = cssDemandNarrowing ? cssDemandVirtualContent(rootDir, cssDemandNarrowing) : null;
      }
      return cssDemandVirtual;
    };
    let cssDemandGraphContent;
    if (compactCssDemandGraphContent) {
      cssDemandGraphRequired = true;
      cssDemandGraphContent = compactCssDemandGraphContent;
      cssDemandRegisteredFiles = compactCssDemandGraphContent.changed ? registerCssDemandGraphSourceFiles(rootDir, [], { stableTopology: true }) : [];
    } else {
      const cssFactsForStamp = Array.from(moduleMetaById.values()).filter((meta) => meta.kind === "css").map((meta) => {
        if (!meta.hash) return null;
        const cssMeta = readJsonFile2(
          path30.join(getCasArtifactPath(casRoot, configHash, meta.hash), "meta.json")
        );
        if (!cssMeta || cssMeta.version !== CSS_CAS_META_VERSION || cssMeta.baseHash !== meta.hash || !cssMeta.tailwindGraphContent) {
          return null;
        }
        return {
          enabled: cssMeta.tailwindGraphContent.enabled === true,
          files: Number(cssMeta.tailwindGraphContent.files ?? 0)
        };
      });
      cssDemandGraphRequired = requiresCssDemandGraphContentStamp(cssFactsForStamp);
      if (!cssDemandGraphRequired && cssDemandColdPrefetch?.outcome === "done") discardCssDemandColdPrefetchState(rootDir);
      const cssDemandContentSet = cssDemandGraphRequired ? registerCssDemandContentSet(rootDir) : null;
      const cssDemandGraphFiles = cssDemandGraphRequired && !cssDemandContentSet ? Array.from(moduleMetaById.values()).filter((meta) => {
        if (meta.kind !== "js") return false;
        if (meta.fsPath.includes("node_modules") || meta.fsPath.includes("/.ionify/")) return false;
        const clean = meta.fsPath.split("?")[0].split("#")[0].toLowerCase();
        return clean.endsWith(".js") || clean.endsWith(".jsx") || clean.endsWith(".ts") || clean.endsWith(".tsx") || clean.endsWith(".mdx");
      }).map((meta) => meta.fsPath) : [];
      cssDemandRegisteredFiles = cssDemandContentSet ?? registerCssDemandGraphSourceFiles(
        rootDir,
        cssDemandGraphFiles,
        skipDepsAuthorityForSourceOnlyEdit ? { stableTopology: true } : void 0
      );
      const cssDemandParallel = await extractCssDemandSourceFactsParallel(rootDir, cssDemandRegisteredFiles);
      if (isBuildProfileEnabled()) {
        logInfo(
          `[BuildProfile][cssDemandParallel] mode=${cssDemandParallel.mode} reason=${cssDemandParallel.reason ?? "none"} files=${cssDemandParallel.files} needed=${cssDemandParallel.needed} workers=${cssDemandParallel.workers} diskHits=${cssDemandParallel.diskHits} extracted=${cssDemandParallel.extracted} unique=${cssDemandParallel.uniqueCandidates} setup_ms=${cssDemandParallel.setupMsMax} extract_ms=${cssDemandParallel.extractMs} classify_ms=${cssDemandParallel.classifyMs} write_ms=${cssDemandParallel.writeMs} total_ms=${cssDemandParallel.totalMs}`
        );
      }
      cssDemandGraphContent = computeCssDemandGraphContentStamp(
        rootDir,
        skipDepsAuthorityForSourceOnlyEdit ? { stableTopologyChangedFiles: sourceOnlyMutationProof.changedPaths } : void 0
      );
    }
    const cssDemandGraphStamp = cssDemandGraphContent?.stamp ?? null;
    if (isBuildProfileEnabled()) {
      logInfo(
        `[BuildProfile][cssDemandGraph] register_ms=${Date.now() - cssDemandGraphRegisterStart} required=${cssDemandGraphRequired ? 1 : 0} files=${cssDemandGraphContent?.files ?? cssDemandRegisteredFiles.length} stamp=${cssDemandGraphStamp ? cssDemandGraphStamp.slice(0, 12) : "none"} extraction_ms=0 cacheHit=0 cacheMiss=0 tokens=0 ${cssDemandCountersLine()}`
      );
    }
    const moduleOutputs = /* @__PURE__ */ new Map();
    const modulesInPlan = moduleMetaById.size;
    const transformCasProfile = createTransformCasProfile();
    let casHits = 0;
    const sourceOnlyChangedPaths = new Set(
      (skipDepsAuthorityForSourceOnlyEdit ? sourceOnlyMutationProof.changedPaths : []).map((filePath) => path30.resolve(filePath))
    );
    const cssOnlySeedIds = new Set(cssOnlyMutation?.cssStaleIds ?? []);
    const sourceOnlyIncrementalEmission = skipDepsAuthorityForSourceOnlyEdit && (sourceOnlyChangedPaths.size > 0 || cssOnlySeedIds.size > 0) && sourceMutationOutputBase !== null && sourceMutationPlannerChunkIds !== null && sourceOnlyCanonicalPlan !== null && !config?.federation && typeof native?.plannerPublishPublicationContext === "function" && typeof native?.plannerIncrementalPublicationModules === "function";
    const sourceOnlyBaseFilesByChunk = new Map(
      (sourceMutationOutputBase?.artifacts ?? []).map((artifact) => [artifact.id, artifact.files])
    );
    const chunkReusesStylesheetResource = (chunk, changedCss) => {
      const base = sourceOnlyBaseFilesByChunk.get(chunk.id);
      return base !== void 0 && base.css.length <= 1 && chunk.css.every((cssId) => !changedCss.has(cssId));
    };
    const cssDependsOnSourceOnlyChange = (meta) => {
      if (meta.kind !== "css" || !meta.hash) return false;
      const cssMeta = readJsonFile2(path30.join(getCasArtifactPath(casRoot, configHash, meta.hash), "meta.json"));
      if (!cssMeta || !Array.isArray(cssMeta.deps)) return true;
      return cssMeta.deps.some((dep) => typeof dep === "string" && sourceOnlyChangedPaths.has(path30.resolve(dep)));
    };
    const incrementalHydrationSeedIds = sourceOnlyIncrementalEmission ? new Set(
      Array.from(moduleMetaById.entries()).filter(([id, meta]) => {
        if (sourceOnlyChangedPaths.has(path30.resolve(meta.fsPath))) return true;
        if (meta.kind === "css" && cssOnlySeedIds.has(id)) return true;
        if (meta.kind !== "css") return false;
        return cssDemandGraphContent?.changed === true || cssDependsOnSourceOnlyChange(meta);
      }).map(([id]) => id)
    ) : null;
    if (!skipDepsAuthorityForSourceOnlyEdit) {
      const freshnessStart = Date.now();
      const freshnessCacheFile = path30.join(ionifyDir, "source-freshness.v1.json");
      let freshnessCache = {};
      try {
        const parsed = JSON.parse(fs28.readFileSync(freshnessCacheFile, "utf8"));
        if (parsed && typeof parsed === "object") {
          freshnessCache = parsed;
        }
      } catch {
      }
      let staleCount = 0;
      const nextFreshnessCache = {};
      for (const [id, meta] of moduleMetaById.entries()) {
        if (!meta.hash || !meta.fsPath) continue;
        const fp = meta.fsPath;
        if (meta.kind !== "js" && meta.kind !== "css") continue;
        if (!isSourceFreshnessScoped(fp, meta.kind)) continue;
        try {
          const st = fs28.statSync(fp);
          const cacheKey = `${id}
${fp}`;
          const cached = freshnessCache[cacheKey];
          const diskHash = cached && cached.fsPath === fp && cached.dev === st.dev && cached.ino === st.ino && cached.mtimeMs === st.mtimeMs && cached.ctimeMs === st.ctimeMs && cached.size === st.size && typeof cached.hash === "string" && cached.hash.length > 0 ? cached.hash : getCacheKey(fs28.readFileSync(fp));
          nextFreshnessCache[cacheKey] = {
            fsPath: fp,
            dev: st.dev,
            ino: st.ino,
            mtimeMs: st.mtimeMs,
            ctimeMs: st.ctimeMs,
            size: st.size,
            hash: diskHash
          };
          if (diskHash !== meta.hash) {
            meta.hash = diskHash;
            const refs = moduleRefsById.get(id) ?? [];
            for (const ref of refs) ref.hash = diskHash;
            staleCount++;
            if (native?.graphRecord) {
              const firstRef = refs[0];
              const deps = Array.isArray(firstRef?.deps) ? firstRef.deps : [];
              const dynDeps = Array.isArray(firstRef?.dynamicDeps) ? firstRef.dynamicDeps : [];
              try {
                native.graphRecord(id, diskHash, deps, dynDeps, meta.kind, null);
              } catch {
              }
            }
          }
        } catch {
        }
      }
      for (const chunk of plan.chunks) {
        for (const mod of chunk.modules) {
          if (mod.kind !== "asset") continue;
          let fp = typeof mod.fsPath === "string" && mod.fsPath.length > 0 ? mod.fsPath : null;
          if (!fp && typeof mod.id === "string" && mod.id.startsWith(WS_MODULE_PREFIX)) {
            fp = fromWsModuleId(mod.id, workspace.workspaceRoot);
          }
          if (!fp || !path30.isAbsolute(fp)) continue;
          if (!isSourceFreshnessScoped(fp, mod.kind)) continue;
          const cacheKey = `${mod.id}
${fp}`;
          if (nextFreshnessCache[cacheKey]) continue;
          try {
            const st = fs28.statSync(fp);
            const cached = freshnessCache[cacheKey];
            const diskHash = cached && cached.fsPath === fp && cached.dev === st.dev && cached.ino === st.ino && cached.mtimeMs === st.mtimeMs && cached.ctimeMs === st.ctimeMs && cached.size === st.size && typeof cached.hash === "string" && cached.hash.length > 0 ? cached.hash : getCacheKey(fs28.readFileSync(fp));
            nextFreshnessCache[cacheKey] = { fsPath: fp, dev: st.dev, ino: st.ino, mtimeMs: st.mtimeMs, ctimeMs: st.ctimeMs, size: st.size, hash: diskHash };
          } catch {
          }
        }
      }
      if (staleCount > 0) {
        logInfo(`[Build] ${staleCount} source module(s) changed since last graph update \u2014 CAS keys refreshed`);
      }
      try {
        fs28.mkdirSync(ionifyDir, { recursive: true });
        const tmpFreshness = `${freshnessCacheFile}.${process.pid}.${Date.now()}.tmp`;
        fs28.writeFileSync(tmpFreshness, `${JSON.stringify(nextFreshnessCache)}
`, "utf8");
        fs28.renameSync(tmpFreshness, freshnessCacheFile);
      } catch {
      }
      logBuildProfile("freshnessScan", freshnessStart);
    } else {
      logBuildProfileDuration("freshnessScan", 0);
    }
    const praOutputProbeStart = Date.now();
    const verifiedPraOutputReuse = (
      // t2: after a failed content re-proof the stat-based reuse proves nothing about dist.
      verifiedPraForPublishedPlan && productionReadinessRecord && !distContentReproofFailed ? tryVerifyProductionReadinessOutputReuse(absOutDir, productionReadinessRecord) : null
    );
    logBuildProfile("praOutputReadinessProbe", praOutputProbeStart);
    if (verifiedPraOutputReuse) {
      logInfo("[PRA] Verified deploy-ready outputs for current Production Plan; skipping duplicate CAS/dist probes");
      logBuildProfileDuration("casBatchCheck", 0);
      logBuildProfileDuration("casHydration", 0);
      logBuildProfileDuration("distReuseProbe", 0);
      logBuildProfileDuration("emitChunksAndFiles", 0);
      logBuildProfileDuration("writeBuildManifest", 0);
      logBuildProfileDuration("writeAssetsManifest", 0);
      logBuildProfileDuration("emitIndexHtml", 0);
      logBuildProfileDuration("manifestAssetsStats", 0);
      const outputHashHints2 = collectOutputHashHints(verifiedPraOutputReuse.stats);
      const distProof = productionReadinessRecord.proofs.dist;
      const publicAdmission2 = admitPublicOutputs({
        publicDirAbs,
        outDirAbs: absOutDir,
        evidence: productionReadinessRecord,
        canonicalManifestBytes: fs28.readFileSync(path30.join(absOutDir, ROUTING_MANIFEST_FILE)),
        federation: !!config?.federation,
        previousView: Array.isArray(verifiedPraOutputReuse.stats.publicAssets) ? verifiedPraOutputReuse.stats.publicAssets : [],
        previousConflicts: productionReadinessRecord.proofs.publicAssets.conflicts,
        previousReserved: productionReadinessRecord.proofs.publicAssets.reserved ?? [],
        deferRemoval: retainedOutputPaths(verifiedPraOutputReuse.stats)
      });
      logBuildProfileDuration("publicAssetObservation", publicAdmission2.elapsedMs);
      let reuseBuildStatsHash = distProof.buildStatsHash ?? "";
      if (publicAdmission2.publicViewChanged) {
        const statsWriteStart2 = Date.now();
        reuseBuildStatsHash = await writeBuildStatsWithPublicAssets(
          absOutDir,
          verifiedPraOutputReuse.stats,
          publicAdmission2.publicAssets.assets
        );
        logBuildProfileDuration("publicAssetReadiness", publicAdmission2.elapsedMs);
        logBuildProfile("writeBuildStats", statsWriteStart2);
        logInfo("[PAO] Public assets changed; JS/CSS outputs reused, public outputs and build.stats.json updated");
      } else {
        logBuildProfileDuration("publicAssetReadiness", 0);
        logBuildProfileDuration("writeBuildStats", 0);
      }
      if (distProof.manifestHash) outputHashHints2.set(ROUTING_MANIFEST_FILE, distProof.manifestHash);
      if (publicAdmission2.compatibilityManifestHash) {
        outputHashHints2.set(COMPATIBILITY_ROUTING_MANIFEST_FILE, publicAdmission2.compatibilityManifestHash);
      }
      outputHashHints2.set("build.stats.json", reuseBuildStatsHash);
      if (distProof.assetsManifestHash) outputHashHints2.set("manifest.assets.json", distProof.assetsManifestHash);
      if (distProof.indexHtmlHash) outputHashHints2.set("index.html", distProof.indexHtmlHash);
      for (const asset of publicAdmission2.publicAssets.assets) {
        outputHashHints2.set(toPosixPath(asset.file), asset.hash);
      }
      const coreBuildElapsed2 = Date.now() - buildStart;
      logInfo(`Build plan generated \u2192 ${path30.join(absOutDir, ROUTING_MANIFEST_FILE)}`);
      logInfo(`Entries: ${plan.entries.length}, Chunks: ${plan.chunks.length}`);
      logInfo(`Modules in plan: ${modulesInPlan}`);
      logInfo(`CAS hits: PRA verified \u2022 transforms needed: 0`);
      logInfo(`Build complete in ${coreBuildElapsed2}ms`);
      logInfo(`[Build] Time-to-deploy-ready: ${coreBuildElapsed2}ms`);
      logBuildProfileDuration("timeToDeployReady", coreBuildElapsed2);
      logDefineSitesProfile();
      const compression2 = await runPostBuildCompression({
        config,
        absOutDir,
        casRoot,
        outputHashHints: outputHashHints2,
        publicClaims: publicAdmission2.publicClaims,
        previousCompressionManifestHash: productionReadinessRecord?.proofs.compression?.manifestHash ?? null,
        buildStart
      });
      const praEmitStart2 = Date.now();
      try {
        const readinessRecord = createProductionReadinessRecord({
          configHash,
          workspaceRoot: workspace.workspaceRoot,
          projectRoot: rootDir,
          depsHash,
          plan: readinessPlanForIdentity,
          artifacts: verifiedPraOutputReuse.artifacts,
          dist: {
            manifestHash: distProof.manifestHash ?? "",
            buildStatsHash: reuseBuildStatsHash,
            assetsManifestHash: distProof.assetsManifestHash,
            indexHtmlHash: distProof.indexHtmlHash,
            compatibilityManifestHash: publicAdmission2.compatibilityManifestHash,
            outDir: absOutDir
          },
          compression: compression2,
          publicAssets: publicAdmission2.publicAssets,
          depsOptimizerOutputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
          emissionInputsHash: productionEmissionInputsHash,
          // D5: reused output; the audit re-proved this exact binding.
          cssPublication: readRecordedCssPublication(productionReadinessRecord)
        });
        writeProductionReadinessRecord(ionifyDir, readinessRecord);
        clearDistContentProofStamps(ionifyDir, papDistContentProofTokens);
      } catch (err) {
        logWarn(`[PRA] Skipped deploy-ready.v1 emit: ${err instanceof Error ? err.message : String(err)}`);
      }
      logBuildProfile("praEmit", praEmitStart2);
      const slimmingSaved2 = computeBuildSlimmingSavedPercent(depsRoot, depsHash);
      const vendorPacksSaved2 = computeBuildVendorPackRequestsSavedPercent(depsRoot, depsHash);
      logInfo(`Slimming saved: ${typeof slimmingSaved2 === "number" ? `${slimmingSaved2}%` : "0%"}`);
      logInfo(`Vendor packs saved: ${typeof vendorPacksSaved2 === "number" ? `${vendorPacksSaved2}%` : "0%"} requests`);
      return;
    }
    const defineJobs = [];
    const cssDerivedArtifactHashById = /* @__PURE__ */ new Map();
    const jobs = [];
    const moduleDefineMemo = /* @__PURE__ */ new Map();
    let hydrationReads;
    const foldedSourceHashes = sourceTypeFoldedHashes(moduleMetaById.values());
    const baseLoc = (baseHash) => transformLocationSourceHash(baseHash, foldedSourceHashes.has(baseHash));
    const getArtifactHash = (baseHash, kind, dh) => {
      if (kind !== "js") return baseHash;
      if (dh !== void 0) return moduleDefineArtifactHash(baseLoc(baseHash), dh);
      const resolved = moduleDefineOf(baseHash);
      return resolved === null ? getCacheKey(`${baseLoc(baseHash)}|define-unresolved:${defineHash}`) : moduleDefineArtifactHash(baseLoc(baseHash), resolved);
    };
    const jsProofExpectation = (baseHash, artifactHash) => {
      const moduleDefine = moduleDefineOf(baseHash) ?? defineHash;
      return {
        sourceHash: baseHash,
        recipeConfigHash: configHash,
        defineHash: moduleDefine,
        artifactKind: "js",
        variant: moduleDefine ? "define" : "base",
        artifactHash,
        recomputeArtifactHash: (sh, kind, dh) => getArtifactHash(sh, kind === "css" ? "css" : "js", dh)
      };
    };
    const jsBaseProofExpectation = (baseHash) => ({
      sourceHash: baseHash,
      recipeConfigHash: configHash,
      defineHash: "",
      artifactKind: "js",
      variant: "base",
      // D v3: a misread module's base lives at its folded location (baseLoc); every other base at its source hash.
      artifactHash: baseLoc(baseHash),
      recomputeArtifactHash: (sh, kind, dh) => getArtifactHash(sh, kind === "css" ? "css" : "js", dh)
    });
    const moduleDefineOf = (baseHash, baseCode) => {
      if (!defineHash) return "";
      const known = moduleDefineMemo.get(baseHash);
      if (known !== void 0) return known;
      let code = baseCode;
      if (code === void 0) {
        const baseDir = getCasArtifactPath(casRoot, configHash, baseLoc(baseHash));
        if (!admitTransformArtifact(baseDir, jsBaseProofExpectation(baseHash), hydrationReads).admissible) return null;
        try {
          code = readStageText(hydrationReads, path30.join(baseDir, "transformed.js"));
        } catch {
          return null;
        }
      }
      const moduleDefine = moduleDefineHash(applyDefineTransformation(code, defineConfig).fired);
      moduleDefineMemo.set(baseHash, moduleDefine);
      return moduleDefine;
    };
    const casExistsMap = /* @__PURE__ */ new Map();
    const hydratedModuleIds = /* @__PURE__ */ new Set();
    let casBatchCheckMs = 0;
    let casBatchChecked = false;
    let casBatchHashMs = 0;
    const hydrateModules = (ids) => {
      const batch = [];
      for (const id of ids) {
        if (hydratedModuleIds.has(id) || !moduleMetaById.has(id)) continue;
        hydratedModuleIds.add(id);
        batch.push(id);
      }
      if (hydrationReads) {
        const hashOnly = [];
        for (const id of batch) {
          const meta = moduleMetaById.get(id);
          if (meta.kind === "css" || !meta.hash) continue;
          hashOnly.push(
            meta.proofKind === "DplContentHash" ? path30.join(getCasArtifactPath(casRoot, configHash, meta.hash), "transformed.js") : path30.join(getCasArtifactPath(casRoot, configHash, baseLoc(meta.hash)), "transformed.js.map")
          );
        }
        const batchHashStart = Date.now();
        hydrationReads.prime(hashOnly);
        casBatchHashMs += Date.now() - batchHashStart;
      }
      const batchPaths = [];
      for (const id of batch) {
        const meta = moduleMetaById.get(id);
        if (meta.kind !== "css" && meta.hash) {
          const ah = getArtifactHash(meta.hash, meta.kind);
          batchPaths.push(path30.join(getCasArtifactPath(casRoot, configHash, ah), "transformed.js"));
        }
      }
      if (batchPaths.length > 0) {
        const casBatchStart = Date.now();
        const batchExists = native.casBatchCheck(batchPaths);
        casBatchCheckMs += Date.now() - casBatchStart;
        casBatchChecked = true;
        for (let i = 0; i < batchPaths.length; i++) {
          casExistsMap.set(batchPaths[i], batchExists[i]);
        }
        if (hydrationReads) {
          const batchHashStart = Date.now();
          hydrationReads.prime(batchPaths.filter((_, i) => batchExists[i]));
          casBatchHashMs += Date.now() - batchHashStart;
        }
      }
      for (const id of batch) hydrateModule(id, moduleMetaById.get(id));
    };
    const hydrateModule = (id, meta) => {
      const refs = moduleRefsById.get(id) ?? [];
      const baseHashFromPlan = meta.hash;
      const cssNeedsJsWrapper = meta.kind === "css" && (isCssModuleFile(meta.fsPath) || cssImportMode(id) === "module");
      let artifactHashFromPlan = baseHashFromPlan && meta.kind !== "css" ? getArtifactHash(baseHashFromPlan, meta.kind) : null;
      let cssMetaDerivation = null;
      if (meta.kind === "css" && baseHashFromPlan) {
        const baseDir = getCasArtifactPath(casRoot, configHash, baseHashFromPlan);
        let cssMeta = readJsonFile2(path30.join(baseDir, "meta.json"));
        if (!cssMeta) {
          const restoreStart = Date.now();
          const restored = restoreCssArtifactFromGlobalCache(
            configHash,
            baseHashFromPlan,
            casRoot,
            cssNeedsJsWrapper,
            cssDemandGraphStamp,
            cssConfigEffect2()
          );
          transformCasProfile.cssGlobalCacheRestoreMs += Date.now() - restoreStart;
          if (restored.restored) {
            transformCasProfile.cssGlobalCacheRestoreHit += 1;
            cssMeta = readJsonFile2(path30.join(baseDir, "meta.json"));
          } else {
            transformCasProfile.cssGlobalCacheRestoreMiss += 1;
          }
        }
        if (cssMeta && cssMeta.version === CSS_CAS_META_VERSION && cssMeta.baseHash === baseHashFromPlan && typeof cssMeta.pipelineHash === "string" && cssMeta.pipelineHash.length > 0 && cssDepProofIsCurrent(cssMeta.depsProof) && cssMetaAdmitsCurrentTailwindGraph(cssMeta, cssDemandGraphStamp)) {
          const depsAbs = Array.from(
            new Set(
              [...cssMeta.deps ?? [], ...cssMeta.urlDeps ?? []].filter(
                (p) => typeof p === "string" && p.length > 0
              )
            )
          );
          const depsStampHash = computeDepsContentStampHash(
            depsAbs,
            moduleMetaById,
            workspace.workspaceRoot
          );
          artifactHashFromPlan = cssArtifactRecipeHash({
            id,
            baseHash: baseHashFromPlan,
            pipelineHash: cssMeta.pipelineHash,
            depsStampHash,
            modules: cssNeedsJsWrapper,
            tailwindStamp: metaTailwindStampForRecipe(cssMeta),
            configEffect: cssConfigEffectIdentity(cssConfigEffect2(), cssMetaTailwindCompiled(cssMeta.tailwindGraphContent))
          });
          cssMetaDerivation = { cssMeta, baseDir, depsStampHash };
        }
      }
      if (artifactHashFromPlan) {
        for (const ref of refs) ref.hash = artifactHashFromPlan;
      }
      const casDir = artifactHashFromPlan ? getCasArtifactPath(casRoot, configHash, artifactHashFromPlan) : null;
      const casCssFile = casDir ? path30.join(casDir, "transformed.css") : null;
      const casJsFile = casDir ? path30.join(casDir, "transformed.js") : null;
      if (meta.kind === "css") {
        if (casCssFile && fs28.existsSync(casCssFile)) {
          try {
            const css = fs28.readFileSync(casCssFile, "utf8");
            moduleOutputs.set(id, { code: css, type: "css" });
            casHits += 1;
            if (cssMetaDerivation && cssMetaDerivation.cssMeta.artifactHash !== artifactHashFromPlan) {
              profileJsonCasWrite(
                transformCasProfile,
                path30.join(cssMetaDerivation.baseDir, "meta.json"),
                {
                  ...cssMetaDerivation.cssMeta,
                  artifactHash: artifactHashFromPlan,
                  artifactBytesHash: getCacheKey(css),
                  depsStampHash: cssMetaDerivation.depsStampHash
                },
                "base"
              );
            }
            if (cssNeedsJsWrapper && casJsFile && !fs28.existsSync(casJsFile)) {
              const tokensFile = path30.join(casDir, "tokens.json");
              const storedTokens = readJsonFile2(tokensFile);
              if (storedTokens) {
                try {
                  fs28.mkdirSync(casDir, { recursive: true });
                  fs28.writeFileSync(casJsFile, renderCssTokensModule(storedTokens), "utf8");
                } catch {
                }
              }
            }
            return;
          } catch {
          }
        }
        if (baseHashFromPlan && casDir && casCssFile) {
          const baseCasDir = getCasArtifactPath(casRoot, configHash, baseHashFromPlan);
          if (baseCasDir !== casDir) {
            const baseCssArtifact = path30.join(baseCasDir, "transformed.css");
            if (fs28.existsSync(baseCssArtifact)) {
              try {
                const css = fs28.readFileSync(baseCssArtifact, "utf8");
                fs28.mkdirSync(casDir, { recursive: true });
                fs28.writeFileSync(casCssFile, css, "utf8");
                moduleOutputs.set(id, { code: css, type: "css" });
                casHits += 1;
                if (cssNeedsJsWrapper && casJsFile) {
                  const baseTokFile = path30.join(baseCasDir, "tokens.json");
                  const storedTokens = readJsonFile2(baseTokFile);
                  if (storedTokens) {
                    fs28.writeFileSync(casJsFile, renderCssTokensModule(storedTokens), "utf8");
                    try {
                      fs28.writeFileSync(path30.join(casDir, "tokens.json"), JSON.stringify(storedTokens), "utf8");
                    } catch {
                    }
                  }
                }
                return;
              } catch {
              }
            }
          }
        }
      } else {
        const proofKind = meta.proofKind;
        if (proofKind === "DplContentHash") {
          if (baseHashFromPlan) {
            const dplDir = getCasArtifactPath(casRoot, configHash, baseHashFromPlan);
            const dplFile = path30.join(dplDir, "transformed.js");
            const dplArtifactHash = artifactHashFromPlan ?? baseHashFromPlan;
            for (const ref of refs) ref.hash = dplArtifactHash;
            const artFile = path30.join(
              getCasArtifactPath(casRoot, configHash, dplArtifactHash),
              "transformed.js"
            );
            if (fs28.existsSync(dplFile) && casTextFileMatchesHash(dplFile, baseHashFromPlan, hydrationReads)) {
              if (!ensureDplDerivedArtifactSlot({
                sourceFile: dplFile,
                contentHash: baseHashFromPlan,
                derivedFile: artFile,
                reads: hydrationReads
              })) {
                throw new Error(`Failed to repair DPL derived artifact slot for '${id}'`);
              }
              casHits += 1;
              return;
            }
            if (fs28.existsSync(meta.fsPath)) {
              const bytes = fs28.readFileSync(meta.fsPath, "utf8");
              if (getCacheKey(bytes) === baseHashFromPlan) {
                hydrationReads?.forget(dplFile);
                writeTextMarkerAtomic(dplFile, bytes);
                if (!ensureDplDerivedArtifactSlot({
                  sourceFile: dplFile,
                  contentHash: baseHashFromPlan,
                  derivedFile: artFile,
                  reads: hydrationReads
                })) {
                  throw new Error(`Failed to materialize DPL derived artifact slot for '${id}'`);
                }
                casHits += 1;
                return;
              }
            }
          }
        } else if (proofKind === "TransformArtifactProof") {
          const casFile = casDir ? path30.join(casDir, "transformed.js") : null;
          if (casDir && casFile && baseHashFromPlan && artifactHashFromPlan && (casExistsMap.get(casFile) ?? fs28.existsSync(casFile))) {
            const admission = admitTransformArtifact(
              casDir,
              jsProofExpectation(baseHashFromPlan, artifactHashFromPlan),
              hydrationReads
            );
            if (admission.admissible) {
              for (const ref of refs) ref.admittedOutputHash = admission.proof.outputHash;
              casHits += 1;
              return;
            }
          }
        } else {
          throw new Error(
            `[Ionify] Non-self-describing plan: JS consumable '${id}' (${meta.fsPath ?? "?"}) carries no proofKind. A sealed reusable plan must stamp exactly one authority-owned admission contract per consumable module; rebuild to re-stamp (NonReusable).`
          );
        }
      }
      if (meta.kind === "js" && baseHashFromPlan && defineHash) {
        const baseDir = getCasArtifactPath(casRoot, configHash, baseLoc(baseHashFromPlan));
        const baseFile = path30.join(baseDir, "transformed.js");
        const baseAdmission = fs28.existsSync(baseFile) ? admitTransformArtifact(baseDir, jsBaseProofExpectation(baseHashFromPlan), hydrationReads) : null;
        if (baseAdmission?.admissible) {
          try {
            const baseCode = readStageText(hydrationReads, baseFile);
            const moduleDefine = moduleDefineOf(baseHashFromPlan, baseCode);
            const artifactHash2 = moduleDefineArtifactHash(baseLoc(baseHashFromPlan), moduleDefine);
            for (const ref of refs) ref.hash = artifactHash2;
            if (!moduleDefine) {
              for (const ref of refs) ref.admittedOutputHash = baseAdmission.proof.outputHash;
            } else {
              defineJobs.push({ id, artifactHash: artifactHash2, baseHash: baseHashFromPlan, baseCode, moduleDefine });
            }
            casHits += 1;
            return;
          } catch {
          }
        }
      }
      const filePath = meta.fsPath;
      if (!fs28.existsSync(filePath)) {
        throw new Error(`Module missing on disk: ${filePath}`);
      }
      const code = fs28.readFileSync(filePath, "utf8");
      const baseHash = baseHashFromPlan ?? getCacheKey(code);
      if (meta.kind === "js" && isOxcDeclarationMisread(meta.fsPath)) foldedSourceHashes.add(baseHash);
      const artifactHash = meta.kind === "css" ? artifactHashFromPlan ?? baseHash : getArtifactHash(baseHash, meta.kind);
      if (meta.kind !== "css") {
        for (const ref of refs) ref.hash = artifactHash;
      }
      if (meta.kind === "js" && defineHash) {
        const baseDir = getCasArtifactPath(casRoot, configHash, baseLoc(baseHash));
        const baseFile = path30.join(baseDir, "transformed.js");
        const baseAdmission = fs28.existsSync(baseFile) ? admitTransformArtifact(baseDir, jsBaseProofExpectation(baseHash), hydrationReads) : null;
        if (baseAdmission?.admissible) {
          try {
            const baseCode = readStageText(hydrationReads, baseFile);
            const moduleDefine = moduleDefineOf(baseHash, baseCode);
            const moduleArtifactHash = moduleDefineArtifactHash(baseLoc(baseHash), moduleDefine);
            for (const ref of refs) ref.hash = moduleArtifactHash;
            if (!moduleDefine) {
              for (const ref of refs) ref.admittedOutputHash = baseAdmission.proof.outputHash;
            } else {
              defineJobs.push({ id, artifactHash: moduleArtifactHash, baseHash, baseCode, moduleDefine });
            }
            casHits += 1;
            return;
          } catch {
          }
        }
      }
      jobs.push({
        id,
        filePath,
        ext: path30.extname(filePath),
        code,
        kind: meta.kind,
        baseHash,
        artifactHash,
        cssNeedsJsWrapper: meta.kind === "css" ? cssNeedsJsWrapper : void 0
      });
    };
    const changedAssetIds = /* @__PURE__ */ new Set();
    if (sourceOnlyMutationProof.ok && sourceOnlyMutationProof.changedPaths.length > 0) {
      const changed = new Set(sourceOnlyMutationProof.changedPaths.map((filePath) => path30.resolve(filePath)));
      for (const chunk of plan.chunks) {
        for (const mod of chunk.modules) {
          if (mod.kind !== "asset") continue;
          const fsPath = typeof mod.fsPath === "string" && mod.fsPath.length > 0 ? mod.fsPath : typeof mod.id === "string" && mod.id.startsWith(WS_MODULE_PREFIX) ? fromWsModuleId(mod.id, workspace.workspaceRoot) : null;
          if (fsPath && changed.has(path30.resolve(fsPath))) changedAssetIds.add(mod.id);
        }
      }
    }
    const chunkCarriesChangedAsset = (chunk) => (chunk.assets ?? []).some((assetId) => changedAssetIds.has(assetId));
    const hydrationStart = Date.now();
    let incrementalHydrationPublication = null;
    const stageReads = createStageTextReads();
    hydrationReads = stageReads;
    try {
      if (!incrementalHydrationSeedIds) {
        hydrateModules(moduleMetaById.keys());
      } else {
        hydrateModules(incrementalHydrationSeedIds);
        const seedCssIds = Array.from(incrementalHydrationSeedIds).filter(
          (moduleId) => moduleMetaById.get(moduleId)?.kind === "css"
        );
        const isPlainStylesheet = (moduleId, fsPath) => cssImportMode(moduleId) === null && !isCssModuleFile(fsPath);
        let hydratedForCssJobs = null;
        for (; ; ) {
          const cssJobIds = jobs.filter((job) => job.kind === "css").map((job) => job.id).sort();
          const cssJobKey = cssJobIds.join("\n");
          if (cssJobKey === hydratedForCssJobs) break;
          hydratedForCssJobs = cssJobKey;
          incrementalHydrationPublication = native.plannerIncrementalPublicationModules(
            plan,
            Array.from(sourceMutationPlannerChunkIds),
            cssJobIds
          );
          const owners = new Set(incrementalHydrationPublication.affectedChunkIds);
          const changedCss = /* @__PURE__ */ new Set([...seedCssIds, ...cssJobIds]);
          const reassembledStylesheets = /* @__PURE__ */ new Set();
          for (const chunk of plan.chunks) {
            if (!owners.has(chunk.id) || chunkReusesStylesheetResource(chunk, changedCss) && !chunkCarriesChangedAsset(chunk)) continue;
            for (const cssId of chunk.css) reassembledStylesheets.add(cssId);
            for (const mod of chunk.modules) if (mod.kind === "css") reassembledStylesheets.add(mod.id);
          }
          hydrateModules(
            incrementalHydrationPublication.moduleIds.filter((moduleId) => {
              const meta = moduleMetaById.get(moduleId);
              if (!meta || meta.kind !== "css" || !isPlainStylesheet(moduleId, meta.fsPath)) return true;
              return reassembledStylesheets.has(moduleId);
            })
          );
        }
        casHits += Math.max(0, modulesInPlan - hydratedModuleIds.size);
      }
    } finally {
      stageReads.close();
      hydrationReads = void 0;
    }
    if (casBatchChecked) logBuildProfileDuration("casBatchCheck", casBatchCheckMs);
    logBuildProfile("casHydration", hydrationStart);
    {
      const made = stageReads.counts();
      logBuildProfileText(
        "casHydrationReads",
        `reads:${made.reads},hashes:${made.hashes},reusedReads:${made.reusedReads},reusedHashes:${made.reusedHashes},batchHashes:${made.batchHashes},batchAsked:${made.batchAsked},batchMs:${casBatchHashMs}`
      );
    }
    logBuildProfileText(
      "sourceOnlyHydration",
      incrementalHydrationSeedIds ? `seed:${incrementalHydrationSeedIds.size},hydrated:${hydratedModuleIds.size},owners:${incrementalHydrationPublication?.affectedChunkIds.length ?? 0}` : `complete:${hydratedModuleIds.size}`
    );
    const transformsNeeded = jobs.length;
    const percentHits = modulesInPlan > 0 ? Math.round(casHits * 100 / modulesInPlan) : 100;
    const cssJobs = jobs.filter((job) => job.kind === "css");
    const configuredCssWorkers = Number(process.env.IONIFY_CSS_WORKERS || "");
    const cssWorkerCount = Number.isFinite(configuredCssWorkers) && configuredCssWorkers > 0 ? Math.max(1, Math.min(cssJobs.length || 1, Math.floor(configuredCssWorkers))) : cssJobs.length <= 3 ? 1 : Math.max(1, Math.min(cssJobs.length, Math.max(1, Math.floor(os3.cpus().length / 2))));
    const cssResultsPromise = cssJobs.length > 0 ? (async () => {
      const cssStart = Date.now();
      try {
        const cssResults = await executeCssJobs(
          cssJobs.map((job) => ({
            id: job.id,
            filePath: job.filePath,
            ext: job.ext,
            code: job.code,
            rootDir,
            cssModules: job.cssNeedsJsWrapper === true,
            // Content override input for CSSA Tailwind graph narrowing.
            cssDemandGraphFiles: cssDemandContentFiles(),
            // T4: CSSA's observation of those files (the compiler then reads none of them).
            cssDemandVirtualContent: cssDemandVirtualContentRef(),
            // Freshness/identity proof for that content set (main-process computed).
            cssDemandGraphStamp
          })),
          config?.css,
          { workers: cssWorkerCount }
        );
        transformCasProfile.cssCompileWallMs += Date.now() - cssStart;
        transformCasProfile.cssWorkerJobs += cssJobs.length;
        for (const result of cssResults) {
          const deps = Array.isArray(result.deps) ? result.deps.filter((p) => typeof p === "string" && p.length > 0) : [];
          const urlDeps = Array.isArray(result.urlDeps) ? result.urlDeps.filter((p) => typeof p === "string" && p.length > 0) : [];
          const pipelineHash = typeof result.pipelineHash === "string" && result.pipelineHash.length > 0 ? result.pipelineHash : "0";
          const demandStart = Date.now();
          result.cssDemand = buildCssDemandAnalysis({
            rootDir,
            cssFile: result.filePath,
            cssHash: getCacheKey(cssJobs.find((job) => job.id === result.id)?.code ?? ""),
            pipelineHash,
            deps: Array.from(/* @__PURE__ */ new Set([...deps, ...urlDeps]))
          });
          if (result.cssProfile && typeof result.cssProfile === "object") {
            result.cssProfile.cssDemandProofMs = Number(result.cssProfile.cssDemandProofMs ?? 0) + (Date.now() - demandStart);
          }
          addCssCompileProfile(transformCasProfile, result.cssProfile);
        }
        return cssResults;
      } catch (err) {
        transformCasProfile.cssCompileWallMs += Date.now() - cssStart;
        throw err;
      }
    })() : null;
    const defineStart = Date.now();
    for (const job of defineJobs) {
      const cacheDir = getCasArtifactPath(casRoot, configHash, job.artifactHash);
      try {
        const proof = writeTransformArtifact({
          dir: cacheDir,
          bytes: applyDefineReplacements(job.baseCode, defineConfig),
          map: null,
          identity: {
            sourceHash: job.baseHash,
            recipeConfigHash: configHash,
            defineHash: job.moduleDefine,
            artifactKind: "js",
            variant: "define"
          }
        });
        for (const ref of moduleRefsById.get(job.id) ?? []) ref.admittedOutputHash = proof.outputHash;
      } catch {
      }
    }
    if (defineJobs.length > 0) {
      logBuildProfile("defineVariantDerive", defineStart);
    }
    if (jobs.length > 0) {
      const transformStart = Date.now();
      const transformResultsById = /* @__PURE__ */ new Map();
      const nativeHandledIds = /* @__PURE__ */ new Set();
      const jobById = new Map(jobs.map((job) => [job.id, job]));
      const jsJobs = jobs.filter((job) => job.kind === "js");
      const nativeTransformBatch = native?.nativeTransformBatch;
      const reusableMutationByPath = new Map(
        // F3-A: reuse the canonical producer's bytes whenever THIS build's
        // mutation proof produced them (`.ok`), not only on the source-only fast
        // path. A topology/demand change requires Graph + DPL re-admission but
        // does NOT invalidate Transform bytes already produced for the same
        // current source and within-build recipe context. Tier-1 stays a
        // materializer; the sourceHash guard + error check below keep it
        // fail-closed to `nativeTransformBatch`.
        (sourceOnlyMutationProof.ok ? sourceOnlyMutationProof.runtimeMutations : []).flatMap((mutation) => {
          const filePath = mutation.filePath ?? mutation.file_path;
          const sourceHash = mutation.sourceHash ?? mutation.source_hash;
          if (!filePath || !sourceHash || mutation.error || typeof mutation.code !== "string") return [];
          return [[canonicalFsPath(filePath), { ...mutation, sourceHash }]];
        })
      );
      for (const job of jsJobs) {
        const reusable = reusableMutationByPath.get(canonicalFsPath(job.filePath));
        if (!reusable || reusable.sourceHash !== getCacheKey(job.code)) continue;
        nativeHandledIds.add(job.id);
        transformResultsById.set(job.id, {
          id: job.id,
          filePath: reusable.filePath ?? reusable.file_path ?? job.filePath,
          code: reusable.code,
          map: reusable.map ?? void 0,
          type: "js"
        });
        transformCasProfile.nativeJsTransformReuseJobs += 1;
      }
      const nativeTransformJobs = jsJobs.filter((job) => !nativeHandledIds.has(job.id));
      if (typeof nativeTransformBatch === "function" && nativeTransformJobs.length > 0) {
        try {
          const nativeResults = profileElapsed(
            transformCasProfile,
            "nativeJsTransformMs",
            () => nativeTransformBatch(
              nativeTransformJobs.map((job) => ({
                id: job.id,
                filePath: job.filePath,
                ext: job.ext,
                code: job.code
              })),
              parserMode
            )
          );
          transformCasProfile.nativeJsTransformJobs += nativeTransformJobs.length;
          for (const result of nativeResults) {
            const job = jobById.get(result.id);
            if (!job) continue;
            nativeHandledIds.add(result.id);
            transformResultsById.set(result.id, {
              id: result.id,
              filePath: result.filePath ?? result.file_path ?? job.filePath,
              code: result.code,
              map: result.map ?? void 0,
              type: result.type ?? result.kind ?? "js",
              error: result.error ?? void 0
            });
          }
          if (nativeHandledIds.size > 0) {
            logInfo(`[Build] Native transform batch handled ${nativeHandledIds.size} JS module(s)`);
          }
        } catch (err) {
          logWarn(
            `[Build] Native transform batch unavailable; falling back to worker transforms (${err instanceof Error ? err.message : String(err)})`
          );
        }
      }
      if (cssResultsPromise) {
        const cssResults = await cssResultsPromise;
        for (const result of cssResults) {
          transformResultsById.set(result.id, result);
        }
      }
      const workerJobs = jobs.filter((job) => job.kind !== "css" && (job.kind !== "js" || !nativeHandledIds.has(job.id)));
      if (workerJobs.length > 0) {
        const pool = new TransformWorkerPool();
        try {
          const workerStart = Date.now();
          const results = await pool.runMany(
            workerJobs.map((job) => ({
              id: job.id,
              filePath: job.filePath,
              ext: job.ext,
              code: job.code
            }))
          );
          transformCasProfile.workerTransformMs += Date.now() - workerStart;
          transformCasProfile.workerTransformJobs += workerJobs.length;
          for (const result of results) {
            transformResultsById.set(result.id, result);
          }
        } finally {
          await pool.close();
        }
      }
      for (const job of jobs) {
        const result = transformResultsById.get(job.id);
        if (!result) {
          throw new Error(`Transform failed for ${job.filePath}: no transform result returned`);
        }
        if (result.error) {
          throw new Error(`Transform failed for ${result.filePath}: ${result.error}`);
        }
        const isJs = (result.type ?? "js") === "js";
        if (isJs) {
          const baseProof = writeTransformArtifact({
            dir: getCasArtifactPath(casRoot, configHash, baseLoc(job.baseHash)),
            bytes: result.code,
            map: result.map ?? null,
            identity: {
              sourceHash: job.baseHash,
              recipeConfigHash: configHash,
              defineHash: "",
              artifactKind: "js",
              variant: "base"
            }
          });
          const defined = profileElapsed(
            transformCasProfile,
            "defineReplacementMs",
            () => applyDefineTransformation(result.code, defineConfig)
          );
          const finalCode2 = defined.code;
          transformCasProfile.defineReplacementCalls += 1;
          const moduleDefine = defineHash ? moduleDefineHash(defined.fired) : "";
          moduleDefineMemo.set(job.baseHash, moduleDefine);
          const moduleArtifactHash = moduleDefineArtifactHash(baseLoc(job.baseHash), moduleDefine);
          if (moduleArtifactHash !== job.artifactHash) {
            job.artifactHash = moduleArtifactHash;
            for (const ref of moduleRefsById.get(job.id) ?? []) ref.hash = moduleArtifactHash;
          }
          let consumedOutputHash = baseProof.outputHash;
          if (moduleArtifactHash !== baseLoc(job.baseHash)) {
            const variantProof = writeTransformArtifact({
              dir: getCasArtifactPath(casRoot, configHash, moduleArtifactHash),
              bytes: finalCode2,
              map: result.map && finalCode2 === result.code ? result.map : null,
              identity: {
                sourceHash: job.baseHash,
                recipeConfigHash: configHash,
                defineHash: moduleDefine,
                artifactKind: "js",
                variant: "define"
              }
            });
            consumedOutputHash = variantProof.outputHash;
          }
          for (const ref of moduleRefsById.get(job.id) ?? []) ref.admittedOutputHash = consumedOutputHash;
        } else {
          const deps = Array.isArray(result.deps) ? result.deps.filter((p) => typeof p === "string" && p.length > 0) : [];
          const urlDeps = Array.isArray(result.urlDeps) ? result.urlDeps.filter((p) => typeof p === "string" && p.length > 0) : [];
          const pipelineHash = typeof result.pipelineHash === "string" && result.pipelineHash.length > 0 ? result.pipelineHash : "0";
          const cssDemand = result.cssDemand;
          const cssDemandProfile = cssDemand?.profile;
          if (cssDemandProfile && typeof cssDemandProfile === "object") {
            transformCasProfile.cssDemandExtractionMs += Number(cssDemandProfile.extractionMs ?? 0);
            transformCasProfile.cssDemandFilesScanned += Number(cssDemandProfile.filesScanned ?? 0);
            transformCasProfile.cssDemandCacheHit += Number(cssDemandProfile.cacheHits ?? 0);
            transformCasProfile.cssDemandCacheMiss += Number(cssDemandProfile.cacheMisses ?? 0);
            transformCasProfile.cssDemandTokens += Number(cssDemandProfile.tokens ?? 0);
            transformCasProfile.cssDemandProofWriteMs += Number(cssDemandProfile.proofWriteMs ?? 0);
          }
          const tailwindGraphContent = result.tailwindGraphContent;
          if (tailwindGraphContent && typeof tailwindGraphContent === "object") {
            transformCasProfile.cssTailwindGraphContentMs += Number(tailwindGraphContent.ms ?? 0);
            transformCasProfile.cssTailwindGraphContentFiles += Number(tailwindGraphContent.files ?? 0);
            transformCasProfile.cssTailwindGraphContentPlugins += Number(tailwindGraphContent.plugins ?? 0);
            if (tailwindGraphContent.enabled === true) transformCasProfile.cssTailwindGraphContentOptimized += 1;
            if (tailwindGraphContent.fallbackReason) transformCasProfile.cssTailwindGraphContentFallbacks += 1;
            const narrowing = tailwindGraphContent.enabled === true ? cssDemandNarrowing : null;
            transformCasProfile.cssTailwindGraphContentGraphFiles += Number(
              tailwindGraphContent.graphFiles ?? narrowing?.graphFiles ?? 0
            );
            if (tailwindGraphContent.narrowed === true || tailwindGraphContent.narrowed === void 0 && narrowing?.narrowed) {
              transformCasProfile.cssTailwindGraphContentNarrowed += 1;
            }
            const narrowReason = typeof tailwindGraphContent.narrowReason === "string" ? tailwindGraphContent.narrowReason : narrowing ? narrowing.reason ?? `bearing=${narrowing.bearing} noFact=${narrowing.noFact} recipeMismatch=${narrowing.recipeMismatch} uncertain=${narrowing.uncertain}` : null;
            if (narrowReason) transformCasProfile.cssTailwindGraphContentNarrowReason = narrowReason;
          }
          const depsAbs = profileElapsed(
            transformCasProfile,
            "artifactHashBookkeepingMs",
            () => Array.from(new Set([...deps, ...urlDeps].map((p) => path30.resolve(p))))
          );
          transformCasProfile.artifactHashBookkeepingCalls += 1;
          profileElapsed(
            transformCasProfile,
            "artifactHashBookkeepingMs",
            () => recordStructuralGraphFiles(depsAbs, workspace.workspaceRoot, configHash)
          );
          transformCasProfile.artifactHashBookkeepingCalls += 1;
          const configEffect = cssConfigEffect2();
          const proofDepsAbs = cssArtifactProofDeps(depsAbs, configEffect.inputs);
          const depsStampHash = profileElapsed(
            transformCasProfile,
            "artifactHashBookkeepingMs",
            () => computeDepsContentStampHash(
              proofDepsAbs,
              moduleMetaById,
              workspace.workspaceRoot
            )
          );
          transformCasProfile.artifactHashBookkeepingCalls += 1;
          const cssNeedsJsWrapper = job.cssNeedsJsWrapper === true;
          const artifactHash = profileElapsed(
            transformCasProfile,
            "artifactHashBookkeepingMs",
            () => cssArtifactRecipeHash({
              id: job.id,
              baseHash: job.baseHash,
              pipelineHash,
              depsStampHash,
              modules: cssNeedsJsWrapper,
              tailwindStamp: metaTailwindStampForRecipe({ tailwindGraphContent }),
              configEffect: cssConfigEffectIdentity(configEffect, cssMetaTailwindCompiled(tailwindGraphContent))
            })
          );
          transformCasProfile.artifactHashBookkeepingCalls += 1;
          const artifactBytesHash = profileElapsed(
            transformCasProfile,
            "artifactHashBookkeepingMs",
            () => getCacheKey(result.code)
          );
          transformCasProfile.artifactHashBookkeepingCalls += 1;
          cssDerivedArtifactHashById.set(job.id, artifactHash);
          const baseDir = profileElapsed(
            transformCasProfile,
            "artifactHashBookkeepingMs",
            () => getCasArtifactPath(casRoot, configHash, job.baseHash)
          );
          transformCasProfile.artifactHashBookkeepingCalls += 1;
          profileCasMkdir(transformCasProfile, baseDir);
          const meta = {
            version: CSS_CAS_META_VERSION,
            baseHash: job.baseHash,
            artifactHash,
            artifactBytesHash,
            pipelineHash,
            depsStampHash,
            deps: proofDepsAbs.sort(),
            urlDeps: Array.from(new Set(urlDeps.map((p) => path30.resolve(p)))).sort(),
            depsProof: buildCssCasDepProof(proofDepsAbs, moduleMetaById, workspace.workspaceRoot, result.dirDeps ?? null),
            configEffect: cssConfigEffectIdentity(configEffect, cssMetaTailwindCompiled(tailwindGraphContent)),
            modules: cssNeedsJsWrapper,
            generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
            cssDemand: cssDemand?.proof ? {
              proofVersion: Number(cssDemand.proof.proofVersion ?? 0),
              extractorVersion: Number(cssDemand.proof.extractorVersion ?? 0),
              classDemandHash: String(cssDemand.proof.classDemandHash ?? ""),
              dependencyHash: String(cssDemand.proof.dependencyHash ?? ""),
              tokenCount: Number(cssDemand.proof.tokenCount ?? 0),
              sourceFileCount: Array.isArray(cssDemand.proof.sourceFiles) ? cssDemand.proof.sourceFiles.length : 0,
              uncertain: Boolean(cssDemand.proof.uncertain),
              uncertaintyReasons: Array.isArray(cssDemand.proof.uncertaintyReasons) ? cssDemand.proof.uncertaintyReasons.map((reason) => String(reason)).sort() : []
            } : null,
            tailwindGraphContent: tailwindGraphContent ? {
              enabled: tailwindGraphContent.enabled === true,
              tailwindCompiled: tailwindGraphContent.tailwindCompiled === true,
              files: Number(tailwindGraphContent.files ?? 0),
              plugins: Number(tailwindGraphContent.plugins ?? 0),
              configPath: typeof tailwindGraphContent.configPath === "string" ? tailwindGraphContent.configPath : null,
              fallbackReason: typeof tailwindGraphContent.fallbackReason === "string" ? tailwindGraphContent.fallbackReason : null,
              stamp: typeof tailwindGraphContent.stamp === "string" && tailwindGraphContent.stamp.length > 0 ? tailwindGraphContent.stamp : null
            } : null
          };
          profileJsonCasWrite(transformCasProfile, path30.join(baseDir, "meta.json"), meta, "base");
          const artifactDir = profileElapsed(
            transformCasProfile,
            "artifactHashBookkeepingMs",
            () => getCasArtifactPath(casRoot, configHash, artifactHash)
          );
          transformCasProfile.artifactHashBookkeepingCalls += 1;
          profileCasMkdir(transformCasProfile, artifactDir);
          profileCasWrite(transformCasProfile, path30.join(artifactDir, "transformed.css"), result.code, "variant");
          if (cssNeedsJsWrapper) {
            const tokens = result.tokens && typeof result.tokens === "object" ? result.tokens : {};
            const js = renderCssTokensModule(tokens);
            profileCasWrite(transformCasProfile, path30.join(artifactDir, "transformed.js"), js, "variant");
            profileJsonCasWrite(transformCasProfile, path30.join(artifactDir, "tokens.json"), tokens, "variant");
          }
          const globalWriteStart = Date.now();
          const globalFiles = writeCssArtifactToGlobalCache(
            configHash,
            job.baseHash,
            artifactHash,
            casRoot,
            cssNeedsJsWrapper
          );
          transformCasProfile.cssGlobalCacheWriteMs += Date.now() - globalWriteStart;
          transformCasProfile.cssGlobalCacheWriteFiles += globalFiles;
          const refs = moduleRefsById.get(job.id) ?? [];
          for (const ref of refs) ref.hash = artifactHash;
          job.artifactHash = artifactHash;
        }
        const finalCode = isJs ? profileElapsed(
          transformCasProfile,
          "defineReplacementMs",
          () => applyDefineReplacements(result.code, defineConfig)
        ) : result.code;
        if (isJs) transformCasProfile.defineReplacementCalls += 1;
        moduleOutputs.set(job.id, { code: finalCode, type: result.type });
      }
      logBuildProfile("transformsAndCasWrites", transformStart);
      logTransformCasProfile(transformCasProfile);
    }
    if (jobs.length === 0 && (transformCasProfile.cssGlobalCacheRestoreHit > 0 || transformCasProfile.cssGlobalCacheRestoreMiss > 0 || transformCasProfile.cssGlobalCacheRestoreMs > 0)) {
      logTransformCasProfile(transformCasProfile);
    }
    if (cssDerivedArtifactHashById.size) {
      for (const chunk of plan.chunks) {
        for (const mod of chunk.modules) {
          const derived = cssDerivedArtifactHashById.get(mod.id);
          if (derived) mod.hash = derived;
        }
      }
    }
    const debugCss = process.env.IONIFY_DEBUG === "1" || process.env.IONIFY_DEBUG === "true";
    if (debugCss && cssDerivedArtifactHashById.size) {
      const sample = Array.from(cssDerivedArtifactHashById.entries()).slice(0, 5).map(([id, hash]) => `${id}:${hash.slice(0, 8)}`).join(", ");
      logInfo(`[Build][css] derived artifacts: ${sample}`);
      const missing = plan.chunks.flatMap((c) => c.modules).filter((m) => m.kind === "css" && (isCssModuleFile(m.fsPath ?? "") || cssImportMode(m.id) === "module")).filter((m) => !m.hash || typeof m.hash !== "string" || m.hash.length === 0);
      if (missing.length) {
        logWarn(`[Build][css] WARN: missing hashes for ${missing.length} CSS module(s)`);
      }
    }
    const emitPreparationStart = Date.now();
    const minifyEnabled = optimization.minify;
    const mangleEnabled = minifyEnabled;
    const nativeExternalModules = collectNativeExternalModules(plan, buildExternalSpecifiers);
    const federationExposeEntryIds = collectFederationExposeEntryPaths(config, rootDir).map((entry) => toWsModuleId(entry, workspace.workspaceRoot)).filter((entryId) => typeof entryId === "string" && entryId.length > 0);
    const hostEntryIds = (entries ?? []).map((entry) => toWsModuleId(entry, workspace.workspaceRoot)).filter((entryId) => typeof entryId === "string" && entryId.length > 0);
    if (cssOnlyMutation) {
      for (const [cssId, publishedTokens] of cssOnlyMutation.publishedTokens) {
        const artifactHash = moduleRefsById.get(cssId)?.[0]?.hash ?? null;
        const compiled = artifactHash ? canonicalCssTokens(
          readJsonFile2(
            path30.join(getCasArtifactPath(casRoot, configHash, artifactHash), "tokens.json")
          )
        ) : null;
        if (compiled !== publishedTokens) {
          throw new Error(
            `[Build] CSS-only publication: the compiled token map of ${cssId} differs from the published one; refusing to emit (the next build takes the full path).`
          );
        }
      }
    }
    const incrementalEligible = skipDepsAuthorityForSourceOnlyEdit && sourceMutationOutputBase && sourceMutationPlannerChunkIds && !config?.federation;
    let incrementalChunkIds = null;
    if (incrementalEligible && sourceMutationPlannerChunkIds && sourceOnlyCanonicalPlan && native?.plannerPublishPublicationContext) {
      const published = native.plannerPublishPublicationContext(
        // `plan` is the same canonical Planner topology after Transform/DPL
        // hydration has pinned the exact admitted bytes. Passing the earlier
        // source-only snapshot erased those pins on incremental publication.
        plan,
        Array.from(sourceMutationPlannerChunkIds),
        cssJobs.map((job) => job.id)
      );
      sourceMutationPublicationContext = published.handle > 0 ? published.handle : null;
      incrementalChunkIds = Array.from(new Set(published.affectedChunkIds)).sort();
      const hydratedOwners = Array.from(new Set(incrementalHydrationPublication?.affectedChunkIds ?? [])).sort();
      if (!incrementalHydrationPublication || hydratedOwners.length !== incrementalChunkIds.length || hydratedOwners.some((chunkId, index) => chunkId !== incrementalChunkIds[index])) {
        throw new Error(
          `[Build] Source-only publication owners [${incrementalChunkIds.join(", ")}] differ from the hydrated owners [${hydratedOwners.join(", ")}]; refusing to emit chunks whose modules were not admitted.`
        );
      }
    }
    const incrementalChunkIdSet = incrementalChunkIds ? new Set(incrementalChunkIds) : null;
    const changedCssModuleIds = new Set(
      incrementalHydrationSeedIds ? [
        ...Array.from(incrementalHydrationSeedIds).filter(
          (moduleId) => moduleMetaById.get(moduleId)?.kind === "css"
        ),
        ...cssJobs.map((job) => job.id)
      ] : []
    );
    const verifiedResourceStableChunkIds = incrementalChunkIdSet && sourceMutationOutputBase ? plan.chunks.filter(
      (chunk) => incrementalChunkIdSet.has(chunk.id) && chunkReusesStylesheetResource(chunk, changedCssModuleIds) && !chunkCarriesChangedAsset(chunk)
    ).map((chunk) => chunk.id).sort() : [];
    logBuildProfileText(
      "incrementalChunkPublication",
      incrementalChunkIds ? `admitted:${incrementalChunkIds.length},resources-stable:${verifiedResourceStableChunkIds.length}` : "full-emission"
    );
    logBuildProfile("emitPreparation", emitPreparationStart);
    const emitStart = Date.now();
    logBuildProfileDuration("distReuseProbe", 0);
    let emittedPlan = plan;
    logInfo(`[Build] Emitting chunks via native bundler`);
    const emitPlanChunks = (incremental) => emitChunks(absOutDir, plan, moduleOutputs, {
      casRoot,
      versionHash: configHash,
      untrustedPreviousStats: distContentReproofFailed,
      nativePublicationContext: incremental && incrementalChunkIds && sourceMutationPublicationContext ? sourceMutationPublicationContext : void 0,
      nativeOptions: {
        minifier,
        minify: minifyEnabled,
        mangle: mangleEnabled,
        treeshake,
        scopeHoist,
        externalModules: nativeExternalModules,
        federationExposeEntries: federationExposeEntryIds,
        incrementalChunkIds: incremental ? incrementalChunkIds ?? void 0 : void 0,
        incrementalOnly: incremental && incrementalChunkIds ? true : void 0
      },
      incrementalBase: incremental && incrementalChunkIds && sourceMutationOutputBase ? {
        ...sourceMutationOutputBase,
        verifiedResourceStableChunkIds
      } : void 0
    });
    let emission;
    try {
      emission = await emitPlanChunks(true);
    } catch (err) {
      if (!(incrementalChunkIds && err instanceof ChunkLinkError && err.code === "IONIFY_CHUNK_LINK_BASE_UNPROVEN")) throw err;
      logWarn(`[Build] ${err.message}; emitting every chunk instead of the incremental subset`);
      emission = await emitPlanChunks(false);
    }
    const { artifacts: baseArtifacts, stats: baseStats } = emission;
    let artifacts = baseArtifacts;
    let combinedStats = { ...baseStats };
    logBuildProfile("emitChunksAndFiles", emitStart);
    let federationManifest = buildFederationBuildManifest({
      config,
      rootDir,
      workspaceRoot: workspace.workspaceRoot,
      outDir: absOutDir,
      plan: emittedPlan,
      artifacts,
      hostEntryIds
    });
    if (federationManifest?.container?.entry) {
      const containerSpec = buildFederationContainerBuildSpec(federationManifest, absOutDir);
      if (containerSpec) {
        const containerPlan = {
          entries: [containerSpec.moduleId],
          chunks: [
            {
              id: containerSpec.chunkId,
              entry: true,
              shared: false,
              consumers: [containerSpec.moduleId],
              css: [],
              assets: [],
              modules: [
                {
                  id: containerSpec.moduleId,
                  fsPath: containerSpec.moduleId,
                  hash: containerSpec.contractHash,
                  kind: "js",
                  deps: [],
                  dynamicDeps: []
                }
              ]
            }
          ]
        };
        const { artifacts: containerArtifacts, stats: containerStats } = await emitChunks(
          absOutDir,
          containerPlan,
          /* @__PURE__ */ new Map([[containerSpec.moduleId, { code: containerSpec.source, type: "js" }]]),
          {
            casRoot,
            versionHash: configHash,
            untrustedPreviousStats: distContentReproofFailed,
            nativeOptions: {
              minifier,
              minify: minifyEnabled,
              mangle: mangleEnabled,
              treeshake,
              scopeHoist,
              virtualModuleIds: [containerSpec.moduleId],
              virtualModuleSources: [containerSpec.source]
            }
          }
        );
        emittedPlan = {
          entries: plan.entries.slice(),
          chunks: [...plan.chunks, ...containerPlan.chunks]
        };
        artifacts = [...artifacts, ...containerArtifacts];
        combinedStats = { ...combinedStats, ...containerStats };
        federationManifest = buildFederationBuildManifest({
          config,
          rootDir,
          workspaceRoot: workspace.workspaceRoot,
          outDir: absOutDir,
          plan: emittedPlan,
          artifacts,
          hostEntryIds
        });
      }
    }
    if (config?.federation && federationGraph) {
      syncFederationGraphNodes(
        federationGraph,
        mergeFederationGraphNodes(
          buildFederationConfigGraphNodes(config, rootDir),
          buildFederationManifestGraphNodes(federationManifest)
        )
      );
      federationGraph.flush();
    }
    const manifestStart = Date.now();
    const retentionEvidence = readOutputOwnershipEvidence(ionifyDir, workspace.workspaceRoot, rootDir);
    const previousGenerationStart = Date.now();
    const previousGeneration = snapshotPreviousGeneration(absOutDir, retentionEvidence?.proofs.dist ?? null);
    logBuildProfile("previousGenerationClosure", previousGenerationStart);
    if (previousGeneration) {
      const c = previousGeneration.closureCounters;
      logBuildProfileText(
        "previousGenerationClosureFacts",
        `refs:${c.refs} reached:${c.reached} from_records:${c.fromRecords} scanned:${c.scanned} scanned_bytes:${c.scannedBytes} unclosable:${previousGeneration.unclosable}`
      );
      const sp = previousGeneration.split;
      logBuildProfileText(
        "previousGenerationClosureSplit",
        `stats:${sp.statsMs.toFixed(1)} roots:${sp.rootsMs.toFixed(1)} closure:${sp.closureMs.toFixed(1)} retainedPresence:${sp.retainedPresenceMs.toFixed(1)} carried_generations:${previousGeneration.carried.length}`
      );
    }
    delete combinedStats[ROOTS_KEY];
    delete combinedStats[RETAINED_OUTPUTS_KEY];
    delete combinedStats[OUTPUT_REFS_KEY];
    const currentListedOutputs = listedOutputs(combinedStats);
    const retentionPlan = planRetention({
      snapshot: previousGeneration,
      currentListed: currentListedOutputs,
      now: (/* @__PURE__ */ new Date()).toISOString()
    });
    const outputHashHints = collectOutputHashHints(combinedStats);
    const buildManifestStart = Date.now();
    const baseJsByChunk = new Map(
      (sourceMutationOutputBase?.artifacts ?? []).map((artifact) => [artifact.id, artifact.files.js.join("\n")])
    );
    const reusableRoutingManifest = incrementalChunkIds && sourceMutationOutputBase && !federationManifest && incrementalChunkIds.every((chunkId) => verifiedResourceStableChunkIds.includes(chunkId)) && artifacts.length === baseJsByChunk.size && artifacts.every((artifact) => baseJsByChunk.get(artifact.id) === artifact.files.js.join("\n")) ? sourceMutationOutputBase.routingManifest : null;
    const buildManifestInfo = reusableRoutingManifest ?? await writeBuildManifest(absOutDir, emittedPlan, artifacts, {
      federation: federationManifest
    });
    logBuildProfile("writeBuildManifest", buildManifestStart);
    recordOutputHashHint(
      outputHashHints,
      buildManifestInfo
    );
    const assetsManifestStart = Date.now();
    const assetsManifestInfo = await writeAssetsManifest(absOutDir, artifacts);
    logBuildProfile("writeAssetsManifest", assetsManifestStart);
    recordOutputHashHint(outputHashHints, assetsManifestInfo);
    const indexHtmlStart = Date.now();
    const indexHtmlInfo = await emitIndexHtml({
      rootDir,
      outDir: absOutDir,
      source: indexHtmlSource,
      entries: entries ?? [],
      hostEntryIds,
      plan: emittedPlan,
      artifacts,
      envValues,
      envPrefix
    });
    logBuildProfile("emitIndexHtml", indexHtmlStart);
    recordOutputHashHint(outputHashHints, indexHtmlInfo);
    const publicCopyStart = Date.now();
    const outputOwnershipEvidence = readOutputOwnershipEvidence(ionifyDir, workspace.workspaceRoot, rootDir);
    if (indexHtmlInfo === null) {
      const staleIndexAbs = path30.join(absOutDir, "index.html");
      const ownedIndexHash = outputOwnershipEvidence?.proofs.dist.indexHtmlHash ?? null;
      const ownedOutDir = outputOwnershipEvidence?.proofs.dist.outDir;
      if (ownedIndexHash && ownedOutDir && path30.resolve(ownedOutDir) === absOutDir) {
        try {
          if (getCacheKey(fs28.readFileSync(staleIndexAbs)) === ownedIndexHash) {
            fs28.unlinkSync(staleIndexAbs);
            const sidecars = removeOwnedSidecars(staleIndexAbs, ownedIndexHash);
            logInfo(
              `[Build][output] Removed the previous build's index.html (+${sidecars.length} sidecar(s)): this build renders none`
            );
          }
        } catch {
        }
      }
    }
    const publicAdmission = admitPublicOutputs({
      publicDirAbs,
      outDirAbs: absOutDir,
      evidence: outputOwnershipEvidence,
      canonicalManifestBytes: fs28.readFileSync(path30.join(absOutDir, ROUTING_MANIFEST_FILE)),
      federation: !!config?.federation,
      previousView: null,
      deferRemoval: retentionPlan.retainedPaths
    });
    logBuildProfile("publicAssetReadiness", publicCopyStart);
    delete combinedStats.publicAssets;
    if (publicAdmission.publicAssets.assets.length > 0) {
      combinedStats.publicAssets = publicAssetManifestEntries(publicAdmission.publicAssets.assets);
      for (const asset of publicAdmission.publicAssets.assets) {
        outputHashHints.set(asset.file, asset.hash);
      }
    }
    if (publicAdmission.compatibilityManifestHash) {
      outputHashHints.set(COMPATIBILITY_ROUTING_MANIFEST_FILE, publicAdmission.compatibilityManifestHash);
    }
    const relinquishStart = Date.now();
    const currentOutputs = new Set(
      Object.keys(combinedStats).filter((key) => !key.startsWith("__") && key !== "publicAssets")
    );
    try {
      const routing = JSON.parse(fs28.readFileSync(path30.join(absOutDir, ROUTING_MANIFEST_FILE), "utf8"));
      for (const chunk of Array.isArray(routing?.chunks) ? routing.chunks : []) {
        for (const kind of ["js", "css", "assets"]) {
          for (const file of chunk?.files?.[kind] ?? []) currentOutputs.add(toPosixPath(String(file)));
        }
      }
    } catch {
    }
    const relinquishOutcome = relinquishUnreachable({
      outDirAbs: absOutDir,
      ionifyDir,
      candidates: retentionPlan.relinquish,
      isProtected: (rel) => currentOutputs.has(rel) || publicAdmission.publicClaims.has(rel) || ENGINE_RESERVED_PUBLIC_OUTPUTS.has(rel),
      removeOwnedSidecars
    });
    const relinquished = {
      removed: relinquishOutcome.removed,
      sidecars: relinquishOutcome.sidecars,
      retained: relinquishOutcome.changed,
      failed: relinquishOutcome.failed
    };
    if (relinquished.removed.length || relinquished.sidecars.length) {
      logInfo(
        `[Build][output] Removed ${relinquished.removed.length} output file(s) (+${relinquished.sidecars.length} sidecar(s)) of the previous build that no current or retained generation reaches: ${relinquished.removed.join(", ")}`
      );
    }
    if (relinquished.retained.length) {
      logWarn(
        `[Build][output] Left ${relinquished.retained.length} file(s) of the previous build in place because their bytes changed since the engine wrote them (${relinquished.retained.join(", ")})`
      );
    }
    if (relinquished.failed.size) {
      logWarn(
        `[Build][output] Could not remove ${relinquished.failed.size} unreachable output file(s); they stay owned and are retried by the next build or \`ionify purge-outputs\`: ${[...relinquished.failed.keys()].join(", ")}`
      );
    }
    const currentRoots = {};
    const addRoot = (rel, hash) => {
      if (hash && fs28.existsSync(path30.join(absOutDir, rel))) currentRoots[rel] = hash;
    };
    addRoot(ROUTING_MANIFEST_FILE, buildManifestInfo?.hash);
    addRoot("manifest.assets.json", assetsManifestInfo?.hash);
    addRoot("index.html", indexHtmlInfo?.hash);
    addRoot(COMPATIBILITY_ROUTING_MANIFEST_FILE, publicAdmission.compatibilityManifestHash);
    const containerEntry = federationManifest?.container?.entry?.replace(/^\.?\//, "");
    if (containerEntry) addRoot(containerEntry, combinedStats[containerEntry]?.hash);
    combinedStats[ROOTS_KEY] = Object.fromEntries(Object.entries(currentRoots).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
    if (relinquished.failed.size) {
      retentionPlan.record.unreachable = Object.fromEntries([...relinquished.failed].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
    }
    const currentPublishedPaths = /* @__PURE__ */ new Set([
      ...currentOutputs,
      ...Object.keys(currentRoots),
      ...publicAdmission.publicAssets.assets.map((asset) => asset.file)
    ]);
    const retentionAccounting = accountRetention(retentionPlan.record, currentListedOutputs, absOutDir, currentPublishedPaths);
    if (retentionAccounting.warn) retentionPlan.record.lastWarningBytes = retentionAccounting.bytes;
    if (retentionPlan.record.generations.length > 0 || retentionPlan.record.unreachable) {
      combinedStats[RETAINED_OUTPUTS_KEY] = retentionPlan.record;
    }
    if (retentionAccounting.generations > 0) {
      const message = `[Build][output] Retained ${retentionAccounting.generations} previous published generation(s): ${retentionAccounting.files} file(s), ${retentionAccounting.bytes} bytes (+${retentionAccounting.sidecarBytes} bytes of sidecars); current generation ${retentionAccounting.currentBytes} bytes. They stay until proven unreachable or explicitly purged; build history in .ionify is unaffected.`;
      const newest = [...retentionAccounting.perGeneration].sort((a, b) => a.supersededAt < b.supersededAt ? 1 : a.supersededAt > b.supersededAt ? -1 : 0).slice(0, 10);
      const detail = `[Build][output] Retained generations (newest first): ` + newest.map((g) => `${g.gen.slice(0, 12)}${g.kind === "legacy" ? " legacy" : ""}${g.unclosable ? " whole" : ""} ${g.files} file(s)/${g.bytes} bytes`).join("; ") + (retentionAccounting.perGeneration.length > newest.length ? `; +${retentionAccounting.perGeneration.length - newest.length} older (\`ionify purge-outputs\` lists every one)` : "");
      if (retentionAccounting.warn) {
        logWarn(
          `${message} Retained output storage exceeds twice the current generation or grew by more than 50 % since the last warning; review it with \`ionify purge-outputs\` (a dry run by default). Nothing is removed because of size.`
        );
      } else {
        logInfo(message);
      }
      logInfo(detail);
    }
    logBuildProfile("relinquishPreviousGeneration", relinquishStart);
    const outputRefsStart = Date.now();
    const outputRefs = recordOutputReferences({
      outDirAbs: absOutDir,
      candidates: new Map([...listedOutputs(combinedStats), ...publicOutputs(combinedStats)]),
      roots: new Set(Object.keys(currentRoots)),
      previous: previousGeneration?.refs ?? null
    });
    combinedStats[OUTPUT_REFS_KEY] = outputRefs.value;
    logBuildProfile("recordOutputReferences", outputRefsStart);
    logBuildProfileText(
      "recordOutputReferencesFacts",
      `reused:${outputRefs.reused} scanned:${outputRefs.scanned} scanned_bytes:${outputRefs.scannedBytes} unverified:${outputRefs.unverified}`
    );
    const statsWriteStart = Date.now();
    const statsJson = JSON.stringify(combinedStats, null, 2);
    const buildStatsHash = getCacheKey(statsJson);
    if (retentionEvidence) {
      try {
        writeProductionReadinessRecord(ionifyDir, {
          ...retentionEvidence,
          proofs: {
            ...retentionEvidence.proofs,
            dist: {
              ...retentionEvidence.proofs.dist,
              supersededBuildStatsHash: previousGeneration?.statsHash ?? retentionEvidence.proofs.dist.buildStatsHash ?? null,
              pendingBuildStatsHash: buildStatsHash
            }
          }
        });
      } catch (err) {
        logWarn(`[PRA] Skipped pre-commit record: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
    await writeTextFileIfChanged2(path30.join(absOutDir, "build.stats.json"), statsJson);
    outputHashHints.set("build.stats.json", buildStatsHash);
    logBuildProfile("writeBuildStats", statsWriteStart);
    logBuildProfile("manifestAssetsStats", manifestStart);
    const coreBuildElapsed = Date.now() - buildStart;
    logInfo(`Build plan generated \u2192 ${path30.join(absOutDir, ROUTING_MANIFEST_FILE)}`);
    logInfo(`Entries: ${plan.entries.length}, Chunks: ${plan.chunks.length}`);
    logInfo(`Modules in plan: ${modulesInPlan}`);
    logInfo(`CAS hits: ${casHits} (${percentHits}%) \u2022 transforms needed: ${transformsNeeded}`);
    logInfo(`Build complete in ${coreBuildElapsed}ms`);
    logInfo(`[Build] Time-to-deploy-ready: ${coreBuildElapsed}ms`);
    logBuildProfileDuration("timeToDeployReady", coreBuildElapsed);
    logDefineSitesProfile();
    const compression = await runPostBuildCompression({
      config,
      absOutDir,
      casRoot,
      outputHashHints,
      publicClaims: publicAdmission.publicClaims,
      previousCompressionManifestHash: outputOwnershipEvidence?.proofs.compression?.manifestHash ?? null,
      noSidecarReuse: distContentReproofFailed,
      buildStart
    });
    if (publishedPlan === null || !sourceFreshnessCurrent) {
      try {
        writeProductionBuildPlanProof(
          ionifyDir,
          productionPublicationIdentity,
          readinessPlanForIdentity ?? plan,
          defineHash,
          { plan: Date.now() - planStart }
        );
      } catch (err) {
        logWarn(`[Planner] Skipped production plan proof emit: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
    const praEmitStart = Date.now();
    try {
      const readinessRecord = createProductionReadinessRecord({
        configHash,
        workspaceRoot: workspace.workspaceRoot,
        projectRoot: rootDir,
        depsHash,
        plan: readinessPlanForIdentity ?? emittedPlan,
        artifacts,
        dist: {
          manifestHash: buildManifestInfo?.hash ?? hashFileIfExists(path30.join(absOutDir, ROUTING_MANIFEST_FILE)) ?? "",
          buildStatsHash,
          assetsManifestHash: assetsManifestInfo?.hash ?? hashFileIfExists(path30.join(absOutDir, "manifest.assets.json")),
          // OB-42 (A1): only an index.html this build rendered is certified; no fallback to dist bytes.
          indexHtmlHash: indexHtmlInfo?.hash ?? null,
          compatibilityManifestHash: publicAdmission.compatibilityManifestHash,
          outDir: absOutDir
        },
        compression: {
          state: compression.state,
          manifestHash: compression.manifestHash
        },
        publicAssets: publicAdmission.publicAssets,
        depsOptimizerOutputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
        emissionInputsHash: productionEmissionInputsHash,
        // D5: bind the CSS this build published to the inputs it was produced under.
        // G3: only when the recomputed identities are exactly the ones this build emitted.
        cssPublication: (() => {
          const bindingPlan = readinessPlanForIdentity ?? emittedPlan;
          const cssIds = Array.from(
            new Set(bindingPlan.chunks.flatMap((chunk) => chunk.modules.filter((mod) => mod.kind === "css").map((mod) => mod.id)))
          );
          const hydratedArtifactById = /* @__PURE__ */ new Map();
          for (const id of cssIds) {
            if (hydratedModuleIds.has(id)) hydratedArtifactById.set(id, moduleRefsById.get(id)?.[0]?.hash ?? null);
          }
          const bound = bindEmittedCssPublication({
            recomputed: computePlanCssPublication({
              plan: bindingPlan,
              casRoot,
              configHash,
              workspaceRoot: workspace.workspaceRoot,
              cssConfigEffect: cssConfigEffect2
            }),
            cssIds,
            hydratedArtifactById,
            // G1 x G3: a stylesheet this build reused is in the dist the output base proved; under an output-base
            // claim that is the claim's verified record (P0), not the partial record on disk.
            previousBinding: readRecordedCssPublication(outputBaseClaimInUse ? earlyProductionReadinessRecord : productionReadinessRecord)
          });
          if (!bound.binding && bound.mismatch && bound.mismatch !== "unbound") {
            logInfo(`[PRA] CSS publication not bound: ${bound.mismatch} was not emitted under the recomputed identity`);
          }
          return bound.binding;
        })()
      });
      writeProductionReadinessRecord(
        ionifyDir,
        // t2: a build that repaired dist certifies it only after a content re-verify.
        distContentReproofFailed ? reverifyRepairedOutputsOrFailClosed(absOutDir, readinessRecord) : readinessRecord
      );
    } catch (err) {
      logWarn(`[PRA] Skipped deploy-ready.v1 emit: ${err instanceof Error ? err.message : String(err)}`);
    }
    logBuildProfile("praEmit", praEmitStart);
    clearDistContentProofStamps(ionifyDir, papDistContentProofTokens);
    const slimmingSaved = computeBuildSlimmingSavedPercent(depsRoot, depsHash);
    const vendorPacksSaved = computeBuildVendorPackRequestsSavedPercent(depsRoot, depsHash);
    logInfo(`Slimming saved: ${typeof slimmingSaved === "number" ? `${slimmingSaved}%` : "0%"}`);
    logInfo(`Vendor packs saved: ${typeof vendorPacksSaved === "number" ? `${vendorPacksSaved}%` : "0%"} requests`);
  } catch (err) {
    logError("ionify build failed", err);
    throw err;
  }
}
async function runPostBuildCompression(options) {
  const precompressRaw = options.config?.build?.precompress;
  const precompressConfig = precompressRaw && typeof precompressRaw === "object" && !Array.isArray(precompressRaw) ? precompressRaw : null;
  const precompressEnabled = precompressRaw === true || precompressConfig !== null;
  let compressionState = "missing";
  let compressionManifestHash = null;
  if (!precompressEnabled) {
    const removed = await removeSidecarsWhenCompressionDisabled(options.absOutDir, options.publicClaims);
    if (removed.length) {
      logInfo(
        `[Build][compress] build.precompress is off: removed ${removed.length} sidecar(s) left by an earlier build (hosts serve a present sidecar regardless of its content): ${removed.join(", ")}`
      );
    }
    const relinquished = relinquishCompressionManifest(
      options.absOutDir,
      options.previousCompressionManifestHash,
      options.publicClaims
    );
    reportCompressionManifestRelinquish(relinquished, options.absOutDir);
    compressionState = relinquished === "kept-unproven" ? "missing" : "disabled";
    logInfo(`Build total in ${Date.now() - options.buildStart}ms`);
    return { state: compressionState, manifestHash: compressionManifestHash };
  }
  const thresholdRaw = precompressConfig?.thresholdBytes;
  const thresholdBytes = typeof thresholdRaw === "number" && Number.isFinite(thresholdRaw) ? Math.max(0, Math.floor(thresholdRaw)) : 1024;
  const gzipLevelRaw = precompressConfig?.gzipLevel;
  const gzipLevel = typeof gzipLevelRaw === "number" && Number.isFinite(gzipLevelRaw) ? Math.max(0, Math.min(9, Math.floor(gzipLevelRaw))) : 9;
  const brotliQualityRaw = precompressConfig?.brotliQuality;
  const brotliQualityExplicit = typeof brotliQualityRaw === "number" && Number.isFinite(brotliQualityRaw);
  const brotliQuality = brotliQualityExplicit ? Math.max(0, Math.min(11, Math.floor(brotliQualityRaw))) : 11;
  const brotliLargeFile = resolveBrotliLargeFilePolicy(precompressConfig, brotliQualityExplicit);
  const concurrency = resolvePrecompressConcurrency(precompressConfig?.concurrency);
  const emitManifest = precompressConfig?.manifest === false ? false : true;
  const nativeCompressBatchFn = native?.compressBatch?.bind(native);
  const nativeCompressor = nativeCompressBatchFn ? (items) => nativeCompressBatchFn(
    items.map((it) => ({
      id: it.id,
      bytes: it.bytes,
      brotliQuality: it.brotliQuality,
      gzipLevel: it.gzipLevel
    }))
  ) : void 0;
  const compressStart = Date.now();
  const report = await precompressBuildOutputs(options.absOutDir, {
    casRoot: options.casRoot,
    thresholdBytes,
    gzipLevel,
    brotliQuality,
    brotliLargeFile,
    emitManifest,
    concurrency,
    outputHashHints: options.outputHashHints,
    publicClaims: options.publicClaims,
    previousManifestHash: options.previousCompressionManifestHash,
    noSidecarReuse: options.noSidecarReuse === true,
    nativeCompressor
  });
  if (report.staleSidecarsRemoved.length) {
    logInfo(
      `[Build][compress] Removed ${report.staleSidecarsRemoved.length} sidecar(s) of output(s) below the ${thresholdBytes}-byte threshold (left by an earlier build; hosts serve a present sidecar regardless of its content): ${report.staleSidecarsRemoved.join(", ")}`
    );
  }
  if (emitManifest) {
    compressionManifestHash = hashFileIfExists(path30.join(options.absOutDir, "manifest.compression.json"));
    compressionState = compressionManifestHash ? "verified" : "missing";
  } else {
    reportCompressionManifestRelinquish(
      relinquishCompressionManifest(options.absOutDir, options.previousCompressionManifestHash, options.publicClaims),
      options.absOutDir
    );
  }
  const elapsed = Date.now() - compressStart;
  const backendNote = native?.compressBatch ? " [text=rust]" : "";
  logInfo(
    `[Build][compress]${backendNote} ${report.totals.filesWithSidecars}/${report.totals.filesEligible} files precompressed in ${elapsed}ms (parallel=${report.concurrency}, current=${report.totals.filesAlreadyCurrent}, touched=${report.totals.filesTouched}, cas ${report.totals.casHits} hit/${report.totals.casMisses} miss, copied=${report.totals.sidecarsCopiedFromCas}, compressed=${report.totals.sidecarsCompressed}, br ${formatByteDelta(
      report.totals.brotliOriginalBytes
    )}\u2192${formatByteDelta(report.totals.brotliBytes)}, gzip ${formatByteDelta(
      report.totals.gzipOriginalBytes
    )}\u2192${formatByteDelta(report.totals.gzipBytes)})`
  );
  logInfo(`Build total in ${Date.now() - options.buildStart}ms`);
  return { state: compressionState, manifestHash: compressionManifestHash };
}
function readProjectPackageJson2(rootDir) {
  const pkgPath = path30.join(rootDir, "package.json");
  if (!fs28.existsSync(pkgPath)) return null;
  try {
    return JSON.parse(fs28.readFileSync(pkgPath, "utf8"));
  } catch {
    return null;
  }
}
function detectVendorSpecifiers(pkgJson) {
  return detectVendorSpecifiersFor(pkgJson, "build");
}
var VENDOR_ENGINE_ROOT = (() => {
  try {
    return findEngineRoot(fileURLToPath4(import.meta.url));
  } catch {
    return null;
  }
})();
var VendorPackMembershipError = class extends Error {
};
function requestMembersOutsideGroup(depsRoot, requests) {
  const read = native?.depsActivePublications;
  if (!read) return [];
  let publications;
  try {
    publications = read(depsRoot);
  } catch {
    return [];
  }
  const byEntry = /* @__PURE__ */ new Map();
  for (const publication of publications) {
    if (publication.routeActive) byEntry.set(canonicalFsPath(publication.entryPath), publication);
  }
  const members = requests.map((request) => byEntry.get(canonicalFsPath(request.entryPath)));
  const groups = /* @__PURE__ */ new Map();
  for (const member of members) if (member?.chunkGroup) groups.set(member.chunkGroup, (groups.get(member.chunkGroup) ?? 0) + 1);
  if (groups.size === 0) return [];
  const main = [...groups.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0];
  const outside = [];
  requests.forEach((request, index) => {
    const member = members[index];
    if (member && member.chunkGroup !== main) {
      outside.push(`${request.packageLabel} (${member.outFile}, ${member.chunkGroup ? `group ${member.chunkGroup}` : "single"})`);
    }
  });
  return outside;
}
function throwIfVendorMembershipSplit(depsRoot, requests) {
  const outside = requestMembersOutsideGroup(depsRoot, requests);
  if (outside.length === 0) return;
  throw new VendorPackMembershipError(
    `[deps] vendor request member(s) already published outside the core group: ${outside.join("; ")}. The core pack cannot form without them; this generation was formed under a different vendor membership.`
  );
}
function vendorResolverFor(rootDir, pkgJson, vendorSpecifiers) {
  return createVendorResolver({
    rootDir,
    pkgJson,
    requestSpecifiers: vendorSpecifiers,
    resolve: (specifier, fromDir) => native.resolveModule(specifier, fromDir),
    engineRoot: VENDOR_ENGINE_ROOT,
    warn: logWarn
  });
}
var OPTIMIZABLE_DEP_ENTRY_EXTS = /* @__PURE__ */ new Set([
  ".js",
  ".mjs",
  ".cjs",
  ".jsx",
  ".ts",
  ".tsx",
  ".mts",
  ".cts",
  ".json"
]);
function isOptimizableDepEntryPath(entryPath) {
  return OPTIMIZABLE_DEP_ENTRY_EXTS.has(path30.extname(entryPath).toLowerCase());
}
function resolveAutoVendorEntryFsPaths(rootDir, config) {
  if (!native?.resolveModule) return null;
  const optimizeDeps = config?.optimizeDeps ?? {};
  const optimizeExclude = Array.isArray(optimizeDeps.exclude) ? new Set(optimizeDeps.exclude.map((s) => String(s))) : null;
  const pkgJson = readProjectPackageJson2(rootDir);
  const vendorSpecifiers = detectVendorSpecifiers(pkgJson).filter((s) => !optimizeExclude?.has(s));
  if (vendorSpecifiers.length === 0) return /* @__PURE__ */ new Set();
  const result = /* @__PURE__ */ new Set();
  const resolveVendor = vendorResolverFor(rootDir, pkgJson, vendorSpecifiers);
  for (const spec of vendorSpecifiers) {
    try {
      const r = resolveVendor(spec)?.raw;
      const fsPath = r?.fsPath ?? r?.fs_path ?? null;
      if (!fsPath || typeof fsPath !== "string") continue;
      if (!fsPath.includes("node_modules")) continue;
      if (!isOptimizableDepEntryPath(fsPath)) continue;
      result.add(fsPath);
    } catch (err) {
      if (err instanceof VendorRequestError) throw err;
    }
  }
  return result;
}
async function collectDplRequestedEntryPaths(options) {
  let key = null;
  try {
    const optimizeDeps = options.config?.optimizeDeps ?? {};
    key = JSON.stringify([
      path30.resolve(options.rootDir),
      optimizeDeps.exclude ?? null,
      optimizeDeps.include ?? null,
      optimizeDeps.vendor ?? null,
      options.resolvedEntries ?? null,
      options.allowedRoots
    ]);
  } catch {
    key = null;
  }
  let value;
  if (key !== null && dplRequestedEntryPathsMemo && dplRequestedEntryPathsMemo.key === key) {
    dplRequestedEntryCollections.answers += 1;
    value = dplRequestedEntryPathsMemo.value;
  } else {
    dplRequestedEntryCollections.collections += 1;
    const collected = collectDplRequestedEntryPathsUncached(options);
    value = collected;
    if (key !== null) {
      dplRequestedEntryPathsMemo = { key, value: collected };
      collected.catch(() => {
        if (dplRequestedEntryPathsMemo?.value === collected) dplRequestedEntryPathsMemo = null;
      });
    }
  }
  return new Set(await value);
}
var dplRequestedEntryPathsMemo = null;
var dplRequestedEntryCollections = { collections: 0, answers: 0 };
function dplRequestedEntryCollectionCountersForTests() {
  return { ...dplRequestedEntryCollections };
}
async function collectDplRequestedEntryPathsUncached(options) {
  const { rootDir, config } = options;
  const out = /* @__PURE__ */ new Set();
  if (!native?.resolveModule) return out;
  const pkgJson = readProjectPackageJson2(rootDir);
  const optimizeExclude = Array.isArray(config?.optimizeDeps?.exclude) ? new Set(config.optimizeDeps.exclude.map((s) => String(s))) : null;
  const depSpecifiers = Object.keys(pkgJson?.dependencies ?? {});
  const includeSpecifiers = Array.isArray(config?.optimizeDeps?.include) ? config.optimizeDeps.include.map((s) => String(s)) : [];
  const vendorMode = config?.optimizeDeps?.vendor ?? "auto";
  const vendorSpecifiers = vendorMode === false ? [] : Array.isArray(vendorMode) ? vendorMode.map((s) => String(s)) : vendorMode === "auto" ? detectVendorSpecifiers(pkgJson) : [];
  const allSpecifiers = Array.from(
    new Set([...vendorSpecifiers, ...includeSpecifiers, ...depSpecifiers].map((s) => s.trim()).filter(Boolean))
  ).filter((s) => !optimizeExclude?.has(s));
  const vendorRequest = vendorSpecifiers.map((s) => s.trim()).filter(Boolean);
  const vendorSet = new Set(vendorRequest);
  const resolveVendor = vendorResolverFor(rootDir, pkgJson, vendorRequest);
  for (const spec of allSpecifiers) {
    try {
      const r = vendorSet.has(spec) ? resolveVendor(spec)?.raw : native.resolveModule(spec, rootDir);
      const fsPath = r?.fsPath ?? r?.fs_path ?? null;
      if (!fsPath || typeof fsPath !== "string") continue;
      if (!fsPath.includes("node_modules")) continue;
      if (!isOptimizableDepEntryPath(fsPath)) continue;
      out.add(fsPath);
    } catch (err) {
      if (err instanceof VendorRequestError) throw err;
    }
  }
  const usageEntries = await resolveUsageEntries(rootDir, options.resolvedEntries);
  if (usageEntries.length > 0) {
    try {
      const scanned = await scanDepEntryPaths({ rootDir, entries: usageEntries, allowedRoots: options.allowedRoots });
      for (const entry of scanned) {
        if (optimizeExclude?.has(entry.packageName)) continue;
        if (!isOptimizableDepEntryPath(entry.entryPath)) continue;
        out.add(entry.entryPath);
      }
    } catch {
    }
  }
  return out;
}
function packageNameOfEntryPath(entryPath) {
  const match = /[\\/]node_modules[\\/]((?:@[^\\/]+[\\/])?[^\\/]+)[\\/](?!.*[\\/]node_modules[\\/])/.exec(entryPath);
  return match ? match[1].replace(/\\/g, "/") : null;
}
var dplExactRequestMemo = null;
function collectDplExactRequest(options) {
  const key = path30.resolve(options.rootDir);
  if (dplExactRequestMemo && dplExactRequestMemo.key === key) return dplExactRequestMemo.value;
  const value = collectDplExactRequestUncached(options);
  dplExactRequestMemo = { key, value };
  value.catch(() => {
    if (dplExactRequestMemo?.value === value) dplExactRequestMemo = null;
  });
  return value;
}
async function collectDplExactRequestUncached(options) {
  const canonical = (p) => {
    try {
      return fs28.realpathSync.native(p);
    } catch {
      return path30.resolve(p);
    }
  };
  const requested = /* @__PURE__ */ new Set();
  const spellings = /* @__PURE__ */ new Map();
  const addSpelling = (entryPath) => {
    const key = canonical(entryPath);
    const list = spellings.get(key);
    if (list) list.push(entryPath);
    else spellings.set(key, [entryPath]);
    return key;
  };
  for (const entryPath of await collectDplRequestedEntryPaths(options)) requested.add(addSpelling(entryPath));
  const autoVendor = /* @__PURE__ */ new Set();
  for (const entryPath of resolveAutoVendorEntryFsPaths(options.rootDir, options.config) ?? []) {
    autoVendor.add(addSpelling(entryPath));
  }
  for (const entryPath of autoVendor) requested.add(entryPath);
  const optimizeDeps = options.config?.optimizeDeps ?? {};
  const sharedChunksRaw = optimizeDeps.sharedChunks;
  const sharedChunksEnabled = !(sharedChunksRaw === false || sharedChunksRaw === "0" || sharedChunksRaw === 0);
  const packFormation = sharedChunksEnabled && !!native?.optimizeDependenciesChunked && optimizeDeps.sourcemap !== true && optimizeDeps.bundleEsm !== false;
  const vendorPacksRaw = optimizeDeps.vendorPacks ?? false;
  const manualRaw = vendorPacksRaw && typeof vendorPacksRaw === "object" && !Array.isArray(vendorPacksRaw) ? vendorPacksRaw : null;
  const optimizeExclude = Array.isArray(optimizeDeps.exclude) ? new Set(optimizeDeps.exclude.map((s) => String(s))) : null;
  const manualDefs = manualRaw && packFormation ? compileManualPackDefs(manualRaw, optimizeExclude) : [];
  const packOf = (entryPath) => {
    if (vendorPacksRaw === "auto") {
      return packFormation && autoVendor.size > 1 && autoVendor.has(entryPath) ? "vendor:auto" : "batch";
    }
    if (manualRaw) {
      if (manualDefs.length === 0) return "batch";
      const named = [entryPath, ...spellings.get(entryPath) ?? []].find((p) => packageNameOfEntryPath(p) !== null);
      const pkgName = named ? packageNameOfEntryPath(named) : null;
      const subpath = named ? computeSubpathFromEntryPath(named) || null : null;
      const group = classifyManualPackGroup(manualDefs, pkgName, subpath, optimizeExclude);
      return group ? `manual:${group}` : "batch";
    }
    return sharedChunksEnabled && native?.optimizeDependenciesChunked ? "global" : "batch";
  };
  const packs = /* @__PURE__ */ new Map();
  for (const entryPath of requested) {
    const pack = packOf(entryPath);
    const list = packs.get(pack);
    if (list) list.push(entryPath);
    else packs.set(pack, [entryPath]);
  }
  return Array.from(packs, ([pack, entryPaths]) => ({ pack, entryPaths }));
}
async function ensureOptimizedDeps(options) {
  const { rootDir, ionifyDir, depsHash, depsRoot, config, resolvedEntries, allowedRoots, excludeEntryPaths } = options;
  const shouldPublishGeneration = options.publishGeneration !== false;
  const sentinelPath = path30.join(depsRoot, ".verified");
  let skipGlobalRestore = false;
  if (fs28.existsSync(sentinelPath)) {
    const freshness = await checkVerifiedDepsSnapshotFreshness({
      rootDir,
      depsRoot,
      depsHash,
      resolvedEntries,
      allowedRoots,
      config
    });
    if (freshness.fresh) {
      const checkedLabel = freshness.checked > 0 ? `, checked=${freshness.checked}` : "";
      logInfo(`[deps] Skipping optimization (depsHash=${depsHash} already verified${checkedLabel})`);
      depsMeasurementProfile.cacheMode = "local-verified-warm";
      return;
    }
    try {
      fs28.unlinkSync(sentinelPath);
    } catch {
    }
    skipGlobalRestore = true;
    const missingLabel = freshness.missing.length > 0 ? `, missing=${freshness.missing.length}` : "";
    logWarn(
      `[deps] Verified deps snapshot is stale (${freshness.reason ?? "unknown"}${freshness.detail ? `: ${freshness.detail}` : ""}${missingLabel}); repairing`
    );
  }
  if (!skipGlobalRestore && restoreDepArtifactsFromGlobalCache(depsHash, depsRoot, DEPS_OPTIMIZER_OUTPUT_VERSION) && await verifyRestoredDepsSnapshot({
    rootDir,
    depsRoot,
    sentinelPath,
    resolvedEntries,
    allowedRoots,
    config
  })) {
    logInfo(`[deps] Restored from global cache (depsHash=${depsHash})`);
    depsMeasurementProfile.cacheMode = "global-cache-restored-cold";
    return;
  }
  repairUnprovenDplPublications(ionifyDir, depsHash);
  depsMeasurementProfile.cacheMode = depsMeasurementProfile.outputVersionMismatchSeen || hasPriorDepsOutputVersionMismatch(ionifyDir, depsRoot) ? "first-run-after-output-version-bump" : "no-cache-true-cold";
  if (native?.depsPromoteArtifacts) {
    const prevRoot = findPreviousDepsRoot(ionifyDir, depsRoot);
    {
      try {
        const result = native.depsPromoteArtifacts(
          prevRoot,
          depsRoot,
          depsHash,
          DEPS_OPTIMIZER_OUTPUT_VERSION,
          resolveDplTopologyIdentity(config?.optimizeDeps)
        );
        depsMeasurementProfile.promoted += result.promoted;
        depsMeasurementProfile.promotionSkipped += result.skipped;
        if (result.promoted > 0) {
          depsMeasurementProfile.cacheMode = "cross-depshash-promotion";
          logInfo(
            `[deps] Promoted ${result.promoted} artifacts from previous deps dir (${result.skipped} need re-optimization)`
          );
        }
      } catch {
      }
    }
  }
  const generationAttempt = shouldPublishGeneration && typeof native?.depsGenerationBegin === "function" && typeof native?.depsGenerationEnd === "function";
  if (generationAttempt && native.depsGenerationBegin(depsRoot)) {
    logWarn(`[deps] Rolled back an unfinished dependency generation attempt (depsHash=${depsHash})`);
  }
  let generationAdmitted = false;
  try {
    await runDepsOptimization();
    generationAdmitted = true;
  } finally {
    if (generationAttempt) native.depsGenerationEnd(depsRoot, generationAdmitted);
  }
  return;
  async function runDepsOptimization() {
    if (!native?.resolveModule) return;
    if (!native?.optimizeDependenciesChunked && !native?.optimizeDependenciesBatch && !native?.optimizeDependency) {
      return;
    }
    const entryPaths = await collectDplRequestedEntryPaths({ rootDir, config, resolvedEntries, allowedRoots });
    if (entryPaths.size === 0) {
      if (shouldPublishGeneration) {
        await publishUpFrontDepsGeneration({
          ionifyDir,
          rootDir,
          depsRoot,
          depsHash,
          resolvedEntries,
          allowedRoots,
          config
        });
      }
      return;
    }
    if (excludeEntryPaths && excludeEntryPaths.size > 0) {
      for (const p of excludeEntryPaths) entryPaths.delete(p);
    }
    if (entryPaths.size === 0) {
      if (shouldPublishGeneration) {
        await publishUpFrontDepsGeneration({
          ionifyDir,
          rootDir,
          depsRoot,
          depsHash,
          resolvedEntries,
          allowedRoots,
          config
        });
      }
      return;
    }
    fs28.mkdirSync(depsRoot, { recursive: true });
    const dplDemand = await scanDplUsageDemand({
      rootDir,
      depsRoot,
      depsHash,
      resolvedEntries,
      allowedRoots
    });
    const entries = Array.from(entryPaths).map(
      (entryPath) => withDplUsageDemand(entryPath, depsHash, dplDemand.demandByEntryPath)
    );
    const depsSharedChunksRaw = config?.optimizeDeps?.sharedChunks;
    const depsSharedChunksMode = depsSharedChunksRaw === void 0 || depsSharedChunksRaw === "auto" ? "auto" : depsSharedChunksRaw === true ? "1" : depsSharedChunksRaw === false ? "0" : String(depsSharedChunksRaw);
    const depsSharedChunksEnabled = depsSharedChunksMode !== "0";
    const vendorPacks = config?.optimizeDeps?.vendorPacks;
    const vendorPackV2Enabled = vendorPacks === "auto" || !!vendorPacks && typeof vendorPacks === "object" && !Array.isArray(vendorPacks);
    const avoidGlobalChunked = vendorPackV2Enabled;
    if (depsSharedChunksEnabled && !avoidGlobalChunked && native?.optimizeDependenciesChunked) {
      let optimized = false;
      try {
        native.optimizeDependenciesChunked(entries, ionifyDir, "exact");
        optimized = true;
      } catch (error) {
        const reason = String(error?.message ?? error);
        if (reason.includes("DPL demand coverage miss") || reason.includes("DPL duplicate-instance guard")) {
          throw new Error(`[deps] ${reason}`);
        }
        logWarn(`[deps] Chunked dependency optimization failed; falling back (${reason.split("\n")[0]})`);
      }
      if (optimized) {
        if (shouldPublishGeneration) {
          await publishUpFrontDepsGeneration({
            ionifyDir,
            rootDir,
            depsRoot,
            depsHash,
            resolvedEntries,
            allowedRoots,
            config,
            runtimeDemands: dplDemand.runtimeDemands ?? void 0
          });
        }
        return;
      }
    }
    if (native?.optimizeDependenciesBatch) {
      let optimized = false;
      try {
        native.optimizeDependenciesBatch(entries, ionifyDir);
        optimized = true;
      } catch {
      }
      if (optimized) {
        if (shouldPublishGeneration) {
          await publishUpFrontDepsGeneration({
            ionifyDir,
            rootDir,
            depsRoot,
            depsHash,
            resolvedEntries,
            allowedRoots,
            config,
            runtimeDemands: dplDemand.runtimeDemands ?? void 0
          });
        }
        return;
      }
    }
    if (native?.optimizeDependency) {
      for (const entry of entries) {
        try {
          native.optimizeDependency(entry.entryPath, depsHash, false, true, ionifyDir);
        } catch {
        }
      }
    }
    if (shouldPublishGeneration) {
      await publishUpFrontDepsGeneration({
        ionifyDir,
        rootDir,
        depsRoot,
        depsHash,
        resolvedEntries,
        allowedRoots,
        config,
        runtimeDemands: dplDemand.runtimeDemands ?? void 0
      });
    }
  }
}
function toPosixPath(value) {
  return value.split(path30.sep).join("/");
}
var GLOBAL_BUILD_FACT_STORAGE_ENABLED = false;
var GLOBAL_DEP_CACHE_VERSION = "v1";
var GLOBAL_CSS_ARTIFACT_CACHE_VERSION = "v1";
var globalDepSnapshotSequence = 0;
function getGlobalDepCacheParentDir() {
  if (!GLOBAL_BUILD_FACT_STORAGE_ENABLED) return null;
  return path30.join(os3.homedir(), ".ionify", "global", "dep-artifacts", GLOBAL_DEP_CACHE_VERSION);
}
function getGlobalDepCacheDir(depsHash) {
  return path30.join(os3.homedir(), ".ionify", "global", "dep-artifacts", GLOBAL_DEP_CACHE_VERSION, depsHash);
}
function getGlobalCssBaseDir(configHash, baseHash) {
  return path30.join(
    os3.homedir(),
    ".ionify",
    "global",
    "css-artifacts",
    GLOBAL_CSS_ARTIFACT_CACHE_VERSION,
    configHash,
    "base",
    baseHash
  );
}
function getGlobalCssArtifactDir(configHash, artifactHash) {
  return path30.join(
    os3.homedir(),
    ".ionify",
    "global",
    "css-artifacts",
    GLOBAL_CSS_ARTIFACT_CACHE_VERSION,
    configHash,
    "artifact",
    artifactHash
  );
}
function restoreCssArtifactFromGlobalCache(configHash, baseHash, casRoot, modules, currentGraphStamp, currentConfigEffect) {
  if (!GLOBAL_BUILD_FACT_STORAGE_ENABLED) return { restored: false, artifactHash: null };
  const globalBaseDir = getGlobalCssBaseDir(configHash, baseHash);
  const globalMetaFile = path30.join(globalBaseDir, "meta.json");
  const cssMeta = readJsonFile2(globalMetaFile);
  if (!cssMeta || cssMeta.version !== CSS_CAS_META_VERSION || cssMeta.baseHash !== baseHash || cssMeta.modules !== modules || typeof cssMeta.artifactHash !== "string" || cssMeta.artifactHash.length === 0 || typeof cssMeta.pipelineHash !== "string" || cssMeta.pipelineHash.length === 0 || typeof cssMeta.depsStampHash !== "string" || cssMeta.depsStampHash.length === 0 || cssMeta.configEffect !== cssConfigEffectIdentity(currentConfigEffect, cssMetaTailwindCompiled(cssMeta.tailwindGraphContent)) || !cssDepProofIsCurrent(cssMeta.depsProof) || !cssMetaAdmitsCurrentTailwindGraph(cssMeta, currentGraphStamp)) {
    return { restored: false, artifactHash: null };
  }
  const artifactHash = cssMeta.artifactHash;
  const globalArtifactDir = getGlobalCssArtifactDir(configHash, artifactHash);
  const globalCssFile = path30.join(globalArtifactDir, "transformed.css");
  if (!fs28.existsSync(globalCssFile)) return { restored: false, artifactHash: null };
  if (cssMeta.artifactBytesHash) {
    try {
      if (getCacheKey(fs28.readFileSync(globalCssFile)) !== cssMeta.artifactBytesHash) {
        return { restored: false, artifactHash: null };
      }
    } catch {
      return { restored: false, artifactHash: null };
    }
  }
  const localBaseDir = getCasArtifactPath(casRoot, configHash, baseHash);
  const localArtifactDir = getCasArtifactPath(casRoot, configHash, artifactHash);
  if (!copyFileWithHardlinkFallback(globalMetaFile, path30.join(localBaseDir, "meta.json"))) {
    return { restored: false, artifactHash: null };
  }
  if (!copyFileWithHardlinkFallback(globalCssFile, path30.join(localArtifactDir, "transformed.css"))) {
    return { restored: false, artifactHash: null };
  }
  if (modules) {
    const globalTokensFile = path30.join(globalArtifactDir, "tokens.json");
    if (!fs28.existsSync(globalTokensFile)) return { restored: false, artifactHash: null };
    if (!copyFileWithHardlinkFallback(globalTokensFile, path30.join(localArtifactDir, "tokens.json"))) {
      return { restored: false, artifactHash: null };
    }
    const globalJsFile = path30.join(globalArtifactDir, "transformed.js");
    if (fs28.existsSync(globalJsFile)) {
      copyFileWithHardlinkFallback(globalJsFile, path30.join(localArtifactDir, "transformed.js"));
    }
  }
  return { restored: true, artifactHash };
}
function writeCssArtifactToGlobalCache(configHash, baseHash, artifactHash, casRoot, modules) {
  if (!GLOBAL_BUILD_FACT_STORAGE_ENABLED) return 0;
  let files = 0;
  const localBaseDir = getCasArtifactPath(casRoot, configHash, baseHash);
  const localArtifactDir = getCasArtifactPath(casRoot, configHash, artifactHash);
  const globalBaseDir = getGlobalCssBaseDir(configHash, baseHash);
  const globalArtifactDir = getGlobalCssArtifactDir(configHash, artifactHash);
  if (copyFileWithHardlinkFallback(path30.join(localBaseDir, "meta.json"), path30.join(globalBaseDir, "meta.json"))) files += 1;
  if (copyFileWithHardlinkFallback(
    path30.join(localArtifactDir, "transformed.css"),
    path30.join(globalArtifactDir, "transformed.css")
  )) files += 1;
  if (modules) {
    if (copyFileWithHardlinkFallback(
      path30.join(localArtifactDir, "transformed.js"),
      path30.join(globalArtifactDir, "transformed.js")
    )) files += 1;
    if (copyFileWithHardlinkFallback(path30.join(localArtifactDir, "tokens.json"), path30.join(globalArtifactDir, "tokens.json"))) {
      files += 1;
    }
  }
  return files;
}
function dplSnapshotSatisfiesPublicationContract(depsRoot, outputVersion) {
  const publications = readDplSnapshotPublicationFacts(depsRoot, outputVersion);
  if (publications === null || publications.length === 0) return false;
  try {
    const parsed = JSON.parse(fs28.readFileSync(path30.join(depsRoot, "manifest.json"), "utf8"));
    const entries = parsed?.entries && typeof parsed.entries === "object" ? Object.values(parsed.entries) : [];
    if (entries.length === 0) return false;
    return entries.every((entry) => {
      if (!entry || typeof entry !== "object") return false;
      if (entry.outputVersion !== outputVersion) return false;
      if (typeof entry.outFile !== "string" || entry.outFile.length === 0) return false;
      if (typeof entry.entryPath !== "string" || entry.entryPath.length === 0) return false;
      if (typeof entry.packageName !== "string" || entry.packageName.length === 0) return false;
      if (typeof entry.packageVersion !== "string" || entry.packageVersion.length === 0) return false;
      if (typeof entry.packageSubpath !== "string" || entry.packageSubpath.length === 0) return false;
      if (typeof entry.packageRoot !== "string") return false;
      if (entry.runtimeFormat !== "esm" && entry.runtimeFormat !== "cjs" && entry.runtimeFormat !== "unknown") return false;
      if (entry.sideEffects !== "none" && entry.sideEffects !== "present" && entry.sideEffects !== "unknown") return false;
      if (typeof entry.artifactHash !== "string" || entry.artifactHash.length === 0) return false;
      return validateDepsManifestEntryTopology(entry, depsRoot, outputVersion).ok;
    });
  } catch {
    return false;
  }
}
function removeSnapshotMarker(markerPath) {
  try {
    fs28.unlinkSync(markerPath);
    return true;
  } catch (error) {
    if (error?.code === "ENOENT") return true;
    return !fs28.existsSync(markerPath);
  }
}
function replaceSnapshotFileAtomic(src, dst, copyOnly = false) {
  fs28.mkdirSync(path30.dirname(dst), { recursive: true });
  const sequence = globalDepSnapshotSequence++;
  const tempPath = path30.join(
    path30.dirname(dst),
    `.${path30.basename(dst)}.tmp-${process.pid}-${sequence}`
  );
  try {
    if (copyOnly) {
      fs28.copyFileSync(src, tempPath);
    } else {
      try {
        fs28.linkSync(src, tempPath);
      } catch {
        fs28.copyFileSync(src, tempPath);
      }
    }
    try {
      fs28.renameSync(tempPath, dst);
    } catch {
      if (!removeSnapshotMarker(dst)) throw new Error(`Cannot replace snapshot file: ${dst}`);
      fs28.renameSync(tempPath, dst);
    }
  } finally {
    try {
      fs28.unlinkSync(tempPath);
    } catch {
    }
  }
}
function writeTextMarkerAtomic(markerPath, value) {
  fs28.mkdirSync(path30.dirname(markerPath), { recursive: true });
  const sequence = globalDepSnapshotSequence++;
  const tempPath = path30.join(
    path30.dirname(markerPath),
    `.${path30.basename(markerPath)}.tmp-${process.pid}-${sequence}`
  );
  try {
    fs28.writeFileSync(tempPath, value);
    try {
      fs28.renameSync(tempPath, markerPath);
    } catch {
      if (!removeSnapshotMarker(markerPath)) throw new Error(`Cannot replace snapshot marker: ${markerPath}`);
      fs28.renameSync(tempPath, markerPath);
    }
  } finally {
    try {
      fs28.unlinkSync(tempPath);
    } catch {
    }
  }
}
function snapshotEntryIsMutableControl(entry) {
  return entry === ".verified" || entry.endsWith(".json");
}
function snapshotEntryIsAttemptState(entry) {
  return entry === ".manifest.admitted" || entry === ".publication.lock" || /^\..+\.tmp-\d+-\d+$/.test(entry);
}
function localManifestMatchesSnapshot(globalDir, localDepsRoot) {
  let local;
  try {
    local = fs28.readFileSync(path30.join(localDepsRoot, "manifest.json"));
  } catch {
    return true;
  }
  try {
    return local.equals(fs28.readFileSync(path30.join(globalDir, "manifest.json")));
  } catch {
    return false;
  }
}
function restoreDepArtifactsSnapshot(globalDir, localDepsRoot, outputVersion) {
  if (!localManifestMatchesSnapshot(globalDir, localDepsRoot)) return false;
  const globalSentinel = path30.join(globalDir, ".verified");
  if (!fs28.existsSync(globalSentinel)) return false;
  if (!dplSnapshotSatisfiesPublicationContract(globalDir, outputVersion)) {
    removeSnapshotMarker(globalSentinel);
    return false;
  }
  try {
    fs28.mkdirSync(localDepsRoot, { recursive: true });
    if (!removeSnapshotMarker(path30.join(localDepsRoot, ".verified"))) return false;
    const entries = fs28.readdirSync(globalDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name === ".verified" || snapshotEntryIsAttemptState(entry.name)) continue;
      if (!entry.isFile()) return false;
      const src = path30.join(globalDir, entry.name);
      const dst = path30.join(localDepsRoot, entry.name);
      replaceSnapshotFileAtomic(src, dst, snapshotEntryIsMutableControl(entry.name));
    }
    return true;
  } catch {
    removeSnapshotMarker(path30.join(localDepsRoot, ".verified"));
    return false;
  }
}
function restoreDepArtifactsFromGlobalCache(depsHash, localDepsRoot, outputVersion) {
  if (!GLOBAL_BUILD_FACT_STORAGE_ENABLED) return false;
  return restoreDepArtifactsSnapshot(getGlobalDepCacheDir(depsHash), localDepsRoot, outputVersion);
}
function publishDepArtifactsSnapshot(localDepsRoot, globalDir, outputVersion) {
  const localSentinel = path30.join(localDepsRoot, ".verified");
  const globalSentinel = path30.join(globalDir, ".verified");
  if (!fs28.existsSync(localSentinel)) return false;
  if (!dplSnapshotSatisfiesPublicationContract(localDepsRoot, outputVersion)) {
    return false;
  }
  try {
    fs28.mkdirSync(globalDir, { recursive: true });
    if (!removeSnapshotMarker(globalSentinel)) return false;
    const entries = fs28.readdirSync(localDepsRoot, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name === ".verified" || snapshotEntryIsAttemptState(entry.name)) continue;
      if (!entry.isFile()) throw new Error(`Unsupported dependency snapshot entry: ${entry.name}`);
      const src = path30.join(localDepsRoot, entry.name);
      const dst = path30.join(globalDir, entry.name);
      replaceSnapshotFileAtomic(src, dst, snapshotEntryIsMutableControl(entry.name));
    }
    if (!dplSnapshotSatisfiesPublicationContract(globalDir, outputVersion)) {
      return false;
    }
    replaceSnapshotFileAtomic(localSentinel, globalSentinel, true);
    return true;
  } catch {
    removeSnapshotMarker(globalSentinel);
    return false;
  }
}
function writeDepArtifactsToGlobalCache(depsHash, localDepsRoot, outputVersion) {
  if (!GLOBAL_BUILD_FACT_STORAGE_ENABLED) return;
  publishDepArtifactsSnapshot(localDepsRoot, getGlobalDepCacheDir(depsHash), outputVersion);
}
function repairUnprovenDplPublications(ionifyDir, depsHash) {
  const sweep = native?.depsRepairUnprovenPublications;
  if (!sweep) return { repairs: 0, failure: null };
  try {
    const outcome = sweep(ionifyDir, depsHash);
    if (outcome.republished > 0 || outcome.groups > 0) {
      logWarn(
        `[deps] W5: republished ${outcome.republished} dependency publication(s) and re-formed ${outcome.groups} group(s) whose artifact bytes were missing or corrupt (checked=${outcome.checked})`
      );
    }
    return { repairs: outcome.republished + outcome.groups, failure: null };
  } catch (err) {
    logWarn(`[deps] W5 artifact sweep failed: ${String(err)}`);
    return { repairs: 0, failure: classifyDplSweepFailure(String(err?.message ?? err)) };
  }
}
function findPreviousDepsRoot(ionifyDir, currentDepsRoot) {
  const depsDir = path30.join(ionifyDir, "deps");
  if (!fs28.existsSync(depsDir)) return null;
  try {
    const entries = fs28.readdirSync(depsDir, { withFileTypes: true });
    let best = null;
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const dirPath = path30.join(depsDir, entry.name);
      if (dirPath === currentDepsRoot) continue;
      if (!fs28.existsSync(path30.join(dirPath, ".verified"))) continue;
      if (!fs28.existsSync(path30.join(dirPath, "manifest.json"))) continue;
      try {
        const mtime = fs28.statSync(path30.join(dirPath, ".verified")).mtimeMs;
        if (!best || mtime > best.mtime) best = { mtime, dirPath };
      } catch {
      }
    }
    return best?.dirPath ?? null;
  } catch {
    return null;
  }
}
function createEmissionPlanProjection(plan) {
  return {
    entries: [...plan.entries],
    chunks: plan.chunks.map((chunk) => ({
      ...chunk,
      consumers: [...chunk.consumers ?? []],
      css: [...chunk.css ?? []],
      assets: [...chunk.assets ?? []],
      modules: chunk.modules.map((mod) => ({
        ...mod,
        deps: [...mod.deps ?? []],
        dynamicDeps: [...mod.dynamicDeps ?? []],
        usedExports: mod.usedExports ? [...mod.usedExports] : mod.usedExports,
        dependencyAbi: mod.dependencyAbi ? {
          ...mod.dependencyAbi,
          names: [...mod.dependencyAbi.names],
          imports: mod.dependencyAbi.imports.map((item) => ({
            ...item,
            names: [...item.names]
          }))
        } : mod.dependencyAbi,
        runtimeLinks: mod.runtimeLinks ? mod.runtimeLinks.map((link) => ({ ...link })) : mod.runtimeLinks
      }))
    }))
  };
}
function readPraVerifiedBuildOutputs(outDir) {
  const manifestPath = path30.join(outDir, ROUTING_MANIFEST_FILE);
  const statsPath = path30.join(outDir, "build.stats.json");
  let manifestStat;
  let statsStat;
  let manifest;
  let stats;
  try {
    manifestStat = fs28.statSync(manifestPath);
    statsStat = fs28.statSync(statsPath);
    if (!manifestStat.isFile() || !statsStat.isFile()) return null;
    manifest = JSON.parse(fs28.readFileSync(manifestPath, "utf8"));
    stats = JSON.parse(fs28.readFileSync(statsPath, "utf8"));
  } catch {
    return null;
  }
  if (manifest?.version !== 3) return null;
  const previousChunks = Array.isArray(manifest?.chunks) ? manifest.chunks : [];
  if (previousChunks.length === 0) return null;
  const artifacts = [];
  const allFiles = /* @__PURE__ */ new Set();
  for (const previous of previousChunks) {
    if (!previous || typeof previous.id !== "string") return null;
    const files = {
      js: Array.isArray(previous.files?.js) ? previous.files.js : [],
      css: Array.isArray(previous.files?.css) ? previous.files.css : [],
      assets: Array.isArray(previous.files?.assets) ? previous.files.assets : []
    };
    artifacts.push({ id: previous.id, files });
    for (const rel of [...files.js, ...files.css, ...files.assets]) {
      if (typeof rel === "string" && rel.length > 0) allFiles.add(toPosixPath(rel));
    }
  }
  for (const rel of allFiles) {
    const meta = stats?.[rel];
    if (!meta || typeof meta !== "object") return null;
    if (typeof meta.bytes !== "number" || !Number.isFinite(meta.bytes)) return null;
    if (typeof meta.hash !== "string" || meta.hash.length === 0) return null;
    try {
      const fileStat = fs28.statSync(path30.join(outDir, rel));
      if (!fileStat.isFile()) return null;
      if (fileStat.size !== meta.bytes) return null;
      if (fileStat.mtimeMs > statsStat.mtimeMs + 1) return null;
    } catch {
      return null;
    }
  }
  return {
    artifacts,
    stats,
    routingManifest: {
      file: ROUTING_MANIFEST_FILE,
      bytes: manifestStat.size,
      hash: getCacheKey(fs28.readFileSync(manifestPath))
    }
  };
}
function tryVerifyProductionReadinessOutputReuse(outDir, record) {
  if (record.state !== "verified") return null;
  const distProof = record.proofs.dist;
  if (!distProof.manifestHash || !distProof.buildStatsHash) return null;
  if (record.proofs.publicAssets.conflicts.length > 0) return null;
  const manifestHash = hashFileIfExists(path30.join(outDir, ROUTING_MANIFEST_FILE));
  if (manifestHash !== distProof.manifestHash) return null;
  const buildStatsHash = hashFileIfExists(path30.join(outDir, "build.stats.json"));
  if (buildStatsHash !== distProof.buildStatsHash) return null;
  if (distProof.assetsManifestHash) {
    const assetsManifestHash = hashFileIfExists(path30.join(outDir, "manifest.assets.json"));
    if (assetsManifestHash !== distProof.assetsManifestHash) return null;
  }
  if (distProof.indexHtmlHash) {
    const indexHtmlHash = hashFileIfExists(path30.join(outDir, "index.html"));
    if (indexHtmlHash !== distProof.indexHtmlHash) return null;
  }
  return readPraVerifiedBuildOutputs(outDir);
}
function tryVerifyProductionReadinessMaterializedOutputs(outDir, record, options = {}) {
  if (record.state !== "verified") return null;
  const distProof = record.proofs.dist;
  if (!distProof.manifestHash || !distProof.buildStatsHash) return null;
  if (record.proofs.publicAssets.conflicts.length > 0) return null;
  if (!distProof.outDir || path30.resolve(distProof.outDir) !== path30.resolve(outDir)) return null;
  const manifestPath = path30.join(outDir, ROUTING_MANIFEST_FILE);
  const statsPath = path30.join(outDir, "build.stats.json");
  let manifestStat;
  let statsStat;
  let manifest;
  let stats;
  try {
    manifestStat = fs28.statSync(manifestPath);
    statsStat = fs28.statSync(statsPath);
    if (!manifestStat.isFile() || !statsStat.isFile()) return null;
    if (hashFileIfExists(manifestPath) !== distProof.manifestHash) return null;
    if (hashFileIfExists(statsPath) !== distProof.buildStatsHash) return null;
    manifest = JSON.parse(fs28.readFileSync(manifestPath, "utf8"));
    stats = JSON.parse(fs28.readFileSync(statsPath, "utf8"));
  } catch {
    return null;
  }
  if (manifest?.version !== 3) return null;
  if (distProof.assetsManifestHash) {
    const assetsManifestHash = hashFileIfExists(path30.join(outDir, "manifest.assets.json"));
    if (assetsManifestHash !== distProof.assetsManifestHash) return null;
  }
  if (distProof.indexHtmlHash) {
    const indexHtmlHash = hashFileIfExists(path30.join(outDir, "index.html"));
    if (indexHtmlHash !== distProof.indexHtmlHash) return null;
  }
  const artifacts = [];
  const allFiles = /* @__PURE__ */ new Set();
  const explicitOutputHashes = /* @__PURE__ */ new Map();
  if (distProof.assetsManifestHash) {
    explicitOutputHashes.set("manifest.assets.json", distProof.assetsManifestHash);
  }
  if (distProof.indexHtmlHash) {
    explicitOutputHashes.set("index.html", distProof.indexHtmlHash);
  }
  const chunks = Array.isArray(manifest?.chunks) ? manifest.chunks : [];
  for (const chunk of chunks) {
    if (!chunk || typeof chunk.id !== "string") return null;
    const files = {
      js: Array.isArray(chunk.files?.js) ? chunk.files.js : [],
      css: Array.isArray(chunk.files?.css) ? chunk.files.css : [],
      assets: Array.isArray(chunk.files?.assets) ? chunk.files.assets : []
    };
    artifacts.push({ id: chunk.id, files });
    for (const rel of [...files.js, ...files.css, ...files.assets]) {
      if (typeof rel === "string" && rel.length > 0) allFiles.add(toPosixPath(rel));
    }
  }
  for (const asset of record.proofs.publicAssets.assets) {
    if (typeof asset.file === "string" && asset.file.length > 0) {
      const file = toPosixPath(asset.file);
      allFiles.add(file);
      explicitOutputHashes.set(file, asset.hash);
    }
  }
  if (distProof.assetsManifestHash) allFiles.add("manifest.assets.json");
  if (distProof.indexHtmlHash) allFiles.add("index.html");
  for (const rel of allFiles) {
    const meta = stats?.[rel];
    let expectedBytes = null;
    let expectedHash = explicitOutputHashes.get(rel) ?? null;
    if (meta && typeof meta === "object" && typeof meta.bytes === "number" && Number.isFinite(meta.bytes)) {
      expectedBytes = meta.bytes;
      if (!expectedHash && typeof meta.hash === "string" && meta.hash.length > 0) {
        expectedHash = meta.hash;
      }
    } else {
      const publicAsset = record.proofs.publicAssets.assets.find((asset) => toPosixPath(asset.file) === rel);
      if (publicAsset) expectedBytes = publicAsset.bytes;
    }
    try {
      const fileStat = fs28.statSync(path30.join(outDir, rel));
      if (!fileStat.isFile()) return null;
      if (expectedBytes !== null && fileStat.size !== expectedBytes) return null;
      if (options.contentHashes || fileStat.mtimeMs > statsStat.mtimeMs + 1) {
        if (!expectedHash || hashFileIfExists(path30.join(outDir, rel)) !== expectedHash) return null;
      }
    } catch {
      return null;
    }
  }
  return {
    artifacts,
    stats,
    routingManifest: {
      file: ROUTING_MANIFEST_FILE,
      bytes: manifestStat.size,
      hash: distProof.manifestHash
    }
  };
}
function findUncertifiedOutputs(outDir, record) {
  const failures = [];
  const differs = (rel, expected) => hashFileIfExists(path30.join(outDir, rel)) !== expected;
  const dist = record.proofs.dist;
  for (const [rel, expected] of [
    [ROUTING_MANIFEST_FILE, dist.manifestHash],
    ["build.stats.json", dist.buildStatsHash],
    ["manifest.assets.json", dist.assetsManifestHash],
    ["index.html", dist.indexHtmlHash]
  ]) {
    if (expected && differs(rel, expected)) failures.push({ file: rel, kind: "evidence" });
  }
  let stats = null;
  let manifest = null;
  try {
    stats = JSON.parse(fs28.readFileSync(path30.join(outDir, "build.stats.json"), "utf8"));
    manifest = JSON.parse(fs28.readFileSync(path30.join(outDir, ROUTING_MANIFEST_FILE), "utf8"));
  } catch {
  }
  const planned = /* @__PURE__ */ new Set();
  for (const chunk of Array.isArray(manifest?.chunks) ? manifest.chunks : []) {
    for (const kind of ["js", "css", "assets"]) {
      for (const rel of Array.isArray(chunk?.files?.[kind]) ? chunk.files[kind] : []) {
        if (typeof rel === "string" && rel.length > 0) planned.add(toPosixPath(rel));
      }
    }
  }
  for (const rel of planned) {
    const expected = stats?.[rel]?.hash;
    if (typeof expected !== "string" || expected.length === 0 || differs(rel, expected)) {
      failures.push({ file: rel, kind: "planned" });
    }
  }
  for (const asset of record.proofs.publicAssets.assets) {
    if (typeof asset.file === "string" && asset.file.length > 0 && differs(toPosixPath(asset.file), asset.hash)) {
      failures.push({ file: toPosixPath(asset.file), kind: "public" });
    }
  }
  const compressionManifestHash = record.proofs.compression?.manifestHash ?? null;
  if (compressionManifestHash) {
    let entries = [];
    try {
      const bytes = fs28.readFileSync(path30.join(outDir, "manifest.compression.json"));
      if (getCacheKey(bytes) !== compressionManifestHash) throw new Error("hash");
      const parsed = JSON.parse(bytes.toString("utf8"));
      entries = Array.isArray(parsed?.entries) ? parsed.entries : [];
    } catch {
      failures.push({ file: "manifest.compression.json", kind: "evidence" });
    }
    for (const entry of entries) {
      if (!entry || typeof entry.file !== "string") continue;
      let original = null;
      for (const [sidecar, decode] of [
        [entry.brotliSidecar, (data) => zlib2.brotliDecompressSync(data)],
        [entry.gzipSidecar, (data) => zlib2.gunzipSync(data)]
      ]) {
        if (typeof sidecar !== "string" || sidecar.length === 0) continue;
        try {
          original ??= fs28.readFileSync(path30.join(outDir, entry.file));
          if (!decode(fs28.readFileSync(path30.join(outDir, sidecar))).equals(original)) {
            failures.push({ file: sidecar, kind: "sidecar" });
          }
        } catch {
          failures.push({ file: sidecar, kind: "sidecar" });
        }
      }
    }
  }
  return failures;
}
function failClosedOnUncertifiedOutputs(outDir, record, failures) {
  if (failures.length === 0) return record;
  for (const failure of failures) {
    if (failure.kind !== "planned" && failure.kind !== "sidecar") continue;
    const abs = path30.join(outDir, failure.file);
    if (!path30.resolve(abs).startsWith(path30.resolve(outDir) + path30.sep)) continue;
    try {
      fs28.rmSync(abs, { force: true });
      if (failure.kind === "planned") {
        fs28.rmSync(`${abs}.br`, { force: true });
        fs28.rmSync(`${abs}.gz`, { force: true });
      }
    } catch {
    }
  }
  logWarn(
    `[PRA] ${failures.length} repaired output(s) did not re-verify by content (${failures.slice(0, 5).map((failure) => failure.file).join(", ")}${failures.length > 5 ? ", ..." : ""}); engine-owned ones were removed and deploy readiness stays partial`
  );
  return { ...record, state: "partial" };
}
function reverifyRepairedOutputsOrFailClosed(outDir, record) {
  if (record.state !== "verified") return record;
  const start = Date.now();
  const failures = findUncertifiedOutputs(outDir, record);
  logBuildProfile("repairedOutputReverify", start);
  logBuildProfileText("distRepair", failures.length === 0 ? "reverified" : `fail-closed:${failures.length}`);
  return failClosedOnUncertifiedOutputs(outDir, record, failures);
}
function collectOutputHashHints(stats) {
  const hints = /* @__PURE__ */ new Map();
  for (const [file, meta] of Object.entries(stats)) {
    if (!meta || typeof meta !== "object" || file.startsWith("__")) continue;
    const hash = typeof meta.hash === "string" && meta.hash.length > 0 ? meta.hash : null;
    if (!hash) continue;
    hints.set(toPosixPath(file), hash);
  }
  return hints;
}
function recordOutputHashHint(hints, info) {
  if (!info || typeof info.file !== "string" || info.file.length === 0) return;
  if (typeof info.hash !== "string" || info.hash.length === 0) return;
  hints.set(toPosixPath(info.file), info.hash);
}
function formatByteDelta(bytes) {
  const value = Math.max(0, Math.floor(bytes));
  if (value < 1024) return `${value}B`;
  const kb = value / 1024;
  if (kb < 1024) return `${Math.round(kb)}KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(1)}MB`;
  const gb = mb / 1024;
  return `${gb.toFixed(2)}GB`;
}
async function collectFilesRecursive(rootDir) {
  const out = [];
  const walk = async (dir) => {
    let entries;
    try {
      entries = await fs28.promises.readdir(dir, { withFileTypes: true });
    } catch {
      return;
    }
    await Promise.all(
      entries.map(async (ent) => {
        const full = path30.join(dir, ent.name);
        if (ent.isDirectory()) {
          await walk(full);
          return;
        }
        if (ent.isFile()) out.push(full);
      })
    );
  };
  await walk(rootDir);
  return out;
}
function resolvePrecompressConcurrency(value) {
  const defaultParallelism = typeof os3.availableParallelism === "function" ? os3.availableParallelism() : os3.cpus().length;
  if (typeof value === "number" && Number.isFinite(value)) {
    return Math.max(1, Math.floor(value));
  }
  return Math.max(1, defaultParallelism);
}
async function mapWithConcurrency(items, concurrency, worker) {
  if (!items.length) return [];
  const limit = Math.max(1, Math.min(concurrency, items.length));
  const results = new Array(items.length);
  let nextIndex = 0;
  const runners = Array.from({ length: limit }, async () => {
    while (true) {
      const current = nextIndex++;
      if (current >= items.length) break;
      results[current] = await worker(items[current], current);
    }
  });
  await Promise.all(runners);
  return results;
}
function brotliCompressAsync(input, quality) {
  return new Promise((resolve, reject) => {
    zlib2.brotliCompress(
      input,
      {
        params: {
          [zlib2.constants.BROTLI_PARAM_QUALITY]: quality,
          [zlib2.constants.BROTLI_PARAM_MODE]: zlib2.constants.BROTLI_MODE_TEXT
        }
      },
      (err, result) => {
        if (err || !result) {
          reject(err ?? new Error("brotli compression failed"));
          return;
        }
        resolve(result);
      }
    );
  });
}
function gzipCompressAsync(input, level) {
  return new Promise((resolve, reject) => {
    zlib2.gzip(input, { level, mtime: 0 }, (err, result) => {
      if (err || !result) {
        reject(err ?? new Error("gzip compression failed"));
        return;
      }
      resolve(result);
    });
  });
}
async function removeSidecarsWithoutDecision(outDir, outputs, listed, publicClaims) {
  const removed = [];
  for (const rel of outputs) {
    for (const suffix of [".br", ".gz"]) {
      const sidecarRel = rel + suffix;
      if (!listed.has(sidecarRel) || publicClaims?.has(sidecarRel)) continue;
      try {
        await fs28.promises.unlink(path30.join(outDir, ...sidecarRel.split("/")));
        removed.push(sidecarRel);
      } catch {
      }
    }
  }
  return removed.sort();
}
var PRECOMPRESS_LARGE_FILE_BYTES_DEFAULT = 1024 * 1024;
var PRECOMPRESS_LARGE_FILE_BROTLI_QUALITY_DEFAULT = 9;
function resolveBrotliLargeFilePolicy(precompressConfig, brotliQualityExplicit) {
  const bytesRaw = precompressConfig?.largeFileBytes;
  if (bytesRaw === false) return null;
  const bytesExplicit = typeof bytesRaw === "number" && Number.isFinite(bytesRaw);
  if (!bytesExplicit && brotliQualityExplicit) return null;
  const thresholdBytes = bytesExplicit ? Math.max(0, Math.floor(bytesRaw)) : PRECOMPRESS_LARGE_FILE_BYTES_DEFAULT;
  const qualityRaw = precompressConfig?.largeFileBrotliQuality;
  const quality = typeof qualityRaw === "number" && Number.isFinite(qualityRaw) ? Math.max(0, Math.min(11, Math.floor(qualityRaw))) : PRECOMPRESS_LARGE_FILE_BROTLI_QUALITY_DEFAULT;
  return { thresholdBytes, quality };
}
function relinquishCompressionManifest(outDir, previousManifestHash, publicClaims) {
  const file = path30.join(outDir, "manifest.compression.json");
  let bytes;
  try {
    bytes = fs28.readFileSync(file);
  } catch {
    return "none";
  }
  if (publicClaims?.has("manifest.compression.json")) return "kept-public";
  if (!previousManifestHash || getCacheKey(bytes) !== previousManifestHash) return "kept-unproven";
  try {
    fs28.unlinkSync(file);
    return "removed";
  } catch {
    return "kept-unproven";
  }
}
function reportCompressionManifestRelinquish(outcome, outDir) {
  if (outcome === "removed") {
    logInfo("[Build][compress] Removed the previous build's manifest.compression.json (this build writes none)");
  } else if (outcome === "kept-unproven") {
    logWarn(
      `[Build][compress] Left ${path30.basename(outDir)}/manifest.compression.json in place: this build writes none, and its bytes are not the manifest the previous build recorded; remove it if it is stale`
    );
  }
}
async function removeSidecarsWhenCompressionDisabled(outDir, publicClaims) {
  const files = await collectFilesRecursive(outDir);
  const listed = new Set(files.map((absPath) => toPosixPath(path30.relative(outDir, absPath))));
  const outputs = [...listed].filter((rel) => shouldPrecompressPath(rel));
  return removeSidecarsWithoutDecision(outDir, outputs, listed, publicClaims);
}
function shouldPrecompressPath(filePath) {
  const lower = filePath.toLowerCase();
  if (lower.endsWith(".br") || lower.endsWith(".gz")) return false;
  if (path30.basename(lower) === "manifest.compression.json") return false;
  const ext = path30.extname(lower);
  return ext === ".js" || ext === ".mjs" || ext === ".cjs" || ext === ".css" || ext === ".html" || ext === ".json" || ext === ".svg" || ext === ".xml" || ext === ".txt" || ext === ".map";
}
function previousCompressionPolicyMatches(outDir, policy, previousManifestHash) {
  if (!previousManifestHash) return false;
  let previous;
  try {
    const bytes = fs28.readFileSync(path30.join(outDir, "manifest.compression.json"));
    if (getCacheKey(bytes) !== previousManifestHash) return false;
    previous = JSON.parse(bytes.toString("utf8"));
  } catch {
    return false;
  }
  if (!previous || typeof previous !== "object") return false;
  if (previous.compressionCasVersion !== COMPRESSION_CAS_VERSION) return false;
  if (previous.gzipLevel !== policy.gzipLevel || previous.brotliQuality !== policy.brotliQuality) return false;
  const prevLarge = previous.brotliLargeFile ?? null;
  const nextLarge = policy.brotliLargeFile;
  if (!prevLarge || !nextLarge) return !prevLarge && !nextLarge;
  return prevLarge.thresholdBytes === nextLarge.thresholdBytes && prevLarge.quality === nextLarge.quality;
}
async function precompressBuildOutputs(outDir, opts) {
  const files = await collectFilesRecursive(outDir);
  const candidates = [];
  const brotliLargeFile = opts.brotliLargeFile ?? null;
  const currentSidecarsAdmissible = !opts.noSidecarReuse && previousCompressionPolicyMatches(
    outDir,
    { gzipLevel: opts.gzipLevel, brotliQuality: opts.brotliQuality, brotliLargeFile },
    opts.previousManifestHash ?? null
  );
  const report = {
    version: 1,
    compressionCasVersion: COMPRESSION_CAS_VERSION,
    thresholdBytes: opts.thresholdBytes,
    gzipLevel: opts.gzipLevel,
    brotliQuality: opts.brotliQuality,
    ...brotliLargeFile ? { brotliLargeFile: { ...brotliLargeFile } } : {},
    concurrency: opts.concurrency,
    totals: {
      filesScanned: files.length,
      filesEligible: 0,
      filesWithSidecars: 0,
      filesAlreadyCurrent: 0,
      filesTouched: 0,
      casHits: 0,
      casMisses: 0,
      sidecarsCopiedFromCas: 0,
      sidecarsCompressed: 0,
      brotliFiles: 0,
      gzipFiles: 0,
      brotliOriginalBytes: 0,
      brotliBytes: 0,
      gzipOriginalBytes: 0,
      gzipBytes: 0,
      brotliSavedBytes: 0,
      gzipSavedBytes: 0
    },
    entries: [],
    staleSidecarsRemoved: []
  };
  const listedRel = new Set(files.map((absPath) => toPosixPath(path30.relative(outDir, absPath))));
  const belowThreshold = [];
  for (const absPath of files) {
    if (!shouldPrecompressPath(absPath)) continue;
    let stat;
    try {
      stat = await fs28.promises.stat(absPath);
    } catch {
      continue;
    }
    if (!stat.isFile()) continue;
    if (stat.size < opts.thresholdBytes) {
      belowThreshold.push(toPosixPath(path30.relative(outDir, absPath)));
      continue;
    }
    candidates.push({
      absPath,
      rel: toPosixPath(path30.relative(outDir, absPath)),
      stat
    });
  }
  report.totals.filesEligible = candidates.length;
  report.staleSidecarsRemoved = await removeSidecarsWithoutDecision(
    outDir,
    belowThreshold,
    listedRel,
    opts.publicClaims
  );
  const atomicSidecarTmp = (target) => path30.join(path30.dirname(target), `.${path30.basename(target)}.${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2)}.ionify-tmp`);
  const writeSidecarAtomic = async (target, data) => {
    const tmp = atomicSidecarTmp(target);
    try {
      await fs28.promises.writeFile(tmp, data);
      await fs28.promises.rename(tmp, target);
    } catch (err) {
      await fs28.promises.rm(tmp, { force: true }).catch(() => {
      });
      throw err;
    }
  };
  const copySidecarAtomic = async (source, target) => {
    const tmp = atomicSidecarTmp(target);
    try {
      await fs28.promises.copyFile(source, tmp);
      await fs28.promises.rename(tmp, target);
    } catch (err) {
      await fs28.promises.rm(tmp, { force: true }).catch(() => {
      });
      throw err;
    }
  };
  const readUsableSidecar = async (sidecarPath, originalBytes) => {
    try {
      const stat = await fs28.promises.stat(sidecarPath);
      if (!stat.isFile()) return null;
      if (stat.size <= 0 || stat.size >= originalBytes) return null;
      return { size: stat.size, mtimeMs: stat.mtimeMs };
    } catch {
      return null;
    }
  };
  const nativeBatchMaxBytes = 64 * 1024 * 1024;
  const createJob = (candidate) => {
    const { absPath, rel, stat } = candidate;
    const originalBytes = stat.size;
    const brotliQuality = brotliLargeFile && originalBytes > brotliLargeFile.thresholdBytes ? brotliLargeFile.quality : opts.brotliQuality;
    const hintedOutputHash = opts.outputHashHints.get(rel) ?? null;
    let outputHash = null;
    if (hintedOutputHash) outputHash = hintedOutputHash;
    let body = null;
    let bodyPromise = null;
    let outputHashPromise = outputHash ? Promise.resolve(outputHash) : null;
    let brotliBytes = null;
    let gzipBytes = null;
    let brotliSidecar = null;
    let gzipSidecar = null;
    let brotliSource = null;
    let gzipSource = null;
    let filesAlreadyCurrent = 0;
    let filesTouched = 0;
    let casHits = 0;
    let casMisses = 0;
    let sidecarsCopiedFromCas = 0;
    let sidecarsCompressed = 0;
    let failed = false;
    let needsBrCompression = false;
    let needsGzCompression = false;
    let loadedBody = null;
    let nativeResult = null;
    const brPath = `${absPath}.br`;
    const gzPath = `${absPath}.gz`;
    const ensureBody = async () => {
      if (body) return body;
      if (!bodyPromise) {
        bodyPromise = fs28.promises.readFile(absPath).then((loaded) => {
          body = loaded;
          if (!outputHash) outputHash = getCacheKey(loaded);
          return loaded;
        });
      }
      body = await bodyPromise;
      return body;
    };
    const ensureOutputHash = async () => {
      if (outputHash) return outputHash;
      if (!outputHashPromise) {
        outputHashPromise = ensureBody().then((loaded) => {
          if (!outputHash) outputHash = getCacheKey(loaded);
          return outputHash;
        });
      }
      outputHash = await outputHashPromise;
      return outputHash;
    };
    const tryRestoreFromCompressionCas = async (sidecarKind, sidecarPath) => {
      const finalOutputHash = await ensureOutputHash();
      const compressionCasDir = getCompressionCasArtifactPath(opts.casRoot, finalOutputHash, {
        brotliQuality,
        gzipLevel: opts.gzipLevel
      });
      const sourceFile = path30.join(compressionCasDir, sidecarKind === "br" ? "sidecar.br" : "sidecar.gz");
      const cached = await readUsableSidecar(sourceFile, originalBytes);
      if (!cached) {
        casMisses += 1;
        return { restored: false, size: null };
      }
      try {
        await fs28.promises.mkdir(path30.dirname(sidecarPath), { recursive: true });
        await copySidecarAtomic(sourceFile, sidecarPath);
        filesTouched += 1;
        casHits += 1;
        sidecarsCopiedFromCas += 1;
        return { restored: true, size: cached.size };
      } catch {
        casMisses += 1;
        return { restored: false, size: null };
      }
    };
    const persistCompressionCasSidecar = async (sidecarKind, finalOutputHash, data) => {
      const compressionCasDir = getCompressionCasArtifactPath(opts.casRoot, finalOutputHash, {
        brotliQuality,
        gzipLevel: opts.gzipLevel
      });
      const targetFile = path30.join(compressionCasDir, sidecarKind === "br" ? "sidecar.br" : "sidecar.gz");
      try {
        if (!data || data.length <= 0 || data.length >= originalBytes) {
          await fs28.promises.unlink(targetFile).catch(() => {
          });
          return;
        }
        await fs28.promises.mkdir(compressionCasDir, { recursive: true });
        await writeSidecarAtomic(targetFile, data);
      } catch {
      }
    };
    const fail = (err) => {
      if (failed) return;
      failed = true;
      logWarn(`[Build][compress] WARN: failed to precompress ${rel}: ${String(err)}`);
    };
    const decide = async () => {
      try {
        const currentBr = await readUsableSidecar(brPath, originalBytes);
        const currentGz = await readUsableSidecar(gzPath, originalBytes);
        const skipBr = currentSidecarsAdmissible && !!currentBr && currentBr.mtimeMs >= stat.mtimeMs;
        const skipGz = currentSidecarsAdmissible && !!currentGz && currentGz.mtimeMs >= stat.mtimeMs;
        if (skipBr && currentBr) {
          brotliBytes = currentBr.size;
          brotliSidecar = toPosixPath(path30.relative(outDir, brPath));
          brotliSource = "current";
        }
        if (skipGz && currentGz) {
          gzipBytes = currentGz.size;
          gzipSidecar = toPosixPath(path30.relative(outDir, gzPath));
          gzipSource = "current";
        }
        if (skipBr && skipGz) filesAlreadyCurrent = 1;
        const [restoredBr, restoredGz] = await Promise.all([
          skipBr || opts.noSidecarReuse ? Promise.resolve({ restored: false, size: null }) : tryRestoreFromCompressionCas("br", brPath),
          skipGz || opts.noSidecarReuse ? Promise.resolve({ restored: false, size: null }) : tryRestoreFromCompressionCas("gz", gzPath)
        ]);
        if (restoredBr.restored) {
          brotliBytes = restoredBr.size;
          brotliSidecar = toPosixPath(path30.relative(outDir, brPath));
          brotliSource = "cas";
        }
        if (restoredGz.restored) {
          gzipBytes = restoredGz.size;
          gzipSidecar = toPosixPath(path30.relative(outDir, gzPath));
          gzipSource = "cas";
        }
        needsBrCompression = !skipBr && brotliSource === null;
        needsGzCompression = !skipGz && gzipSource === null;
      } catch (err) {
        fail(err);
      }
    };
    const needsCompression = () => !failed && (needsBrCompression || needsGzCompression);
    const loadBody = async () => {
      if (!needsCompression() || loadedBody) return;
      try {
        loadedBody = await ensureBody();
      } catch (err) {
        fail(err);
      }
    };
    const finish = async () => {
      if (failed) return;
      try {
        let br = null;
        let gz = null;
        if ((needsBrCompression || needsGzCompression) && loadedBody) {
          if (opts.nativeCompressor) {
            if (nativeResult) {
              br = needsBrCompression ? nativeResult.br ?? null : null;
              gz = needsGzCompression ? nativeResult.gz ?? null : null;
            }
          } else {
            [br, gz] = await Promise.all([
              needsBrCompression ? brotliCompressAsync(loadedBody, brotliQuality) : Promise.resolve(null),
              needsGzCompression ? gzipCompressAsync(loadedBody, opts.gzipLevel) : Promise.resolve(null)
            ]);
          }
        }
        if (needsBrCompression && loadedBody) {
          if (br && br.length < loadedBody.length) {
            await writeSidecarAtomic(brPath, br);
            filesTouched += 1;
            sidecarsCompressed += 1;
            brotliBytes = br.length;
            brotliSidecar = toPosixPath(path30.relative(outDir, brPath));
            brotliSource = "compressed";
          } else {
            try {
              await fs28.promises.unlink(brPath);
              filesTouched += 1;
            } catch {
            }
          }
          await persistCompressionCasSidecar("br", await ensureOutputHash(), br);
        }
        if (brotliBytes === null) {
          const resolved = await readUsableSidecar(brPath, originalBytes);
          if (resolved) {
            brotliBytes = resolved.size;
            brotliSidecar = toPosixPath(path30.relative(outDir, brPath));
          }
        }
        if (needsGzCompression && loadedBody) {
          if (gz && gz.length < loadedBody.length) {
            await writeSidecarAtomic(gzPath, gz);
            filesTouched += 1;
            sidecarsCompressed += 1;
            gzipBytes = gz.length;
            gzipSidecar = toPosixPath(path30.relative(outDir, gzPath));
            gzipSource = "compressed";
          } else {
            try {
              await fs28.promises.unlink(gzPath);
              filesTouched += 1;
            } catch {
            }
          }
          await persistCompressionCasSidecar("gz", await ensureOutputHash(), gz);
        }
        if (gzipBytes === null) {
          const resolved = await readUsableSidecar(gzPath, originalBytes);
          if (resolved) {
            gzipBytes = resolved.size;
            gzipSidecar = toPosixPath(path30.relative(outDir, gzPath));
          }
        }
      } catch (err) {
        fail(err);
      }
    };
    const result = () => ({
      entry: {
        file: rel,
        outputHash,
        originalBytes,
        brotliBytes,
        gzipBytes,
        brotliSidecar,
        gzipSidecar,
        brotliSource,
        gzipSource
      },
      filesAlreadyCurrent,
      filesTouched,
      casHits,
      casMisses,
      sidecarsCopiedFromCas,
      sidecarsCompressed
    });
    return {
      rel,
      originalBytes,
      brotliQuality,
      decide,
      loadBody,
      finish,
      result,
      fail,
      needsNative: () => !!opts.nativeCompressor && needsCompression(),
      body: () => loadedBody,
      setNativeResult: (value) => {
        nativeResult = value;
      },
      release: () => {
        loadedBody = null;
        body = null;
        bodyPromise = null;
        nativeResult = null;
      }
    };
  };
  const jobs = candidates.map(createJob);
  await mapWithConcurrency(jobs, opts.concurrency, async (job) => {
    await job.decide();
    if (job.needsNative()) return;
    await job.loadBody();
    await job.finish();
  });
  const runNativeBatch = async (batch) => {
    const compress = opts.nativeCompressor;
    await mapWithConcurrency(batch, opts.concurrency, (job) => job.loadBody());
    const ready = batch.filter((job) => job.needsNative() && job.body());
    const itemOf = (job) => ({
      id: job.rel,
      bytes: job.body(),
      brotliQuality: job.brotliQuality,
      gzipLevel: opts.gzipLevel
    });
    if (ready.length) {
      let batchResults = null;
      try {
        batchResults = compress(ready.map(itemOf));
      } catch {
        batchResults = null;
      }
      if (batchResults) {
        const byId = new Map(batchResults.map((item) => [item.id, item]));
        for (const job of ready) job.setNativeResult(byId.get(job.rel) ?? null);
      } else {
        for (const job of ready) {
          try {
            job.setNativeResult(compress([itemOf(job)])[0] ?? null);
          } catch (err) {
            job.fail(err);
          }
        }
      }
    }
    await mapWithConcurrency(batch, opts.concurrency, (job) => job.finish());
    for (const job of batch) job.release();
  };
  let nativeBatch = [];
  let nativeBatchBytes = 0;
  for (const job of jobs) {
    if (!job.needsNative()) continue;
    if (nativeBatch.length && nativeBatchBytes + job.originalBytes > nativeBatchMaxBytes) {
      await runNativeBatch(nativeBatch);
      nativeBatch = [];
      nativeBatchBytes = 0;
    }
    nativeBatch.push(job);
    nativeBatchBytes += job.originalBytes;
  }
  if (nativeBatch.length) await runNativeBatch(nativeBatch);
  const results = jobs.map((job) => job.result());
  for (const result of results) {
    report.totals.filesAlreadyCurrent += result.filesAlreadyCurrent;
    report.totals.filesTouched += result.filesTouched;
    report.totals.casHits += result.casHits;
    report.totals.casMisses += result.casMisses;
    report.totals.sidecarsCopiedFromCas += result.sidecarsCopiedFromCas;
    report.totals.sidecarsCompressed += result.sidecarsCompressed;
    if (result.entry.brotliBytes !== null) {
      report.totals.brotliFiles += 1;
      report.totals.brotliOriginalBytes += result.entry.originalBytes;
      report.totals.brotliBytes += result.entry.brotliBytes;
      report.totals.brotliSavedBytes += Math.max(0, result.entry.originalBytes - result.entry.brotliBytes);
    }
    if (result.entry.gzipBytes !== null) {
      report.totals.gzipFiles += 1;
      report.totals.gzipOriginalBytes += result.entry.originalBytes;
      report.totals.gzipBytes += result.entry.gzipBytes;
      report.totals.gzipSavedBytes += Math.max(0, result.entry.originalBytes - result.entry.gzipBytes);
    }
    if (result.entry.brotliBytes !== null || result.entry.gzipBytes !== null) {
      report.totals.filesWithSidecars += 1;
    }
    report.entries.push(result.entry);
  }
  report.entries.sort((a, b) => a.file.localeCompare(b.file));
  if (opts.emitManifest) {
    const manifestFile = path30.join(outDir, "manifest.compression.json");
    const next = JSON.stringify(toBuildCompressionManifest(report), null, 2) + "\n";
    let same = false;
    try {
      same = fs28.readFileSync(manifestFile, "utf8") === next;
    } catch {
      same = false;
    }
    if (!same) {
      const tmp = path30.join(outDir, `.manifest.compression.json.${process.pid}.${Date.now()}.ionify-tmp`);
      try {
        fs28.writeFileSync(tmp, next, "utf8");
        fs28.renameSync(tmp, manifestFile);
      } catch {
        try {
          fs28.rmSync(tmp, { force: true });
        } catch {
        }
      }
    }
  }
  return report;
}
function toBuildCompressionManifest(report) {
  const {
    filesEligible,
    filesWithSidecars,
    brotliFiles,
    gzipFiles,
    brotliOriginalBytes,
    brotliBytes,
    gzipOriginalBytes,
    gzipBytes,
    brotliSavedBytes,
    gzipSavedBytes
  } = report.totals;
  return {
    version: 2,
    compressionCasVersion: report.compressionCasVersion,
    thresholdBytes: report.thresholdBytes,
    gzipLevel: report.gzipLevel,
    brotliQuality: report.brotliQuality,
    ...report.brotliLargeFile ? { brotliLargeFile: { ...report.brotliLargeFile } } : {},
    totals: {
      filesEligible,
      filesWithSidecars,
      brotliFiles,
      gzipFiles,
      brotliOriginalBytes,
      brotliBytes,
      gzipOriginalBytes,
      gzipBytes,
      brotliSavedBytes,
      gzipSavedBytes
    },
    entries: report.entries.map((entry) => ({
      file: entry.file,
      originalBytes: entry.originalBytes,
      brotliBytes: entry.brotliBytes,
      gzipBytes: entry.gzipBytes,
      brotliSidecar: entry.brotliSidecar,
      gzipSidecar: entry.gzipSidecar
    }))
  };
}
function pickPrimaryJs(files) {
  if (!files?.length) return null;
  for (const file of files) {
    if (typeof file !== "string") continue;
    if (!file.endsWith(".js")) continue;
    if (file.endsWith(".js.map")) continue;
    return file.startsWith("/") ? file : `/${file}`;
  }
  return null;
}
function pickPrimaryEntryCss(files) {
  if (!files?.length) return [];
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const add = (file) => {
    const href = file.startsWith("/") ? file : `/${file}`;
    if (seen.has(href)) return;
    seen.add(href);
    out.push(href);
  };
  for (const file of files) {
    if (typeof file !== "string") continue;
    if (!file.endsWith(".css")) continue;
    if (file.endsWith(".css.map")) continue;
    if (file.endsWith(".native.css")) continue;
    if (!file.startsWith("assets/") && !file.startsWith("/assets/")) continue;
    add(file);
  }
  if (!out.length) {
    for (const file of files) {
      if (typeof file !== "string") continue;
      if (!file.endsWith(".css")) continue;
      if (file.endsWith(".css.map")) continue;
      if (file.endsWith(".native.css")) continue;
      add(file);
    }
  }
  return out;
}
async function emitIndexHtml(options) {
  const profileStart = isBuildProfileEnabled() ? process.hrtime.bigint() : 0n;
  const { rootDir, outDir, source, entries, hostEntryIds, plan, artifacts, envValues, envPrefix } = options;
  if (source === null) {
    return null;
  }
  const hostEntryIdSet = new Set(hostEntryIds);
  const isHostEntryChunk = (chunk) => chunk.entry && chunk.consumers.some((consumer) => hostEntryIdSet.has(consumer));
  const isHostSharedChunk = (chunk) => !chunk.entry && chunk.shared && Array.isArray(chunk.consumers) && chunk.consumers.some((consumer) => hostEntryIdSet.has(consumer));
  const entryChunks = plan.chunks.filter(isHostEntryChunk);
  const hostCssChunks = plan.chunks.filter((chunk) => isHostEntryChunk(chunk) || isHostSharedChunk(chunk));
  const eagerCssChunks = [
    ...hostCssChunks.filter((chunk) => chunk.id.startsWith("chunk-vendor")),
    ...hostCssChunks.filter((chunk) => !chunk.id.startsWith("chunk-vendor"))
  ];
  const entryScripts = entryChunks.map((chunk) => {
    const artifact = artifacts.find((a) => a.id === chunk.id);
    return pickPrimaryJs(artifact?.files?.js);
  }).filter((x) => typeof x === "string" && x.length > 0);
  const entryCss = eagerCssChunks.flatMap((chunk) => {
    const artifact = artifacts.find((a) => a.id === chunk.id);
    return pickPrimaryEntryCss(artifact?.files?.css);
  }).filter((x) => typeof x === "string" && x.length > 0);
  const profilePlanEnd = profileStart ? process.hrtime.bigint() : 0n;
  if (!entryScripts.length) {
    return null;
  }
  const candidateSrcs = /* @__PURE__ */ new Set();
  for (const entry of entries) {
    if (!entry || typeof entry !== "string") continue;
    const rel = toPosixPath(path30.relative(rootDir, entry));
    if (rel && rel !== ".") {
      candidateSrcs.add(`/${rel}`);
      candidateSrcs.add(rel);
    }
  }
  let html = source;
  const profileReadEnd = profileStart ? process.hrtime.bigint() : 0n;
  html = substituteEnvPlaceholders(html, envValues, envPrefix);
  if (entryCss.length) {
    const unique = [];
    const seen = /* @__PURE__ */ new Set();
    for (const href of entryCss) {
      if (seen.has(href)) continue;
      seen.add(href);
      const hrefRe = new RegExp(`href=["']${escapeRegExp(href)}["']`, "i");
      if (hrefRe.test(html)) continue;
      unique.push(href);
    }
    if (unique.length) {
      const injected = unique.map((href) => `  <link rel="stylesheet" href="${href}">`).join("\n");
      const headClose = html.match(/<\/head>/i);
      if (headClose?.index !== void 0) {
        const idx = headClose.index;
        html = `${html.slice(0, idx)}${injected}
${html.slice(idx)}`;
      } else {
        html = `${injected}
${html}`;
      }
    }
  }
  const entryIds = new Set(hostEntryIds);
  const sharedPreloads = plan.chunks.filter((chunk) => !chunk.entry && chunk.shared && Array.isArray(chunk.consumers) && chunk.consumers.some((c) => entryIds.has(c))).map((chunk) => {
    const artifact = artifacts.find((a) => a.id === chunk.id);
    return pickPrimaryJs(artifact?.files?.js);
  }).filter((x) => typeof x === "string" && x.length > 0).sort();
  if (sharedPreloads.length) {
    const unique = [];
    const seen = /* @__PURE__ */ new Set();
    for (const href of sharedPreloads) {
      if (seen.has(href)) continue;
      seen.add(href);
      const hrefRe = new RegExp(`href=["']${escapeRegExp(href)}["']`, "i");
      if (hrefRe.test(html)) continue;
      unique.push(href);
    }
    if (unique.length) {
      const injected = unique.map((href) => `  <link rel="modulepreload" href="${href}">`).join("\n");
      const headClose = html.match(/<\/head>/i);
      if (headClose?.index !== void 0) {
        const idx = headClose.index;
        html = `${html.slice(0, idx)}${injected}
${html.slice(idx)}`;
      } else {
        html = `${injected}
${html}`;
      }
    }
  }
  const moduleScriptRe = /<script\b[^>]*\btype=["']module["'][^>]*\bsrc=["']([^"']+)["'][^>]*>\s*<\/script>/gi;
  let scriptIndex = 0;
  let replacedAny = false;
  html = html.replace(moduleScriptRe, (full, srcRaw) => {
    if (scriptIndex >= entryScripts.length) return full;
    const src = typeof srcRaw === "string" ? srcRaw.trim() : "";
    if (!src) return full;
    if (candidateSrcs.size > 0 && !candidateSrcs.has(src)) {
      return full;
    }
    replacedAny = true;
    const next = entryScripts[scriptIndex++];
    return `<script type="module" src="${next}"></script>`;
  });
  if (!replacedAny) {
    const injected = entryScripts.map((s) => `  <script type="module" src="${s}"></script>`).join("\n");
    const bodyClose = html.match(/<\/body>/i);
    if (bodyClose?.index !== void 0) {
      const idx = bodyClose.index;
      html = `${html.slice(0, idx)}${injected}
${html.slice(idx)}`;
    } else {
      html = `${html}
${injected}
`;
    }
  }
  const profileRenderEnd = profileStart ? process.hrtime.bigint() : 0n;
  await fs28.promises.mkdir(outDir, { recursive: true });
  const outputFile = path30.join(outDir, "index.html");
  await writeTextFileIfChanged2(outputFile, html);
  if (profileStart) {
    const profileWriteEnd = process.hrtime.bigint();
    const toMs = (value) => (Number(value) / 1e6).toFixed(2);
    console.error(
      `[BuildProfile][indexHtml] total_ms=${toMs(profileWriteEnd - profileStart)} plan_ms=${toMs(profilePlanEnd - profileStart)} read_ms=${toMs(profileReadEnd - profilePlanEnd)} render_ms=${toMs(profileRenderEnd - profileReadEnd)} write_ms=${toMs(profileWriteEnd - profileRenderEnd)}`
    );
  }
  return {
    file: "index.html",
    bytes: Buffer.byteLength(html, "utf8"),
    hash: getCacheKey(html)
  };
}

export {
  registerDepEntry,
  getDepEntry,
  cacheDepRegistration,
  restoreCachedDepRegistrations,
  isCoreSingletonDepFileName,
  computeSubpathFromEntryPath,
  VendorRequestError,
  createVendorResolver,
  findEngineRoot,
  detectVendorSpecifiersFor,
  reconcilePackEntries,
  resolveChunkedPackEntries,
  deriveFeaturePackRoutingMap,
  isFeaturePackSlimAligned,
  planAutoFeaturePackGroups,
  analyzeFeaturePackSharedClosurePressure,
  computeChunkGroupIdFromStableIds,
  formatDepsRuntimeUrl,
  depsFileNameFromRuntimeUrl,
  vendorPackV2MemberKey,
  VendorPackV2IndexManager,
  localSourceExtensions,
  extractImports,
  resolveImport,
  collectConfiguredExternalSpecifiers,
  classifyImportSpecifiersForGraph,
  FEDERATION_GRAPH_PREFIX,
  buildFederationVersionContract,
  collectFederationRemoteImportBindings,
  rewriteFederationGraphEdgeIds,
  buildFederationConfigGraphNodes,
  collectFederationExposeEntryPaths,
  Graph,
  isTypeDeclarationPath,
  TRANSFORM_SOURCE_TYPE_MARKER,
  isOxcDeclarationMisread,
  transformLocationSourceHash,
  sourceTypeFoldedHashes,
  MODULE_PREFIX,
  publicPathForFile,
  isForbiddenFsPath,
  isOsMetadataName,
  decodePublicPath,
  JSON_MODULE_MARKER,
  jsonModuleSource,
  assetAsModule,
  isAssetExt,
  contentTypeForAsset,
  normalizeUrlFromFs,
  TransformWorkerPool,
  rewriteCssUrls,
  setDeferredCssDemandBusyGate,
  compileCss,
  renderCssModule,
  renderCssTokensModule,
  renderCssRawStringModule,
  renderCssUrlModule,
  getCasArtifactPath,
  REACT_REFRESH_RUNTIME_MODULE,
  REACT_REFRESH_HMR_CONTRACT_VERSION,
  hasReactRootRenderSideEffect,
  instrumentReactRefresh,
  withoutInjectedEnv,
  loadEnv,
  importNativeConfigModule,
  loadIonifyConfig,
  LOCKFILE_ORDER,
  readLockfile,
  resolveMinifier,
  resolveTreeshake,
  resolveScopeHoist,
  resolveParser,
  applyParserEnv,
  workspaceStateBoundElsewhere,
  admitWorkspaceStateDir,
  resolveWorkspace,
  buildCanonicalDepFileNameIndex,
  canonicalDepEntryPath,
  canonicalizeDepFileName,
  canonicalizeDepUsageIndex,
  scanDepUsage,
  applyDefineReplacements,
  applyDefineTransformation,
  buildDefineRecipe,
  buildDefineConfig,
  substituteEnvPlaceholders,
  resolveDplTopologyIdentity,
  computeDepsHash,
  ROUTING_MANIFEST_FILE,
  dplCasSlotHoldsContentHash,
  createDplDerivedArtifactSlotExclusive,
  repairDplGenerationForPublication,
  resolveProductionOptimizationSettings,
  PRODUCTION_PLAN_OUTPUT_VERSION,
  readProductionPublicationState,
  publicationPlannedUnderDefine,
  readProductionPublicationPlan,
  writeProductionPublicationPlan,
  writeProductionPublicationState,
  writeProductionPublicationProgress,
  clearProductionPublicationProgress,
  createProductionPublicationState,
  summarizePlanForPublication,
  generateBuildPlan,
  writeTransformArtifact,
  admitTransformArtifact,
  computeDefineSignature,
  moduleDefineHash,
  moduleDefineArtifactHash,
  executeCssJobs,
  isSafeOutputRel,
  listedOutputs,
  publicOutputs,
  statsRoots,
  readRetainedRecord,
  isInside,
  loadDepStopsFromManifest,
  computeProductionPlanHash,
  readRecordedCssPublication,
  createPartialProductionReadinessRecord,
  stampDistContentProofRequired,
  writeProductionPublicationReadinessRecord,
  readProductionReadinessRecord,
  resolveProductionBuildEntries,
  resolveProductionChunkPolicy,
  readPlannerChunkPolicyIdentity,
  createProductionGraphVersionInputs,
  resolvePublicDir,
  cssPublicationArtifactIdentity,
  computePlanCssPublication,
  bindEmittedCssPublication,
  auditProductionSourceFreshness,
  proveCssOnlyBoundValuesUnchanged,
  collectSourceOnlyMutationProof,
  validateDepsManifestEntryTopology,
  checkVerifiedDepsSnapshotFreshness,
  dplServedOnDemandReformCountersForTests,
  verifyRestoredDepsSnapshot,
  collectNativeExternalModules,
  classifyWorkspacePathMembership,
  stampWorkspaceTransformProofKinds,
  rerouteDepsArtifacts,
  publishedPlanBoundToDepsGeneration,
  placeDplArtifactsInVendorTier,
  admitFinalChunkMembership,
  CanonicalVendorPlanError,
  rebalanceCanonicalVendorChunks,
  setCanonicalDependencyPlanProbeForTests,
  prepareCanonicalProductionDependencyPlan,
  dplGenerationAdmissionAuthority,
  resolveDplChunkedPackPublication,
  runBuildCommand,
  dplRequestedEntryCollectionCountersForTests,
  restoreDepArtifactsSnapshot,
  publishDepArtifactsSnapshot,
  findUncertifiedOutputs,
  failClosedOnUncertifiedOutputs,
  PRECOMPRESS_LARGE_FILE_BYTES_DEFAULT,
  PRECOMPRESS_LARGE_FILE_BROTLI_QUALITY_DEFAULT,
  resolveBrotliLargeFilePolicy,
  removeSidecarsWhenCompressionDisabled,
  precompressBuildOutputs
};
