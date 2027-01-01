#!/usr/bin/env node
import {
  DplReferenceContexts,
  FEDERATION_GRAPH_PREFIX,
  Graph,
  IONIFY_ENGINE_PACKAGE,
  LOCKFILE_ORDER,
  OutputBusyError,
  OutputLeaseUnsafeError,
  PRODUCTION_PLAN_OUTPUT_VERSION,
  ROUTING_MANIFEST_FILE,
  TRANSFORM_SOURCE_TYPE_MARKER,
  TransformWorkerPool,
  VendorPackV2IndexManager,
  VendorRequestError,
  WorkspaceApplicationConflictError,
  acquireOutputLease,
  admitTransformArtifact,
  admitWorkspaceStateDir,
  analyzeFeaturePackSharedClosurePressure,
  applyDefineReplacements,
  applyDefineTransformation,
  applyParserEnv,
  auditProductionSourceFreshness,
  baseUrlValue,
  beginRetentionPurge,
  buildCanonicalDepFileNameIndex,
  buildDefineConfig,
  buildDefineRecipe,
  buildFederationConfigGraphNodes,
  buildFederationVersionContract,
  canonicalDepEntryPath,
  canonicalizeDepFileName,
  canonicalizeDepUsageIndex,
  carriesRetentionHead,
  classifyImportSpecifiersForGraph,
  clearProductionPublicationProgress,
  collectConfiguredExternalSpecifiers,
  collectFederationExposeEntryPaths,
  collectFederationRemoteImportBindings,
  collectNativeExternalModules,
  computeChunkGroupIdFromStableIds,
  computeDefineSignature,
  computeDepsHash,
  computeProductionPlanHash,
  createDplDerivedArtifactSlotExclusive,
  createPartialProductionReadinessRecord,
  createProductionGraphVersionInputs,
  createProductionPublicationState,
  createVendorResolver,
  deriveFeaturePackRoutingMap,
  describeLockfileContext,
  detectVendorSpecifiersFor,
  documentModuleScripts,
  dplCasSlotHoldsContentHash,
  dplGenerationAdmissionAuthority,
  dplReferenceImports,
  dplRefusalGuidance,
  engineDependencyRange,
  executeCssJobs,
  findEngineRoot,
  finishRetentionPurge,
  generateBuildPlan,
  generationId,
  holdTermination,
  holdTerminationDuringAttempts,
  importNativeConfigModule,
  isFeaturePackSlimAligned,
  isInside,
  isOxcDeclarationMisread,
  isSafeOutputRel,
  jsTransformLocation,
  listGenerationMarkers,
  listedOutputs,
  loadDepStopsFromManifest,
  loadEnv,
  loadIonifyConfig,
  moduleDefineArtifactHash,
  moduleDefineHash,
  normalizeDeploymentBase,
  openRetentionChain,
  otherRetentionEpochs,
  parseDepsManifest,
  parseDplReference,
  perList,
  planAutoFeaturePackGroups,
  prepareCanonicalProductionDependencyPlan,
  publicOutputs,
  publicationPlannedUnderDefine,
  publishDependencyDefine,
  publishedPackGroup,
  readGenerationRecord,
  readLockfile,
  readOutputBaseClaim,
  readPlannerChunkPolicyIdentity,
  readProductionPublicationPlan,
  readProductionPublicationState,
  readProductionReadinessRecord,
  readRecordedCssPublication,
  readRetainedRecord,
  readRetentionHead,
  readRetentionHistory,
  reconcilePackEntries,
  recordPublishedPlanDepsBinding,
  repairDplGenerationForPublication,
  repairRetentionIndex,
  resolveChunkedPackEntries,
  resolveDplTopologyIdentity,
  resolveEffectiveNodeEnv,
  resolveMinifier,
  resolveParser,
  resolveProductionBuildEntries,
  resolveProductionChunkPolicy,
  resolveProductionOptimizationSettings,
  resolvePublicDir,
  resolveScopeHoist,
  resolveTreeshake,
  resolveWorkspace,
  retireUnreferencedPublicationPlans,
  rewriteFederationGraphEdgeIds,
  runBuildCommand,
  scanDepUsage,
  stampDistContentProofRequired,
  stampWorkspaceTransformProofKinds,
  statsRoots,
  substituteEnvPlaceholders,
  summarizePlanForPublication,
  unresolvedDefineArtifactHash,
  vendorPackV2MemberKey,
  withoutInjectedEnv,
  workspaceStateApplicationConflict,
  workspaceStateBoundElsewhere,
  writeProductionPublicationPlan,
  writeProductionPublicationProgress,
  writeProductionPublicationReadinessRecord,
  writeProductionPublicationState,
  writeTransformArtifact
} from "../chunk-5PLY2XEV.js";
import {
  resolveCloudProfile,
  resolveCloudToken,
  runLoginCommand,
  runLogoutCommand,
  runWhoamiCommand,
  selectMenu
} from "../chunk-VDLS2GZJ.js";
import {
  logError,
  logInfo,
  logWarn
} from "../chunk-OSY4CRFS.js";
import {
  REACT_REFRESH_OFF_MARKER,
  dependencyAppSurfaceModule,
  isEntryModule,
  isReactRefreshBoundaryChange,
  isSurfaceFact,
  jsLoader,
  reactRefreshSessionOff,
  resolveReactRefreshSession,
  setReactRefreshSession,
  surfaceDependencyUrl,
  surfaceFactsCurrent
} from "../chunk-5TPJKICR.js";
import {
  JSON_MODULE_MARKER,
  LINKED_DPL_RULES_MARKER,
  REACT_REFRESH_HMR_CONTRACT_VERSION,
  REACT_REFRESH_RUNTIME_MODULE,
  aliasChoicesIdentity,
  assetAsModule,
  compiledSourceClass,
  computeSubpathFromEntryPath,
  contentTypeForAsset,
  declareSourceCompilerProvider,
  decodePublicPath,
  depsFileNameFromRuntimeUrl,
  extractImports,
  forgetResolutionMisses,
  forgetResolutionsTo,
  formatDepsRuntimeUrl,
  getCasArtifactPath,
  getDepEntry,
  getResolutionContext,
  hasReactRootRenderSideEffect,
  isAssetExt,
  isAssetModuleExt,
  isCoreSingletonDepFileName,
  isForbiddenFsPath,
  isOsMetadataName,
  jsonModuleSource,
  knownAssetContentType,
  linkedSourceModulePath,
  linkedSourceServingEnabled,
  linkedSourceTakesDplRules,
  loaderAcceptsFile,
  localRuntimeGlobalsProvidedBy,
  localSourceExtensions,
  normalizeUrlFromFs,
  providerSharingObstacle,
  registerDepEntry,
  resolutionsChangedBy,
  resolveImport,
  resolveSourceTwin,
  restoreCachedDepRegistrations,
  runtimeGlobalProviderImportedMessage,
  sourceCompilerProvided,
  sourceCompilerRequiredMessage,
  tsconfigPathsIdentity,
  typeScriptImportsIdentity
} from "../chunk-SB46AKWX.js";
import {
  startDevCssCompiler
} from "../chunk-EFVCVFZ7.js";
import {
  CSS_COMPILER_REQUIRED,
  CSS_INJECTOR_VERSION,
  POSTCSS_CONFIG_UNLOADABLE,
  compileCss,
  renderCssModule,
  renderCssRawStringModule,
  renderCssTokensModule,
  renderCssUrlModule,
  require_css_modules_loader,
  rewriteCssUrls,
  setDeferredCssDemandBusyGate,
  storedCssFileHoldsCompilerDirective,
  storedCssHoldsCompilerDirective
} from "../chunk-AVARRUN3.js";
import {
  CONFIG_EFFECTS_STATE_ENTRY,
  TAILWIND4_POSTCSS_PLUGIN,
  buildCssCasDepProof,
  buildCssStylesheetDepProof,
  buildTailwind4DemandRecord,
  computeCssDemandGraphContentStamp,
  computeDepsContentStampHash,
  containsCallable,
  cssArtifactProofDeps,
  cssArtifactRecipeHash,
  cssConfigEffect,
  cssConfigEffectIdentity,
  cssDemandBearingFiles,
  cssDepProofIsCurrent,
  cssDirProofCurrent,
  cssMetaConcealsUnloadedPostcssConfig,
  cssMetaTailwindCompiled,
  currentContentHash,
  dirProofsHeldSince,
  extractCssDemandSourceFactsParallel,
  inputsUnchangedSince,
  isCssCasDirProof,
  measureCssConfigEffectInWorker,
  measurePostcssChain,
  postcssChainLoadedUnder,
  postcssConfigDiscovery,
  postcssConfigRecordId,
  publishBuildOutDirForCss,
  readFilesUnchangedSince,
  readSnapshotStart,
  readTailwind4DemandRecord,
  registerCssDemandContentSet,
  registerCssDemandGraphSourceFiles,
  registerCssDemandStylesheets,
  requiresCssDemandGraphContentStamp,
  resolveBuildOutDir
} from "../chunk-GM57UOZ6.js";
import {
  WS_MODULE_PREFIX,
  computeGraphVersion,
  cssImportMode,
  ensureNativeGraph,
  fromWsModuleId,
  getDepsOptimizerOutputVersion,
  isCssLikeExt,
  isCssLikePath,
  isCssModuleLikePath,
  loadSelfsigned,
  native,
  resolveWorkspaceRoot,
  toWsModuleId
} from "../chunk-3MCVXBBW.js";
import {
  getCacheKey
} from "../chunk-7GJVDNGL.js";
import {
  __toESM,
  init_esm_shims
} from "../chunk-N7RHLGQS.js";

// src/cli/main.ts
init_esm_shims();
import { readFileSync } from "fs";
import { fileURLToPath as fileURLToPath2 } from "url";
import { dirname, join } from "path";
import { Command, Option } from "commander";

// src/cli/commands/dev.ts
init_esm_shims();
import url from "url";
import { spawn } from "child_process";
import fs7 from "fs";
import path5 from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";

// src/core/deps/dep-coupling.ts
init_esm_shims();
import fs from "fs";
import path from "path";
var NULL_PKG_INFO = { name: "", peerDeps: [] };
function isRealPackageName(name) {
  if (!name) return false;
  if (name.startsWith("@")) {
    const slashCount = (name.match(/\//g) ?? []).length;
    return slashCount === 1;
  }
  return !name.includes("/");
}
function readPackageJsonForEntry(entryPath, cache) {
  let dir = path.dirname(entryPath);
  for (let depth = 0; depth < 12; depth += 1) {
    const cached = cache.get(dir);
    if (cached) return cached;
    const pkgPath = path.join(dir, "package.json");
    if (fs.existsSync(pkgPath)) {
      try {
        const text = fs.readFileSync(pkgPath, "utf8");
        const parsed = JSON.parse(text);
        if (parsed && typeof parsed === "object") {
          const name = typeof parsed.name === "string" ? parsed.name : "";
          if (isRealPackageName(name)) {
            const peerObj = parsed.peerDependencies;
            const peerDeps = peerObj && typeof peerObj === "object" && !Array.isArray(peerObj) ? Object.keys(peerObj).filter((k) => typeof k === "string" && k.length > 0) : [];
            const info = { name, peerDeps };
            cache.set(dir, info);
            return info;
          }
        }
      } catch {
      }
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  cache.set(path.dirname(entryPath), NULL_PKG_INFO);
  return NULL_PKG_INFO;
}
var UnionFind = class {
  parent = /* @__PURE__ */ new Map();
  add(x) {
    if (!this.parent.has(x)) this.parent.set(x, x);
  }
  find(x) {
    let cur = this.parent.get(x);
    if (cur === void 0) {
      this.parent.set(x, x);
      return x;
    }
    while (cur !== this.parent.get(cur)) {
      const next = this.parent.get(cur);
      this.parent.set(cur, this.parent.get(next));
      cur = this.parent.get(cur);
    }
    return cur;
  }
  union(a, b) {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra !== rb) this.parent.set(ra, rb);
  }
};
function extractDepCouplingGroups(candidates) {
  if (!candidates || candidates.length === 0) return [];
  const pkgCache = /* @__PURE__ */ new Map();
  const packageToFiles = /* @__PURE__ */ new Map();
  const fileToInfo = /* @__PURE__ */ new Map();
  for (const candidate of candidates) {
    if (!candidate?.fileName || !candidate?.entryPath) continue;
    const info = readPackageJsonForEntry(candidate.entryPath, pkgCache);
    if (!info.name) continue;
    fileToInfo.set(candidate.fileName, info);
    let bucket = packageToFiles.get(info.name);
    if (!bucket) {
      bucket = /* @__PURE__ */ new Set();
      packageToFiles.set(info.name, bucket);
    }
    bucket.add(candidate.fileName);
  }
  if (fileToInfo.size === 0) return [];
  const uf = new UnionFind();
  for (const fileName of fileToInfo.keys()) uf.add(fileName);
  for (const [fileName, info] of fileToInfo.entries()) {
    const sameNameFiles = packageToFiles.get(info.name);
    if (sameNameFiles && sameNameFiles.size > 1) {
      for (const peerFile of sameNameFiles) {
        if (peerFile === fileName) continue;
        uf.union(fileName, peerFile);
      }
    }
    if (info.peerDeps.length === 0) continue;
    for (const peerName of info.peerDeps) {
      const peerFiles = packageToFiles.get(peerName);
      if (!peerFiles || peerFiles.size === 0) continue;
      for (const peerFile of peerFiles) {
        if (peerFile === fileName) continue;
        uf.union(fileName, peerFile);
      }
    }
  }
  const groups = /* @__PURE__ */ new Map();
  for (const fileName of fileToInfo.keys()) {
    const root = uf.find(fileName);
    let bucket = groups.get(root);
    if (!bucket) {
      bucket = /* @__PURE__ */ new Set();
      groups.set(root, bucket);
    }
    bucket.add(fileName);
  }
  return Array.from(groups.values()).filter((g) => g.size >= 2);
}

// src/core/deps/routing-hash.ts
init_esm_shims();
function isObject(value) {
  return !!value && typeof value === "object";
}
function hashFeaturePackRoutingIndex(index, depsHash, outputVersion) {
  if (!isObject(index)) return null;
  const parsed = index;
  if (parsed.version !== 1 || parsed.depsHash !== depsHash || parsed.outputVersion !== outputVersion) {
    return null;
  }
  const mapping = parsed.fileNameToChunkGroupId;
  const entries = [];
  if (isObject(mapping)) {
    for (const [fileName, chunkGroupId] of Object.entries(mapping)) {
      if (typeof fileName !== "string" || typeof chunkGroupId !== "string") continue;
      entries.push([fileName, chunkGroupId]);
    }
  }
  entries.sort((a, b) => a[0].localeCompare(b[0]));
  let body = `feature-pack-index:v1:${depsHash}
`;
  for (const [fileName, chunkGroupId] of entries) {
    body += `${fileName}=${chunkGroupId}
`;
  }
  return getCacheKey(body);
}
function hashVendorPackV2RoutingIndex(index, depsHash, outputVersion) {
  if (!isObject(index)) return null;
  const parsed = index;
  if (parsed.version !== 1 || parsed.depsHash !== depsHash || parsed.outputVersion !== outputVersion) {
    return null;
  }
  const packShared = isObject(parsed.packFileToSharedFile) ? parsed.packFileToSharedFile : {};
  const packKey = isObject(parsed.packFileToKey) ? parsed.packFileToKey : {};
  const packChunks = isObject(parsed.packFileToChunkFiles) ? parsed.packFileToChunkFiles : {};
  const routing = isObject(parsed.fileNameToPackFile) ? parsed.fileNameToPackFile : {};
  const sharedEntries = [];
  for (const [packFile, sharedFile] of Object.entries(packShared)) {
    if (typeof packFile !== "string" || typeof sharedFile !== "string") continue;
    sharedEntries.push([packFile, sharedFile]);
  }
  sharedEntries.sort((a, b) => a[0].localeCompare(b[0]));
  const keyEntries = [];
  for (const [packFile, key] of Object.entries(packKey)) {
    if (typeof packFile !== "string" || typeof key !== "string") continue;
    keyEntries.push([packFile, key.trim().toLowerCase()]);
  }
  keyEntries.sort((a, b) => a[0].localeCompare(b[0]));
  const chunkEntries = [];
  for (const [packFile, chunkFiles] of Object.entries(packChunks)) {
    if (typeof packFile !== "string" || !Array.isArray(chunkFiles)) continue;
    const normalized = chunkFiles.map((v) => typeof v === "string" ? v : "").filter(Boolean).slice().sort();
    const unique = [];
    for (const file of normalized) {
      if (unique.length === 0 || unique[unique.length - 1] !== file) unique.push(file);
    }
    chunkEntries.push([packFile, unique]);
  }
  chunkEntries.sort((a, b) => a[0].localeCompare(b[0]));
  const routeEntries = [];
  for (const [fileName, packFile] of Object.entries(routing)) {
    if (typeof fileName !== "string" || typeof packFile !== "string") continue;
    routeEntries.push([fileName, packFile]);
  }
  routeEntries.sort((a, b) => a[0].localeCompare(b[0]));
  let body = `vendor-pack-v2-index:v1:${depsHash}
`;
  for (const [packFile, sharedFile] of sharedEntries) {
    body += `shared:${packFile}=${sharedFile}
`;
  }
  for (const [packFile, key] of keyEntries) {
    body += `key:${packFile}=${key}
`;
  }
  for (const [packFile, files] of chunkEntries) {
    body += `chunks:${packFile}=${files.join(",")}
`;
  }
  for (const [fileName, packFile] of routeEntries) {
    body += `route:${fileName}=${packFile}
`;
  }
  return getCacheKey(body);
}

// src/core/deps/preload-routing.ts
init_esm_shims();
function uniqueStrings(values) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const value of values) {
    if (!value || seen.has(value)) continue;
    seen.add(value);
    out.push(value);
  }
  return out;
}
function getCurrentPackFiles(packFileToChunkFiles, packFileToSharedFile) {
  return /* @__PURE__ */ new Set([
    ...packFileToChunkFiles.keys(),
    ...packFileToSharedFile.keys()
  ]);
}
function findOwningPackFiles(fileName, packFileToChunkFiles, packFileToSharedFile) {
  const owners = [];
  for (const [packFile, chunkFiles] of packFileToChunkFiles.entries()) {
    if (chunkFiles.includes(fileName)) owners.push(packFile);
  }
  for (const [packFile, sharedFileName] of packFileToSharedFile.entries()) {
    if (sharedFileName === fileName) owners.push(packFile);
  }
  return uniqueStrings(owners);
}
function isCurrentSharedFile(fileName, packFileToChunkFiles, packFileToSharedFile, currentStableSharedFileNames) {
  if (currentStableSharedFileNames.includes(fileName)) return true;
  for (const chunkFiles of packFileToChunkFiles.values()) {
    if (chunkFiles.includes(fileName)) return true;
  }
  for (const sharedFileName of packFileToSharedFile.values()) {
    if (sharedFileName === fileName) return true;
  }
  return false;
}
function resolveAuthoritativeDepPreloadFiles(options) {
  const { fileName, fileExists, fileNameToPackFile, packFileToChunkFiles, packFileToSharedFile } = options;
  if (!fileName || !fileName.endsWith(".js")) return [];
  const currentStableSharedFileNames = Array.isArray(options.currentStableSharedFileNames) ? options.currentStableSharedFileNames.filter((value) => typeof value === "string" && value.endsWith(".js")) : [];
  const routedPackFile = fileNameToPackFile.get(fileName) ?? null;
  if (routedPackFile) {
    const chunkFiles = packFileToChunkFiles.get(routedPackFile) ?? (() => {
      const shared = packFileToSharedFile.get(routedPackFile) ?? null;
      return shared ? [shared] : [];
    })();
    return uniqueStrings([...chunkFiles.filter(fileExists), routedPackFile].filter(fileExists));
  }
  const currentPackFiles = getCurrentPackFiles(packFileToChunkFiles, packFileToSharedFile);
  if (fileName.startsWith("vendor-pack.")) {
    if (!currentPackFiles.has(fileName)) return [];
  }
  if (currentPackFiles.has(fileName)) {
    const chunkFiles = packFileToChunkFiles.get(fileName) ?? (() => {
      const shared = packFileToSharedFile.get(fileName) ?? null;
      return shared ? [shared] : [];
    })();
    return uniqueStrings([...chunkFiles.filter(fileExists), fileName].filter(fileExists));
  }
  if (fileName.startsWith("shared.")) {
    if (!isCurrentSharedFile(fileName, packFileToChunkFiles, packFileToSharedFile, currentStableSharedFileNames)) {
      return [];
    }
    if (!fileExists(fileName)) return [];
    const owningPackFiles = findOwningPackFiles(fileName, packFileToChunkFiles, packFileToSharedFile).filter(fileExists);
    return uniqueStrings([fileName, ...owningPackFiles]);
  }
  return fileExists(fileName) ? [fileName] : [];
}

// src/core/route-hints.ts
init_esm_shims();
import fs2 from "fs";
var ROUTE_HINT_STATE_VERSION = 1;
var CLIENT_CONTEXT_TTL_MS = 3e4;
var MAX_TRACKED_ROUTES = 64;
var MAX_TRACKED_ASSETS_PER_ROUTE = 256;
function compareTrackedAssets(a, b) {
  const depthDelta = a[1].minDepth - b[1].minDepth;
  if (depthDelta !== 0) return depthDelta;
  const requestDelta = b[1].requestCount - a[1].requestCount;
  if (requestDelta !== 0) return requestDelta;
  return a[0].localeCompare(b[0]);
}
function toIsoString(value) {
  const safe = Number.isFinite(value) ? value : Date.now();
  return new Date(safe).toISOString();
}
function parseTimestamp(value) {
  if (typeof value !== "string" || value.length === 0) return 0;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : 0;
}
function normalizeHintUrl(value) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed, "http://ionify.local");
    if (!parsed.pathname.startsWith("/")) return null;
    return `${parsed.pathname}${parsed.search}`;
  } catch {
    return null;
  }
}
function normalizeDocumentRouteKey(value) {
  const normalized = normalizeHintUrl(value) ?? "/";
  const queryIndex = normalized.indexOf("?");
  let pathname = queryIndex === -1 ? normalized : normalized.slice(0, queryIndex);
  if (!pathname.startsWith("/")) pathname = `/${pathname}`;
  pathname = pathname.replace(/\/index\.html$/i, "/");
  if (pathname.endsWith(".html") && pathname.length > ".html".length) {
    pathname = pathname.slice(0, -".html".length);
  }
  if (pathname.length > 1) pathname = pathname.replace(/\/+$/, "");
  return pathname || "/";
}
function readJsonFile(filePath) {
  if (!fs2.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs2.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}
function writeJsonFile(filePath, data) {
  try {
    fs2.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
  } catch {
  }
}
var RouteHintIndex = class {
  statePath;
  routes = /* @__PURE__ */ new Map();
  requestRouteContext = /* @__PURE__ */ new Map();
  clientRouteContext = /* @__PURE__ */ new Map();
  dirty = false;
  saveTimer = null;
  constructor(statePath) {
    this.statePath = statePath;
    this.loadFromDisk();
  }
  loadFromDisk() {
    const raw = readJsonFile(this.statePath);
    if (!raw || raw.version !== ROUTE_HINT_STATE_VERSION || typeof raw.routes !== "object" || !raw.routes) {
      return;
    }
    for (const [routeKeyRaw, routeRaw] of Object.entries(raw.routes)) {
      const routeKey = normalizeDocumentRouteKey(routeKeyRaw);
      const documents = typeof routeRaw?.documents === "number" && Number.isFinite(routeRaw.documents) && routeRaw.documents > 0 ? Math.floor(routeRaw.documents) : 0;
      const updatedAtMs = parseTimestamp(routeRaw?.updatedAt);
      const assets = /* @__PURE__ */ new Map();
      const rawAssets = routeRaw?.assets && typeof routeRaw.assets === "object" ? routeRaw.assets : {};
      for (const [url2, assetRaw] of Object.entries(rawAssets)) {
        const normalizedUrl = normalizeHintUrl(url2);
        if (!normalizedUrl) continue;
        if (assetRaw?.kind !== "dep" && assetRaw?.kind !== "source") continue;
        const requestCount = typeof assetRaw?.requestCount === "number" && Number.isFinite(assetRaw.requestCount) && assetRaw.requestCount > 0 ? Math.floor(assetRaw.requestCount) : 0;
        if (requestCount <= 0) continue;
        const minDepth = typeof assetRaw?.minDepth === "number" && Number.isFinite(assetRaw.minDepth) && assetRaw.minDepth >= 0 ? Math.floor(assetRaw.minDepth) : 0;
        assets.set(normalizedUrl, {
          kind: assetRaw.kind,
          requestCount,
          minDepth,
          lastSeenAtMs: parseTimestamp(assetRaw.lastSeenAt)
        });
      }
      if (documents <= 0 && assets.size === 0) continue;
      this.routes.set(routeKey, {
        documents,
        updatedAtMs,
        assets
      });
    }
    this.prunePersistedState();
  }
  queueSave() {
    this.dirty = true;
    if (this.saveTimer) return;
    this.saveTimer = setTimeout(() => this.flush(), 250);
  }
  pruneEphemeralContexts(nowMs) {
    for (const [key, value] of this.requestRouteContext) {
      if (nowMs - value.observedAtMs > CLIENT_CONTEXT_TTL_MS) {
        this.requestRouteContext.delete(key);
      }
    }
    for (const [key, value] of this.clientRouteContext) {
      if (nowMs - value.observedAtMs > CLIENT_CONTEXT_TTL_MS) {
        this.clientRouteContext.delete(key);
      }
    }
  }
  prunePersistedState() {
    const sortedRoutes = Array.from(this.routes.entries()).sort((a, b) => {
      const updatedDelta = b[1].updatedAtMs - a[1].updatedAtMs;
      if (updatedDelta !== 0) return updatedDelta;
      return a[0].localeCompare(b[0]);
    });
    for (const [, route] of sortedRoutes) {
      const sortedAssets = Array.from(route.assets.entries()).sort(compareTrackedAssets);
      for (const [url2] of sortedAssets.slice(MAX_TRACKED_ASSETS_PER_ROUTE)) {
        route.assets.delete(url2);
      }
    }
    for (const [routeKey] of sortedRoutes.slice(MAX_TRACKED_ROUTES)) {
      this.routes.delete(routeKey);
    }
  }
  /**
   * The bound after one request. A request adds at most one asset to the one route it names and at most one
   * route, and every other mutation ends in `prunePersistedState`, so every other route is already within its
   * limit: the state this leaves is the state the full prune leaves. Sorting every route's assets on every
   * request cost the server's thread about 40 ms of a 786-request page load (Ruling 60 §5).
   */
  boundAfterRequest(route) {
    if (this.routes.size > MAX_TRACKED_ROUTES || route.assets.size > MAX_TRACKED_ASSETS_PER_ROUTE + 1) {
      this.prunePersistedState();
      return;
    }
    if (route.assets.size <= MAX_TRACKED_ASSETS_PER_ROUTE) return;
    let last = null;
    for (const entry of route.assets) {
      if (!last || compareTrackedAssets(last, entry) <= 0) last = entry;
    }
    if (last) route.assets.delete(last[0]);
  }
  getOrCreateRoute(routeKey, observedAtMs) {
    const normalized = normalizeDocumentRouteKey(routeKey);
    const existing = this.routes.get(normalized);
    if (existing) {
      existing.updatedAtMs = Math.max(existing.updatedAtMs, observedAtMs);
      return existing;
    }
    const created = {
      documents: 0,
      updatedAtMs: observedAtMs,
      assets: /* @__PURE__ */ new Map()
    };
    this.routes.set(normalized, created);
    return created;
  }
  beginDocument(options) {
    const observedAtMs = options.observedAtMs ?? Date.now();
    const routeKey = normalizeDocumentRouteKey(options.routeKey);
    const documentUrl = normalizeHintUrl(options.documentUrl);
    if (!documentUrl) return;
    this.pruneEphemeralContexts(observedAtMs);
    const route = this.getOrCreateRoute(routeKey, observedAtMs);
    route.documents += 1;
    route.updatedAtMs = observedAtMs;
    this.requestRouteContext.set(documentUrl, {
      routeKey,
      depth: 0,
      observedAtMs
    });
    const clientKey = typeof options.clientKey === "string" ? options.clientKey.trim() : "";
    if (clientKey) {
      this.clientRouteContext.set(clientKey, { routeKey, observedAtMs });
    }
    this.prunePersistedState();
    this.queueSave();
  }
  resolveRouteContext(options) {
    const refererUrl = normalizeHintUrl(options.refererUrl);
    if (refererUrl) {
      const routeContext = this.requestRouteContext.get(refererUrl);
      if (routeContext) {
        return {
          routeKey: routeContext.routeKey,
          depth: routeContext.depth + 1
        };
      }
    }
    const clientKey = typeof options.clientKey === "string" ? options.clientKey.trim() : "";
    if (clientKey) {
      const clientContext = this.clientRouteContext.get(clientKey);
      if (clientContext && options.observedAtMs - clientContext.observedAtMs <= CLIENT_CONTEXT_TTL_MS) {
        return {
          routeKey: clientContext.routeKey,
          depth: 1
        };
      }
    }
    return null;
  }
  noteRequest(options) {
    const observedAtMs = options.observedAtMs ?? Date.now();
    const url2 = normalizeHintUrl(options.url);
    if (!url2) return false;
    this.pruneEphemeralContexts(observedAtMs);
    const resolved = this.resolveRouteContext({
      refererUrl: options.refererUrl,
      clientKey: options.clientKey,
      observedAtMs
    });
    if (!resolved) return false;
    const route = this.getOrCreateRoute(resolved.routeKey, observedAtMs);
    const existing = route.assets.get(url2);
    if (existing) {
      existing.requestCount += 1;
      existing.minDepth = Math.min(existing.minDepth, resolved.depth);
      existing.lastSeenAtMs = observedAtMs;
      if (existing.kind !== options.kind && existing.kind === "source") {
        existing.kind = options.kind;
      }
    } else {
      route.assets.set(url2, {
        kind: options.kind,
        requestCount: 1,
        minDepth: resolved.depth,
        lastSeenAtMs: observedAtMs
      });
    }
    route.updatedAtMs = observedAtMs;
    this.requestRouteContext.set(url2, {
      routeKey: resolved.routeKey,
      depth: resolved.depth,
      observedAtMs
    });
    this.boundAfterRequest(route);
    this.queueSave();
    return true;
  }
  /**
   * Drops one asset from every route: nothing a page runs asks for it any longer. A page that asks for it again
   * records it again.
   */
  forget(url2) {
    const key = normalizeHintUrl(url2);
    if (!key) return false;
    let dropped = false;
    for (const route of this.routes.values()) dropped = route.assets.delete(key) || dropped;
    if (dropped) this.queueSave();
    return dropped;
  }
  getPrimaryRouteKey() {
    const routes = Array.from(this.routes.entries()).sort((a, b) => {
      const documentDelta = b[1].documents - a[1].documents;
      if (documentDelta !== 0) return documentDelta;
      const updatedDelta = b[1].updatedAtMs - a[1].updatedAtMs;
      if (updatedDelta !== 0) return updatedDelta;
      return a[0].localeCompare(b[0]);
    });
    return routes[0]?.[0] ?? null;
  }
  summarizeAssets(kind) {
    const aggregated = /* @__PURE__ */ new Map();
    for (const [routeKey, route] of this.routes) {
      for (const [url2, asset] of route.assets) {
        if (kind && asset.kind !== kind) continue;
        const existing = aggregated.get(url2);
        if (existing) {
          existing.totalRequestCount += asset.requestCount;
          existing.minDepth = Math.min(existing.minDepth, asset.minDepth);
          existing.routeRequestCounts.set(routeKey, (existing.routeRequestCounts.get(routeKey) ?? 0) + asset.requestCount);
          continue;
        }
        aggregated.set(url2, {
          kind: asset.kind,
          totalRequestCount: asset.requestCount,
          minDepth: asset.minDepth,
          routeRequestCounts: /* @__PURE__ */ new Map([[routeKey, asset.requestCount]])
        });
      }
    }
    return Array.from(aggregated.entries()).map(([url2, asset]) => {
      const routeRequestCounts = {};
      const routeKeys = Array.from(asset.routeRequestCounts.keys()).sort();
      for (const routeKey of routeKeys) {
        routeRequestCounts[routeKey] = asset.routeRequestCounts.get(routeKey) ?? 0;
      }
      return {
        url: url2,
        kind: asset.kind,
        totalRequestCount: asset.totalRequestCount,
        minDepth: asset.minDepth,
        routeKeys,
        routeRequestCounts
      };
    }).sort((a, b) => {
      const requestDelta = b.totalRequestCount - a.totalRequestCount;
      if (requestDelta !== 0) return requestDelta;
      const depthDelta = a.minDepth - b.minDepth;
      if (depthDelta !== 0) return depthDelta;
      return a.url.localeCompare(b.url);
    });
  }
  listRouteKeys() {
    return Array.from(this.routes.keys()).sort();
  }
  getRouteAssetEntries(routeKey, kind) {
    const normalizedRouteKey = normalizeDocumentRouteKey(routeKey || "/");
    const route = this.routes.get(normalizedRouteKey);
    if (!route) return [];
    return Array.from(route.assets.entries()).map(([url2, asset]) => ({
      url: url2,
      kind: asset.kind,
      requestCount: asset.requestCount,
      minDepth: asset.minDepth,
      lastSeenAtMs: asset.lastSeenAtMs
    })).filter((entry) => !kind || entry.kind === kind).sort((a, b) => {
      const requestDelta = b.requestCount - a.requestCount;
      if (requestDelta !== 0) return requestDelta;
      const depthDelta = a.minDepth - b.minDepth;
      if (depthDelta !== 0) return depthDelta;
      return a.url.localeCompare(b.url);
    });
  }
  selectPreloads(routeKey, options) {
    const normalizedRouteKey = normalizeDocumentRouteKey(routeKey || this.getPrimaryRouteKey() || "/");
    const maxEntries = typeof options?.maxEntries === "number" && Number.isFinite(options.maxEntries) && options.maxEntries > 0 ? Math.floor(options.maxEntries) : 24;
    const maxDepEntries = typeof options?.maxDepEntries === "number" && Number.isFinite(options.maxDepEntries) && options.maxDepEntries >= 0 ? Math.floor(options.maxDepEntries) : maxEntries;
    const maxSourceEntries = typeof options?.maxSourceEntries === "number" && Number.isFinite(options.maxSourceEntries) && options.maxSourceEntries >= 0 ? Math.floor(options.maxSourceEntries) : maxEntries;
    const minRequestCount = typeof options?.minRequestCount === "number" && Number.isFinite(options.minRequestCount) && options.minRequestCount > 0 ? Math.floor(options.minRequestCount) : 1;
    const candidates = this.summarizeAssets().map((summary) => ({
      ...summary,
      routeRequestCount: summary.routeRequestCounts[normalizedRouteKey] ?? 0
    })).filter((summary) => summary.totalRequestCount >= minRequestCount).filter((summary) => {
      if (summary.routeKeys.length === 0) return true;
      if (summary.routeRequestCount > 0) return true;
      return summary.routeKeys.length === 1 && summary.routeKeys[0] === normalizedRouteKey;
    }).sort((a, b) => {
      const routeDelta = b.routeRequestCount - a.routeRequestCount;
      if (routeDelta !== 0) return routeDelta;
      const depthDelta = a.minDepth - b.minDepth;
      if (depthDelta !== 0) return depthDelta;
      const totalDelta = b.totalRequestCount - a.totalRequestCount;
      if (totalDelta !== 0) return totalDelta;
      if (a.kind !== b.kind) return a.kind === "dep" ? -1 : 1;
      return a.url.localeCompare(b.url);
    });
    const selected = [];
    let depCount = 0;
    let sourceCount = 0;
    for (const candidate of candidates) {
      if (selected.length >= maxEntries) break;
      if (candidate.kind === "dep") {
        if (depCount >= maxDepEntries) continue;
        depCount += 1;
      } else {
        if (sourceCount >= maxSourceEntries) continue;
        sourceCount += 1;
      }
      selected.push({
        url: candidate.url,
        kind: candidate.kind,
        routeRequestCount: candidate.routeRequestCount,
        totalRequestCount: candidate.totalRequestCount,
        minDepth: candidate.minDepth
      });
    }
    return selected;
  }
  flush() {
    if (this.saveTimer) {
      clearTimeout(this.saveTimer);
      this.saveTimer = null;
    }
    if (!this.dirty) return;
    const routeEntries = Array.from(this.routes.entries()).sort((a, b) => a[0].localeCompare(b[0]));
    const routes = {};
    for (const [routeKey, route] of routeEntries) {
      const assetEntries = Array.from(route.assets.entries()).sort((a, b) => a[0].localeCompare(b[0]));
      const assets = {};
      for (const [url2, asset] of assetEntries) {
        assets[url2] = {
          kind: asset.kind,
          requestCount: asset.requestCount,
          minDepth: asset.minDepth,
          lastSeenAt: toIsoString(asset.lastSeenAtMs)
        };
      }
      routes[routeKey] = {
        documents: route.documents,
        updatedAt: toIsoString(route.updatedAtMs),
        assets
      };
    }
    writeJsonFile(this.statePath, {
      version: ROUTE_HINT_STATE_VERSION,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      routes
    });
    this.dirty = false;
  }
};

// src/core/startup-policy.ts
init_esm_shims();
import fs3 from "fs";
var STARTUP_OBSERVATION_VERSION = 1;
var STARTUP_POLICY_VERSION = 1;
var MAX_EAGER_DEP_ASSETS = 10;
var MAX_EAGER_SOURCE_ASSETS = 16;
var DEFAULT_EAGER_BUDGET = {
  minRouteDocuments: 1,
  maxEagerDepAssets: MAX_EAGER_DEP_ASSETS,
  maxEagerSourceAssets: MAX_EAGER_SOURCE_ASSETS,
  maxEagerTotalAssets: MAX_EAGER_DEP_ASSETS + MAX_EAGER_SOURCE_ASSETS,
  maxEagerDepBytes: Number.POSITIVE_INFINITY,
  maxEagerSourceBytes: Number.POSITIVE_INFINITY,
  maxEagerTotalBytes: Number.POSITIVE_INFINITY
};
function readJsonFile2(filePath) {
  if (!fs3.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs3.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}
function writeJsonFile2(filePath, data) {
  try {
    fs3.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
  } catch {
  }
}
function stableStringify(value) {
  if (Array.isArray(value)) {
    return `[${value.map((item) => stableStringify(item)).join(",")}]`;
  }
  if (value && typeof value === "object") {
    const entries = Object.entries(value).sort((a, b) => a[0].localeCompare(b[0]));
    return `{${entries.map(([key, item]) => `${JSON.stringify(key)}:${stableStringify(item)}`).join(",")}}`;
  }
  return JSON.stringify(value);
}
function countObservationAssets(assets, kind) {
  return Object.values(assets).reduce((sum, asset) => sum + (asset.kind === kind ? asset.count : 0), 0);
}
function finitePositiveOrDefault(value, fallback) {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? Math.floor(value) : fallback;
}
function resolveEagerBudget(budget) {
  return {
    minRouteDocuments: finitePositiveOrDefault(budget?.minRouteDocuments, DEFAULT_EAGER_BUDGET.minRouteDocuments),
    maxEagerDepAssets: finitePositiveOrDefault(budget?.maxEagerDepAssets, DEFAULT_EAGER_BUDGET.maxEagerDepAssets),
    maxEagerSourceAssets: finitePositiveOrDefault(
      budget?.maxEagerSourceAssets,
      DEFAULT_EAGER_BUDGET.maxEagerSourceAssets
    ),
    maxEagerTotalAssets: finitePositiveOrDefault(
      budget?.maxEagerTotalAssets,
      DEFAULT_EAGER_BUDGET.maxEagerTotalAssets
    ),
    maxEagerDepBytes: finitePositiveOrDefault(budget?.maxEagerDepBytes, DEFAULT_EAGER_BUDGET.maxEagerDepBytes),
    maxEagerSourceBytes: finitePositiveOrDefault(
      budget?.maxEagerSourceBytes,
      DEFAULT_EAGER_BUDGET.maxEagerSourceBytes
    ),
    maxEagerTotalBytes: finitePositiveOrDefault(
      budget?.maxEagerTotalBytes,
      DEFAULT_EAGER_BUDGET.maxEagerTotalBytes
    )
  };
}
function sumAssetBytes(assets) {
  return assets.reduce((sum, asset) => sum + Math.max(0, asset.sizeBytes ?? 0), 0);
}
function selectBudgetedEagerAssets(assets, routeDocuments, rawBudget) {
  const budget = resolveEagerBudget(rawBudget);
  if (routeDocuments < budget.minRouteDocuments) return [];
  const eagerCandidates = assets.filter((asset) => asset.classification === "entry-critical");
  const eagerDepAssets = eagerCandidates.filter((asset) => asset.kind === "dep");
  const eagerSourceAssets = eagerCandidates.filter((asset) => asset.kind === "source");
  const depBytes = sumAssetBytes(eagerDepAssets);
  const sourceBytes = sumAssetBytes(eagerSourceAssets);
  const totalBytes = depBytes + sourceBytes;
  const closureFits = eagerCandidates.length <= budget.maxEagerTotalAssets && eagerDepAssets.length <= budget.maxEagerDepAssets && eagerSourceAssets.length <= budget.maxEagerSourceAssets && depBytes <= budget.maxEagerDepBytes && sourceBytes <= budget.maxEagerSourceBytes && totalBytes <= budget.maxEagerTotalBytes;
  if (!closureFits) return [];
  return eagerCandidates.slice().sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === "dep" ? -1 : 1;
    const evalDelta = b.observedPreFcpEvaluatedCount - a.observedPreFcpEvaluatedCount;
    if (evalDelta !== 0) return evalDelta;
    const loadDelta = b.observedPreFcpLoadedCount - a.observedPreFcpLoadedCount;
    if (loadDelta !== 0) return loadDelta;
    const sizeDelta = Math.max(0, a.sizeBytes ?? 0) - Math.max(0, b.sizeBytes ?? 0);
    if (sizeDelta !== 0) return sizeDelta;
    return a.url.localeCompare(b.url);
  });
}
var StartupObservationIndex = class {
  statePath;
  routes = /* @__PURE__ */ new Map();
  constructor(statePath) {
    this.statePath = statePath;
    this.loadFromDisk();
  }
  loadFromDisk() {
    const raw = readJsonFile2(this.statePath);
    if (!raw || raw.version !== STARTUP_OBSERVATION_VERSION || typeof raw.routes !== "object" || !raw.routes) return;
    for (const [routeKey, state] of Object.entries(raw.routes)) {
      if (!routeKey || !state || typeof state !== "object") continue;
      this.routes.set(routeKey, {
        documents: Math.max(0, Math.floor(state.documents ?? 0)),
        preFcpLoaded: { ...state.preFcpLoaded ?? {} },
        preFcpEvaluated: { ...state.preFcpEvaluated ?? {} },
        updatedAt: typeof state.updatedAt === "string" ? state.updatedAt : (/* @__PURE__ */ new Date(0)).toISOString()
      });
    }
  }
  getOrCreateRoute(routeKey) {
    const existing = this.routes.get(routeKey);
    if (existing) return existing;
    const created = {
      documents: 0,
      preFcpLoaded: {},
      preFcpEvaluated: {},
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.routes.set(routeKey, created);
    return created;
  }
  recordRouteObservation(options) {
    const routeKey = String(options.routeKey || "/").trim() || "/";
    const route = this.getOrCreateRoute(routeKey);
    route.documents += 1;
    route.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    const apply = (target, urls) => {
      for (const url2 of urls ?? []) {
        if (typeof url2 !== "string" || !url2.startsWith("/")) continue;
        const kind = url2.startsWith("/@deps/") ? "dep" : "source";
        const existing = target[url2];
        if (existing) {
          existing.count += 1;
        } else {
          target[url2] = { count: 1, kind };
        }
      }
    };
    apply(route.preFcpLoaded, options.preFcpLoadedUrls);
    apply(route.preFcpEvaluated, options.preFcpEvaluatedUrls);
    this.flush();
  }
  getRoute(routeKey) {
    return this.routes.get(routeKey) ?? null;
  }
  flush() {
    const routes = {};
    for (const routeKey of Array.from(this.routes.keys()).sort()) {
      const route = this.routes.get(routeKey);
      routes[routeKey] = {
        documents: route.documents,
        preFcpLoaded: Object.fromEntries(Object.entries(route.preFcpLoaded).sort((a, b) => a[0].localeCompare(b[0]))),
        preFcpEvaluated: Object.fromEntries(
          Object.entries(route.preFcpEvaluated).sort((a, b) => a[0].localeCompare(b[0]))
        ),
        updatedAt: route.updatedAt
      };
    }
    writeJsonFile2(this.statePath, {
      version: STARTUP_OBSERVATION_VERSION,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      routes
    });
  }
};
function buildStartupPolicySnapshot(options) {
  const assetSummaryByUrl = new Map(options.assetSummaries.map((summary) => [summary.url, summary]));
  const routes = {};
  const normalizedRouteKeys = Array.from(new Set(options.routeKeys.filter(Boolean))).sort();
  for (const routeKey of normalizedRouteKeys) {
    const routeAssets = options.routeAssetsForRoute(routeKey).filter((asset) => options.isAssetValid?.(asset.url, asset.kind) ?? true);
    const validRouteAssetUrls = new Set(routeAssets.map((asset) => asset.url));
    const observation = options.observations.getRoute(routeKey);
    const filterObservedAssets = (assets2) => {
      const filtered = {};
      for (const [assetUrl, asset] of Object.entries(assets2 ?? {})) {
        if (!validRouteAssetUrls.has(assetUrl)) continue;
        if (!(options.isAssetValid?.(assetUrl, asset.kind) ?? true)) continue;
        filtered[assetUrl] = asset;
      }
      return filtered;
    };
    const preFcpLoaded = filterObservedAssets(observation?.preFcpLoaded);
    const preFcpEvaluated = filterObservedAssets(observation?.preFcpEvaluated);
    const assets = routeAssets.map((asset) => {
      const summary = assetSummaryByUrl.get(asset.url);
      const totalRequestCount = summary?.totalRequestCount ?? asset.requestCount;
      const routeCount = summary?.routeKeys.length ?? 1;
      const routeRequestCount = summary?.routeRequestCounts?.[routeKey] ?? asset.requestCount;
      const observedPreFcpLoadedCount = preFcpLoaded[asset.url]?.count ?? 0;
      const observedPreFcpEvaluatedCount = preFcpEvaluated[asset.url]?.count ?? 0;
      const rawSizeBytes = options.assetSizeBytes?.(asset.url, asset.kind);
      const sizeBytes = typeof rawSizeBytes === "number" && Number.isFinite(rawSizeBytes) && rawSizeBytes >= 0 ? Math.floor(rawSizeBytes) : null;
      let classification;
      let eagerReason;
      if (observedPreFcpEvaluatedCount > 0) {
        classification = "entry-critical";
        eagerReason = "pre-fcp-evaluated";
      } else if (observedPreFcpLoadedCount > 0) {
        classification = "entry-critical";
        eagerReason = "pre-fcp-loaded";
      } else if (asset.kind === "source" && asset.minDepth <= 1) {
        classification = "entry-critical";
        eagerReason = "entry-shell-fallback";
      } else if (asset.kind === "dep" && routeCount > 1) {
        classification = "shared-later";
        eagerReason = "shared-route-history";
      } else if (asset.requestCount > 0) {
        classification = "route-lazy";
        eagerReason = "route-local-history";
      } else {
        classification = "background";
        eagerReason = "background-history";
      }
      return {
        url: asset.url,
        kind: asset.kind,
        classification,
        sizeBytes,
        requestCount: asset.requestCount,
        totalRequestCount,
        minDepth: asset.minDepth,
        routeCount,
        routeRequestCount,
        observedPreFcpLoadedCount,
        observedPreFcpEvaluatedCount,
        eagerReason
      };
    }).sort((a, b) => {
      const classOrder = (value) => value === "entry-critical" ? 0 : value === "shared-later" ? 1 : value === "route-lazy" ? 2 : 3;
      const classDelta = classOrder(a.classification) - classOrder(b.classification);
      if (classDelta !== 0) return classDelta;
      const evalDelta = b.observedPreFcpEvaluatedCount - a.observedPreFcpEvaluatedCount;
      if (evalDelta !== 0) return evalDelta;
      const loadDelta = b.observedPreFcpLoadedCount - a.observedPreFcpLoadedCount;
      if (loadDelta !== 0) return loadDelta;
      const requestDelta = b.routeRequestCount - a.routeRequestCount;
      if (requestDelta !== 0) return requestDelta;
      const depthDelta = a.minDepth - b.minDepth;
      if (depthDelta !== 0) return depthDelta;
      return a.url.localeCompare(b.url);
    });
    const eagerAssets = selectBudgetedEagerAssets(assets, observation?.documents ?? 0, options.eagerBudget);
    const routePayload = {
      routeKey,
      assets: assets.map((asset) => ({
        url: asset.url,
        classification: asset.classification,
        kind: asset.kind,
        requestCount: asset.requestCount,
        totalRequestCount: asset.totalRequestCount,
        minDepth: asset.minDepth,
        routeCount: asset.routeCount,
        routeRequestCount: asset.routeRequestCount,
        sizeBytes: asset.sizeBytes,
        observedPreFcpLoadedCount: asset.observedPreFcpLoadedCount,
        observedPreFcpEvaluatedCount: asset.observedPreFcpEvaluatedCount,
        eagerReason: asset.eagerReason
      }))
    };
    const policyHash = stableStringify(routePayload);
    routes[routeKey] = {
      routeKey,
      policyHash,
      generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      assets,
      eagerAssets,
      stats: {
        entryCritical: assets.filter((asset) => asset.classification === "entry-critical").length,
        sharedLater: assets.filter((asset) => asset.classification === "shared-later").length,
        routeLazy: assets.filter((asset) => asset.classification === "route-lazy").length,
        background: assets.filter((asset) => asset.classification === "background").length,
        preFcpLoadedModules: Object.keys(preFcpLoaded).length,
        preFcpEvaluatedModules: Object.keys(preFcpEvaluated).length,
        preFcpLoadedDepModules: countObservationAssets(preFcpLoaded, "dep"),
        preFcpLoadedSourceModules: countObservationAssets(preFcpLoaded, "source"),
        preFcpEvaluatedDepModules: countObservationAssets(preFcpEvaluated, "dep"),
        preFcpEvaluatedSourceModules: countObservationAssets(preFcpEvaluated, "source")
      }
    };
  }
  const policyPayload = {
    routes: Object.fromEntries(
      Object.entries(routes).map(([routeKey, route]) => [
        routeKey,
        {
          policyHash: route.policyHash,
          eagerAssets: route.eagerAssets.map((asset) => `${asset.kind}:${asset.url}:${asset.classification}:${asset.eagerReason}`),
          stats: route.stats
        }
      ])
    )
  };
  return {
    version: STARTUP_POLICY_VERSION,
    updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    policyHash: stableStringify(policyPayload),
    routes
  };
}
function loadStartupPolicySnapshot(filePath) {
  const raw = readJsonFile2(filePath);
  if (!raw || raw.version !== STARTUP_POLICY_VERSION || typeof raw.routes !== "object" || !raw.routes) return null;
  return raw;
}
function persistStartupPolicySnapshot(filePath, snapshot) {
  writeJsonFile2(filePath, snapshot);
}
function selectStartupPolicyPreloads(snapshot, routeKey) {
  const route = snapshot?.routes?.[routeKey] ?? null;
  if (!route) return [];
  return route.eagerAssets.map((asset) => ({
    url: asset.url,
    kind: asset.kind,
    routeRequestCount: asset.routeRequestCount,
    totalRequestCount: asset.totalRequestCount,
    minDepth: asset.minDepth
  }));
}

// src/core/resolver/module-resolver.ts
init_esm_shims();
import path2 from "path";
import fs4 from "fs";
var DEFAULT_CONDITIONS = ["import", "default"];
var DEFAULT_MAIN_FIELDS = ["module", "main"];
var ModuleResolver = class {
  options;
  rootDir;
  metadataByPath = /* @__PURE__ */ new Map();
  constructor(rootDir, options = {}) {
    this.rootDir = rootDir;
    this.options = {
      baseUrl: options.baseUrl || ".",
      paths: options.paths || {},
      extensions: options.extensions || localSourceExtensions(),
      alias: options.alias || {},
      conditions: options.conditions || DEFAULT_CONDITIONS,
      mainFields: options.mainFields || DEFAULT_MAIN_FIELDS
    };
  }
  resolve(importSpecifier, importer) {
    if (path2.isAbsolute(importSpecifier)) {
      return this.tryResolveFile(importSpecifier);
    }
    const aliasResolved = this.resolveAlias(importSpecifier);
    if (aliasResolved) {
      return this.tryResolveFile(aliasResolved);
    }
    if (importSpecifier.startsWith(".")) {
      const resolvedPath = path2.resolve(path2.dirname(importer), importSpecifier);
      return this.tryResolveFile(resolvedPath);
    }
    return this.resolveBareModule(importSpecifier, importer);
  }
  getMetadata(resolvedPath) {
    return this.metadataByPath.get(resolvedPath);
  }
  resolveAlias(specifier) {
    for (const [alias, target] of Object.entries(this.options.alias)) {
      if (specifier === alias || specifier.startsWith(`${alias}/`)) {
        const relativePath = specifier.slice(alias.length);
        const targets = Array.isArray(target) ? target : [target];
        for (const t of targets) {
          const resolved = path2.join(this.rootDir, t, relativePath);
          if (fs4.existsSync(resolved)) {
            return resolved;
          }
        }
      }
    }
    for (const [pattern, targets] of Object.entries(this.options.paths)) {
      const wildcardIndex = pattern.indexOf("*");
      if (wildcardIndex === -1) {
        if (specifier === pattern) {
          return path2.join(this.rootDir, this.options.baseUrl, targets[0]);
        }
      } else {
        const prefix = pattern.slice(0, wildcardIndex);
        const suffix = pattern.slice(wildcardIndex + 1);
        if (specifier.startsWith(prefix) && specifier.endsWith(suffix)) {
          const matchedPortion = specifier.slice(prefix.length, -suffix.length || void 0);
          for (const target of targets) {
            const resolved = path2.join(
              this.rootDir,
              this.options.baseUrl,
              target.replace("*", matchedPortion)
            );
            if (fs4.existsSync(resolved)) {
              return resolved;
            }
          }
        }
      }
    }
    return null;
  }
  resolveBareModule(specifier, importer) {
    const nativeResolved = native?.resolveModule?.(specifier, importer);
    if (nativeResolved?.kind) {
      const fsPath = nativeResolved.fsPath ?? nativeResolved.fs_path ?? null;
      const kind = normalizeResolveKind(nativeResolved.kind);
      if (kind === "pkg_cjs") {
        if (fsPath) {
          this.metadataByPath.set(fsPath, {
            format: "cjs",
            needsInterop: true
          });
        }
        if (process.env.IONIFY_DEBUG) {
          const name = nativeResolved.pkg?.name ?? specifier;
          console.log(`[resolver] CJS package detected: ${name} (conversion deferred)`);
        }
      }
      if (kind === "pkg_esm" && fsPath) {
        return fsPath;
      }
      if (kind === "pkg_cjs" && fsPath) {
        return fsPath;
      }
      if (kind === "local" && fsPath) {
        return fsPath;
      }
      return null;
    }
    const parts = specifier.split("/");
    const packageName = parts[0].startsWith("@") ? `${parts[0]}/${parts[1]}` : parts[0];
    const subpath = parts.slice(packageName.startsWith("@") ? 2 : 1).join("/");
    let dir = path2.dirname(importer);
    while (dir !== "/") {
      const nodeModulesPath = path2.join(dir, "node_modules", packageName);
      if (fs4.existsSync(nodeModulesPath)) {
        if (subpath) {
          return this.tryResolveFile(path2.join(nodeModulesPath, subpath));
        }
        return this.resolvePackageMain(nodeModulesPath);
      }
      dir = path2.dirname(dir);
    }
    return null;
  }
  resolvePackageMain(packageDir) {
    const pkgJsonPath = path2.join(packageDir, "package.json");
    if (fs4.existsSync(pkgJsonPath)) {
      try {
        const pkg = JSON.parse(fs4.readFileSync(pkgJsonPath, "utf8"));
        if (pkg.exports) {
          const resolved = this.resolveExports(pkg.exports, packageDir);
          if (resolved) return resolved;
        }
        for (const field of this.options.mainFields) {
          if (pkg[field]) {
            const resolved = this.tryResolveFile(path2.join(packageDir, pkg[field]));
            if (resolved) return resolved;
          }
        }
      } catch {
      }
    }
    return this.tryResolveFile(path2.join(packageDir, "index"));
  }
  resolveExports(exports, packageDir) {
    if (typeof exports === "string") {
      return this.tryResolveFile(path2.join(packageDir, exports));
    }
    if (Array.isArray(exports)) {
      for (const exp of exports) {
        const resolved = this.resolveExports(exp, packageDir);
        if (resolved) return resolved;
      }
      return null;
    }
    if (typeof exports === "object") {
      for (const condition of this.options.conditions) {
        if (condition in exports) {
          const resolved = this.resolveExports(exports[condition], packageDir);
          if (resolved) return resolved;
        }
      }
      if ("default" in exports) {
        return this.resolveExports(exports.default, packageDir);
      }
    }
    return null;
  }
  tryResolveFile(filepath) {
    if (fs4.existsSync(filepath) && fs4.statSync(filepath).isFile()) {
      return filepath;
    }
    for (const ext of this.options.extensions) {
      const withExt = `${filepath}${ext}`;
      if (fs4.existsSync(withExt) && fs4.statSync(withExt).isFile()) {
        return withExt;
      }
    }
    if (fs4.existsSync(filepath) && fs4.statSync(filepath).isDirectory()) {
      for (const ext of this.options.extensions) {
        const indexFile = path2.join(filepath, `index${ext}`);
        if (fs4.existsSync(indexFile) && fs4.statSync(indexFile).isFile()) {
          return indexFile;
        }
      }
    }
    return resolveSourceTwin(filepath);
  }
};
function normalizeResolveKind(kind) {
  const mapping = {
    PkgEsm: "pkg_esm",
    PkgCjs: "pkg_cjs",
    ProviderEsm: "provider_esm",
    ProviderCjs: "provider_cjs",
    Builtin: "builtin",
    Virtual: "virtual",
    Local: "local"
  };
  if (kind in mapping) {
    return mapping[kind];
  }
  return kind.toLowerCase();
}

// src/core/watcher.ts
init_esm_shims();
import fs5 from "fs";
import path3 from "path";
import { EventEmitter } from "events";
function watchedPathStatus(stat) {
  if (stat === null) return "deleted";
  return stat.isFile() ? "changed" : "skipped";
}
var LISTING_MODULE_NAME = /^[^.].*\.(?:[cm]?[jt]sx?|json|d\.[cm]?ts)$/;
function resolvableListingName(name) {
  return LISTING_MODULE_NAME.test(name);
}
function appearableName(name) {
  return !name.startsWith(".") && !name.endsWith("~");
}
var REFUSED_FOLDERS = /* @__PURE__ */ new Set(["node_modules", ".git", ".ionify"]);
var REFUSED_FOLDERS_AND_OUTPUT = /* @__PURE__ */ new Set([...REFUSED_FOLDERS, "dist"]);
function inRefusedWatchFolder(rootDir, target, outputAllowed = false) {
  const refused = outputAllowed ? REFUSED_FOLDERS : REFUSED_FOLDERS_AND_OUTPUT;
  const names = path3.relative(path3.resolve(rootDir), path3.resolve(target)).split(/[\\/]+/);
  return names.some((name) => name !== ".." && refused.has(name));
}
function moduleListing(dir) {
  try {
    return fs5.readdirSync(dir).filter(resolvableListingName).sort().join("\n");
  } catch {
    return "\0missing";
  }
}
var DEBOUNCE_MS = 100;
var POLL_MS = 5e3;
var IonifyWatcher = class extends EventEmitter {
  constructor(rootDir) {
    super();
    this.rootDir = rootDir;
  }
  /**
   * R41 DEV-EXIT-1: one fs.watch per directory, shared by every watched file in it. Each fs.watch on a directory
   * is an OS watch stream (FSEvents on macOS); one per watched file opened and closed hundreds of identical
   * streams (about 11.5 s of main-thread CPU at Dev stop on a 1234-module app). The events a file sees are the
   * same: the directory callback dispatches by file name, as each per-file callback filtered before.
   */
  watchers = /* @__PURE__ */ new Map();
  dirWatchers = /* @__PURE__ */ new Map();
  debounce = /* @__PURE__ */ new Map();
  settling = /* @__PURE__ */ new Map();
  lastEmitted = /* @__PURE__ */ new Map();
  polled = /* @__PURE__ */ new Set();
  starts = /* @__PURE__ */ new Map();
  /** Directories whose listing is watched (`watchListing`): a module name added or removed there is a change. */
  listings = /* @__PURE__ */ new Map();
  /** Directories watched for the files that appear in them (`watchDirectory`). */
  directories = /* @__PURE__ */ new Set();
  isWatched(filePath) {
    const abs = path3.resolve(filePath);
    return this.watchers.has(abs) || this.polled.has(abs);
  }
  /**
   * `linkedSource` (Ruling 44 §10, F5 interim): a file DPL's proof lists as consumed from a linked package. It is
   * admitted by that proof, so a built package's `dist/` is watched; `node_modules`, `.git` and `.ionify` stay refused.
   */
  watchFile(filePath, options = {}) {
    const abs = path3.resolve(filePath);
    if (this.isWatched(abs)) return;
    if (inRefusedWatchFolder(this.rootDir, abs, options.linkedSource === true)) return;
    const start = fs5.statSync(abs, { throwIfNoEntry: false }) ?? null;
    if (!start && !options.allowMissing) return;
    this.confirmStart(abs, start);
    try {
      const dir = path3.dirname(abs);
      let shared = this.dirWatchers.get(dir);
      if (!shared) {
        const files = /* @__PURE__ */ new Set();
        const watcher = fs5.watch(dir, (event, filename) => {
          if (!filename) return;
          const full = path3.join(dir, filename.toString());
          if (!files.has(full)) {
            if (event === "rename" && resolvableListingName(filename.toString())) this.listingEvent(dir);
            if (event === "rename") this.appeared(full);
            return;
          }
          let stat = null;
          try {
            stat = fs5.statSync(full);
          } catch {
            stat = null;
          }
          const status = watchedPathStatus(stat);
          if (status === "skipped") return;
          this.emitChange(full, status, status === "changed" ? stat : null);
        });
        watcher.on("error", () => {
          watcher.close();
          if (this.dirWatchers.get(dir)?.watcher === watcher) this.dirWatchers.delete(dir);
          for (const file of files) this.watchers.delete(file);
          files.clear();
        });
        shared = { watcher, files };
        this.dirWatchers.set(dir, shared);
      }
      shared.files.add(abs);
      this.watchers.set(abs, dir);
      this.polled.add(abs);
      fs5.watchFile(abs, { interval: options.allowMissing ? 500 : POLL_MS }, (curr, prev) => {
        if (curr.mtimeMs !== prev.mtimeMs || curr.nlink !== prev.nlink) {
          const pathStatus = watchedPathStatus(curr.nlink === 0 ? null : curr);
          if (pathStatus === "skipped") return;
          const gone = pathStatus === "deleted";
          const status = gone ? "deleted" : prev.nlink === 0 ? "added" : "changed";
          this.emitChange(abs, status, gone ? null : curr);
        }
      });
    } catch {
      this.polled.add(abs);
      fs5.watchFile(abs, { interval: options.allowMissing ? 500 : 8e3 }, (curr, prev) => {
        if (curr.mtimeMs !== prev.mtimeMs || curr.nlink !== prev.nlink) {
          const pathStatus = watchedPathStatus(curr.nlink === 0 ? null : curr);
          if (pathStatus === "skipped") return;
          const gone = pathStatus === "deleted";
          const status = gone ? "deleted" : prev.nlink === 0 ? "added" : "changed";
          this.emitChange(abs, status, gone ? null : curr);
        }
      });
    }
  }
  /**
   * Ruling 44 §10 (F5 interim): report a module file added to or removed from `dir` (a linked package directory whose
   * listing DPL's proof binds) as a change of `dir` itself. Rides the directory's shared fs.watch; a name that cannot
   * be a module (dotfiles, editor and compiler temporaries) is no change. Refused like `watchFile` with `linkedSource`.
   */
  watchListing(dirPath) {
    const dir = path3.resolve(dirPath);
    if (this.listings.has(dir) || inRefusedWatchFolder(this.rootDir, dir, true)) return;
    let shared = this.dirWatchers.get(dir);
    if (!shared) {
      const files = /* @__PURE__ */ new Set();
      try {
        const watcher = fs5.watch(dir, (event, filename) => {
          if (!filename) return;
          const full = path3.join(dir, filename.toString());
          if (files.has(full)) {
            let stat = null;
            try {
              stat = fs5.statSync(full);
            } catch {
              stat = null;
            }
            const status = watchedPathStatus(stat);
            if (status !== "skipped") this.emitChange(full, status, status === "changed" ? stat : null);
            return;
          }
          if (event === "rename" && resolvableListingName(filename.toString())) this.listingEvent(dir);
          if (event === "rename") this.appeared(full);
        });
        watcher.on("error", () => {
          watcher.close();
          if (this.dirWatchers.get(dir)?.watcher === watcher) this.dirWatchers.delete(dir);
          for (const file of files) this.watchers.delete(file);
          files.clear();
          this.listings.delete(dir);
          this.directories.delete(dir);
        });
        shared = { watcher, files };
        this.dirWatchers.set(dir, shared);
      } catch {
        return;
      }
    }
    this.listings.set(dir, moduleListing(dir));
  }
  /**
   * Watch `dir` for files that appear in it (`appear`), with no file of it watched: the folder above a directory an
   * import was answered from (`./feature` answered with `feature/index.ts`), where `feature.ts` would be created.
   * Rides the directory's shared fs.watch and is refused like `watchFile`.
   */
  watchDirectory(dirPath, options = {}) {
    const dir = path3.resolve(dirPath);
    if (this.directories.has(dir) || inRefusedWatchFolder(this.rootDir, dir, options.linkedSource === true)) return;
    if (!this.dirWatchers.has(dir)) {
      const files = /* @__PURE__ */ new Set();
      try {
        const watcher = fs5.watch(dir, (event, filename) => {
          if (!filename) return;
          const full = path3.join(dir, filename.toString());
          if (files.has(full)) {
            let stat = null;
            try {
              stat = fs5.statSync(full);
            } catch {
              stat = null;
            }
            const status = watchedPathStatus(stat);
            if (status !== "skipped") this.emitChange(full, status, status === "changed" ? stat : null);
            return;
          }
          if (event === "rename" && resolvableListingName(filename.toString())) this.listingEvent(dir);
          if (event === "rename") this.appeared(full);
        });
        watcher.on("error", () => {
          watcher.close();
          if (this.dirWatchers.get(dir)?.watcher === watcher) this.dirWatchers.delete(dir);
          for (const file of files) this.watchers.delete(file);
          files.clear();
          this.listings.delete(dir);
          this.directories.delete(dir);
        });
        this.dirWatchers.set(dir, { watcher, files });
      } catch {
        return;
      }
    }
    this.directories.add(dir);
  }
  /** A name that is not a watched file was added to, or removed from, a watched directory: reported when it is a file now. */
  appeared(full) {
    if (!appearableName(path3.basename(full)) || this.listenerCount("appear") === 0) return;
    fs5.stat(full, (error, stat) => {
      if (!error && stat.isFile() && !this.isWatched(full)) this.emit("appear", full);
    });
  }
  isListingWatched(dirPath) {
    return this.listings.has(path3.resolve(dirPath));
  }
  unwatchListing(dirPath) {
    const dir = path3.resolve(dirPath);
    if (!this.listings.delete(dir)) return;
    const shared = this.dirWatchers.get(dir);
    if (shared && shared.files.size === 0 && !this.directories.has(dir)) {
      shared.watcher.close();
      this.dirWatchers.delete(dir);
    }
    this.debounce.delete(dir);
    this.lastEmitted.delete(dir);
  }
  /** A rename of a module name in a listed directory: a change only when the set of module names moved (an atomic save keeps it). */
  listingEvent(dir) {
    const before = this.listings.get(dir);
    if (before === void 0) return;
    const now = moduleListing(dir);
    if (now === before) return;
    this.listings.set(dir, now);
    let stat = null;
    try {
      stat = fs5.statSync(dir);
    } catch {
      stat = null;
    }
    this.emitChange(dir, stat ? "changed" : "deleted", stat);
  }
  /**
   * fs.watch starts its stream, and fs.watchFile takes the state it compares with, only after watchFile() returns.
   * A save in between was seen by neither: the poll took the saved file as its starting state, so the edit was never
   * reported (12 of 60 saves under disk load). The state at the call is compared once, after the first poll interval.
   */
  confirmStart(abs, start) {
    const timer = setTimeout(() => {
      fs5.stat(abs, (error, now) => {
        if (this.starts.get(abs) !== timer) return;
        this.starts.delete(abs);
        const stat = error ? null : now;
        if (stat?.mtimeMs === start?.mtimeMs && stat?.size === start?.size) return;
        const status = watchedPathStatus(stat);
        if (status === "skipped") return;
        const sent = this.lastEmitted.get(abs);
        if (stat ? sent?.endsWith(`:${stat.mtimeMs}:${stat.size}`) : sent === "deleted") return;
        this.emitChange(abs, stat && !start ? "added" : status, stat);
      });
    }, POLL_MS);
    this.starts.set(abs, timer.unref());
  }
  emitChange(abs, status, stat) {
    const now = Date.now();
    const last = this.debounce.get(abs) || 0;
    if (now - last < DEBOUNCE_MS) {
      if (!this.settling.has(abs)) {
        this.settling.set(abs, setTimeout(() => this.settle(abs), DEBOUNCE_MS - (now - last)).unref());
      }
      return;
    }
    const fingerprint = status === "deleted" ? "deleted" : stat ? `file:${stat.mtimeMs}:${stat.size}` : `${status}:unknown`;
    if (this.lastEmitted.get(abs) === fingerprint) return;
    this.debounce.set(abs, now);
    this.lastEmitted.set(abs, fingerprint);
    this.emit("change", abs, status);
  }
  settle(abs) {
    this.settling.delete(abs);
    let stat = null;
    try {
      stat = fs5.statSync(abs);
    } catch {
      stat = null;
    }
    const status = watchedPathStatus(stat);
    if (status !== "skipped") this.emitChange(abs, status, stat);
  }
  unwatchFile(filePath) {
    const abs = path3.resolve(filePath);
    const dir = this.watchers.get(abs);
    const shared = dir !== void 0 ? this.dirWatchers.get(dir) : void 0;
    if (shared) {
      shared.files.delete(abs);
      if (shared.files.size === 0 && !this.listings.has(dir) && !this.directories.has(dir)) {
        shared.watcher.close();
        this.dirWatchers.delete(dir);
      }
    }
    fs5.unwatchFile(abs);
    this.watchers.delete(abs);
    this.polled.delete(abs);
    clearTimeout(this.starts.get(abs));
    this.starts.delete(abs);
    clearTimeout(this.settling.get(abs));
    this.settling.delete(abs);
    this.debounce.delete(abs);
    this.lastEmitted.delete(abs);
  }
  closeAll() {
    for (const { watcher } of this.dirWatchers.values()) watcher.close();
    this.dirWatchers.clear();
    this.listings.clear();
    this.directories.clear();
    for (const abs of this.watchers.keys()) fs5.unwatchFile(abs);
    this.watchers.clear();
    for (const abs of this.polled) {
      fs5.unwatchFile(abs);
    }
    this.polled.clear();
    for (const timer of this.starts.values()) clearTimeout(timer);
    this.starts.clear();
    for (const timer of this.settling.values()) clearTimeout(timer);
    this.settling.clear();
    this.debounce.clear();
    this.lastEmitted.clear();
  }
};

// src/core/transform.ts
init_esm_shims();
import nodePath from "path";
var WORKSPACE_FILE_PREFIX = "ws:";
function storedResolution(resolved, workspaceRoot) {
  if (resolved === null) return null;
  const relative = nodePath.relative(workspaceRoot, resolved);
  if (!relative || relative.startsWith("..") || nodePath.isAbsolute(relative)) return resolved;
  return WORKSPACE_FILE_PREFIX + relative.split(nodePath.sep).join("/");
}
function isLinkedSourceDecisionFact(value) {
  return Array.isArray(value) && value.length === 2 && typeof value[0] === "string" && typeof value[1] === "boolean";
}
function linkedSourceDecisionsCurrent(facts, workspaceRoot) {
  for (const [stored, servedAsSource] of facts) {
    const target = stored.startsWith(WORKSPACE_FILE_PREFIX) ? nodePath.join(workspaceRoot, ...stored.slice(WORKSPACE_FILE_PREFIX.length).split("/")) : stored;
    if (linkedSourceModulePath(target) !== null !== servedAsSource) return false;
  }
  return true;
}
function isLocalResolutionFact(value) {
  return Array.isArray(value) && value.length === 2 && typeof value[0] === "string" && (value[1] === null || typeof value[1] === "string");
}
function localResolutionsCurrent(facts, importerPath, workspaceRoot) {
  for (const [specifier, stored] of facts) {
    if (storedResolution(resolveImport(specifier, importerPath), workspaceRoot) !== stored) return false;
  }
  return true;
}
var TransformCache = class {
  store = /* @__PURE__ */ new Map();
  hits = 0;
  misses = 0;
  // Diagnostic only: persistent Transform CAS outcomes after an in-memory miss (reuse vs recompute).
  casHits = 0;
  casMisses = 0;
  maxEntries;
  constructor(maxEntries) {
    const envMax = process.env.IONIFY_DEV_TRANSFORM_CACHE_MAX;
    const parsedEnv = envMax ? parseInt(envMax, 10) : NaN;
    this.maxEntries = Number.isFinite(parsedEnv) ? parsedEnv : maxEntries ?? 5e3;
  }
  setMaxEntries(maxEntries) {
    this.maxEntries = maxEntries;
    this.prune();
  }
  get(key) {
    const entry = this.store.get(key);
    if (entry) {
      this.hits += 1;
      entry.timestamp = Date.now();
      return entry;
    }
    this.misses += 1;
    return null;
  }
  set(key, entry) {
    this.store.set(key, { ...entry, timestamp: Date.now() });
    this.prune();
  }
  prune(maxEntries) {
    const limit = maxEntries ?? this.maxEntries;
    if (this.store.size <= limit) return;
    const sorted = Array.from(this.store.entries()).sort(
      (a, b) => a[1].timestamp - b[1].timestamp
    );
    const removeCount = this.store.size - limit;
    for (let i = 0; i < removeCount; i++) {
      this.store.delete(sorted[i][0]);
    }
  }
  noteCasOutcome(hit) {
    if (hit) this.casHits += 1;
    else this.casMisses += 1;
  }
  metrics() {
    return {
      hits: this.hits,
      misses: this.misses,
      casHits: this.casHits,
      casMisses: this.casMisses,
      size: this.store.size,
      max: this.maxEntries
    };
  }
};
var transformCache = new TransformCache();
var TransformEngine = class {
  loaders = [];
  cacheEnabled;
  // Bump when the on-disk transform output format or semantics change.
  // Included in CAS paths so restarts never serve stale transformed output.
  // v9 (Ruling 62 §3.2-§3.4): import attributes are settled by the module an import resolves to, and a template
  // literal without substitutions is a literal request. A v8 entry holds the earlier output for both.
  // v10 (Ruling 67 §4/§5): an application namespace import of a dependency is its export surface (`?surface`), and
  // every entry carries the linked-source decisions it was rewritten by. A v9 entry has neither.
  cacheVersion = "v10";
  casRoot;
  versionHash;
  constructor(options) {
    this.cacheEnabled = options?.cache ?? true;
    this.casRoot = options?.casRoot;
    this.versionHash = options?.versionHash;
  }
  useLoader(loader) {
    this.loaders.push(loader);
    this.loaders.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }
  async run(ctx) {
    const { getCacheKey: getCacheKey2 } = await import("../cache-GYBHVART.js");
    const path21 = await import("path");
    const fs18 = await import("fs");
    const { vendorPackV2RewriteEnabled, vendorPackV2RoutesCurrent } = await import("../js-5DRDORAC.js");
    const moduleHash = ctx.moduleHash || getCacheKey2(ctx.code);
    const routingRoot = ctx.config?.root ? path21.resolve(ctx.config.root) : process.cwd();
    const routingEnabled = vendorPackV2RewriteEnabled(ctx.config);
    const routingCurrent = (routing) => !!routing && routing.enabled === routingEnabled && vendorPackV2RoutesCurrent(routingRoot, routing.routes);
    const workspaceRoot = resolveWorkspaceRoot(ctx.config?.root);
    const importerPath = fs18.existsSync(ctx.path) ? fs18.realpathSync(ctx.path) : path21.resolve(ctx.path);
    const importerId = toWsModuleId(importerPath, workspaceRoot) ?? importerPath;
    const keyParts = [moduleHash, importerId, ctx.ext];
    if (isOxcDeclarationMisread(importerPath)) keyParts.push(TRANSFORM_SOURCE_TYPE_MARKER);
    if (ctx.code.includes(".json")) keyParts.push(JSON_MODULE_MARKER);
    if (reactRefreshSessionOff()) keyParts.push(REACT_REFRESH_OFF_MARKER);
    if (linkedSourceTakesDplRules(importerPath)) keyParts.push(LINKED_DPL_RULES_MARKER);
    const transformHash = getCacheKey2(JSON.stringify(keyParts));
    const loaderSig = `${this.cacheVersion}|${this.loaders.map((l) => l.name || "loader").join("|")}`;
    const loaderHash = getCacheKey2(loaderSig);
    const memKey = `${workspaceRoot}-${this.versionHash ?? ""}-${transformHash}-${loaderHash}`;
    const casDir = this.casRoot && this.versionHash ? path21.join(this.casRoot, this.versionHash, this.cacheVersion, loaderHash, transformHash) : null;
    const casFile = casDir ? path21.join(casDir, "transformed.js") : null;
    const casMapFile = casDir ? path21.join(casDir, "transformed.js.map") : null;
    const casMetaFile = casDir ? path21.join(casDir, "transform.meta.json") : null;
    const debug = process.env.IONIFY_DEV_TRANSFORM_CACHE_DEBUG === "1";
    if (this.cacheEnabled && !ctx.fresh) {
      const memHit = transformCache.get(memKey);
      if (memHit && routingCurrent(memHit.vendorPackRouting) && restoreCachedDepRegistrations(memHit.dependencyEntries, workspaceRoot) && surfaceFactsCurrent(memHit.dependencySurfaces) && localResolutionsCurrent(memHit.localResolutions, ctx.path, workspaceRoot) && linkedSourceDecisionsCurrent(memHit.linkedSourceDecisions, workspaceRoot)) {
        if (debug) {
          console.log(`[Dev Cache] HIT mem key=${memKey} size=${transformCache.metrics().size}`);
        }
        return {
          code: memHit.transformed,
          map: memHit.map,
          dependencyEntries: memHit.dependencyEntries,
          runtimeDependencies: memHit.runtimeDependencies
        };
      }
      if (casFile && casMetaFile && fs18.existsSync(casFile) && fs18.existsSync(casMetaFile)) {
        try {
          const code = fs18.readFileSync(casFile, "utf8");
          const meta = JSON.parse(fs18.readFileSync(casMetaFile, "utf8"));
          const routing = meta.vendorPackRouting;
          if (meta.version !== 7 || !Array.isArray(meta.dependencySurfaces) || !meta.dependencySurfaces.every(isSurfaceFact) || !Array.isArray(meta.localResolutions) || !meta.localResolutions.every(isLocalResolutionFact) || !Array.isArray(meta.linkedSourceDecisions) || !meta.linkedSourceDecisions.every(isLinkedSourceDecisionFact) || !routing || typeof routing !== "object" || typeof routing.enabled !== "boolean" || !Array.isArray(routing.routes) || !routing.routes.every(
            (route) => route !== null && typeof route === "object" && typeof route.fileName === "string" && (route.packFile === null || typeof route.packFile === "string")
          ) || meta.importerId !== importerId || meta.codeHash !== getCacheKey2(code) || typeof meta.hasMap !== "boolean" || !Array.isArray(meta.dependencyEntries) || !Array.isArray(meta.runtimeDependencies) || !meta.runtimeDependencies.every(
            (dependency) => dependency !== null && typeof dependency === "object" && typeof dependency.specifier === "string" && dependency.specifier.length > 0 && (dependency.kind === "static" || dependency.kind === "dynamic")
          )) {
            throw new Error("incomplete transform metadata");
          }
          if (!routingCurrent(routing)) {
            throw new Error("vendor-pack routing changed");
          }
          const map = meta.hasMap ? casMapFile && fs18.existsSync(casMapFile) ? fs18.readFileSync(casMapFile, "utf8") : (() => {
            throw new Error("missing transform source map");
          })() : void 0;
          const dependencyEntries = meta.dependencyEntries;
          const runtimeDependencies = meta.runtimeDependencies;
          if (!restoreCachedDepRegistrations(dependencyEntries, workspaceRoot)) {
            throw new Error("unrestorable transform dependency metadata");
          }
          if (!surfaceFactsCurrent(meta.dependencySurfaces)) {
            throw new Error("dependency surface changed");
          }
          const storedResolutions = meta.localResolutions;
          if (!localResolutionsCurrent(storedResolutions, ctx.path, workspaceRoot)) {
            throw new Error("an import resolves to another file");
          }
          const storedDecisions = meta.linkedSourceDecisions;
          if (!linkedSourceDecisionsCurrent(storedDecisions, workspaceRoot)) {
            throw new Error("a linked-source decision changed");
          }
          const parsed = { code, map, dependencyEntries, runtimeDependencies };
          transformCache.set(memKey, {
            hash: moduleHash,
            loaderHash,
            transformed: parsed.code,
            map: parsed.map,
            dependencyEntries,
            runtimeDependencies,
            vendorPackRouting: routing,
            dependencySurfaces: meta.dependencySurfaces,
            localResolutions: storedResolutions,
            linkedSourceDecisions: storedDecisions,
            timestamp: Date.now()
          });
          if (debug) {
            console.log(`[Dev Cache] HIT cas key=${memKey} size=${transformCache.metrics().size}`);
          }
          transformCache.noteCasOutcome(true);
          return parsed;
        } catch {
        }
      }
      if (casFile) transformCache.noteCasOutcome(false);
    }
    let working = { ...ctx };
    let result = {
      code: ctx.code,
      dependencyEntries: [],
      runtimeDependencies: []
    };
    let vendorPackRoutes = [];
    const dependencySurfaces = [];
    const localResolutions = /* @__PURE__ */ new Map();
    const linkedSourceDecisions = /* @__PURE__ */ new Map();
    let routingKnown = true;
    for (const loader of this.loaders) {
      if (!loader.test(working)) continue;
      const output = await loader.transform({ ...working, code: result.code });
      if (output && output.vendorPackRoutes === null) routingKnown = false;
      else if (output && output.vendorPackRoutes) vendorPackRoutes = output.vendorPackRoutes;
      if (output && output.code !== void 0) {
        const dependencyEntries = [
          ...result.dependencyEntries ?? [],
          ...output.dependencyEntries ?? []
        ];
        const uniqueDependencyEntries = Array.from(
          new Map(dependencyEntries.map((entry) => [entry.fileName, entry])).values()
        ).sort((a, b) => a.fileName.localeCompare(b.fileName));
        const runtimeDependencies = [
          ...result.runtimeDependencies ?? [],
          ...output.runtimeDependencies ?? []
        ];
        const {
          dependencySurfaces: surfaces,
          localResolutions: resolutions,
          linkedSourceDecisions: decisions,
          ...emitted
        } = output;
        dependencySurfaces.push(...surfaces ?? []);
        for (const [specifier, resolved] of resolutions ?? []) {
          localResolutions.set(specifier, storedResolution(resolved, workspaceRoot));
        }
        for (const [target, servedAsSource] of decisions ?? []) {
          linkedSourceDecisions.set(storedResolution(target, workspaceRoot), servedAsSource);
        }
        const uniqueRuntimeDependencies = Array.from(
          new Map(
            runtimeDependencies.map((dependency) => [
              `${dependency.kind}:${dependency.specifier}`,
              dependency
            ])
          ).values()
        ).sort(
          (a, b) => a.kind === b.kind ? a.specifier.localeCompare(b.specifier) : a.kind.localeCompare(b.kind)
        );
        result = {
          ...result,
          ...emitted,
          dependencyEntries: uniqueDependencyEntries,
          runtimeDependencies: uniqueRuntimeDependencies
        };
        working = { ...working, code: result.code };
      }
    }
    const vendorPackRouting = { enabled: routingEnabled, routes: vendorPackRoutes };
    const resolutionFacts = [...localResolutions].sort((a, b) => a[0].localeCompare(b[0]));
    const decisionFacts = [...linkedSourceDecisions].sort((a, b) => a[0].localeCompare(b[0]));
    if (this.cacheEnabled && routingKnown) {
      transformCache.set(memKey, {
        hash: moduleHash,
        loaderHash,
        transformed: result.code,
        map: result.map,
        dependencyEntries: result.dependencyEntries ?? [],
        runtimeDependencies: result.runtimeDependencies ?? [],
        vendorPackRouting,
        dependencySurfaces,
        localResolutions: resolutionFacts,
        linkedSourceDecisions: decisionFacts,
        timestamp: Date.now()
      });
      if (casFile && casMetaFile) {
        const tempFiles = [];
        try {
          fs18.mkdirSync(path21.dirname(casFile), { recursive: true });
          const suffix = `.tmp-${process.pid}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
          const codeTmp = `${casFile}${suffix}`;
          const metaTmp = `${casMetaFile}${suffix}`;
          tempFiles.push(codeTmp, metaTmp);
          fs18.writeFileSync(codeTmp, result.code, "utf8");
          let mapTmp = null;
          if (result.map && casMapFile) {
            mapTmp = `${casMapFile}${suffix}`;
            tempFiles.push(mapTmp);
            fs18.writeFileSync(mapTmp, typeof result.map === "string" ? result.map : JSON.stringify(result.map), "utf8");
          }
          fs18.writeFileSync(
            metaTmp,
            JSON.stringify({
              version: 7,
              importerId,
              codeHash: getCacheKey2(result.code),
              hasMap: Boolean(result.map),
              dependencyEntries: result.dependencyEntries ?? [],
              runtimeDependencies: result.runtimeDependencies ?? [],
              vendorPackRouting,
              dependencySurfaces,
              localResolutions: resolutionFacts,
              linkedSourceDecisions: decisionFacts
            }),
            "utf8"
          );
          fs18.renameSync(codeTmp, casFile);
          if (mapTmp && casMapFile) fs18.renameSync(mapTmp, casMapFile);
          fs18.renameSync(metaTmp, casMetaFile);
        } catch {
        } finally {
          for (const tempFile of tempFiles) {
            try {
              if (fs18.existsSync(tempFile)) fs18.unlinkSync(tempFile);
            } catch {
            }
          }
        }
      }
      if (debug) {
        const m = transformCache.metrics();
        console.log(`[Dev Cache] MISS stored key=${memKey} size=${m.size} hits=${m.hits} misses=${m.misses}`);
      }
    }
    return result;
  }
};

// src/core/hmr.ts
init_esm_shims();
import { randomBytes } from "crypto";

// src/core/hmr-propagation.ts
init_esm_shims();
import { parse } from "es-module-lexer";
var HMR_QUERY = "ionify-hmr";
var LOADED_REGISTRY = "__IONIFY_HMR_LOADED__";
var SCRIPT_EXTENSIONS = [".mjs", ".js", ".ts", ".tsx", ".jsx", ".cjs", ".mts", ".cts"];
var SCRIPT_PATH_SOURCE = `(?:${SCRIPT_EXTENSIONS.map((ext) => ext.replace(".", "\\.")).join("|")})$`;
var UNMARKED_PATH_SOURCE = "^/(?:@deps/|__ionify)";
var IDENTITY_PATH_PREFIX = "/__ionify__/modules/";
var MARKED_SCRIPT_SOURCE = `(path,script,unmarked)=>{if(path.startsWith(${JSON.stringify(IDENTITY_PATH_PREFIX)})){try{return script.test(atob(path.slice(${IDENTITY_PATH_PREFIX.length}).replace(/-/g,"+").replace(/_/g,"/")))}catch{return false}}return script.test(path)&&!unmarked.test(path)}`;
var SCRIPT_PATH = new RegExp(SCRIPT_PATH_SOURCE);
var UNMARKED_PATH = new RegExp(UNMARKED_PATH_SOURCE);
var markedScriptRule = new Function(`return ${MARKED_SCRIPT_SOURCE}`)();
var markedScript = (path21) => markedScriptRule(path21, SCRIPT_PATH, UNMARKED_PATH);
var ASKED_REGISTRY = "__IONIFY_ASKED__";
var ASKED = `(globalThis.${ASKED_REGISTRY}??=new Set)`;
var hooksOf = (source) => (source.match(/\buse(?:[A-Z][\w$]*)?\b/g) ?? []).join();
var pathOf = (specifier) => {
  const path21 = specifier.split(/[?#]/, 1)[0];
  try {
    return decodeURI(path21);
  } catch {
    return path21;
  }
};
function withHmrVersion(url2, version) {
  return `${url2}${url2.includes("?") ? "&" : "?"}${HMR_QUERY}=${version}`;
}
function withoutHmrVersion(url2) {
  return url2.replace(/([?&])ionify-hmr=\d+(&|$)/, (_match, open, close) => close ? open : "");
}
var SERVED_MODULE_SPECIFIER = /["'`]\/(?:@deps|__ionify__)\//;
function dependencyHeaderEnd(code) {
  let offset = 0;
  while (offset < code.length) {
    const lineEnd = code.indexOf("\n", offset);
    const next = lineEnd === -1 ? code.length : lineEnd + 1;
    const line = code.slice(offset, next).trim();
    const header = line === "" || line.startsWith("//") || /^import\s*(?:["'`]|[\w$*{][^;]*\sfrom\s*["'`][^"'`]*["'`]\s*;?$)/.test(line) || /^export\s*(?:\*|\{[^}]*\})[^;]*\sfrom\s*["'`][^"'`]*["'`]\s*;?$/.test(line);
    if (!header) return offset;
    offset = next;
  }
  return code.length;
}
var LEADING_TRIVIA = /^(?:#![^\n]*\n)?(?:\s+|\/\/[^\n]*(?:\n|$)|\/\*[\s\S]*?\*\/|(?:"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')(?:[ \t]*;|(?=[ \t]*(?:\/\/[^\n]*)?\r?\n(?:\s|\/\/[^\n]*\n|\/\*[\s\S]*?\*\/)*(?!(?:in|instanceof)\b)[A-Za-z_$"'])))*/;
var EVALUATING_REGISTRY = "__IONIFY_EVALUATING__";
var EVALUATED_REGISTRY = "__IONIFY_EVALUATED__";
function withEvaluationMarks(url2, code) {
  const at = LEADING_TRIVIA.exec(code)?.[0].length ?? 0;
  const key = JSON.stringify(url2);
  const end = `
globalThis.${EVALUATING_REGISTRY}?.delete(${key});(globalThis.${EVALUATED_REGISTRY}??=new Set).add(${key});
`;
  if (/^["']/.test(code.slice(at, at + 1))) return code + end;
  return `${code.slice(0, at)};(globalThis.${EVALUATING_REGISTRY}??=new Set).add(${key});${code.slice(at)}${end}`;
}
var HmrModuleGraph = class {
  served = /* @__PURE__ */ new Map();
  importers = /* @__PURE__ */ new Map();
  versions = /* @__PURE__ */ new Map();
  /** Style requests an importer makes with an explicit mode (`x.css?module`). */
  styleQueries = /* @__PURE__ */ new Map();
  /** Every module some served module has named in an import. One that was served and is not here was asked for by a page. */
  imported = /* @__PURE__ */ new Set();
  /** Served modules whose file changed after they were served: what they import now is known when they are served again. */
  unread = /* @__PURE__ */ new Set();
  lastVersion = 0;
  /**
   * Records one served script (`source` as written, `code` as sent) and returns the code with the current version of
   * each module it imports. `readAt`: the module's version when `source` was read (`versionOf`, taken before the read).
   * A boundary registers with it, so a page can tell an answer that was in flight during an update (text from before
   * it) from one read after it.
   *
   * An `import()` also says what it asks for, before it asks (`ASKED_REGISTRY`): the page that evaluated it expects
   * that script, and a script that was asked for, fetched and never ran to its end is one the page could not run. A
   * preload leaves the same trace in the browser as an import, so the page cannot tell them apart by itself. The mark
   * is one expression in the place of the specifier: nothing is awaited, no promise is touched, no line moves.
   */
  serve(url2, absPath, source, code, root, readAt = 0) {
    const imports = /* @__PURE__ */ new Set();
    const values = /* @__PURE__ */ new Set();
    const inserts = [];
    let records;
    try {
      records = parse(code)[0];
    } catch {
      return code;
    }
    for (const record of records) {
      const specifier = record.n;
      const dynamic = record.d > -1;
      if (specifier === void 0) {
        const text = dynamic ? code.slice(record.s, record.e) : "";
        if (text.trim() && !text.includes(",") && code[record.se - 1] === ")") {
          inserts.push(
            [record.s, `(v=>(typeof v=="string"&&${ASKED}.add(${JSON.stringify(`${url2}
`)}+v),v))(`],
            [record.e, ")"]
          );
        }
        continue;
      }
      if (!specifier.startsWith("/")) continue;
      if (/[?&](?:shared)?worker\b/.test(specifier)) continue;
      const target = pathOf(specifier);
      imports.add(target);
      const mode = /\?(module|raw|url)\b/.exec(specifier);
      if (mode?.[1] === "module") this.styleQueries.set(target, "?module");
      else if (mode) values.add(target);
      const quote = dynamic ? code[record.s] : "";
      if ((quote === '"' || quote === "'") && code[record.e - 1] === quote && !mode && markedScript(target)) {
        inserts.push([record.s, `${ASKED}.add(${JSON.stringify(target)})&&`]);
      }
      const version = this.versions.get(target);
      if (version === void 0 || specifier.includes("#")) continue;
      inserts.push([dynamic ? record.e - 1 : record.e, `${specifier.includes("?") ? "&" : "?"}${HMR_QUERY}=${version}`]);
    }
    inserts.sort((a, b) => a[0] - b[0]);
    let out = "";
    let last = 0;
    for (const [at, text] of inserts) {
      out += code.slice(last, at) + text;
      last = at;
    }
    for (const previous of this.served.get(url2)?.imports ?? []) {
      if (!imports.has(previous)) this.importers.get(previous)?.delete(url2);
    }
    for (const target of imports) {
      this.imported.add(target);
      if (!this.importers.has(target)) this.importers.set(target, /* @__PURE__ */ new Set());
      this.importers.get(target).add(url2);
    }
    const boundary = !root && code.includes("__ionifyRefresh__");
    this.served.set(url2, { absPath, imports, values, boundary, root, hooks: hooksOf(source) });
    this.unread.delete(url2);
    const versioned = out + code.slice(last);
    return boundary ? `${versioned}
(globalThis.${LOADED_REGISTRY} ??= new Map()).set(${JSON.stringify(url2)}, import.meta.url, ${readAt});
` : versioned;
  }
  /**
   * Ruling 45 §8: records a served dependency (DPL) module as an ordinary importer, as `serve` does for a source module,
   * so a change of a linked source module it imports reaches it and every module above it, and a page that evaluates it
   * again binds the same new instances as the application. DPL output names its imports in a leading header; only that
   * header is lexed, unless the rest names a served module too (then the whole module is).
   */
  serveDependency(url2, code) {
    const headerEnd = dependencyHeaderEnd(code);
    const rest = code.slice(headerEnd);
    if (headerEnd === code.length || SERVED_MODULE_SPECIFIER.test(rest)) {
      return this.serve(url2, "", "", code, false);
    }
    return this.serve(url2, "", "", code.slice(0, headerEnd), false) + rest;
  }
  /** Whether a served module imports `url` now. */
  isImported(url2) {
    return (this.importers.get(url2)?.size ?? 0) > 0;
  }
  /** Whether a page of this session can have loaded the module. */
  has(url2) {
    return this.served.has(url2) || (this.importers.get(url2)?.size ?? 0) > 0;
  }
  /** The source files of the served modules that import `url`. */
  importersOf(url2) {
    const found = [];
    for (const importer of this.importers.get(url2) ?? []) {
      const absPath = this.served.get(importer)?.absPath;
      if (absPath) found.push(absPath);
    }
    return found;
  }
  /** Takes the new source of a module; true when it names other Hooks than the one before it. */
  changeHooks(url2, source) {
    const module = this.served.get(url2);
    if (!module) return false;
    const hooks = hooksOf(source);
    const changed = hooks !== module.hooks;
    module.hooks = hooks;
    return changed;
  }
  remove(url2) {
    for (const target of this.served.get(url2)?.imports ?? []) this.importers.get(target)?.delete(url2);
    this.served.delete(url2);
    this.unread.delete(url2);
  }
  /** The file of a served module changed: its imports are those of its previous text until it is served again. */
  noteChanged(url2) {
    if (this.served.has(url2)) this.unread.add(url2);
  }
  /**
   * What this session knows of a module a document could preload. A page reaches a module through the imports of the
   * modules it runs, from those it asked for itself. `in`: reached through imports read from the files as they are;
   * `unread`: reached only through a module whose file changed since it was served (what that file imports now is not
   * known); `out`: not reached: nothing a page runs asks for it; `unknown`: this session has not seen the module.
   * The two walks run when first needed, once for all the questions of one document.
   */
  preloadStanding() {
    const reach = (throughUnread) => {
      const found = /* @__PURE__ */ new Set();
      const queue = [];
      for (const url2 of this.served.keys()) if (!this.imported.has(url2)) queue.push(url2);
      while (queue.length) {
        const url2 = queue.pop();
        if (found.has(url2)) continue;
        found.add(url2);
        if (!throughUnread && this.unread.has(url2)) continue;
        for (const target of this.served.get(url2)?.imports ?? []) if (!found.has(target)) queue.push(target);
      }
      return found;
    };
    let read;
    let any;
    return (url2) => {
      const target = pathOf(url2);
      if (!this.served.has(target) && !this.imported.has(target)) return "unknown";
      if ((read ??= reach(false)).has(target)) return "in";
      return (any ??= reach(true)).has(target) ? "unread" : "out";
    };
  }
  styleQuery(url2) {
    return this.styleQueries.get(url2);
  }
  /**
   * The served modules that import the stylesheet `url` for a value (`?raw` text, `?url` address). A stylesheet that is
   * only a style has nothing to bind; these importers hold a value of the file and must bind it again when it changes.
   */
  valueImporters(url2) {
    const found = /* @__PURE__ */ new Set();
    for (const importer of this.importers.get(url2) ?? []) {
      if (this.served.get(importer)?.values.has(url2)) found.add(importer);
    }
    return found;
  }
  /**
   * Whether a page of this session can still ask for the module: a served module imports it, or a page asked for it
   * itself (an entry, a worker). A module nothing reaches can be deleted without touching any page.
   */
  reachable(url2) {
    return (this.importers.get(url2)?.size ?? 0) > 0 || this.served.has(url2) && !this.imported.has(url2);
  }
  /** The module's version now (0: never updated). Taken before its source is read, for `serve`. */
  versionOf(url2) {
    return this.versions.get(pathOf(url2)) ?? 0;
  }
  /** The URL importers name now. */
  current(url2) {
    const version = this.versions.get(pathOf(url2));
    return version === void 0 ? url2 : withHmrVersion(url2, version);
  }
  /**
   * The next number of the session's one sequence, given to an update of a stylesheet that importers do not bind by
   * version: the page orders the answers of a stylesheet by it (`renderCssModule`).
   */
  stamp() {
    return this.nextVersion();
  }
  /** Gives one module a new version. */
  advance(url2) {
    const version = this.nextVersion();
    this.versions.set(url2, version);
    return version;
  }
  /**
   * The React Refresh boundaries that take a change of `url`, or null when some path to it has none and the page must
   * reload. Every module between the change and those boundaries gets a new version. `from: "importers"` starts above
   * the module, for one that was evaluated again but whose exports its importers must bind again; a path that returns to
   * a module already refused in this chain (`refused`) has no boundary. `only` names the importers of `url` that take
   * the change (the ones holding a value of it); without it every importer does.
   */
  propagate(url2, from = "self", refused = /* @__PURE__ */ new Set(), only) {
    return this.propagation(url2, from, refused, only)?.boundaries ?? null;
  }
  /**
   * `propagate`, with the modules between the change and its boundaries: each has a new version, so the boundaries
   * evaluate it again with its current text. The update names them: a page that could not take an earlier change of
   * one of them takes it here.
   */
  propagation(url2, from = "self", refused = /* @__PURE__ */ new Set(), only) {
    const visited = /* @__PURE__ */ new Set([url2]);
    const queue = [url2];
    const boundaries = [];
    while (queue.length) {
      const current = queue.pop();
      if (current !== url2 || from === "self") {
        const module = this.served.get(current);
        if (module?.root || refused.has(current)) return null;
        if (module?.boundary) {
          boundaries.push(current);
          continue;
        }
      }
      const importers = current === url2 && only ? only : this.importers.get(current);
      if (!importers?.size) return null;
      for (const importer of importers) {
        if (visited.has(importer)) continue;
        visited.add(importer);
        queue.push(importer);
      }
    }
    if (from === "importers") visited.delete(url2);
    const version = this.nextVersion();
    for (const module of visited) this.versions.set(module, version);
    const taking = new Set(boundaries);
    const between = [];
    for (const module of visited) {
      const absPath = this.served.get(module)?.absPath;
      if (module !== url2 && !taking.has(module) && absPath) between.push({ url: module, absPath });
    }
    return {
      boundaries: boundaries.map((boundary) => ({ url: boundary, absPath: this.served.get(boundary).absPath, version })),
      between
    };
  }
  nextVersion() {
    this.lastVersion = Math.max(Date.now(), this.lastVersion + 1);
    return this.lastVersion;
  }
};

// src/core/hmr.ts
var DEFAULT_PENDING_UPDATE_TTL_MS = 6e4;
var requestPathOf = (url2) => {
  const path21 = url2.split(/[?#]/, 1)[0];
  try {
    return decodeURI(path21);
  } catch {
    return path21;
  }
};
var HMRServer = class {
  constructor(pendingUpdateTtlMs = DEFAULT_PENDING_UPDATE_TTL_MS) {
    this.pendingUpdateTtlMs = pendingUpdateTtlMs;
  }
  clients = /* @__PURE__ */ new Set();
  pending = /* @__PURE__ */ new Map();
  retainedEvents = /* @__PURE__ */ new Map();
  // F-b40-dev (E5): what the server said of a request it refused, keyed by the request path. It stands until
  // something answers it: the path is served, its file changes, an update brings its module again, or (`imported`:
  // served modules imported it when it was refused) no served module imports it any more. Nothing else settles
  // it: an update of another file does not. A client that connects is told the ones that stand; the connected
  // ones are told when one is settled (`error-settled`).
  retainedErrors = /* @__PURE__ */ new Map();
  nextId = 1;
  closed = false;
  // B-11: identity of the documents this server serves. A page carries the token it was served with and
  // presents it when its SSE client connects. Any difference means the page may hold modules of a generation
  // this server has since replaced (a reload it missed before connecting) or was served by another server
  // process (a restart: incomparable). Only equality is trusted; the epoch is never ordered.
  instanceId = randomBytes(8).toString("hex");
  documentEpoch = 0;
  /** Handle an incoming SSE subscription request */
  handleSSE(req, res) {
    if (this.closed) {
      res.writeHead(503);
      res.end();
      return;
    }
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no"
    });
    res.write(`event: ready
data: "ok"

`);
    const stale = this.documentStaleness(req);
    if (stale) {
      this.sendToClient(res, "dependency-generation", { previous: null, current: null, reason: stale });
    }
    for (const [event, payload] of this.retainedEvents.entries()) {
      this.sendToClient(res, event, payload);
    }
    const missed = stale ? null : this.missedUpdates(req);
    if (missed === "lost") {
      this.sendToClient(res, "dependency-generation", { previous: null, current: null, reason: "updates-missed" });
    } else if (missed) {
      for (const update of missed) this.sendToClient(res, "update", update.summary, this.eventId(update.seq));
    }
    for (const { event } of this.retainedErrors.values()) {
      this.sendToClient(res, "error", { ...event, retained: true });
    }
    this.sendToClient(res, "errors-standing", { urls: [...this.retainedErrors.keys()] });
    this.clients.add(res);
    req.on("close", () => {
      this.clients.delete(res);
      try {
        res.end();
      } catch {
      }
    });
  }
  sendToClient(client, event, payload, id) {
    const data = (id ? `id: ${id}
` : "") + (event ? `event: ${event}
` : "") + `data: ${JSON.stringify(payload)}

`;
    try {
      client.write(data);
    } catch {
    }
  }
  send(event, payload) {
    for (const client of this.clients) {
      this.sendToClient(client, event, payload);
    }
  }
  /** The token a document served now carries (B-11). */
  documentToken() {
    return `${this.instanceId}.${this.documentEpoch}`;
  }
  /**
   * B-11: a change after which served documents are no longer current (a dependency generation was activated
   * or a served dependency route moved). Connected clients get the event now; a page served before this call
   * whose client connects later is told at connect time, from its token.
   */
  broadcastDocumentReload(event, payload) {
    this.documentEpoch += 1;
    this.send(event, payload);
  }
  documentStaleness(req) {
    const raw = typeof req.url === "string" ? req.url : "";
    const query = raw.indexOf("?");
    if (query < 0) return null;
    const token = new URLSearchParams(raw.slice(query + 1)).get("doc");
    if (!token) return null;
    if (token === this.documentToken()) return null;
    const dot = token.indexOf(".");
    const instance = dot < 0 ? token : token.slice(0, dot);
    return instance === this.instanceId ? "document-superseded" : "server-restarted";
  }
  /** The number of updates queued so far: the position of a document served now. */
  updatePosition() {
    return this.nextId - 1;
  }
  /** The SSE id of an update: a browser presents the last one it received when its channel reconnects. */
  eventId(seq) {
    return `${this.instanceId}.${seq}`;
  }
  /**
   * The position of a connecting client among this server's updates: the last update its channel received
   * (a reconnect), else the position its document was served at. Null when neither is known or comparable
   * (a page this server did not inject, another server process): unknown is not behind.
   */
  clientPosition(req) {
    const own = (value) => {
      if (!value) return null;
      const dot2 = value.indexOf(".");
      if (dot2 <= 0 || value.slice(0, dot2) !== this.instanceId) return null;
      const seq = value.slice(dot2 + 1);
      return /^[0-9]+$/.test(seq) ? Number(seq) : null;
    };
    const header = req.headers?.["last-event-id"];
    if (typeof header === "string" && header) return own(header);
    const raw = typeof req.url === "string" ? req.url : "";
    const query = raw.indexOf("?");
    if (query < 0) return null;
    const params = new URLSearchParams(raw.slice(query + 1));
    const token = params.get("doc");
    const at = params.get("at");
    if (!token || !at || !/^[0-9]+$/.test(at)) return null;
    const dot = token.indexOf(".");
    if ((dot < 0 ? token : token.slice(0, dot)) !== this.instanceId) return null;
    return own(`${this.instanceId}.${at}`);
  }
  /** The updates a connecting client has not received, oldest first; "lost" when one is no longer held. */
  missedUpdates(req) {
    const position = this.clientPosition(req);
    const last = this.updatePosition();
    if (position === null || position >= last) return null;
    this.prunePending();
    const missed = [...this.pending.values()].filter((update) => update.seq > position).sort((a, b) => a.seq - b.seq);
    return missed.length === last - position ? missed : "lost";
  }
  /** Broadcast a JSON event to all SSE clients */
  broadcast(payload) {
    this.send(null, payload);
  }
  broadcastEvent(event, payload, options) {
    if (options?.retain) {
      this.retainedEvents.set(event, payload);
    }
    this.send(event, payload);
  }
  queueUpdate(modules) {
    if (!modules.length) return null;
    const own = new Set(modules.filter((mod) => !mod.between).map((mod) => mod.url));
    const passed = /* @__PURE__ */ new Set();
    modules = modules.filter((mod) => {
      if (!mod.between) return true;
      if (own.has(mod.url) || passed.has(mod.url)) return false;
      passed.add(mod.url);
      return true;
    });
    const timestamp = Date.now();
    this.prunePending(timestamp);
    const seq = this.nextId++;
    const id = `${timestamp}-${seq}`;
    const summary = {
      type: "update",
      id,
      timestamp,
      modules: modules.map(({ url: url2, hash, reason, between }) => ({ url: url2, hash, reason, ...between ? { between: true } : {} }))
    };
    this.pending.set(id, { summary, modules, createdAt: timestamp, seq });
    for (const { url: url2 } of modules) this.settleError(requestPathOf(url2));
    for (const client of this.clients) this.sendToClient(client, "update", summary, this.eventId(seq));
    return summary;
  }
  consumeUpdate(id) {
    const now = Date.now();
    this.prunePending(now);
    const pending = this.pending.get(id);
    if (!pending) return void 0;
    if (now - pending.createdAt > this.pendingUpdateTtlMs) {
      this.pending.delete(id);
      return void 0;
    }
    return pending;
  }
  prunePending(now = Date.now()) {
    for (const [id, pending] of this.pending.entries()) {
      if (now - pending.createdAt > this.pendingUpdateTtlMs) {
        this.pending.delete(id);
      }
    }
  }
  /** `imported`: served modules import the request's path, so the error is over once none does (`settleUnimported`). */
  broadcastError(payload, options) {
    const event = { type: "error", ...payload, ...options?.retainKey ? { url: options.retainKey } : {} };
    if (options?.retainKey) {
      this.retainedErrors.delete(options.retainKey);
      this.retainedErrors.set(options.retainKey, { event, imported: options.imported === true });
    }
    this.broadcastEvent("error", event);
  }
  /** A refusal is retained for this request. */
  retainsError(retainKey) {
    return this.retainedErrors.has(retainKey);
  }
  /**
   * What was said of this request no longer stands: a late client must not see it, and the connected ones withdraw
   * it. Nothing is sent for a path with no retained error.
   */
  settleError(retainKey) {
    if (!this.retainedErrors.delete(retainKey)) return;
    this.send("error-settled", { url: retainKey });
  }
  /**
   * Settles the errors of requests that served modules imported and none imports now: the import was removed, or the
   * importer is gone, so no page asks for the path again and nothing else would ever answer the error.
   */
  settleUnimported(isImported) {
    if (!this.retainedErrors.size) return;
    for (const [key, held] of [...this.retainedErrors.entries()]) {
      if (held.imported && !isImported(key)) this.settleError(key);
    }
  }
  close() {
    this.closed = true;
    for (const client of this.clients) {
      try {
        client.end();
      } catch {
      }
    }
    this.clients.clear();
    this.pending.clear();
    this.retainedEvents.clear();
    this.retainedErrors.clear();
  }
};
var EARLY_RECORDER_SOURCE = [
  "(()=>{",
  "if(globalThis.__IONIFY_EARLY__)return;",
  "const early=globalThis.__IONIFY_EARLY__={events:[],fetched:new Set(),refused:new Set(),asks:new Set(),done:false};",
  `const script=new RegExp(${JSON.stringify(SCRIPT_PATH_SOURCE)}),unmarked=new RegExp(${JSON.stringify(UNMARKED_PATH_SOURCE)});`,
  `const marked=${MARKED_SCRIPT_SOURCE};`,
  "early.script=(path)=>marked(path,script,unmarked);",
  "const keep=(event)=>{if(!early.done&&early.events.length<64)early.events.push(event)};",
  'addEventListener("error",keep,true);',
  'addEventListener("unhandledrejection",keep);',
  "early.note=(entries)=>{for(const entry of entries){try{",
  "const url=new URL(entry.name,location.href);",
  "if(url.origin!==location.origin)continue;",
  "const status=entry.responseStatus;",
  'const bad=typeof status==="number"&&(status===0||status>=400);',
  'if((bad||typeof status!=="number")&&!early.asks.has(url.href))early.refused.add(url.pathname);',
  "if(bad||/[?&](raw|url|worker|sharedworker)\\b/.test(url.search))continue;",
  "if(/^(link|script|other)$/.test(entry.initiatorType))early.fetched.add(url.pathname);",
  "}catch{}}};",
  "try{early.observer=new PerformanceObserver((list)=>early.note(list.getEntries()));",
  'early.observer.observe({type:"resource",buffered:true})}catch{}',
  "})();"
].join("");
var HEAD_OPEN = /<head(?:\s[^>]*)?>/i;
function insertFirstInHead(html, tag) {
  const head = HEAD_OPEN.exec(html);
  const at = head ? head.index + head[0].length : /^\s*<!doctype[^>]*>/i.exec(html)?.[0].length ?? 0;
  return html.slice(0, at) + tag + html.slice(at);
}
function injectHMRClient(page, documentToken, updatePosition) {
  const html = insertFirstInHead(page, `<script>${EARLY_RECORDER_SOURCE}</script>`);
  const tokenAttr = documentToken && /^[0-9a-f]+\.[0-9]+$/.test(documentToken) ? ` data-ionify-document="${documentToken}"` : "";
  const positionAttr = tokenAttr && typeof updatePosition === "number" && Number.isSafeInteger(updatePosition) && updatePosition >= 0 ? ` data-ionify-updates="${updatePosition}"` : "";
  const tag = `<script type="module" src="/__ionify_hmr_client.js"${tokenAttr}${positionAttr}></script>`;
  return html.includes("</body>") ? html.replace("</body>", `${tag}
</body>`) : html + "\n" + tag;
}

// src/cli/commands/dev.ts
var import_css_modules_loader = __toESM(require_css_modules_loader(), 1);

// src/core/dev-refusal-module.ts
init_esm_shims();
import { init, parse as parse2 } from "es-module-lexer";
var IDENTIFIER_NAME = /^[A-Za-z_$][\w$]*$/;
var BINDING = "__ionify_refused";
function devRefusalModule(message, exportNames = []) {
  const names = [.../* @__PURE__ */ new Set(["default", ...exportNames])];
  const specifiers = names.map((name) => `${BINDING} as ${IDENTIFIER_NAME.test(name) ? name : JSON.stringify(name)}`);
  return `throw new Error(${JSON.stringify(message)});
const ${BINDING} = undefined;
export { ${specifiers.join(", ")} };
`;
}
async function declaredExportNames(code) {
  await init;
  try {
    const [, exports] = parse2(code);
    return exports.map((entry) => entry.n);
  } catch {
    return [];
  }
}

// src/cli/commands/dev.ts
import { init as initModuleLexer } from "es-module-lexer";

// src/core/loaders/registry.ts
init_esm_shims();
function declareLoaderCapability(loader) {
  declareSourceCompilerProvider((filePath) => loaderAcceptsFile(loader, filePath));
}
var registry = /* @__PURE__ */ new Set();
function registerLoader(registration) {
  registry.add(registration);
}
async function applyRegisteredLoaders(engine, config) {
  for (const registration of registry) {
    await registration(engine, config ?? null);
  }
  if (config?.plugins) {
    for (const plugin of config.plugins) {
      if (plugin.loaders) {
        for (const loader of plugin.loaders) {
          engine.useLoader(loader);
          declareLoaderCapability(loader);
        }
      }
      if (plugin.setup) {
        const context = {
          config: config ?? null,
          registerLoader: (loader) => {
            engine.useLoader(loader);
            declareLoaderCapability(loader);
          }
        };
        await plugin.setup(context);
      }
    }
  }
  if (config?.loaders) {
    for (const loader of config.loaders) {
      engine.useLoader(loader);
      declareLoaderCapability(loader);
    }
  }
}
registerLoader((engine) => {
  engine.useLoader(jsLoader);
});

// src/cli/commands/dev.ts
import os from "os";

// src/core/deps/worker-realm.ts
init_esm_shims();
import { parse as parse3 } from "es-module-lexer";
var REALM_PREFIX = "/@realm/";
var REALM_PATH = /^\/@realm\/([0-9a-z.]+)(\/.*)$/s;
var REALM_REFERER = /^https?:\/\/[^/]+\/@realm\/([0-9a-z.]+)\//;
function readWorkerRequest(url2, fetchDest, fetchMode, referer) {
  const realm = REALM_PATH.exec(url2);
  if (realm) return { url: realm[2], context: realm[1], starts: false, unbound: false };
  const context = REALM_REFERER.exec(referer)?.[1] ?? null;
  if (fetchDest === "script") return context ? { url: url2, context, starts: false, unbound: false } : null;
  if (!/^(?:shared|service)?worker$/.test(fetchDest)) return null;
  const starts = fetchMode === "same-origin";
  return { url: url2, context, starts, unbound: !starts && context === null };
}
function withoutRealm(referer) {
  return referer.replace(/\/@realm\/[0-9a-z.]+(?=\/)/, "");
}
function realmUrl(context, url2) {
  return `${REALM_PREFIX}${context}${url2}`;
}
function inRealm(code, url2, context) {
  const edits = [];
  for (const { n: name, s, e, d } of parse3(code)[0]) {
    if (d === -2) continue;
    if (name === void 0) {
      edits.push({ at: s, end: s, text: `${computedSpecifier(url2, context)}(` }, { at: e, end: e, text: ")" });
      continue;
    }
    const target = realmSpecifier(name, url2, context);
    if (target === name) continue;
    const literal = JSON.stringify(target);
    edits.push({ at: s, end: e, text: d === -1 ? literal.slice(1, -1).replace(/'/g, "%27") : literal });
  }
  if (/\b(?:Shared)?Worker\b|\bimportScripts\b/.test(code)) {
    const at = DIRECTIVE.exec(code)?.[0].length ?? 0;
    edits.push({ at, end: at, text: `${at > 0 ? ";" : ""}${realmLoaders(context)}` });
  }
  if (edits.length === 0) return code;
  edits.sort((a, b) => a.at - b.at);
  let out = "";
  let last = 0;
  for (const edit of edits) {
    out += code.slice(last, edit.at) + edit.text;
    last = edit.end;
  }
  return out + code.slice(last);
}
function workerEntry(code, url2, context) {
  const [, , , isModule] = parse3(code);
  return isModule ? `import ${JSON.stringify(realmUrl(context, url2))};
` : inRealm(code, url2, context);
}
function realmSpecifier(name, url2, context) {
  if (name.startsWith("/")) return name.startsWith("//") || name.startsWith(REALM_PREFIX) ? name : realmUrl(context, name);
  if (!name.startsWith("./") && !name.startsWith("../")) return name;
  const target = new URL(name, `http://ionify${url2}`);
  return realmUrl(context, target.pathname + target.search + target.hash);
}
var DIRECTIVE = /^(?:\s|\/\/[^\n]*\n|\/\*[^]*?\*\/)*(["'])use strict\1;?/;
function realmLoaders(context) {
  return `self.__ionifyRealm||(()=>{const c=self.__ionifyRealm=${JSON.stringify(realmUrl(context, ""))};const at=(s)=>{if(typeof s!=="string"&&!(s instanceof URL))return s;let u;try{u=new URL(s,self.location.href)}catch{return s}return u.origin!==self.location.origin||!/^https?:$/.test(u.protocol)||u.pathname.startsWith("${REALM_PREFIX}")?s:u.origin+c+u.pathname+u.search+u.hash};for(const name of["Worker","SharedWorker"])if(self[name])self[name]=new Proxy(self[name],{construct:(of,args,as)=>Reflect.construct(of,args.length?[at(args[0]),...args.slice(1)]:args,as)});const load=self.importScripts;if(load)self.importScripts=(...urls)=>load.apply(self,urls.map(at))})();`;
}
function computedSpecifier(url2, context) {
  return `((s)=>{s=String(s);if(!/^(?:\\.{0,2}\\/|https?:)/.test(s))return s;const u=new URL(s,self.location.origin+${JSON.stringify(url2)});return u.origin!==self.location.origin||u.pathname.startsWith("${REALM_PREFIX}")?u.href:${JSON.stringify(realmUrl(context, ""))}+u.pathname+u.search+u.hash})`;
}
function holdJavaScript(res, send) {
  const held = [];
  const release = () => {
    delete res.writeHead;
    delete res.write;
    delete res.end;
  };
  const holds = () => held.length > 0 || res.statusCode === 200 && /javascript/i.test(String(res.getHeader("Content-Type") ?? ""));
  const keep = (chunk, encoding) => {
    if (typeof chunk === "string") held.push(Buffer.from(chunk, typeof encoding === "string" ? encoding : "utf8"));
    else if (chunk && typeof chunk !== "function") held.push(Buffer.from(chunk));
  };
  res.writeHead = (status, ...rest) => {
    res.statusCode = status;
    const headers = rest.find((value) => typeof value === "object" && value !== null);
    for (const [name, value] of Object.entries(headers ?? {})) res.setHeader(name, value);
    return res;
  };
  res.write = (chunk, ...rest) => {
    if (!holds()) {
      release();
      return res.write(chunk, ...rest);
    }
    keep(chunk, rest[0]);
    return true;
  };
  res.end = (chunk, ...rest) => {
    const javaScript = holds();
    release();
    if (!javaScript) return res.end(chunk, ...rest);
    keep(chunk, rest[0]);
    const contentType = String(res.getHeader("Content-Type"));
    for (const name of ["Content-Length", "Content-Encoding", "ETag"]) res.removeHeader(name);
    send(contentType, Buffer.concat(held).toString("utf8"));
    return res;
  };
}

// src/core/deps/dep-leaf-entry-index.ts
init_esm_shims();
function createDepLeafEntryIndex(manifestEntries, canonicalPathOf) {
  let byCanonicalPath = null;
  return {
    lookup(canonicalPath) {
      if (!byCanonicalPath) {
        const built = /* @__PURE__ */ new Map();
        for (const entry of manifestEntries()) {
          if (!entry.artifactHash) continue;
          built.set(canonicalPathOf(entry.entryPath), entry);
        }
        byCanonicalPath = built;
      }
      return byCanonicalPath.get(canonicalPath);
    },
    invalidate() {
      byCanonicalPath = null;
    }
  };
}

// src/core/deps/pack-entry-observations.ts
init_esm_shims();
function createPathObservations(observePath) {
  const remembered = /* @__PURE__ */ new Map();
  const observe = (filePath) => {
    const observed = observePath(filePath);
    remembered.set(filePath, observed);
    return observed;
  };
  return {
    observe,
    recall: (filePath) => remembered.get(filePath) ?? observe(filePath),
    forget: () => remembered.clear()
  };
}
function recordObservedPackEntry(groupMap, entry, canonicalPaths) {
  const canonicalEntryPath = canonicalPaths.observe(entry.entryPath);
  let existed = groupMap.has(entry.fileName);
  for (const [existingFileName, existing] of Array.from(groupMap.entries())) {
    if (!existing?.entryPath) continue;
    if (canonicalPaths.recall(existing.entryPath) !== canonicalEntryPath) continue;
    existed = true;
    if (existingFileName !== entry.fileName) {
      groupMap.delete(existingFileName);
    }
  }
  groupMap.set(entry.fileName, entry);
  return !existed;
}

// src/core/http-cache.ts
init_esm_shims();
function normalizeEtag(tag) {
  return tag.trim().replace(/^W\//, "");
}
function isNotModified(req, etag) {
  const header = req.headers["if-none-match"];
  const value = Array.isArray(header) ? header.join(",") : header;
  if (!value) return false;
  if (value.trim() === "*") return true;
  const expected = normalizeEtag(etag);
  return value.split(",").map((t) => t.trim()).filter(Boolean).some((t) => normalizeEtag(t) === expected);
}
function weakEtagFromStat(prefix, stat) {
  const mtime = Math.floor(stat.mtimeMs);
  return `W/"${prefix}-${stat.size}-${mtime}"`;
}
function weakEtagFromContent(prefix, content) {
  const size = typeof content === "string" ? Buffer.byteLength(content, "utf8") : Buffer.byteLength(content);
  const hash = getCacheKey(content).slice(0, 16);
  return `W/"${prefix}-${size}-${hash}"`;
}

// src/cli/commands/dev.ts
import crypto2 from "crypto";
import zlib from "zlib";

// src/core/deps/dependency-environment.ts
init_esm_shims();
import crypto from "crypto";
import fs6 from "fs";
import path4 from "path";
function uniqueRoots(workspaceRoot, projectRoot) {
  return Array.from(new Set([workspaceRoot, projectRoot].map((root) => path4.resolve(root))));
}
function dependencyEnvironmentWatchPaths(workspaceRoot, projectRoot) {
  const paths = /* @__PURE__ */ new Set();
  for (const root of uniqueRoots(workspaceRoot, projectRoot)) {
    paths.add(path4.join(root, "package.json"));
    for (const lockfileName of LOCKFILE_ORDER) {
      paths.add(path4.join(root, lockfileName));
    }
  }
  return Array.from(paths).sort();
}
function validateJsonFile(filePath, contents) {
  try {
    const parsed = JSON.parse(contents.toString("utf8"));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return `${path4.basename(filePath)} must contain a JSON object`;
    }
    return null;
  } catch {
    return `${path4.basename(filePath)} is not stable valid JSON`;
  }
}
function validateLockfileMember(member) {
  if (member.name === "package-lock.json" || member.name === "npm-shrinkwrap.json") {
    return validateJsonFile(member.path, member.contents);
  }
  if (member.name === "pnpm-lock.yaml") {
    const text = member.contents.toString("utf8");
    return /^lockfileVersion\s*:/m.test(text) ? null : "pnpm-lock.yaml has no lockfileVersion";
  }
  return member.contents.length > 0 ? null : `${member.name} is empty`;
}
function validateLockfile(lockfile) {
  if (!lockfile) return null;
  for (const member of lockfile.members) {
    const invalid = validateLockfileMember(member);
    if (invalid) return invalid;
  }
  return null;
}
function readDependencyEnvironmentSnapshot(workspaceRoot, projectRoot) {
  const watchedPaths = dependencyEnvironmentWatchPaths(workspaceRoot, projectRoot);
  const hash = crypto.createHash("sha256");
  for (const root of uniqueRoots(workspaceRoot, projectRoot)) {
    const packagePath = path4.join(root, "package.json");
    if (!fs6.existsSync(packagePath)) continue;
    let contents;
    try {
      contents = fs6.readFileSync(packagePath);
    } catch {
      return { ok: false, reason: `${packagePath} could not be read`, watchedPaths };
    }
    const invalid = validateJsonFile(packagePath, contents);
    if (invalid) return { ok: false, reason: invalid, watchedPaths };
    hash.update(packagePath);
    hash.update(contents);
  }
  let lockfile;
  try {
    lockfile = readLockfile(workspaceRoot, projectRoot);
  } catch {
    return { ok: false, reason: "lockfile could not be read atomically", watchedPaths };
  }
  const invalidLockfile = validateLockfile(lockfile);
  if (invalidLockfile) {
    return { ok: false, reason: invalidLockfile, watchedPaths };
  }
  if (lockfile) {
    hash.update(lockfile.path);
    hash.update(lockfile.contents);
  } else {
    hash.update("no-lockfile");
  }
  return {
    ok: true,
    snapshot: {
      fingerprint: hash.digest("hex"),
      lockfile,
      watchedPaths
    }
  };
}
var DependencyEnvironmentSettler = class {
  constructor(options) {
    this.options = options;
  }
  timer = null;
  closed = false;
  pendingReasons = /* @__PURE__ */ new Set();
  notify(reason) {
    if (this.closed) return;
    this.pendingReasons.add(reason);
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.timer = null;
      void this.reconcile();
    }, this.options.settleMs);
    this.timer.unref?.();
  }
  close() {
    this.closed = true;
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
    this.pendingReasons.clear();
  }
  async reconcile() {
    if (this.closed) return;
    const first = readDependencyEnvironmentSnapshot(
      this.options.workspaceRoot,
      this.options.projectRoot
    );
    if (!first.ok) {
      this.options.onInvalid?.(first.reason);
      this.notify("retry-invalid");
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, this.options.settleMs));
    if (this.closed) return;
    const second = readDependencyEnvironmentSnapshot(
      this.options.workspaceRoot,
      this.options.projectRoot
    );
    if (!second.ok) {
      this.options.onInvalid?.(second.reason);
      this.notify("retry-invalid");
      return;
    }
    if (first.snapshot.fingerprint !== second.snapshot.fingerprint) {
      this.notify("retry-changing");
      return;
    }
    const reasons = Array.from(this.pendingReasons).sort();
    this.pendingReasons.clear();
    try {
      await this.options.onStable(second.snapshot, reasons);
    } catch (error) {
      this.options.onInvalid?.(
        `generation activation failed: ${error instanceof Error ? error.message : String(error)}`
      );
      this.notify("retry-activation");
    }
  }
};

// src/cli/commands/dev.ts
function classifyImportSpecifiersForGraph2(specs, importerAbs, externalSpecifiers) {
  const classified = classifyImportSpecifiersForGraph(specs, importerAbs, externalSpecifiers);
  let changed = false;
  const localDeps = classified.localDeps.map((dep) => {
    const linked = linkedSourceModulePath(dep);
    if (linked && linked !== dep) {
      changed = true;
      return linked;
    }
    return dep;
  });
  return changed ? { ...classified, localDeps: Array.from(new Set(localDeps)) } : classified;
}
var IONIFY_CSS_JS_MARKER = "// ionify:css";
var IONIFY_VENDOR_PACK_MARKER = "// ionify:vendor-pack";
var DEPS_OPTIMIZER_OUTPUT_VERSION = getDepsOptimizerOutputVersion();
var VENDOR_PACK_V2_REWRITE_POLICY_VERSION = 2;
var __filename2 = fileURLToPath(import.meta.url);
var __dirname2 = path5.dirname(__filename2);
var CLIENT_DIR = path5.resolve(__dirname2, "../client");
var CLIENT_FALLBACK_DIR = path5.resolve(process.cwd(), "src/client");
var DEPS_PREFIX = "/@deps/";
function syncFederationGraphNodes(graph, nodes) {
  const nextIds = new Set(nodes.map((node) => node.id));
  for (const existingId of graph.listNodeIdsByPrefix(FEDERATION_GRAPH_PREFIX)) {
    if (!nextIds.has(existingId)) graph.removeNodeById(existingId);
  }
  for (const node of nodes) {
    graph.recordNodeById(node.id, node.hash, node.deps, node.dynamicDeps ?? [], node.kind);
  }
}
function dplEntrySourcesCurrent(entryPath, sourceProof, groupSources) {
  try {
    return native?.depsEntrySourcesCurrent?.(entryPath, sourceProof, groupSources) !== false;
  } catch {
    return false;
  }
}
function dplEntriesSourcesCurrent(entries) {
  if (entries.length > 1 && native?.depsEntriesSourcesCurrent) {
    try {
      const answers = native.depsEntriesSourcesCurrent(
        // An absent proof or group table is left out: the native object takes a string or nothing, never null.
        entries.map(({ entryPath, sourceProof, groupSources }) => ({
          entryPath,
          sourceProof: sourceProof ?? void 0,
          groupSources: groupSources ?? void 0
        }))
      );
      if (Array.isArray(answers) && answers.length === entries.length) return answers.map((answer) => answer !== false);
    } catch {
    }
  }
  return entries.map((entry) => dplEntrySourcesCurrent(entry.entryPath, entry.sourceProof, entry.groupSources));
}
function resolvePublicDir2(rootDir, value) {
  if (value === false) return null;
  const dir = typeof value === "string" && value.trim().length > 0 ? value.trim() : "public";
  return path5.isAbsolute(dir) ? dir : path5.resolve(rootDir, dir);
}
function decodePublicDirPath(publicDirAbs, urlPath) {
  if (!urlPath.startsWith("/")) return null;
  const normalizedRoot = path5.resolve(publicDirAbs);
  const joined = path5.resolve(normalizedRoot, "." + urlPath);
  if (!joined.startsWith(normalizedRoot + path5.sep) && joined !== normalizedRoot) return null;
  if (isForbiddenFsPath(joined)) return null;
  if (isOsMetadataName(path5.basename(joined))) return null;
  return joined;
}
function shouldTryPublicDir(reqPath) {
  if (!reqPath || reqPath === "/" || reqPath === "/index.html") return false;
  if (reqPath.startsWith(DEPS_PREFIX)) return false;
  if (reqPath.startsWith("/__ionify")) return false;
  return true;
}
function resolveSpaFallbackPolicy(rootDir, rawValue) {
  const objectValue = rawValue && typeof rawValue === "object" && !Array.isArray(rawValue) ? rawValue : null;
  const rawEnabled = objectValue ? objectValue.enabled : rawValue;
  const mode = rawEnabled === void 0 ? "auto" : rawEnabled === true || rawEnabled === false ? rawEnabled : rawEnabled === "auto" ? "auto" : "auto";
  const entryRaw = objectValue && typeof objectValue.entry === "string" && objectValue.entry.trim().length > 0 ? objectValue.entry.trim() : "/index.html";
  const entryFilePath = entryRaw.startsWith("/") ? path5.join(rootDir, entryRaw) : path5.resolve(rootDir, entryRaw);
  const disableDotRule = objectValue?.disableDotRule === true;
  const entryExists = fs7.existsSync(entryFilePath) && fs7.statSync(entryFilePath).isFile();
  const enabled = mode === "auto" ? entryExists : mode === true ? entryExists : false;
  return {
    enabled,
    entryFilePath: enabled ? entryFilePath : null,
    entryUrlPath: enabled ? normalizeUrlFromFs(rootDir, entryFilePath) : null,
    disableDotRule
  };
}
function headerValue(value) {
  if (Array.isArray(value)) return value.join(", ");
  return typeof value === "string" ? value : "";
}
var SCRIPT_EXTS = /* @__PURE__ */ new Set([".js", ".mjs", ".cjs", ".jsx", ".ts", ".mts", ".cts", ".tsx"]);
function isHtmlNavigationRequest(req, reqPath, query, policy) {
  if (!policy.enabled || !policy.entryFilePath) return false;
  const method = (req.method ?? "GET").toUpperCase();
  if (method !== "GET" && method !== "HEAD") return false;
  if (!reqPath.startsWith("/")) return false;
  if (reqPath.startsWith(DEPS_PREFIX) || reqPath.startsWith("/__ionify")) return false;
  if ("import" in query || "inline" in query || "raw" in query || "module" in query || "url" in query) {
    return false;
  }
  const baseName = path5.posix.basename(reqPath);
  if (!policy.disableDotRule && baseName.includes(".")) {
    return false;
  }
  const secFetchDest = headerValue(req.headers["sec-fetch-dest"]).toLowerCase();
  if (secFetchDest === "document") return true;
  const secFetchMode = headerValue(req.headers["sec-fetch-mode"]).toLowerCase();
  if (secFetchMode === "navigate") return true;
  const accept = headerValue(req.headers.accept).toLowerCase();
  return accept.includes("text/html");
}
function normalizeGraphDepForClient(rootDir, dep) {
  return dep.startsWith("http://") || dep.startsWith("https://") ? dep : path5.isAbsolute(dep) ? normalizeUrlFromFs(rootDir, dep) : dep;
}
function rewriteCssImportSpecifiers(cssText, filePath, rootDir, moduleResolver) {
  const importRe = /@import\s+(?:url\(\s*)?(?:'([^']+)'|"([^"]+)"|([^'"\s)]+))\s*\)?[^;]*;/gi;
  let rewritten = "";
  let lastIndex = 0;
  let mutated = false;
  let match;
  while (match = importRe.exec(cssText)) {
    const spec = (match[1] || match[2] || match[3] || "").trim();
    if (!spec || /^(data:|https?:|\/\/)/i.test(spec) || spec.startsWith("/")) {
      continue;
    }
    const resolved = moduleResolver.resolve(spec, filePath);
    if (!resolved) {
      continue;
    }
    const replacement = normalizeUrlFromFs(rootDir, resolved);
    if (!replacement || replacement === spec) {
      continue;
    }
    mutated = true;
    rewritten += cssText.slice(lastIndex, match.index);
    rewritten += match[0].replace(spec, replacement);
    lastIndex = match.index + match[0].length;
  }
  if (!mutated) {
    return cssText;
  }
  rewritten += cssText.slice(lastIndex);
  return rewritten;
}
function readClientAssetFile(fileName) {
  const primary = path5.join(CLIENT_DIR, fileName);
  if (fs7.existsSync(primary)) {
    return { filePath: primary, code: fs7.readFileSync(primary, "utf8") };
  }
  const fallback = path5.join(CLIENT_FALLBACK_DIR, fileName);
  if (fs7.existsSync(fallback)) {
    return { filePath: fallback, code: fs7.readFileSync(fallback, "utf8") };
  }
  throw new Error(`Missing Ionify client asset: ${fileName}`);
}
function readClientAsset(fileName) {
  return readClientAssetFile(fileName).code;
}
function resolveHttpsMaterial(rootDir, rawValue) {
  if (typeof rawValue !== "string") return void 0;
  const trimmed = rawValue.trim();
  if (!trimmed) return void 0;
  if (trimmed.includes("BEGIN ")) return trimmed;
  const candidate = path5.isAbsolute(trimmed) ? trimmed : path5.resolve(rootDir, trimmed);
  if (!fs7.existsSync(candidate)) return void 0;
  return fs7.readFileSync(candidate);
}
function ensureDevHttpsOptions(httpsConfig, rootDir, ionifyDir) {
  if (!httpsConfig) return null;
  if (typeof httpsConfig === "object" && httpsConfig !== null) {
    const configObject = httpsConfig;
    const key = resolveHttpsMaterial(rootDir, configObject.key);
    const cert = resolveHttpsMaterial(rootDir, configObject.cert);
    if (key && cert) {
      return {
        ...configObject,
        key,
        cert
      };
    }
  }
  const certDir = path5.join(ionifyDir, "certs");
  const keyPath = path5.join(certDir, "dev-server.key");
  const certPath = path5.join(certDir, "dev-server.crt");
  if (!fs7.existsSync(keyPath) || !fs7.existsSync(certPath)) {
    fs7.mkdirSync(certDir, { recursive: true });
    const generated = loadSelfsigned().generate(
      [
        { name: "commonName", value: "localhost" },
        { name: "organizationName", value: "Ionify Dev Server" }
      ],
      {
        algorithm: "sha256",
        days: 30,
        keySize: 2048,
        extensions: [
          {
            name: "subjectAltName",
            altNames: [
              { type: 2, value: "localhost" },
              { type: 2, value: "127.0.0.1" },
              { type: 7, ip: "127.0.0.1" }
            ]
          }
        ]
      }
    );
    fs7.writeFileSync(keyPath, generated.private, "utf8");
    fs7.writeFileSync(certPath, generated.cert, "utf8");
  }
  return {
    key: fs7.readFileSync(keyPath),
    cert: fs7.readFileSync(certPath)
  };
}
function devResponseTakesDefine(filePath) {
  return guessContentType(filePath).startsWith("application/javascript");
}
function guessContentType(filePath) {
  const ext = path5.extname(filePath);
  if (ext === ".html") return "text/html; charset=utf-8";
  if (isCssLikeExt(ext)) return "text/css; charset=utf-8";
  if (ext === ".json") return "application/json; charset=utf-8";
  if (SCRIPT_EXTENSIONS.includes(ext)) return "application/javascript; charset=utf-8";
  if ([".wasm"].includes(ext))
    return "application/wasm";
  if ([".map"].includes(ext))
    return "application/json; charset=utf-8";
  return knownAssetContentType(ext) ?? "text/plain; charset=utf-8";
}
function mergeVaryHeader(existing, next) {
  const parts = /* @__PURE__ */ new Set();
  const add = (value) => {
    value.split(",").map((v) => v.trim()).filter(Boolean).forEach((v) => parts.add(v));
  };
  if (typeof existing === "string") add(existing);
  else if (Array.isArray(existing)) existing.forEach(add);
  add(next);
  return Array.from(parts).join(", ");
}
function shouldCompressContentType(contentType) {
  const ct = contentType.toLowerCase();
  return ct.startsWith("text/") || ct.includes("javascript") || ct.includes("json") || ct.includes("xml") || ct.includes("svg");
}
function selectCompressionEncoding(req) {
  const header = req.headers["accept-encoding"];
  const value = Array.isArray(header) ? header.join(",") : header;
  if (!value) return null;
  const enc = value.toLowerCase();
  if (enc.includes("gzip")) return "gzip";
  return null;
}
function selectPrecompressedVariant(req, baseFilePath) {
  const header = req.headers["accept-encoding"];
  const value = Array.isArray(header) ? header.join(",") : header;
  if (!value) return null;
  const enc = value.toLowerCase();
  if (enc.includes("br")) {
    const brPath = `${baseFilePath}.br`;
    if (fs7.existsSync(brPath)) return { filePath: brPath, encoding: "br" };
  }
  if (enc.includes("gzip")) {
    const gzPath = `${baseFilePath}.gz`;
    if (fs7.existsSync(gzPath)) return { filePath: gzPath, encoding: "gzip" };
  }
  return null;
}
function sendPrecompressedFile(req, res, status, contentType, variant, opts) {
  const dependencyHook = dependencyModuleHookOf(res, contentType);
  if (dependencyHook) {
    delete res[DEPENDENCY_MODULE_HOOK];
    const raw = fs7.readFileSync(variant.filePath.replace(/\.(?:br|gz)$/, ""));
    const next = dependencyHook(raw);
    restoreDependencyConditional(req, res);
    if (next !== raw) {
      sendBuffer(req, res, status, contentType, next, { etag: weakEtagFromContent("deps-hmr", next), cacheControl: opts.cacheControl });
      return;
    }
  }
  const stat = fs7.statSync(variant.filePath);
  const etag = weakEtagFromStat(opts.etagPrefix, stat);
  res.setHeader("Content-Type", contentType);
  res.setHeader("Cache-Control", opts.cacheControl);
  res.setHeader("Vary", mergeVaryHeader(res.getHeader("Vary"), "Accept-Encoding"));
  res.setHeader("Content-Encoding", variant.encoding);
  res.setHeader("ETag", etag);
  if (isNotModified(req, etag)) {
    res.statusCode = 304;
    res.end();
    return;
  }
  res.statusCode = status;
  res.end(fs7.readFileSync(variant.filePath));
}
function failedCssInputs(error, filePath) {
  const { inputs, file } = error ?? {};
  return (Array.isArray(inputs) ? inputs : [file]).filter(
    (input) => typeof input === "string" && path5.isAbsolute(input) && path5.resolve(input) !== filePath
  );
}
function looksLikeIonifyCssJsModule(body) {
  const head = body.subarray(0, 96).toString("utf8");
  return head.trimStart().startsWith(IONIFY_CSS_JS_MARKER);
}
function computeDepsStampHash(depsAbs) {
  if (!depsAbs.length) return "0";
  const entries = [];
  for (const dep of depsAbs) {
    const abs = path5.resolve(dep);
    entries.push(`${abs}:${currentContentHash(abs) ?? "missing"}`);
  }
  entries.sort();
  return getCacheKey(entries.join("|"));
}
var DEPENDENCY_MODULE_HOOK = Symbol("ionify.dependencyModuleHook");
var DEPENDENCY_CONDITIONAL = Symbol("ionify.dependencyConditional");
function restoreDependencyConditional(req, res) {
  const held = res[DEPENDENCY_CONDITIONAL];
  delete res[DEPENDENCY_CONDITIONAL];
  if (typeof held === "string") req.headers["if-none-match"] = held;
}
function dependencyModuleHookOf(res, contentType) {
  const hook = res[DEPENDENCY_MODULE_HOOK];
  return hook && contentType.toLowerCase().includes("javascript") ? hook : void 0;
}
function sendBuffer(req, res, status, contentType, body, opts) {
  const dependencyHook = dependencyModuleHookOf(res, contentType);
  if (dependencyHook) {
    delete res[DEPENDENCY_MODULE_HOOK];
    const next = dependencyHook(body);
    restoreDependencyConditional(req, res);
    if (next !== body) {
      body = next;
      if (opts?.etag) opts = { ...opts, etag: weakEtagFromContent("deps-hmr", next) };
    }
  }
  res.setHeader("Content-Type", contentType);
  res.setHeader("Cache-Control", opts?.cacheControl ?? "no-cache");
  const etag = opts?.etag;
  if (etag) {
    res.setHeader("ETag", etag);
    if (isNotModified(req, etag)) {
      res.statusCode = 304;
      res.end();
      return;
    }
  }
  const encoding = body.length >= 1024 && shouldCompressContentType(contentType) ? selectCompressionEncoding(req) : null;
  if (encoding === "gzip") {
    res.setHeader("Vary", mergeVaryHeader(res.getHeader("Vary"), "Accept-Encoding"));
    res.setHeader("Content-Encoding", "gzip");
    res.statusCode = status;
    res.end(zlib.gzipSync(body, { level: 1 }));
    return;
  }
  res.statusCode = status;
  res.end(body);
}
function readProjectPackageJson(rootDir) {
  const pkgPath = path5.join(rootDir, "package.json");
  if (!fs7.existsSync(pkgPath)) return null;
  try {
    return JSON.parse(fs7.readFileSync(pkgPath, "utf8"));
  } catch {
    return null;
  }
}
function detectVendorSpecifiers(pkgJson) {
  return detectVendorSpecifiersFor(pkgJson, "dev");
}
function computeSubpathForDep(fsPath, pkg) {
  const computed = computeSubpathFromEntryPath(fsPath);
  if (computed) return computed;
  if (fs7.existsSync(fsPath)) return null;
  const raw = pkg?.subpath;
  if (typeof raw === "string") {
    const cleaned = raw.replace(/^\.\//, "").replace(/^\/+/, "");
    if (cleaned && cleaned !== "." && cleaned !== "index") {
      return cleaned;
    }
  }
  return null;
}
function resolveVendorDeps(rootDir, specifiers) {
  if (!native?.resolveModule) return [];
  const seen = /* @__PURE__ */ new Set();
  const resolved = [];
  let engineRoot = null;
  try {
    engineRoot = findEngineRoot(__filename2);
  } catch {
    engineRoot = null;
  }
  const resolveVendor = createVendorResolver({
    rootDir,
    pkgJson: readProjectPackageJson(rootDir),
    requestSpecifiers: specifiers,
    resolve: (specifier, fromDir) => native.resolveModule(specifier, fromDir),
    engineRoot,
    warn: logWarn
  });
  for (const spec of specifiers) {
    try {
      const r = resolveVendor(spec)?.raw;
      const fsPath = r?.fsPath ?? r?.fs_path ?? null;
      if (!fsPath || typeof fsPath !== "string") continue;
      const pkg = r?.pkg ?? null;
      const packageName = typeof pkg?.name === "string" ? pkg.name : spec;
      const packageVersion = typeof pkg?.version === "string" ? pkg.version : "0.0.0";
      const subpath = computeSubpathForDep(fsPath, pkg);
      const entry = registerDepEntry({
        entryPath: fsPath,
        packageName,
        packageVersion,
        subpath
      });
      if (seen.has(entry.fileName)) continue;
      seen.add(entry.fileName);
      resolved.push({
        specifier: spec,
        entryPath: fsPath,
        fileName: entry.fileName,
        packageLabel: formatDepLabel(packageName, subpath)
      });
    } catch (err) {
      if (err instanceof VendorRequestError) throw err;
    }
  }
  return resolved;
}
function injectModulePreload(html, href) {
  const tag = `<link rel="modulepreload" href="${href}">`;
  if (html.includes(tag)) return html;
  const headCloseMatch = html.match(/<\/head>/i);
  if (headCloseMatch?.index !== void 0) {
    const idx = headCloseMatch.index;
    return `${html.slice(0, idx)}${tag}
${html.slice(idx)}`;
  }
  const headOpenMatch = html.match(/<head[^>]*>/i);
  if (headOpenMatch?.index !== void 0) {
    const idx = headOpenMatch.index + headOpenMatch[0].length;
    return `${html.slice(0, idx)}
${tag}${html.slice(idx)}`;
  }
  return `${tag}
${html}`;
}
function injectInlineScript(html, script) {
  const tag = `<script>${script}</script>`;
  if (html.includes(tag)) return html;
  const headCloseMatch = html.match(/<\/head>/i);
  if (headCloseMatch?.index !== void 0) {
    const idx = headCloseMatch.index;
    return `${html.slice(0, idx)}${tag}
${html.slice(idx)}`;
  }
  const bodyOpenMatch = html.match(/<body[^>]*>/i);
  if (bodyOpenMatch?.index !== void 0) {
    const idx = bodyOpenMatch.index + bodyOpenMatch[0].length;
    return `${html.slice(0, idx)}
${tag}${html.slice(idx)}`;
  }
  return `${tag}
${html}`;
}
function injectStartupEvaluationMarker(code) {
  const marker = "globalThis.__IONIFY_STARTUP__?.markEvaluated?.(import.meta.url);";
  return code.startsWith(marker) ? code : `${marker}
${code}`;
}
function instrumentJavaScriptBuffer(buffer, enabled) {
  if (!enabled) return buffer;
  return Buffer.from(injectStartupEvaluationMarker(buffer.toString("utf8")));
}
function extractBarePackageRoot(specifier) {
  const raw = String(specifier || "").trim();
  if (!raw) return null;
  if (raw.startsWith(".") || raw.startsWith("/") || raw.startsWith("http://") || raw.startsWith("https://")) {
    return null;
  }
  if (raw.startsWith("@")) {
    const parts = raw.split("/");
    return parts.length >= 2 ? `${parts[0]}/${parts[1]}` : raw;
  }
  const slashIndex = raw.indexOf("/");
  return slashIndex === -1 ? raw : raw.slice(0, slashIndex);
}
function extractPackageRootFromLabel(label) {
  return extractBarePackageRoot(label);
}
function buildRouteHintClientKey(req) {
  const forwarded = req.headers["x-forwarded-for"];
  const forwardedValue = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  const remoteAddress = typeof forwardedValue === "string" && forwardedValue.trim().length > 0 ? forwardedValue.split(",")[0]?.trim() ?? "" : req.socket.remoteAddress ?? "";
  const userAgent = Array.isArray(req.headers["user-agent"]) ? req.headers["user-agent"][0] ?? "" : req.headers["user-agent"] ?? "";
  const key = `${remoteAddress}::${userAgent}`.trim();
  return key.length > 2 ? key : null;
}
function pruneDepsCache(ionifyDir, depsHash) {
  const depsRoot = path5.join(ionifyDir, "deps");
  if (!fs7.existsSync(depsRoot)) return;
  const entries = fs7.readdirSync(depsRoot, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => {
    const fullPath = path5.join(depsRoot, entry.name);
    const stat = fs7.statSync(fullPath);
    return { name: entry.name, path: fullPath, mtimeMs: stat.mtimeMs };
  }).sort((a, b) => b.mtimeMs - a.mtimeMs);
  const keep = /* @__PURE__ */ new Set();
  keep.add(depsHash);
  for (const entry of entries.slice(0, 2)) {
    keep.add(entry.name);
  }
  for (const entry of entries) {
    if (!keep.has(entry.name)) {
      fs7.rmSync(entry.path, { recursive: true, force: true });
    }
  }
}
function dplImportersOfRetiredRoutes(depsRoot) {
  try {
    return importersOfRetiredRoutes(parseDepsManifest(fs7.readFileSync(path5.join(depsRoot, "manifest.json"), "utf8")));
  } catch {
    return [];
  }
}
function importersOfRetiredRoutes(parsed) {
  try {
    const retired = new Set(Array.isArray(parsed?.retiredRouteKeys) ? parsed.retiredRouteKeys : []);
    if (retired.size === 0) return [];
    const entries = parsed?.entries ?? {};
    const importers = [];
    for (const [entryPath, manifestKey] of Object.entries(parsed?.activeEntries ?? {})) {
      const entry = typeof manifestKey === "string" ? entries[manifestKey] : void 0;
      if (!entry) continue;
      const imports = [
        ...Array.isArray(entry.dependencyImports) ? entry.dependencyImports : [],
        ...Array.isArray(entry.publicationMembers) ? entry.publicationMembers.flatMap(
          (member) => Array.isArray(member?.dependencyImports) ? member.dependencyImports : []
        ) : []
      ];
      if (imports.some((imported) => typeof imported?.outFile === "string" && retired.has(imported.outFile))) {
        importers.push(entryPath);
      }
    }
    return importers.sort();
  } catch {
    return [];
  }
}
var depsIndexRetiredImporters = /* @__PURE__ */ new WeakMap();
function loadDepsManifestIndex(depsRoot) {
  const manifestPath = path5.join(depsRoot, "manifest.json");
  if (!fs7.existsSync(manifestPath)) return /* @__PURE__ */ new Map();
  try {
    const raw = fs7.readFileSync(manifestPath, "utf8");
    const parsed = parseDepsManifest(raw);
    const retiredImporters = importersOfRetiredRoutes(parsed);
    const entries = parsed?.entries ?? {};
    const fileNames = perList(
      (list) => list.filter((v) => typeof v === "string" && v.length > 0)
    );
    const groupSources = parsed?.linkedGroupSources ?? {};
    const groupSourcesText = /* @__PURE__ */ new Map();
    const groupSourcesOf = (group) => {
      if (!group) return null;
      if (!groupSourcesText.has(group)) {
        groupSourcesText.set(group, groupSources[group] ? JSON.stringify(groupSources[group]) : null);
      }
      return groupSourcesText.get(group);
    };
    const routes = parsed?.activeEntries ?? {};
    const routeKeys = new Set(
      Object.values(routes).filter((key) => typeof key === "string")
    );
    const map = /* @__PURE__ */ new Map();
    for (const [manifestKey, entry] of Object.entries(entries)) {
      if (!entry?.outFile) continue;
      const entryPath = typeof entry.entryPath === "string" && entry.entryPath.length > 0 ? entry.entryPath : manifestKey;
      const routeActive = routeKeys.size === 0 || routeKeys.has(manifestKey);
      if (!routeActive && map.get(entry.outFile)?.routeActive) continue;
      const artifactHash = typeof entry.artifactHash === "string" && entry.artifactHash.length > 0 ? entry.artifactHash : typeof entry.artifact_hash === "string" && entry.artifact_hash.length > 0 ? entry.artifact_hash : null;
      const sizeBytes = typeof entry.sizeBytes === "number" ? entry.sizeBytes : typeof entry.size_bytes === "number" ? entry.size_bytes : 0;
      const moduleCount = typeof entry.moduleCount === "number" ? entry.moduleCount : typeof entry.module_count === "number" ? entry.module_count : 0;
      const edgeCount = typeof entry.edgeCount === "number" ? entry.edgeCount : typeof entry.edge_count === "number" ? entry.edge_count : 0;
      const externalCount = typeof entry.externalCount === "number" ? entry.externalCount : typeof entry.external_count === "number" ? entry.external_count : 0;
      const chunkGroup = typeof entry.chunkGroup === "string" ? entry.chunkGroup : typeof entry.chunk_group === "string" ? entry.chunk_group : null;
      const outputVersion = typeof entry.outputVersion === "number" ? entry.outputVersion : typeof entry.output_version === "number" ? entry.output_version : 0;
      const chunkFilesRaw = Array.isArray(entry.chunkFiles) ? entry.chunkFiles : Array.isArray(entry.chunk_files) ? entry.chunk_files : [];
      const chunkFiles = fileNames(chunkFilesRaw);
      map.set(entry.outFile, {
        entryPath,
        artifactHash,
        packageLabel: entry.package || "unknown",
        hasSourcemap: entry.hasSourcemap === true,
        sizeBytes,
        moduleCount,
        edgeCount,
        externalCount,
        outputVersion,
        chunkGroup,
        chunkFiles,
        sourceProof: entry.sourceProof ? JSON.stringify(entry.sourceProof) : null,
        get groupSources() {
          return groupSourcesOf(chunkGroup);
        },
        routeActive
      });
    }
    depsIndexRetiredImporters.set(map, retiredImporters);
    return map;
  } catch {
    return /* @__PURE__ */ new Map();
  }
}
function readJsonFile3(filePath) {
  if (!fs7.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs7.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}
function writeJsonFile3(filePath, data) {
  try {
    fs7.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
  } catch {
  }
}
function normalizeAbsList(values) {
  if (!Array.isArray(values)) return [];
  return Array.from(
    new Set(
      values.filter((value) => typeof value === "string" && value.length > 0).map((value) => path5.resolve(value))
    )
  ).sort();
}
var DEV_CSS_META_VERSION = 3;
function metaTailwindStampForRecipe(meta) {
  return meta?.tailwindGraphContent?.enabled === true && typeof meta.tailwindGraphContent.stamp === "string" && meta.tailwindGraphContent.stamp.length > 0 ? meta.tailwindGraphContent.stamp : "none";
}
function compileTailwindStampForRecipe(tailwindGraphContent) {
  return tailwindGraphContent?.enabled === true && typeof tailwindGraphContent.stamp === "string" && tailwindGraphContent.stamp.length > 0 ? tailwindGraphContent.stamp : "none";
}
function devCssConfigEffect(rootDir) {
  return cssConfigEffect(rootDir, process.env.IONIFY_STATE_DIR || path5.join(rootDir, ".ionify"));
}
var loadedPostcssChainIdentity = /* @__PURE__ */ new Map();
var reportedStalePostcssChains = /* @__PURE__ */ new Set();
var postcssChainKey = (rootDir, configFile) => `${path5.resolve(rootDir)}\0${configFile ?? ""}`;
var devCssCompiler = null;
async function proveDevCssCompilerChain(rootDir, compiler, measurement) {
  const [loaded, measured] = await Promise.all([compiler.chain, measurement]);
  if (!loaded) return;
  let proof = measured;
  try {
    proof ??= measurePostcssChain(rootDir, null);
  } catch {
  }
  loadedPostcssChainIdentity.set(
    postcssChainKey(rootDir, loaded.configFile),
    proof && loaded.agree && loaded.loads.every((load) => postcssChainLoadedUnder(load, proof)) ? proof.identity : `unproven:${crypto2.randomUUID()}`
  );
}
function startDevCssCompile(options) {
  if (!devCssCompiler) return null;
  const compile = {
    code: options.code,
    modules: options.modules === true,
    started: Date.now(),
    running: true,
    // A failure is reported by the compile that follows it.
    compiled: devCssCompiler.compile(options).catch(() => null).finally(() => {
      compile.running = false;
    })
  };
  return compile;
}
var devSourceChangedThisSession = false;
var devTailwindStores = [];
function noteDevSourceChange(file, status) {
  if (devSourceChangedThisSession || status === "added" || isCssLikeExt(path5.extname(file).toLowerCase())) return;
  devSourceChangedThisSession = true;
  const stat = fs7.statSync(file, { throwIfNoEntry: false }) ?? fs7.statSync(path5.dirname(file), { throwIfNoEntry: false });
  const changedAt = stat ? Math.min(stat.ctimeMs, stat.mtimeMs) - 1e3 : -Infinity;
  for (const store of devTailwindStores.splice(0)) {
    if (store.finishedAt < changedAt) continue;
    const dir = path5.resolve(store.dir);
    if (!dir.startsWith(path5.resolve(store.root) + path5.sep)) continue;
    try {
      fs7.rmSync(dir, { recursive: true, force: true });
    } catch {
    }
  }
}
async function runDevCssCompile(options) {
  if (devCssCompiler) {
    const compiled = await devCssCompiler.compile(options);
    if (compiled) return compiled;
    if (!containsCallable(options)) void devCssCompiler.stop();
    devCssCompiler = null;
    loadedPostcssChainIdentity.clear();
  }
  return compileCss(options);
}
async function compileDevCss(options, ahead = null) {
  const effect = devCssConfigEffect(options.rootDir);
  const before = effect.identity;
  const started = await ahead?.compiled;
  let since = ahead?.started ?? 0;
  let compiled;
  if (started && inputsUnchangedSince(effect.inputs, since)) {
    compiled = started;
  } else {
    since = readSnapshotStart();
    compiled = await runDevCssCompile(options);
  }
  let snapshotProven = true;
  let dirProofs = [];
  for (let attempt = 0; ; attempt++) {
    const read = [...compiled.deps, ...compiled.urlDeps].map((dep) => dep.filePath).filter(Boolean);
    dirProofs = buildCssCasDepProof([], /* @__PURE__ */ new Map(), options.rootDir, compiled.dirDeps ?? null);
    if (readFilesUnchangedSince(read, since) && readFilesUnchangedSince([options.filePath], since) && dirProofsHeldSince(dirProofs, since)) break;
    if (attempt === 2 || !readFilesUnchangedSince([options.filePath], since)) {
      snapshotProven = false;
      break;
    }
    since = readSnapshotStart();
    compiled = await runDevCssCompile(options);
  }
  const chain = postcssChainKey(options.rootDir, compiled.postcssConfigFile);
  const current = devCssConfigEffect(options.rootDir);
  const measured = current.identity;
  cssConfigEffectIdentity(current, false, compiled.configEnvironment);
  if (!loadedPostcssChainIdentity.has(chain)) {
    loadedPostcssChainIdentity.set(chain, before === measured ? current.identity : `unproven:${crypto2.randomUUID()}`);
  } else if (current.identity !== measured && loadedPostcssChainIdentity.get(chain) === measured) {
    loadedPostcssChainIdentity.set(chain, current.identity);
  }
  const loaded = loadedPostcssChainIdentity.get(chain);
  const chainCurrent = current.identity === loaded;
  if (!chainCurrent && !reportedStalePostcssChains.has(current.identity)) {
    reportedStalePostcssChains.add(current.identity);
    logWarn(
      "[CSS] The PostCSS configuration or an installed plugin it uses changed after this session loaded it. Restart `ionify dev` to apply the change."
    );
  }
  const tailwindCompiled = cssMetaTailwindCompiled(compiled.tailwindGraphContent) || (compiled.tailwind4ScanDeps?.length ?? 0) > 0 || (compiled.dirDeps ?? []).some((dependency) => dependency.tailwind4 === true);
  if (devSourceChangedThisSession && tailwindCompiled) snapshotProven = false;
  const finishedAt = Date.now();
  const storedUnder = (dir, root) => {
    if (tailwindCompiled && !devSourceChangedThisSession) devTailwindStores.push({ finishedAt, dir, root });
  };
  return {
    ...compiled,
    chainCurrent,
    snapshotProven,
    storedUnder,
    dirProofs,
    configEffect: { ...current, identity: loaded }
  };
}
function devCssResponseHash(input) {
  return getCacheKey(
    `css:v4:${input.filePath}:${input.contentHash}:${input.mode}${input.mode === "css:inline" || input.mode === "css:module" ? `:${CSS_INJECTOR_VERSION}` : ""}:${input.depsStampHash}:${input.tailwindStamp}:${input.configEffect}`
  );
}
function devCssMetaIsCurrent(meta, contentHash, modules, rootDir, filePath, modulesOptions) {
  if (!meta || typeof meta !== "object") return false;
  if (meta.version !== DEV_CSS_META_VERSION || meta.baseHash !== contentHash || meta.modules !== modules) return false;
  if (cssMetaConcealsUnloadedPostcssConfig(meta, filePath, modulesOptions, () => postcssConfigDiscovery(rootDir).selected)) {
    return false;
  }
  if (typeof meta.depsStampHash !== "string" || meta.depsStampHash.length === 0) return false;
  if (meta.configEffect !== cssConfigEffectIdentity(devCssConfigEffect(rootDir), cssMetaTailwindCompiled(meta.tailwindGraphContent))) {
    return false;
  }
  const deps = normalizeAbsList([...Array.isArray(meta.deps) ? meta.deps : [], ...Array.isArray(meta.urlDeps) ? meta.urlDeps : []]);
  const currentStamp = computeDepsStampHash(deps);
  if (currentStamp !== meta.depsStampHash) return false;
  if (!Array.isArray(meta.dirProofs) || !meta.dirProofs.every((proof) => isCssCasDirProof(proof) && cssDirProofCurrent(proof))) {
    return false;
  }
  if (meta.tailwindGraphContent?.enabled === true && Number(meta.tailwindGraphContent?.files ?? 0) > 0) {
    if (typeof meta.tailwindGraphContent.stamp !== "string" || meta.tailwindGraphContent.stamp.length === 0) {
      return false;
    }
    const current = computeCssDemandGraphContentStamp(rootDir);
    if (!current || current.stamp !== meta.tailwindGraphContent.stamp) return false;
  }
  return true;
}
function buildDevCssMeta(options) {
  const configEffect = options.configEffect;
  const deps = normalizeAbsList(cssArtifactProofDeps(options.depsAbs, configEffect.inputs));
  const urlDeps = normalizeAbsList(options.urlDepsAbs);
  const tw = options.tailwindGraphContent;
  const twEnabled = tw?.enabled === true && Number(tw?.files ?? 0) > 0;
  return {
    version: DEV_CSS_META_VERSION,
    baseHash: options.contentHash,
    pipelineHash: options.pipelineHash,
    ...options.postcssConfigFile !== void 0 ? { postcssConfig: postcssConfigRecordId(options.rootDir, options.postcssConfigFile) } : {},
    depsStampHash: computeDepsStampHash([...deps, ...urlDeps]),
    deps,
    urlDeps,
    dirProofs: options.dirProofs,
    configEffect: cssConfigEffectIdentity(configEffect, cssMetaTailwindCompiled(tw)),
    modules: options.modules,
    generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    tailwindGraphContent: tw ? {
      enabled: tw.enabled === true,
      tailwindCompiled: tw.tailwindCompiled === true,
      files: Number(tw.files ?? 0),
      plugins: Number(tw.plugins ?? 0),
      configPath: typeof tw.configPath === "string" ? tw.configPath : null,
      fallbackReason: typeof tw.fallbackReason === "string" ? tw.fallbackReason : null,
      stamp: twEnabled && typeof tw.stamp === "string" && tw.stamp.length > 0 ? tw.stamp : null
    } : null
  };
}
function loadDepRequestCounts(filePath) {
  const raw = readJsonFile3(filePath);
  if (!raw || typeof raw !== "object") return /* @__PURE__ */ new Map();
  const map = /* @__PURE__ */ new Map();
  for (const [key, value] of Object.entries(raw)) {
    if (typeof value === "number" && Number.isFinite(value) && value > 0) {
      map.set(key, value);
    }
  }
  return map;
}
function saveDepRequestCounts(filePath, counts) {
  const obj = {};
  const keys = Array.from(counts.keys()).sort();
  for (const key of keys) {
    const value = counts.get(key) ?? 0;
    if (value > 0) obj[key] = value;
  }
  writeJsonFile3(filePath, obj);
}
function buildVendorPackPlan(options) {
  const {
    depsHash,
    mode,
    vendorDeps,
    manifestIndex,
    requestCounts,
    maxBytes,
    maxMembers
  } = options;
  const vendorFileNames = new Set(vendorDeps.map((d) => d.fileName));
  const candidates = [];
  for (const [fileName, entry] of manifestIndex.entries()) {
    if (vendorFileNames.has(fileName)) continue;
    if (!entry?.entryPath) continue;
    const requestCount = requestCounts.get(fileName) ?? 0;
    const sizeBytes = entry.sizeBytes ?? 0;
    const moduleCount = entry.moduleCount ?? 0;
    const edgeCount = entry.edgeCount ?? 0;
    const externalCount = entry.externalCount ?? 0;
    const qualifies = (
      // Force mode: any requested dep can be eligible, still subject to caps.
      mode === "force" && requestCount >= 1 || // Heuristic v1 (Phase 6.1 roadmap).
      requestCount >= 2 || sizeBytes >= 80 * 1024 || moduleCount >= 120 || edgeCount >= 400 || // Ionify-native signal: many external deps implies a request-waterfall root (e.g. Radix).
      externalCount >= 6
    );
    if (!qualifies) continue;
    const sizeKb = Math.max(sizeBytes / 1024, 1);
    const score = 10 * Math.min(requestCount, 5) + 8 * Math.log2(sizeKb) + 3 * Math.min(moduleCount / 50, 5) + // Extra weight for deps that trigger many external `/@deps/*` requests (waterfall roots).
    4 * Math.min(externalCount, 10);
    candidates.push({
      fileName,
      entryPath: entry.entryPath,
      packageLabel: entry.packageLabel || fileName,
      score,
      signals: { requestCount, sizeBytes, moduleCount, edgeCount, externalCount }
    });
  }
  candidates.sort((a, b) => {
    const scoreDelta = b.score - a.score;
    if (scoreDelta !== 0) return scoreDelta;
    return a.packageLabel.localeCompare(b.packageLabel);
  });
  const selected = [];
  const seen = /* @__PURE__ */ new Set();
  let totalBytes = 0;
  for (const candidate of candidates) {
    if (selected.length >= maxMembers) break;
    if (seen.has(candidate.fileName)) continue;
    const sizeBytes = candidate.signals.sizeBytes ?? 0;
    if (totalBytes + sizeBytes > maxBytes) continue;
    if (!candidate.entryPath || !fs7.existsSync(candidate.entryPath)) continue;
    seen.add(candidate.fileName);
    totalBytes += sizeBytes;
    selected.push(candidate);
  }
  return {
    version: 1,
    depsHash,
    updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    members: selected
  };
}
function formatDepLabel(name, subpath) {
  if (!subpath) return name;
  const cleaned = subpath.replace(/^\.\//, "").replace(/^\/+/, "");
  if (!cleaned || cleaned === ".") return name;
  return `${name}/${cleaned}`;
}
function resolveDevProductionPublishingBuildMode(productionArtifactPublishing, env = process.env) {
  const raw = productionArtifactPublishing && typeof productionArtifactPublishing === "object" && typeof productionArtifactPublishing.mode === "string" ? productionArtifactPublishing.mode : env.IONIFY_PRODUCTION_PUBLISHING_MODE;
  return typeof raw === "string" && raw.trim().length > 0 ? raw.trim() : "production";
}
var DPL_ARTIFACT_FILE_NAME = /(?:\.[0-9a-f]{10}\.js|__chunked_sc[0-9a-f]+\.js)$|^shared\.sc[0-9a-f]+\.js$/;
function isDplArtifactFileName(fileName) {
  return DPL_ARTIFACT_FILE_NAME.test(fileName);
}
function isDplRouteKeyFileName(fileName) {
  return fileName.endsWith(".js") && !fileName.includes("/") && !isDplArtifactFileName(fileName) && !fileName.startsWith("shared.") && !fileName.startsWith("vendor.") && !fileName.startsWith("vendor-pack.");
}
async function startDevServer({
  port,
  host,
  enableSignalHandlers = true,
  mode
} = {}) {
  const bootStartMs = Date.now();
  const envMode = mode ?? process.env.IONIFY_MODE ?? process.env.MODE ?? "development";
  process.env.IONIFY_MODE = envMode;
  process.env.MODE = envMode;
  const userConfig = await loadIonifyConfig(process.cwd(), envMode);
  const configuredExternalSpecifiers = collectConfiguredExternalSpecifiers(userConfig);
  const projectRootOverride = userConfig?.root ? path5.resolve(userConfig.root) : null;
  const workspace = resolveWorkspace(projectRootOverride ?? process.cwd(), {
    projectRootOverride
  });
  const rootDir = workspace.projectRoot;
  const ionifyDir = workspace.ionifyDir;
  const allowedRoots = workspace.allowedRoots;
  const publicDirAbs = resolvePublicDir2(rootDir, userConfig?.publicDir);
  const stateAdmission = admitWorkspaceStateDir(workspace);
  if (stateAdmission.status === "discarded") {
    logWarn(
      `[state] State was created for ${stateAdmission.previousRoot ?? "an unknown root"}; rebuilding path-bound state (${stateAdmission.removed.join(", ") || "none present"}); CAS is kept`
    );
  }
  process.env.IONIFY_PROJECT_ROOT = rootDir;
  process.env.IONIFY_DEV_SERVER = "1";
  process.env.IONIFY_WORKSPACE_ROOT = workspace.workspaceRoot;
  process.env.IONIFY_STATE_DIR = ionifyDir;
  publishBuildOutDirForCss({ config: userConfig, cwd: process.cwd(), projectRoot: rootDir });
  process.env.IONIFY_WORKSPACE_ID = workspace.workspaceId;
  process.env.IONIFY_PROJECT_ID = workspace.projectId;
  process.env.IONIFY_MODE = envMode;
  const earlyCssConfigEffect = !fs7.existsSync(path5.join(ionifyDir, CONFIG_EFFECTS_STATE_ENTRY)) && postcssConfigDiscovery(rootDir).selected ? measureCssConfigEffectInWorker(rootDir, ionifyDir) : null;
  const devCssCompileOptions = (code, filePath, modules) => ({
    code,
    filePath,
    rootDir,
    modules,
    preprocessorOptions: userConfig?.css?.preprocessorOptions,
    // R1 (Completeness law): dev's live graph is request-shaped and cannot be proven complete for the first document,
    // so Tailwind content must fail closed to the config globs — never narrow.
    tailwindContentAuthority: { mode: "config-globs" },
    cssDemandPass: "deferred"
  });
  const stylesheetsCompiledAhead = /* @__PURE__ */ new Map();
  const stylesheetsAheadSeen = /* @__PURE__ */ new Set();
  const compileStylesheetAhead = (file) => {
    if (!devCssCompiler || stylesheetsAheadSeen.has(file)) return;
    stylesheetsAheadSeen.add(file);
    try {
      const compile = startDevCssCompile(
        devCssCompileOptions(fs7.readFileSync(file, "utf8"), file, isCssModuleLikePath(file))
      );
      if (compile) stylesheetsCompiledAhead.set(file, compile);
    } catch {
    }
  };
  let earlyCssConfigEffectPending = earlyCssConfigEffect !== null;
  void earlyCssConfigEffect?.settled.then(() => earlyCssConfigEffectPending = false);
  let devCssChainProven;
  if (earlyCssConfigEffect) {
    devCssCompiler = startDevCssCompiler(rootDir);
    if (devCssCompiler) devCssChainProven = proveDevCssCompilerChain(rootDir, devCssCompiler, earlyCssConfigEffect.chain);
  }
  const configuredServer = userConfig?.server ?? {};
  const resolvedPort = port ?? configuredServer.port ?? 5173;
  const resolvedHost = host ?? configuredServer.host ?? process.env.IONIFY_HOST ?? "127.0.0.1";
  const httpsOptions = ensureDevHttpsOptions(configuredServer.https, rootDir, ionifyDir);
  const spaFallback = resolveSpaFallbackPolicy(rootDir, configuredServer.spaFallback);
  const protocol = httpsOptions ? "https" : "http";
  const watcher = new IonifyWatcher(rootDir);
  const cacheDebug = process.env.IONIFY_DEV_TRANSFORM_CACHE_DEBUG === "1";
  const minifier = resolveMinifier(userConfig, { envVar: process.env.IONIFY_MINIFIER });
  const parserMode = resolveParser(userConfig, { envMode: process.env.IONIFY_PARSER });
  applyParserEnv(parserMode);
  const treeshake = resolveTreeshake(userConfig?.treeshake, {
    envMode: process.env.IONIFY_TREESHAKE,
    includeEnv: process.env.IONIFY_TREESHAKE_INCLUDE,
    excludeEnv: process.env.IONIFY_TREESHAKE_EXCLUDE
  });
  const scopeHoist = resolveScopeHoist(userConfig?.scopeHoist, {
    envMode: process.env.IONIFY_SCOPE_HOIST,
    inlineEnv: process.env.IONIFY_SCOPE_HOIST_INLINE,
    constantEnv: process.env.IONIFY_SCOPE_HOIST_CONST,
    combineEnv: process.env.IONIFY_SCOPE_HOIST_COMBINE
  });
  const resolvedEntries = userConfig?.entry ? (Array.isArray(userConfig.entry) ? userConfig.entry : [userConfig.entry]).map(
    (entry) => entry.startsWith("/") ? path5.join(rootDir, entry) : path5.resolve(rootDir, entry)
  ) : void 0;
  const pluginNames = Array.isArray(userConfig?.plugins) ? userConfig.plugins.map((p) => typeof p === "string" ? p : p?.name).filter((name) => typeof name === "string" && name.length > 0) : void 0;
  const rawVersionInputs = {
    parserMode,
    minifier,
    treeshake,
    scopeHoist,
    plugins: pluginNames,
    entry: resolvedEntries ?? null,
    resolveOptions: {
      alias: userConfig?.resolve?.alias,
      tsconfigPaths: tsconfigPathsIdentity(getResolutionContext()),
      typeScriptImports: typeScriptImportsIdentity(getResolutionContext()),
      aliasChoices: aliasChoicesIdentity(getResolutionContext()),
      builtinFallback: userConfig?.resolve?.builtinFallback,
      runtimeGlobals: userConfig?.resolve?.runtimeGlobals,
      extensions: userConfig?.resolve?.extensions,
      conditions: userConfig?.resolve?.conditions,
      mainFields: userConfig?.resolve?.mainFields
    },
    cssOptions: userConfig?.css,
    assetOptions: userConfig?.assets ?? userConfig?.asset,
    runtimeContracts: {
      reactRefreshRuntimeModule: REACT_REFRESH_RUNTIME_MODULE,
      reactRefreshHmr: REACT_REFRESH_HMR_CONTRACT_VERSION,
      federation: buildFederationVersionContract(userConfig?.federation)
    }
  };
  const configHash = computeGraphVersion(rawVersionInputs);
  logInfo(`[Dev] Version hash: ${configHash}`);
  process.env.IONIFY_CONFIG_HASH = configHash;
  const casRoot = path5.join(ionifyDir, "cas");
  const lockfile = readLockfile(workspace.workspaceRoot, rootDir);
  if (lockfile) {
    const countLabel = lockfile.packageCount === null ? "unknown" : lockfile.packageCount;
    logInfo(`[deps] SCAN lockfile: ${describeLockfileContext(lockfile)} (${countLabel} packages)`);
  }
  const depsSourcemapEnabled = userConfig?.optimizeDeps?.sourcemap === true;
  const depsBundleEsmEnabled = userConfig?.optimizeDeps?.bundleEsm !== false;
  const depsSharedChunksRaw = userConfig?.optimizeDeps?.sharedChunks;
  const depsSharedChunksMode = depsSharedChunksRaw === void 0 || depsSharedChunksRaw === "auto" ? "auto" : depsSharedChunksRaw === true ? "1" : depsSharedChunksRaw === false ? "0" : String(depsSharedChunksRaw);
  const depsSharedChunksEnabled = depsSharedChunksMode !== "0";
  const depsNodeEnv = process.env.NODE_ENV ?? "development";
  let depsHash = computeDepsHash(configHash, lockfile, {
    nodeEnv: depsNodeEnv,
    sourcemap: depsSourcemapEnabled,
    bundleEsm: depsBundleEsmEnabled,
    sharedChunks: depsSharedChunksMode,
    outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
    optimizeDeps: userConfig?.optimizeDeps,
    devLinkedSource: linkedSourceServingEnabled()
  });
  logInfo(`[deps] depsHash: ${depsHash} from ${lockfile ? describeLockfileContext(lockfile) : "config"}`);
  process.env.IONIFY_DEPS_HASH = depsHash;
  const depsRuntimeUrl = (fileName) => formatDepsRuntimeUrl(fileName, depsHash);
  let depsRoot = path5.join(ionifyDir, "deps", depsHash);
  fs7.mkdirSync(depsRoot, { recursive: true });
  let depPublicationRunning = false;
  let depPublicationCallEnd = Promise.resolve();
  const depPublicationPaused = async () => {
    while (depPublicationRunning) await depPublicationCallEnd;
  };
  const depCallWaitingRoutes = /* @__PURE__ */ new Set();
  let depCallEndProofs = null;
  const proveWaitingRoutes = () => {
    depCallEndProofs = null;
    const waiting = Array.from(depCallWaitingRoutes);
    depCallWaitingRoutes.clear();
    if (waiting.length < 2) return;
    try {
      const rows = /* @__PURE__ */ new Map();
      for (const row of dplRouteTable()) if (!rows.has(row.routeKey)) rows.set(row.routeKey, row);
      const asked = [];
      for (const routeKey of waiting) {
        const route = rows.get(routeKey);
        const routed = route ? depsManifestIndex.get(route.outFile) : void 0;
        if (!route || !routed || routed.outputVersion !== DEPS_OPTIMIZER_OUTPUT_VERSION || !routed.sourceProof) continue;
        asked.push({ routeKey, entryPath: route.entryPath, sourceProof: routed.sourceProof, groupSources: routed.groupSources });
      }
      if (asked.length < 2) return;
      const answers = dplEntriesSourcesCurrent(asked);
      const proofs = /* @__PURE__ */ new Map();
      asked.forEach(
        ({ routeKey, entryPath, sourceProof, groupSources }, index) => proofs.set(routeKey, { entryPath, sourceProof, groupSources, current: answers[index] === true })
      );
      depCallEndProofs = proofs;
      setImmediate(() => {
        if (depCallEndProofs === proofs) depCallEndProofs = null;
      });
    } catch {
      depCallEndProofs = null;
    }
  };
  const waitedRouteSourcesCurrent = (routeKey, entryPath, sourceProof, groupSources) => {
    const taken = depCallEndProofs?.get(routeKey);
    return taken && taken.entryPath === entryPath && taken.sourceProof === sourceProof && taken.groupSources === groupSources ? taken.current : dplEntrySourcesCurrent(entryPath, sourceProof, groupSources);
  };
  let admittedManifestKey = null;
  const manifestStatKey = () => {
    try {
      const stat = fs7.statSync(path5.join(depsRoot, "manifest.json"));
      return `${depsRoot}|${stat.size}|${stat.mtimeMs}`;
    } catch {
      return null;
    }
  };
  const manifestStateKey = () => depPublicationRunning ? admittedManifestKey : manifestStatKey();
  let dplRouteTableCache = null;
  const dplRouteTable = () => {
    const key = manifestStateKey();
    if (key === null) return [];
    if (dplRouteTableCache?.key === key) return dplRouteTableCache.routes;
    if (depPublicationRunning) return [];
    const routes = native?.depsRouteTable?.(depsRoot) ?? [];
    dplRouteTableCache = { key, routes };
    return routes;
  };
  const noRouteModules = /* @__PURE__ */ new Map();
  let dplRouteModulesCache = null;
  const dplRouteModulesAdmitted = () => {
    const key = manifestStateKey();
    return key !== null && dplRouteModulesCache?.key === key ? dplRouteModulesCache.modules : noRouteModules;
  };
  let dplStoredRouteSetCache = null;
  const dplStoredRouteSet = () => {
    const key = manifestStateKey();
    if (key === null) return null;
    if (dplStoredRouteSetCache?.key === key) return dplStoredRouteSetCache;
    if (depPublicationRunning) return null;
    const stored = native?.depsStoreRouteSet?.(depsRoot) ?? null;
    if (!stored) return null;
    dplStoredRouteSetCache = { key, hash: stored.hash, routes: stored.routes, references: stored.references ?? [] };
    return dplStoredRouteSetCache;
  };
  const routesByName = (routes) => routes.map(({ routeKey, outFile, hasDefault }) => ({ name: routeKey, outFile, hasDefault }));
  const dplSourcesCurrent = (outFile) => {
    let entry = depsManifestIndex.get(outFile);
    if (!entry) {
      refreshDepsManifestIndex();
      entry = depsManifestIndex.get(outFile);
    }
    return !entry?.sourceProof || dplEntrySourcesCurrent(entry.entryPath, entry.sourceProof, entry.groupSources);
  };
  const dplReferences = new DplReferenceContexts({
    stored: (hash) => {
      try {
        const references = native?.depsRouteSetReferences?.(depsRoot, hash);
        return references ? { references, routes: routesByName(native?.depsRouteSet?.(depsRoot, hash) ?? []) } : null;
      } catch {
        return null;
      }
    },
    current: () => {
      const stored = dplStoredRouteSet();
      return { references: stored?.references ?? [], routes: routesByName(stored?.routes ?? []) };
    },
    sourcesCurrent: dplSourcesCurrent,
    depsHash: () => depsHash
  });
  const importMapTag = (imports, routeSet) => `<script type="importmap"${routeSet ? ` data-ionify-route-set="${routeSet}"` : ""}>${JSON.stringify({ imports }).replace(/</g, "\\u003c")}</script>`;
  const provenRouteSet = () => {
    const stored = dplStoredRouteSet();
    if (!stored) return null;
    const proven = [];
    for (const route of stored.routes) {
      let entry = depsManifestIndex.get(route.outFile);
      if (!entry) {
        refreshDepsManifestIndex();
        entry = depsManifestIndex.get(route.outFile);
      }
      if (entry?.sourceProof) proven.push({ entryPath: entry.entryPath, sourceProof: entry.sourceProof, groupSources: entry.groupSources });
    }
    return dplEntriesSourcesCurrent(proven).every((current) => current) ? stored : null;
  };
  const dplImportMapTag = () => {
    const routeSet = provenRouteSet();
    const imports = {};
    for (const route of routeSet?.routes ?? []) imports[depsRuntimeUrl(route.routeKey)] = depsRuntimeUrl(route.outFile);
    Object.assign(imports, dplReferenceImports(dplReferences.start(routeSet?.hash ?? null), routeSet?.references ?? [], depsHash));
    return importMapTag(imports, routeSet?.hash ?? null);
  };
  try {
    native?.depsPromoteArtifacts?.(null, depsRoot, depsHash, DEPS_OPTIMIZER_OUTPUT_VERSION, resolveDplTopologyIdentity(userConfig?.optimizeDeps));
  } catch {
  }
  pruneDepsCache(ionifyDir, depsHash);
  const DEV_STABLE_DEBOUNCE_MS = 5e3;
  let devStableTimer = null;
  let devStableServedCount = 0;
  const writeDevStableSentinel = () => {
    try {
      const sentinelPath = path5.join(depsRoot, ".dev-stable");
      const payload = {
        ts: (/* @__PURE__ */ new Date()).toISOString(),
        depsHash,
        nodeEnv: depsNodeEnv,
        servedDepCount: devStableServedCount
      };
      fs7.writeFileSync(sentinelPath, JSON.stringify(payload));
    } catch {
    }
  };
  const bumpDevStable = () => {
    devStableServedCount += 1;
    if (devStableTimer) clearTimeout(devStableTimer);
    devStableTimer = setTimeout(writeDevStableSentinel, DEV_STABLE_DEBOUNCE_MS);
    if (devStableTimer.unref) devStableTimer.unref();
  };
  let depsManifestIndexKey = manifestStatKey();
  const depsManifestIndex = loadDepsManifestIndex(depsRoot);
  const depStoreNewAtStart = depsManifestIndex.size === 0;
  const depLeafEntryIndex = createDepLeafEntryIndex(
    () => depsManifestIndex.values(),
    (filePath) => realpathOrSelf(filePath)
  );
  const routeSelectedDepFiles = () => Array.from(depsManifestIndex).filter(([, entry]) => entry.routeActive).map(([fileName, entry]) => ({ fileName, entryPath: entry.entryPath }));
  let depsManifestCanonicalFileNames = buildCanonicalDepFileNameIndex(routeSelectedDepFiles());
  let depsManifestRead = null;
  const readDepsManifestIndex = (stateKey) => {
    if (stateKey !== null && depsManifestRead?.key === stateKey) return depsManifestRead.index;
    const index = loadDepsManifestIndex(depsRoot);
    depsManifestRead = stateKey !== null && manifestStatKey() === stateKey ? { key: stateKey, index } : null;
    return index;
  };
  let depsIndexRefreshed = null;
  const refreshDepsManifestIndex = () => {
    if (depPublicationRunning) return;
    const stateKey = manifestStatKey();
    const refreshed = readDepsManifestIndex(stateKey);
    depsManifestIndex.clear();
    refreshed.forEach((value, key) => depsManifestIndex.set(key, value));
    depLeafEntryIndex.invalidate();
    depsManifestCanonicalFileNames = buildCanonicalDepFileNameIndex(routeSelectedDepFiles());
    depsManifestIndexKey = stateKey;
    depsIndexRefreshed?.();
  };
  const admitManifestState = () => {
    const key = manifestStatKey();
    try {
      if (depsManifestIndexKey !== key) refreshDepsManifestIndex();
    } catch {
    }
    admittedManifestKey = key;
    try {
      dplRouteTable();
    } catch {
    }
    if (key === null) {
      dplRouteModulesCache = null;
    } else if (dplRouteModulesCache?.key !== key) {
      const modules = /* @__PURE__ */ new Map();
      try {
        for (const row of native?.depsRouteModules?.(depsRoot, depsHash) ?? []) modules.set(row.routeKey, row);
      } catch {
        modules.clear();
      }
      dplRouteModulesCache = { key, modules };
    }
    try {
      if (dplStoredRouteSetCache) dplStoredRouteSet();
    } catch {
    }
  };
  const canonicalFileNameForEntry = (fileName, entryPath) => {
    return canonicalizeDepFileName(fileName, entryPath, depsManifestCanonicalFileNames);
  };
  const servedDepRoutes = /* @__PURE__ */ new Map();
  const servedDepRoutesLive = /* @__PURE__ */ new Set();
  let servedDepRouteReloadTimer = null;
  const noteServedDepRoute = (entryPath, outFile) => {
    if (!entryPath) return;
    servedDepRoutesLive.add(entryPath);
    if (servedDepRoutes.get(entryPath) === outFile) return;
    servedDepRoutes.set(entryPath, outFile);
    scheduleLinkedSourceWatch();
  };
  const linkedSourcePaths = /* @__PURE__ */ new Set();
  let linkedSourceWatchTimer = null;
  const refreshLinkedSourceWatch = () => {
    const read = native?.depsLinkedSourcePaths;
    if (!read || shuttingDown) return;
    if (depPublicationRunning) {
      void depPublicationPaused().then(() => scheduleLinkedSourceWatch());
      return;
    }
    let found;
    try {
      found = read(depsRoot, [...new Set(servedDepRoutes.values())]);
    } catch {
      return;
    }
    const next = /* @__PURE__ */ new Set();
    for (const file of found.files) {
      const abs = path5.resolve(file);
      next.add(abs);
      watcher.watchFile(abs, { linkedSource: true });
    }
    for (const dir of found.dirs) {
      const abs = path5.resolve(dir);
      next.add(abs);
      watcher.watchListing(abs);
    }
    for (const old of linkedSourcePaths) {
      if (next.has(old)) continue;
      if (watcher.isListingWatched(old)) watcher.unwatchListing(old);
      else if (!graph.getNode(old)) watcher.unwatchFile(old);
    }
    linkedSourcePaths.clear();
    for (const abs of next) linkedSourcePaths.add(abs);
  };
  const scheduleLinkedSourceWatch = () => {
    if (linkedSourceWatchTimer || shuttingDown) return;
    linkedSourceWatchTimer = setTimeout(() => {
      linkedSourceWatchTimer = null;
      refreshLinkedSourceWatch();
    }, 250);
    if (linkedSourceWatchTimer.unref) linkedSourceWatchTimer.unref();
  };
  const realpathOrSelf = (filePath) => {
    try {
      return fs7.realpathSync(filePath);
    } catch {
      return filePath;
    }
  };
  const recordDepLeafGraphNodes = (depAbsPaths) => {
    if (depAbsPaths.length === 0) return;
    if (depsManifestIndex.size === 0) refreshDepsManifestIndex();
    const seen = /* @__PURE__ */ new Set();
    for (const depAbs of depAbsPaths) {
      if (typeof depAbs !== "string" || depAbs.length === 0) continue;
      if (!depAbs.includes(`${path5.sep}node_modules${path5.sep}`)) continue;
      const canonical = realpathOrSelf(depAbs);
      if (seen.has(canonical)) continue;
      seen.add(canonical);
      const existing = graph.getNode(canonical) ?? graph.getNode(depAbs);
      if (existing?.hash) continue;
      const depId = toWsModuleId(depAbs, workspace.workspaceRoot);
      if (!depId) continue;
      const entry = depLeafEntryIndex.lookup(canonical);
      let hash = entry?.artifactHash ?? null;
      if (!hash) {
        try {
          hash = crypto2.createHash("sha256").update(fs7.readFileSync(canonical)).digest("hex");
        } catch {
          continue;
        }
      }
      graph.recordNodeById(depId, hash, [], [], "dep", configHash);
    }
  };
  const graphCompletionExts = /* @__PURE__ */ new Set([".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".mts", ".cts"]);
  const completeLocalGraphClosure = (seedAbsPaths) => {
    const queue = seedAbsPaths.filter((dep) => typeof dep === "string" && dep.length > 0);
    const seen = /* @__PURE__ */ new Set();
    let processed = 0;
    while (queue.length && processed < 2e3) {
      const absPath = queue.shift();
      if (!path5.isAbsolute(absPath)) continue;
      const canonical = realpathOrSelf(absPath);
      if (seen.has(canonical)) continue;
      seen.add(canonical);
      if (canonical.includes(`${path5.sep}node_modules${path5.sep}`)) {
        recordDepLeafGraphNodes([canonical]);
        continue;
      }
      if (graph.getNode(canonical)) continue;
      if (!fs7.existsSync(canonical)) continue;
      const extName = path5.extname(canonical).toLowerCase();
      if (isAssetExt(extName)) {
        try {
          const assetHash = crypto2.createHash("sha256").update(fs7.readFileSync(canonical)).digest("hex");
          graph.recordFile(canonical, assetHash, [], [], "asset");
        } catch {
        }
        continue;
      }
      if (!graphCompletionExts.has(extName)) continue;
      let code;
      try {
        code = fs7.readFileSync(canonical, "utf8");
      } catch {
        continue;
      }
      processed++;
      let hash;
      let specs;
      if (native?.parseModuleIr) {
        try {
          const ir = native.parseModuleIr(canonical, code);
          hash = ir.hash;
          specs = ir.dependencies.map((dep) => dep.specifier);
        } catch {
          hash = getCacheKey(code);
          specs = extractImports(code, canonical);
        }
      } else {
        hash = getCacheKey(code);
        specs = extractImports(code, canonical);
      }
      const { localDeps, externalDeps } = classifyImportSpecifiersForGraph2(
        specs,
        canonical,
        configuredExternalSpecifiers
      );
      const nextDeps = rewriteFederationGraphEdgeIds(
        [...localDeps, ...externalDeps],
        federationRemoteBindings
      );
      recordDepLeafGraphNodes(localDeps);
      graph.recordFile(canonical, hash, nextDeps);
      for (const dep of localDeps) queue.push(dep);
    }
  };
  const pendingGraphCompletionSeeds = /* @__PURE__ */ new Set();
  const enqueueLocalGraphCompletion = (seedAbsPaths) => {
    for (const depAbs of seedAbsPaths) {
      if (typeof depAbs !== "string" || depAbs.length === 0 || !path5.isAbsolute(depAbs)) continue;
      pendingGraphCompletionSeeds.add(depAbs);
    }
  };
  const drainPendingGraphCompletion = async () => {
    if (pendingGraphCompletionSeeds.size === 0) return;
    const seeds = Array.from(pendingGraphCompletionSeeds);
    pendingGraphCompletionSeeds.clear();
    completeLocalGraphClosure(seeds);
    graph.flush();
  };
  const packEntryCanonicalPaths = createPathObservations((filePath) => realpathOrSelf(filePath));
  const packEntryFileNameKeys = createPathObservations((filePath) => canonicalDepEntryPath(filePath));
  const canonicalFileNameForObservedEntry = (fileName, entryPath) => {
    return canonicalizeDepFileName(fileName, entryPath, depsManifestCanonicalFileNames, packEntryFileNameKeys.recall);
  };
  const upsertObservedPackEntry = (groupMap, entry) => {
    packEntryFileNameKeys.observe(entry.entryPath);
    return recordObservedPackEntry(groupMap, entry, packEntryCanonicalPaths);
  };
  const depUsageStatePath = () => path5.join(depsRoot, "deps-usage.v2.json");
  const legacyDepUsageStatePath = () => path5.join(depsRoot, "deps-usage.v1.json");
  const directDepUsageFileNames = /* @__PURE__ */ new Set();
  const setDirectDepUsageFileNames = (index) => {
    directDepUsageFileNames.clear();
    if (!index) return;
    for (const usage of index.values()) {
      if (!usage?.fileName || !usage?.entryPath) continue;
      directDepUsageFileNames.add(canonicalFileNameForEntry(usage.fileName, usage.entryPath));
    }
  };
  const loadDirectDepUsageFileNamesFromDisk = () => {
    const raw = readJsonFile3(depUsageStatePath()) ?? readJsonFile3(legacyDepUsageStatePath());
    if (!raw || raw.version !== 1 && raw.version !== 2 || raw.depsHash !== depsHash) return;
    const deps = raw.deps && typeof raw.deps === "object" ? raw.deps : {};
    for (const [fileName, value] of Object.entries(deps)) {
      const entryPath = typeof value?.entryPath === "string" ? value.entryPath : "";
      if (!fileName || !entryPath) continue;
      directDepUsageFileNames.add(canonicalFileNameForEntry(fileName, entryPath));
    }
  };
  loadDirectDepUsageFileNamesFromDisk();
  const isDirectlyUsedDepFile = (fileName, entryPath) => {
    if (directDepUsageFileNames.size === 0) return true;
    return directDepUsageFileNames.has(canonicalFileNameForEntry(fileName, entryPath));
  };
  const optimizeVendorMode = userConfig?.optimizeDeps?.vendor ?? "auto";
  const optimizeExclude = Array.isArray(userConfig?.optimizeDeps?.exclude) ? new Set(userConfig.optimizeDeps.exclude) : null;
  const autoVendor = optimizeVendorMode === "auto";
  const vendorSpecifiersRaw = optimizeVendorMode === false ? [] : Array.isArray(optimizeVendorMode) ? optimizeVendorMode : autoVendor ? detectVendorSpecifiers(readProjectPackageJson(rootDir)) : [];
  const vendorSpecifiers = vendorSpecifiersRaw.map((s) => String(s).trim()).filter(Boolean).filter((s) => !optimizeExclude?.has(s));
  const vendorDeps = resolveVendorDeps(rootDir, vendorSpecifiers);
  const vendorPacksRaw = userConfig?.optimizeDeps?.vendorPacks ?? false;
  const packSlimmingRaw = userConfig?.optimizeDeps?.packSlimming ?? "auto";
  const vendorPacksForce = vendorPacksRaw === true;
  const vendorPacksProgressive = vendorPacksRaw === "auto";
  const vendorPacksManualRaw = !vendorPacksForce && !vendorPacksProgressive && vendorPacksRaw && typeof vendorPacksRaw === "object" && !Array.isArray(vendorPacksRaw) ? vendorPacksRaw : null;
  const normalizeManualPackGroup = (raw) => {
    const base = String(raw ?? "").trim().toLowerCase();
    if (!base) return null;
    const normalized = base.replace(/[^a-z0-9_-]+/g, "-").replace(/^-+/, "").replace(/-+$/, "");
    return normalized || null;
  };
  const normalizeMatchSubpath = (subpath) => {
    if (!subpath) return null;
    const cleaned = String(subpath).trim().replace(/^\.\//, "").replace(/^\/+/, "");
    if (!cleaned || cleaned === "." || cleaned === "index") return null;
    return cleaned;
  };
  const escapeRegExp = (value) => {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  };
  const compileManualPackMatchers = (patterns) => {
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
  };
  const vendorPacksManualDefs = [];
  if (vendorPacksManualRaw) {
    const defsByGroup = /* @__PURE__ */ new Map();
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
      vendorPacksManualDefs.push(def);
    }
  }
  const classifyManualPackGroup = (pkgName, subpath) => {
    if (!pkgName) return null;
    const pkg = String(pkgName);
    if (optimizeExclude?.has(pkg)) return null;
    const sp = normalizeMatchSubpath(subpath);
    if (sp && optimizeExclude?.has(`${pkg}/${sp}`)) return null;
    for (const def of vendorPacksManualDefs) {
      for (const matcher of def.matchers) {
        try {
          if (matcher.test(pkg, sp)) return def.group;
        } catch {
        }
      }
    }
    return null;
  };
  const vendorPacksManual = vendorPacksManualDefs.length > 0;
  const vendorPacksEnabled = vendorPacksForce || vendorPacksProgressive || vendorPacksManual;
  const packSlimmingEnabled = vendorPacksEnabled && (packSlimmingRaw === true || packSlimmingRaw === "auto" || packSlimmingRaw === void 0);
  const vendorPacksMode = vendorPacksForce ? "force" : "auto";
  const vendorPackMaxBytes = typeof userConfig?.optimizeDeps?.vendorPackMaxBytes === "number" && userConfig.optimizeDeps.vendorPackMaxBytes > 0 ? Math.floor(userConfig.optimizeDeps.vendorPackMaxBytes) : 600 * 1024;
  const vendorPackMaxMembers = typeof userConfig?.optimizeDeps?.vendorPackMaxMembers === "number" && userConfig.optimizeDeps.vendorPackMaxMembers > 0 ? Math.floor(userConfig.optimizeDeps.vendorPackMaxMembers) : 25;
  const vendorPackPlanPath = () => path5.join(depsRoot, "vendor-pack.app.json");
  const vendorPackRequestsPath = () => path5.join(depsRoot, "deps-requests.json");
  let vendorPackLastRequestCounts = vendorPacksEnabled ? loadDepRequestCounts(vendorPackRequestsPath()) : /* @__PURE__ */ new Map();
  const vendorPackPlanFromDisk = vendorPacksForce ? readJsonFile3(vendorPackPlanPath()) : null;
  const vendorPackPlanFromDiskValid = vendorPacksForce && vendorPackPlanFromDisk && typeof vendorPackPlanFromDisk?.depsHash === "string" && vendorPackPlanFromDisk.depsHash === depsHash && Array.isArray(vendorPackPlanFromDisk?.members) ? vendorPackPlanFromDisk : null;
  const vendorPackComputedPlan = vendorPacksForce ? buildVendorPackPlan({
    depsHash,
    mode: vendorPacksMode,
    vendorDeps,
    manifestIndex: depsManifestIndex,
    requestCounts: vendorPackLastRequestCounts,
    maxBytes: vendorPackMaxBytes,
    maxMembers: vendorPackMaxMembers
  }) : null;
  const vendorPackPlan = vendorPacksForce ? vendorPackComputedPlan && vendorPackComputedPlan.members.length > 0 ? vendorPackComputedPlan : vendorPackPlanFromDiskValid ?? vendorPackComputedPlan : null;
  if (vendorPacksForce && vendorPackPlan) {
    writeJsonFile3(vendorPackPlanPath(), vendorPackPlan);
  }
  const vendorPackMembers = vendorPacksForce && vendorPackPlan ? vendorPackPlan.members : [];
  const vendorPackEntries = [];
  const vendorPackFileNameSet = /* @__PURE__ */ new Set();
  for (const dep of vendorDeps) {
    if (vendorPackFileNameSet.has(dep.fileName)) continue;
    vendorPackFileNameSet.add(dep.fileName);
    vendorPackEntries.push({ entryPath: dep.entryPath, fileName: dep.fileName, packageLabel: dep.packageLabel });
  }
  for (const member of vendorPackMembers) {
    if (!member?.fileName || !member?.entryPath) continue;
    if (!fs7.existsSync(member.entryPath)) continue;
    if (vendorPackFileNameSet.has(member.fileName)) continue;
    vendorPackFileNameSet.add(member.fileName);
    vendorPackEntries.push({
      entryPath: member.entryPath,
      fileName: member.fileName,
      packageLabel: member.packageLabel || member.fileName
    });
  }
  const vendorPackDepFileNames = new Set(vendorPackEntries.map((d) => d.fileName));
  const canChunkVendorPacks = vendorPacksForce && depsSharedChunksEnabled && vendorPackEntries.length > 1 && !!native?.optimizeDependenciesChunked && !depsSourcemapEnabled && depsBundleEsmEnabled;
  if (vendorPacksForce && !canChunkVendorPacks) {
    const reasons = [];
    if (!depsSharedChunksEnabled) reasons.push("sharedChunks=0");
    if (depsSourcemapEnabled) reasons.push("sourcemap=1");
    if (!depsBundleEsmEnabled) reasons.push("bundleEsm=0");
    if (!native?.optimizeDependenciesChunked) reasons.push("nativeChunked=0");
    if (vendorPackEntries.length <= 1) reasons.push("members<=1");
    logWarn(
      `[deps] vendorPacks enabled but chunking is unavailable (${reasons.join(", ")}). Falling back to per-entry deps.`
    );
  }
  const vendorPackChunkGroupId = canChunkVendorPacks ? computeChunkGroupIdFromStableIds(vendorPackEntries.map((d) => d.fileName)) : null;
  const vendorPackSharedFileName = vendorPackChunkGroupId ? `shared.${vendorPackChunkGroupId}.js` : null;
  const vendorPackSharedUrl = vendorPackSharedFileName ? depsRuntimeUrl(vendorPackSharedFileName) : null;
  const vendorPackSessionRequestCounts = vendorPacksEnabled ? /* @__PURE__ */ new Map() : null;
  let vendorPackRequestCountsDirty = false;
  let vendorPackRequestCountsLastFlush = 0;
  const flushVendorPackRequestCounts = (force = false) => {
    if (!vendorPackSessionRequestCounts || !vendorPacksEnabled) return;
    if (!vendorPackRequestCountsDirty && !force) return;
    const now = Date.now();
    if (!force && now - vendorPackRequestCountsLastFlush < 2e3) return;
    vendorPackRequestCountsLastFlush = now;
    vendorPackRequestCountsDirty = false;
    saveDepRequestCounts(vendorPackRequestsPath(), vendorPackSessionRequestCounts);
  };
  const getKnownDepRequestCount = (fileName) => {
    const sessionCount = vendorPackSessionRequestCounts?.get(fileName) ?? 0;
    if (sessionCount > 0) return sessionCount;
    return vendorPackLastRequestCounts.get(fileName) ?? 0;
  };
  const getVendorPackFileName = () => vendorDeps.length > 0 ? `vendor.${depsHash}.js` : null;
  const getVendorPackUrl = () => {
    const fileName = getVendorPackFileName();
    return fileName ? depsRuntimeUrl(fileName) : null;
  };
  const vendorDepFileNames = new Set(vendorDeps.map((d) => d.fileName));
  const canChunkVendorCore = depsSharedChunksEnabled && vendorDeps.length > 1 && !!native?.optimizeDependenciesChunked && !depsSourcemapEnabled && depsBundleEsmEnabled && // Avoid conflicting chunk groups when `vendorPacks: true` is active and chunked.
  !canChunkVendorPacks;
  const vendorCoreChunkGroupId = canChunkVendorCore ? computeChunkGroupIdFromStableIds(vendorDeps.map((d) => d.fileName)) : null;
  const vendorCoreSharedFileName = vendorCoreChunkGroupId ? `shared.${vendorCoreChunkGroupId}.js` : null;
  const vendorCoreSharedUrl = vendorCoreSharedFileName ? depsRuntimeUrl(vendorCoreSharedFileName) : null;
  const ensureVendorPackFile = () => {
    const vendorPackFileName = getVendorPackFileName();
    const vendorPackUrl = getVendorPackUrl();
    if (!vendorPackFileName || !vendorPackUrl || vendorDeps.length === 0) return;
    const vendorKey = getCacheKey(
      `vendor:v1:${vendorDeps.map((d) => `${d.specifier}:${d.fileName}`).sort().join("|")}`
    );
    const filePath = path5.join(depsRoot, vendorPackFileName);
    if (fs7.existsSync(filePath)) {
      try {
        const head = fs7.readFileSync(filePath, "utf8").slice(0, 256);
        if (head.includes(`${IONIFY_VENDOR_PACK_MARKER} ${vendorKey}`)) return;
      } catch {
      }
    }
    const imports = vendorDeps.slice().sort((a, b) => a.specifier.localeCompare(b.specifier)).map((d) => `import "${depsRuntimeUrl(d.fileName)}";`).join("\n");
    const body = `${IONIFY_VENDOR_PACK_MARKER} ${vendorKey}
// depsHash: ${depsHash}
// vendor: ${vendorDeps.map((d) => d.specifier).join(", ")}
${imports}
`;
    try {
      fs7.writeFileSync(filePath, body, "utf8");
    } catch {
    }
  };
  const vendorPackV2IndexPath = () => path5.join(depsRoot, "vendor-pack.v2.index.json");
  const vendorPackV2AllowedPrefix = vendorPacksManual ? "vendor-pack.manual." : vendorPacksProgressive ? "vendor-pack.feature." : null;
  let vendorPackV2 = new VendorPackV2IndexManager({
    depsRoot,
    depsHash,
    outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
    allowPackFilePrefix: vendorPackV2AllowedPrefix,
    log: { info: logInfo, warn: logWarn }
  });
  vendorPackV2.loadFromDisk({ admitMembers: true });
  const routeHintStatePath = path5.join(ionifyDir, "route-hints.v1.json");
  const routeHints = new RouteHintIndex(routeHintStatePath);
  const startupPolicyRaw = userConfig?.startupPolicy;
  const startupPolicyObject = startupPolicyRaw && typeof startupPolicyRaw === "object" && !Array.isArray(startupPolicyRaw) ? startupPolicyRaw : {};
  const startupPolicyModeRaw = String(
    process.env.IONIFY_STARTUP_POLICY ?? startupPolicyObject.mode ?? (startupPolicyRaw === false ? "off" : "auto")
  ).toLowerCase();
  const startupPolicyEnabled = startupPolicyModeRaw !== "off" && startupPolicyRaw !== false;
  const startupPolicyPreloadAuthorityEnabled = startupPolicyEnabled && startupPolicyModeRaw !== "observe";
  const startupPolicyObserveEvaluations = startupPolicyEnabled && (process.env.IONIFY_STARTUP_OBSERVE_EVALUATIONS === "1" || process.env.IONIFY_STARTUP_EVAL_OBSERVATION === "1" || startupPolicyObject.observeEvaluations === true);
  const startupPolicyEagerBudget = {
    minRouteDocuments: typeof startupPolicyObject.minRouteDocuments === "number" ? startupPolicyObject.minRouteDocuments : 3,
    maxEagerDepAssets: typeof startupPolicyObject.maxEagerDepAssets === "number" ? startupPolicyObject.maxEagerDepAssets : 4,
    maxEagerSourceAssets: typeof startupPolicyObject.maxEagerSourceAssets === "number" ? startupPolicyObject.maxEagerSourceAssets : 4,
    maxEagerTotalAssets: typeof startupPolicyObject.maxEagerTotalAssets === "number" ? startupPolicyObject.maxEagerTotalAssets : 6,
    maxEagerDepBytes: typeof startupPolicyObject.maxEagerDepBytes === "number" ? startupPolicyObject.maxEagerDepBytes : 256 * 1024,
    maxEagerSourceBytes: typeof startupPolicyObject.maxEagerSourceBytes === "number" ? startupPolicyObject.maxEagerSourceBytes : 128 * 1024,
    maxEagerTotalBytes: typeof startupPolicyObject.maxEagerTotalBytes === "number" ? startupPolicyObject.maxEagerTotalBytes : 384 * 1024
  };
  const startupObservationStatePath = path5.join(ionifyDir, "startup-observations.v1.json");
  const startupPolicyStatePath = path5.join(ionifyDir, "startup-policy.v1.json");
  const startupObservations = new StartupObservationIndex(startupObservationStatePath);
  let startupPolicySnapshot = loadStartupPolicySnapshot(startupPolicyStatePath);
  const startupInstrumentJavaScriptBuffer = (buffer) => instrumentJavaScriptBuffer(buffer, startupPolicyObserveEvaluations);
  const startupInstrumentJavaScriptCode = (code) => startupPolicyObserveEvaluations ? injectStartupEvaluationMarker(code) : code;
  const bootstrapSourceExts = /* @__PURE__ */ new Set([".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".mts", ".cts"]);
  const resolveBootstrapEntryFile = (rawEntryPath) => {
    const raw = String(rawEntryPath || "").trim();
    if (!raw) return null;
    const candidates = path5.isAbsolute(raw) ? [raw, path5.join(rootDir, raw.replace(/^\/+/, ""))] : [path5.resolve(rootDir, raw)];
    for (const candidate of candidates) {
      if (!candidate) continue;
      if (fs7.existsSync(candidate)) return candidate;
    }
    return null;
  };
  const bootstrapEntryFiles = (() => {
    if (Array.isArray(resolvedEntries) && resolvedEntries.length > 0) {
      return resolvedEntries.map((entryPath) => resolveBootstrapEntryFile(String(entryPath))).filter((entryPath) => typeof entryPath === "string" && entryPath.length > 0);
    }
    const entries = [];
    for (const candidate of [
      path5.join(rootDir, "src", "main.tsx"),
      path5.join(rootDir, "src", "main.ts"),
      path5.join(rootDir, "src", "index.tsx"),
      path5.join(rootDir, "src", "index.ts")
    ]) {
      if (fs7.existsSync(candidate)) entries.push(candidate);
    }
    return entries;
  })();
  if (devCssCompiler) {
    for (const entryFile of bootstrapEntryFiles) {
      try {
        const imports = native?.parseModuleMetadata?.(fs7.readFileSync(entryFile, "utf8"), entryFile)?.imports ?? [];
        for (const specifier of imports) {
          if (typeof specifier !== "string" || !specifier.startsWith(".") || specifier.includes("?")) continue;
          if (!isCssLikeExt(path5.extname(specifier).toLowerCase())) continue;
          const stylesheet = path5.resolve(path5.dirname(entryFile), specifier);
          if (fs7.existsSync(stylesheet)) compileStylesheetAhead(stylesheet);
        }
      } catch {
      }
    }
  }
  const resolveAuthoritativeDepPreloadUrls = (hintUrl) => {
    const fileName = depsFileNameFromRuntimeUrl(hintUrl);
    if (!fileName) return [];
    const fileNames = resolveAuthoritativeDepPreloadFiles({
      fileName,
      fileExists: (candidateFileName) => fs7.existsSync(path5.join(depsRoot, candidateFileName)),
      fileNameToPackFile: vendorPackV2.fileNameToPackFile,
      packFileToChunkFiles: vendorPackV2.packFileToChunkFiles,
      packFileToSharedFile: vendorPackV2.packFileToSharedFile,
      currentStableSharedFileNames: [vendorPackSharedFileName, vendorCoreSharedFileName].filter(
        (value) => typeof value === "string" && value.endsWith(".js")
      )
    });
    return fileNames.map((candidateFileName) => depsRuntimeUrl(candidateFileName));
  };
  const isRouteHintPreloadValid = (hintUrl, kind) => {
    if (kind === "dep") {
      return resolveAuthoritativeDepPreloadUrls(hintUrl).length > 0;
    }
    const parsedHint = url.parse(hintUrl);
    const hintPath = parsedHint.pathname || "";
    if (!hintPath || hintPath === "/" || hintPath.startsWith(DEPS_PREFIX) || hintPath.startsWith("/__ionify")) {
      return false;
    }
    const resolved = decodePublicPath(rootDir, hintPath, {
      allowedRoots,
      workspaceRoot: workspace.workspaceRoot
    });
    if (!resolved || !fs7.existsSync(resolved)) return false;
    const stat = fs7.statSync(resolved);
    if (stat.isDirectory()) return false;
    const ext = path5.extname(resolved).toLowerCase();
    if (ext === ".json") {
      const query = new URLSearchParams(parsedHint.query || "");
      return query.has("import") || query.has("raw");
    }
    return ext !== ".html" && (!isAssetModuleExt(ext) || sourceCompilerProvided(resolved));
  };
  const expandRouteHintPreloadUrls = (hintUrl, kind) => {
    if (kind !== "dep" || !hintUrl.startsWith(DEPS_PREFIX)) return [hintUrl];
    const authoritative = resolveAuthoritativeDepPreloadUrls(hintUrl);
    return authoritative.length > 0 ? authoritative : [hintUrl];
  };
  const estimateStartupAssetSize = (assetUrl, kind) => {
    const parsed = url.parse(assetUrl);
    const pathname = parsed.pathname || "";
    if (!pathname) return null;
    const candidatePath = kind === "dep" && pathname.startsWith(DEPS_PREFIX) ? path5.join(depsRoot, pathname.slice(DEPS_PREFIX.length)) : decodePublicPath(rootDir, pathname, { allowedRoots, workspaceRoot: workspace.workspaceRoot });
    if (!candidatePath || !fs7.existsSync(candidatePath)) return null;
    try {
      const stat = fs7.statSync(candidatePath);
      return stat.isFile() ? stat.size : null;
    } catch {
      return null;
    }
  };
  const refreshStartupPolicySnapshot = () => {
    const next = buildStartupPolicySnapshot({
      routeKeys: routeHints.listRouteKeys(),
      routeAssetsForRoute: (routeKey) => routeHints.getRouteAssetEntries(routeKey),
      assetSummaries: routeHints.summarizeAssets(),
      observations: startupObservations,
      assetSizeBytes: estimateStartupAssetSize,
      isAssetValid: isRouteHintPreloadValid,
      eagerBudget: startupPolicyEagerBudget
    });
    if (!startupPolicySnapshot || startupPolicySnapshot.policyHash !== next.policyHash) {
      persistStartupPolicySnapshot(startupPolicyStatePath, next);
    }
    startupPolicySnapshot = next;
    return next;
  };
  const buildStartupPolicyClientScript = (documentRouteKey) => `(()=>{const routeKey=${JSON.stringify(documentRouteKey)};const reportUrl="/__ionify_startup/report";const loaded=[];const loadedSet=new Set();const evaluated=[];const evaluatedSet=new Set();let fcpTime=Number.POSITIVE_INFINITY;let reported=false;const normalize=(value)=>{try{const parsed=new URL(String(value),location.href);if(parsed.origin!==location.origin)return null;return parsed.pathname+parsed.search;}catch{return null;}};const trackLoaded=(name,startTime)=>{const url=normalize(name);if(!url)return;loaded.push({url,startTime:Number(startTime)||0});};globalThis.__IONIFY_STARTUP__={markEvaluated:(value)=>{const url=normalize(value);if(!url||evaluatedSet.has(url))return;evaluatedSet.add(url);evaluated.push({url,time:(globalThis.performance&&performance.now)?performance.now():0});}};const send=()=>{if(reported)return;reported=true;const effectiveFcp=Number.isFinite(fcpTime)?fcpTime:Number.POSITIVE_INFINITY;const preFcpLoadedUrls=[];for(const item of loaded){if(item.startTime<=effectiveFcp&&!loadedSet.has(item.url)){loadedSet.add(item.url);preFcpLoadedUrls.push(item.url);}}const preFcpEvaluatedUrls=[];for(const item of evaluated){if(item.time<=effectiveFcp&&!preFcpEvaluatedUrls.includes(item.url))preFcpEvaluatedUrls.push(item.url);}const payload={routeKey,documentUrl:location.pathname+location.search,preFcpLoadedUrls,preFcpEvaluatedUrls};const body=JSON.stringify(payload);const fallbackBeacon=()=>{if(!navigator.sendBeacon)return;try{const blob=new Blob([body],{type:"application/json"});navigator.sendBeacon(reportUrl,blob);}catch{}};fetch(reportUrl,{method:"POST",headers:{"content-type":"application/json"},body}).catch(()=>{fallbackBeacon();});};try{new PerformanceObserver((list)=>{for(const entry of list.getEntries()){if(entry.name==="first-contentful-paint"){fcpTime=Math.min(fcpTime,entry.startTime);setTimeout(send,0);}}}).observe({type:"paint",buffered:true});}catch{}try{new PerformanceObserver((list)=>{for(const entry of list.getEntries()){if(entry.entryType==="resource")trackLoaded(entry.name,entry.startTime);}}).observe({type:"resource",buffered:true});}catch{}if(globalThis.performance&&typeof performance.getEntriesByType==="function"){for(const entry of performance.getEntriesByType("resource"))trackLoaded(entry.name,entry.startTime);}globalThis.addEventListener("pagehide",()=>setTimeout(send,0),{once:true});globalThis.addEventListener("load",()=>setTimeout(send,250),{once:true});})();`;
  const collectBootstrapPackageRootToDepFiles = () => {
    const next = /* @__PURE__ */ new Map();
    const register = (packageRoot, fileName) => {
      if (!packageRoot || !fileName) return;
      const normalizedRoot = packageRoot.trim();
      const normalizedFileName = String(fileName).trim();
      if (!normalizedRoot || !normalizedFileName) return;
      let set = next.get(normalizedRoot);
      if (!set) {
        set = /* @__PURE__ */ new Set();
        next.set(normalizedRoot, set);
      }
      set.add(normalizedFileName);
    };
    for (const state of featureLastReadyState.values()) {
      if (!state || state.status !== "ready" || !state.chunkGroupId || !state.sharedFileName || !Array.isArray(state.entries)) {
        continue;
      }
      for (const entry of state.entries) {
        if (!entry?.fileName) continue;
        register(extractPackageRootFromLabel(entry.packageLabel), entry.fileName);
      }
    }
    return next;
  };
  const collectBootstrapRoutedPackPreloadUrls = () => {
    if (!vendorPacksEnabled || vendorPackV2.fileNameToPackFile.size === 0) return [];
    if (!native?.resolveModule || bootstrapEntryFiles.length === 0) return [];
    const queue = bootstrapEntryFiles.slice();
    const visited = /* @__PURE__ */ new Set();
    const routedPreloads = /* @__PURE__ */ new Set();
    const resolvedDepFiles = /* @__PURE__ */ new Set();
    const observedBarePackageRoots = /* @__PURE__ */ new Set();
    const maxSourceFiles = 32;
    while (queue.length > 0 && visited.size < maxSourceFiles) {
      const nextPath = queue.shift();
      if (!nextPath || !fs7.existsSync(nextPath)) continue;
      const canonicalPath = (() => {
        try {
          return fs7.realpathSync(nextPath);
        } catch {
          return nextPath;
        }
      })();
      if (visited.has(canonicalPath)) continue;
      visited.add(canonicalPath);
      if (!bootstrapSourceExts.has(path5.extname(canonicalPath).toLowerCase())) continue;
      let code = "";
      try {
        code = fs7.readFileSync(canonicalPath, "utf8");
      } catch {
        continue;
      }
      let specs = [];
      if (native?.parseModuleIr) {
        try {
          const ir = native.parseModuleIr(canonicalPath, code);
          specs = Array.isArray(ir?.dependencies) ? ir.dependencies.map((dep) => dep.specifier).filter((value) => typeof value === "string" && value.length > 0) : [];
        } catch {
          specs = extractImports(code, canonicalPath);
        }
      } else {
        specs = extractImports(code, canonicalPath);
      }
      for (const spec of specs) {
        const packageRoot = extractBarePackageRoot(spec);
        if (packageRoot) observedBarePackageRoots.add(packageRoot);
      }
      const { localDeps, externalDeps } = classifyImportSpecifiersForGraph2(
        specs,
        canonicalPath,
        configuredExternalSpecifiers
      );
      for (const localDep of localDeps) {
        if (!path5.isAbsolute(localDep)) continue;
        if (!fs7.existsSync(localDep)) continue;
        if (localDep.includes(`${path5.sep}node_modules${path5.sep}`)) continue;
        if (!bootstrapSourceExts.has(path5.extname(localDep).toLowerCase())) continue;
        queue.push(localDep);
      }
      for (const externalDep of externalDeps) {
        const packageRoot = extractBarePackageRoot(externalDep);
        if (packageRoot) observedBarePackageRoots.add(packageRoot);
        try {
          const resolved = native.resolveModule(externalDep, rootDir);
          const fsPath = resolved?.fsPath ?? resolved?.fs_path ?? null;
          if (!fsPath || typeof fsPath !== "string") continue;
          const pkg = resolved?.pkg ?? null;
          const packageName = typeof pkg?.name === "string" ? pkg.name : externalDep;
          const packageVersion = typeof pkg?.version === "string" ? pkg.version : "0.0.0";
          const subpath = computeSubpathForDep(fsPath, pkg);
          const entry = registerDepEntry({
            entryPath: fsPath,
            packageName,
            packageVersion,
            subpath
          });
          resolvedDepFiles.add(entry.fileName);
        } catch {
        }
      }
    }
    const bootstrapPackageRootToDepFiles = collectBootstrapPackageRootToDepFiles();
    for (const packageRoot of Array.from(observedBarePackageRoots).sort()) {
      const fileNames = bootstrapPackageRootToDepFiles.get(packageRoot);
      if (!fileNames || fileNames.size === 0) continue;
      for (const depFileName of fileNames) {
        resolvedDepFiles.add(depFileName);
      }
    }
    for (const depFileName of Array.from(resolvedDepFiles).sort()) {
      for (const preloadUrl of resolveAuthoritativeDepPreloadUrls(depsRuntimeUrl(depFileName))) {
        routedPreloads.add(preloadUrl);
      }
    }
    return Array.from(routedPreloads);
  };
  const minimumRequestPositivePackMembers = depsSharedChunksEnabled ? 4 : 3;
  const hasPositivePackRequestSavings = (memberCount) => {
    return Number.isFinite(memberCount) && memberCount >= minimumRequestPositivePackMembers;
  };
  const featurePacksEnabled = vendorPacksProgressive && depsSharedChunksEnabled && !!native?.optimizeDependenciesChunked && !depsSourcemapEnabled && depsBundleEsmEnabled;
  if (vendorPacksProgressive && !featurePacksEnabled) {
    const reasons = [];
    if (!depsSharedChunksEnabled) reasons.push("sharedChunks=0");
    if (depsSourcemapEnabled) reasons.push("sourcemap=1");
    if (!depsBundleEsmEnabled) reasons.push("bundleEsm=0");
    if (!native?.optimizeDependenciesChunked) reasons.push("nativeChunked=0");
    logWarn(
      `[deps] vendorPacks:auto enabled but feature packs are unavailable (${reasons.join(", ")}). Falling back to per-entry deps.`
    );
  }
  const featurePackIndexPath = () => path5.join(depsRoot, "vendor-pack.feature.index.json");
  const featurePackStatePathFor = (group) => path5.join(depsRoot, `vendor-pack.feature.${group}.json`);
  const featurePackSlimStatePathFor = (group) => path5.join(depsRoot, `vendor-pack.feature.${group}.slim.json`);
  const discoverFeaturePackGroupsFromDisk = () => {
    if (!featurePacksEnabled) return [];
    let names = [];
    try {
      names = fs7.readdirSync(depsRoot);
    } catch {
      return [];
    }
    const groups = /* @__PURE__ */ new Set();
    for (const name of names) {
      const slimMatch = /^vendor-pack\.feature\.([a-z0-9_-]+)\.slim\.json$/i.exec(name);
      if (slimMatch?.[1]) {
        groups.add(slimMatch[1]);
        continue;
      }
      const baseMatch = /^vendor-pack\.feature\.([a-z0-9_-]+)\.json$/i.exec(name);
      if (baseMatch?.[1]) {
        groups.add(baseMatch[1]);
      }
    }
    return Array.from(groups).sort();
  };
  const featurePackFileNameToChunkGroup = /* @__PURE__ */ new Map();
  const loadFeaturePackIndex = () => {
    featurePackFileNameToChunkGroup.clear();
    const raw = featurePacksEnabled ? readJsonFile3(featurePackIndexPath()) : null;
    if (!raw || raw.depsHash !== depsHash || raw.version !== 1 || raw.outputVersion !== DEPS_OPTIMIZER_OUTPUT_VERSION) {
      return;
    }
    const mapping = raw.fileNameToChunkGroupId;
    if (!mapping || typeof mapping !== "object") return;
    let rawCount = 0;
    for (const [fileName, chunkGroupId] of Object.entries(mapping)) {
      if (typeof fileName !== "string" || typeof chunkGroupId !== "string") continue;
      if (!fileName.endsWith(".js")) continue;
      rawCount += 1;
      const shared = path5.join(depsRoot, `shared.${chunkGroupId}.js`);
      const wrapper = path5.join(depsRoot, fileName);
      if (!fs7.existsSync(shared) || !fs7.existsSync(wrapper)) continue;
      featurePackFileNameToChunkGroup.set(fileName, chunkGroupId);
    }
    if (rawCount > 0 && featurePackFileNameToChunkGroup.size !== rawCount) {
      writeFeaturePackIndex();
    }
  };
  const writeFeaturePackIndex = () => {
    const obj = {};
    const keys = Array.from(featurePackFileNameToChunkGroup.keys()).sort();
    for (const key of keys) {
      const value = featurePackFileNameToChunkGroup.get(key);
      if (value) obj[key] = value;
    }
    const payload = {
      version: 2,
      depsHash,
      outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      fileNameToChunkGroupId: obj
    };
    writeJsonFile3(featurePackIndexPath(), payload);
  };
  loadFeaturePackIndex();
  const ensureVendorPackV2Module = (options) => {
    return vendorPackV2.ensurePackModuleFromEntries(options);
  };
  const ensureVendorPackV2ModuleFromWrappers = (options) => {
    return vendorPackV2.ensurePackModuleFromWrappers(options);
  };
  const manualPacksEnabled = vendorPacksManual && depsSharedChunksEnabled && !!native?.optimizeDependenciesChunked && !depsSourcemapEnabled && depsBundleEsmEnabled;
  if (vendorPacksManual && !manualPacksEnabled) {
    const reasons = [];
    if (!depsSharedChunksEnabled) reasons.push("sharedChunks=0");
    if (depsSourcemapEnabled) reasons.push("sourcemap=1");
    if (!depsBundleEsmEnabled) reasons.push("bundleEsm=0");
    if (!native?.optimizeDependenciesChunked) reasons.push("nativeChunked=0");
    logWarn(
      `[deps] vendorPacks manual mode configured but pack modules are unavailable (${reasons.join(", ")}). Falling back to per-entry deps.`
    );
  }
  const manualObserved = /* @__PURE__ */ new Map();
  const manualState = /* @__PURE__ */ new Map();
  const manualSlimState = /* @__PURE__ */ new Map();
  for (const def of vendorPacksManualDefs) {
    manualObserved.set(def.group, /* @__PURE__ */ new Map());
  }
  const manualHasCore = manualObserved.has("core");
  const manualPackStatePathFor = (group) => path5.join(depsRoot, `vendor-pack.manual.${group}.json`);
  const manualPackSlimStatePathFor = (group) => path5.join(depsRoot, `vendor-pack.manual.${group}.slim.json`);
  const updateManualState = (group, next) => {
    const stamped = { ...next, outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION };
    manualState.set(group, stamped);
    writeJsonFile3(manualPackStatePathFor(group), stamped);
  };
  const updateManualSlimState = (group, next) => {
    const stamped = { ...next, outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION };
    manualSlimState.set(group, stamped);
    writeJsonFile3(manualPackSlimStatePathFor(group), stamped);
  };
  const pruneManualPackRoutes = (group) => {
    vendorPackV2.prunePackPrefix(`vendor-pack.manual.${group}.`);
  };
  const pruneFeaturePackRoutes = (group) => {
    vendorPackV2.prunePackPrefix(`vendor-pack.feature.${group}.`);
  };
  const planManualPackEntries = (group) => {
    const entries = reconcilePackEntries(
      Array.from(manualObserved.get(group)?.values() ?? []),
      canonicalFileNameForObservedEntry,
      packEntryCanonicalPaths.recall
    );
    const selected = [];
    const seen = /* @__PURE__ */ new Set();
    let totalBytes = 0;
    for (const entry of entries) {
      if (selected.length >= vendorPackMaxMembers) break;
      if (seen.has(entry.fileName)) continue;
      if (!entry.entryPath || !fs7.existsSync(entry.entryPath)) continue;
      if (isCoreSingletonDepFileName(entry.fileName)) continue;
      if (manualHasCore && group !== "core" && vendorDepFileNames.has(entry.fileName)) continue;
      const sizeBytes = depsManifestIndex.get(entry.fileName)?.sizeBytes ?? 0;
      if (totalBytes + sizeBytes > vendorPackMaxBytes) continue;
      seen.add(entry.fileName);
      totalBytes += sizeBytes;
      selected.push(entry);
    }
    if (!hasPositivePackRequestSavings(selected.length)) {
      return [];
    }
    return selected;
  };
  if (manualPacksEnabled) {
    for (const def of vendorPacksManualDefs) {
      const group = def.group;
      const raw = readJsonFile3(manualPackStatePathFor(group));
      if (!raw || raw.depsHash !== depsHash || raw.version !== 1 || raw.outputVersion !== DEPS_OPTIMIZER_OUTPUT_VERSION || raw.group !== group) {
        continue;
      }
      if ((Array.isArray(raw.entries) ? raw.entries : []).some(
        (entry) => !entry?.fileName || !entry?.entryPath || isCoreSingletonDepFileName(entry.fileName) || canonicalFileNameForEntry(entry.fileName, entry.entryPath) !== entry.fileName
      )) {
        pruneManualPackRoutes(group);
        continue;
      }
      if (!hasPositivePackRequestSavings(Array.isArray(raw.entries) ? raw.entries.length : 0)) {
        pruneManualPackRoutes(group);
        continue;
      }
      manualState.set(group, raw);
      const groupMap = manualObserved.get(group);
      if (!groupMap) continue;
      for (const entry of Array.isArray(raw.entries) ? raw.entries : []) {
        if (!entry?.fileName || !entry?.entryPath) continue;
        groupMap.set(entry.fileName, entry);
      }
    }
  }
  if (manualPacksEnabled && packSlimmingEnabled) {
    for (const def of vendorPacksManualDefs) {
      const group = def.group;
      const raw = readJsonFile3(manualPackSlimStatePathFor(group));
      if (!raw || raw.depsHash !== depsHash || raw.version !== 1 || raw.outputVersion !== DEPS_OPTIMIZER_OUTPUT_VERSION || raw.group !== group) {
        continue;
      }
      if ((Array.isArray(raw.entries) ? raw.entries : []).some(
        (entry) => !entry?.baseFileName || !entry?.entryPath || isCoreSingletonDepFileName(entry.baseFileName) || canonicalFileNameForEntry(entry.baseFileName, entry.entryPath) !== entry.baseFileName
      )) {
        pruneManualPackRoutes(group);
        continue;
      }
      if (!hasPositivePackRequestSavings(Array.isArray(raw.entries) ? raw.entries.length : 0)) {
        pruneManualPackRoutes(group);
        continue;
      }
      manualSlimState.set(group, raw);
    }
  }
  if (manualPacksEnabled) {
    for (const def of vendorPacksManualDefs) {
      const group = def.group;
      const slim = packSlimmingEnabled ? manualSlimState.get(group) : null;
      if (slim && !hasPositivePackRequestSavings(Array.isArray(slim.entries) ? slim.entries.length : 0)) {
        pruneManualPackRoutes(group);
        continue;
      }
      if (slim && slim.status === "ready" && slim.chunkGroupId && slim.sharedFileName) {
        const ok = ensureVendorPackV2ModuleFromWrappers({
          label: `manual/${group}/slim`,
          packFileName: `vendor-pack.manual.${group}.${slim.chunkGroupId}.js`,
          sharedFileName: slim.sharedFileName,
          members: slim.entries.map((e) => ({
            baseFileName: e.baseFileName,
            wrapperFileName: e.wrapperFileName,
            packageLabel: e.packageLabel
          })),
          prunePackPrefix: `vendor-pack.manual.${group}.`
        });
        if (ok) continue;
      }
      const state = manualState.get(group);
      if (state && !hasPositivePackRequestSavings(Array.isArray(state.entries) ? state.entries.length : 0)) {
        pruneManualPackRoutes(group);
        continue;
      }
      if (!state || state.status !== "ready" || !state.chunkGroupId || !state.sharedFileName) continue;
      ensureVendorPackV2Module({
        label: `manual/${group}`,
        packFileName: `vendor-pack.manual.${group}.${state.chunkGroupId}.js`,
        sharedFileName: state.sharedFileName,
        entries: state.entries,
        prunePackPrefix: `vendor-pack.manual.${group}.`
      });
    }
  }
  const loadDepUsageIndexFromDisk = () => {
    const raw = readJsonFile3(depUsageStatePath()) ?? readJsonFile3(legacyDepUsageStatePath());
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
  };
  const saveDepUsageIndexToDisk = (index) => {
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
    writeJsonFile3(depUsageStatePath(), {
      version: 2,
      depsHash,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      deps: depsObj
    });
  };
  const computeUsageIndexHash = (index) => {
    const keys = Array.from(index.keys()).sort();
    let body = `deps-usage:v2:${depsHash}
`;
    for (const fileName of keys) {
      const item = index.get(fileName);
      if (!item) continue;
      const used = Array.isArray(item.usedExports) ? item.usedExports.slice().sort() : [];
      const importers = Array.isArray(item.importerKeys) ? item.importerKeys.slice().sort() : [];
      const entryRoots = Array.isArray(item.entryRootKeys) ? item.entryRootKeys.slice().sort() : [];
      body += `${fileName}|ns=${item.hasNamespace ? 1 : 0}|star=${item.hasExportStar ? 1 : 0}|used=${used.join(",")}|importers=${importers.join(",")}|entryRoots=${entryRoots.join(",")}
`;
    }
    return getCacheKey(body);
  };
  let depUsageIndex = packSlimmingEnabled ? loadDepUsageIndexFromDisk() : null;
  if (depUsageIndex) {
    depUsageIndex = canonicalizeDepUsageIndex(depUsageIndex, depsManifestCanonicalFileNames);
  }
  setDirectDepUsageFileNames(depUsageIndex);
  let depUsageScanRunning = false;
  const manualSlimBuildQueue = [];
  let manualSlimBuildRunning = false;
  const manualSlimBuildTimers = /* @__PURE__ */ new Map();
  const scheduleManualSlimBuild = (group) => {
    if (!manualPacksEnabled || !packSlimmingEnabled) return;
    const existing = manualSlimBuildTimers.get(group);
    if (existing) clearTimeout(existing);
    manualSlimBuildTimers.set(
      group,
      setTimeout(() => {
        manualSlimBuildTimers.delete(group);
        if (!manualSlimBuildQueue.includes(group)) manualSlimBuildQueue.push(group);
        if (manualSlimBuildRunning) return;
        manualSlimBuildRunning = true;
        void (async () => {
          try {
            while (manualSlimBuildQueue.length) {
              const next = manualSlimBuildQueue.shift();
              if (!next) continue;
              if (next === "core") continue;
              const baseState = manualState.get(next);
              if (!baseState || baseState.status !== "ready" || !baseState.sharedFileName || !baseState.chunkGroupId) {
                continue;
              }
              if (!depUsageIndex) continue;
              while (activeRequests > 0) {
                await new Promise((r) => setTimeout(r, 250));
              }
              const baseEntries = Array.isArray(baseState.entries) ? baseState.entries : [];
              if (baseEntries.length === 0) continue;
              const usedByBase = /* @__PURE__ */ new Map();
              for (const entry of baseEntries) {
                const u = depUsageIndex.get(entry.fileName);
                if (!u) continue;
                if (u.hasNamespace || u.hasExportStar) continue;
                if (!Array.isArray(u.usedExports) || u.usedExports.length === 0) continue;
                usedByBase.set(entry.fileName, u.usedExports.slice());
              }
              const hasAnyUsage = usedByBase.size > 0;
              if (!hasAnyUsage) continue;
              const existingSlim = manualSlimState.get(next);
              if (existingSlim && existingSlim.status === "ready" && existingSlim.depsHash === depsHash && existingSlim.group === next && existingSlim.chunkGroupId && existingSlim.sharedFileName && Array.isArray(existingSlim.entries) && existingSlim.entries.length > 0) {
                const sharedPath = path5.join(depsRoot, existingSlim.sharedFileName);
                const byBase = new Map(existingSlim.entries.map((e) => [e.baseFileName, e]));
                const baseSet = new Set(baseEntries.map((e) => e.fileName));
                const inputsMatch = fs7.existsSync(sharedPath) && existingSlim.entries.every((e) => baseSet.has(e.baseFileName)) && baseEntries.every((base) => {
                  const entry = byBase.get(base.fileName);
                  if (!entry) return false;
                  if (entry.entryPath !== base.entryPath) return false;
                  if (!fs7.existsSync(path5.join(depsRoot, entry.wrapperFileName))) return false;
                  const expected = (usedByBase.get(base.fileName) ?? []).slice().sort();
                  const actual = Array.isArray(entry.usedExports) ? entry.usedExports.slice().sort() : [];
                  if (expected.length !== actual.length) return false;
                  for (let i = 0; i < expected.length; i++) {
                    if (expected[i] !== actual[i]) return false;
                  }
                  return true;
                });
                if (inputsMatch) {
                  ensureVendorPackV2ModuleFromWrappers({
                    label: `manual/${next}/slim`,
                    packFileName: `vendor-pack.manual.${next}.${existingSlim.chunkGroupId}.js`,
                    sharedFileName: existingSlim.sharedFileName,
                    members: existingSlim.entries.map((e) => ({
                      baseFileName: e.baseFileName,
                      wrapperFileName: e.wrapperFileName,
                      packageLabel: e.packageLabel
                    })),
                    prunePackPrefix: `vendor-pack.manual.${next}.`
                  });
                  continue;
                }
              }
              updateManualSlimState(next, {
                version: 1,
                depsHash,
                group: next,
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
              await depPublicationIdle();
              try {
                const chunked = native?.optimizeDependenciesChunked;
                if (!chunked) throw new Error("native.optimizeDependenciesChunked is not available");
                const start = Date.now();
                const result = chunked(
                  baseEntries.map((e) => {
                    const usedExports = usedByBase.get(e.fileName);
                    return usedExports && usedExports.length > 0 ? { entryPath: e.entryPath, depsHash, usedExports } : { entryPath: e.entryPath, depsHash };
                  }),
                  ionifyDir,
                  "cover"
                );
                broadcastPeerDepWarnings(result?.peerDepWarnings ?? result?.peer_dep_warnings);
                const elapsed = Date.now() - start;
                const resultsArr = Array.isArray(result?.entries) ? result.entries : [];
                const outByEntryPath = /* @__PURE__ */ new Map();
                for (const item of resultsArr) {
                  const entryPath = item?.entry_path ?? item?.entryPath ?? null;
                  const outPath = item?.out_path ?? item?.outPath ?? null;
                  if (typeof entryPath !== "string" || typeof outPath !== "string") continue;
                  const canonicalEntryPath = (() => {
                    try {
                      return fs7.realpathSync(entryPath);
                    } catch {
                      return entryPath;
                    }
                  })();
                  outByEntryPath.set(canonicalEntryPath, path5.basename(outPath));
                }
                const slimMembers = [];
                const slimEntries = [];
                for (const base of baseEntries) {
                  const canonicalBaseEntryPath = (() => {
                    try {
                      return fs7.realpathSync(base.entryPath);
                    } catch {
                      return base.entryPath;
                    }
                  })();
                  const wrapperFileName = outByEntryPath.get(canonicalBaseEntryPath) ?? base.fileName;
                  if (!fs7.existsSync(path5.join(depsRoot, wrapperFileName))) {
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
                refreshDepsManifestIndex();
                const packGroup = publishedPackGroup(
                  slimEntries.map((entry) => ({ fileName: entry.wrapperFileName })),
                  (fileName) => depsManifestIndex.get(fileName)
                );
                const sharedOut = packGroup ? path5.join(depsRoot, packGroup.sharedFileName) : null;
                if (sharedOut && !fs7.existsSync(sharedOut)) throw new Error("Slim shared chunk not found on disk");
                if (packGroup) {
                  ensureVendorPackV2ModuleFromWrappers({
                    label: `manual/${next}/slim`,
                    packFileName: `vendor-pack.manual.${next}.${packGroup.chunkGroupId}.js`,
                    sharedFileName: packGroup.sharedFileName,
                    members: slimMembers,
                    prunePackPrefix: `vendor-pack.manual.${next}.`
                  });
                }
                updateManualSlimState(next, {
                  version: 1,
                  depsHash,
                  group: next,
                  updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
                  status: "ready",
                  chunkGroupId: packGroup?.chunkGroupId ?? null,
                  sharedFileName: packGroup?.sharedFileName ?? null,
                  entries: slimEntries
                });
                const fullSharedPath = path5.join(depsRoot, baseState.sharedFileName);
                const fullBytes = fs7.existsSync(fullSharedPath) ? fs7.statSync(fullSharedPath).size : 0;
                const slimBytes = sharedOut ? fs7.statSync(sharedOut).size : 0;
                const saved = fullBytes > 0 && slimBytes > 0 ? fullBytes - slimBytes : 0;
                const savedLabel = saved > 0 ? ` (-${formatByteDelta(saved)})` : "";
                if (process.env.DEBUG_DEPS) {
                  logInfo(
                    `[deps] \u2713 Manual pack slimmed (${next}) group=${packGroup?.chunkGroupId ?? "none"} members=${baseEntries.length} (${elapsed}ms)${savedLabel}.`
                  );
                }
                logInfo(`Slim pack ready: ${next}${savedLabel}`);
              } catch (err) {
                updateManualSlimState(next, {
                  version: 1,
                  depsHash,
                  group: next,
                  updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
                  status: "failed",
                  chunkGroupId: null,
                  sharedFileName: null,
                  entries: manualSlimState.get(next)?.entries ?? [],
                  error: String(err)
                });
                logWarn(`[deps] WARN: Manual pack slimming failed (${next}): ${String(err)}`);
              }
            }
          } finally {
            manualSlimBuildRunning = false;
          }
        })();
      }, 800)
    );
  };
  const manualBuildQueue = [];
  let manualBuildRunning = false;
  const manualBuildTimers = /* @__PURE__ */ new Map();
  const enqueueManualBuild = (group) => {
    if (!manualPacksEnabled) return;
    if (!manualObserved.has(group)) return;
    if (!manualBuildQueue.includes(group)) {
      manualBuildQueue.push(group);
    }
    if (manualBuildRunning) return;
    manualBuildRunning = true;
    void (async () => {
      try {
        while (manualBuildQueue.length) {
          const next = manualBuildQueue.shift();
          if (!next) continue;
          while (activeRequests > 0) {
            await new Promise((r) => setTimeout(r, 250));
          }
          const entries = planManualPackEntries(next);
          if (entries.length === 0) continue;
          updateManualState(next, {
            version: 1,
            depsHash,
            group: next,
            updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
            status: "building",
            chunkGroupId: null,
            sharedFileName: null,
            entries
          });
          await depPublicationIdle();
          try {
            const chunked = native?.optimizeDependenciesChunked;
            if (!chunked) throw new Error("native.optimizeDependenciesChunked is not available");
            const start = Date.now();
            const result = chunked(entries.map((e) => ({ entryPath: e.entryPath, depsHash })), ionifyDir, "cover");
            const resolvedEntries2 = resolveChunkedPackEntries(
              entries,
              Array.isArray(result?.entries) ? result.entries.map((item) => ({
                entryPath: item?.entry_path ?? item?.entryPath ?? null,
                outPath: item?.out_path ?? item?.outPath ?? null
              })) : []
            );
            broadcastPeerDepWarnings(result?.peerDepWarnings ?? result?.peer_dep_warnings);
            const elapsed = Date.now() - start;
            refreshDepsManifestIndex();
            const packGroup = publishedPackGroup(resolvedEntries2, (fileName) => depsManifestIndex.get(fileName));
            const ok = (!packGroup || fs7.existsSync(path5.join(depsRoot, packGroup.sharedFileName))) && resolvedEntries2.every(
              (entry) => depsManifestIndex.has(entry.fileName) && fs7.existsSync(path5.join(depsRoot, entry.fileName))
            );
            if (!ok) {
              throw new Error("Manual pack optimizer did not produce expected outputs");
            }
            updateManualState(next, {
              version: 1,
              depsHash,
              group: next,
              updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
              status: "ready",
              chunkGroupId: packGroup?.chunkGroupId ?? null,
              sharedFileName: packGroup?.sharedFileName ?? null,
              entries: resolvedEntries2
            });
            if (packGroup) {
              ensureVendorPackV2Module({
                label: `manual/${next}`,
                packFileName: `vendor-pack.manual.${next}.${packGroup.chunkGroupId}.js`,
                sharedFileName: packGroup.sharedFileName,
                entries: resolvedEntries2,
                prunePackPrefix: `vendor-pack.manual.${next}.`
              });
            } else {
              vendorPackV2.prunePackPrefix(`vendor-pack.manual.${next}.`);
            }
            logInfo(
              `[deps] \u2713 Manual pack ready (${next}) group=${packGroup?.chunkGroupId ?? "none"} members=${entries.length} (${elapsed}ms). Reload to apply.`
            );
            if (packSlimmingEnabled) scheduleManualSlimBuild(next);
          } catch (err) {
            updateManualState(next, {
              version: 1,
              depsHash,
              group: next,
              updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
              status: "failed",
              chunkGroupId: null,
              sharedFileName: null,
              entries,
              error: String(err)
            });
            logWarn(`[deps] WARN: Manual pack build failed (${next}): ${String(err)}`);
          }
        }
      } finally {
        manualBuildRunning = false;
      }
    })();
  };
  const scheduleManualBuild = (group) => {
    if (!manualPacksEnabled) return;
    const existing = manualBuildTimers.get(group);
    if (existing) clearTimeout(existing);
    manualBuildTimers.set(
      group,
      setTimeout(() => {
        manualBuildTimers.delete(group);
        enqueueManualBuild(group);
      }, 600)
    );
  };
  const recordManualCandidate = (entry) => {
    if (!manualPacksEnabled) return;
    if (!entry.fileName || !entry.entryPath) return;
    if (!fs7.existsSync(entry.entryPath)) return;
    if (isCoreSingletonDepFileName(entry.fileName)) return;
    const fileName = canonicalFileNameForEntry(entry.fileName, entry.entryPath);
    const group = classifyManualPackGroup(entry.packageName, entry.subpath);
    if (!group) return;
    const groupMap = manualObserved.get(group);
    if (!groupMap) return;
    const wasNew = upsertObservedPackEntry(groupMap, {
      entryPath: entry.entryPath,
      fileName,
      packageLabel: entry.packageLabel
    });
    const state = manualState.get(group);
    const alreadyInState = !!state && Array.isArray(state.entries) && state.entries.some((e) => e.fileName === fileName);
    const shouldRebuild = !state || state.status !== "ready" || !alreadyInState;
    if (wasNew || shouldRebuild) {
      updateManualState(group, {
        version: 1,
        depsHash,
        group,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        status: "planned",
        chunkGroupId: null,
        sharedFileName: null,
        entries: planManualPackEntries(group)
      });
      if (packSlimmingEnabled) {
        const plannedEntries = planManualPackEntries(group);
        updateManualSlimState(group, {
          version: 1,
          depsHash,
          group,
          updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
          status: "planned",
          chunkGroupId: null,
          sharedFileName: null,
          entries: plannedEntries.map((e) => ({
            baseFileName: e.fileName,
            wrapperFileName: e.fileName,
            entryPath: e.entryPath,
            packageLabel: e.packageLabel,
            usedExports: []
          }))
        });
      }
      scheduleManualBuild(group);
    }
  };
  const featureObserved = /* @__PURE__ */ new Map();
  const featureState = /* @__PURE__ */ new Map();
  const featureLastReadyState = /* @__PURE__ */ new Map();
  const featureSlimState = /* @__PURE__ */ new Map();
  const featureLastReadySlimState = /* @__PURE__ */ new Map();
  let featurePackActivationPending = false;
  const listFeaturePackGroups = () => {
    const groups = /* @__PURE__ */ new Set();
    for (const map of [featureState, featureLastReadyState, featureSlimState, featureLastReadySlimState]) {
      for (const group of map.keys()) groups.add(group);
    }
    return Array.from(groups).sort();
  };
  const featureStateFilesFor = (group) => [
    featurePackStatePathFor(group),
    featurePackSlimStatePathFor(group)
  ];
  const removeFeatureGroupState = (group) => {
    featureState.delete(group);
    featureLastReadyState.delete(group);
    featureSlimState.delete(group);
    featureLastReadySlimState.delete(group);
    pruneFeaturePackRoutes(group);
    for (const filePath of featureStateFilesFor(group)) {
      try {
        fs7.unlinkSync(filePath);
      } catch {
      }
    }
  };
  if (featurePacksEnabled) {
    for (const group of discoverFeaturePackGroupsFromDisk()) {
      const raw = readJsonFile3(featurePackStatePathFor(group));
      if (!raw || raw.depsHash !== depsHash || raw.version !== 1 || raw.outputVersion !== DEPS_OPTIMIZER_OUTPUT_VERSION || raw.group !== group) {
        continue;
      }
      if ((Array.isArray(raw.entries) ? raw.entries : []).some(
        (entry) => !entry?.fileName || !entry?.entryPath || canonicalFileNameForEntry(entry.fileName, entry.entryPath) !== entry.fileName
      )) {
        pruneFeaturePackRoutes(group);
        continue;
      }
      if (!hasPositivePackRequestSavings(Array.isArray(raw.entries) ? raw.entries.length : 0)) {
        pruneFeaturePackRoutes(group);
        continue;
      }
      featureState.set(group, raw);
      if (raw.status === "ready" && raw.chunkGroupId && raw.sharedFileName) {
        featureLastReadyState.set(group, raw);
      }
      for (const entry of Array.isArray(raw.entries) ? raw.entries : []) {
        if (!entry?.fileName || !entry?.entryPath) continue;
        upsertObservedPackEntry(featureObserved, {
          entryPath: entry.entryPath,
          fileName: entry.fileName,
          packageLabel: entry.packageLabel,
          packageName: entry?.packageName ?? null
        });
      }
    }
  }
  if (featurePacksEnabled && packSlimmingEnabled) {
    for (const group of discoverFeaturePackGroupsFromDisk()) {
      const raw = readJsonFile3(featurePackSlimStatePathFor(group));
      if (!raw || raw.depsHash !== depsHash || raw.version !== 1 || raw.outputVersion !== DEPS_OPTIMIZER_OUTPUT_VERSION || raw.group !== group) {
        continue;
      }
      if ((Array.isArray(raw.entries) ? raw.entries : []).some(
        (entry) => !entry?.baseFileName || !entry?.entryPath || canonicalFileNameForEntry(entry.baseFileName, entry.entryPath) !== entry.baseFileName
      )) {
        pruneFeaturePackRoutes(group);
        continue;
      }
      if (!hasPositivePackRequestSavings(Array.isArray(raw.entries) ? raw.entries.length : 0)) {
        pruneFeaturePackRoutes(group);
        continue;
      }
      featureSlimState.set(group, raw);
      if (raw.status === "ready" && raw.chunkGroupId && raw.sharedFileName) {
        featureLastReadySlimState.set(group, raw);
      }
    }
  }
  const syncFeaturePackRoutingIndexFromState = (states) => {
    featurePackFileNameToChunkGroup.clear();
    const nextRouting = deriveFeaturePackRoutingMap(states);
    for (const [fileName, chunkGroupId] of nextRouting) {
      featurePackFileNameToChunkGroup.set(fileName, chunkGroupId);
    }
    writeFeaturePackIndex();
  };
  const isActivatableFeatureSlimState = (baseState, slimState) => {
    if (!baseState || baseState.status !== "ready" || !baseState.chunkGroupId || !baseState.sharedFileName || !slimState || slimState.status !== "ready" || !slimState.chunkGroupId || !slimState.sharedFileName) {
      return false;
    }
    if (!hasPositivePackRequestSavings(Array.isArray(slimState.entries) ? slimState.entries.length : 0)) {
      return false;
    }
    return isFeaturePackSlimAligned(baseState.entries, slimState.entries);
  };
  const activateFeaturePackRoutes = () => {
    vendorPackV2.prunePackPrefix("vendor-pack.feature.");
    const activeBaseStates = [];
    for (const group of listFeaturePackGroups()) {
      const baseState = featureLastReadyState.get(group);
      if (!baseState || baseState.status !== "ready" || !baseState.chunkGroupId || !baseState.sharedFileName || !hasPositivePackRequestSavings(Array.isArray(baseState.entries) ? baseState.entries.length : 0)) {
        continue;
      }
      activeBaseStates.push(baseState);
      const slimState = packSlimmingEnabled ? featureLastReadySlimState.get(group) : null;
      if (isActivatableFeatureSlimState(baseState, slimState)) {
        ensureVendorPackV2ModuleFromWrappers({
          label: `feature/${group}/slim`,
          packFileName: `vendor-pack.feature.${group}.${slimState.chunkGroupId}.js`,
          sharedFileName: slimState.sharedFileName,
          members: slimState.entries.map((entry) => ({
            baseFileName: entry.baseFileName,
            wrapperFileName: entry.wrapperFileName,
            packageLabel: entry.packageLabel
          }))
        });
        continue;
      }
      ensureVendorPackV2Module({
        label: `feature/${group}`,
        packFileName: `vendor-pack.feature.${group}.${baseState.chunkGroupId}.js`,
        sharedFileName: baseState.sharedFileName,
        entries: baseState.entries
      });
    }
    syncFeaturePackRoutingIndexFromState(activeBaseStates);
    featurePackActivationPending = false;
  };
  const activateFeaturePacksOnNextDocument = () => {
    if (!featurePacksEnabled || !featurePackActivationPending) return;
    activateFeaturePackRoutes();
  };
  if (featurePacksEnabled) {
    activateFeaturePackRoutes();
  }
  const isUngroupedFeatureState = (state) => state?.status === "ready" && !state.chunkGroupId;
  const updateFeatureState = (group, next) => {
    const stamped = { ...next, outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION };
    featureState.set(group, stamped);
    if (stamped.status === "ready" && stamped.chunkGroupId && stamped.sharedFileName) {
      featureLastReadyState.set(group, stamped);
      featurePackActivationPending = true;
    } else if (stamped.status === "ready" && featureLastReadyState.delete(group)) {
      featureLastReadySlimState.delete(group);
      featurePackActivationPending = true;
    }
    writeJsonFile3(featurePackStatePathFor(group), stamped);
  };
  const updateFeatureSlimState = (group, next) => {
    const stamped = { ...next, outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION };
    featureSlimState.set(group, stamped);
    if (stamped.status === "ready" && stamped.chunkGroupId && stamped.sharedFileName) {
      featureLastReadySlimState.set(group, stamped);
      featurePackActivationPending = true;
    }
    writeJsonFile3(featurePackSlimStatePathFor(group), stamped);
  };
  const featureEntriesSignature = (entries) => entries.map((entry) => entry.fileName).filter(Boolean).slice().sort().join("|");
  const featurePackSourceExts = /* @__PURE__ */ new Set([".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".mts", ".cts"]);
  const plannedFeatureGroups = /* @__PURE__ */ new Map();
  const featurePlanReportPath = () => path5.join(depsRoot, "vendor-pack.feature.plan-report.json");
  const computeFeatureCandidates = () => {
    const entries = reconcilePackEntries(
      Array.from(featureObserved.values()),
      canonicalFileNameForObservedEntry,
      packEntryCanonicalPaths.recall
    );
    const candidates = [];
    const depRouteHints = new Map(
      routeHints.summarizeAssets("dep").flatMap((summary) => {
        const fileName = depsFileNameFromRuntimeUrl(summary.url);
        return fileName ? [[fileName, summary]] : [];
      })
    );
    for (const entry of entries) {
      if (!entry.entryPath || !fs7.existsSync(entry.entryPath)) continue;
      if (!featurePackSourceExts.has(path5.extname(entry.entryPath).toLowerCase())) continue;
      if (vendorDepFileNames.has(entry.fileName) || isCoreSingletonDepFileName(entry.fileName)) continue;
      const manifestEntry = depsManifestIndex.get(entry.fileName);
      const requestCount = getKnownDepRequestCount(entry.fileName);
      const sizeBytes = manifestEntry?.sizeBytes ?? 0;
      const moduleCount = manifestEntry?.moduleCount ?? 0;
      const edgeCount = manifestEntry?.edgeCount ?? 0;
      const externalCount = manifestEntry?.externalCount ?? 0;
      const sizeKb = Math.max(sizeBytes / 1024, 1);
      const routeHint = depRouteHints.get(entry.fileName) ?? null;
      const routeKeys = Array.isArray(routeHint?.routeKeys) ? routeHint.routeKeys.slice() : [];
      const routeRequestCounts = routeHint && routeHint.routeRequestCounts && typeof routeHint.routeRequestCounts === "object" ? { ...routeHint.routeRequestCounts } : {};
      const routeCount = routeKeys.length;
      const score = 12 * Math.min(Math.max(requestCount, 1), 6) + 8 * Math.min(externalCount, 10) + 4 * Math.min(moduleCount / 40, 6) + 2 * Math.min(edgeCount / 80, 6) + 4 * Math.log2(sizeKb) - Math.max(0, routeCount - 1) * 5;
      const usage = depUsageIndex?.get(entry.fileName);
      candidates.push({
        ...entry,
        score,
        sizeBytes,
        importerKeys: Array.isArray(usage?.importerKeys) ? usage.importerKeys.slice() : [],
        entryRootKeys: Array.isArray(usage?.entryRootKeys) ? usage.entryRootKeys.slice() : [],
        routeKeys,
        routeRequestCounts
      });
    }
    return candidates;
  };
  const computeFeatureAutoMaxGroups = (candidateCount) => {
    if (candidateCount <= 0) return 1;
    const targetMembersPerGroup = Math.max(12, Math.min(vendorPackMaxMembers, 18));
    return Math.max(4, Math.min(8, Math.ceil(candidateCount / targetMembersPerGroup)));
  };
  const assignFeaturePlanGroup = (usedGroups, plan) => {
    if (plan.group) {
      usedGroups.add(plan.group);
      return plan.group;
    }
    const candidates = [
      `auto-${getCacheKey(`feature-plan:${plan.familyKey}:${plan.seedFileName}`).slice(0, 8)}`,
      `auto-${getCacheKey(`feature-plan:${featureEntriesSignature(plan.entries)}`).slice(0, 8)}`
    ];
    for (const candidate of candidates) {
      if (!usedGroups.has(candidate)) {
        usedGroups.add(candidate);
        return candidate;
      }
    }
    let index = 1;
    while (usedGroups.has(`auto-${index}`)) index += 1;
    const fallback = `auto-${index}`;
    usedGroups.add(fallback);
    return fallback;
  };
  const computePlannedFeatureGroups = () => {
    const candidates = computeFeatureCandidates();
    const candidatesByFileName = new Map(candidates.map((candidate) => [candidate.fileName, candidate]));
    const normalizeSourceHintKey = (hintUrl) => {
      const queryIndex = hintUrl.indexOf("?");
      const pathname = queryIndex === -1 ? hintUrl : hintUrl.slice(0, queryIndex);
      return pathname.replace(/^\/+/, "");
    };
    const sourceRouteHints = new Map(
      routeHints.summarizeAssets("source").filter((summary) => summary.url.startsWith("/")).map((summary) => [normalizeSourceHintKey(summary.url), summary])
    );
    const pressureCandidatesByFileName = new Map(
      candidates.map((candidate) => {
        const routeRequestCounts = { ...candidate.routeRequestCounts };
        for (const importerKey of candidate.importerKeys) {
          const sourceHint = sourceRouteHints.get(importerKey);
          if (!sourceHint) continue;
          for (const [routeKey, requestCount] of Object.entries(sourceHint.routeRequestCounts)) {
            if (!routeKey || !Number.isFinite(requestCount) || requestCount <= 0) continue;
            routeRequestCounts[routeKey] = Math.max(routeRequestCounts[routeKey] ?? 0, requestCount);
          }
        }
        return [
          candidate.fileName,
          {
            ...candidate,
            routeKeys: Object.keys(routeRequestCounts).sort(),
            routeRequestCounts
          }
        ];
      })
    );
    const usedGroups = new Set(listFeaturePackGroups());
    const coupledGroups = extractDepCouplingGroups(
      candidates.map((c) => ({ fileName: c.fileName, entryPath: c.entryPath }))
    );
    const readyGroupsForPlan = [
      ...featureLastReadyState,
      ...Array.from(featureState).filter(([, state]) => isUngroupedFeatureState(state))
    ].map(([group, state]) => ({
      group,
      entries: Array.isArray(state.entries) ? state.entries : []
    }));
    const plans = planAutoFeaturePackGroups({
      candidates,
      currentReadyGroups: readyGroupsForPlan,
      maxMembers: vendorPackMaxMembers,
      maxBytes: vendorPackMaxBytes,
      minMembers: minimumRequestPositivePackMembers,
      maxGroups: computeFeatureAutoMaxGroups(candidates.length),
      coupledGroups
    });
    const next = /* @__PURE__ */ new Map();
    for (const plan of plans) {
      const group = assignFeaturePlanGroup(usedGroups, plan);
      next.set(group, plan.entries.map((entry) => ({ ...entry })));
    }
    writeJsonFile3(featurePlanReportPath(), {
      version: 2,
      depsHash,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      candidates: candidates.slice().sort((a, b) => b.score - a.score || a.fileName.localeCompare(b.fileName)).map((candidate) => ({
        fileName: candidate.fileName,
        packageLabel: candidate.packageLabel,
        score: candidate.score,
        sizeBytes: candidate.sizeBytes,
        importerKeys: candidate.importerKeys,
        entryRootKeys: candidate.entryRootKeys,
        routeKeys: candidate.routeKeys,
        routeRequestCounts: candidate.routeRequestCounts,
        pressureRouteKeys: pressureCandidatesByFileName.get(candidate.fileName)?.routeKeys ?? [],
        pressureRouteRequestCounts: pressureCandidatesByFileName.get(candidate.fileName)?.routeRequestCounts ?? {}
      })),
      plans: Array.from(next.entries()).sort((a, b) => a[0].localeCompare(b[0])).map(([group, entries]) => ({
        currentActiveSharedArtifact: (() => {
          const baseState = featureLastReadyState.get(group);
          const slimState = packSlimmingEnabled ? featureLastReadySlimState.get(group) : null;
          const activeState = isActivatableFeatureSlimState(baseState, slimState) ? slimState : baseState;
          if (!activeState?.sharedFileName) return null;
          const sharedPath = path5.join(depsRoot, activeState.sharedFileName);
          const sharedBytes = fs7.existsSync(sharedPath) ? fs7.statSync(sharedPath).size : null;
          return {
            mode: activeState === slimState ? "slim" : "base",
            sharedFileName: activeState.sharedFileName,
            sharedBytes
          };
        })(),
        group,
        totalBytes: entries.reduce((sum, entry) => sum + (depsManifestIndex.get(entry.fileName)?.sizeBytes ?? 0), 0),
        sharedClosurePressure: (() => {
          const baseState = featureLastReadyState.get(group);
          const slimState = packSlimmingEnabled ? featureLastReadySlimState.get(group) : null;
          const activeState = isActivatableFeatureSlimState(baseState, slimState) ? slimState : baseState;
          const activeSharedBytes = activeState?.sharedFileName && fs7.existsSync(path5.join(depsRoot, activeState.sharedFileName)) ? fs7.statSync(path5.join(depsRoot, activeState.sharedFileName)).size : null;
          return analyzeFeaturePackSharedClosurePressure({
            entries,
            candidatesByFileName: pressureCandidatesByFileName,
            activeSharedBytes
          });
        })(),
        members: entries.map((entry) => ({
          fileName: entry.fileName,
          packageLabel: entry.packageLabel,
          routeKeys: candidates.find((candidate) => candidate.fileName === entry.fileName)?.routeKeys ?? []
        }))
      }))
    });
    return next;
  };
  const replanFeaturePacks = () => {
    if (!featurePacksEnabled) return;
    const nextPlans = computePlannedFeatureGroups();
    plannedFeatureGroups.clear();
    for (const [group, entries] of nextPlans) {
      plannedFeatureGroups.set(group, featureEntriesSignature(entries));
    }
    for (const group of listFeaturePackGroups()) {
      if (nextPlans.has(group)) continue;
      if (featureLastReadyState.has(group) || featureLastReadySlimState.has(group)) {
        removeFeatureGroupState(group);
        featurePackActivationPending = true;
        continue;
      }
      removeFeatureGroupState(group);
    }
    for (const [group, entries] of nextPlans) {
      const plannedSignature = featureEntriesSignature(entries);
      const currentState = featureState.get(group);
      const currentSignature = currentState ? featureEntriesSignature(currentState.entries) : "";
      const hasRoutedMembers = isUngroupedFeatureState(currentState) || featureLastReadyState.get(group)?.status === "ready" && entries.every((entry) => featurePackFileNameToChunkGroup.get(entry.fileName));
      if (currentState?.status === "ready" && currentSignature === plannedSignature && hasRoutedMembers) {
        continue;
      }
      updateFeatureState(group, {
        version: 1,
        depsHash,
        group,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        status: "planned",
        chunkGroupId: null,
        sharedFileName: null,
        entries
      });
      if (packSlimmingEnabled) {
        updateFeatureSlimState(group, {
          version: 1,
          depsHash,
          group,
          updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
          status: "planned",
          chunkGroupId: null,
          sharedFileName: null,
          entries: entries.map((entry) => ({
            baseFileName: entry.fileName,
            wrapperFileName: entry.fileName,
            entryPath: entry.entryPath,
            packageLabel: entry.packageLabel,
            usedExports: []
          }))
        });
      }
      scheduleFeatureBuild(group);
    }
  };
  const featureBuildQueue = [];
  let featureBuildRunning = false;
  const featureBuildTimers = /* @__PURE__ */ new Map();
  let activeRequests = 0;
  let lastRequestEndedAt = 0;
  setDeferredCssDemandBusyGate(() => activeRequests > 0 || Date.now() - lastRequestEndedAt < 200);
  const papConfigRaw = userConfig?.productionArtifactPublishing ?? "auto";
  const papEnvRaw = process.env.IONIFY_PRODUCTION_PUBLISHING ?? process.env.IONIFY_PAP ?? process.env.IONIFY_PRODUCTION_PUBLICATION;
  const papEnvNormalized = typeof papEnvRaw === "string" ? papEnvRaw.trim().toLowerCase() : "";
  const papDisabledByEnv = papEnvNormalized === "0" || papEnvNormalized === "false" || papEnvNormalized === "off";
  const papEnabledByEnv = papEnvNormalized === "1" || papEnvNormalized === "true" || papEnvNormalized === "on" || papEnvNormalized === "auto" || papEnvNormalized === "contracts" || papEnvNormalized === "artifacts";
  const papEnabled = papConfigRaw !== false && !papDisabledByEnv && (papEnabledByEnv || process.env.VITEST !== "true");
  const papIdleDelayMsRaw = papConfigRaw && typeof papConfigRaw === "object" && typeof papConfigRaw.idleDelayMs === "number" ? papConfigRaw.idleDelayMs : Number(process.env.IONIFY_PAP_IDLE_MS ?? 2500);
  const papIdleDelayMs = Number.isFinite(papIdleDelayMsRaw) ? Math.max(500, Math.min(6e4, Math.floor(papIdleDelayMsRaw))) : 2500;
  const papPhaseRaw = typeof papConfigRaw === "string" ? papConfigRaw : papConfigRaw && typeof papConfigRaw === "object" && typeof papConfigRaw.level === "string" ? papConfigRaw.level : papConfigRaw && typeof papConfigRaw === "object" && typeof papConfigRaw.phase === "string" ? papConfigRaw.phase : process.env.IONIFY_PRODUCTION_PUBLISHING_LEVEL ?? process.env.IONIFY_PAP_PHASE ?? papEnvRaw;
  const papLevelRaw = String(papPhaseRaw ?? "auto").trim().toLowerCase();
  const papTargetLevel = papLevelRaw === "contracts" || papLevelRaw === "contract" || papLevelRaw === "a" || papLevelRaw === "production_contracts" ? "contracts" : "artifacts";
  const papArtifactsEnabled = papTargetLevel === "artifacts";
  const papArtifactsIdleDelayMsRaw = papConfigRaw && typeof papConfigRaw === "object" && typeof papConfigRaw.artifactsIdleDelayMs === "number" ? papConfigRaw.artifactsIdleDelayMs : papConfigRaw && typeof papConfigRaw === "object" && typeof papConfigRaw.deepIdleDelayMs === "number" ? papConfigRaw.deepIdleDelayMs : Number(process.env.IONIFY_PRODUCTION_PUBLISHING_ARTIFACTS_IDLE_MS ?? process.env.IONIFY_PAP_ARTIFACTS_IDLE_MS ?? papIdleDelayMs * 4);
  const papArtifactsIdleDelayMs = Number.isFinite(papArtifactsIdleDelayMsRaw) ? Math.max(papIdleDelayMs + 500, Math.min(12e4, Math.floor(papArtifactsIdleDelayMsRaw))) : Math.max(1e4, papIdleDelayMs * 4);
  const papCpuLoadFactorRaw = papConfigRaw && typeof papConfigRaw === "object" && typeof papConfigRaw.cpuLoadFactor === "number" ? papConfigRaw.cpuLoadFactor : Number(process.env.IONIFY_PRODUCTION_PUBLISHING_CPU_LOAD_FACTOR ?? 1.5);
  const papCpuLoadFactor = Number.isFinite(papCpuLoadFactorRaw) && papCpuLoadFactorRaw > 0 ? papCpuLoadFactorRaw : 1.5;
  const papBuildMode = resolveDevProductionPublishingBuildMode(papConfigRaw, process.env);
  let papTimer = null;
  let papRunning = false;
  let papRunningLevel = null;
  let papChild = null;
  let papContractsPublished = false;
  let papArtifactsPublished = false;
  let papDirty = false;
  let dependencyEnvironmentReconciling = false;
  const isProductionPublishingCpuPressured = () => {
    const parallelism = Math.max(1, typeof os.availableParallelism === "function" ? os.availableParallelism() : os.cpus().length || 1);
    return os.loadavg()[0] > parallelism * papCpuLoadFactor;
  };
  const cancelProductionPublication = (reason) => {
    if (!papChild || papChild.killed) return;
    papDirty = true;
    papArtifactsPublished = false;
    logInfo(`[publish] Canceling Production Publishing (${papRunningLevel}, ${reason})`);
    try {
      papChild.kill("SIGTERM");
    } catch {
    }
  };
  const cancelProductionArtifactsPublication = (reason) => {
    if (papRunningLevel === "artifacts") cancelProductionPublication(reason);
  };
  const scheduleProductionArtifactPublication = (reason, level = "contracts") => {
    if (!papEnabled || shuttingDown || dependencyEnvironmentReconciling) return;
    if (level === "artifacts" && !papArtifactsEnabled) return;
    if (level === "contracts" && papContractsPublished && !papDirty) {
      if (papArtifactsEnabled && !papArtifactsPublished) {
        scheduleProductionArtifactPublication("contracts-ready", "artifacts");
      }
      return;
    }
    if (level === "artifacts" && papArtifactsPublished && !papDirty) return;
    if (papTimer) clearTimeout(papTimer);
    const delayMs = level === "artifacts" ? papArtifactsIdleDelayMs : papIdleDelayMs;
    papTimer = setTimeout(() => {
      papTimer = null;
      if (shuttingDown) return;
      if (papRunning) {
        papDirty = true;
        return;
      }
      if (level === "artifacts") {
        if (activeRequests > 0 || isProductionPublishingCpuPressured()) {
          scheduleProductionArtifactPublication(activeRequests > 0 ? "active-requests" : "cpu-pressure", "artifacts");
          return;
        }
      }
      papRunning = true;
      papRunningLevel = level;
      void (async () => {
        let nextLevel = null;
        try {
          while (activeRequests > 0 && !shuttingDown) {
            await new Promise((resolve) => setTimeout(resolve, 250));
          }
          if (shuttingDown) return;
          const cliEntry = process.argv[1];
          if (!cliEntry || !fs7.existsSync(cliEntry)) {
            logWarn("[publish] Production publication skipped: CLI entry is not available for child handoff.");
            return;
          }
          if (level === "artifacts" && isProductionPublishingCpuPressured()) {
            scheduleProductionArtifactPublication("cpu-pressure", "artifacts");
            return;
          }
          logInfo(`[publish] Scheduling Production Publishing (${level}, ${reason})`);
          const child = spawn(
            process.execPath,
            [cliEntry, "publish", `--${level}`, "--mode", papBuildMode],
            {
              cwd: rootDir,
              env: {
                // OB-42 (AUTH-1): drop the keys dev's loadEnv injected from its own mode's .env
                // files; the child's loadEnv(papBuildMode) supplies the production-mode values,
                // so its optimization, define and env identity equal `ionify build --mode`.
                ...withoutInjectedEnv(process.env),
                NODE_ENV: "production",
                MODE: papBuildMode,
                IONIFY_MODE: papBuildMode
              },
              stdio: ["ignore", "ignore", "pipe"]
            }
          );
          papChild = child;
          let stderr = "";
          child.stderr?.on("data", (chunk) => {
            stderr += String(chunk);
            if (stderr.length > 4096) stderr = stderr.slice(-4096);
          });
          const exitCode = await new Promise((resolve) => {
            child.on("error", () => resolve(-1));
            child.on("exit", (code) => resolve(code));
          });
          if (exitCode === 0) {
            if (!papDirty) {
              if (level === "contracts") {
                papContractsPublished = true;
                papArtifactsPublished = false;
                nextLevel = papArtifactsEnabled ? "artifacts" : null;
              } else {
                papArtifactsPublished = true;
              }
              logInfo(`[publish] Production Publishing complete (${level})`);
            }
          } else if (!child.killed) {
            const suffix = stderr.trim() ? `: ${stderr.trim().split(/\r?\n/).slice(-2).join(" | ")}` : "";
            logWarn(`[publish] WARN: Production publication failed (exit=${exitCode})${suffix}`);
          }
        } finally {
          papChild = null;
          papRunning = false;
          papRunningLevel = null;
          if (papDirty && !shuttingDown) {
            papDirty = false;
            scheduleProductionArtifactPublication("dirty-after-run", "contracts");
          } else if (nextLevel && !shuttingDown) {
            scheduleProductionArtifactPublication(`${level}-complete`, nextLevel);
          }
        }
      })();
    }, delayMs);
    if (papTimer.unref) papTimer.unref();
  };
  const formatByteDelta = (bytes) => {
    const value = Math.max(0, Math.floor(bytes));
    if (value < 1024) return `${value}B`;
    const kb = value / 1024;
    if (kb < 1024) return `${Math.round(kb)}KB`;
    const mb = kb / 1024;
    if (mb < 1024) return `${mb.toFixed(1)}MB`;
    const gb = mb / 1024;
    return `${gb.toFixed(2)}GB`;
  };
  const featureSlimBuildQueue = [];
  let featureSlimBuildRunning = false;
  const featureSlimBuildTimers = /* @__PURE__ */ new Map();
  const scheduleFeatureSlimBuild = (group) => {
    if (!featurePacksEnabled || !packSlimmingEnabled) return;
    const existing = featureSlimBuildTimers.get(group);
    if (existing) clearTimeout(existing);
    featureSlimBuildTimers.set(
      group,
      setTimeout(() => {
        featureSlimBuildTimers.delete(group);
        if (!featureSlimBuildQueue.includes(group)) featureSlimBuildQueue.push(group);
        if (featureSlimBuildRunning) return;
        featureSlimBuildRunning = true;
        void (async () => {
          try {
            while (featureSlimBuildQueue.length) {
              const next = featureSlimBuildQueue.shift();
              if (!next) continue;
              const baseState = featureState.get(next);
              if (!baseState || baseState.status !== "ready" || !baseState.sharedFileName || !baseState.chunkGroupId) {
                continue;
              }
              if (!depUsageIndex) continue;
              while (activeRequests > 0) {
                await new Promise((r) => setTimeout(r, 250));
              }
              const baseEntries = Array.isArray(baseState.entries) ? baseState.entries : [];
              if (baseEntries.length === 0) continue;
              const usedByBase = /* @__PURE__ */ new Map();
              for (const entry of baseEntries) {
                const u = depUsageIndex.get(entry.fileName);
                if (!u) continue;
                if (u.hasNamespace || u.hasExportStar) continue;
                if (!Array.isArray(u.usedExports) || u.usedExports.length === 0) continue;
                usedByBase.set(entry.fileName, u.usedExports.slice());
              }
              if (usedByBase.size === 0) continue;
              const existingSlim = featureSlimState.get(next);
              if (existingSlim && existingSlim.status === "ready" && existingSlim.depsHash === depsHash && existingSlim.group === next && existingSlim.chunkGroupId && existingSlim.sharedFileName && Array.isArray(existingSlim.entries) && existingSlim.entries.length > 0) {
                const sharedPath = path5.join(depsRoot, existingSlim.sharedFileName);
                const byBase = new Map(existingSlim.entries.map((e) => [e.baseFileName, e]));
                const baseSet = new Set(baseEntries.map((e) => e.fileName));
                const inputsMatch = fs7.existsSync(sharedPath) && existingSlim.entries.every((e) => baseSet.has(e.baseFileName)) && baseEntries.every((base) => {
                  const entry = byBase.get(base.fileName);
                  if (!entry) return false;
                  if (entry.entryPath !== base.entryPath) return false;
                  if (!fs7.existsSync(path5.join(depsRoot, entry.wrapperFileName))) return false;
                  const expected = (usedByBase.get(base.fileName) ?? []).slice().sort();
                  const actual = Array.isArray(entry.usedExports) ? entry.usedExports.slice().sort() : [];
                  if (expected.length !== actual.length) return false;
                  for (let i = 0; i < expected.length; i++) {
                    if (expected[i] !== actual[i]) return false;
                  }
                  return true;
                });
                if (inputsMatch) {
                  continue;
                }
              }
              updateFeatureSlimState(next, {
                version: 1,
                depsHash,
                group: next,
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
              await depPublicationIdle();
              try {
                const chunked = native?.optimizeDependenciesChunked;
                if (!chunked) throw new Error("native.optimizeDependenciesChunked is not available");
                const start = Date.now();
                const result = chunked(
                  baseEntries.map((e) => {
                    const usedExports = usedByBase.get(e.fileName) ?? null;
                    return usedExports && usedExports.length > 0 ? { entryPath: e.entryPath, depsHash, usedExports } : { entryPath: e.entryPath, depsHash };
                  }),
                  ionifyDir,
                  "cover"
                );
                broadcastPeerDepWarnings(result?.peerDepWarnings ?? result?.peer_dep_warnings);
                const elapsed = Date.now() - start;
                const resultsArr = Array.isArray(result?.entries) ? result.entries : [];
                const outByEntryPath = /* @__PURE__ */ new Map();
                for (const item of resultsArr) {
                  const entryPath = item?.entry_path ?? item?.entryPath ?? null;
                  const outPath = item?.out_path ?? item?.outPath ?? null;
                  if (typeof entryPath !== "string" || typeof outPath !== "string") continue;
                  const canonicalEntryPath = (() => {
                    try {
                      return fs7.realpathSync(entryPath);
                    } catch {
                      return entryPath;
                    }
                  })();
                  outByEntryPath.set(canonicalEntryPath, path5.basename(outPath));
                }
                const slimEntries = [];
                for (const base of baseEntries) {
                  const canonicalBaseEntryPath = (() => {
                    try {
                      return fs7.realpathSync(base.entryPath);
                    } catch {
                      return base.entryPath;
                    }
                  })();
                  const wrapperFileName = outByEntryPath.get(canonicalBaseEntryPath) ?? base.fileName;
                  if (!fs7.existsSync(path5.join(depsRoot, wrapperFileName))) {
                    throw new Error(`Slim wrapper missing for ${base.packageLabel}: ${wrapperFileName}`);
                  }
                  slimEntries.push({
                    baseFileName: base.fileName,
                    wrapperFileName,
                    entryPath: base.entryPath,
                    packageLabel: base.packageLabel,
                    usedExports: usedByBase.get(base.fileName) ?? []
                  });
                }
                refreshDepsManifestIndex();
                const packGroup = publishedPackGroup(
                  slimEntries.map((entry) => ({ fileName: entry.wrapperFileName })),
                  (fileName) => depsManifestIndex.get(fileName)
                );
                const sharedOut = packGroup ? path5.join(depsRoot, packGroup.sharedFileName) : null;
                if (sharedOut && !fs7.existsSync(sharedOut)) throw new Error("Slim shared chunk not found on disk");
                updateFeatureSlimState(next, {
                  version: 1,
                  depsHash,
                  group: next,
                  updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
                  status: "ready",
                  chunkGroupId: packGroup?.chunkGroupId ?? null,
                  sharedFileName: packGroup?.sharedFileName ?? null,
                  entries: slimEntries
                });
                const fullSharedPath = path5.join(depsRoot, baseState.sharedFileName);
                const fullBytes = fs7.existsSync(fullSharedPath) ? fs7.statSync(fullSharedPath).size : 0;
                const slimBytes = sharedOut ? fs7.statSync(sharedOut).size : 0;
                const saved = fullBytes > 0 && slimBytes > 0 ? fullBytes - slimBytes : 0;
                const savedLabel = saved > 0 ? ` (-${formatByteDelta(saved)})` : "";
                logInfo(`Slim pack ready: ${next}${savedLabel}`);
              } catch (err) {
                updateFeatureSlimState(next, {
                  version: 1,
                  depsHash,
                  group: next,
                  updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
                  status: "failed",
                  chunkGroupId: null,
                  sharedFileName: null,
                  entries: featureSlimState.get(next)?.entries ?? [],
                  error: String(err)
                });
                logWarn(`[deps] WARN: Feature pack slimming failed (${next}): ${String(err)}`);
              }
            }
          } finally {
            featureSlimBuildRunning = false;
          }
        })();
      }, 800)
    );
  };
  const enqueueFeatureBuild = (group) => {
    if (!featurePacksEnabled) return;
    if (!featureBuildQueue.includes(group)) {
      featureBuildQueue.push(group);
    }
    if (featureBuildRunning) return;
    featureBuildRunning = true;
    void (async () => {
      try {
        while (featureBuildQueue.length) {
          const next = featureBuildQueue.shift();
          if (!next) continue;
          while (activeRequests > 0) {
            await new Promise((r) => setTimeout(r, 250));
          }
          const state = featureState.get(next);
          const entries = Array.isArray(state?.entries) ? state.entries.slice() : [];
          if (!hasPositivePackRequestSavings(entries.length)) continue;
          updateFeatureState(next, {
            version: 1,
            depsHash,
            group: next,
            updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
            status: "building",
            chunkGroupId: null,
            sharedFileName: null,
            entries
          });
          await depPublicationIdle();
          try {
            const chunked = native?.optimizeDependenciesChunked;
            if (!chunked) throw new Error("native.optimizeDependenciesChunked is not available");
            const start = Date.now();
            const result = chunked(entries.map((e) => ({ entryPath: e.entryPath, depsHash })), ionifyDir, "cover");
            const resolvedEntries2 = resolveChunkedPackEntries(
              entries,
              Array.isArray(result?.entries) ? result.entries.map((item) => ({
                entryPath: item?.entry_path ?? item?.entryPath ?? null,
                outPath: item?.out_path ?? item?.outPath ?? null
              })) : []
            );
            broadcastPeerDepWarnings(result?.peerDepWarnings ?? result?.peer_dep_warnings);
            const elapsed = Date.now() - start;
            refreshDepsManifestIndex();
            const packGroup = publishedPackGroup(resolvedEntries2, (fileName) => depsManifestIndex.get(fileName));
            const ok = (!packGroup || fs7.existsSync(path5.join(depsRoot, packGroup.sharedFileName))) && resolvedEntries2.every(
              (entry) => depsManifestIndex.has(entry.fileName) && fs7.existsSync(path5.join(depsRoot, entry.fileName))
            );
            if (!ok) {
              throw new Error("Feature pack optimizer did not produce expected outputs");
            }
            for (const entry of resolvedEntries2) {
              upsertObservedPackEntry(featureObserved, entry);
            }
            updateFeatureState(next, {
              version: 1,
              depsHash,
              group: next,
              updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
              status: "ready",
              chunkGroupId: packGroup?.chunkGroupId ?? null,
              sharedFileName: packGroup?.sharedFileName ?? null,
              entries: resolvedEntries2
            });
            logInfo(
              `[deps] \u2713 Feature pack ready (${next}) group=${packGroup?.chunkGroupId ?? "none"} members=${resolvedEntries2.length} (${elapsed}ms). Reload to apply.`
            );
            if (packSlimmingEnabled) scheduleFeatureSlimBuild(next);
          } catch (err) {
            updateFeatureState(next, {
              version: 1,
              depsHash,
              group: next,
              updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
              status: "failed",
              chunkGroupId: null,
              sharedFileName: null,
              entries,
              error: String(err)
            });
            logWarn(`[deps] WARN: Feature pack build failed (${next}): ${String(err)}`);
          }
        }
      } finally {
        featureBuildRunning = false;
      }
    })();
  };
  const scheduleFeatureBuild = (group) => {
    if (!featurePacksEnabled) return;
    const plannedSignature = plannedFeatureGroups.get(group);
    if (!plannedSignature) return;
    const existing = featureBuildTimers.get(group);
    if (existing) clearTimeout(existing);
    featureBuildTimers.set(
      group,
      setTimeout(() => {
        featureBuildTimers.delete(group);
        enqueueFeatureBuild(group);
      }, 600)
    );
  };
  const recordFeatureCandidate = (entry) => {
    if (!featurePacksEnabled) return;
    if (!entry.fileName || !entry.entryPath) return;
    if (!fs7.existsSync(entry.entryPath)) return;
    const fileName = canonicalFileNameForEntry(entry.fileName, entry.entryPath);
    if (vendorDepFileNames.has(fileName) || isCoreSingletonDepFileName(fileName)) return;
    const wasNew = upsertObservedPackEntry(featureObserved, {
      entryPath: entry.entryPath,
      fileName,
      packageLabel: entry.packageLabel,
      packageName: entry.packageName
    });
    if (!wasNew && featurePackFileNameToChunkGroup.has(fileName)) return;
    replanFeaturePacks();
  };
  const seedFeatureCandidatesFromUsageIndex = (index) => {
    if (!featurePacksEnabled || !index) return;
    let changed = false;
    for (const usage of index.values()) {
      if (!usage?.fileName || !usage?.entryPath || !usage?.packageName) continue;
      if (!fs7.existsSync(usage.entryPath)) continue;
      const fileName = canonicalFileNameForEntry(usage.fileName, usage.entryPath);
      if (vendorDepFileNames.has(fileName) || isCoreSingletonDepFileName(fileName)) continue;
      const subpath = typeof getDepEntry(fileName)?.subpath === "string" ? getDepEntry(fileName)?.subpath ?? null : computeSubpathFromEntryPath(usage.entryPath);
      const wasNew = upsertObservedPackEntry(featureObserved, {
        entryPath: usage.entryPath,
        fileName,
        packageLabel: formatDepLabel(usage.packageName, subpath),
        packageName: usage.packageName
      });
      if (wasNew || !featurePackFileNameToChunkGroup.has(fileName)) {
        changed = true;
      }
    }
    if (changed) {
      replanFeaturePacks();
    }
  };
  if (featurePacksEnabled && depUsageIndex) {
    seedFeatureCandidatesFromUsageIndex(depUsageIndex);
  } else if (featurePacksEnabled && featureObserved.size > 0) {
    replanFeaturePacks();
  }
  const pkgNameFromLabel = (label) => {
    if (!label) return null;
    const at = label.lastIndexOf("@");
    if (at <= 0) return null;
    return label.slice(0, at) || null;
  };
  const observeDepForPackPlanning = (fileName) => {
    if (!manualPacksEnabled && !featurePacksEnabled) return;
    if (!fileName.endsWith(".js")) return;
    if (fileName.startsWith("shared.") || fileName.startsWith("vendor.") || fileName.startsWith("vendor-pack.")) {
      return;
    }
    if (fileName === getVendorPackFileName()) return;
    const entryFromManifest = depsManifestIndex.get(fileName);
    const entryFromRegistry = getDepEntry(fileName);
    const entryPath = entryFromManifest?.entryPath ?? entryFromRegistry?.entryPath;
    if (!entryPath || !fs7.existsSync(entryPath)) return;
    const packageLabel = entryFromRegistry?.packageName ? formatDepLabel(entryFromRegistry.packageName, entryFromRegistry.subpath) : entryFromManifest?.packageLabel ?? fileName;
    const packageName = entryFromRegistry?.packageName ?? pkgNameFromLabel(entryFromManifest?.packageLabel) ?? null;
    const subpath = typeof entryFromRegistry?.subpath === "string" ? entryFromRegistry.subpath : null;
    if (manualPacksEnabled) {
      recordManualCandidate({
        fileName,
        entryPath,
        packageLabel,
        packageName,
        subpath
      });
    }
    if (featurePacksEnabled) {
      recordFeatureCandidate({
        fileName,
        entryPath,
        packageLabel,
        packageName
      });
    }
  };
  let featurePackRoutingHashCache = null;
  let vendorPackV2RoutingHashCache = null;
  const resolveReactRefreshRuntimeImportStatement = () => {
    let packImport = null;
    if (manualPacksEnabled && manualHasCore && native?.resolveModule) {
      try {
        const coreState = manualState.get("core");
        const coreChunkGroupId = coreState?.status === "ready" ? coreState.chunkGroupId : null;
        const corePackFileName = coreChunkGroupId ? `vendor-pack.manual.core.${coreChunkGroupId}.js` : null;
        if (corePackFileName && fs7.existsSync(path5.join(depsRoot, corePackFileName))) {
          const r = native.resolveModule("react-refresh/runtime", rootDir);
          const fsPath = r?.fsPath ?? r?.fs_path ?? null;
          if (fsPath && typeof fsPath === "string") {
            const pkg = r?.pkg ?? null;
            const packageName = typeof pkg?.name === "string" ? pkg.name : "react-refresh";
            const packageVersion = typeof pkg?.version === "string" ? pkg.version : "0.0.0";
            const subpath = computeSubpathForDep(fsPath, pkg);
            const fileName = registerDepEntry({
              entryPath: fsPath,
              packageName,
              packageVersion,
              subpath
            }).fileName;
            if (!isCoreSingletonDepFileName(fileName)) {
              const routedPack = vendorPackV2.fileNameToPackFile.get(fileName) ?? null;
              if (routedPack === corePackFileName) {
                const memberKey = vendorPackV2MemberKey(fileName);
                packImport = `import { __ionify_vp_${memberKey}__default as RefreshRuntime } from "${depsRuntimeUrl(corePackFileName)}"`;
              }
            }
          }
        }
      } catch {
        packImport = null;
      }
    }
    if (packImport) return packImport;
    let reactRefreshImport = null;
    try {
      const resolved = native?.resolveModule?.("react-refresh/runtime", rootDir);
      const fsPath = resolved?.fsPath ?? resolved?.fs_path ?? null;
      const pkg = resolved?.pkg ?? null;
      if (typeof fsPath === "string") {
        const packageName = typeof pkg?.name === "string" ? pkg.name : "react-refresh";
        const packageVersion = typeof pkg?.version === "string" ? pkg.version : "0.0.0";
        const subpath = computeSubpathForDep(fsPath, pkg);
        const fileName = registerDepEntry({
          entryPath: fsPath,
          packageName,
          packageVersion,
          subpath
        }).fileName;
        reactRefreshImport = depsRuntimeUrl(fileName);
      }
    } catch {
      reactRefreshImport = null;
    }
    if (!reactRefreshImport) {
      try {
        const ionifyRequire = createRequire(import.meta.url);
        const reactRefreshPath = ionifyRequire.resolve("react-refresh/runtime");
        const reactRefreshPkgPath = ionifyRequire.resolve("react-refresh/package.json");
        const reactRefreshPkg = JSON.parse(fs7.readFileSync(reactRefreshPkgPath, "utf8"));
        const fileName = registerDepEntry({
          entryPath: reactRefreshPath,
          packageName: "react-refresh",
          packageVersion: typeof reactRefreshPkg?.version === "string" && reactRefreshPkg.version.trim().length > 0 ? reactRefreshPkg.version : "0.0.0",
          subpath: computeSubpathFromEntryPath(reactRefreshPath)
        }).fileName;
        reactRefreshImport = depsRuntimeUrl(fileName);
      } catch (err) {
        logError("Failed to resolve react-refresh/runtime", err);
        return null;
      }
    }
    return `import RefreshRuntime from "${reactRefreshImport}"`;
  };
  const buildHmrClientAssetCode = () => {
    try {
      const hmrAsset = readClientAsset("hmr.js");
      if (reactRefreshSessionOff()) return `${hmrAsset}
`;
      const refreshAsset = readClientAsset("react-refresh-runtime.js");
      const refreshImport = resolveReactRefreshRuntimeImportStatement();
      if (!refreshImport) return null;
      const refreshCode = refreshAsset.replace(
        'import RefreshRuntime from "react-refresh/runtime"',
        refreshImport
      );
      return `${hmrAsset}

${refreshCode}
`;
    } catch (err) {
      logError("Failed to build HMR client asset", err);
      return null;
    }
  };
  const getFeaturePackRoutingHash = () => {
    if (!featurePacksEnabled) return null;
    const indexPath = featurePackIndexPath();
    if (!fs7.existsSync(indexPath)) return null;
    try {
      const stat = fs7.statSync(indexPath);
      if (featurePackRoutingHashCache && featurePackRoutingHashCache.mtimeMs === stat.mtimeMs && featurePackRoutingHashCache.size === stat.size) {
        return featurePackRoutingHashCache.hash;
      }
      const raw = JSON.parse(fs7.readFileSync(indexPath, "utf8"));
      const hash = hashFeaturePackRoutingIndex(
        raw,
        depsHash,
        DEPS_OPTIMIZER_OUTPUT_VERSION
      );
      featurePackRoutingHashCache = { mtimeMs: stat.mtimeMs, size: stat.size, hash };
      return hash;
    } catch {
      featurePackRoutingHashCache = null;
      return null;
    }
  };
  const getVendorPackV2RoutingHash = () => {
    const indexPath = vendorPackV2IndexPath();
    if (!fs7.existsSync(indexPath)) return null;
    try {
      const stat = fs7.statSync(indexPath);
      if (vendorPackV2RoutingHashCache && vendorPackV2RoutingHashCache.mtimeMs === stat.mtimeMs && vendorPackV2RoutingHashCache.size === stat.size) {
        return vendorPackV2RoutingHashCache.hash;
      }
      const raw = JSON.parse(fs7.readFileSync(indexPath, "utf8"));
      const hash = hashVendorPackV2RoutingIndex(
        raw,
        depsHash,
        DEPS_OPTIMIZER_OUTPUT_VERSION
      );
      vendorPackV2RoutingHashCache = { mtimeMs: stat.mtimeMs, size: stat.size, hash };
      return hash;
    } catch {
      vendorPackV2RoutingHashCache = null;
      return null;
    }
  };
  const computeTransformHash = (baseHash) => {
    const parts = [];
    parts.push(`reactRefreshHmr:${REACT_REFRESH_HMR_CONTRACT_VERSION}`);
    parts.push(`depsRouting:${depsHash}:${DEPS_OPTIMIZER_OUTPUT_VERSION}`);
    parts.push(`vendorPackV2Policy:${VENDOR_PACK_V2_REWRITE_POLICY_VERSION}`);
    const featureHash = getFeaturePackRoutingHash();
    if (featureHash) parts.push(`featurePacks:${featureHash}`);
    parts.push(`vendorPackV2Facts:1`);
    if (parts.length === 0) return baseHash;
    return getCacheKey(`${baseHash}|${parts.join("|")}`);
  };
  const rewriteIonifySharedChunkImportsForVendorPackV2 = (code) => {
    if (!code.startsWith("// Ionify Shared Chunk")) return null;
    if (!vendorPacksEnabled) return null;
    if (vendorPackV2.fileNameToPackFile.size === 0) return null;
    if (!code.includes(`${DEPS_PREFIX}`)) return null;
    const modulesMarker = "\nconst __ionifyModules";
    const cutIndex = code.indexOf(modulesMarker);
    const headEnd = cutIndex === -1 ? Math.min(code.length, 8 * 1024) : cutIndex;
    const head = code.slice(0, headEnd);
    const tail = code.slice(headEnd);
    const lines = head.split("\n");
    let mutated = false;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i] ?? "";
      const trimmed = line.trim();
      if (!trimmed) continue;
      if (trimmed.startsWith("//")) continue;
      if (!trimmed.startsWith("import ")) break;
      const defMatch = trimmed.match(/^import\s+([A-Za-z0-9_$]+)\s+from\s+["']\/@deps\/([^"']+)["'];?\s*$/);
      if (defMatch) {
        const local = defMatch[1];
        const depFileName = depsFileNameFromRuntimeUrl(`${DEPS_PREFIX}${defMatch[2]}`);
        if (!depFileName) continue;
        if (isCoreSingletonDepFileName(depFileName)) continue;
        const packFileName = vendorPackV2.fileNameToPackFile.get(depFileName) ?? null;
        if (!packFileName) continue;
        if (!fs7.existsSync(path5.join(depsRoot, packFileName))) continue;
        const memberKey = vendorPackV2MemberKey(depFileName);
        lines[i] = `import { __ionify_vp_${memberKey}__default as ${local} } from "${depsRuntimeUrl(packFileName)}";`;
        mutated = true;
        continue;
      }
      const nsMatch = trimmed.match(
        /^import\s+\*\s+as\s+([A-Za-z0-9_$]+)\s+from\s+["']\/@deps\/([^"']+)["'];?\s*$/
      );
      if (nsMatch) {
        const local = nsMatch[1];
        const depFileName = depsFileNameFromRuntimeUrl(`${DEPS_PREFIX}${nsMatch[2]}`);
        if (!depFileName) continue;
        if (isCoreSingletonDepFileName(depFileName)) continue;
        const packFileName = vendorPackV2.fileNameToPackFile.get(depFileName) ?? null;
        if (!packFileName) continue;
        if (!fs7.existsSync(path5.join(depsRoot, packFileName))) continue;
        const memberKey = vendorPackV2MemberKey(depFileName);
        lines[i] = `import { __ionify_vp_${memberKey}__ns as ${local} } from "${depsRuntimeUrl(packFileName)}";`;
        mutated = true;
        continue;
      }
    }
    if (!mutated) return null;
    return `${lines.join("\n")}${tail}`;
  };
  const transformer = new TransformEngine({ casRoot, versionHash: configHash });
  const baseCasExts = /* @__PURE__ */ new Set([
    ".js",
    ".jsx",
    ".ts",
    ".tsx",
    ".mjs",
    ".cjs",
    ".mts",
    ".cts"
  ]);
  let baseCasPool = null;
  const pendingBaseCas = /* @__PURE__ */ new Map();
  let shuttingDown = false;
  const getBaseCasPool = () => {
    if (baseCasPool) return baseCasPool;
    baseCasPool = new TransformWorkerPool({ size: 1 });
    return baseCasPool;
  };
  const ensureBaseCasTransform = async (opts) => {
    const ext = opts.ext.toLowerCase();
    if (!baseCasExts.has(ext)) return;
    if (opts.filePath.includes(`${path5.sep}node_modules${path5.sep}`)) return;
    if (!opts.baseHash) return;
    const dir = getCasArtifactPath(casRoot, configHash, opts.baseHash);
    const outFile = path5.join(dir, "transformed.js");
    if (fs7.existsSync(outFile)) return;
    const existing = pendingBaseCas.get(opts.baseHash);
    if (existing) {
      await existing;
      return;
    }
    const jobPromise = (async () => {
      try {
        const pool = getBaseCasPool();
        const result = await pool.run({
          id: opts.baseHash,
          filePath: opts.filePath,
          ext,
          code: opts.code
        });
        if (result.error) {
          logWarn(`[CAS] base transform failed for ${opts.filePath}: ${result.error}`);
          return;
        }
        try {
          fs7.mkdirSync(dir, { recursive: true });
          const tmp = `${outFile}.tmp-${process.pid}-${Date.now()}`;
          fs7.writeFileSync(tmp, result.code, "utf8");
          fs7.renameSync(tmp, outFile);
          if (result.map) {
            const mapFile = `${outFile}.map`;
            const tmpMap = `${mapFile}.tmp-${process.pid}-${Date.now()}`;
            fs7.writeFileSync(tmpMap, result.map, "utf8");
            fs7.renameSync(tmpMap, mapFile);
          }
        } catch {
        }
      } finally {
        pendingBaseCas.delete(opts.baseHash);
      }
    })();
    pendingBaseCas.set(opts.baseHash, jobPromise);
    await jobPromise;
  };
  const pendingWatchedDeps = /* @__PURE__ */ new Set();
  const awaitedWatchedDeps = /* @__PURE__ */ new Set();
  let pendingWatchFlush = false;
  const scheduleDependencyWatches = (depsAbs, awaited = false) => {
    if (shuttingDown) return;
    for (const dep of depsAbs) {
      if (awaited && typeof dep === "string") awaitedWatchedDeps.add(dep);
      if (typeof dep === "string" && dep.length > 0) pendingWatchedDeps.add(dep);
    }
    if (pendingWatchFlush || pendingWatchedDeps.size === 0) return;
    pendingWatchFlush = true;
    setImmediate(() => {
      if (shuttingDown) {
        pendingWatchFlush = false;
        pendingWatchedDeps.clear();
        return;
      }
      pendingWatchFlush = false;
      const batch = Array.from(pendingWatchedDeps);
      pendingWatchedDeps.clear();
      for (const dep of batch) {
        try {
          watcher.watchFile(dep, { allowMissing: awaitedWatchedDeps.delete(dep) });
          if (path5.basename(dep).startsWith("index.")) {
            const above = path5.dirname(path5.dirname(dep));
            const fromRoot = path5.relative(rootDir, above);
            if (!fromRoot.startsWith("..") && !path5.isAbsolute(fromRoot)) watcher.watchDirectory(above);
          }
        } catch {
        }
      }
    });
  };
  const awaitedImports = /* @__PURE__ */ new Map();
  const awaitingImporters = /* @__PURE__ */ new Set();
  const staleResolutions = /* @__PURE__ */ new Set();
  const isUnresolvedImport = (err) => err instanceof Error && err.code === "IONIFY_UNRESOLVED_IMPORT" && Array.isArray(err.candidates);
  const awaitImports = (files, importers) => {
    for (const file of files) {
      let waiting = awaitedImports.get(file);
      if (!waiting) awaitedImports.set(file, waiting = /* @__PURE__ */ new Set());
      for (const importer of importers) {
        waiting.add(importer);
        awaitingImporters.add(importer);
      }
    }
    scheduleDependencyWatches(files, true);
  };
  const forgetAwaiting = (importer) => {
    if (!awaitingImporters.delete(importer)) return;
    for (const [file, waiting] of awaitedImports) {
      if (!waiting.delete(importer) || waiting.size) continue;
      awaitedImports.delete(file);
      if (!fs7.existsSync(file)) watcher.unwatchFile(file);
    }
  };
  const runTransform = async (ctx) => {
    const abs = path5.resolve(ctx.path);
    try {
      const result = await transformer.run(staleResolutions.has(abs) ? { ...ctx, fresh: true } : ctx);
      staleResolutions.delete(abs);
      forgetAwaiting(abs);
      return result;
    } catch (err) {
      if (isUnresolvedImport(err)) {
        staleResolutions.add(abs);
        awaitImports(err.candidates, [abs]);
      }
      throw err;
    }
  };
  const noteMissingModule = (absPath) => {
    const url2 = normalizeUrlFromFs(rootDir, absPath);
    const importers = hmrModules.importersOf(url2);
    if (!importers.length) return;
    forgetResolutionsTo(absPath);
    for (const importer of importers) staleResolutions.add(importer);
    awaitImports([absPath], importers);
    hmr.broadcastError(
      {
        message: `Failed to load ${url2}: the file does not exist. Imported by ${importers.map((importer) => path5.relative(rootDir, importer)).join(", ")}.`
      },
      { retainKey: url2, imported: true }
    );
  };
  const scheduleBaseCasTransform = (opts) => {
    if (shuttingDown) return;
    setImmediate(() => {
      if (shuttingDown) return;
      void ensureBaseCasTransform(opts).catch(() => {
      });
    });
  };
  const graph = new Graph(rawVersionInputs, { ionifyDir });
  const registerDevCssGraphSources = () => {
    return registerCssDemandGraphSourceFiles(
      rootDir,
      graph.listFilesByKind("js").filter((filePath) => {
        if (filePath.includes("node_modules") || filePath.includes(`${path5.sep}.ionify${path5.sep}`)) return false;
        const clean2 = filePath.split("?")[0].split("#")[0].toLowerCase();
        return clean2.endsWith(".js") || clean2.endsWith(".jsx") || clean2.endsWith(".ts") || clean2.endsWith(".tsx") || clean2.endsWith(".mdx");
      })
    );
  };
  const federationRemoteBindings = collectFederationRemoteImportBindings(userConfig, rootDir);
  const resolveTransformedRuntimeGraphDeps = (runtimeDependencies, importerAbs, fallbackStaticDeps, fallbackDynamicDeps = []) => {
    if (!Array.isArray(runtimeDependencies)) {
      return { deps: fallbackStaticDeps, dynamicDeps: fallbackDynamicDeps, staticLocalDeps: [] };
    }
    const staticSpecs = runtimeDependencies.filter((dependency) => dependency.kind === "static").map((dependency) => dependency.specifier);
    const dynamicSpecs = runtimeDependencies.filter((dependency) => dependency.kind === "dynamic").map((dependency) => dependency.specifier);
    const staticClassified = classifyImportSpecifiersForGraph2(
      staticSpecs,
      importerAbs,
      configuredExternalSpecifiers
    );
    const dynamicClassified = classifyImportSpecifiersForGraph2(
      dynamicSpecs,
      importerAbs,
      configuredExternalSpecifiers
    );
    const localRuntimeDeps = [
      ...staticClassified.localDeps,
      ...dynamicClassified.localDeps
    ];
    recordDepLeafGraphNodes(localRuntimeDeps);
    enqueueLocalGraphCompletion(localRuntimeDeps);
    scheduleDependencyWatches(localRuntimeDeps);
    return {
      staticLocalDeps: staticClassified.localDeps,
      deps: rewriteFederationGraphEdgeIds(
        [...staticClassified.localDeps, ...staticClassified.externalDeps],
        federationRemoteBindings
      ),
      dynamicDeps: rewriteFederationGraphEdgeIds(
        [...dynamicClassified.localDeps, ...dynamicClassified.externalDeps],
        federationRemoteBindings
      )
    };
  };
  if (userConfig?.federation) {
    syncFederationGraphNodes(graph, buildFederationConfigGraphNodes(userConfig, rootDir));
  }
  if (native?.initAstCache) {
    const versionHash = JSON.stringify(rawVersionInputs);
    native.initAstCache(versionHash);
    logInfo(`AST cache initialized with version hash`);
    if (native?.astCacheWarmup) {
      try {
        native.astCacheWarmup();
      } catch (err) {
        logWarn(`AST cache warmup skipped: ${err}`);
      }
    }
    if (native?.astCacheStats) {
      try {
        const stats = native.astCacheStats();
        const entries = stats.total_entries ?? stats.totalEntries ?? 0;
        const sizeBytes = stats.total_size_bytes ?? stats.totalSizeBytes ?? 0;
        const hits = stats.total_hits ?? stats.totalHits ?? 0;
        const hitRate = stats.hit_rate ?? stats.hitRate ?? 0;
        logInfo(`[AST Cache] entries=${entries}, size=${sizeBytes} bytes, hits=${hits}, hitRate=${hitRate}`);
      } catch {
      }
    }
  }
  const moduleResolver = new ModuleResolver(rootDir, {
    extensions: [".ts", ".tsx", ".js", ".jsx", ".json", ".mjs"],
    conditions: ["import", "default"],
    mainFields: ["module", "main"],
    ...userConfig?.resolve || {}
  });
  await applyRegisteredLoaders(transformer, userConfig);
  const hmr = new HMRServer();
  const reloadDocuments = (payload) => {
    if (servedDepRouteReloadTimer) {
      clearTimeout(servedDepRouteReloadTimer);
      servedDepRouteReloadTimer = null;
    }
    servedDepRoutesLive.clear();
    hmr.broadcastDocumentReload("dependency-generation", payload);
  };
  const supersededDepReloads = /* @__PURE__ */ new Set();
  const noteSupersededDepRequest = (entryPath, outFile) => {
    if (supersededDepReloads.has(outFile)) return;
    let current = null;
    for (const [candidate, entry] of depsManifestIndex) {
      if (entry.routeActive && entry.entryPath === entryPath) {
        current = candidate;
        break;
      }
    }
    if (!current || current === outFile) return;
    supersededDepReloads.add(outFile);
    if (servedDepRouteReloadTimer) return;
    servedDepRouteReloadTimer = setTimeout(() => {
      servedDepRouteReloadTimer = null;
      logInfo("[deps] A page asked for a dependency artifact its route has left; reloading clients");
      reloadDocuments({ previous: depsHash, current: depsHash });
    }, 120);
    if (servedDepRouteReloadTimer.unref) servedDepRouteReloadTimer.unref();
  };
  const reconcileServedDepRoutes = () => {
    if (servedDepRoutes.size === 0) return;
    const selected = /* @__PURE__ */ new Map();
    for (const [outFile, entry] of depsManifestIndex) {
      if (entry.routeActive) selected.set(entry.entryPath, outFile);
    }
    let moved = false;
    let running = false;
    for (const [entryPath, served] of servedDepRoutes) {
      const current = selected.get(entryPath);
      if (current && current !== served) {
        servedDepRoutes.set(entryPath, current);
        moved = true;
        running ||= servedDepRoutesLive.has(entryPath);
      }
    }
    if (moved) scheduleLinkedSourceWatch();
    if (!running || servedDepRouteReloadTimer) return;
    servedDepRouteReloadTimer = setTimeout(() => {
      servedDepRouteReloadTimer = null;
      logInfo("[deps] A served dependency route moved to another publication; reloading clients");
      reloadDocuments({ previous: depsHash, current: depsHash });
    }, 120);
    if (servedDepRouteReloadTimer.unref) servedDepRouteReloadTimer.unref();
  };
  depsIndexRefreshed = reconcileServedDepRoutes;
  let refusedGenerationReloadTimer = null;
  let refusedGenerations = { store: depsHash, reasons: /* @__PURE__ */ new Set() };
  const refuseDependencyGeneration = (res, reason, reload = true) => {
    if (refusedGenerations.store !== depsHash) refusedGenerations = { store: depsHash, reasons: /* @__PURE__ */ new Set() };
    reload &&= !refusedGenerations.reasons.has(reason);
    if (reload) refusedGenerations.reasons.add(reason);
    logWarn(`[deps] ${reason}${reload ? "; reloading clients" : ""}`);
    res.statusCode = 409;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.end(reason);
    if (!reload || refusedGenerationReloadTimer) return;
    refusedGenerationReloadTimer = setTimeout(() => {
      refusedGenerationReloadTimer = null;
      reloadDocuments({ previous: depsHash, current: depsHash });
    }, 120);
    refusedGenerationReloadTimer.unref?.();
  };
  const openWorkerRequest = (req, res) => {
    const worker = readWorkerRequest(
      req.url || "/",
      headerValue(req.headers["sec-fetch-dest"]),
      headerValue(req.headers["sec-fetch-mode"]),
      headerValue(req.headers.referer)
    );
    if (req.headers.referer) req.headers.referer = withoutRealm(req.headers.referer);
    if (!worker) return null;
    req.url = worker.url;
    if (worker.starts) worker.context ??= dplReferences.start(provenRouteSet()?.hash ?? null);
    const { context } = worker;
    if (context === null || req.method !== "GET") return worker;
    const asked = { encoding: req.headers["accept-encoding"], match: req.headers["if-none-match"] };
    delete req.headers["accept-encoding"];
    delete req.headers["if-none-match"];
    holdJavaScript(res, (contentType, code) => {
      const name = worker.url.startsWith(DEPS_PREFIX) ? worker.url.slice(DEPS_PREFIX.length).replace(/[?#].*$/s, "") : null;
      if (name !== null && !parseDplReference(name) && !isDplArtifactFileName(name) && !dplReferences.resolveRoute(context, name)) {
        const refusal = dplReferences.join(context, name);
        if (refusal) return refuseDependencyGeneration(res, refusal.reason);
      }
      let body = code;
      try {
        body = worker.starts ? workerEntry(code, worker.url, context) : inRealm(code, worker.url, context);
      } catch {
      }
      delete res[DEPENDENCY_MODULE_HOOK];
      delete res[DEPENDENCY_CONDITIONAL];
      if (asked.encoding !== void 0) req.headers["accept-encoding"] = asked.encoding;
      if (asked.match !== void 0) req.headers["if-none-match"] = asked.match;
      const bytes = Buffer.from(body, "utf8");
      sendBuffer(req, res, 200, contentType, bytes, { etag: weakEtagFromContent("worker", bytes), cacheControl: "no-cache" });
    });
    return worker;
  };
  const peerDepWarningSet = /* @__PURE__ */ new Set();
  const peerDepWarningLog = [];
  function broadcastPeerDepWarnings(warnings) {
    if (!warnings || warnings.length === 0) return;
    const freshWarnings = [];
    for (const msg of warnings) {
      if (typeof msg !== "string" || msg.length === 0 || peerDepWarningSet.has(msg)) continue;
      peerDepWarningSet.add(msg);
      peerDepWarningLog.push(msg);
      freshWarnings.push(msg);
    }
    if (freshWarnings.length === 0) return;
    for (const msg of freshWarnings) {
      logWarn(`[deps] ${msg}`);
    }
    hmr.broadcastEvent("peer-dep-warning", { warnings: peerDepWarningLog.slice() }, { retain: true });
  }
  const envFromFiles = loadEnv(envMode, rootDir);
  process.env.NODE_ENV = process.env.NODE_ENV ?? "development";
  process.env.MODE = envMode;
  const envValues = {
    ...envFromFiles,
    NODE_ENV: process.env.NODE_ENV,
    MODE: process.env.MODE
  };
  const envPrefix = userConfig?.envPrefix || ["VITE_", "IONIFY_"];
  const defineConfig = buildDefineConfig(userConfig?.define, envValues, envPrefix);
  const effectiveNodeEnv = resolveEffectiveNodeEnv(userConfig?.define, process.env.NODE_ENV);
  const requestedFastRefresh = userConfig?.fastRefresh;
  const reactRefreshSession = resolveReactRefreshSession({
    effectiveNodeEnv: effectiveNodeEnv.value,
    fromDefine: effectiveNodeEnv.fromDefine,
    fastRefresh: requestedFastRefresh
  });
  setReactRefreshSession(reactRefreshSession);
  if (!reactRefreshSession.active && requestedFastRefresh !== false) {
    logInfo(`[dev] React Refresh is off: ${reactRefreshSession.reason}; changed modules are hot-replaced or reloaded`);
  }
  publishDependencyDefine(defineConfig, ionifyDir);
  logInfo(`[define] ${Object.keys(defineConfig).length} replacements configured`);
  const devDeploymentBase = normalizeDeploymentBase(userConfig?.base);
  if (devDeploymentBase.kind !== "root") {
    logInfo(`[dev] base ${devDeploymentBase.value} applies to the production build; Dev serves at "/" (BASE_URL "/")`);
  }
  const envEnabledExts = /* @__PURE__ */ new Set([
    ".html",
    ".js",
    ".mjs",
    ".cjs",
    ".ts",
    ".tsx",
    ".jsx"
  ]);
  const applyEnvPlaceholders = (input, extname) => {
    if (!envEnabledExts.has(extname)) return input;
    return substituteEnvPlaceholders(input, envValues, envPrefix);
  };
  const parseJsonBody = async (req) => {
    const chunks = [];
    await new Promise((resolve, reject) => {
      req.on("data", (chunk) => chunks.push(chunk));
      req.on("end", () => resolve());
      req.on("error", (err) => reject(err));
    });
    if (!chunks.length) return null;
    const raw = Buffer.concat(chunks).toString("utf8");
    if (!raw.trim()) return null;
    return JSON.parse(raw);
  };
  const sendJson = (res, status, payload) => {
    const body = JSON.stringify(payload);
    res.writeHead(status, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    });
    res.end(body);
  };
  const hmrModules = new HmrModuleGraph();
  const settleUnimportedErrors = () => hmr.settleUnimported((url2) => hmrModules.isImported(url2));
  let linkedSourceServed = false;
  const linkedPackagesAtStart = (() => {
    if (!linkedSourceServingEnabled()) return false;
    try {
      const pkg = JSON.parse(fs7.readFileSync(path5.join(rootDir, "package.json"), "utf8"));
      const names = Object.keys({ ...pkg.dependencies ?? {}, ...pkg.devDependencies ?? {}, ...pkg.optionalDependencies ?? {} });
      return names.some((name) => {
        try {
          const real = fs7.realpathSync(path5.join(rootDir, "node_modules", name));
          return !real.split(path5.sep).includes("node_modules");
        } catch {
          return false;
        }
      });
    } catch {
      return false;
    }
  })();
  const dependencyModulesInHmrGraph = () => linkedSourceServingEnabled() && (linkedPackagesAtStart || linkedSourceServed);
  await initModuleLexer;
  const isRootScript = (absPath, code) => isEntryModule(absPath, userConfig ?? void 0) || hasReactRootRenderSideEffect(code);
  const acceptingModules = (url2, absPath, from, remount, refused, only) => {
    const propagation = hmrModules.propagation(url2, from, refused, only);
    const hash = graph.getNode(absPath)?.hash ?? null;
    if (!propagation) return [{ absPath, url: url2, hash, reason: "changed", action: "reload" }];
    const between = propagation.between.map((module) => ({
      absPath: module.absPath,
      url: module.url,
      hash: graph.getNode(module.absPath)?.hash ?? null,
      reason: "dependent",
      action: "via-importers",
      between: true
    }));
    const accepted = propagation.boundaries.map((boundary) => ({
      absPath: boundary.absPath,
      url: boundary.url,
      hash: graph.getNode(boundary.absPath)?.hash ?? null,
      reason: boundary.url === url2 ? "changed" : "dependent",
      action: "accept",
      version: boundary.version,
      remount,
      refused
    }));
    return from === "importers" || accepted[0]?.url === url2 ? [...accepted, ...between] : [{ absPath, url: url2, hash, reason: "changed", action: "via-importers" }, ...accepted, ...between];
  };
  const queueImporterUpdate = (modules, urls) => {
    const queued = /* @__PURE__ */ new Map();
    for (const mod of modules) {
      if (mod.version === void 0 || mod.invalidated || !urls.includes(mod.url)) continue;
      mod.invalidated = true;
      const modulePath = normalizeUrlFromFs(rootDir, mod.absPath);
      const refused = /* @__PURE__ */ new Set([...mod.refused ?? [], modulePath]);
      for (const next2 of acceptingModules(modulePath, mod.absPath, "importers", mod.remount === true, refused)) {
        const other = queued.get(next2.url);
        queued.set(next2.url, {
          ...next2,
          remount: next2.remount || other?.remount,
          refused: /* @__PURE__ */ new Set([...next2.refused ?? [], ...other?.refused ?? []])
        });
      }
    }
    const next = [...queued.values()];
    const reload = next.find((mod) => mod.action === "reload");
    hmr.queueUpdate(reload ? [reload] : next);
  };
  const buildUpdatePayload = async (modules) => {
    const updates = [];
    for (const mod of modules) {
      let stat = null;
      try {
        stat = fs7.statSync(mod.absPath);
      } catch {
        stat = null;
      }
      if (mod.reason !== "deleted" && stat !== null && !stat.isFile()) {
        continue;
      }
      if (mod.reason === "deleted" || stat === null) {
        graph.removeFile(mod.absPath);
        watcher.unwatchFile(mod.absPath);
        updates.push({
          url: mod.url,
          hash: null,
          deps: [],
          reason: mod.reason,
          status: "deleted"
        });
        continue;
      }
      watcher.watchFile(mod.absPath);
      if (mod.between) {
        updates.push({
          url: mod.url,
          hash: mod.hash ?? "",
          deps: [],
          reason: mod.reason,
          status: "via-importers",
          code: "",
          between: true
        });
        continue;
      }
      if (mod.reason === "dependent" && mod.action === "accept") {
        updates.push({
          url: mod.url,
          hash: mod.hash ?? "",
          deps: [],
          reason: mod.reason,
          status: "updated",
          code: "",
          version: mod.version,
          remount: mod.remount
        });
        continue;
      }
      const ext = path5.extname(mod.absPath).toLowerCase();
      if (mod.action && !SCRIPT_EXTS.has(ext)) {
        if (ext === ".json") jsonModuleSource(fs7.readFileSync(mod.absPath, "utf8"));
        if (isAssetExt(ext) || graph.getNode(mod.absPath)?.kind === "asset") {
          try {
            const bytes = crypto2.createHash("sha256").update(fs7.readFileSync(mod.absPath)).digest("hex");
            graph.recordFile(mod.absPath, bytes, [], [], "asset");
          } catch {
          }
        }
        const entry = { url: mod.url, hash: mod.hash ?? "", deps: [], reason: mod.reason };
        updates.push(
          mod.action === "reload" ? { ...entry, status: "reload" } : { ...entry, status: "via-importers", code: "" }
        );
        continue;
      }
      if (isCssLikeExt(ext)) {
        let hash2 = mod.hash;
        if (!hash2) {
          try {
            hash2 = getCacheKey(fs7.readFileSync(mod.absPath, "utf8"));
          } catch {
            hash2 = graph.getNode(mod.absPath)?.hash ?? getCacheKey(mod.absPath);
          }
        }
        const depsAbs = graph.getNode(mod.absPath)?.deps ?? [];
        graph.recordContentChange(mod.absPath, hash2, "css");
        updates.push({
          url: mod.url,
          hash: hash2,
          deps: depsAbs.map((dep) => normalizeUrlFromFs(rootDir, dep)),
          reason: mod.reason,
          status: "updated",
          code: "",
          version: mod.version,
          order: mod.order,
          previousUrl: mod.previousUrl
        });
        continue;
      }
      if (isAssetExt(ext) || mod.url.split("?")[1]?.split("&").includes("import") && isAssetModuleExt(ext)) {
        let hash2 = mod.hash;
        if (!hash2) {
          try {
            const buf = fs7.readFileSync(mod.absPath);
            hash2 = crypto2.createHash("sha256").update(buf).digest("hex");
          } catch {
            hash2 = graph.getNode(mod.absPath)?.hash ?? getCacheKey(mod.absPath);
          }
        }
        graph.recordFile(mod.absPath, hash2, [], [], "asset");
        updates.push({
          url: mod.url,
          hash: hash2,
          deps: [],
          reason: mod.reason,
          status: "updated",
          code: ""
        });
        continue;
      }
      let code;
      try {
        code = fs7.readFileSync(mod.absPath, "utf8");
      } catch (err) {
        logError("Failed to read module during HMR apply", err);
        throw err;
      }
      let hash;
      let specs;
      if (native?.parseModuleIr) {
        try {
          const ir = native.parseModuleIr(mod.absPath, code);
          hash = ir.hash;
          specs = ir.dependencies.map((dep) => dep.specifier);
        } catch {
          hash = getCacheKey(code);
          specs = extractImports(code, mod.absPath);
        }
      } else {
        hash = getCacheKey(code);
        specs = extractImports(code, mod.absPath);
      }
      const { localDeps, externalDeps } = classifyImportSpecifiersForGraph2(
        specs,
        mod.absPath,
        configuredExternalSpecifiers
      );
      const nextDeps = rewriteFederationGraphEdgeIds(
        [...localDeps, ...externalDeps],
        federationRemoteBindings
      );
      enqueueLocalGraphCompletion(localDeps);
      graph.recordFile(mod.absPath, hash, nextDeps);
      scheduleDependencyWatches(localDeps);
      if (isRootScript(mod.absPath, code)) {
        updates.push({
          url: mod.url,
          hash,
          deps: nextDeps.map((dep) => normalizeGraphDepForClient(rootDir, dep)),
          reason: mod.reason,
          status: "reload"
        });
        continue;
      }
      const extName = path5.extname(mod.absPath);
      const result = await runTransform({
        path: mod.absPath,
        code,
        ext: extName,
        moduleHash: computeTransformHash(hash),
        config: userConfig ?? null
      });
      scheduleBaseCasTransform({
        filePath: mod.absPath,
        ext: extName,
        code,
        baseHash: hash
      });
      const runtimeGraph = resolveTransformedRuntimeGraphDeps(
        result.runtimeDependencies,
        mod.absPath,
        nextDeps
      );
      graph.recordFile(
        mod.absPath,
        hash,
        runtimeGraph.deps,
        runtimeGraph.dynamicDeps
      );
      const transformed = result.code;
      const envApplied = applyEnvPlaceholders(
        transformed,
        extName
      );
      updates.push({
        url: mod.url,
        hash,
        deps: runtimeGraph.deps.map((dep) => normalizeGraphDepForClient(rootDir, dep)),
        reason: mod.reason,
        // F6: the changed module is compiled before a reload too, so a syntax error fails the update, not the page.
        ...mod.action === "reload" ? { status: "reload" } : {
          status: mod.action === "via-importers" ? "via-importers" : "updated",
          code: envApplied,
          version: mod.version,
          remount: mod.remount
        }
      });
    }
    return updates;
  };
  let declaredDepsPrepared = Promise.resolve();
  let depClosureTail = null;
  let depClosureWaiting = null;
  let depClosureRunning = null;
  let depClosureJoinable = null;
  const depPublicationIdle = async () => {
    while (depClosureTail) await depClosureTail;
  };
  const answerDepClosureBatch = async (batch) => {
    const publish = native?.optimizeDependencyClosureAsync;
    const call = async (entries2, joinable) => {
      if (!publish) throw new Error("native.optimizeDependencyClosureAsync is not available");
      let ended;
      admitManifestState();
      depPublicationCallEnd = new Promise((resolve) => {
        ended = resolve;
      });
      depClosureRunning = new Set(entries2);
      depClosureJoinable = joinable ? batch : null;
      depPublicationRunning = true;
      try {
        const answers = await publish(entries2, depsHash, depsSourcemapEnabled, depsBundleEsmEnabled, ionifyDir);
        depClosureJoinable = null;
        const askedRounds = /* @__PURE__ */ new Set();
        for (; ; ) {
          const importers = depsIndexRetiredImporters.get(readDepsManifestIndex(manifestStatKey())) ?? [];
          const asked = importers.join("\n");
          if (importers.length === 0 || askedRounds.has(asked)) break;
          askedRounds.add(asked);
          for (const importer of importers) depClosureRunning?.add(importer);
          let republished;
          try {
            republished = await publish(importers, depsHash, depsSourcemapEnabled, depsBundleEsmEnabled, ionifyDir);
          } catch (error) {
            logWarn(
              `[deps] WARN: ${importers.length} importer(s) of a re-keyed route were not republished: ${error instanceof Error ? error.message : String(error)}`
            );
            break;
          }
          const failed = republished.filter((answer) => answer?.error);
          logInfo(`[deps] OPTIMIZE: route re-keyed \u2192 ${importers.length - failed.length} importer(s) republished`);
          for (const answer of failed) {
            logWarn(`[deps] WARN: importer of a re-keyed route was not republished: ${answer.entryPath}: ${answer.error}`);
          }
          for (const answer of republished) {
            const at = answers.findIndex((first) => first.entryPath === answer.entryPath);
            if (at >= 0) answers[at] = answer;
          }
        }
        return answers;
      } finally {
        depPublicationRunning = false;
        depClosureRunning = null;
        depClosureJoinable = null;
        admitManifestState();
        proveWaitingRoutes();
        ended();
      }
    };
    const settle = (entryPath, answer) => {
      const waiter = batch.get(entryPath);
      if (!waiter) return true;
      if (answer && !answer.error && answer.outPath) {
        waiter.resolve({
          outPath: answer.outPath,
          mapPath: answer.mapPath ?? null,
          peerDepWarnings: answer.peerDepWarnings ?? []
        });
        return true;
      }
      if (answer?.retryAlone) return false;
      waiter.reject(new Error(answer?.error ?? `Optimizer did not answer ${entryPath}`));
      return true;
    };
    const entries = [...batch.keys()];
    const alone = [];
    try {
      const answers = await call(entries, true);
      const answered = new Set(entries);
      entries.forEach((entryPath, index) => {
        if (!settle(entryPath, answers[index])) alone.push(entryPath);
      });
      for (const answer of answers.slice(entries.length)) {
        if (answered.has(answer.entryPath)) continue;
        answered.add(answer.entryPath);
        if (!settle(answer.entryPath, answer)) alone.push(answer.entryPath);
      }
      for (const entryPath of batch.keys()) {
        if (!answered.has(entryPath)) alone.push(entryPath);
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      for (const waiter of batch.values()) waiter.reject(error);
      return;
    }
    let retry = alone;
    for (let round = 0; retry.length > 0; round++) {
      const together = round === 0 && retry.length > 1;
      const groups = together ? [retry] : retry.map((entryPath) => [entryPath]);
      const next = [];
      for (const group of groups) {
        try {
          const answers = await call(group, false);
          group.forEach((entryPath, index) => {
            if (settle(entryPath, answers[index])) return;
            if (together) next.push(entryPath);
            else batch.get(entryPath)?.reject(new Error(answers[index]?.error ?? `Optimizer did not answer ${entryPath}`));
          });
        } catch (err) {
          const error = err instanceof Error ? err : new Error(String(err));
          for (const entryPath of group) batch.get(entryPath)?.reject(error);
        }
      }
      retry = next;
    }
  };
  const publishDepClosure = (entryPath) => {
    const joined = depClosureWaiting?.get(entryPath) ?? depClosureJoinable?.get(entryPath);
    if (joined) return joined.promise;
    let resolve;
    let reject;
    const promise = new Promise((res, rej) => {
      resolve = res;
      reject = rej;
    });
    if (depClosureJoinable && native?.extendDependencyClosure?.([entryPath], depsHash, ionifyDir) === true) {
      depClosureJoinable.set(entryPath, { promise, resolve, reject });
      depClosureRunning?.add(entryPath);
      return promise;
    }
    const waiting = depClosureWaiting ?? (depClosureWaiting = /* @__PURE__ */ new Map());
    waiting.set(entryPath, { promise, resolve, reject });
    if (waiting.size === 1) {
      const run = (depClosureTail ?? Promise.resolve()).then(() => {
        if (depClosureWaiting === waiting) depClosureWaiting = null;
        return answerDepClosureBatch(waiting);
      });
      const tail = run.then(
        () => {
          if (depClosureTail === tail) depClosureTail = null;
        },
        () => {
          if (depClosureTail === tail) depClosureTail = null;
        }
      );
      depClosureTail = tail;
    }
    return promise;
  };
  const depDiscoveryAhead = !!native?.optimizeDependencyClosureAsync && !featurePacksEnabled && !canChunkVendorPacks;
  let depRoutedOutFiles = null;
  const depEntryPublished = (fileName) => {
    if (depsManifestIndex.has(fileName)) return true;
    const routes = dplRouteTable();
    if (depRoutedOutFiles?.routes !== routes) {
      depRoutedOutFiles = { routes, outFiles: new Map(routes.map((row) => [row.routeKey, row.outFile])) };
    }
    const outFile = depRoutedOutFiles.outFiles.get(fileName);
    return outFile !== void 0 && depsManifestIndex.get(outFile)?.outputVersion === DEPS_OPTIMIZER_OUTPUT_VERSION;
  };
  const depEntryToPublish = (fileName) => {
    if (!depDiscoveryAhead || depEntryPublished(fileName)) return null;
    if (canChunkVendorCore && vendorDepFileNames.has(fileName)) return null;
    const entryPath = getDepEntry(fileName)?.entryPath;
    if (!entryPath || depClosureRunning?.has(entryPath)) return null;
    return entryPath;
  };
  const announceDepEntries = (entries) => {
    let announced = 0;
    for (const fact of entries ?? []) {
      const entryPath = depEntryToPublish(fact.fileName);
      if (!entryPath) continue;
      announced += 1;
      void publishDepClosure(entryPath).catch(() => {
      });
    }
    return announced;
  };
  const depCrawlExts = /* @__PURE__ */ new Set([".js", ".jsx", ".ts", ".tsx", ".mjs", ".mts"]);
  const depCrawlSeen = /* @__PURE__ */ new Set();
  const depCrawlQueue = [];
  let depCrawlActive = false;
  const crawlModule = async (absPath) => {
    if (typeof absPath !== "string" || !path5.isAbsolute(absPath) || !native?.parseModuleIr) return;
    const ext = path5.extname(absPath);
    const stylesheet = isCssLikeExt(ext.toLowerCase());
    if (!stylesheet && !depCrawlExts.has(ext.toLowerCase())) return;
    const served = (root) => {
      const fromRoot = path5.relative(root, absPath);
      return !!fromRoot && !fromRoot.startsWith("..") && !path5.isAbsolute(fromRoot);
    };
    if (!served(rootDir) && !allowedRoots.some(served)) return;
    if (absPath.split(path5.sep).includes("node_modules")) return;
    if (stylesheet) {
      compileStylesheetAhead(absPath);
      return;
    }
    const code = fs7.readFileSync(absPath, "utf8");
    const hash = native.parseModuleIr(absPath, code).hash;
    const seenKey = `${absPath}
${hash}`;
    if (depCrawlSeen.has(seenKey)) return;
    depCrawlSeen.add(seenKey);
    const result = await runTransform({
      path: absPath,
      code,
      ext,
      moduleHash: computeTransformHash(hash),
      config: userConfig ?? null
    });
    announceDepEntries(result.dependencyEntries);
    if (!Array.isArray(result.runtimeDependencies)) return;
    const staticSpecs = result.runtimeDependencies.filter((dependency) => dependency.kind === "static").map((dependency) => dependency.specifier);
    const { localDeps } = classifyImportSpecifiersForGraph2(staticSpecs, absPath, configuredExternalSpecifiers);
    for (const dep of localDeps) depCrawlQueue.push(dep);
  };
  let depCrawlEnded = null;
  const DEP_CRAWL_WIDTH = 8;
  const crawlStaticImports = (localDeps) => {
    for (const dep of localDeps) depCrawlQueue.push(dep);
    if (depCrawlActive || depCrawlQueue.length === 0) return;
    depCrawlActive = true;
    depCrawlEnded = (async () => {
      try {
        while (depCrawlQueue.length > 0 && !shuttingDown) {
          const batch = depCrawlQueue.splice(0, DEP_CRAWL_WIDTH);
          await new Promise((resolve) => setImmediate(resolve));
          await Promise.all(
            batch.map(
              (absPath) => crawlModule(absPath).catch(() => {
              })
            )
          );
        }
      } finally {
        depCrawlQueue.length = 0;
        depCrawlActive = false;
        depCrawlEnded = null;
      }
    })();
  };
  const depReadAheadSettled = async () => {
    while (depCrawlEnded || depClosureTail) await (depCrawlEnded ?? depClosureTail);
  };
  const requestHandler = async (req, res) => {
    activeRequests += 1;
    devCssCompiler?.reportRequests(activeRequests, lastRequestEndedAt);
    if (papRunningLevel === "artifacts") {
      cancelProductionArtifactsPublication("active-request");
    }
    try {
      await declaredDepsPrepared;
      const worker = openWorkerRequest(req, res);
      const parsed = url.parse(req.url || "/", true);
      let reqPath = parsed.pathname || "/";
      try {
        reqPath = decodeURIComponent(reqPath);
      } catch {
      }
      const q = parsed.query || {};
      const requestUrlWithQuery = `${reqPath}${parsed.search ?? ""}`;
      const routeHintClientKey = buildRouteHintClientKey(req);
      const routeHintReferer = Array.isArray(req.headers.referer) ? req.headers.referer[0] ?? null : req.headers.referer ?? null;
      const routeHintObservedAtMs = Date.now();
      if (reqPath === "/__ionify_hmr") {
        hmr.handleSSE(req, res);
        return;
      }
      if (reqPath === "/__ionify_hmr_client.js") {
        const code2 = buildHmrClientAssetCode();
        if (!code2) {
          res.statusCode = 500;
          res.end("Failed to build HMR client");
          return;
        }
        res.writeHead(200, { "Content-Type": "application/javascript; charset=utf-8" });
        res.end(code2);
        return;
      }
      if (reqPath === "/__ionify_overlay.js") {
        res.writeHead(200, { "Content-Type": "application/javascript; charset=utf-8" });
        res.end(readClientAsset("overlay.js"));
        return;
      }
      if (reqPath === "/__ionify_react_refresh.js") {
        try {
          const asset = readClientAsset("react-refresh-runtime.js");
          const refreshImport = resolveReactRefreshRuntimeImportStatement();
          if (!refreshImport) {
            res.statusCode = 500;
            res.end("Failed to resolve react-refresh/runtime. Make sure react-refresh is installed.");
            return;
          }
          const code2 = asset.replace(
            'import RefreshRuntime from "react-refresh/runtime"',
            refreshImport
          );
          res.writeHead(200, { "Content-Type": "application/javascript; charset=utf-8" });
          res.end(code2);
        } catch (err) {
          logError("Failed to serve react refresh runtime", err);
          res.statusCode = 500;
          res.end("Internal Server Error");
        }
        return;
      }
      if (reqPath === "/__ionify_hmr/apply") {
        if (req.method !== "POST") {
          res.writeHead(405, { Allow: "POST" });
          res.end("Method Not Allowed");
          return;
        }
        let body;
        try {
          body = await parseJsonBody(req);
        } catch (err) {
          logError("Invalid JSON body for HMR apply", err);
          sendJson(res, 400, { error: "Invalid JSON body" });
          return;
        }
        const id = typeof body?.id === "string" ? body.id : null;
        if (!id) {
          sendJson(res, 400, { error: "Missing update id" });
          return;
        }
        const pending = hmr.consumeUpdate(id);
        if (!pending) {
          sendJson(res, 404, { error: "Update not found", id });
          return;
        }
        try {
          const modules = await buildUpdatePayload(pending.modules);
          sendJson(res, 200, {
            type: "update",
            id: pending.summary.id,
            timestamp: Date.now(),
            modules
          });
        } catch (err) {
          logError("Failed to build HMR update payload", err);
          sendJson(res, 500, {
            error: "Failed to compile update",
            id,
            message: err instanceof Error ? err.message : String(err)
          });
        }
        return;
      }
      if (reqPath === "/__ionify_hmr/invalidate") {
        if (req.method !== "POST") {
          res.writeHead(405, { Allow: "POST" });
          res.end("Method Not Allowed");
          return;
        }
        const body = await parseJsonBody(req).catch(() => null);
        const pending = typeof body?.id === "string" ? hmr.consumeUpdate(body.id) : null;
        if (!pending) {
          sendJson(res, 404, { error: "Update not found", id: body?.id });
          return;
        }
        queueImporterUpdate(pending.modules, Array.isArray(body.urls) ? body.urls : []);
        sendJson(res, 200, { ok: true });
        return;
      }
      if (reqPath === "/__ionify_hmr/error") {
        if (req.method !== "POST") {
          res.writeHead(405, { Allow: "POST" });
          res.end("Method Not Allowed");
          return;
        }
        let body;
        try {
          body = await parseJsonBody(req);
        } catch {
          body = null;
        }
        const id = typeof body?.id === "string" ? body.id : void 0;
        const message = typeof body?.message === "string" ? body.message : "Unknown HMR error";
        logError(`[HMR] client reported error${id ? ` ${id}` : ""}: ${message}`);
        sendJson(res, 200, { ok: true });
        return;
      }
      if (reqPath === "/__ionify_startup/report") {
        if (!startupPolicyEnabled) {
          res.statusCode = 404;
          res.end("Not found");
          return;
        }
        if (req.method !== "POST") {
          res.writeHead(405, { Allow: "POST" });
          res.end("Method Not Allowed");
          return;
        }
        let body;
        try {
          body = await parseJsonBody(req);
        } catch {
          body = null;
        }
        const routeKey = normalizeDocumentRouteKey(typeof body?.routeKey === "string" ? body.routeKey : "/");
        const preFcpLoadedUrls = Array.isArray(body?.preFcpLoadedUrls) ? body.preFcpLoadedUrls.filter((value) => {
          if (typeof value !== "string" || !value.startsWith("/")) return false;
          return isRouteHintPreloadValid(value, value.startsWith(DEPS_PREFIX) ? "dep" : "source");
        }) : [];
        const preFcpEvaluatedUrls = Array.isArray(body?.preFcpEvaluatedUrls) ? body.preFcpEvaluatedUrls.filter((value) => {
          if (typeof value !== "string" || !value.startsWith("/")) return false;
          return isRouteHintPreloadValid(value, value.startsWith(DEPS_PREFIX) ? "dep" : "source");
        }) : [];
        startupObservations.recordRouteObservation({
          routeKey,
          preFcpLoadedUrls,
          preFcpEvaluatedUrls
        });
        refreshStartupPolicySnapshot();
        scheduleProductionArtifactPublication(`startup-report:${routeKey}`);
        sendJson(res, 200, { ok: true });
        return;
      }
      if (reqPath.startsWith(DEPS_PREFIX)) {
        const fileName = reqPath.slice(DEPS_PREFIX.length);
        const surfaceOf = fileName.endsWith(".js") ? surfaceDependencyUrl(req.url || "") : null;
        if (surfaceOf) {
          res[DEPENDENCY_CONDITIONAL] = req.headers["if-none-match"];
          delete req.headers["if-none-match"];
          res[DEPENDENCY_MODULE_HOOK] = ((body) => Buffer.from(dependencyAppSurfaceModule(body.toString("utf8"), surfaceOf), "utf8"));
        }
        if (depCrawlEnded || depClosureTail && depEntryPublished(fileName)) await depReadAheadSettled();
        if (hmr.retainsError(reqPath)) {
          res.once("finish", () => {
            if (res.statusCode < 400) hmr.settleError(reqPath);
          });
        }
        if (worker?.unbound && fileName.endsWith(".js")) {
          refuseDependencyGeneration(
            res,
            `DplGenerationUnknown: ${fileName} is imported by a worker made from a blob: or data: URL, which says nothing of its dependency generation. Start the worker from a served URL: new Worker(new URL("./worker.js", import.meta.url))`,
            false
          );
          return;
        }
        let waitedForDepCall = false;
        if (depPublicationRunning) {
          if (parseDplReference(fileName) || worker?.context && fileName.endsWith(".js") && !isDplArtifactFileName(fileName)) {
            await depPublicationPaused();
          } else if (isDplRouteKeyFileName(fileName)) {
            const admitted = () => {
              const row = dplRouteModulesAdmitted().get(fileName);
              return !!row && !row.linked;
            };
            if (!admitted()) {
              const unpublished = depEntryToPublish(fileName);
              if (unpublished) void publishDepClosure(unpublished).catch(() => {
              });
              while (depPublicationRunning && !admitted()) {
                depCallWaitingRoutes.add(fileName);
                await depPublicationCallEnd;
                waitedForDepCall = true;
              }
            }
          }
        }
        const reference = parseDplReference(fileName);
        if (reference) {
          const context = reference.context ?? worker?.context ?? null;
          const answer = dplReferences.resolve(context, reference.name);
          if (answer.kind === "refused") {
            refuseDependencyGeneration(res, answer.reason, context !== null);
            return;
          }
          const body = Buffer.from(answer.code, "utf8");
          sendBuffer(req, res, 200, "application/javascript; charset=utf-8", body, {
            etag: weakEtagFromContent(`reference-${depsHash}`, body),
            cacheControl: "no-cache"
          });
          return;
        }
        const requestedStore = typeof q.v === "string" ? q.v : depsHash;
        if (requestedStore !== depsHash && fileName.endsWith(".js")) {
          const held = /^[0-9a-f]{8,64}$/.test(requestedStore) && !fileName.includes("/") && isDplArtifactFileName(fileName) ? path5.join(ionifyDir, "deps", requestedStore, fileName) : null;
          if (held && fs7.existsSync(held)) {
            sendBuffer(req, res, 200, "application/javascript; charset=utf-8", startupInstrumentJavaScriptBuffer(fs7.readFileSync(held)), {
              etag: weakEtagFromStat(`deps-${requestedStore}`, fs7.statSync(held)),
              cacheControl: "no-cache"
            });
          } else {
            refuseDependencyGeneration(res, `DplGenerationMismatch: ${fileName} is asked of store ${requestedStore}, not of ${depsHash}`);
          }
          return;
        }
        if (worker?.context && fileName.endsWith(".js")) {
          const artifact = isDplArtifactFileName(fileName);
          const answer = artifact ? dplReferences.refusalOf(worker.context) : dplReferences.resolveRoute(worker.context, fileName);
          if (answer?.kind === "refused") {
            refuseDependencyGeneration(res, answer.reason);
            return;
          }
          if (artifact && !fs7.existsSync(path5.join(depsRoot, fileName))) {
            refuseDependencyGeneration(res, `DplGenerationMismatch: ${fileName} of ${worker.context} is no longer stored`);
            return;
          }
          if (answer) {
            const body = Buffer.from(answer.code, "utf8");
            sendBuffer(req, res, 200, "application/javascript; charset=utf-8", body, { cacheControl: "no-cache" });
            return;
          }
        }
        if (fileName.endsWith(".js") && dependencyModulesInHmrGraph()) {
          if (!surfaceOf) {
            res[DEPENDENCY_CONDITIONAL] = req.headers["if-none-match"];
            delete req.headers["if-none-match"];
          }
          const surfaceHook = res[DEPENDENCY_MODULE_HOOK];
          const moduleUrl = (() => {
            try {
              return decodeURI(reqPath);
            } catch {
              return reqPath;
            }
          })();
          res[DEPENDENCY_MODULE_HOOK] = ((body) => {
            const code2 = body.toString("utf8");
            const out = hmrModules.serveDependency(moduleUrl, code2);
            const served = out === code2 ? body : Buffer.from(out, "utf8");
            return surfaceHook ? surfaceHook(served) : served;
          });
        }
        if (fileName.endsWith(".js")) bumpDevStable();
        if (fileName === getVendorPackFileName()) {
          ensureVendorPackFile();
        }
        if (fileName.endsWith(".js.map")) {
          const mapPath = path5.join(depsRoot, fileName);
          if (fs7.existsSync(mapPath)) {
            const stat = fs7.statSync(mapPath);
            const etag = weakEtagFromStat(`deps-map-${depsHash}`, stat);
            if (isNotModified(req, etag)) {
              res.setHeader("ETag", etag);
              res.setHeader("Cache-Control", "no-cache");
              res.statusCode = 304;
              res.end();
              return;
            }
            sendBuffer(
              req,
              res,
              200,
              "application/json; charset=utf-8",
              fs7.readFileSync(mapPath),
              { etag, cacheControl: "no-cache" }
            );
            return;
          }
        }
        if (vendorPackSessionRequestCounts && !surfaceOf && fileName.endsWith(".js") && !fileName.startsWith("shared.") && fileName !== getVendorPackFileName()) {
          vendorPackSessionRequestCounts.set(
            fileName,
            (vendorPackSessionRequestCounts.get(fileName) ?? 0) + 1
          );
          vendorPackRequestCountsDirty = true;
          flushVendorPackRequestCounts(false);
        }
        let depsFilePath = path5.join(depsRoot, fileName);
        let entryFromManifest = depsManifestIndex.get(fileName);
        let entryFromRegistry = getDepEntry(fileName);
        let entryPath = entryFromManifest?.entryPath ?? entryFromRegistry?.entryPath;
        if (entryPath && fileName.endsWith(".js") && !fileName.startsWith("shared.") && !fileName.startsWith("vendor.") && !fileName.startsWith("vendor-pack.") && (!entryFromManifest || !entryFromManifest.routeActive)) {
          const routeFileName = canonicalFileNameForEntry(fileName, entryPath);
          const routeEntry = routeFileName !== fileName ? depsManifestIndex.get(routeFileName) : void 0;
          if (routeEntry?.routeActive) {
            depsFilePath = path5.join(depsRoot, routeFileName);
            entryFromManifest = routeEntry;
            entryPath = routeEntry.entryPath;
          }
        }
        let packageLabel = entryFromRegistry?.packageName ? formatDepLabel(entryFromRegistry.packageName, entryFromRegistry.subpath) : entryFromManifest?.packageLabel ?? fileName;
        const observeRouteHintDepRequest = () => {
          if (!fileName.endsWith(".js")) return;
          routeHints.noteRequest({
            url: requestUrlWithQuery,
            kind: "dep",
            refererUrl: routeHintReferer,
            clientKey: routeHintClientKey,
            observedAtMs: routeHintObservedAtMs
          });
        };
        observeDepForPackPlanning(fileName);
        const ownArtifactPath = path5.join(depsRoot, fileName);
        if (isDplArtifactFileName(fileName) && fs7.existsSync(ownArtifactPath) && // Open item (p1 V5): vendor-pack-v2 still rewrites shared chunks at serve time below.
        !(fileName.startsWith("shared.") && getVendorPackV2RoutingHash())) {
          observeRouteHintDepRequest();
          const own = depsManifestIndex.get(fileName);
          if (own?.routeActive) noteServedDepRoute(own.entryPath, fileName);
          else if (own?.entryPath && fileName.endsWith(".js")) noteSupersededDepRequest(own.entryPath, fileName);
          const ownVariant = selectPrecompressedVariant(req, ownArtifactPath);
          if (ownVariant) {
            sendPrecompressedFile(req, res, 200, "application/javascript; charset=utf-8", ownVariant, {
              etagPrefix: `deps-${depsHash}`,
              cacheControl: "no-cache"
            });
            return;
          }
          const ownStat = fs7.statSync(ownArtifactPath);
          const ownEtag = weakEtagFromStat(`deps-${depsHash}`, ownStat);
          if (isNotModified(req, ownEtag)) {
            res.setHeader("ETag", ownEtag);
            res.setHeader("Cache-Control", "no-cache");
            res.statusCode = 304;
            res.end();
            return;
          }
          sendBuffer(req, res, 200, "application/javascript; charset=utf-8", startupInstrumentJavaScriptBuffer(fs7.readFileSync(ownArtifactPath)), {
            etag: ownEtag,
            cacheControl: "no-cache"
          });
          return;
        }
        const routeKeyRequest = isDplRouteKeyFileName(fileName);
        const answerRoute = () => {
          const admitted = dplRouteModulesAdmitted().get(fileName);
          const code2 = admitted && !admitted.linked ? admitted.code : depPublicationRunning ? null : native?.depsRouteModule?.(depsRoot, fileName, depsHash);
          if (!code2) return false;
          const route = dplRouteTable().find((row) => row.routeKey === fileName);
          if (route) noteServedDepRoute(route.entryPath, route.outFile);
          const body = Buffer.from(code2, "utf8");
          res.setHeader("X-Ionify-Route", route?.outFile ?? "");
          sendBuffer(req, res, 200, "application/javascript; charset=utf-8", body, {
            etag: weakEtagFromContent(`route-${depsHash}`, body),
            cacheControl: "no-cache"
          });
          return true;
        };
        let staleRouteProducers = [];
        if (routeKeyRequest) {
          const route = dplRouteTable().find((row) => row.routeKey === fileName);
          if (!route) {
            try {
              if (!depPublicationRunning) native?.depsRouteModule?.(depsRoot, fileName, depsHash);
            } catch (err) {
              const message = err instanceof Error ? err.message : String(err);
              sendBuffer(req, res, 500, "text/plain; charset=utf-8", Buffer.from(message, "utf8"), {
                etag: weakEtagFromContent(`route-refused-${depsHash}`, Buffer.from(message, "utf8")),
                cacheControl: "no-store"
              });
              return;
            }
          }
          let routed = route ? depsManifestIndex.get(route.outFile) : void 0;
          if (route && !routed) {
            refreshDepsManifestIndex();
            routed = depsManifestIndex.get(route.outFile);
          }
          const routeCurrent = !!route && !!routed && routed.outputVersion === DEPS_OPTIMIZER_OUTPUT_VERSION && (waitedForDepCall ? waitedRouteSourcesCurrent(fileName, route.entryPath, routed.sourceProof, routed.groupSources) : dplEntrySourcesCurrent(route.entryPath, routed.sourceProof, routed.groupSources)) && fs7.existsSync(path5.join(depsRoot, route.outFile));
          if (routeCurrent) {
            observeRouteHintDepRequest();
            if (answerRoute()) return;
            if (routed && !routed.chunkGroup) {
              staleRouteProducers = depPublicationRunning ? [] : native?.depsRouteStaleProducers?.(depsRoot, fileName) ?? [];
            }
          }
          if (route && !entryPath) {
            entryPath = route.entryPath;
            entryFromManifest = entryFromManifest ?? routed;
            packageLabel = routed?.packageLabel ?? packageLabel;
          }
        }
        const isVersionedDepWrapper = fileName.endsWith(".js") && !fileName.startsWith("shared.") && !fileName.startsWith("vendor.") && !fileName.startsWith("vendor-pack.");
        const routeSuperseded = isVersionedDepWrapper && !!entryFromManifest && !entryFromManifest.routeActive;
        const routeKeyUnrecorded = routeKeyRequest && !!entryFromManifest && !dplRouteTable().some((row) => row.routeKey === fileName);
        const manifestVersionCurrent = !isVersionedDepWrapper || // No manifest entry means no recorded version — treat the on-disk file as current
        // (it may have been written directly, e.g. by tests or external tooling).
        // Only trigger a stale-rebuild when an entry exists WITH a mismatched outputVersion
        // or a linked physical source DPL no longer admits.
        !entryFromManifest || !routeSuperseded && !routeKeyUnrecorded && staleRouteProducers.length === 0 && entryFromManifest.outputVersion === DEPS_OPTIMIZER_OUTPUT_VERSION && // File existence is not reuse proof: DPL re-proves a linked
        // (workspace/`link:`) entry's physical source before serving it.
        (!entryPath || dplEntrySourcesCurrent(entryPath, entryFromManifest.sourceProof, entryFromManifest.groupSources));
        const sharedGroupCurrent = !(fileName === vendorCoreSharedFileName || vendorPackSharedFileName !== null && fileName === vendorPackSharedFileName) || [...depsManifestIndex.values()].every(
          (member) => !member.routeActive || `shared.${member.chunkGroup}.js` !== fileName || dplEntrySourcesCurrent(member.entryPath, member.sourceProof, member.groupSources)
        );
        if (!sharedGroupCurrent) {
          logInfo(`[deps] OPTIMIZE ${packageLabel}: STALE group (a member source changed) \u2192 RE-FORM before serving`);
        }
        if (fs7.existsSync(depsFilePath) && manifestVersionCurrent && sharedGroupCurrent) {
          observeRouteHintDepRequest();
          if (isVersionedDepWrapper && entryFromManifest) noteServedDepRoute(entryFromManifest.entryPath, path5.basename(depsFilePath));
          const vendorV2Hash = getVendorPackV2RoutingHash();
          if (vendorV2Hash && fileName.startsWith("shared.") && fileName.endsWith(".js")) {
            const stat2 = fs7.statSync(depsFilePath);
            const etag2 = weakEtagFromStat(`deps-${depsHash}-vp2-${vendorV2Hash}`, stat2);
            if (isNotModified(req, etag2)) {
              res.setHeader("ETag", etag2);
              res.setHeader("Cache-Control", "no-cache");
              res.statusCode = 304;
              res.end();
              logInfo(`[deps] OPTIMIZE ${packageLabel}: HIT from cache (304) (vp2)`);
              return;
            }
            const raw = fs7.readFileSync(depsFilePath, "utf8");
            const rewritten = rewriteIonifySharedChunkImportsForVendorPackV2(raw) ?? raw;
            if (routeKeyRequest && answerRoute()) return;
            sendBuffer(req, res, 200, "application/javascript; charset=utf-8", startupInstrumentJavaScriptBuffer(Buffer.from(rewritten, "utf8")), {
              etag: etag2,
              cacheControl: "no-cache"
            });
            logInfo(`[deps] OPTIMIZE ${packageLabel}: HIT from cache (vp2)`);
            return;
          }
          const variant = selectPrecompressedVariant(req, depsFilePath);
          if (variant) {
            if (routeKeyRequest && answerRoute()) return;
            sendPrecompressedFile(req, res, 200, "application/javascript; charset=utf-8", variant, {
              etagPrefix: `deps-${depsHash}`,
              cacheControl: "no-cache"
            });
            const status = res.statusCode === 304 ? " (304)" : "";
            logInfo(`[deps] OPTIMIZE ${packageLabel}: HIT from cache${status} (${variant.encoding})`);
            return;
          }
          const stat = fs7.statSync(depsFilePath);
          const etag = weakEtagFromStat(`deps-${depsHash}`, stat);
          if (isNotModified(req, etag)) {
            res.setHeader("ETag", etag);
            res.setHeader("Cache-Control", "no-cache");
            res.statusCode = 304;
            res.end();
            logInfo(`[deps] OPTIMIZE ${packageLabel}: HIT from cache (304)`);
            return;
          }
          if (routeKeyRequest && answerRoute()) return;
          sendBuffer(req, res, 200, "application/javascript; charset=utf-8", startupInstrumentJavaScriptBuffer(fs7.readFileSync(depsFilePath)), {
            etag,
            cacheControl: "no-cache"
          });
          logInfo(`[deps] OPTIMIZE ${packageLabel}: HIT from cache`);
          return;
        }
        if (fs7.existsSync(depsFilePath) && !manifestVersionCurrent && !routeSuperseded) {
          logInfo(
            `[deps] OPTIMIZE ${packageLabel}: STALE cache (${entryFromManifest?.outputVersion !== DEPS_OPTIMIZER_OUTPUT_VERSION ? `outputVersion=${entryFromManifest?.outputVersion ?? 0} expected=${DEPS_OPTIMIZER_OUTPUT_VERSION}` : routeKeyUnrecorded ? "its route key has no route record" : staleRouteProducers.length > 0 ? `a producer it names moved: ${staleRouteProducers.slice(0, 3).join(", ")}` : "linked dependency source changed"}) \u2192 REBUILD`
          );
        }
        if (canChunkVendorPacks && vendorPackEntries.length > 1 && (vendorPackDepFileNames.has(fileName) || vendorPackSharedFileName && fileName === vendorPackSharedFileName)) {
          try {
            await depPublicationIdle();
            const start = Date.now();
            const rawSize = entryPath && fs7.existsSync(entryPath) ? fs7.statSync(entryPath).size : 0;
            const chunked = native?.optimizeDependenciesChunked;
            if (!chunked) throw new Error("native.optimizeDependenciesChunked is not available");
            const result2 = chunked(
              vendorPackEntries.map((d) => ({ entryPath: d.entryPath, depsHash })),
              ionifyDir,
              "cover"
            );
            broadcastPeerDepWarnings(result2?.peerDepWarnings ?? result2?.peer_dep_warnings);
            const group = result2?.chunk_group ?? result2?.chunkGroup ?? "unknown";
            const chunks = result2?.chunk_files ?? result2?.chunkFiles ?? [];
            if (!fs7.existsSync(depsFilePath)) {
              throw new Error("Vendor pack optimizer did not produce requested file");
            }
            const stat = fs7.statSync(depsFilePath);
            const optimizedSize = stat.size;
            const etag = weakEtagFromStat(`deps-${depsHash}`, stat);
            observeRouteHintDepRequest();
            const variant = selectPrecompressedVariant(req, depsFilePath);
            if (variant) {
              if (routeKeyRequest && answerRoute()) return;
              sendPrecompressedFile(req, res, 200, "application/javascript; charset=utf-8", variant, {
                etagPrefix: `deps-${depsHash}`,
                cacheControl: "no-cache"
              });
            } else {
              if (routeKeyRequest && answerRoute()) return;
              sendBuffer(req, res, 200, "application/javascript; charset=utf-8", startupInstrumentJavaScriptBuffer(fs7.readFileSync(depsFilePath)), {
                etag,
                cacheControl: "no-cache"
              });
            }
            const elapsed = Date.now() - start;
            const rawKb = (rawSize / 1024).toFixed(1);
            const optKb = (optimizedSize / 1024).toFixed(1);
            const chunkCount = Array.isArray(chunks) ? chunks.length : 0;
            logInfo(
              `[deps] OPTIMIZE ${packageLabel}: MISS \u2192 BUILD (vendor pack group=${group}, ${elapsed}ms, ${rawKb}KB \u2192 ${optKb}KB, chunks=${chunkCount})`
            );
            refreshDepsManifestIndex();
            observeDepForPackPlanning(fileName);
            return;
          } catch (err) {
            logWarn(
              `[deps] WARN: Vendor pack optimization failed for ${packageLabel}, falling back to per-entry: ${String(err)}`
            );
          }
        }
        if (canChunkVendorCore && (vendorDepFileNames.has(fileName) || vendorCoreSharedFileName && fileName === vendorCoreSharedFileName)) {
          try {
            await depPublicationIdle();
            const start = Date.now();
            const rawSize = entryPath && fs7.existsSync(entryPath) ? fs7.statSync(entryPath).size : 0;
            const chunked = native?.optimizeDependenciesChunked;
            if (!chunked) throw new Error("native.optimizeDependenciesChunked is not available");
            const result2 = chunked(
              vendorDeps.map((d) => ({ entryPath: d.entryPath, depsHash })),
              ionifyDir,
              "cover"
            );
            broadcastPeerDepWarnings(result2?.peerDepWarnings ?? result2?.peer_dep_warnings);
            const group = result2?.chunk_group ?? result2?.chunkGroup ?? "unknown";
            const chunks = result2?.chunk_files ?? result2?.chunkFiles ?? [];
            if (!fs7.existsSync(depsFilePath)) {
              throw new Error("Chunked optimizer did not produce requested file");
            }
            const stat = fs7.statSync(depsFilePath);
            const optimizedSize = stat.size;
            const etag = weakEtagFromStat(`deps-${depsHash}`, stat);
            observeRouteHintDepRequest();
            const variant = selectPrecompressedVariant(req, depsFilePath);
            if (variant) {
              if (routeKeyRequest && answerRoute()) return;
              sendPrecompressedFile(req, res, 200, "application/javascript; charset=utf-8", variant, {
                etagPrefix: `deps-${depsHash}`,
                cacheControl: "no-cache"
              });
            } else {
              if (routeKeyRequest && answerRoute()) return;
              sendBuffer(req, res, 200, "application/javascript; charset=utf-8", startupInstrumentJavaScriptBuffer(fs7.readFileSync(depsFilePath)), {
                etag,
                cacheControl: "no-cache"
              });
            }
            const elapsed = Date.now() - start;
            const rawKb = (rawSize / 1024).toFixed(1);
            const optKb = (optimizedSize / 1024).toFixed(1);
            const chunkCount = Array.isArray(chunks) ? chunks.length : 0;
            logInfo(
              `[deps] OPTIMIZE ${packageLabel}: MISS \u2192 BUILD (chunked group=${group}, ${elapsed}ms, ${rawKb}KB \u2192 ${optKb}KB, chunks=${chunkCount})`
            );
            refreshDepsManifestIndex();
            observeDepForPackPlanning(fileName);
            return;
          } catch (err) {
            logWarn(
              `[deps] WARN: Chunked optimization failed for ${packageLabel}, falling back to per-entry: ${String(err)}`
            );
          }
        }
        if (!entryPath || !native?.optimizeDependency) {
          res.statusCode = 404;
          res.end("Dependency not found");
          return;
        }
        try {
          const start = Date.now();
          const rawSize = fs7.existsSync(entryPath) ? fs7.statSync(entryPath).size : 0;
          const rekeyed = routeKeyUnrecorded || staleRouteProducers.length > 0;
          let result2;
          if (!rekeyed && native.optimizeDependencyClosureAsync) {
            result2 = await publishDepClosure(entryPath);
            if (routeKeyRequest && depPublicationRunning) {
              const row = dplRouteModulesAdmitted().get(fileName);
              if (!row || row.linked) await depPublicationPaused();
            }
          } else {
            await depPublicationIdle();
            for (const producer of staleRouteProducers) {
              native.optimizeDependency(producer, depsHash, depsSourcemapEnabled, depsBundleEsmEnabled, ionifyDir);
            }
            result2 = native.optimizeDependency(
              entryPath,
              depsHash,
              depsSourcemapEnabled,
              depsBundleEsmEnabled,
              ionifyDir
            );
          }
          broadcastPeerDepWarnings(result2?.peerDepWarnings ?? result2?.peer_dep_warnings);
          if (rekeyed) {
            const importers = dplImportersOfRetiredRoutes(depsRoot).filter((importer) => importer !== entryPath);
            for (const importer of importers) {
              native.optimizeDependency(importer, depsHash, depsSourcemapEnabled, depsBundleEsmEnabled, ionifyDir);
            }
            if (importers.length > 0) {
              logInfo(`[deps] OPTIMIZE ${packageLabel}: route re-keyed \u2192 ${importers.length} importer(s) republished`);
            }
          }
          const outPath = result2?.out_path ?? result2?.outPath ?? depsFilePath;
          const mapPath = result2?.map_path ?? result2?.mapPath ?? null;
          const resolvedOutPath = path5.isAbsolute(outPath) ? outPath : path5.join(depsRoot, outPath);
          if (!fs7.existsSync(resolvedOutPath)) {
            throw new Error("Optimizer did not produce output");
          }
          const stat = fs7.statSync(resolvedOutPath);
          const optimizedSize = stat.size;
          const etag = weakEtagFromStat(`deps-${depsHash}`, stat);
          observeRouteHintDepRequest();
          {
            const elapsed = Date.now() - start;
            const rawKb = (rawSize / 1024).toFixed(1);
            const optKb = (optimizedSize / 1024).toFixed(1);
            const mapSuffix = mapPath ? ` map=${path5.basename(mapPath)}` : "";
            logInfo(`[deps] OPTIMIZE ${packageLabel}: MISS \u2192 BUILD (${elapsed}ms, ${rawKb}KB \u2192 ${optKb}KB)${mapSuffix}`);
            refreshDepsManifestIndex();
            noteServedDepRoute(
              depsManifestIndex.get(path5.basename(resolvedOutPath))?.entryPath ?? entryPath,
              path5.basename(resolvedOutPath)
            );
            observeDepForPackPlanning(fileName);
          }
          const variant = selectPrecompressedVariant(req, resolvedOutPath);
          if (variant) {
            if (routeKeyRequest && answerRoute()) return;
            sendPrecompressedFile(req, res, 200, "application/javascript; charset=utf-8", variant, {
              etagPrefix: `deps-${depsHash}`,
              cacheControl: "no-cache"
            });
          } else {
            const outBuffer = fs7.readFileSync(resolvedOutPath);
            if (routeKeyRequest && answerRoute()) return;
            sendBuffer(req, res, 200, "application/javascript; charset=utf-8", startupInstrumentJavaScriptBuffer(outBuffer), {
              etag,
              cacheControl: "no-cache"
            });
          }
          return;
        } catch (err) {
          logWarn(
            `[deps] WARN: Optimization failed for ${packageLabel}; refusing raw fallback to preserve /@deps contract: ${String(err)}`
          );
          const refusal = String(err?.message ?? err).split("\n")[0];
          const guidance = dplRefusalGuidance(refusal);
          if (guidance) logWarn(`[deps] ${guidance}`);
          const stated = `Dependency optimization failed for ${packageLabel}: ${refusal}${guidance ? `
${guidance}` : ""}`;
          hmr.broadcastError({ message: stated }, { retainKey: reqPath, imported: hmrModules.isImported(reqPath) });
          res.statusCode = 500;
          res.setHeader("Content-Type", "text/plain; charset=utf-8");
          res.end(stated);
          return;
        }
      }
      let fsPath = null;
      let isPublicFile = false;
      if (publicDirAbs && shouldTryPublicDir(reqPath)) {
        const candidate = decodePublicDirPath(publicDirAbs, reqPath);
        if (candidate && fs7.existsSync(candidate)) {
          fsPath = candidate;
          isPublicFile = true;
        }
      }
      if (!fsPath) {
        fsPath = decodePublicPath(rootDir, reqPath, { allowedRoots, workspaceRoot: workspace.workspaceRoot });
        const linkedReal = fsPath ? linkedSourceModulePath(fsPath) : null;
        if (linkedReal) {
          fsPath = linkedReal;
          linkedSourceServed = true;
        }
      }
      if (!fsPath) {
        res.statusCode = 404;
        res.end("Not found");
        return;
      }
      let effectiveFsPath = fsPath;
      let effectiveUrlPath = reqPath;
      if (fs7.existsSync(effectiveFsPath) && fs7.statSync(effectiveFsPath).isDirectory()) {
        const indexExtensions = [".html", ".js", ".ts", ".tsx", ".jsx"];
        let found = false;
        for (const ext2 of indexExtensions) {
          const indexFile = path5.join(effectiveFsPath, `index${ext2}`);
          if (fs7.existsSync(indexFile)) {
            effectiveFsPath = indexFile;
            effectiveUrlPath = effectiveUrlPath.endsWith("/") ? `${effectiveUrlPath}index${ext2}` : `${effectiveUrlPath}/index${ext2}`;
            found = true;
            break;
          }
        }
        if (!found) {
          const packageJson = path5.join(effectiveFsPath, "package.json");
          if (fs7.existsSync(packageJson)) {
            try {
              const pkg = JSON.parse(fs7.readFileSync(packageJson, "utf8"));
              if (pkg.main) {
                const mainFile = path5.join(effectiveFsPath, pkg.main);
                if (fs7.existsSync(mainFile)) {
                  effectiveFsPath = mainFile;
                  found = true;
                }
              }
            } catch (e) {
            }
          }
        }
        if (!found) {
          for (const ext2 of indexExtensions) {
            const moduleFile = path5.join(effectiveFsPath, `module${ext2}`);
            if (fs7.existsSync(moduleFile)) {
              effectiveFsPath = moduleFile;
              found = true;
              break;
            }
          }
        }
        if (!found) {
          if (isHtmlNavigationRequest(req, reqPath, q, spaFallback) && spaFallback.entryFilePath) {
            effectiveFsPath = spaFallback.entryFilePath;
            isPublicFile = false;
          } else {
            res.statusCode = 404;
            res.end("Module not found");
            return;
          }
        }
      }
      if (!fs7.existsSync(effectiveFsPath)) {
        if (isHtmlNavigationRequest(req, reqPath, q, spaFallback) && spaFallback.entryFilePath) {
          effectiveFsPath = spaFallback.entryFilePath;
          isPublicFile = false;
        } else {
          noteMissingModule(effectiveFsPath);
          res.statusCode = 404;
          res.end("Not found");
          return;
        }
      }
      if (!fs7.existsSync(effectiveFsPath)) {
        res.statusCode = 404;
        res.end("Not found");
        return;
      }
      const ext = path5.extname(effectiveFsPath);
      if ("raw" in q && !isCssLikeExt(ext.toLowerCase()) && !SCRIPT_EXTS.has(ext.toLowerCase())) {
        let text;
        try {
          text = fs7.readFileSync(effectiveFsPath, "utf8");
          watcher.watchFile(effectiveFsPath);
        } catch {
          res.statusCode = 404;
          res.end("Not found");
          return;
        }
        res.writeHead(200, { "Content-Type": "application/javascript; charset=utf-8" });
        res.end(`export default ${JSON.stringify(text)};
`);
        return;
      }
      if (ext.toLowerCase() === ".json" && "import" in q && !("url" in q)) {
        let text;
        try {
          text = fs7.readFileSync(effectiveFsPath, "utf8");
          watcher.watchFile(effectiveFsPath);
        } catch {
          res.statusCode = 404;
          res.end("Not found");
          return;
        }
        let js;
        try {
          js = jsonModuleSource(text);
        } catch (err) {
          res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
          res.end(`[Ionify] IONIFY_JSON_MODULE: ${effectiveFsPath} is not valid JSON: ${err.message}`);
          return;
        }
        res.writeHead(200, { "Content-Type": "application/javascript; charset=utf-8" });
        res.end(js);
        return;
      }
      if (ext.toLowerCase() === ".json" && !("import" in q) && !("raw" in q) && !("url" in q) && req.headers["sec-fetch-dest"] === "script") {
        res.writeHead(200, { "Content-Type": "application/javascript; charset=utf-8" });
        res.end(
          `throw new Error(${JSON.stringify(
            `[Ionify] IONIFY_JSON_MODULE: unsupported import form: computed dynamic import of the JSON module ${reqPath}. A JSON module can be imported dynamically only by a literal specifier; choose among literal imports at runtime.`
          )});
`
        );
        return;
      }
      const compiledClass = isPublicFile ? null : compiledSourceClass(effectiveFsPath);
      if (compiledClass && "url" in q) {
        res.writeHead(200, { "Content-Type": "application/javascript; charset=utf-8" });
        res.end(assetAsModule(normalizeUrlFromFs(rootDir, effectiveFsPath), String(q["ionify-hmr"] ?? "")));
        return;
      }
      if (compiledClass && req.headers["sec-fetch-dest"] === "script" && !sourceCompilerProvided(effectiveFsPath)) {
        res.writeHead(200, { "Content-Type": "application/javascript; charset=utf-8" });
        res.end(devRefusalModule(`[Ionify] ${sourceCompilerRequiredMessage({ sourceClass: compiledClass, source: reqPath })}`));
        return;
      }
      const providedGlobals = isPublicFile || "raw" in q || "url" in q || req.headers["sec-fetch-dest"] !== "script" ? null : localRuntimeGlobalsProvidedBy(effectiveFsPath);
      if (providedGlobals) {
        const refusal = runtimeGlobalProviderImportedMessage({
          rootDir,
          file: effectiveFsPath,
          globals: providedGlobals,
          obstacle: providerSharingObstacle(effectiveFsPath)
        });
        logError(`[resolve.runtimeGlobals] ${refusal}`);
        let providerExports = [];
        try {
          providerExports = await declaredExportNames(fs7.readFileSync(effectiveFsPath, "utf8"));
        } catch {
        }
        res.writeHead(200, { "Content-Type": "application/javascript; charset=utf-8" });
        res.end(devRefusalModule(`[Ionify] [resolve.runtimeGlobals] ${refusal}`, providerExports));
        return;
      }
      const assetModuleRequest = "import" in q && isAssetModuleExt(ext) && !compiledClass;
      const lowerExt = ext.toLowerCase();
      const addressRequest = "url" in q && !isCssLikeExt(lowerExt);
      const assetFile = isAssetExt(lowerExt) || isAssetModuleExt(lowerExt) && lowerExt !== ".html" && !isPublicFile && !sourceCompilerProvided(effectiveFsPath);
      if (isPublicFile && !isAssetExt(ext) && !assetModuleRequest && !addressRequest) {
        try {
          watcher.watchFile(effectiveFsPath);
        } catch {
        }
        res.writeHead(200, { "Content-Type": guessContentType(effectiveFsPath) });
        fs7.createReadStream(effectiveFsPath).pipe(res);
        return;
      }
      if (assetFile || assetModuleRequest || addressRequest) {
        try {
          if (assetFile || assetModuleRequest) {
            const data = fs7.readFileSync(effectiveFsPath);
            const assetHash = crypto2.createHash("sha256").update(data).digest("hex");
            const kind = "asset";
            const changed2 = graph.recordFile(effectiveFsPath, assetHash, [], [], kind);
            if (changed2) {
              logInfo(`[Graph] Asset updated: ${effectiveFsPath}`);
            }
          }
          watcher.watchFile(effectiveFsPath);
        } catch {
        }
        if ("import" in q || addressRequest) {
          const urlPath = isPublicFile ? effectiveUrlPath : normalizeUrlFromFs(rootDir, effectiveFsPath);
          const js = assetAsModule(urlPath, String(q["ionify-hmr"] ?? ""));
          res.writeHead(200, { "Content-Type": "application/javascript; charset=utf-8" });
          res.end(js);
          return;
        } else {
          res.writeHead(200, { "Content-Type": contentTypeForAsset(lowerExt) });
          fs7.createReadStream(effectiveFsPath).pipe(res);
          return;
        }
      }
      if (isCssLikeExt(ext)) {
        try {
          const cssSource = fs7.readFileSync(effectiveFsPath, "utf8");
          const isModule = "module" in q || isCssModuleLikePath(effectiveFsPath);
          const mode2 = "raw" in q ? "css:raw-string" : "url" in q ? "css:url" : isModule ? "css:module" : "inline" in q ? "css:inline" : "css:raw";
          const contentHash = getCacheKey(cssSource);
          const baseCssDir = getCasArtifactPath(casRoot, configHash, contentHash);
          const baseCssFile = path5.join(baseCssDir, "transformed.css");
          const baseCssMetaFile = path5.join(baseCssDir, "meta.json");
          watcher.watchFile(effectiveFsPath);
          const kind = "css";
          const compileOptions = devCssCompileOptions(cssSource, effectiveFsPath, isModule);
          const early = stylesheetsCompiledAhead.get(effectiveFsPath);
          stylesheetsCompiledAhead.delete(effectiveFsPath);
          stylesheetsAheadSeen.add(effectiveFsPath);
          const compileAhead = early?.running && early.code === cssSource && early.modules === isModule ? early : earlyCssConfigEffectPending && !fs7.existsSync(baseCssMetaFile) ? startDevCssCompile(compileOptions) : null;
          await earlyCssConfigEffect?.settled;
          await devCssChainProven;
          registerDevCssGraphSources();
          const baseCssMeta = readJsonFile3(baseCssMetaFile);
          const baseCssMetaCurrent = devCssMetaIsCurrent(
            baseCssMeta,
            contentHash,
            isModule,
            rootDir,
            effectiveFsPath,
            userConfig?.css?.modules
          );
          const prevDeps = graph.getNode(effectiveFsPath)?.deps ?? [];
          graph.recordStructuralDepsOf(effectiveFsPath);
          scheduleDependencyWatches(prevDeps);
          const depsStampHash = computeDepsStampHash(prevDeps);
          let artifactHash = devCssResponseHash({
            filePath: effectiveFsPath,
            contentHash,
            mode: mode2,
            depsStampHash,
            tailwindStamp: metaTailwindStampForRecipe(baseCssMeta),
            configEffect: cssConfigEffectIdentity(
              devCssConfigEffect(rootDir),
              cssMetaTailwindCompiled(baseCssMeta?.tailwindGraphContent)
            )
          });
          let casDir = getCasArtifactPath(casRoot, configHash, artifactHash);
          const jsMode = mode2 !== "css:raw";
          let casFile = path5.join(casDir, jsMode ? "transformed.js" : "transformed.css");
          let finalBuffer = null;
          if (fs7.existsSync(casFile)) {
            try {
              finalBuffer = fs7.readFileSync(casFile);
              const ok = jsMode ? looksLikeIonifyCssJsModule(finalBuffer) : !looksLikeIonifyCssJsModule(finalBuffer);
              const uncompiled = ok && storedCssHoldsCompilerDirective(
                finalBuffer.toString("latin1"),
                effectiveFsPath,
                jsMode ? () => {
                  try {
                    return fs7.readFileSync(baseCssFile, "utf8");
                  } catch {
                    return null;
                  }
                } : () => finalBuffer.toString("utf8")
              );
              if (uncompiled) {
                finalBuffer = null;
                res.setHeader("X-Ionify-Cache", "STALE");
              } else if (ok) {
                if (baseCssMetaCurrent) {
                  res.setHeader("X-Ionify-Cache", "HIT");
                } else {
                  finalBuffer = null;
                  res.setHeader("X-Ionify-Cache", "STALE");
                }
              } else {
                finalBuffer = null;
                res.setHeader("X-Ionify-Cache", "MISMATCH");
              }
            } catch {
              finalBuffer = null;
            }
          }
          if (finalBuffer && !fs7.existsSync(baseCssFile)) {
            try {
              registerDevCssGraphSources();
              const { css: compiledCss, tokens, deps, urlDeps, pipelineHash, postcssConfigFile, tailwindGraphContent, configEffect, snapshotProven, storedUnder, dirProofs } = await compileDevCss(compileOptions, compileAhead);
              const depsAbs = deps.map((d) => d.filePath).filter(Boolean);
              const urlDepsAbs = urlDeps.map((d) => d.filePath).filter(Boolean);
              const allDepsAbs = [...depsAbs, ...urlDepsAbs];
              const changed2 = graph.recordFileAndDependencies(effectiveFsPath, contentHash, allDepsAbs, kind);
              if (changed2) {
                logInfo(`[Graph] CSS updated: ${effectiveFsPath}`);
              }
              scheduleDependencyWatches(allDepsAbs);
              if (!snapshotProven) throw new Error("css inputs changed during compile");
              fs7.mkdirSync(baseCssDir, { recursive: true });
              const tmp = `${baseCssFile}.tmp-${process.pid}-${Date.now()}`;
              fs7.writeFileSync(tmp, compiledCss, "utf8");
              fs7.renameSync(tmp, baseCssFile);
              writeJsonFile3(baseCssMetaFile, buildDevCssMeta({
                rootDir,
                contentHash,
                pipelineHash,
                depsAbs,
                urlDepsAbs,
                modules: isModule,
                tailwindGraphContent,
                postcssConfigFile,
                configEffect,
                dirProofs
              }));
              if (isModule && tokens) {
                const tokPath = path5.join(baseCssDir, "tokens.json");
                if (!fs7.existsSync(tokPath)) writeJsonFile3(tokPath, tokens);
              }
              storedUnder(baseCssDir, casRoot);
            } catch {
            }
          }
          if (!finalBuffer) {
            let body;
            let unprovenCompile = false;
            let responseStoredUnder = null;
            if (mode2 === "css:url") {
              const rawUrl = `${effectiveUrlPath}?v=${contentHash}-${depsStampHash.slice(0, 8)}`;
              body = renderCssUrlModule(rawUrl);
              if (!fs7.existsSync(baseCssFile) || !baseCssMetaCurrent) {
                try {
                  registerDevCssGraphSources();
                  const { css: compiledCss, tokens, deps, urlDeps, pipelineHash, postcssConfigFile, tailwindGraphContent, configEffect, snapshotProven, storedUnder, dirProofs } = await compileDevCss(compileOptions, compileAhead);
                  const depsAbs = deps.map((d) => d.filePath).filter(Boolean);
                  const urlDepsAbs = urlDeps.map((d) => d.filePath).filter(Boolean);
                  const allDepsAbs = [...depsAbs, ...urlDepsAbs];
                  body = renderCssUrlModule(`${effectiveUrlPath}?v=${contentHash}-${computeDepsStampHash(allDepsAbs).slice(0, 8)}`);
                  const changed2 = graph.recordFileAndDependencies(effectiveFsPath, contentHash, allDepsAbs, kind);
                  if (changed2) {
                    logInfo(`[Graph] CSS updated: ${effectiveFsPath}`);
                  }
                  scheduleDependencyWatches(allDepsAbs);
                  if (!snapshotProven) throw new Error("css inputs changed during compile");
                  fs7.mkdirSync(baseCssDir, { recursive: true });
                  const tmp = `${baseCssFile}.tmp-${process.pid}-${Date.now()}`;
                  fs7.writeFileSync(tmp, compiledCss, "utf8");
                  fs7.renameSync(tmp, baseCssFile);
                  writeJsonFile3(baseCssMetaFile, buildDevCssMeta({
                    rootDir,
                    contentHash,
                    pipelineHash,
                    depsAbs,
                    urlDepsAbs,
                    modules: isModule,
                    tailwindGraphContent,
                    postcssConfigFile,
                    configEffect,
                    dirProofs
                  }));
                  if (isModule && tokens) {
                    const tokPath = path5.join(baseCssDir, "tokens.json");
                    writeJsonFile3(tokPath, tokens);
                  }
                  storedUnder(baseCssDir, casRoot);
                } catch {
                }
              }
            } else {
              registerDevCssGraphSources();
              const { css: compiledCss, tokens, deps, urlDeps, pipelineHash, postcssConfigFile, tailwindGraphContent, configEffect, chainCurrent, snapshotProven, storedUnder, dirProofs } = await compileDevCss(compileOptions, compileAhead);
              unprovenCompile = !snapshotProven;
              responseStoredUnder = storedUnder;
              const servedCss = rewriteCssUrls(
                rewriteCssImportSpecifiers(
                  compiledCss,
                  effectiveFsPath,
                  rootDir,
                  moduleResolver
                ),
                effectiveFsPath,
                rootDir,
                // Dev serve-time url() rebasing (CSS Option 2) — map each local url() asset to its
                // dev-served public path so `@/`-alias + bare-package url()s resolve (relative ones
                // already would). Mirrors the build emit-time rebasing via the shared resolver, so
                // the phase-neutral CAS `transformed.css` stays untouched.
                (abs) => isForbiddenFsPath(abs) || !fs7.existsSync(abs) ? null : normalizeUrlFromFs(rootDir, abs)
              );
              const depsAbs = deps.map((d) => d.filePath).filter(Boolean);
              const urlDepsAbs = urlDeps.map((d) => d.filePath).filter(Boolean);
              const allDepsAbs = [...depsAbs, ...urlDepsAbs];
              const nextDepsStampHash = computeDepsStampHash(allDepsAbs);
              artifactHash = devCssResponseHash({
                filePath: effectiveFsPath,
                contentHash,
                mode: mode2,
                depsStampHash: nextDepsStampHash,
                tailwindStamp: compileTailwindStampForRecipe(tailwindGraphContent),
                configEffect: cssConfigEffectIdentity(configEffect, cssMetaTailwindCompiled(tailwindGraphContent))
              });
              casDir = getCasArtifactPath(casRoot, configHash, artifactHash);
              casFile = path5.join(casDir, jsMode ? "transformed.js" : "transformed.css");
              const changed2 = graph.recordFileAndDependencies(effectiveFsPath, contentHash, allDepsAbs, kind);
              if (changed2) {
                logInfo(`[Graph] CSS updated: ${effectiveFsPath}`);
              }
              scheduleDependencyWatches(allDepsAbs);
              try {
                if (!snapshotProven) throw new Error("css inputs changed during compile");
                const alreadyExists = fs7.existsSync(baseCssFile) && baseCssMetaCurrent;
                if (!alreadyExists) {
                  fs7.mkdirSync(baseCssDir, { recursive: true });
                  const tmp = `${baseCssFile}.tmp-${process.pid}-${Date.now()}`;
                  fs7.writeFileSync(tmp, compiledCss, "utf8");
                  fs7.renameSync(tmp, baseCssFile);
                }
                if (chainCurrent || !alreadyExists) writeJsonFile3(baseCssMetaFile, buildDevCssMeta({
                  rootDir,
                  contentHash,
                  pipelineHash,
                  depsAbs,
                  urlDepsAbs,
                  modules: isModule,
                  tailwindGraphContent,
                  postcssConfigFile,
                  configEffect,
                  dirProofs
                }));
                if (isModule && tokens) {
                  const tokPath = path5.join(baseCssDir, "tokens.json");
                  if (!alreadyExists || !fs7.existsSync(tokPath)) writeJsonFile3(tokPath, tokens);
                }
                if (!alreadyExists || chainCurrent) storedUnder(baseCssDir, casRoot);
              } catch {
              }
              if (mode2 === "css:raw") {
                body = servedCss;
              } else if (mode2 === "css:raw-string") {
                body = renderCssRawStringModule(servedCss);
              } else {
                body = renderCssModule({
                  css: servedCss,
                  filePath: effectiveFsPath,
                  tokens: isModule ? tokens ?? {} : void 0
                });
              }
            }
            finalBuffer = Buffer.from(body, "utf8");
            res.setHeader("X-Ionify-Cache", "MISS");
            try {
              if (unprovenCompile) throw new Error("css inputs changed during compile");
              fs7.mkdirSync(casDir, { recursive: true });
              fs7.writeFileSync(casFile, finalBuffer);
              responseStoredUnder?.(casDir, casRoot);
            } catch {
            }
          }
          const etag = `W/"css-${configHash}-${artifactHash}-${mode2}"`;
          if (jsMode) {
            sendBuffer(req, res, 200, "application/javascript; charset=utf-8", finalBuffer, {
              etag,
              cacheControl: "no-cache"
            });
          } else {
            sendBuffer(req, res, 200, "text/css; charset=utf-8", finalBuffer, {
              etag,
              cacheControl: "no-cache"
            });
          }
          hmr.settleError(effectiveUrlPath);
          logInfo(`Served: ${effectiveUrlPath} ${mode2}`);
          return;
        } catch (err) {
          logError("Failed to process CSS", err);
          hmr.broadcastError({
            message: err instanceof Error ? `Failed to process CSS: ${err.stack || err.message}` : `Failed to process CSS: ${String(err)}`
          }, { retainKey: effectiveUrlPath, imported: hmrModules.isImported(effectiveUrlPath) });
          const failedInputs = failedCssInputs(err, effectiveFsPath);
          if (failedInputs.length > 0) {
            try {
              const known = graph.getNode(effectiveFsPath)?.deps ?? [];
              graph.recordFileAndDependencies(
                effectiveFsPath,
                getCacheKey(fs7.readFileSync(effectiveFsPath, "utf8")),
                Array.from(/* @__PURE__ */ new Set([...known, ...failedInputs])),
                "css"
              );
              scheduleDependencyWatches(failedInputs, true);
            } catch {
            }
          }
          res.statusCode = 500;
          const refusalCode = err?.code;
          const named = refusalCode === CSS_COMPILER_REQUIRED || refusalCode === POSTCSS_CONFIG_UNLOADABLE || refusalCode === import_css_modules_loader.CSS_MODULE_IMPORT_FAILED;
          if (named && err instanceof Error) {
            res.setHeader("Content-Type", "text/plain; charset=utf-8");
            res.end(err.message);
            return;
          }
          res.setHeader("Content-Type", "text/plain; charset=utf-8");
          res.end(err instanceof Error ? `Failed to process CSS
${err.message}` : "Failed to process CSS");
          return;
        }
      }
      const sourceReadAt = hmrModules.versionOf(normalizeUrlFromFs(rootDir, effectiveFsPath));
      const code = fs7.readFileSync(effectiveFsPath, "utf8");
      let hash;
      let specs;
      if (native?.parseModuleIr) {
        try {
          const ir = native.parseModuleIr(effectiveFsPath, code);
          hash = ir.hash;
          specs = ir.dependencies.map((dep) => dep.specifier);
        } catch {
          hash = getCacheKey(code);
          specs = extractImports(code, effectiveFsPath);
        }
      } else {
        hash = getCacheKey(code);
        specs = extractImports(code, effectiveFsPath);
      }
      const { localDeps, externalDeps } = classifyImportSpecifiersForGraph2(
        specs,
        effectiveFsPath,
        configuredExternalSpecifiers
      );
      const nextDeps = rewriteFederationGraphEdgeIds(
        [...localDeps, ...externalDeps],
        federationRemoteBindings
      );
      enqueueLocalGraphCompletion(localDeps);
      const changed = graph.recordFile(effectiveFsPath, hash, nextDeps);
      if (!watcher.isWatched(effectiveFsPath)) {
        watcher.watchFile(effectiveFsPath);
      }
      scheduleDependencyWatches(localDeps);
      let result;
      try {
        result = await runTransform({
          path: effectiveFsPath,
          code,
          ext,
          moduleHash: computeTransformHash(hash),
          config: userConfig ?? null
        });
      } catch (err) {
        const message = err instanceof Error ? err.stack || err.message : String(err);
        hmr.broadcastError(
          { message: isUnresolvedImport(err) ? err.message : `Failed to transform ${effectiveUrlPath}: ${message}` },
          { retainKey: effectiveUrlPath, imported: hmrModules.isImported(effectiveUrlPath) }
        );
        throw err;
      }
      hmr.settleError(effectiveUrlPath);
      scheduleBaseCasTransform({
        filePath: effectiveFsPath,
        ext,
        code,
        baseHash: hash
      });
      const runtimeGraph = resolveTransformedRuntimeGraphDeps(
        result.runtimeDependencies,
        effectiveFsPath,
        nextDeps
      );
      graph.recordFile(
        effectiveFsPath,
        hash,
        runtimeGraph.deps,
        runtimeGraph.dynamicDeps
      );
      if (depDiscoveryAhead && depCrawlExts.has(ext.toLowerCase())) {
        const announced = announceDepEntries(result.dependencyEntries);
        if (announced > 0 || depClosureTail !== null || depCrawlActive) {
          depCrawlSeen.add(`${effectiveFsPath}
${hash}`);
          crawlStaticImports(runtimeGraph.staticLocalDeps);
        }
      }
      const transformedCode = result.code;
      res.setHeader("X-Ionify-Cache", changed ? "MISS" : "HIT");
      const withDefine = devResponseTakesDefine(effectiveFsPath) ? applyDefineReplacements(transformedCode, defineConfig, effectiveFsPath) : transformedCode;
      const envApplied = applyEnvPlaceholders(withDefine, ext);
      if (path5.extname(effectiveFsPath) === ".html") {
        activateFeaturePacksOnNextDocument();
        const documentRouteKey = normalizeDocumentRouteKey(reqPath);
        routeHints.beginDocument({
          routeKey: documentRouteKey,
          documentUrl: requestUrlWithQuery,
          clientKey: routeHintClientKey,
          observedAtMs: routeHintObservedAtMs
        });
        scheduleProductionArtifactPublication(`document:${documentRouteKey}`);
        const currentStartupPolicySnapshot = startupPolicyEnabled ? refreshStartupPolicySnapshot() : null;
        let htmlOut = envApplied;
        const preloadUrl = (hintUrl) => {
          if (!hintUrl) return;
          htmlOut = injectModulePreload(htmlOut, hintUrl);
        };
        if (startupPolicyEnabled) {
          htmlOut = injectInlineScript(htmlOut, buildStartupPolicyClientScript(documentRouteKey));
        }
        const routeAwarePreloads = /* @__PURE__ */ new Set();
        const startupPolicyPreloads = startupPolicyPreloadAuthorityEnabled ? selectStartupPolicyPreloads(currentStartupPolicySnapshot, documentRouteKey) : [];
        const preloadHints = startupPolicyPreloads.length > 0 ? startupPolicyPreloads : routeHints.selectPreloads(documentRouteKey, {
          maxEntries: 24,
          maxDepEntries: 8,
          maxSourceEntries: 16,
          minRequestCount: 1
        });
        const preloadStanding = hmrModules.preloadStanding();
        for (const hint of preloadHints) {
          if (!isRouteHintPreloadValid(hint.url, hint.kind)) continue;
          if (hint.kind === "source") {
            const standing = preloadStanding(hint.url);
            if (standing === "out") routeHints.forget(hint.url);
            if (standing === "out" || standing === "unread") continue;
          }
          for (const preloadUrlCandidate of expandRouteHintPreloadUrls(hint.url, hint.kind)) {
            routeAwarePreloads.add(preloadUrlCandidate);
          }
        }
        if (routeAwarePreloads.size > 0) {
          for (const routePreload of routeAwarePreloads) {
            preloadUrl(routePreload);
          }
          logInfo(
            startupPolicyPreloads.length > 0 ? `[phase23] Startup policy ${documentRouteKey}: modulepreload=${routeAwarePreloads.size}` : `[phase22] Route hints ${documentRouteKey}: modulepreload=${routeAwarePreloads.size}`
          );
        } else {
          const preloadDepsUrl = (hintUrl) => {
            const fileName = depsFileNameFromRuntimeUrl(hintUrl);
            if (!fileName) return;
            if (!fs7.existsSync(path5.join(depsRoot, fileName))) return;
            preloadUrl(depsRuntimeUrl(fileName));
          };
          const packPreloads = new Set(collectBootstrapRoutedPackPreloadUrls());
          const packFilesForVendorDeps = /* @__PURE__ */ new Set();
          if (vendorPacksEnabled) {
            for (const dep of vendorDeps) {
              const packFileName = vendorPackV2.fileNameToPackFile.get(dep.fileName) ?? null;
              if (!packFileName) continue;
              if (!fs7.existsSync(path5.join(depsRoot, packFileName))) continue;
              packFilesForVendorDeps.add(packFileName);
              const chunkFiles = vendorPackV2.packFileToChunkFiles.get(packFileName) ?? (() => {
                const shared = vendorPackV2.packFileToSharedFile.get(packFileName) ?? null;
                return shared ? [shared] : [];
              })();
              if (chunkFiles.length === 0) continue;
              for (const chunkFile of chunkFiles) {
                if (typeof chunkFile !== "string" || !chunkFile.endsWith(".js")) continue;
                if (!fs7.existsSync(path5.join(depsRoot, chunkFile))) continue;
                packPreloads.add(depsRuntimeUrl(chunkFile));
              }
            }
          }
          if (packFilesForVendorDeps.size > 0) {
            for (const depsUrl of Array.from(packPreloads).sort()) preloadDepsUrl(depsUrl);
            for (const packFileName of Array.from(packFilesForVendorDeps).sort()) {
              preloadDepsUrl(depsRuntimeUrl(packFileName));
            }
          } else if (packPreloads.size > 0) {
            const sharedPreload = vendorPackSharedUrl || vendorCoreSharedUrl;
            if (sharedPreload) preloadDepsUrl(sharedPreload);
            for (const depsUrl of Array.from(packPreloads).sort()) preloadDepsUrl(depsUrl);
          } else {
            ensureVendorPackFile();
            const sharedPreload = vendorPackSharedUrl || vendorCoreSharedUrl;
            if (sharedPreload) preloadDepsUrl(sharedPreload);
            const vendorPackUrl = getVendorPackUrl();
            if (vendorPackUrl) preloadUrl(vendorPackUrl);
          }
        }
        await depPublicationPaused();
        const importMapTag2 = dplImportMapTag();
        const withImportMap = importMapTag2 ? insertFirstInHead(htmlOut, importMapTag2) : htmlOut;
        const injected = injectHMRClient(withImportMap, hmr.documentToken(), hmr.updatePosition());
        const htmlBuffer = Buffer.from(injected, "utf8");
        const etag = weakEtagFromContent(`html-${configHash}`, htmlBuffer);
        sendBuffer(req, res, 200, "text/html; charset=utf-8", htmlBuffer, {
          etag,
          cacheControl: "no-cache"
        });
      } else {
        routeHints.noteRequest({
          url: withoutHmrVersion(requestUrlWithQuery),
          kind: "source",
          refererUrl: routeHintReferer && withoutHmrVersion(routeHintReferer),
          clientKey: routeHintClientKey,
          observedAtMs: routeHintObservedAtMs
        });
        const startupInstrumented = guessContentType(effectiveFsPath).startsWith("application/javascript") ? startupInstrumentJavaScriptCode(
          withEvaluationMarks(
            normalizeUrlFromFs(rootDir, effectiveFsPath),
            hmrModules.serve(
              normalizeUrlFromFs(rootDir, effectiveFsPath),
              effectiveFsPath,
              code,
              envApplied,
              isRootScript(effectiveFsPath, code),
              sourceReadAt
            )
          )
        ) : envApplied;
        const finalBuffer = Buffer.from(startupInstrumented);
        settleUnimportedErrors();
        const etag = weakEtagFromContent(`mod-${configHash}`, finalBuffer);
        sendBuffer(req, res, 200, guessContentType(effectiveFsPath), finalBuffer, {
          etag,
          cacheControl: "no-cache"
        });
      }
      logInfo(`Served: ${effectiveUrlPath} deps:${nextDeps.length} ${changed ? "(updated)" : "(cached)"}`);
      if (cacheDebug) {
        const m = transformCache.metrics();
        logInfo(`[Ionify][Dev Cache] hits:${m.hits} misses:${m.misses} casHits:${m.casHits} casMisses:${m.casMisses} size:${m.size}`);
      }
    } catch (err) {
      logError("Error serving request:", err);
      res.statusCode = 500;
      if (err instanceof Error && ["IONIFY_APP_CJS", "IONIFY_UNRESOLVED_IMPORT"].includes(String(err.code))) {
        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.end(err.message);
        return;
      }
      res.end("Internal Server Error");
    } finally {
      activeRequests = Math.max(activeRequests - 1, 0);
      lastRequestEndedAt = Date.now();
      devCssCompiler?.reportRequests(activeRequests, lastRequestEndedAt);
    }
  };
  const builtinRequire = createRequire(import.meta.url);
  const server = httpsOptions ? builtinRequire("https").createServer(httpsOptions, requestHandler) : builtinRequire("http").createServer(requestHandler);
  server.keepAliveTimeout = 65e3;
  const dependencyEnvironmentPaths = new Set(
    dependencyEnvironmentWatchPaths(workspace.workspaceRoot, rootDir)
  );
  const clearGenerationTimers = (timers) => {
    for (const timer of timers.values()) clearTimeout(timer);
    timers.clear();
  };
  const dependencySubsystemBusy = () => activeRequests > 0 || depUsageScanRunning || manualSlimBuildRunning || manualBuildRunning || featureBuildRunning || featureSlimBuildRunning || // Ruling 60 §6: a generation is never activated while a closure call runs or waits.
  depClosureTail !== null;
  const activateDependencyGeneration = async (snapshot, reasons) => {
    if (shuttingDown) return;
    if (dependencySubsystemBusy()) {
      dependencyEnvironmentSettler.notify("await-dependency-quiescence");
      return;
    }
    const nextDepsHash = computeDepsHash(configHash, snapshot.lockfile, {
      nodeEnv: depsNodeEnv,
      sourcemap: depsSourcemapEnabled,
      bundleEsm: depsBundleEsmEnabled,
      sharedChunks: depsSharedChunksMode,
      outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
      optimizeDeps: userConfig?.optimizeDeps,
      devLinkedSource: linkedSourceServingEnabled()
    });
    const previousDepsHash = depsHash;
    const previousDepsRoot = depsRoot;
    papContractsPublished = false;
    papArtifactsPublished = false;
    papDirty = true;
    cancelProductionArtifactsPublication("dependency-environment");
    if (nextDepsHash !== previousDepsHash) {
      const nextDepsRoot = path5.join(ionifyDir, "deps", nextDepsHash);
      fs7.mkdirSync(nextDepsRoot, { recursive: true });
      let promoted = 0;
      let skipped = 0;
      if (native?.depsPromoteArtifacts) {
        try {
          const result = native.depsPromoteArtifacts(
            fs7.existsSync(path5.join(previousDepsRoot, "manifest.json")) ? previousDepsRoot : null,
            nextDepsRoot,
            nextDepsHash,
            DEPS_OPTIMIZER_OUTPUT_VERSION,
            resolveDplTopologyIdentity(userConfig?.optimizeDeps),
            // R40 §11.2 PG-F1: dev resolves dependencies from the project and, for its own runtime
            // dependencies (react-refresh), from Ionify's module directory (`createRequire` below).
            [rootDir, path5.dirname(fileURLToPath(import.meta.url))]
          );
          promoted = result.promoted;
          skipped = result.skipped;
        } catch (error) {
          logWarn(`[deps] DPL generation promotion failed closed: ${String(error)}`);
        }
      }
      if (devStableTimer) clearTimeout(devStableTimer);
      devStableTimer = null;
      devStableServedCount = 0;
      depsHash = nextDepsHash;
      depsRoot = nextDepsRoot;
      process.env.IONIFY_DEPS_HASH = nextDepsHash;
      pruneDepsCache(ionifyDir, nextDepsHash);
      refreshDepsManifestIndex();
      directDepUsageFileNames.clear();
      loadDirectDepUsageFileNamesFromDisk();
      depUsageIndex = packSlimmingEnabled ? loadDepUsageIndexFromDisk() : null;
      setDirectDepUsageFileNames(depUsageIndex);
      vendorPackLastRequestCounts = vendorPacksEnabled ? loadDepRequestCounts(vendorPackRequestsPath()) : /* @__PURE__ */ new Map();
      vendorPackSessionRequestCounts?.clear();
      vendorPackRequestCountsDirty = false;
      vendorPackRequestCountsLastFlush = 0;
      clearGenerationTimers(manualSlimBuildTimers);
      clearGenerationTimers(manualBuildTimers);
      clearGenerationTimers(featureBuildTimers);
      clearGenerationTimers(featureSlimBuildTimers);
      manualSlimBuildQueue.length = 0;
      manualBuildQueue.length = 0;
      featureBuildQueue.length = 0;
      featureSlimBuildQueue.length = 0;
      manualState.clear();
      manualSlimState.clear();
      for (const entries of manualObserved.values()) entries.clear();
      featureObserved.clear();
      packEntryCanonicalPaths.forget();
      packEntryFileNameKeys.forget();
      featureState.clear();
      featureLastReadyState.clear();
      featureSlimState.clear();
      featureLastReadySlimState.clear();
      featurePackFileNameToChunkGroup.clear();
      plannedFeatureGroups.clear();
      featurePackActivationPending = false;
      vendorPackV2 = new VendorPackV2IndexManager({
        depsRoot,
        depsHash,
        outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION,
        allowPackFilePrefix: vendorPackV2AllowedPrefix,
        log: { info: logInfo, warn: logWarn }
      });
      vendorPackV2.loadFromDisk({ admitMembers: true });
      loadFeaturePackIndex();
      featurePackRoutingHashCache = null;
      vendorPackV2RoutingHashCache = null;
      for (const depFile of graph.listFilesByKind("dep")) {
        graph.removeFile(depFile);
      }
      graph.flush();
      bumpDevStable();
      logInfo(
        `[deps] DPL generation activated ${previousDepsHash} -> ${nextDepsHash} (promoted=${promoted}, reoptimize=${skipped}, reasons=${reasons.join(",") || "unknown"})`
      );
    } else {
      refreshDepsManifestIndex();
      logInfo(
        `[deps] Dependency environment converged without store rotation (depsHash=${depsHash}, reasons=${reasons.join(",") || "unknown"})`
      );
    }
    reloadDocuments({
      previous: previousDepsHash,
      current: depsHash
    });
    dependencyEnvironmentReconciling = false;
    scheduleProductionArtifactPublication("dependency-generation", "contracts");
  };
  const dependencyEnvironmentSettler = new DependencyEnvironmentSettler({
    workspaceRoot: workspace.workspaceRoot,
    projectRoot: rootDir,
    settleMs: 250,
    onStable: activateDependencyGeneration,
    onInvalid: (reason) => {
      logWarn(`[deps] Dependency environment is not stable; retaining ${depsHash}: ${reason}`);
    }
  });
  for (const dependencyEnvironmentPath of dependencyEnvironmentPaths) {
    watcher.watchFile(dependencyEnvironmentPath, { allowMissing: true });
  }
  let linkedSourceReloadTimer = null;
  const linkedSourceChanged = [];
  const settleLinkedSourceChange = (file) => {
    linkedSourceChanged.push(file);
    if (linkedSourceReloadTimer) clearTimeout(linkedSourceReloadTimer);
    linkedSourceReloadTimer = setTimeout(() => {
      linkedSourceReloadTimer = null;
      const changed = linkedSourceChanged.splice(0);
      if (shuttingDown) return;
      logInfo(`[deps] ${changed.length} linked source change(s) a served dependency consumed; reloading clients`);
      reloadDocuments({ previous: depsHash, current: depsHash, linkedSources: changed.length });
      scheduleLinkedSourceWatch();
    }, 250);
    if (linkedSourceReloadTimer.unref) linkedSourceReloadTimer.unref();
  };
  const onSourceChange = (file, status) => {
    logInfo(`[Watcher] ${status}: ${file}`);
    noteDevSourceChange(file, status);
    if (linkedSourcePaths.has(path5.resolve(file)) && !dependencyEnvironmentPaths.has(path5.resolve(file))) {
      papContractsPublished = false;
      papArtifactsPublished = false;
      papDirty = true;
      cancelProductionPublication(`linked:${status}`);
      scheduleProductionArtifactPublication(`linked:${status}`, "contracts");
      settleLinkedSourceChange(file);
      return;
    }
    if (dependencyEnvironmentPaths.has(path5.resolve(file))) {
      dependencyEnvironmentReconciling = true;
      papContractsPublished = false;
      papArtifactsPublished = false;
      papDirty = true;
      cancelProductionPublication(`dependency:${status}`);
      dependencyEnvironmentSettler.notify(`${status}:${path5.basename(file)}`);
      return;
    }
    papContractsPublished = false;
    papArtifactsPublished = false;
    papDirty = true;
    cancelProductionPublication(`watch:${status}`);
    scheduleProductionArtifactPublication(`watch:${status}`, "contracts");
    const ext = path5.extname(file).toLowerCase();
    const isReactFastRefreshBoundary = isReactRefreshBoundaryChange(ext, status);
    const isCssBoundary = status !== "deleted" && isCssLikeExt(ext);
    const collected = graph.collectAffected([file]);
    const fileUrl = normalizeUrlFromFs(rootDir, file);
    hmr.settleError(fileUrl);
    hmrModules.noteChanged(fileUrl);
    if (status === "deleted") forgetAwaiting(path5.resolve(file));
    const awaited = status === "deleted" ? void 0 : awaitedImports.get(path5.resolve(file));
    const awaiting = awaited && new Set([...awaited].filter((importer) => fs7.existsSync(importer)));
    if (awaited) {
      awaitedImports.delete(path5.resolve(file));
      for (const importer of awaited) if (!awaiting.has(importer)) forgetAwaiting(importer);
      forgetResolutionMisses();
      if (!awaiting.size && !hmrModules.has(fileUrl)) {
        watcher.unwatchFile(file);
        return;
      }
    }
    if (awaiting?.size) {
      for (const importer of awaiting) staleResolutions.add(importer);
      if (!hmrModules.has(fileUrl)) {
        logInfo(`[HMR] ${path5.basename(file)} created: ${awaiting.size} module(s) waited for it`);
        for (const importer of awaiting) onSourceChange(importer, "changed");
        return;
      }
    }
    const isServedModule = status !== "deleted" && !isCssLikeExt(ext) && hmrModules.has(fileUrl);
    const isUnreferencedDelete = status === "deleted" && !isCssLikeExt(ext) && ext !== ".html" && !hmrModules.reachable(fileUrl) && // Its direct importers: a Tailwind stylesheet reads every source file, and through it the entry "depends" on all.
    !graph.getDependents(file).some((absPath) => absPath !== file && !isCssLikePath(absPath));
    if (status === "deleted" && !isUnreferencedDelete && !isCssLikeExt(ext) && ext !== ".html") {
      const importers = /* @__PURE__ */ new Set([
        ...hmrModules.importersOf(fileUrl),
        ...graph.getDependents(file).filter((absPath) => !isCssLikePath(absPath))
      ]);
      importers.delete(file);
      if (importers.size) {
        logInfo(`[HMR] ${path5.basename(file)} deleted: still imported by ${importers.size} module(s)`);
        forgetResolutionsTo(path5.resolve(file));
        for (const importer of importers) staleResolutions.add(importer);
        hmrModules.remove(fileUrl);
        settleUnimportedErrors();
        graph.removeFile(file);
        watcher.unwatchFile(file);
        awaitImports([path5.resolve(file)], importers);
        for (const importer of importers) onSourceChange(importer, "changed");
        return;
      }
    }
    if (isUnreferencedDelete) logInfo(`[HMR] ${path5.basename(file)} deleted: no module imports it`);
    const affected = isUnreferencedDelete ? collected.filter((absPath) => absPath !== file && isCssLikePath(absPath)) : isServedModule || isReactFastRefreshBoundary || isCssBoundary ? [
      file,
      ...collected.filter(
        (absPath) => absPath !== file && isCssLikePath(absPath)
      )
    ] : collected;
    if (!isUnreferencedDelete && !affected.includes(file)) {
      affected.unshift(file);
    }
    let modules = [];
    let changedSource = null;
    for (const absPath of affected) {
      const reason = absPath === file ? status === "deleted" ? "deleted" : "changed" : "dependent";
      let hash = null;
      if (reason !== "deleted") {
        if (absPath === file) {
          try {
            changedSource = fs7.readFileSync(absPath, "utf8");
            hash = getCacheKey(changedSource);
          } catch {
            hash = graph.getNode(absPath)?.hash ?? null;
          }
        } else {
          hash = graph.getNode(absPath)?.hash ?? null;
        }
      }
      modules.push({
        absPath,
        url: isCssLikePath(absPath) ? `${normalizeUrlFromFs(rootDir, absPath)}?inline` : isAssetExt(path5.extname(absPath).toLowerCase()) || path5.extname(absPath).toLowerCase() === ".json" || isAssetModuleExt(path5.extname(absPath)) && graph.getNode(absPath)?.kind === "asset" ? `${normalizeUrlFromFs(rootDir, absPath)}?import` : normalizeUrlFromFs(rootDir, absPath),
        hash,
        reason
      });
    }
    const valueHolders = [];
    for (const mod of modules) {
      const styleUrl = normalizeUrlFromFs(rootDir, mod.absPath);
      const styleQuery = hmrModules.styleQuery(styleUrl);
      if (mod.reason === "deleted" || !isCssLikePath(mod.absPath)) continue;
      mod.order = hmrModules.stamp();
      if (!hmrModules.has(styleUrl)) continue;
      if (styleQuery || isCssModuleLikePath(mod.absPath)) {
        mod.url = `${styleUrl}${styleQuery ?? "?inline"}`;
        mod.previousUrl = hmrModules.current(mod.url);
        mod.version = hmrModules.advance(styleUrl);
      }
      const holders = hmrModules.valueImporters(styleUrl);
      if (!holders.size) continue;
      if (mod.version === void 0) hmrModules.advance(styleUrl);
      valueHolders.push(...acceptingModules(styleUrl, mod.absPath, "importers", false, void 0, holders));
    }
    if (isServedModule) {
      const [changed, ...stylesheets] = modules;
      const remount = changedSource !== null && hmrModules.changeHooks(fileUrl, changedSource);
      const accepting = acceptingModules(fileUrl, file, "self", remount).map(
        (mod) => mod.reason === "changed" ? { ...mod, hash: changed.hash } : mod
      );
      modules = accepting[0].action === "reload" ? accepting : [...accepting, ...stylesheets];
    }
    if (valueHolders.length && modules[0]?.action !== "reload") {
      const reload = valueHolders.find((mod) => mod.action === "reload");
      if (reload) modules = [reload];
      else {
        const taken = new Set(valueHolders.map((mod) => mod.url));
        modules = [...modules.filter((mod) => !(mod.action === "accept" && taken.has(mod.url))), ...valueHolders];
      }
    }
    const summary = modules.length ? hmr.queueUpdate(modules) : null;
    if (summary) {
      logInfo(
        `[HMR] update ${summary.id} -> ${summary.modules.length} module(s) queued`
      );
    }
    if (status === "deleted") {
      hmrModules.remove(fileUrl);
      settleUnimportedErrors();
      graph.removeFile(file);
      watcher.unwatchFile(file);
    }
  };
  watcher.on("change", onSourceChange);
  const appearedFiles = /* @__PURE__ */ new Set();
  let appearedFlush = null;
  watcher.on("appear", (file) => {
    if (shuttingDown) return;
    appearedFiles.add(file);
    appearedFlush ??= setTimeout(() => {
      appearedFlush = null;
      const files = [...appearedFiles];
      appearedFiles.clear();
      if (shuttingDown) return;
      const importers = resolutionsChangedBy(files).filter((importer) => fs7.existsSync(importer));
      if (!importers.length) return;
      logInfo(
        `[HMR] ${files.length === 1 ? path5.basename(files[0]) : `${files.length} files`} created: ${importers.length} module(s) import it now`
      );
      for (const importer of importers) staleResolutions.add(importer);
      for (const importer of importers) onSourceChange(importer, "changed");
    }, 50).unref();
  });
  let closingPromise = null;
  let cleanedUp = false;
  let shutdownPrepared = false;
  const signalHandlers = [];
  const prepareShutdown = () => {
    if (shutdownPrepared) return;
    shutdownPrepared = true;
    shuttingDown = true;
    pendingWatchedDeps.clear();
    pendingWatchFlush = false;
    dependencyEnvironmentSettler.close();
    if (linkedSourceWatchTimer) clearTimeout(linkedSourceWatchTimer);
    linkedSourceWatchTimer = null;
    if (linkedSourceReloadTimer) clearTimeout(linkedSourceReloadTimer);
    linkedSourceReloadTimer = null;
    try {
      hmr.close();
    } catch (err) {
      logError("Error closing HMR:", err);
    }
    if (typeof server.closeIdleConnections === "function") {
      try {
        server.closeIdleConnections();
      } catch (err) {
        logError("Error closing idle HTTP connections:", err);
      }
    }
  };
  const cleanup = (force = false) => {
    if (cleanedUp) return;
    cleanedUp = true;
    if (force) {
      server.getConnections((err, count) => {
        if (!err && count > 0) {
          server.closeAllConnections();
        }
      });
    }
    try {
      watcher.closeAll();
    } catch (err) {
      logError("Error closing watcher:", err);
    }
    try {
      hmr.close();
    } catch (err) {
      logError("Error closing HMR:", err);
    }
    routeHints.flush();
    graph.flush();
    for (const { event, handler } of signalHandlers) {
      process.off(event, handler);
    }
  };
  server.on("close", () => cleanup(false));
  const shutdown = async (exitProcess) => {
    flushVendorPackRequestCounts(true);
    prepareShutdown();
    await drainPendingGraphCompletion();
    if (!closingPromise) {
      closingPromise = new Promise((resolve, reject) => {
        const timeoutId = setTimeout(() => {
          logInfo("Server shutdown taking too long, forcing cleanup...");
          cleanup(true);
          resolve();
        }, 3e3);
        server.close((err) => {
          clearTimeout(timeoutId);
          if (err) {
            logError("Error during server shutdown:", err);
            reject(err);
          } else {
            resolve();
          }
        });
      });
    }
    try {
      await Promise.race([
        closingPromise,
        new Promise(
          (_, reject) => setTimeout(() => reject(new Error("Shutdown timeout")), 5e3)
        )
      ]);
    } catch (err) {
      logError("Shutdown error:", err);
      cleanup(true);
    }
    try {
      const pending = Array.from(pendingBaseCas.values());
      if (pending.length > 0) {
        await Promise.allSettled(pending);
      }
    } catch {
    }
    await earlyCssConfigEffect?.stop();
    await devCssCompiler?.stop();
    await declaredDepsPrepared;
    if (baseCasPool) {
      try {
        await baseCasPool.drain();
      } catch {
      }
      try {
        await baseCasPool.close();
      } catch {
      }
      baseCasPool = null;
    }
    if (exitProcess) {
      setTimeout(() => process.exit(0), 100);
    }
  };
  if (enableSignalHandlers) {
    const onSignal = () => {
      void shutdown(true);
    };
    process.on("SIGINT", onSignal);
    process.on("SIGTERM", onSignal);
    signalHandlers.push({ event: "SIGINT", handler: onSignal });
    signalHandlers.push({ event: "SIGTERM", handler: onSignal });
  }
  await new Promise((resolve, reject) => {
    const onError = (err) => reject(err);
    server.once("error", onError);
    server.listen(resolvedPort, resolvedHost, () => {
      server.off("error", onError);
      resolve();
    });
  });
  const address = server.address();
  const actualPort = address && typeof address === "object" && address?.port ? address.port : resolvedPort;
  logInfo(`Ionify Dev Server (Phase 2) at ${protocol}://localhost:${actualPort}`);
  logInfo(`Ready in ${Date.now() - bootStartMs}ms`);
  logInfo(`HMR listening at /__ionify_hmr (SSE)`);
  bumpDevStable();
  const prewarmLabel = vendorPacksForce ? "vendor pack" : vendorPacksProgressive || vendorPacksManual ? "vendor core" : "vendor deps";
  const prewarmEntries = vendorPacksForce ? vendorPackEntries : vendorDeps;
  let prewarmMissing = [];
  let prewarmChunked = false;
  if (prewarmEntries.length > 0) {
    if (vendorPacksForce && vendorPackPlan) {
      logInfo(
        `[deps] Vendor packs enabled (${vendorPacksMode}) members=${vendorPackEntries.length} maxBytes=${vendorPackMaxBytes} maxMembers=${vendorPackMaxMembers}`
      );
    }
    const labels = prewarmEntries.map((d) => d.packageLabel).join(", ");
    logInfo(`[deps] ${prewarmLabel} detected (${prewarmEntries.length}): ${labels}`);
    ensureVendorPackFile();
    prewarmMissing = prewarmEntries.filter((d) => !fs7.existsSync(path5.join(depsRoot, d.fileName)));
    const sharedFileName = vendorPacksForce ? vendorPackSharedFileName : vendorCoreSharedFileName;
    const sharedMissing = sharedFileName ? !fs7.existsSync(path5.join(depsRoot, sharedFileName)) : false;
    if (prewarmMissing.length > 0 || sharedMissing) {
      logInfo(`[deps] Pre-warming ${prewarmLabel} (${prewarmMissing.length}) in parallel...`);
      prewarmChunked = vendorPacksForce ? canChunkVendorPacks : canChunkVendorCore;
    }
  }
  const includes = Array.isArray(userConfig?.optimizeDeps?.include) ? userConfig.optimizeDeps.include : [];
  const includeEntries = [];
  if (includes.length > 0) {
    logInfo(`[deps] Pre-warming ${includes.length} dependencies: ${includes.join(", ")}`);
    for (const pkgName of includes) {
      try {
        const resolved = native?.resolveModule?.(pkgName, rootDir);
        const entryPath = resolved?.fsPath || resolved?.fs_path;
        if (entryPath) includeEntries.push({ entryPath, packageLabel: pkgName });
        else logWarn(`[deps] Cannot pre-warm ${pkgName}: resolution failed`);
      } catch (err) {
        logWarn(`[deps] Failed to pre-warm ${pkgName}: ${err}`);
      }
    }
  }
  const prepareDeclaredDeps = async () => {
    const single = prewarmChunked ? includeEntries : [...prewarmMissing, ...includeEntries];
    const grouped = prewarmChunked ? prewarmEntries : [];
    if (single.length === 0 && grouped.length === 0) return;
    const start = Date.now();
    if (native?.optimizeDepsParallelSplitAsync && !depsSourcemapEnabled && depsBundleEsmEnabled) {
      try {
        const result = await native.optimizeDepsParallelSplitAsync(
          single.map((d) => ({ entryPath: d.entryPath, depsHash })),
          grouped.map((d) => ({ entryPath: d.entryPath, depsHash })),
          ionifyDir,
          "cover"
        );
        for (const error of result.errors) logWarn(`[deps] Prewarm failed: ${error}`);
        broadcastPeerDepWarnings(result.peerDepWarnings);
        refreshDepsManifestIndex();
        if (grouped.length === 0 || result.chunkGroup) {
          logInfo(
            `[deps] \u2713 Prewarmed ${single.length + grouped.length} dependencies (${Date.now() - start}ms, group=${result.chunkGroup || "none"}, chunks=${result.chunkFiles.length})`
          );
          return;
        }
      } catch (err) {
        logWarn(`[deps] Prewarm failed (fallback to per-entry): ${String(err)}`);
      }
    }
    if (!native?.optimizeDependency) return;
    for (const dep of prewarmChunked ? [...prewarmEntries, ...includeEntries] : single) {
      try {
        const result = native.optimizeDependency(
          dep.entryPath,
          depsHash,
          depsSourcemapEnabled,
          depsBundleEsmEnabled,
          ionifyDir
        );
        broadcastPeerDepWarnings(result?.peerDepWarnings ?? result?.peer_dep_warnings);
        const outPath = result?.out_path ?? result?.outPath ?? null;
        if (outPath) logInfo(`[deps] \u2713 Prewarmed ${dep.packageLabel} \u2192 ${path5.basename(outPath)}`);
      } catch (err) {
        logWarn(`[deps] Prewarm failed ${dep.packageLabel}: ${String(err)}`);
      }
    }
    refreshDepsManifestIndex();
  };
  declaredDepsPrepared = prepareDeclaredDeps().catch((err) => {
    logWarn(`[deps] Prewarm error: ${err}`);
  });
  if (depDiscoveryAhead && depStoreNewAtStart && bootstrapEntryFiles.length > 0) {
    void declaredDepsPrepared.then(() => {
      if (!shuttingDown) crawlStaticImports(bootstrapEntryFiles);
    });
  }
  if (packSlimmingEnabled) {
    const usageEntries = [];
    if (resolvedEntries && resolvedEntries.length > 0) {
      usageEntries.push(...resolvedEntries);
    } else {
      for (const candidate of [
        path5.join(rootDir, "src", "main.tsx"),
        path5.join(rootDir, "src", "main.ts"),
        path5.join(rootDir, "src", "index.tsx"),
        path5.join(rootDir, "src", "index.ts")
      ]) {
        if (fs7.existsSync(candidate)) usageEntries.push(candidate);
      }
    }
    if (!native?.resolveModule) {
      logWarn("[deps] packSlimming enabled but native.resolveModule is unavailable; skipping usage scan.");
    } else if (usageEntries.length === 0) {
      logWarn("[deps] packSlimming enabled but no entry files were detected; skipping usage scan.");
    } else if (!depUsageScanRunning) {
      depUsageScanRunning = true;
      Promise.resolve().then(async () => {
        const start = Date.now();
        if (process.env.DEBUG_DEPS) {
          logInfo(`[deps] Usage scan (Phase 5.5) starting from ${usageEntries.length} entry file(s)...`);
        }
        const scanned = await scanDepUsage({
          rootDir,
          entries: usageEntries,
          allowedRoots,
          // R41 DEV-USAGE-1: byte-keyed usage records; resolution is re-run every scan.
          parseMemoPath: path5.join(ionifyDir, "usage-parse-memo.v1.json"),
          onStylesheet: compileStylesheetAhead
        });
        await declaredDepsPrepared;
        const index = canonicalizeDepUsageIndex(scanned, depsManifestCanonicalFileNames);
        depUsageIndex = index;
        setDirectDepUsageFileNames(index);
        saveDepUsageIndexToDisk(index);
        const usageIndexHash = computeUsageIndexHash(index);
        vendorPackV2.setUsageIndexHash(usageIndexHash);
        const elapsed = Date.now() - start;
        let safe = 0;
        for (const item of index.values()) {
          if (item.hasNamespace || item.hasExportStar) continue;
          if (!Array.isArray(item.usedExports) || item.usedExports.length === 0) continue;
          safe += 1;
        }
        const skipped = Math.max(0, index.size - safe);
        if (process.env.DEBUG_DEPS) {
          logInfo(`[deps] Usage scan completed in ${elapsed}ms.`);
        }
        logInfo(`Usage scan complete (safe: ${safe}, skipped: ${skipped})`);
        if (featurePacksEnabled) {
          seedFeatureCandidatesFromUsageIndex(index);
        }
        if (manualPacksEnabled) {
          for (const def of vendorPacksManualDefs) {
            const group = def.group;
            const state = manualState.get(group);
            if (state?.status === "ready") {
              scheduleManualSlimBuild(group);
            }
          }
        }
        if (featurePacksEnabled) {
          for (const group of listFeaturePackGroups()) {
            const state = featureState.get(group);
            if (state?.status === "ready") scheduleFeatureSlimBuild(group);
          }
        }
      }).catch((err) => {
        logWarn(`[deps] WARN: Usage scan failed (Phase 5.5): ${String(err)}`);
      }).finally(() => {
        depUsageScanRunning = false;
      });
    }
  }
  return {
    server,
    port: actualPort,
    close: async () => {
      await shutdown(false);
    }
  };
}

// src/cli/commands/analyze.ts
init_esm_shims();
import fs8 from "fs";
import path6 from "path";
import chalk from "chalk";
var GRAPH_TREE_MAX_DEPTH = 4;
var HEAVY_DEP_SUGGESTION_MIN_BYTES = 50 * 1024;
var HEAVY_DEP_SUGGESTION_MIN_IMPORTERS = 2;
function sectionTitle(label) {
  return chalk.bold.cyan(label);
}
function subSectionTitle(label) {
  return chalk.bold(label);
}
function dimText(value) {
  return chalk.dim(value);
}
function accent(value) {
  return chalk.bold.white(value);
}
function metric(value) {
  return chalk.bold(value);
}
function colorSeverity(severity) {
  switch (severity) {
    case "high":
      return chalk.bold.red("High");
    case "medium":
      return chalk.bold.yellow("Medium");
    case "low":
      return chalk.bold.blue("Low");
  }
}
function colorConfidence(confidence) {
  switch (confidence) {
    case "high":
      return chalk.bold.green("High");
    case "medium":
      return chalk.bold.yellow("Medium");
    case "low":
      return chalk.bold.gray("Low");
  }
}
function colorHealth(level) {
  switch (level) {
    case "high":
    case "present":
      return chalk.bold.green(formatHealth(level));
    case "medium":
      return chalk.bold.yellow(formatHealth(level));
    case "low":
      return chalk.bold.blue(formatHealth(level));
    case "missing":
      return chalk.bold.red(formatHealth(level));
  }
}
function bullet(value) {
  return `  ${chalk.gray("\u2022")} ${value}`;
}
function compareSeverity(a, b) {
  const rank = { high: 3, medium: 2, low: 1 };
  return rank[b] - rank[a];
}
function compareCertainty(a, b) {
  const rank = { high: 3, medium: 2, low: 1 };
  return rank[b] - rank[a];
}
function classifyDuplicateSeverity(versionCount, totalDepArtifacts) {
  if (versionCount >= 3 || totalDepArtifacts >= 6) return "high";
  if (versionCount >= 2) return "medium";
  return "low";
}
function classifyChunkSeverity(totalBytes, shared) {
  if (shared && totalBytes >= 5 * 1024 * 1024) return "high";
  if (!shared && totalBytes >= 2 * 1024 * 1024) return "high";
  if (shared && totalBytes >= 1 * 1024 * 1024) return "medium";
  if (!shared && totalBytes >= 512 * 1024) return "medium";
  return "low";
}
function classifyDependencySeverity(bytes, importerCount, entryRootCount, packed) {
  const reach = Math.max(importerCount, entryRootCount);
  if (!packed && bytes >= 512 * 1024) return "high";
  if (!packed && bytes >= 128 * 1024 && reach >= 2) return "medium";
  if (packed && bytes >= 512 * 1024) return "medium";
  return "low";
}
function resolveAnalyzeEntryFromHtmlInput(htmlInput, rootDir, specifier) {
  if (typeof specifier !== "string" || specifier.length === 0) return null;
  if (/^(?:https?:)?\/\//.test(specifier)) return null;
  const withoutHash = specifier.split("#", 1)[0] ?? specifier;
  const withoutQuery = withoutHash.split("?", 1)[0] ?? withoutHash;
  if (!withoutQuery) return null;
  if (withoutQuery.startsWith("/")) {
    return path6.join(rootDir, withoutQuery);
  }
  return path6.resolve(path6.dirname(htmlInput), withoutQuery);
}
function inferAnalyzeEntriesFromHtml(rootDir) {
  const htmlInput = path6.join(rootDir, "index.html");
  if (!fs8.existsSync(htmlInput)) return [];
  let html = "";
  try {
    html = fs8.readFileSync(htmlInput, "utf8");
  } catch {
    return [];
  }
  const entries = [];
  const seen = /* @__PURE__ */ new Set();
  for (const script of documentModuleScripts(html)) {
    const src = script.src ?? "";
    const resolved = resolveAnalyzeEntryFromHtmlInput(htmlInput, rootDir, src);
    if (!resolved || !fs8.existsSync(resolved) || seen.has(resolved)) continue;
    seen.add(resolved);
    entries.push(resolved);
  }
  return entries;
}
function readJson(filePath) {
  if (!fs8.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs8.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}
function statSize(filePath) {
  try {
    return fs8.statSync(filePath).size;
  } catch {
    return null;
  }
}
function normalizeUrlPath(value) {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (!trimmed) return "";
  const queryIndex = trimmed.indexOf("?");
  const hashIndex = trimmed.indexOf("#");
  let end = trimmed.length;
  if (queryIndex >= 0) end = Math.min(end, queryIndex);
  if (hashIndex >= 0) end = Math.min(end, hashIndex);
  return trimmed.slice(0, end);
}
function getDepFileNameFromUrl(url2) {
  const normalized = normalizeUrlPath(url2);
  if (!normalized.startsWith("/@deps/")) return null;
  const fileName = normalized.slice("/@deps/".length);
  return fileName && fileName.endsWith(".js") ? fileName : null;
}
function resolveRouteSourceAssetPath(projectRoot, url2) {
  const normalized = normalizeUrlPath(url2);
  if (!normalized.startsWith("/")) return null;
  const relative = normalized.slice(1);
  if (!relative) return null;
  return path6.join(projectRoot, relative);
}
function formatBytes(bytes) {
  if (bytes === null) return "n/a";
  const value = Math.max(0, Math.floor(bytes));
  if (value < 1024) return `${value}B`;
  const kb = value / 1024;
  if (kb < 1024) return `${Math.round(kb)}KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(1)}MB`;
  const gb = mb / 1024;
  return `${gb.toFixed(2)}GB`;
}
function loadVendorPackRoutingIndex(depsRoot, depsHash) {
  const index = readJson(path6.join(depsRoot, "vendor-pack.v2.index.json"));
  if (!index || index.version !== 1 || index.depsHash !== depsHash) return null;
  return index;
}
function getSelectedSurfaces(options) {
  if (options.section) {
    switch (options.section) {
      case "graph":
        return ["graph"];
      case "build":
        return ["build", "findings"];
      case "deps":
        return ["findings"];
      case "packs":
        return ["packs", "findings"];
      case "routes":
        return ["routes"];
      case "findings":
        return ["findings"];
      default:
        return [options.section];
    }
  }
  const selected = [];
  if (options.graph || options.tree || options.deps) selected.push("graph");
  if (options.build) selected.push("build");
  if (options.packs) selected.push("packs");
  if (options.routes) selected.push("routes");
  if (options.findings) selected.push("findings");
  return selected.length > 0 ? selected : ["graph", "build", "packs", "routes", "findings"];
}
function listDepsRootCandidates(ionifyDir) {
  const depsDir = path6.join(ionifyDir, "deps");
  if (!fs8.existsSync(depsDir)) return [];
  return fs8.readdirSync(depsDir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => {
    const depsHash = entry.name;
    const depsRoot = path6.join(depsDir, depsHash);
    const indexPath = path6.join(depsRoot, "vendor-pack.v2.index.json");
    const manifestPath = path6.join(depsRoot, "manifest.json");
    const usagePath = path6.join(depsRoot, "deps-usage.v2.json");
    const legacyUsagePath = path6.join(depsRoot, "deps-usage.v1.json");
    const statPath = fs8.existsSync(indexPath) ? indexPath : depsRoot;
    let mtimeMs = 0;
    try {
      mtimeMs = fs8.statSync(statPath).mtimeMs;
    } catch {
      mtimeMs = 0;
    }
    const completeness = Number(fs8.existsSync(indexPath)) + Number(fs8.existsSync(manifestPath)) + Number(fs8.existsSync(usagePath) || fs8.existsSync(legacyUsagePath));
    return { depsHash, depsRoot, mtimeMs, completeness };
  }).sort((a, b) => b.completeness - a.completeness || b.mtimeMs - a.mtimeMs || a.depsHash.localeCompare(b.depsHash));
}
function selectDepsRoot(ionifyDir, depsHash, envDepsHash) {
  const candidates = listDepsRootCandidates(ionifyDir);
  if (candidates.length === 0) return null;
  const explicit = typeof depsHash === "string" && depsHash.trim().length > 0 ? depsHash.trim() : null;
  if (explicit) {
    const match = candidates.find((item) => item.depsHash === explicit);
    if (match) return { depsHash: match.depsHash, depsRoot: match.depsRoot, selectionMode: "explicit" };
  }
  const env = typeof envDepsHash === "string" && envDepsHash.trim().length > 0 ? envDepsHash.trim() : null;
  if (env) {
    const match = candidates.find((item) => item.depsHash === env);
    if (match) return { depsHash: match.depsHash, depsRoot: match.depsRoot, selectionMode: "env" };
  }
  if (candidates.length === 1) {
    const only = candidates[0];
    return { depsHash: only.depsHash, depsRoot: only.depsRoot, selectionMode: "single-dir" };
  }
  const best = candidates[0];
  return best ? { depsHash: best.depsHash, depsRoot: best.depsRoot, selectionMode: "latest-mtime-fallback" } : null;
}
function computeInboundCounts(nodes) {
  const dependentCounts = /* @__PURE__ */ new Map();
  for (const node of nodes) {
    for (const dep of node.deps) {
      dependentCounts.set(dep, (dependentCounts.get(dep) ?? 0) + 1);
    }
  }
  return dependentCounts;
}
function buildGraphTree(nodesById, roots, limit, maxDepth = GRAPH_TREE_MAX_DEPTH) {
  const childLimit = Math.max(1, limit);
  const visit = (id, depth, stack) => {
    const node = nodesById.get(id);
    const deps = node?.deps ?? [];
    const summary = {
      id,
      depCount: deps.length
    };
    if (depth >= maxDepth || deps.length === 0) {
      if (deps.length > 0 && depth >= maxDepth) summary.truncated = true;
      return summary;
    }
    const sortedDeps = deps.slice().sort();
    const limitedDeps = sortedDeps.slice(0, childLimit);
    const nextStack = new Set(stack);
    nextStack.add(id);
    summary.deps = limitedDeps.map((depId) => {
      if (stack.has(depId)) {
        return {
          id: depId,
          depCount: nodesById.get(depId)?.deps.length ?? 0,
          cycle: true
        };
      }
      return visit(depId, depth + 1, nextStack);
    });
    if (sortedDeps.length > limitedDeps.length) summary.truncated = true;
    return summary;
  };
  return roots.slice(0, Math.max(1, limit)).map((root) => visit(root, 0, /* @__PURE__ */ new Set()));
}
function computeGraphSummary(nodes, limit = 10, includeTree = false) {
  const modules = nodes.length;
  let edgeCount = 0;
  const dependentCounts = computeInboundCounts(nodes);
  const nodesById = new Map(nodes.map((node) => [node.id, node]));
  for (const node of nodes) {
    edgeCount += node.deps.length;
  }
  const densest = [...nodes].sort((a, b) => b.deps.length - a.deps.length || a.id.localeCompare(b.id)).slice(0, limit).map((node) => ({ id: node.id, deps: node.deps.length }));
  const mostDepended = [...dependentCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, limit).map(([id, count]) => ({ id, dependents: count }));
  const orphanSet = new Set(nodes.map((n) => n.id));
  for (const node of nodes) {
    for (const dep of node.deps) orphanSet.delete(dep);
  }
  const roots = Array.from(orphanSet).sort();
  return {
    modules,
    edges: edgeCount,
    averageDeps: modules === 0 ? 0 : edgeCount / modules,
    roots,
    densest,
    mostDepended,
    orphans: roots,
    tree: includeTree ? buildGraphTree(nodesById, roots, limit) : void 0
  };
}
function readGraphFromDisk(ionifyDir) {
  const file = path6.join(ionifyDir, "graph.json");
  if (!fs8.existsSync(file)) return null;
  try {
    const snapshot = JSON.parse(fs8.readFileSync(file, "utf8"));
    if (snapshot?.version !== 1 || !snapshot?.nodes) return null;
    return Object.entries(snapshot.nodes).map(([id, node]) => ({
      id,
      hash: node.hash ?? null,
      deps: Array.isArray(node.deps) ? node.deps : []
    }));
  } catch (err) {
    logError("Failed to read graph snapshot", err);
    return null;
  }
}
async function loadGraphSnapshot(ionifyDir) {
  if (native?.graphLoad) {
    try {
      const nodes = native.graphLoad();
      if (Array.isArray(nodes)) {
        return nodes.map((node) => ({
          id: node.id,
          hash: node.hash ?? null,
          deps: Array.isArray(node.deps) ? node.deps : []
        }));
      }
    } catch {
    }
  }
  return readGraphFromDisk(ionifyDir);
}
async function resolveAnalyzeWorkspace() {
  const envMode = process.env.IONIFY_MODE ?? process.env.MODE ?? process.env.NODE_ENV ?? "development";
  const config = await loadIonifyConfig(process.cwd(), envMode);
  const projectRootOverride = config?.root ? path6.resolve(config.root) : null;
  const workspace = resolveWorkspace(projectRootOverride ?? process.cwd(), {
    projectRootOverride
  });
  const rootDir = workspace.projectRoot;
  const parserMode = resolveParser(config, { envMode: process.env.IONIFY_PARSER });
  applyParserEnv(parserMode);
  const minifier = resolveMinifier(config, { envVar: process.env.IONIFY_MINIFIER });
  const treeshake = resolveTreeshake(config?.treeshake, {
    envMode: process.env.IONIFY_TREESHAKE,
    includeEnv: process.env.IONIFY_TREESHAKE_INCLUDE,
    excludeEnv: process.env.IONIFY_TREESHAKE_EXCLUDE
  });
  const scopeHoist = resolveScopeHoist(config?.scopeHoist, {
    envMode: process.env.IONIFY_SCOPE_HOIST,
    inlineEnv: process.env.IONIFY_SCOPE_HOIST_INLINE,
    constantEnv: process.env.IONIFY_SCOPE_HOIST_CONST,
    combineEnv: process.env.IONIFY_SCOPE_HOIST_COMBINE
  });
  const configuredEntries = config?.entry ? (Array.isArray(config.entry) ? config.entry : [config.entry]).map((entry) => entry.startsWith("/") ? path6.join(rootDir, entry) : path6.resolve(rootDir, entry)).filter((entry) => typeof entry === "string" && entry.length > 0) : [];
  const entries = configuredEntries.length > 0 ? configuredEntries : inferAnalyzeEntriesFromHtml(rootDir);
  const pluginNames = Array.isArray(config?.plugins) ? config.plugins.map((plugin) => typeof plugin === "string" ? plugin : plugin?.name).filter((name) => typeof name === "string" && name.length > 0) : void 0;
  const configHash = computeGraphVersion({
    parserMode,
    minifier,
    treeshake,
    scopeHoist,
    plugins: pluginNames,
    entry: entries.length > 0 ? entries : null,
    cssOptions: config?.css,
    assetOptions: config?.assets ?? config?.asset,
    runtimeContracts: {
      reactRefreshRuntimeModule: REACT_REFRESH_RUNTIME_MODULE
    }
  });
  process.env.IONIFY_CONFIG_HASH = configHash;
  ensureNativeGraph(path6.join(workspace.ionifyDir, "graph.db"), configHash);
  return workspace;
}
function summarizeBuildOutputs(outDir, limit) {
  const absOutDir = path6.resolve(outDir);
  const manifestPath = path6.join(absOutDir, ROUTING_MANIFEST_FILE);
  const statsPath = path6.join(absOutDir, "build.stats.json");
  const manifest = readJson(manifestPath);
  const stats = readJson(statsPath);
  if (!manifest && !stats) return null;
  const chunkEntries = Array.isArray(manifest?.chunks) ? manifest.chunks : [];
  const topFiles = [];
  const files = {
    js: 0,
    css: 0,
    assets: 0,
    maps: 0,
    publicAssets: 0,
    totalTracked: 0
  };
  const bytes = {
    js: 0,
    css: 0,
    assets: 0,
    maps: 0,
    publicAssets: 0,
    totalTracked: 0
  };
  if (stats && typeof stats === "object") {
    for (const [file, meta] of Object.entries(stats)) {
      if (file === "publicAssets" || file.startsWith("__")) continue;
      if (!meta || typeof meta !== "object") continue;
      const type = typeof meta.type === "string" ? meta.type : "unknown";
      const size = typeof meta.bytes === "number" && Number.isFinite(meta.bytes) ? meta.bytes : 0;
      files.totalTracked += 1;
      bytes.totalTracked += size;
      if (type === "js") {
        files.js += 1;
        bytes.js += size;
      } else if (type === "css") {
        files.css += 1;
        bytes.css += size;
      } else if (type === "asset") {
        files.assets += 1;
        bytes.assets += size;
      } else if (type === "map") {
        files.maps += 1;
        bytes.maps += size;
      }
      topFiles.push({ file, bytes: size, type });
    }
    const publicAssets = Array.isArray(stats.publicAssets) ? stats.publicAssets : [];
    for (const asset of publicAssets) {
      const file = typeof asset?.file === "string" ? asset.file : null;
      const size = typeof asset?.bytes === "number" && Number.isFinite(asset.bytes) ? asset.bytes : 0;
      if (!file) continue;
      files.publicAssets += 1;
      bytes.publicAssets += size;
      topFiles.push({ file, bytes: size, type: "public-asset" });
    }
  }
  topFiles.sort((a, b) => b.bytes - a.bytes || a.file.localeCompare(b.file));
  return {
    outDir: absOutDir,
    hasManifest: !!manifest,
    hasStats: !!stats,
    entries: Array.isArray(manifest?.entries) ? manifest.entries.length : 0,
    chunks: {
      total: chunkEntries.length,
      entry: chunkEntries.filter((chunk) => chunk?.entry === true).length,
      shared: chunkEntries.filter((chunk) => chunk?.shared === true).length
    },
    files,
    bytes,
    topFiles: topFiles.slice(0, Math.max(1, limit))
  };
}
function analyzeVendorPacks(depsRoot, depsHash, selectionMode, limit) {
  const index = loadVendorPackRoutingIndex(depsRoot, depsHash);
  if (!index) return null;
  const derivedPackIndexHash = typeof index.outputVersion === "number" ? hashVendorPackV2RoutingIndex(index, depsHash, index.outputVersion) : null;
  const packIndexHash = typeof index.packIndexHash === "string" ? index.packIndexHash : derivedPackIndexHash;
  const usageIndexHash = typeof index.usageIndexHash === "string" ? index.usageIndexHash : null;
  const routing = index.fileNameToPackFile && typeof index.fileNameToPackFile === "object" ? index.fileNameToPackFile : {};
  const packToChunks = index.packFileToChunkFiles && typeof index.packFileToChunkFiles === "object" ? index.packFileToChunkFiles : {};
  const membersByPack = /* @__PURE__ */ new Map();
  for (const [fileName, packFileName] of Object.entries(routing)) {
    if (typeof fileName !== "string" || typeof packFileName !== "string") continue;
    const list = membersByPack.get(packFileName) ?? [];
    list.push(fileName);
    membersByPack.set(packFileName, list);
  }
  const packs = [];
  for (const [packFileName, members] of membersByPack.entries()) {
    const chunkFilesRaw = Array.isArray(packToChunks[packFileName]) ? packToChunks[packFileName] : [];
    const chunkFiles = chunkFilesRaw.filter((v) => typeof v === "string" && v.endsWith(".js"));
    const uniqueChunks = Array.from(new Set(chunkFiles)).sort();
    const requestsPacked = 1 + uniqueChunks.length;
    const requestsUnpacked = members.length;
    const requestsSaved = Math.max(0, requestsUnpacked - requestsPacked);
    const packBytes = statSize(path6.join(depsRoot, packFileName));
    let chunksBytes = 0;
    let chunksKnown = true;
    for (const chunk of uniqueChunks) {
      const b = statSize(path6.join(depsRoot, chunk));
      if (b === null) chunksKnown = false;
      chunksBytes += b ?? 0;
    }
    const bytesPacked = packBytes === null || !chunksKnown ? null : packBytes + chunksBytes;
    let wrappersBytes = 0;
    let wrappersKnown = true;
    for (const fileName of members) {
      const b = statSize(path6.join(depsRoot, fileName));
      if (b === null) wrappersKnown = false;
      wrappersBytes += b ?? 0;
    }
    const bytesWrappers = wrappersKnown ? wrappersBytes : null;
    packs.push({
      packFileName,
      members: members.length,
      chunkFiles: uniqueChunks,
      requestsPacked,
      requestsUnpacked,
      requestsSaved,
      bytesPacked,
      bytesWrappers
    });
  }
  packs.sort((a, b) => b.requestsSaved - a.requestsSaved || b.members - a.members || a.packFileName.localeCompare(b.packFileName));
  const slimGroups = [];
  const files = fs8.existsSync(depsRoot) ? fs8.readdirSync(depsRoot) : [];
  const stateFiles = files.filter((f) => f.startsWith("vendor-pack.") && f.endsWith(".json"));
  for (const file of stateFiles) {
    if (file.endsWith(".slim.json")) continue;
    const base = readJson(path6.join(depsRoot, file));
    if (!base || base.version !== 1 || base.depsHash !== depsHash) continue;
    const slimFile = file.replace(/\.json$/, ".slim.json");
    const slim = readJson(path6.join(depsRoot, slimFile));
    if (!slim || slim.version !== 1 || slim.depsHash !== depsHash) continue;
    if (base.status !== "ready" || slim.status !== "ready") continue;
    const baseShared = typeof base.sharedFileName === "string" ? base.sharedFileName : null;
    const slimShared = typeof slim.sharedFileName === "string" ? slim.sharedFileName : null;
    const baseBytes = baseShared ? statSize(path6.join(depsRoot, baseShared)) : null;
    const slimBytes = slimShared ? statSize(path6.join(depsRoot, slimShared)) : null;
    const savedBytes = baseBytes !== null && slimBytes !== null && baseBytes > 0 && slimBytes > 0 ? baseBytes - slimBytes : null;
    const label = file.replace(/^vendor-pack\./, "").replace(/\.json$/, "");
    slimGroups.push({ label, baseSharedBytes: baseBytes, slimSharedBytes: slimBytes, savedBytes });
  }
  slimGroups.sort((a, b) => (b.savedBytes ?? -1) - (a.savedBytes ?? -1) || a.label.localeCompare(b.label));
  return {
    depsHash,
    depsRoot,
    selectionMode,
    packIndexHash,
    usageIndexHash,
    packs: packs.slice(0, Math.max(1, limit)),
    slimGroups: slimGroups.slice(0, Math.max(1, limit))
  };
}
function buildRouteFirstRouteBytes(projectRoot, routeAssets, depsSelection) {
  if (!projectRoot || routeAssets.length === 0) return null;
  let depObservedBytes = 0;
  let sourceObservedBytes = 0;
  let observedAssets = 0;
  let unresolvedAssets = 0;
  for (const asset of routeAssets) {
    let bytes = null;
    if (asset.kind === "dep") {
      const fileName = getDepFileNameFromUrl(asset.url);
      if (fileName && depsSelection) {
        bytes = statSize(path6.join(depsSelection.depsRoot, fileName));
      }
    } else {
      const filePath = resolveRouteSourceAssetPath(projectRoot, asset.url);
      if (filePath) bytes = statSize(filePath);
    }
    if (bytes === null) {
      unresolvedAssets += 1;
      continue;
    }
    observedAssets += 1;
    if (asset.kind === "dep") depObservedBytes += bytes;
    else sourceObservedBytes += bytes;
  }
  return {
    totalObservedBytes: depObservedBytes + sourceObservedBytes,
    depObservedBytes,
    sourceObservedBytes,
    observedAssets,
    unresolvedAssets
  };
}
function buildRoutePackCoverage(options) {
  const { routeAssets, depsSelection, limit } = options;
  const depAssets = routeAssets.filter((asset) => asset.kind === "dep");
  if (!depsSelection) {
    return {
      packCoverage: null,
      uncoveredHotDeps: [],
      signals: {
        routeHints: true,
        depUsage: false,
        packRouting: false,
        manifestOwnership: false
      }
    };
  }
  const depUsageIndex = loadDepUsageIndex(depsSelection.depsRoot, depsSelection.depsHash);
  const depsManifestIndex = loadDepsManifestIndex2(depsSelection.depsRoot);
  const routingIndex = loadVendorPackRoutingIndex(depsSelection.depsRoot, depsSelection.depsHash);
  const fileNameToPackFile = routingIndex?.fileNameToPackFile && typeof routingIndex.fileNameToPackFile === "object" ? routingIndex.fileNameToPackFile : {};
  const packFileToChunkFiles = routingIndex?.packFileToChunkFiles && typeof routingIndex.packFileToChunkFiles === "object" ? routingIndex.packFileToChunkFiles : {};
  const routeDepWrappers = depAssets.map((asset) => {
    const fileName = getDepFileNameFromUrl(asset.url);
    if (!fileName) return null;
    if (!depsManifestIndex.has(fileName) && !depUsageIndex?.has(fileName)) return null;
    return { ...asset, fileName };
  }).filter((asset) => !!asset);
  if (routeDepWrappers.length === 0) {
    return {
      packCoverage: {
        totalDepAssets: 0,
        coveredDepAssets: 0,
        uncoveredDepAssets: 0,
        coverageRate: null,
        estimatedCurrentRequests: 0,
        estimatedPackedRequests: 0,
        estimatedRequestsSaved: 0
      },
      uncoveredHotDeps: [],
      signals: {
        routeHints: true,
        depUsage: !!depUsageIndex,
        packRouting: !!routingIndex,
        manifestOwnership: depsManifestIndex.size > 0
      }
    };
  }
  const uniqueCurrentFiles = /* @__PURE__ */ new Set();
  const uniquePackRequests = /* @__PURE__ */ new Set();
  const uncoveredHotDeps = [];
  let coveredDepAssets = 0;
  let uncoveredDepAssets = 0;
  for (const asset of routeDepWrappers) {
    uniqueCurrentFiles.add(asset.fileName);
    const packFileName = fileNameToPackFile[asset.fileName];
    if (typeof packFileName === "string" && packFileName.length > 0) {
      coveredDepAssets += 1;
      uniquePackRequests.add(packFileName);
      const chunkFiles = Array.isArray(packFileToChunkFiles[packFileName]) ? packFileToChunkFiles[packFileName] : [];
      for (const chunkFile of chunkFiles) {
        if (typeof chunkFile === "string" && chunkFile.endsWith(".js")) uniquePackRequests.add(chunkFile);
      }
      continue;
    }
    uncoveredDepAssets += 1;
    const manifestEntry = depsManifestIndex.get(asset.fileName);
    const usageEntry = depUsageIndex?.get(asset.fileName);
    const bytes = manifestEntry?.sizeBytes ?? statSize(path6.join(depsSelection.depsRoot, asset.fileName));
    const packageLabel = manifestEntry?.packageLabel ?? (usageEntry ? `${usageEntry.packageName}@${usageEntry.packageVersion}` : null);
    uncoveredHotDeps.push({
      url: asset.url,
      fileName: asset.fileName,
      packageLabel,
      totalRequestCount: asset.requestCount,
      routeRequestCount: asset.requestCount,
      minDepth: asset.minDepth,
      bytes,
      importers: usageEntry?.importerKeys.length ?? 0,
      entryRoots: usageEntry?.entryRootKeys.length ?? 0
    });
  }
  uncoveredHotDeps.sort(
    (a, b) => b.routeRequestCount - a.routeRequestCount || a.minDepth - b.minDepth || (b.bytes ?? -1) - (a.bytes ?? -1) || a.fileName.localeCompare(b.fileName)
  );
  const estimatedCurrentRequests = uniqueCurrentFiles.size;
  const estimatedPackedRequests = uncoveredDepAssets + uniquePackRequests.size;
  return {
    packCoverage: {
      totalDepAssets: routeDepWrappers.length,
      coveredDepAssets,
      uncoveredDepAssets,
      coverageRate: routeDepWrappers.length > 0 ? coveredDepAssets / routeDepWrappers.length : null,
      estimatedCurrentRequests,
      estimatedPackedRequests,
      estimatedRequestsSaved: Math.max(0, estimatedCurrentRequests - estimatedPackedRequests)
    },
    uncoveredHotDeps: uncoveredHotDeps.slice(0, Math.max(1, limit)),
    signals: {
      routeHints: true,
      depUsage: !!depUsageIndex,
      packRouting: !!routingIndex,
      manifestOwnership: depsManifestIndex.size > 0
    }
  };
}
function buildRoutePolicyVisibility(options) {
  const { primaryRouteKey, routeAssets, suggestedPreloads, packCoverage, signals, startupPolicy } = options;
  let criticalAssets = 0;
  let deferredAssets = 0;
  let criticalRequests = 0;
  let deferredRequests = 0;
  for (const asset of routeAssets) {
    if (asset.minDepth <= 1) {
      criticalAssets += 1;
      criticalRequests += asset.requestCount;
    } else {
      deferredAssets += 1;
      deferredRequests += asset.requestCount;
    }
  }
  const currentEffects = [];
  if (primaryRouteKey && suggestedPreloads.length > 0) {
    currentEffects.push(
      `Route hints currently influence preload selection for ${primaryRouteKey} (${suggestedPreloads.length} candidate${suggestedPreloads.length === 1 ? "" : "s"}).`
    );
  }
  if (packCoverage && packCoverage.totalDepAssets > 0) {
    currentEffects.push(
      `Vendor-pack routing currently covers ${packCoverage.coveredDepAssets}/${packCoverage.totalDepAssets} primary-route dep artifacts.`
    );
    currentEffects.push(
      `Estimated route dep requests drop from ${packCoverage.estimatedCurrentRequests ?? 0} to ${packCoverage.estimatedPackedRequests ?? 0} when current routing applies.`
    );
  }
  if (signals.depUsage) {
    currentEffects.push("Dep-usage evidence is available for route dependency explainability.");
  }
  if (startupPolicy) {
    currentEffects.push(
      `Startup policy snapshot classifies ${startupPolicy.eagerAssets} eager asset${startupPolicy.eagerAssets === 1 ? "" : "s"} for ${startupPolicy.routeKey}.`
    );
  }
  return {
    signals,
    currentEffects,
    entryCriticalEvidence: routeAssets.length > 0 ? {
      criticalAssets,
      deferredAssets,
      criticalRequests,
      deferredRequests
    } : null,
    policyReuse: {
      status: startupPolicy ? "available" : "unavailable",
      reason: startupPolicy ? "Versioned startup-policy snapshot is available for this route." : "Planner-owned history policy hashing is not implemented yet, so reuse vs recompute is not observable."
    },
    startupPolicy,
    missingCapabilities: [
      "Route history currently influences preload/modulepreload selection more strongly than full history-aware chunk membership.",
      startupPolicy ? "Startup policy exists, but source-pack-driven startup closure planning is not implemented yet." : "Entry-critical vs deferred is derived from route-hint minDepth only and is not a planner-owned chunk policy verdict.",
      startupPolicy ? "Policy reuse is visible for startup preload decisions, but build/dev parity is not implemented yet." : "Planner-owned policy reuse reporting is not available until a versioned history policy layer exists."
    ]
  };
}
function summarizeRoutes(routeHintStatePath, limit, options) {
  if (!fs8.existsSync(routeHintStatePath)) return null;
  const raw = readJson(routeHintStatePath);
  if (!raw || raw.version !== 1 || !raw.routes || typeof raw.routes !== "object") return null;
  const index = new RouteHintIndex(routeHintStatePath);
  const primaryRouteKey = index.getPrimaryRouteKey();
  const routeEntries = Object.entries(raw.routes).map(([routeKey, route]) => {
    const assets = route?.assets && typeof route.assets === "object" ? route.assets : {};
    let depAssets = 0;
    let sourceAssets = 0;
    let totalRequests = 0;
    for (const asset of Object.values(assets)) {
      const requestCount = typeof asset?.requestCount === "number" && Number.isFinite(asset.requestCount) ? Math.floor(asset.requestCount) : 0;
      totalRequests += requestCount;
      if (asset?.kind === "dep") depAssets += 1;
      else if (asset?.kind === "source") sourceAssets += 1;
    }
    return {
      routeKey,
      documents: typeof route?.documents === "number" && Number.isFinite(route.documents) ? Math.floor(route.documents) : 0,
      totalAssets: depAssets + sourceAssets,
      depAssets,
      sourceAssets,
      totalRequests
    };
  });
  routeEntries.sort((a, b) => b.documents - a.documents || b.totalRequests - a.totalRequests || a.routeKey.localeCompare(b.routeKey));
  const topDepAssets = index.summarizeAssets("dep").slice(0, Math.max(1, limit)).map((item) => ({
    url: item.url,
    kind: item.kind,
    totalRequestCount: item.totalRequestCount,
    minDepth: item.minDepth,
    routeKeys: item.routeKeys
  }));
  const topSourceAssets = index.summarizeAssets("source").slice(0, Math.max(1, limit)).map((item) => ({
    url: item.url,
    kind: item.kind,
    totalRequestCount: item.totalRequestCount,
    minDepth: item.minDepth,
    routeKeys: item.routeKeys
  }));
  const suggestedPreloads = index.selectPreloads(primaryRouteKey, {
    maxEntries: Math.max(1, limit),
    maxDepEntries: Math.max(1, limit),
    maxSourceEntries: Math.max(1, limit),
    minRequestCount: 1
  });
  const normalizedPrimaryRouteKey = primaryRouteKey ? normalizeDocumentRouteKey(primaryRouteKey) : null;
  const primaryRouteRaw = normalizedPrimaryRouteKey && raw.routes[normalizedPrimaryRouteKey] ? raw.routes[normalizedPrimaryRouteKey] : null;
  const primaryRouteAssets = primaryRouteRaw?.assets && typeof primaryRouteRaw.assets === "object" ? primaryRouteRaw.assets : {};
  const primaryRouteAssetEntries = Object.entries(primaryRouteAssets).map(([url2, asset]) => ({
    url: url2,
    kind: asset?.kind === "dep" ? "dep" : "source",
    requestCount: typeof asset?.requestCount === "number" && Number.isFinite(asset.requestCount) ? Math.floor(asset.requestCount) : 0,
    minDepth: typeof asset?.minDepth === "number" && Number.isFinite(asset.minDepth) && asset.minDepth >= 0 ? Math.floor(asset.minDepth) : 0
  })).filter((asset) => asset.requestCount > 0).sort((a, b) => b.requestCount - a.requestCount || a.minDepth - b.minDepth || a.url.localeCompare(b.url));
  const firstRouteBytes = options?.projectRoot && normalizedPrimaryRouteKey ? buildRouteFirstRouteBytes(options.projectRoot, primaryRouteAssetEntries, options.depsSelection) : null;
  const coverage = buildRoutePackCoverage({
    routeAssets: primaryRouteAssetEntries,
    depsSelection: options?.depsSelection,
    limit
  });
  const startupPolicyStatePath = path6.join(path6.dirname(routeHintStatePath), "startup-policy.v1.json");
  const startupPolicySnapshot = loadStartupPolicySnapshot(startupPolicyStatePath);
  const startupPolicyRoute = normalizedPrimaryRouteKey ? startupPolicySnapshot?.routes?.[normalizedPrimaryRouteKey] ?? null : null;
  const startupPolicy = startupPolicyRoute && normalizedPrimaryRouteKey ? {
    statePath: startupPolicyStatePath,
    routeKey: normalizedPrimaryRouteKey,
    policyHash: startupPolicyRoute.policyHash,
    eagerAssets: startupPolicyRoute.eagerAssets.length,
    entryCritical: startupPolicyRoute.stats.entryCritical,
    sharedLater: startupPolicyRoute.stats.sharedLater,
    routeLazy: startupPolicyRoute.stats.routeLazy,
    background: startupPolicyRoute.stats.background,
    preFcpLoadedModules: startupPolicyRoute.stats.preFcpLoadedModules,
    preFcpEvaluatedModules: startupPolicyRoute.stats.preFcpEvaluatedModules
  } : null;
  const policyVisibility = buildRoutePolicyVisibility({
    primaryRouteKey: normalizedPrimaryRouteKey,
    routeAssets: primaryRouteAssetEntries,
    suggestedPreloads,
    packCoverage: coverage.packCoverage,
    signals: coverage.signals,
    startupPolicy
  });
  return {
    statePath: routeHintStatePath,
    primaryRouteKey,
    routeCount: routeEntries.length,
    routes: routeEntries.slice(0, Math.max(1, limit)),
    topDepAssets,
    topSourceAssets,
    suggestedPreloads,
    firstRouteBytes,
    packCoverage: coverage.packCoverage,
    uncoveredHotDeps: coverage.uncoveredHotDeps,
    policyVisibility
  };
}
function uniqueSorted(values) {
  const out = values.filter((value) => typeof value === "string" && value.length > 0).slice().sort();
  return out.filter((value, index) => index === 0 || out[index - 1] !== value);
}
function parsePackageLabel(label) {
  if (typeof label !== "string" || label.length === 0) return null;
  const at = label.lastIndexOf("@");
  if (at <= 0 || at === label.length - 1) return null;
  const packageName = label.slice(0, at);
  const packageVersion = label.slice(at + 1);
  if (!packageName || !packageVersion) return null;
  return { packageName, packageVersion };
}
var packageVersionCache = /* @__PURE__ */ new Map();
function readPackageVersion(packageRoot) {
  const normalizedRoot = path6.resolve(packageRoot);
  if (packageVersionCache.has(normalizedRoot)) {
    return packageVersionCache.get(normalizedRoot) ?? null;
  }
  const manifest = readJson(path6.join(normalizedRoot, "package.json"));
  const version = typeof manifest?.version === "string" && manifest.version.length > 0 ? manifest.version : null;
  packageVersionCache.set(normalizedRoot, version);
  return version;
}
function extractPackageIdentityFromModuleId(moduleId) {
  const fsPath = moduleId.startsWith("ws://") ? moduleId.slice("ws://".length) : moduleId;
  const marker = `${path6.sep}node_modules${path6.sep}`;
  const idx = fsPath.lastIndexOf(marker);
  if (idx < 0) return null;
  const packageRootBase = fsPath.slice(0, idx + marker.length);
  const after = fsPath.slice(idx + marker.length);
  const parts = after.split(/[\\/]/).filter(Boolean);
  if (parts.length === 0) return null;
  const packageName = parts[0].startsWith("@") && parts.length >= 2 ? `${parts[0]}/${parts[1]}` : parts[0];
  if (!packageName) return null;
  const pnpmMarker = `${path6.sep}.pnpm${path6.sep}`;
  const pnpmIdx = fsPath.indexOf(pnpmMarker);
  if (pnpmIdx >= 0) {
    const segment = fsPath.slice(pnpmIdx + pnpmMarker.length).split(/[\\/]/, 1)[0] ?? "";
    const encodedName = packageName.replace(/\//g, "+");
    if (segment.startsWith(`${encodedName}@`)) {
      const version2 = segment.slice(encodedName.length + 1).split("_", 1)[0] ?? "";
      if (version2) return { packageName, packageVersion: version2 };
    }
  }
  const packageRoot = parts[0].startsWith("@") && parts.length >= 2 ? path6.join(packageRootBase, parts[0], parts[1]) : path6.join(packageRootBase, parts[0]);
  const version = readPackageVersion(packageRoot);
  return version ? { packageName, packageVersion: version } : null;
}
function loadDepUsageIndex(depsRoot, depsHash) {
  const depUsagePath = path6.join(depsRoot, "deps-usage.v2.json");
  const legacyPath = path6.join(depsRoot, "deps-usage.v1.json");
  const raw = readJson(depUsagePath) ?? readJson(legacyPath);
  if (!raw || raw.version !== 1 && raw.version !== 2 || raw.depsHash !== depsHash) return null;
  const entries = raw.deps && typeof raw.deps === "object" ? raw.deps : {};
  const out = /* @__PURE__ */ new Map();
  for (const [fileName, item] of Object.entries(entries)) {
    if (!item || typeof item !== "object") continue;
    if (typeof item.entryPath !== "string" || typeof item.packageName !== "string") continue;
    if (typeof item.packageVersion !== "string" || !Array.isArray(item.usedExports)) continue;
    out.set(fileName, {
      fileName,
      entryPath: item.entryPath,
      packageName: item.packageName,
      packageVersion: item.packageVersion,
      usedExports: uniqueSorted(item.usedExports.filter((value) => typeof value === "string")),
      hasNamespace: item.hasNamespace === true,
      hasExportStar: item.hasExportStar === true,
      importerKeys: uniqueSorted(Array.isArray(item.importerKeys) ? item.importerKeys.filter((value) => typeof value === "string") : []),
      entryRootKeys: uniqueSorted(Array.isArray(item.entryRootKeys) ? item.entryRootKeys.filter((value) => typeof value === "string") : [])
    });
  }
  return out;
}
function loadDepsManifestIndex2(depsRoot) {
  const manifestPath = path6.join(depsRoot, "manifest.json");
  let raw = null;
  try {
    raw = parseDepsManifest(fs8.readFileSync(manifestPath, "utf8"));
  } catch {
  }
  const entries = raw?.entries && typeof raw.entries === "object" ? raw.entries : {};
  const out = /* @__PURE__ */ new Map();
  for (const [entryPath, value] of Object.entries(entries)) {
    const item = value;
    if (!item || typeof item !== "object") continue;
    const fileName = typeof item.outFile === "string" ? item.outFile : typeof item.out_file === "string" ? item.out_file : null;
    if (!fileName || !fileName.endsWith(".js")) continue;
    const packageLabel = typeof item.package === "string" ? item.package : "unknown";
    const parsed = parsePackageLabel(packageLabel) ?? extractPackageIdentityFromModuleId(`ws://${entryPath}`);
    if (!parsed) continue;
    const chunkFilesRaw = Array.isArray(item.chunkFiles) ? item.chunkFiles : Array.isArray(item.chunk_files) ? item.chunk_files : [];
    out.set(fileName, {
      fileName,
      entryPath,
      packageLabel,
      packageName: parsed.packageName,
      packageVersion: parsed.packageVersion,
      sizeBytes: typeof item.sizeBytes === "number" ? item.sizeBytes : typeof item.size_bytes === "number" ? item.size_bytes : 0,
      moduleCount: typeof item.moduleCount === "number" ? item.moduleCount : typeof item.module_count === "number" ? item.module_count : 0,
      edgeCount: typeof item.edgeCount === "number" ? item.edgeCount : typeof item.edge_count === "number" ? item.edge_count : 0,
      externalCount: typeof item.externalCount === "number" ? item.externalCount : typeof item.external_count === "number" ? item.external_count : 0,
      chunkGroup: typeof item.chunkGroup === "string" ? item.chunkGroup : typeof item.chunk_group === "string" ? item.chunk_group : null,
      chunkFiles: uniqueSorted(chunkFilesRaw.filter((value2) => typeof value2 === "string" && value2.endsWith(".js")))
    });
  }
  return out;
}
function loadVendorPackRouting(depsRoot, depsHash) {
  const raw = readJson(path6.join(depsRoot, "vendor-pack.v2.index.json"));
  if (!raw || raw.version !== 1 || raw.depsHash !== depsHash) return /* @__PURE__ */ new Map();
  const routing = raw.fileNameToPackFile && typeof raw.fileNameToPackFile === "object" ? raw.fileNameToPackFile : {};
  return new Map(
    Object.entries(routing).filter(
      (entry) => typeof entry[0] === "string" && typeof entry[1] === "string"
    )
  );
}
function summarizeDuplicateFindings(graphNodes, depUsageIndex, depsManifestIndex, limit) {
  const packages = /* @__PURE__ */ new Map();
  const ensureVersion = (packageName, version) => {
    let versions = packages.get(packageName);
    if (!versions) {
      versions = /* @__PURE__ */ new Map();
      packages.set(packageName, versions);
    }
    let aggregate = versions.get(version);
    if (!aggregate) {
      aggregate = {
        graphModules: /* @__PURE__ */ new Set(),
        depArtifacts: /* @__PURE__ */ new Set(),
        importers: /* @__PURE__ */ new Set(),
        entryRoots: /* @__PURE__ */ new Set(),
        sampleIds: /* @__PURE__ */ new Set(),
        sources: /* @__PURE__ */ new Set()
      };
      versions.set(version, aggregate);
    }
    return aggregate;
  };
  for (const node of graphNodes ?? []) {
    const identity = extractPackageIdentityFromModuleId(node.id);
    if (!identity) continue;
    const aggregate = ensureVersion(identity.packageName, identity.packageVersion);
    aggregate.graphModules.add(node.id);
    aggregate.sampleIds.add(node.id);
    aggregate.sources.add("graph");
  }
  for (const [fileName, usage] of depUsageIndex ?? []) {
    const aggregate = ensureVersion(usage.packageName, usage.packageVersion);
    aggregate.depArtifacts.add(fileName);
    usage.importerKeys.forEach((value) => aggregate.importers.add(value));
    usage.entryRootKeys.forEach((value) => aggregate.entryRoots.add(value));
    aggregate.sampleIds.add(fileName);
    aggregate.sources.add("dep-usage");
  }
  for (const [fileName, entry] of depsManifestIndex ?? []) {
    const aggregate = ensureVersion(entry.packageName, entry.packageVersion);
    aggregate.depArtifacts.add(fileName);
    aggregate.sampleIds.add(fileName);
    aggregate.sources.add("deps-manifest");
  }
  return Array.from(packages.entries()).filter(([, versions]) => versions.size > 1).map(([packageName, versions]) => {
    const versionDetails = Array.from(versions.entries()).map(([version, aggregate]) => ({
      version,
      graphModules: aggregate.graphModules.size,
      depArtifacts: aggregate.depArtifacts.size,
      importers: aggregate.importers.size,
      entryRoots: aggregate.entryRoots.size,
      sampleIds: Array.from(aggregate.sampleIds).sort().slice(0, 5)
    })).sort(
      (a, b) => b.depArtifacts - a.depArtifacts || b.graphModules - a.graphModules || b.importers - a.importers || a.version.localeCompare(b.version)
    );
    const evidenceSources = Array.from(
      new Set(Array.from(versions.values()).flatMap((aggregate) => Array.from(aggregate.sources)))
    ).sort();
    return {
      packageName,
      versions: versionDetails,
      evidenceSources,
      totalGraphModules: versionDetails.reduce((sum, value) => sum + value.graphModules, 0),
      totalDepArtifacts: versionDetails.reduce((sum, value) => sum + value.depArtifacts, 0),
      totalImporters: versionDetails.reduce((sum, value) => sum + value.importers, 0),
      severity: classifyDuplicateSeverity(versionDetails.length, versionDetails.reduce((sum, value) => sum + value.depArtifacts, 0)),
      confidence: "high"
    };
  }).sort(
    (a, b) => b.versions.length - a.versions.length || b.totalDepArtifacts - a.totalDepArtifacts || b.totalGraphModules - a.totalGraphModules || a.packageName.localeCompare(b.packageName)
  ).slice(0, Math.max(1, limit));
}
function summarizeChunkBloatFindings(outDir, limit) {
  const manifest = readJson(path6.join(path6.resolve(outDir), ROUTING_MANIFEST_FILE));
  const stats = readJson(path6.join(path6.resolve(outDir), "build.stats.json"));
  const chunks = Array.isArray(manifest?.chunks) ? manifest.chunks : [];
  if (!chunks.length || !stats) return [];
  return chunks.map((chunk) => {
    const files = chunk.files ?? {};
    const jsFiles = Array.isArray(files.js) ? files.js.filter((value) => typeof value === "string") : [];
    const cssFiles = Array.isArray(files.css) ? files.css.filter((value) => typeof value === "string") : [];
    const assetFiles = Array.isArray(files.assets) ? files.assets.filter((value) => typeof value === "string") : [];
    const sumBytes = (fileNames) => fileNames.reduce((sum, fileName) => sum + (typeof stats[fileName]?.bytes === "number" ? stats[fileName].bytes ?? 0 : 0), 0);
    const jsBytes = sumBytes(jsFiles);
    const cssBytes = sumBytes(cssFiles);
    const assetBytes = sumBytes(assetFiles);
    const totalBytes = jsBytes + cssBytes + assetBytes;
    const modules = Array.isArray(chunk.modules) ? chunk.modules : [];
    const topModules = modules.map((module) => ({
      id: typeof module?.id === "string" ? module.id : "unknown",
      deps: Array.isArray(module?.deps) ? module.deps.length : 0
    })).sort((a, b) => b.deps - a.deps || a.id.localeCompare(b.id)).slice(0, 3);
    return {
      kind: "build-chunk",
      chunkId: typeof chunk.id === "string" ? chunk.id : "unknown",
      entry: chunk.entry === true,
      shared: chunk.shared === true,
      totalBytes,
      jsBytes,
      cssBytes,
      assetBytes,
      consumerCount: Array.isArray(chunk.consumers) ? chunk.consumers.length : 0,
      moduleCount: modules.length,
      depReferenceCount: modules.reduce(
        (sum, module) => sum + (Array.isArray(module?.deps) ? module.deps.length : 0) + (Array.isArray(module?.dynamicDeps) ? module.dynamicDeps.length : 0),
        0
      ),
      topModules,
      severity: classifyChunkSeverity(totalBytes, chunk.shared === true),
      confidence: "high"
    };
  }).filter((item) => item.totalBytes > 0).sort((a, b) => b.totalBytes - a.totalBytes || b.jsBytes - a.jsBytes || a.chunkId.localeCompare(b.chunkId)).slice(0, Math.max(1, limit));
}
function summarizeDependencyBloatFindings(depsRoot, depsHash, limit) {
  const depsManifestIndex = loadDepsManifestIndex2(depsRoot);
  if (depsManifestIndex.size === 0) return [];
  const depUsageIndex = loadDepUsageIndex(depsRoot, depsHash);
  const packRouting = loadVendorPackRouting(depsRoot, depsHash);
  return Array.from(depsManifestIndex.values()).map((entry) => {
    const usage = depUsageIndex?.get(entry.fileName) ?? null;
    const packFileName = packRouting.get(entry.fileName) ?? null;
    const confidence = !usage ? "low" : usage.hasNamespace || usage.hasExportStar ? "medium" : "high";
    const severity = classifyDependencySeverity(
      entry.sizeBytes,
      usage?.importerKeys.length ?? 0,
      usage?.entryRootKeys.length ?? 0,
      packFileName !== null
    );
    return {
      kind: "dep-artifact",
      fileName: entry.fileName,
      packageName: entry.packageName,
      packageVersion: entry.packageVersion,
      packageLabel: entry.packageLabel,
      bytes: entry.sizeBytes,
      moduleCount: entry.moduleCount,
      edgeCount: entry.edgeCount,
      externalCount: entry.externalCount,
      importerCount: usage?.importerKeys.length ?? 0,
      entryRootCount: usage?.entryRootKeys.length ?? 0,
      usedExportCount: usage ? usage.usedExports.length : null,
      hasNamespace: usage ? usage.hasNamespace : null,
      hasExportStar: usage ? usage.hasExportStar : null,
      chunkGroup: entry.chunkGroup,
      chunkFiles: entry.chunkFiles,
      packFileName,
      packed: packFileName !== null,
      severity,
      confidence
    };
  }).sort(
    (a, b) => b.bytes - a.bytes || b.importerCount - a.importerCount || Number(a.packed) - Number(b.packed) || a.packageLabel.localeCompare(b.packageLabel)
  ).slice(0, Math.max(1, limit));
}
function buildAnalyzeSuggestions(duplicates, dependencies, limit) {
  const suggestions = [];
  for (const duplicate of duplicates) {
    suggestions.push({
      kind: "align-package-versions",
      target: duplicate.packageName,
      severity: duplicate.severity,
      confidence: "high",
      rationale: `${duplicate.packageName} resolves to ${duplicate.versions.length} versions; align versions to reduce duplicate dependency state.`
    });
  }
  for (const dependency of dependencies) {
    if (dependency.confidence !== "high") continue;
    if (dependency.packed) continue;
    if (dependency.bytes < HEAVY_DEP_SUGGESTION_MIN_BYTES) continue;
    if (Math.max(dependency.importerCount, dependency.entryRootCount) < HEAVY_DEP_SUGGESTION_MIN_IMPORTERS) continue;
    suggestions.push({
      kind: "review-pack-coverage",
      target: `${dependency.packageName}@${dependency.packageVersion}`,
      severity: dependency.bytes >= 512 * 1024 ? "high" : "medium",
      confidence: "high",
      rationale: `${dependency.packageName}@${dependency.packageVersion} emits ${formatBytes(
        dependency.bytes
      )} outside vendor-pack coverage across ${Math.max(dependency.importerCount, dependency.entryRootCount)} import roots.`
    });
  }
  const kindPriority = (kind) => kind === "align-package-versions" ? 0 : 1;
  return suggestions.sort(
    (a, b) => compareSeverity(a.severity, b.severity) || kindPriority(a.kind) - kindPriority(b.kind) || a.target.localeCompare(b.target)
  ).slice(0, Math.max(1, limit));
}
function summarizeFindings(options) {
  const { graphNodes, outDir, depsSelection, limit } = options;
  const depsManifestIndex = depsSelection ? loadDepsManifestIndex2(depsSelection.depsRoot) : null;
  const depUsageIndex = depsSelection ? loadDepUsageIndex(depsSelection.depsRoot, depsSelection.depsHash) : null;
  const duplicates = summarizeDuplicateFindings(graphNodes, depUsageIndex, depsManifestIndex, limit);
  const chunkBloat = summarizeChunkBloatFindings(outDir, limit);
  const dependencyBloat = depsSelection ? summarizeDependencyBloatFindings(depsSelection.depsRoot, depsSelection.depsHash, limit) : [];
  const suggestions = buildAnalyzeSuggestions(duplicates, dependencyBloat, limit);
  if (!graphNodes && chunkBloat.length === 0 && dependencyBloat.length === 0 && duplicates.length === 0) {
    return null;
  }
  return {
    duplicates,
    bloat: {
      chunks: chunkBloat,
      dependencies: dependencyBloat
    },
    suggestions
  };
}
function countPackSavings(summary) {
  if (!summary) return null;
  return summary.packs.reduce((sum, pack) => sum + pack.requestsSaved, 0);
}
function deriveAnalyzeOverview(input) {
  return {
    modules: input.graph?.modules ?? null,
    dependencies: input.graph?.edges ?? null,
    entries: input.build?.entries ?? null,
    chunks: input.build?.chunks.total ?? null,
    jsBytes: input.build?.bytes.js ?? null,
    cssBytes: input.build?.bytes.css ?? null,
    packSavingsRequests: countPackSavings(input.packs)
  };
}
function deriveAnalyzeHealth(input) {
  const maxChunkBytes = input.findings?.bloat.chunks[0]?.totalBytes ?? 0;
  const jsBytes = input.build?.bytes.js ?? 0;
  let bundlePressure = "missing";
  if (input.build || (input.findings?.bloat.chunks.length ?? 0) > 0) {
    if (maxChunkBytes >= 2 * 1024 * 1024 || jsBytes >= 5 * 1024 * 1024) bundlePressure = "high";
    else if (maxChunkBytes >= 512 * 1024 || jsBytes >= 1 * 1024 * 1024) bundlePressure = "medium";
    else bundlePressure = "low";
  }
  let duplicatePressure = "missing";
  if (input.findings) {
    if (input.findings.duplicates.some((item) => item.severity === "high")) duplicatePressure = "high";
    else if (input.findings.duplicates.length > 0) duplicatePressure = "medium";
    else duplicatePressure = "low";
  }
  let packCoverage = "missing";
  if (input.routes?.packCoverage && input.routes.packCoverage.coverageRate !== null) {
    const ratio = input.routes.packCoverage.coverageRate;
    if (ratio >= 0.67) packCoverage = "high";
    else if (ratio >= 0.34) packCoverage = "medium";
    else packCoverage = "low";
  } else if (input.findings) {
    const relevantDeps = input.findings.bloat.dependencies.filter((item) => item.confidence !== "low");
    if (relevantDeps.length > 0) {
      const packedCount = relevantDeps.filter((item) => item.packed).length;
      const ratio = packedCount / relevantDeps.length;
      if (ratio >= 0.67) packCoverage = "high";
      else if (ratio >= 0.34) packCoverage = "medium";
      else packCoverage = "low";
    }
  }
  return {
    bundlePressure,
    duplicatePressure,
    packCoverage,
    routeVisibility: input.routes && input.routes.routeCount > 0 ? "present" : "missing"
  };
}
function getTopModuleLabel(module) {
  return module?.id ?? null;
}
function buildTopFindingScore(finding) {
  const severityWeight = finding.severity === "high" ? 1e9 : finding.severity === "medium" ? 1e8 : 1e7;
  const confidenceWeight = finding.confidence === "high" ? 1e6 : finding.confidence === "medium" ? 1e5 : 1e4;
  const numericEvidence = typeof finding.evidence.bytes === "number" ? finding.evidence.bytes : typeof finding.evidence.versions === "number" ? finding.evidence.versions * 1e4 : typeof finding.evidence.totalDepArtifacts === "number" ? finding.evidence.totalDepArtifacts * 1e3 : 0;
  return severityWeight + confidenceWeight + numericEvidence;
}
function buildTopFindings(findings, limit) {
  if (!findings) return [];
  const normalized = [];
  for (const duplicate of findings.duplicates) {
    normalized.push({
      id: `duplicate:${duplicate.packageName}`,
      severity: duplicate.severity,
      title: `Duplicate ${duplicate.packageName} versions detected`,
      why: "Duplicate dependency state increases emitted waste and package divergence.",
      action: "Align versions across the workspace dependency graph.",
      confidence: duplicate.confidence,
      evidence: {
        packageName: duplicate.packageName,
        versions: duplicate.versions.length,
        totalDepArtifacts: duplicate.totalDepArtifacts,
        totalGraphModules: duplicate.totalGraphModules
      },
      source: "duplicate"
    });
  }
  for (const chunk of findings.bloat.chunks) {
    normalized.push({
      id: `chunk:${chunk.chunkId}`,
      severity: chunk.severity,
      title: chunk.shared ? "Oversized shared chunk" : "Oversized entry chunk",
      why: "Large emitted chunks increase parse and first-load pressure.",
      action: "Revisit chunk policy or reduce imported surface for this chunk.",
      confidence: chunk.confidence,
      evidence: {
        chunkId: chunk.chunkId,
        bytes: chunk.totalBytes,
        modules: chunk.moduleCount,
        topModule: getTopModuleLabel(chunk.topModules[0])
      },
      source: "chunk-bloat"
    });
  }
  for (const dependency of findings.bloat.dependencies) {
    normalized.push({
      id: `dep:${dependency.fileName}`,
      severity: dependency.severity,
      title: dependency.packed ? "Heavy dependency artifact" : "Heavy unpacked dependency artifact",
      why: dependency.packed ? "Large dependency artifacts still add byte and parse pressure." : "Large unpacked dependency artifacts increase request and transfer pressure.",
      action: dependency.packed ? "Reduce the imported surface or review whether this dependency should stay this large." : "Review pack coverage or reduce the imported surface for this dependency.",
      confidence: dependency.confidence,
      evidence: {
        packageName: dependency.packageName,
        packageVersion: dependency.packageVersion,
        bytes: dependency.bytes,
        importers: dependency.importerCount,
        packed: dependency.packed
      },
      source: "dep-bloat"
    });
  }
  return normalized.sort(
    (a, b) => buildTopFindingScore(b) - buildTopFindingScore(a) || compareSeverity(a.severity, b.severity) || compareCertainty(a.confidence, b.confidence) || a.id.localeCompare(b.id)
  ).slice(0, Math.max(1, limit));
}
function compactWorkspaceLabel(projectRoot) {
  const base = path6.basename(projectRoot);
  return base || projectRoot;
}
function uniquePreservingOrder(values) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const value of values) {
    if (!value || seen.has(value)) continue;
    seen.add(value);
    out.push(value);
  }
  return out;
}
function formatSeverity(severity) {
  return severity[0].toUpperCase() + severity.slice(1);
}
function formatHealth(level) {
  return level[0].toUpperCase() + level.slice(1);
}
function collectNextActions(summary, limit) {
  const actions = [];
  for (const finding of summary.topFindings) {
    if (finding.action) actions.push(finding.action);
  }
  for (const suggestion of summary.findings?.suggestions ?? []) {
    actions.push(suggestion.rationale);
  }
  const unique = uniquePreservingOrder(actions);
  return unique.slice(0, Math.max(1, limit));
}
function printCompactSectionStatus(label, available, detail) {
  const state = available ? accent(detail ?? "available") : chalk.bold.red("unavailable");
  console.log(` ${chalk.bold(label)}: ${state}`);
}
function printDefaultSummary(summary, options, limit) {
  logInfo("Ionify Analyzer");
  console.log(` ${chalk.bold("Workspace")}: ${accent(compactWorkspaceLabel(summary.workspace.projectRoot))}`);
  printCompactSectionStatus(
    "Graph",
    !!summary.graph,
    summary.summary.modules !== null && summary.summary.dependencies !== null ? `${summary.summary.modules} modules \u2022 ${summary.summary.dependencies} deps` : null
  );
  printCompactSectionStatus(
    "Build",
    !!summary.build,
    summary.build ? `${summary.build.chunks.total} chunks \u2022 ${formatBytes(summary.build.bytes.js)} JS \u2022 ${formatBytes(summary.build.bytes.css)} CSS` : null
  );
  printCompactSectionStatus(
    "Packs",
    !!summary.packs,
    summary.summary.packSavingsRequests !== null ? `${summary.packs?.packs.length ?? 0} active packs \u2022 ~${summary.summary.packSavingsRequests} requests saved` : null
  );
  printCompactSectionStatus(
    "Routes",
    !!summary.routes,
    summary.routes ? `${summary.routes.routeCount} tracked route${summary.routes.routeCount === 1 ? "" : "s"}` : null
  );
  console.log(`
 ${sectionTitle("Health")}`);
  console.log(` ${dimText("-")} Bundle size pressure: ${colorHealth(summary.health.bundlePressure)}`);
  console.log(` ${dimText("-")} Duplicate dependency pressure: ${colorHealth(summary.health.duplicatePressure)}`);
  console.log(` ${dimText("-")} Pack coverage: ${colorHealth(summary.health.packCoverage)}`);
  console.log(` ${dimText("-")} Route visibility: ${colorHealth(summary.health.routeVisibility)}`);
  console.log(`
 ${sectionTitle("Top Issues")}`);
  if (summary.topFindings.length === 0) {
    console.log(` ${dimText("No high-signal findings from the current engine state.")}`);
  } else {
    const topIssueCount = options.verbose ? Math.max(1, Math.min(5, limit)) : Math.max(1, Math.min(3, limit));
    for (const [index, finding] of summary.topFindings.slice(0, topIssueCount).entries()) {
      const evidenceParts = Object.entries(finding.evidence).filter(([, value]) => value !== null && value !== false && value !== "").slice(0, 3).map(([key, value]) => `${key}=${typeof value === "number" && key === "bytes" ? formatBytes(value) : value}`);
      console.log(`${accent(`${index + 1}.`)} [${colorSeverity(finding.severity)}] ${chalk.bold(finding.title)}`);
      console.log(`   ${dimText("Why:")} ${finding.why}`);
      if (evidenceParts.length > 0) console.log(`   ${dimText("Evidence:")} ${evidenceParts.join(` ${chalk.gray("\u2022")} `)}`);
      if (finding.action) console.log(`   ${dimText("Action:")} ${chalk.green(finding.action)}`);
      console.log(`   ${dimText("Confidence:")} ${colorConfidence(finding.confidence)}`);
    }
  }
  console.log(`
 ${sectionTitle("Key Metrics")}`);
  console.log(
    ` ${dimText("-")} Largest chunk: ${metric(
      summary.findings?.bloat.chunks[0] ? `${formatBytes(summary.findings.bloat.chunks[0].totalBytes)} (${summary.findings.bloat.chunks[0].chunkId})` : "n/a"
    )}`
  );
  console.log(
    ` ${dimText("-")} Largest dependency artifact: ${metric(
      summary.findings?.bloat.dependencies[0] ? `${summary.findings.bloat.dependencies[0].packageLabel} (${formatBytes(summary.findings.bloat.dependencies[0].bytes)})` : "n/a"
    )}`
  );
  console.log(` ${dimText("-")} Duplicate families: ${metric(String(summary.findings?.duplicates.length ?? 0))}`);
  console.log(` ${dimText("-")} Vendor pack request savings: ${metric(String(summary.summary.packSavingsRequests ?? "n/a"))}`);
  const nextActions = collectNextActions(summary, 3);
  if (nextActions.length > 0) {
    console.log(`
 ${sectionTitle("Recommended Next Steps")}`);
    for (const action of nextActions) console.log(` ${dimText("-")} ${chalk.green(action)}`);
  }
  if (!options.verbose) {
    console.log(`
 ${dimText("Use --verbose for full findings, --json for stable machine output, or --section <name> for focused analysis.")}`);
  }
}
function printDepsSection(summary) {
  console.log(`
 ${sectionTitle("Dependencies")}`);
  if (!summary.findings) {
    console.log(` ${dimText("Duplicate and bloat findings are unavailable for the current engine state.")}`);
    return;
  }
  if (summary.findings.duplicates.length > 0) {
    console.log(` ${subSectionTitle("Duplicate versions:")}`);
    for (const duplicate of summary.findings.duplicates) {
      console.log(bullet(`[${colorSeverity(duplicate.severity)}] ${duplicate.packageName} ${chalk.gray("\u2192")} ${duplicate.versions.map((item) => item.version).join(", ")}`));
    }
  } else {
    console.log(` ${subSectionTitle("Duplicate versions:")} ${dimText("none detected")}`);
  }
  if (summary.findings.bloat.dependencies.length > 0) {
    console.log(`
 ${subSectionTitle("Heavy dependency artifacts:")}`);
    for (const dependency of summary.findings.bloat.dependencies) {
      console.log(
        bullet(
          `[${colorSeverity(dependency.severity)}] ${dependency.packageLabel} ${metric(formatBytes(dependency.bytes))} ${dimText(
            `packed=${dependency.packed ? "yes" : "no"} confidence=`
          )}${colorConfidence(dependency.confidence)}`
        )
      );
    }
  } else {
    console.log(`
 ${subSectionTitle("Heavy dependency artifacts:")} ${dimText("unavailable")}`);
  }
  if (summary.findings.suggestions.length > 0) {
    console.log(`
 ${subSectionTitle("Suggestions:")}`);
    for (const suggestion of summary.findings.suggestions) {
      console.log(bullet(`[${colorSeverity(suggestion.severity)}] ${chalk.green(suggestion.rationale)}`));
    }
  }
}
function printFocusedSection(section, summary, options) {
  switch (section) {
    case "graph":
      if (summary.graph) printGraphSummary(summary.graph, !!(options.tree || options.deps));
      else console.log("\n Graph\n No cached graph found. Run `ionify dev` to generate dependency data.");
      return;
    case "build":
      if (summary.build) printBuildSummary(summary.build);
      else console.log("\n Build\n No build outputs found. Run `ionify build` to generate manifest and build stats.");
      if (summary.findings?.bloat.chunks.length) {
        console.log("\n Chunk findings:");
        for (const chunk of summary.findings.bloat.chunks) {
          console.log(
            `  \u2022 [${formatSeverity(chunk.severity)}] ${chunk.chunkId} ${formatBytes(chunk.totalBytes)} modules=${chunk.moduleCount} depRefs=${chunk.depReferenceCount}`
          );
        }
      }
      return;
    case "deps":
      printDepsSection(summary);
      return;
    case "packs":
      if (summary.packs) printPackSummary(summary.packs);
      else console.log("\n Vendor packs (v2)\n No deps pack index found.");
      return;
    case "routes":
      if (summary.routes) printRouteSummary(summary.routes);
      else console.log("\n Routes\n Routes: unavailable (no route-hint state found)");
      return;
    case "findings":
      if (summary.findings) printFindingsSummary(summary.findings);
      else console.log("\n Findings\n No duplicate-version or bloat findings available.");
      return;
  }
}
function printGraphTree(nodes, prefix = "") {
  nodes.forEach((node, index) => {
    const isLast = index === nodes.length - 1;
    const branch = prefix ? isLast ? "\u2514\u2500 " : "\u251C\u2500 " : "";
    const suffixParts = [];
    if (node.cycle) suffixParts.push("cycle");
    if (node.truncated) suffixParts.push("truncated");
    suffixParts.push(`${node.depCount} deps`);
    console.log(`${prefix}${branch}${node.id} (${suffixParts.join(", ")})`);
    if (node.deps && node.deps.length > 0) {
      printGraphTree(node.deps, `${prefix}${prefix ? isLast ? "   " : "\u2502  " : ""}`);
    }
  });
}
function printGraphSummary(summary, includeTree) {
  console.log(`
 ${sectionTitle("Graph")}`);
  console.log(` ${chalk.bold("Modules")}: ${metric(String(summary.modules))}`);
  console.log(` ${chalk.bold("Dependencies")}: ${metric(String(summary.edges))}`);
  console.log(` ${chalk.bold("Avg deps / module")}: ${metric(summary.averageDeps.toFixed(2))}`);
  console.log(` ${chalk.bold("Roots")}: ${metric(String(summary.roots.length))}`);
  if (summary.densest.length > 0) {
    console.log(`
 ${subSectionTitle("Top modules by dependency count:")}`);
    for (const entry of summary.densest) console.log(bullet(`${entry.id} ${dimText(`(${entry.deps})`)}`));
  }
  if (summary.mostDepended.length > 0) {
    console.log(`
 ${subSectionTitle("Top modules by inbound dependents:")}`);
    for (const entry of summary.mostDepended) console.log(bullet(`${entry.id} ${dimText(`(${entry.dependents})`)}`));
  }
  if (summary.orphans.length > 0) {
    console.log(`
 ${subSectionTitle("Root/orphan modules:")}`);
    for (const file of summary.orphans.slice(0, 10)) console.log(bullet(file));
    if (summary.orphans.length > 10) console.log(bullet(dimText(`...and ${summary.orphans.length - 10} more`)));
  }
  if (includeTree && summary.tree && summary.tree.length > 0) {
    console.log(`
 ${subSectionTitle("Dependency tree:")}`);
    printGraphTree(summary.tree);
  }
}
function printBuildSummary(summary) {
  console.log(`
 ${sectionTitle("Build")}`);
  console.log(` ${chalk.bold("Out dir")}: ${summary.outDir}`);
  console.log(` ${chalk.bold("Manifest")}: ${summary.hasManifest ? chalk.green("yes") : chalk.red("no")}`);
  console.log(` ${chalk.bold("Build stats")}: ${summary.hasStats ? chalk.green("yes") : chalk.red("no")}`);
  console.log(` ${chalk.bold("Entries")}: ${metric(String(summary.entries))}`);
  console.log(` ${chalk.bold("Chunks")}: ${metric(String(summary.chunks.total))} ${dimText(`(entry ${summary.chunks.entry}, shared ${summary.chunks.shared})`)}`);
  console.log(
    ` ${chalk.bold("Files")}: ${dimText(`js ${summary.files.js}, css ${summary.files.css}, assets ${summary.files.assets}, maps ${summary.files.maps}, public ${summary.files.publicAssets}`)}`
  );
  console.log(
    ` ${chalk.bold("Bytes")}: ${dimText(`js ${formatBytes(summary.bytes.js)}, css ${formatBytes(summary.bytes.css)}, assets ${formatBytes(
      summary.bytes.assets
    )}, maps ${formatBytes(summary.bytes.maps)}, public ${formatBytes(summary.bytes.publicAssets)}`)}`
  );
  if (summary.topFiles.length > 0) {
    console.log(`
 ${subSectionTitle("Largest tracked files:")}`);
    for (const file of summary.topFiles) console.log(bullet(`${file.file} ${dimText(`(${file.type}, ${formatBytes(file.bytes)})`)}`));
  }
}
function printPackSummary(summary) {
  console.log(`
 ${sectionTitle("Vendor packs (v2)")}`);
  console.log(` ${chalk.bold("depsHash")}: ${accent(summary.depsHash)}`);
  console.log(` ${chalk.bold("selection")}: ${summary.selectionMode}`);
  if (summary.packIndexHash) console.log(` ${chalk.bold("packIndexHash")}: ${dimText(summary.packIndexHash)}`);
  if (summary.usageIndexHash) console.log(` ${chalk.bold("usageIndexHash")}: ${dimText(summary.usageIndexHash)}`);
  if (summary.packs.length > 0) {
    console.log(`
 ${subSectionTitle("Top packs by request savings (approx):")}`);
    for (const p of summary.packs) {
      const reqLabel = `${p.requestsUnpacked}\u2192${p.requestsPacked} (saved ${p.requestsSaved})`;
      const bytesLabel = p.bytesWrappers !== null && p.bytesPacked !== null ? `${formatBytes(p.bytesWrappers)}\u2192${formatBytes(p.bytesPacked)}` : "n/a";
      console.log(bullet(`${p.packFileName} ${dimText(`members=${p.members} requests=${reqLabel} bytes=${bytesLabel}`)}`));
    }
  }
  if (summary.slimGroups.length > 0) {
    console.log(`
 ${subSectionTitle("Slimming (base \u2192 slim shared bytes):")}`);
    for (const g of summary.slimGroups) {
      const saved = g.savedBytes !== null && g.savedBytes > 0 ? `saved ${formatBytes(g.savedBytes)}` : "saved n/a";
      console.log(bullet(`${g.label}: ${formatBytes(g.baseSharedBytes)}\u2192${formatBytes(g.slimSharedBytes)} ${dimText(`(${saved})`)}`));
    }
  }
}
function printRouteSummary(summary) {
  console.log(`
 ${sectionTitle("Routes")}`);
  console.log(` ${chalk.bold("State")}: ${summary.statePath}`);
  console.log(` ${chalk.bold("Routes tracked")}: ${metric(String(summary.routeCount))}`);
  console.log(` ${chalk.bold("Primary route")}: ${accent(summary.primaryRouteKey ?? "n/a")}`);
  if (summary.routes.length > 0) {
    console.log(`
 ${subSectionTitle("Top routes:")}`);
    for (const route of summary.routes) {
      console.log(bullet(`${route.routeKey} ${dimText(`documents=${route.documents} requests=${route.totalRequests} assets=${route.totalAssets} (dep ${route.depAssets}, source ${route.sourceAssets})`)}`));
    }
  }
  if (summary.topDepAssets.length > 0) {
    console.log(`
 ${subSectionTitle("Top dep assets:")}`);
    for (const item of summary.topDepAssets) {
      console.log(bullet(`${item.url} ${dimText(`requests=${item.totalRequestCount} depth=${item.minDepth} routes=${item.routeKeys.length}`)}`));
    }
  }
  if (summary.topSourceAssets.length > 0) {
    console.log(`
 ${subSectionTitle("Top source assets:")}`);
    for (const item of summary.topSourceAssets) {
      console.log(bullet(`${item.url} ${dimText(`requests=${item.totalRequestCount} depth=${item.minDepth} routes=${item.routeKeys.length}`)}`));
    }
  }
  if (summary.suggestedPreloads.length > 0) {
    console.log(`
 ${subSectionTitle("Suggested preloads:")}`);
    for (const item of summary.suggestedPreloads) {
      console.log(bullet(`${item.url} ${dimText(`(${item.kind}) route=${item.routeRequestCount} total=${item.totalRequestCount} depth=${item.minDepth}`)}`));
    }
  }
  if (summary.firstRouteBytes) {
    console.log(`
 ${subSectionTitle("Primary route observed bytes:")}`);
    console.log(
      bullet(
        `total=${formatBytes(summary.firstRouteBytes.totalObservedBytes)} dep=${formatBytes(summary.firstRouteBytes.depObservedBytes)} source=${formatBytes(summary.firstRouteBytes.sourceObservedBytes)} ${dimText(`resolved=${summary.firstRouteBytes.observedAssets} unresolved=${summary.firstRouteBytes.unresolvedAssets}`)}`
      )
    );
  }
  if (summary.packCoverage) {
    console.log(`
 ${subSectionTitle("Pack coverage:")}`);
    console.log(
      bullet(
        `covered=${summary.packCoverage.coveredDepAssets}/${summary.packCoverage.totalDepAssets} uncovered=${summary.packCoverage.uncoveredDepAssets} estimated requests ${summary.packCoverage.estimatedCurrentRequests ?? 0}\u2192${summary.packCoverage.estimatedPackedRequests ?? 0} ${dimText(`saved=${summary.packCoverage.estimatedRequestsSaved ?? 0}`)}`
      )
    );
  }
  if (summary.uncoveredHotDeps.length > 0) {
    console.log(`
 ${subSectionTitle("Uncovered hot deps:")}`);
    for (const dep of summary.uncoveredHotDeps) {
      const label = dep.packageLabel ?? dep.fileName;
      console.log(
        bullet(
          `${label} ${dimText(`requests=${dep.routeRequestCount} depth=${dep.minDepth} bytes=${formatBytes(dep.bytes)} importers=${dep.importers} roots=${dep.entryRoots}`)}`
        )
      );
    }
  }
  console.log(`
 ${subSectionTitle("History and policy visibility:")}`);
  const signals = summary.policyVisibility.signals;
  console.log(
    bullet(
      `signals routeHints=${signals.routeHints ? "yes" : "no"} depUsage=${signals.depUsage ? "yes" : "no"} packRouting=${signals.packRouting ? "yes" : "no"} manifestOwnership=${signals.manifestOwnership ? "yes" : "no"}`
    )
  );
  if (summary.policyVisibility.entryCriticalEvidence) {
    const evidence = summary.policyVisibility.entryCriticalEvidence;
    console.log(
      bullet(
        `entry-critical evidence assets=${evidence.criticalAssets} deferred=${evidence.deferredAssets} requests=${evidence.criticalRequests}/${evidence.deferredRequests} ${dimText(summary.policyVisibility.startupPolicy ? "(startup policy + history)" : "(derived from minDepth)")}`
      )
    );
  }
  if (summary.policyVisibility.startupPolicy) {
    const startupPolicy = summary.policyVisibility.startupPolicy;
    console.log(
      bullet(
        `startup-policy route=${startupPolicy.routeKey} eager=${startupPolicy.eagerAssets} preFcpLoaded=${startupPolicy.preFcpLoadedModules} preFcpEvaluated=${startupPolicy.preFcpEvaluatedModules} ${dimText(`hash=${startupPolicy.policyHash.slice(0, 12)}`)}`
      )
    );
    console.log(
      bullet(
        `classifications entry-critical=${startupPolicy.entryCritical} shared-later=${startupPolicy.sharedLater} route-lazy=${startupPolicy.routeLazy} background=${startupPolicy.background}`
      )
    );
  }
  console.log(
    bullet(
      `policy reuse=${summary.policyVisibility.policyReuse.status} ${dimText(`(${summary.policyVisibility.policyReuse.reason})`)}`
    )
  );
  for (const effect of summary.policyVisibility.currentEffects) {
    console.log(bullet(effect));
  }
  for (const missing of summary.policyVisibility.missingCapabilities) {
    console.log(bullet(dimText(`Not yet: ${missing}`)));
  }
}
function printFindingsSummary(summary) {
  console.log(`
 ${sectionTitle("Findings")}`);
  if (summary.duplicates.length > 0) {
    console.log(`
 ${subSectionTitle("Duplicate versions:")}`);
    for (const duplicate of summary.duplicates) {
      const versions = duplicate.versions.map((item) => item.version).join(", ");
      console.log(bullet(`[${colorSeverity(duplicate.severity)}] ${duplicate.packageName} ${chalk.gray("\u2192")} ${versions} ${dimText(`(${duplicate.confidence})`)}`));
    }
  }
  if (summary.bloat.chunks.length > 0) {
    console.log(`
 ${subSectionTitle("Largest emitted chunks:")}`);
    for (const chunk of summary.bloat.chunks) {
      const role = chunk.entry ? "entry" : chunk.shared ? "shared" : "chunk";
      console.log(
        bullet(`[${colorSeverity(chunk.severity)}] ${chunk.chunkId} ${dimText(`(${role})`)} ${metric(formatBytes(chunk.totalBytes))} ${dimText(`modules=${chunk.moduleCount} depRefs=${chunk.depReferenceCount}`)}`)
      );
    }
  }
  if (summary.bloat.dependencies.length > 0) {
    console.log(`
 ${subSectionTitle("Heaviest dependency artifacts:")}`);
    for (const dependency of summary.bloat.dependencies) {
      const usageLabel = dependency.importerCount > 0 ? `importers=${dependency.importerCount} roots=${dependency.entryRootCount}` : "usage=n/a";
      const packLabel = dependency.packed ? `packed via ${dependency.packFileName}` : "not packed";
      console.log(
        bullet(`[${colorSeverity(dependency.severity)}] ${dependency.packageLabel} ${metric(formatBytes(dependency.bytes))} ${dimText(`${usageLabel} ${packLabel} certainty=`)}${colorConfidence(dependency.confidence)}`)
      );
    }
  }
  if (summary.suggestions.length > 0) {
    console.log(`
 ${subSectionTitle("Conservative suggestions:")}`);
    for (const suggestion of summary.suggestions) {
      console.log(bullet(`[${colorSeverity(suggestion.severity)}] ${suggestion.target}: ${chalk.green(suggestion.rationale)} ${dimText(`(${suggestion.confidence})`)}`));
    }
  }
  if (summary.duplicates.length === 0 && summary.bloat.chunks.length === 0 && summary.bloat.dependencies.length === 0 && summary.suggestions.length === 0) {
    console.log(` ${dimText("No duplicate-version or bloat findings from the current engine state.")}`);
  }
}
async function withSuppressedConsole(enabled, work) {
  if (!enabled) return await work();
  const originalLog = console.log;
  const originalWarn = console.warn;
  const originalError = console.error;
  console.log = () => {
  };
  console.warn = () => {
  };
  console.error = () => {
  };
  try {
    return await work();
  } finally {
    console.log = originalLog;
    console.warn = originalWarn;
    console.error = originalError;
  }
}
async function runAnalyzeCommand(options = {}) {
  const limit = Math.max(1, options.limit ?? 10);
  const selected = getSelectedSurfaces(options);
  const ws = await withSuppressedConsole(!!options.json, () => resolveAnalyzeWorkspace());
  const outDir = resolveBuildOutDir({
    cliOutDir: options.outDir,
    config: options.outDir ? null : await loadIonifyConfig(process.cwd(), process.env.IONIFY_MODE ?? process.env.MODE ?? process.env.NODE_ENV ?? "development"),
    cwd: process.cwd(),
    projectRoot: ws.projectRoot
  }).outDirAbs;
  const needsGraphState = selected.includes("graph") || selected.includes("findings");
  const needsDepsState = selected.includes("packs") || selected.includes("findings") || selected.includes("routes");
  const nodes = needsGraphState ? await withSuppressedConsole(!!options.json, () => loadGraphSnapshot(ws.ionifyDir)) : null;
  const depsInfo = needsDepsState ? selectDepsRoot(ws.ionifyDir, options.depsHash, process.env.IONIFY_DEPS_HASH) : null;
  const summary = {
    version: 1,
    workspace: {
      projectRoot: ws.projectRoot,
      workspaceRoot: ws.workspaceRoot,
      ionifyDir: ws.ionifyDir
    },
    selected,
    summary: {
      modules: null,
      dependencies: null,
      entries: null,
      chunks: null,
      jsBytes: null,
      cssBytes: null,
      packSavingsRequests: null
    },
    health: {
      bundlePressure: "missing",
      duplicatePressure: "missing",
      packCoverage: "missing",
      routeVisibility: "missing"
    },
    topFindings: []
  };
  if (selected.includes("graph")) {
    summary.graph = nodes && nodes.length > 0 ? computeGraphSummary(nodes, limit, !!(options.tree || options.deps)) : null;
  }
  if (selected.includes("build")) {
    summary.build = summarizeBuildOutputs(outDir, limit);
  }
  if (selected.includes("packs")) {
    summary.packs = depsInfo ? analyzeVendorPacks(depsInfo.depsRoot, depsInfo.depsHash, depsInfo.selectionMode, limit) : null;
  }
  if (selected.includes("routes")) {
    const routeHintStatePath = path6.join(ws.ionifyDir, "route-hints.v1.json");
    summary.routes = summarizeRoutes(routeHintStatePath, limit, {
      projectRoot: ws.projectRoot,
      depsSelection: depsInfo
    });
  }
  if (selected.includes("findings")) {
    summary.findings = summarizeFindings({
      graphNodes: nodes,
      outDir,
      depsSelection: depsInfo,
      limit
    });
  }
  summary.summary = deriveAnalyzeOverview({
    graph: summary.graph,
    build: summary.build,
    packs: summary.packs
  });
  summary.health = deriveAnalyzeHealth({
    build: summary.build,
    routes: summary.routes,
    findings: summary.findings
  });
  summary.topFindings = buildTopFindings(summary.findings, Math.min(limit, 5));
  if (options.json) {
    console.log(JSON.stringify(summary, null, 2));
    return;
  }
  if (options.section) {
    printFocusedSection(options.section, summary, options);
    return;
  }
  printDefaultSummary(summary, options, limit);
  if (!options.verbose) {
    return;
  }
  if (selected.includes("graph")) {
    if (summary.graph) printGraphSummary(summary.graph, !!(options.tree || options.deps));
    else console.log("\n Graph\n No cached graph found. Run `ionify dev` to generate dependency data.");
  }
  if (selected.includes("build")) {
    if (summary.build) printBuildSummary(summary.build);
    else console.log("\n Build\n No build outputs found. Run `ionify build` to generate manifest and build stats.");
  }
  if (selected.includes("packs")) {
    if (summary.packs) {
      if (summary.packs.selectionMode === "latest-mtime-fallback") {
        logInfo("[Analyze] Using latest deps directory by mtime fallback; pass `--deps-hash` to pin a specific deps state.");
      }
      printPackSummary(summary.packs);
    } else {
      console.log("\n Vendor packs (v2)\n No deps pack index found.");
    }
  }
  if (selected.includes("routes")) {
    if (summary.routes) printRouteSummary(summary.routes);
    else console.log("\n Routes\n Routes: unavailable (no route-hint state found)");
  }
  if (selected.includes("findings")) {
    if (summary.findings) printFindingsSummary(summary.findings);
    else console.log("\n Findings\n No duplicate-version or bloat findings available.");
  }
}

// src/cli/commands/publish.ts
init_esm_shims();
import fs10 from "fs";
import path8 from "path";

// src/core/production-transform-publication.ts
init_esm_shims();
import fs9 from "fs";
import path7 from "path";
var CSS_CAS_META_VERSION = 2;
function metaTailwindStampForRecipe2(cssMeta) {
  const tw = cssMeta?.tailwindGraphContent;
  return tw?.enabled === true && typeof tw.stamp === "string" && tw.stamp.length > 0 ? tw.stamp : "none";
}
async function preparePublicationCssDemand(rootDir, casRoot, configHash, moduleMetaById) {
  const cssMetas = Array.from(moduleMetaById.values()).filter((meta) => meta.kind === "css");
  if (cssMetas.length === 0) return null;
  registerCssDemandStylesheets(
    rootDir,
    cssMetas.filter((meta) => !meta.fsPath.includes(`${path7.sep}.ionify${path7.sep}`)).map((meta) => meta.fsPath)
  );
  const facts = cssMetas.map((meta) => {
    if (!meta.hash) return null;
    const cssMeta = readJsonFile4(path7.join(getCasArtifactPath(casRoot, configHash, meta.hash), "meta.json"));
    if (!cssMeta || cssMeta.version !== CSS_CAS_META_VERSION || cssMeta.baseHash !== meta.hash || !cssMeta.tailwindGraphContent) {
      return null;
    }
    return { enabled: cssMeta.tailwindGraphContent.enabled === true, files: Number(cssMeta.tailwindGraphContent.files ?? 0) };
  });
  const required = requiresCssDemandGraphContentStamp(facts);
  const contentSet = required ? registerCssDemandContentSet(rootDir) : null;
  const planScriptFiles = required && !contentSet ? Array.from(moduleMetaById.values()).filter((meta) => {
    if (meta.kind !== "js") return false;
    if (meta.fsPath.includes("node_modules") || meta.fsPath.includes("/.ionify/")) return false;
    const clean2 = meta.fsPath.split("?")[0].split("#")[0].toLowerCase();
    return clean2.endsWith(".js") || clean2.endsWith(".jsx") || clean2.endsWith(".ts") || clean2.endsWith(".tsx") || clean2.endsWith(".mdx");
  }).map((meta) => meta.fsPath) : [];
  const registered = contentSet ?? registerCssDemandGraphSourceFiles(rootDir, planScriptFiles);
  await extractCssDemandSourceFactsParallel(rootDir, registered);
  const stamp = computeCssDemandGraphContentStamp(rootDir, { persist: false, prepared: true })?.stamp ?? null;
  let narrowed = null;
  return { stamp, contentFiles: () => narrowed ??= cssDemandBearingFiles(rootDir, registered).files };
}
function describeDplUnproven(modules, casRoot, configHash, repairStatus) {
  const first = modules[0];
  const slot = path7.join(getCasArtifactPath(casRoot, configHash, first.loadedHash || first.contentHash), "transformed.js");
  return `[publish] dpl-slot-unproven: DPL module '${first.id}'${modules.length > 1 ? ` (and ${modules.length - 1} more)` : ""}: the slot its chunk loads (${slot}) holds ${textFileHashState(slot)}, expected DPL content hash ${first.contentHash || "none"}, after DPL's bounded repair (${repairStatus}) and one retry. Production Publishing refused it: it neither transforms a DPL module nor replaces a DPL slot, and published nothing.`;
}
async function publishProductionTransformCas(options) {
  const startedAt = Date.now();
  const moduleMetaById = collectModuleMeta(options.plan, options.workspaceRoot);
  const projectRoot = options.projectRoot ?? (process.env.IONIFY_PROJECT_ROOT || process.cwd());
  const cssDemand = await preparePublicationCssDemand(projectRoot, options.casRoot, options.configHash, moduleMetaById);
  const defineSignature = computeDefineSignature(options.defineConfig);
  const defineHash = defineSignature ? getCacheKey(defineSignature) : "";
  const defineRecipe = defineHash ? buildDefineRecipe(options.defineConfig) : null;
  const moduleDefineMemo = /* @__PURE__ */ new Map();
  const sourceOfLoc = /* @__PURE__ */ new Map();
  const locOf = (sourceHash, meta) => {
    if (meta.kind !== "js" || meta.proofKind === "DplContentHash") return sourceHash;
    const loc = jsTransformLocation(sourceHash, meta.fsPath);
    sourceOfLoc.set(loc, sourceHash);
    return loc;
  };
  const sourceOf = (loc) => sourceOfLoc.get(loc) ?? loc;
  const getArtifactHash = (loc, kind, dh) => {
    if (kind !== "js") return loc;
    if (dh !== void 0) return moduleDefineArtifactHash(loc, dh);
    const resolved = moduleDefineOf(loc);
    return resolved === null ? unresolvedDefineArtifactHash(loc, defineHash) : moduleDefineArtifactHash(loc, resolved);
  };
  const recomputeFor = (loc) => (sh, kind, dh) => sh === sourceOf(loc) ? getArtifactHash(loc, kind === "css" ? "css" : "js", dh) : `source-mismatch:${sh}`;
  const jsProofExpectation = (loc, artifactHash) => {
    const moduleDefine = moduleDefineOf(loc) ?? defineHash;
    return {
      sourceHash: sourceOf(loc),
      recipeConfigHash: options.configHash,
      defineHash: moduleDefine,
      artifactKind: "js",
      variant: moduleDefine ? "define" : "base",
      artifactHash,
      recomputeArtifactHash: recomputeFor(loc)
    };
  };
  const jsBaseProofExpectation = (loc) => ({
    sourceHash: sourceOf(loc),
    recipeConfigHash: options.configHash,
    defineHash: "",
    artifactKind: "js",
    variant: "base",
    artifactHash: loc,
    recomputeArtifactHash: recomputeFor(loc)
  });
  const moduleDefineOf = (loc, baseCode) => {
    if (!defineHash || !defineRecipe) return "";
    const known = moduleDefineMemo.get(loc);
    if (known !== void 0) return known;
    let code = baseCode;
    if (code === void 0) {
      const baseDir = getCasArtifactPath(options.casRoot, options.configHash, loc);
      if (!admitTransformArtifact(baseDir, jsBaseProofExpectation(loc)).admissible) return null;
      try {
        code = fs9.readFileSync(path7.join(baseDir, "transformed.js"), "utf8");
      } catch {
        return null;
      }
    }
    const moduleDefine = moduleDefineHash(applyDefineTransformation(code, options.defineConfig).fired);
    moduleDefineMemo.set(loc, moduleDefine);
    return moduleDefine;
  };
  let publicationCssConfigEffect = null;
  const cssConfigEffect2 = () => publicationCssConfigEffect ??= cssConfigEffect(
    projectRoot,
    process.env.IONIFY_STATE_DIR || path7.dirname(options.casRoot)
  );
  let hits = 0;
  let defineDerived = 0;
  const jobs = [];
  const artifactHashById = /* @__PURE__ */ new Map();
  const admittedOutputHashById = /* @__PURE__ */ new Map();
  const dplUnproven = [];
  const metaRecipeHashById = /* @__PURE__ */ new Map();
  let declaredPostcssConfigMemo;
  const declaredPostcssConfig = () => declaredPostcssConfigMemo === void 0 ? declaredPostcssConfigMemo = postcssConfigDiscovery(projectRoot).selected : declaredPostcssConfigMemo;
  for (const [id, meta] of moduleMetaById.entries()) {
    const baseHashFromPlan = meta.hash;
    const baseLocFromPlan = baseHashFromPlan ? locOf(baseHashFromPlan, meta) : null;
    const cssNeedsJsWrapper = meta.kind === "css" && (isCssModuleLikePath(meta.fsPath) || cssImportMode(id) === "module");
    let artifactHashFromPlan = baseLocFromPlan && meta.kind !== "css" ? getArtifactHash(baseLocFromPlan, meta.kind) : null;
    if (meta.kind === "css" && baseHashFromPlan) {
      const baseDir = getCasArtifactPath(options.casRoot, options.configHash, baseHashFromPlan);
      const cssMeta = readJsonFile4(path7.join(baseDir, "meta.json"));
      const tailwindGraphMeta = cssMeta?.tailwindGraphContent?.enabled === true && Number(cssMeta.tailwindGraphContent.files ?? 0) > 0;
      const recipeStamp = tailwindGraphMeta ? cssDemand?.stamp ?? null : "none";
      if (cssMeta && cssMeta.version === CSS_CAS_META_VERSION && cssMeta.baseHash === baseHashFromPlan && typeof cssMeta.pipelineHash === "string" && cssMeta.pipelineHash.length > 0 && cssDepProofIsCurrent(cssMeta.depsProof) && recipeStamp !== null && // R3: a stored compile that did not load the declared PostCSS config is not reused (Build's rule).
      !cssMetaConcealsUnloadedPostcssConfig(cssMeta, meta.fsPath, options.cssOptions?.modules, declaredPostcssConfig)) {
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
          options.workspaceRoot,
          readTailwind4DemandRecord(cssMeta.tailwind4Demand)
        );
        artifactHashFromPlan = cssArtifactRecipeHash({
          id,
          baseHash: baseHashFromPlan,
          pipelineHash: cssMeta.pipelineHash,
          depsStampHash,
          modules: cssNeedsJsWrapper,
          tailwindStamp: recipeStamp,
          configEffect: cssConfigEffectIdentity(cssConfigEffect2(), cssMetaTailwindCompiled(cssMeta.tailwindGraphContent))
        });
        metaRecipeHashById.set(id, artifactHashFromPlan);
      }
    }
    const casDir = artifactHashFromPlan ? getCasArtifactPath(options.casRoot, options.configHash, artifactHashFromPlan) : null;
    const casJsFile = casDir ? path7.join(casDir, "transformed.js") : null;
    const casCssFile = casDir ? path7.join(casDir, "transformed.css") : null;
    if (artifactHashFromPlan) {
      artifactHashById.set(id, artifactHashFromPlan);
    }
    if (meta.kind === "js" && meta.proofKind === "DplContentHash") {
      const dplArtifactHash = artifactHashFromPlan ?? baseHashFromPlan;
      if (baseHashFromPlan && dplArtifactHash) {
        const dplFile = path7.join(getCasArtifactPath(options.casRoot, options.configHash, baseHashFromPlan), "transformed.js");
        const slotFile = path7.join(getCasArtifactPath(options.casRoot, options.configHash, dplArtifactHash), "transformed.js");
        if (dplCasSlotHoldsContentHash(slotFile, baseHashFromPlan)) {
          hits++;
          continue;
        }
        if (slotFile !== dplFile && !fs9.existsSync(slotFile)) {
          const proven = [dplFile, meta.fsPath].find((file) => dplCasSlotHoldsContentHash(file, baseHashFromPlan));
          if (proven) createDplDerivedArtifactSlotExclusive({ sourceFile: proven, contentHash: baseHashFromPlan, derivedFile: slotFile });
        }
        if (dplCasSlotHoldsContentHash(slotFile, baseHashFromPlan)) {
          hits++;
          continue;
        }
      }
      dplUnproven.push({
        id,
        fsPath: meta.fsPath,
        contentHash: baseHashFromPlan ?? "",
        loadedHash: dplArtifactHash ?? ""
      });
      continue;
    }
    if (meta.kind === "js" && meta.proofKind !== "TransformArtifactProof") {
      throw new Error(
        `[publish] Non-self-describing plan: JS consumable '${id}' (${meta.fsPath}) carries no proofKind; Production Publishing does not classify it as Transform. \`ionify build\` re-stamps the plan.`
      );
    }
    if (meta.kind === "js" && casDir && casJsFile && baseHashFromPlan && artifactHashFromPlan && fs9.existsSync(casJsFile)) {
      const admission = admitTransformArtifact(casDir, jsProofExpectation(baseLocFromPlan, artifactHashFromPlan));
      if (admission.admissible) {
        admittedOutputHashById.set(id, admission.proof.outputHash);
        hits++;
        continue;
      }
    }
    if (meta.kind === "css" && casCssFile && fs9.existsSync(casCssFile) && !storedCssFileHoldsCompilerDirective(casCssFile, meta.fsPath)) {
      hits++;
      if (cssNeedsJsWrapper && casJsFile && !fs9.existsSync(casJsFile)) {
        const tokens = readJsonFile4(path7.join(casDir, "tokens.json"));
        if (tokens) writeTextFile(path7.join(casDir, "transformed.js"), renderCssTokensModule(tokens));
      }
      continue;
    }
    if (meta.kind === "js" && baseHashFromPlan && baseLocFromPlan && defineHash) {
      const baseDir = getCasArtifactPath(options.casRoot, options.configHash, baseLocFromPlan);
      const baseFile = path7.join(baseDir, "transformed.js");
      const baseAdmission = fs9.existsSync(baseFile) ? admitTransformArtifact(baseDir, jsBaseProofExpectation(baseLocFromPlan)) : null;
      if (baseAdmission?.admissible) {
        const baseCode = fs9.readFileSync(baseFile, "utf8");
        const moduleDefine = moduleDefineOf(baseLocFromPlan, baseCode);
        const artifactHash = moduleDefineArtifactHash(baseLocFromPlan, moduleDefine);
        artifactHashById.set(id, artifactHash);
        if (!moduleDefine) {
          admittedOutputHashById.set(id, baseAdmission.proof.outputHash);
          continue;
        }
        const derivedProof = writeTransformArtifact({
          dir: getCasArtifactPath(options.casRoot, options.configHash, artifactHash),
          bytes: applyDefineReplacements(baseCode, options.defineConfig),
          map: null,
          identity: {
            sourceHash: baseHashFromPlan,
            recipeConfigHash: options.configHash,
            defineHash: moduleDefine,
            artifactKind: "js",
            variant: "define"
          }
        });
        admittedOutputHashById.set(id, derivedProof.outputHash);
        defineDerived++;
        continue;
      }
    }
    if (!fs9.existsSync(meta.fsPath)) {
      throw new Error(`Module missing on disk: ${meta.fsPath}`);
    }
    const code = fs9.readFileSync(meta.fsPath, "utf8");
    const baseHash = baseHashFromPlan ?? getCacheKey(code);
    const baseLoc = locOf(baseHash, meta);
    jobs.push({
      id,
      filePath: meta.fsPath,
      ext: path7.extname(meta.fsPath),
      code,
      kind: meta.kind,
      baseHash,
      baseLoc,
      artifactHash: meta.kind === "js" ? getArtifactHash(baseLoc, "js") : baseHash,
      cssNeedsJsWrapper
    });
  }
  if (dplUnproven.length > 0) {
    return {
      modules: moduleMetaById.size,
      hits,
      transformed: 0,
      defineDerived,
      js: Array.from(moduleMetaById.values()).filter((meta) => meta.kind === "js").length,
      css: Array.from(moduleMetaById.values()).filter((meta) => meta.kind === "css").length,
      ms: Date.now() - startedAt,
      dplUnproven
    };
  }
  if (jobs.length > 0) {
    const resultsById = await runTransformJobs(jobs, options.parserMode, options.cssOptions, projectRoot, cssDemand);
    for (const job of jobs) {
      const result = resultsById.get(job.id);
      if (!result) throw new Error(`Transform failed for ${job.filePath}: no transform result returned`);
      if (result.error) throw new Error(`Transform failed for ${result.filePath}: ${result.error}`);
      const isJs = (result.type ?? "js") === "js";
      if (isJs) {
        const baseProof = writeTransformArtifact({
          dir: getCasArtifactPath(options.casRoot, options.configHash, job.baseLoc),
          bytes: result.code,
          map: result.map ?? null,
          identity: {
            sourceHash: job.baseHash,
            recipeConfigHash: options.configHash,
            defineHash: "",
            artifactKind: "js",
            variant: "base"
          }
        });
        let consumedOutputHash = baseProof.outputHash;
        const defined = applyDefineTransformation(result.code, options.defineConfig);
        const finalCode = defined.code;
        const moduleDefine = defineHash && defineRecipe ? moduleDefineHash(defined.fired) : "";
        moduleDefineMemo.set(job.baseLoc, moduleDefine);
        job.artifactHash = moduleDefineArtifactHash(job.baseLoc, moduleDefine);
        if (job.artifactHash !== job.baseLoc) {
          consumedOutputHash = writeTransformArtifact({
            dir: getCasArtifactPath(options.casRoot, options.configHash, job.artifactHash),
            bytes: finalCode,
            map: result.map && finalCode === result.code ? result.map : null,
            identity: {
              sourceHash: job.baseHash,
              recipeConfigHash: options.configHash,
              defineHash: moduleDefine,
              artifactKind: "js",
              variant: "define"
            }
          }).outputHash;
        }
        artifactHashById.set(job.id, job.artifactHash);
        admittedOutputHashById.set(job.id, consumedOutputHash);
        continue;
      }
      const deps = Array.isArray(result.deps) ? result.deps.filter((p) => typeof p === "string" && p.length > 0) : [];
      const urlDeps = Array.isArray(result.urlDeps) ? result.urlDeps.filter((p) => typeof p === "string" && p.length > 0) : [];
      const pipelineHash = typeof result.pipelineHash === "string" && result.pipelineHash.length > 0 ? result.pipelineHash : "0";
      const configEffect = cssConfigEffect2();
      const tailwindGraphContent = result.tailwindGraphContent && typeof result.tailwindGraphContent === "object" ? result.tailwindGraphContent : null;
      const depsAbs = cssArtifactProofDeps([...deps, ...urlDeps], configEffect.inputs);
      const tailwind4Demand = await buildTailwind4DemandRecord({
        // The compiler the stylesheet loaded resolves from its PostCSS config (else the project root).
        rootDir: typeof result.postcssConfigFile === "string" ? path7.dirname(result.postcssConfigFile) : projectRoot,
        stylesheet: job.filePath,
        deps: depsAbs,
        scanDeps: Array.isArray(result.tailwind4ScanDeps) ? result.tailwind4ScanDeps : null,
        compilerInput: result.tailwind4Input,
        moduleMetaById,
        workspaceRoot: options.workspaceRoot,
        // The previous compile's record of this stylesheet (same base hash): its unchanged entries are reused.
        prior: readTailwind4DemandRecord(
          readJsonFile4(path7.join(getCasArtifactPath(options.casRoot, options.configHash, job.baseHash), "meta.json"))?.tailwind4Demand
        ),
        facts: result.tailwind4Facts ?? null
      });
      const depsStampHash = computeDepsContentStampHash(depsAbs, moduleMetaById, options.workspaceRoot, tailwind4Demand);
      const tailwindStamp = metaTailwindStampForRecipe2({
        tailwindGraphContent: tailwindGraphContent ? {
          enabled: tailwindGraphContent.enabled === true,
          files: Number(tailwindGraphContent.files ?? 0),
          stamp: typeof tailwindGraphContent.stamp === "string" ? tailwindGraphContent.stamp : null
        } : null
      });
      const artifactHash = cssArtifactRecipeHash({
        id: job.id,
        baseHash: job.baseHash,
        pipelineHash,
        depsStampHash,
        modules: job.cssNeedsJsWrapper === true,
        tailwindStamp,
        configEffect: cssConfigEffectIdentity(configEffect, cssMetaTailwindCompiled(tailwindGraphContent), result.configEnvironment)
      });
      artifactHashById.set(job.id, artifactHash);
      const baseDir = getCasArtifactPath(options.casRoot, options.configHash, job.baseHash);
      if (metaRecipeHashById.get(job.id) !== artifactHash) writeJsonFile4(path7.join(baseDir, "meta.json"), {
        version: CSS_CAS_META_VERSION,
        baseHash: job.baseHash,
        artifactHash,
        pipelineHash,
        ...result.postcssConfigFile !== void 0 ? { postcssConfig: postcssConfigRecordId(projectRoot, result.postcssConfigFile) } : {},
        depsStampHash,
        deps: depsAbs.sort(),
        urlDeps: Array.from(new Set(urlDeps.map((p) => path7.resolve(p)))).sort(),
        depsProof: buildCssCasDepProof(
          depsAbs,
          moduleMetaById,
          options.workspaceRoot,
          Array.isArray(result.dirDeps) ? result.dirDeps : null
        ),
        stylesheetDepsProof: buildCssStylesheetDepProof(depsAbs, moduleMetaById, options.workspaceRoot),
        configEffect: cssConfigEffectIdentity(configEffect, cssMetaTailwindCompiled(tailwindGraphContent), result.configEnvironment),
        modules: job.cssNeedsJsWrapper === true,
        generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        ...tailwind4Demand ? { tailwind4Demand } : {},
        // Whether the Tailwind compiler produced this stylesheet: Build hydrating this
        // meta then binds (and re-proves) the compiler's config effect the same way.
        tailwindGraphContent: tailwindGraphContent ? {
          enabled: tailwindGraphContent.enabled === true,
          tailwindCompiled: tailwindGraphContent.tailwindCompiled === true,
          files: Number(tailwindGraphContent.files ?? 0),
          stamp: tailwindStamp === "none" ? null : tailwindStamp
        } : null
      });
      const artifactDir = getCasArtifactPath(options.casRoot, options.configHash, artifactHash);
      writeTextFile(path7.join(artifactDir, "transformed.css"), result.code);
      if (job.cssNeedsJsWrapper) {
        const tokens = result.tokens && typeof result.tokens === "object" ? result.tokens : {};
        writeTextFile(path7.join(artifactDir, "transformed.js"), renderCssTokensModule(tokens));
        writeJsonFile4(path7.join(artifactDir, "tokens.json"), tokens);
      }
    }
  }
  if (artifactHashById.size || admittedOutputHashById.size) {
    for (const chunk of options.plan.chunks) {
      for (const mod of chunk.modules) {
        const artifactHash = artifactHashById.get(mod.id);
        if (artifactHash) mod.hash = artifactHash;
        const admittedOutputHash = admittedOutputHashById.get(mod.id);
        if (admittedOutputHash && mod.proofKind === "TransformArtifactProof") {
          mod.admittedOutputHash = admittedOutputHash;
        }
      }
    }
  }
  const js = Array.from(moduleMetaById.values()).filter((meta) => meta.kind === "js").length;
  const css = Array.from(moduleMetaById.values()).filter((meta) => meta.kind === "css").length;
  return {
    modules: moduleMetaById.size,
    hits,
    transformed: jobs.length,
    defineDerived,
    js,
    css,
    ms: Date.now() - startedAt
  };
}
function collectModuleMeta(plan, workspaceRoot) {
  const out = /* @__PURE__ */ new Map();
  for (const chunk of plan.chunks) {
    for (const mod of chunk.modules) {
      if (mod.kind !== "js" && mod.kind !== "css") continue;
      let fsPath = typeof mod.fsPath === "string" && mod.fsPath.length > 0 ? mod.fsPath : null;
      if (!fsPath && typeof mod.id === "string" && mod.id.startsWith(WS_MODULE_PREFIX)) {
        fsPath = fromWsModuleId(mod.id, workspaceRoot);
      }
      if (!fsPath || !path7.isAbsolute(fsPath)) continue;
      if (out.has(mod.id)) continue;
      out.set(mod.id, {
        fsPath,
        kind: mod.kind,
        hash: typeof mod.hash === "string" && mod.hash.length > 0 ? mod.hash : null,
        proofKind: typeof mod.proofKind === "string" ? mod.proofKind : null
      });
    }
  }
  return out;
}
async function runTransformJobs(jobs, parserMode, cssOptions, projectRoot, cssDemand) {
  const resultsById = /* @__PURE__ */ new Map();
  const nativeHandledIds = /* @__PURE__ */ new Set();
  const jobById = new Map(jobs.map((job) => [job.id, job]));
  const jsJobs = jobs.filter((job) => job.kind === "js");
  if (typeof native?.nativeTransformBatch === "function" && jsJobs.length > 0) {
    try {
      const nativeResults = native.nativeTransformBatch(
        jsJobs.map((job) => ({
          id: job.id,
          filePath: job.filePath,
          ext: job.ext,
          code: job.code
        })),
        parserMode
      );
      for (const result of nativeResults) {
        const job = jobById.get(result.id);
        if (!job) continue;
        nativeHandledIds.add(result.id);
        resultsById.set(result.id, {
          id: result.id,
          filePath: result.filePath ?? result.file_path ?? job.filePath,
          code: result.code,
          map: result.map ?? void 0,
          type: result.type ?? result.kind ?? "js",
          error: result.error ?? void 0
        });
      }
    } catch {
      nativeHandledIds.clear();
    }
  }
  const cssJobs = jobs.filter((job) => job.kind === "css");
  for (const result of await executeCssJobs(
    cssJobs.map((job) => ({
      id: job.id,
      filePath: job.filePath,
      ext: job.ext,
      code: job.code,
      rootDir: projectRoot,
      cssModules: job.cssNeedsJsWrapper === true,
      // G2: Build's CSS job inputs (build.ts): CSSA's narrowed content set and its stamp. The files,
      // not T4's virtual observation: the compiler output is byte-identical either way (T4 acceptance),
      // and the stamp, not the input form, is the identity.
      ...cssDemand ? { cssDemandGraphFiles: cssDemand.contentFiles(), cssDemandGraphStamp: cssDemand.stamp } : {}
    })),
    cssOptions
  )) {
    resultsById.set(result.id, result);
  }
  const workerJobs = jobs.filter((job) => job.kind !== "css" && (job.kind !== "js" || !nativeHandledIds.has(job.id)));
  if (workerJobs.length > 0) {
    const pool = new TransformWorkerPool();
    try {
      const workerResults = await pool.runMany(
        workerJobs.map((job) => ({
          id: job.id,
          filePath: job.filePath,
          ext: job.ext,
          code: job.code
        }))
      );
      for (const result of workerResults) resultsById.set(result.id, result);
    } finally {
      await pool.close();
    }
  }
  return resultsById;
}
function readJsonFile4(filePath) {
  if (!fs9.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs9.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}
function writeJsonFile4(filePath, data) {
  fs9.mkdirSync(path7.dirname(filePath), { recursive: true });
  fs9.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}
`, "utf8");
}
function textFileHashState(filePath) {
  try {
    return getCacheKey(fs9.readFileSync(filePath, "utf8"));
  } catch {
    return "absent";
  }
}
function writeTextFile(filePath, contents) {
  fs9.mkdirSync(path7.dirname(filePath), { recursive: true });
  fs9.writeFileSync(filePath, contents, "utf8");
}

// src/core/production-chunk-publication.ts
init_esm_shims();
function publishProductionChunkCas(options) {
  if (!native?.buildChunks) {
    throw new Error("Production Artifacts publication requires the native buildChunks binding to publish chunk artifacts.");
  }
  const start = Date.now();
  const rawArtifacts = native.buildChunks(options.plan, options.casRoot, options.configHash, options.nativeOptions ?? null) ?? [];
  let codeBytes = 0;
  let mapBytes = 0;
  for (const artifact of rawArtifacts) {
    codeBytes += typeof artifact.code_bytes === "number" ? artifact.code_bytes : Buffer.byteLength(artifact.code ?? "", "utf8");
    mapBytes += typeof artifact.map_bytes === "number" ? artifact.map_bytes : artifact.map ? Buffer.byteLength(artifact.map, "utf8") : 0;
  }
  const artifactManifestHash = getCacheKey(
    JSON.stringify(
      rawArtifacts.map((artifact) => ({
        id: typeof artifact.id === "string" ? artifact.id : "",
        fileName: typeof artifact.file_name === "string" ? artifact.file_name : "",
        codeBytes: typeof artifact.code_bytes === "number" ? artifact.code_bytes : Buffer.byteLength(artifact.code ?? "", "utf8"),
        mapBytes: typeof artifact.map_bytes === "number" ? artifact.map_bytes : artifact.map ? Buffer.byteLength(artifact.map, "utf8") : 0,
        assets: Array.isArray(artifact.assets) ? artifact.assets.map((asset) => ({
          fileName: typeof asset.file_name === "string" ? asset.file_name : "",
          source: typeof asset.source === "string" ? getCacheKey(asset.source) : ""
        })).sort((a, b) => a.fileName.localeCompare(b.fileName)) : []
      })).sort((a, b) => a.id.localeCompare(b.id))
    )
  );
  return {
    chunks: options.plan.chunks.length,
    artifacts: rawArtifacts.length,
    codeBytes,
    mapBytes,
    artifactManifestHash,
    ms: Date.now() - start
  };
}

// src/cli/commands/publish.ts
var DEPS_OPTIMIZER_OUTPUT_VERSION2 = getDepsOptimizerOutputVersion();
async function runPublishCommand(options = {}) {
  const phase = resolvePublicationPhase(options);
  if (!phase) {
    throw new Error("Unsupported Production Publishing target. Use `ionify publish --contracts` or `ionify publish --artifacts`.");
  }
  const targetLabel = phase === "B" ? "Production Artifacts" : "Production Contracts";
  holdTerminationDuringAttempts();
  const previousNodeEnv = process.env.NODE_ENV;
  const previousMode = process.env.MODE;
  const previousIonifyMode = process.env.IONIFY_MODE;
  const previousConfigHash = process.env.IONIFY_CONFIG_HASH;
  const previousDepsHash = process.env.IONIFY_DEPS_HASH;
  const previousVendorMaxChunkBytes = process.env.IONIFY_VENDOR_MAX_CHUNK_BYTES;
  try {
    process.env.NODE_ENV = "production";
    const mode = options.mode ?? process.env.IONIFY_MODE ?? process.env.MODE ?? "production";
    process.env.MODE = mode;
    process.env.IONIFY_MODE = mode;
    const config = await loadIonifyConfig(process.cwd(), mode);
    const projectRootOverride = config?.root ? path8.resolve(config.root) : null;
    const workspace = resolveWorkspace(projectRootOverride ?? process.cwd(), {
      projectRootOverride
    });
    const rootDir = workspace.projectRoot;
    const ionifyDir = workspace.ionifyDir;
    stampDistContentProofRequired(ionifyDir, phase === "B" ? "publish-artifacts" : "publish-contracts");
    const stateAdmission = admitWorkspaceStateDir(workspace);
    if (stateAdmission.status === "discarded") {
      logWarn(
        `[state] State was created for ${stateAdmission.previousRoot ?? "an unknown root"}; rebuilding path-bound state (${stateAdmission.removed.join(", ") || "none present"}); CAS is kept`
      );
    }
    process.env.IONIFY_PROJECT_ROOT = rootDir;
    process.env.IONIFY_WORKSPACE_ROOT = workspace.workspaceRoot;
    process.env.IONIFY_STATE_DIR = ionifyDir;
    process.env.IONIFY_WORKSPACE_ID = workspace.workspaceId;
    process.env.IONIFY_PROJECT_ID = workspace.projectId;
    const optimization = resolveProductionOptimizationSettings(config);
    const { minifier, treeshake, scopeHoist } = optimization;
    const parserMode = resolveParser(config, { envMode: process.env.IONIFY_PARSER });
    applyParserEnv(parserMode);
    const envFromFiles = loadEnv(mode, rootDir);
    const envPrefix = config?.envPrefix || ["VITE_", "IONIFY_"];
    const defineConfig = buildDefineConfig(config?.define, {
      ...envFromFiles,
      NODE_ENV: "production",
      MODE: mode
    }, envPrefix, {
      // B40-3: the same BASE_URL as `ionify build`, so both name one define identity.
      baseUrl: baseUrlValue(normalizeDeploymentBase(config?.base))
    });
    logInfo(`[publish] Production define contract: ${Object.keys(defineConfig).length} replacement(s)`);
    const defineSignature = computeDefineSignature(defineConfig);
    const plannedDefineHash = defineSignature ? getCacheKey(defineSignature) : "";
    const resolvedEntries = resolveProductionBuildEntries(config, rootDir, (message) => logWarn(message));
    const rawVersionInputs = createProductionGraphVersionInputs({
      config,
      parserMode,
      minifier,
      treeshake,
      scopeHoist,
      entries: resolvedEntries.entries
    });
    const configHash = computeGraphVersion(rawVersionInputs);
    process.env.IONIFY_CONFIG_HASH = configHash;
    const productionChunkPolicy = resolveProductionChunkPolicy(config);
    if (productionChunkPolicy.vendorMaxBytes !== null) {
      process.env.IONIFY_VENDOR_MAX_CHUNK_BYTES = String(productionChunkPolicy.vendorMaxBytes);
    } else {
      delete process.env.IONIFY_VENDOR_MAX_CHUNK_BYTES;
    }
    const lockfile = readLockfile(workspace.workspaceRoot, rootDir);
    const depsSourcemapEnabled = config?.optimizeDeps?.sourcemap === true;
    const depsBundleEsmEnabled = config?.optimizeDeps?.bundleEsm !== false;
    const depsSharedChunksRaw = config?.optimizeDeps?.sharedChunks;
    const depsSharedChunksMode = depsSharedChunksRaw === void 0 || depsSharedChunksRaw === "auto" ? "auto" : depsSharedChunksRaw === true ? "1" : depsSharedChunksRaw === false ? "0" : String(depsSharedChunksRaw);
    const depsHash = computeDepsHash(configHash, lockfile, {
      nodeEnv: "production",
      sourcemap: depsSourcemapEnabled,
      bundleEsm: depsBundleEsmEnabled,
      sharedChunks: depsSharedChunksMode,
      outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION2,
      optimizeDeps: config?.optimizeDeps
    });
    process.env.IONIFY_DEPS_HASH = depsHash;
    const identity = {
      productionPlanOutputVersion: PRODUCTION_PLAN_OUTPUT_VERSION,
      mode,
      nodeEnv: "production",
      configHash,
      depsHash,
      depsOptimizerOutputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION2,
      entries: resolvedEntries.entries ?? [],
      entrySource: resolvedEntries.source,
      // OB-42: same projection as build (read after the IONIFY_VENDOR_MAX_CHUNK_BYTES export above).
      plannerChunkPolicy: readPlannerChunkPolicyIdentity()
    };
    const depsRoot = path8.join(ionifyDir, "deps", depsHash);
    const casRoot = path8.join(ionifyDir, "cas");
    const priorPublicationState = readProductionPublicationState(ionifyDir);
    const priorPublishedPlan = publicationPlannedUnderDefine(priorPublicationState, plannedDefineHash) ? readProductionPublicationPlan(ionifyDir, identity, priorPublicationState) : null;
    const recordOnDisk = priorPublishedPlan ? readProductionReadinessRecord(ionifyDir) : null;
    const priorPlanCssPublication = priorPublishedPlan && recordOnDisk?.state === "verified" && recordOnDisk.identity.configHash === configHash && recordOnDisk.identity.productionPlanHash === computeProductionPlanHash(priorPublishedPlan) ? readRecordedCssPublication(recordOnDisk) : null;
    const priorPlanFreshness = priorPublishedPlan ? auditProductionSourceFreshness(
      priorPublishedPlan,
      ionifyDir,
      workspace.workspaceRoot,
      casRoot,
      configHash,
      priorPlanCssPublication
    ) : null;
    let dplGenerationCurrent = false;
    if (priorPublishedPlan && priorPlanFreshness?.current === true) {
      try {
        dplGenerationCurrent = native?.depsVerifiedGenerationCurrent?.(depsRoot) === true;
      } catch {
        dplGenerationCurrent = false;
      }
    }
    const reusableContractsPlan = priorPublishedPlan !== null && priorPlanFreshness?.current === true && dplGenerationCurrent && priorPublicationState?.state === "published" && priorPublicationState.tiers.deps.state === "published" && priorPublicationState.tiers.graph.state === "published" && priorPublicationState.tiers.plan.state === "published" && priorPublicationState.tiers.transforms.state === "published";
    if (phase === "A" && reusableContractsPlan) {
      clearProductionPublicationProgress(ionifyDir);
      logInfo(
        `[publish] Production Contracts are current (DPL generation, Planner identity, source proof, and Transform artifacts verified); no publication work required.`
      );
      return;
    }
    const state = createProductionPublicationState(identity, phase, "publishing");
    if (reusableContractsPlan && priorPublicationState) {
      state.planHash = priorPublicationState.planHash;
      state.tiers.deps = {
        ...priorPublicationState.tiers.deps,
        state: "published",
        ms: 0,
        reason: "Reused identity- and source-verified Production Contracts publication"
      };
      state.tiers.graph = {
        ...priorPublicationState.tiers.graph,
        state: "published",
        ms: 0,
        reason: "Reused identity- and source-verified Production Contracts publication"
      };
      state.tiers.plan = {
        ...priorPublicationState.tiers.plan,
        state: "published",
        ms: 0,
        reason: "Reused identity- and source-verified Production Contracts publication"
      };
      state.timingsMs.deps = 0;
      state.timingsMs.plan = 0;
      state.timingsMs.pdc = 0;
    }
    writeProductionPublicationProgress(ionifyDir, state);
    logInfo(
      `[publish] Publishing ${targetLabel} (configHash=${configHash}, depsHash=${depsHash})`
    );
    let plan;
    let readinessPlanForIdentity;
    let serializedPlanHash = null;
    let commitResolutionProof;
    const federationExposeEntries = collectFederationExposeEntryPaths(config, rootDir);
    if (reusableContractsPlan && priorPublishedPlan) {
      readinessPlanForIdentity = JSON.parse(JSON.stringify(priorPublishedPlan));
      plan = JSON.parse(JSON.stringify(priorPublishedPlan));
      logInfo("[publish] Reusing source-verified Production Contracts for Production Artifacts");
    } else {
      if (phase === "B" && priorPublishedPlan) {
        logInfo(
          `[publish] Production Contracts reuse rejected (${priorPlanFreshness?.reason ?? "publication-tiers-incomplete"}); recomputing fail-closed`
        );
      }
      const depsStart = Date.now();
      const dependencyPreparation = await runBuildCommand({
        depsOnly: true,
        mode,
        publicationContracts: true
      });
      commitResolutionProof = dependencyPreparation?.commitResolutionProof;
      if (dependencyPreparation?.depsHash !== depsHash) {
        throw new Error(
          `[publish] Dependency preparation admitted depsHash=${dependencyPreparation?.depsHash ?? "none"}, but this Production Publishing identity names depsHash=${depsHash}; refusing to publish`
        );
      }
      state.tiers.deps = {
        state: "published",
        artifactCount: countManifestEntries(depsRoot),
        ms: Date.now() - depsStart
      };
      state.timingsMs.deps = state.tiers.deps.ms ?? 0;
      writeProductionPublicationProgress(ionifyDir, { ...state, updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
      const planStart = Date.now();
      if (dependencyPreparation?.canonicalPlan) {
        plan = JSON.parse(JSON.stringify(dependencyPreparation.canonicalPlan));
      } else {
        const buildEntries = Array.from(/* @__PURE__ */ new Set([...resolvedEntries.entries ?? [], ...federationExposeEntries]));
        plan = await generateBuildPlan(
          buildEntries.length > 0 ? buildEntries : void 0,
          rawVersionInputs,
          loadDepStopsFromManifest(depsRoot),
          collectConfiguredExternalSpecifiers(config),
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          // OB-35: the DPL generation the Planner measures (IONIFY_DEPS_ROOT, set by the depsOnly build).
          depsHash,
          // Fix 4 Q-ID (p1 C1): plan over the cold canonical records, not the dev-held shared graph.
          dependencyPreparation?.coldGraphRecords
        );
        if (dependencyPreparation?.derivation === "cold-canonical" && (dependencyPreparation.coldGraphRecords?.length ?? 0) > 0) {
          plan.derivation = "cold-canonical";
        }
        await prepareCanonicalProductionDependencyPlan({
          plan,
          rootDir,
          ionifyDir,
          depsRoot,
          depsHash,
          resolvedEntries: resolvedEntries.entries ?? [],
          allowedRoots: workspace.allowedRoots,
          casRoot,
          configHash,
          workspaceRoot: workspace.workspaceRoot,
          config,
          // Publish MUST prepare the plan identically to `ionify build`, or the
          // published plan (and its Tier-4 chunks) diverge from what build produces.
          vendorMaxBytes: productionChunkPolicy.vendorMaxBytes
        });
      }
      readinessPlanForIdentity = JSON.parse(JSON.stringify(plan));
      state.planHash = writeProductionPublicationPlan(
        ionifyDir,
        identity,
        readinessPlanForIdentity
      );
      serializedPlanHash = state.planHash;
      const planSummary2 = summarizePlanForPublication(plan);
      state.tiers.graph = {
        state: "published",
        artifactCount: planSummary2.modules,
        ms: Date.now() - planStart
      };
      state.tiers.plan = {
        state: "published",
        artifactCount: planSummary2.chunks,
        ms: state.tiers.graph.ms
      };
      state.timingsMs.plan = state.tiers.plan.ms ?? 0;
      state.timingsMs.pdc = 0;
    }
    const planSummary = summarizePlanForPublication(plan);
    state.tiers.transforms = { state: "publishing" };
    writeProductionPublicationProgress(ionifyDir, { ...state, updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
    const publishTransforms = () => publishProductionTransformCas({
      plan,
      casRoot,
      configHash,
      workspaceRoot: workspace.workspaceRoot,
      parserMode,
      defineConfig,
      cssOptions: config?.css,
      projectRoot: rootDir
    });
    let transformResult = await publishTransforms();
    if (transformResult.dplUnproven && transformResult.dplUnproven.length > 0) {
      const unproven2 = transformResult.dplUnproven;
      const releaseTermination = holdTermination(depsRoot);
      const repair = await repairDplGenerationForPublication(
        {
          ionifyDir,
          depsRoot,
          depsHash,
          rootDir,
          resolvedEntries: resolvedEntries.entries,
          allowedRoots: workspace.allowedRoots,
          config,
          casRoot,
          configHash,
          modules: unproven2
        },
        dplGenerationAdmissionAuthority
      ).finally(releaseTermination);
      logInfo(
        `[publish] DPL repair for Production Publishing: ${repair.status}` + (repair.status === "failed" ? ` (${repair.reason}: ${repair.detail})` : ` (modules=${unproven2.length}, republished=${repair.republished}, groups=${repair.groups}, mirrors=${repair.mirrors}, admitted=${repair.admitted ? 1 : 0})`)
      );
      if (repair.status === "failed") {
        throw new Error(
          `[publish] dpl-repair-${repair.reason}: ${unproven2.length} DPL module(s) of this publication could not be admitted (first: '${unproven2[0].id}'), and DPL's bounded repair failed: ${repair.detail}. ` + (repair.reason === "identity-changed" || repair.reason === "generation-moved" ? "The dependency inputs moved: no retry; the next publication or build recomputes them." : repair.reason === "generation-busy" ? "Another process holds the dependency generation: nothing was inspected or written; no retry in this run." : "Production Publishing published nothing.")
        );
      }
      if (repair.depsHash !== depsHash) {
        throw new Error(
          `[publish] dpl-repair-generation-moved: DPL repaired generation ${repair.depsHash}, but this publication names ${depsHash}; no retry.`
        );
      }
      transformResult = await publishTransforms();
      if (transformResult.dplUnproven && transformResult.dplUnproven.length > 0) {
        throw new Error(describeDplUnproven(transformResult.dplUnproven, casRoot, configHash, repair.status));
      }
    }
    let tier4ChunkManifestHash = null;
    state.tiers.transforms = {
      state: "published",
      artifactCount: transformResult.transformed + transformResult.defineDerived,
      ms: transformResult.ms,
      reason: `modules=${transformResult.modules}, hits=${transformResult.hits}, js=${transformResult.js}, css=${transformResult.css}`
    };
    state.timingsMs.transforms = transformResult.ms;
    if (phase === "B") {
      state.tiers.chunks = { state: "publishing" };
      state.tiers.compression = { state: "skipped", reason: "Compression artifact publication is not implemented yet" };
      writeProductionPublicationProgress(ionifyDir, { ...state, updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
      const minifyEnabled = optimization.minify;
      const federationExposeEntryIds = federationExposeEntries.map((entry) => toWsModuleId(entry, workspace.workspaceRoot)).filter((entryId) => typeof entryId === "string" && entryId.length > 0);
      const chunkResult = publishProductionChunkCas({
        plan,
        casRoot,
        configHash,
        nativeOptions: {
          minifier,
          minify: minifyEnabled,
          mangle: minifyEnabled,
          treeshake,
          scopeHoist,
          externalModules: collectNativeExternalModules(plan, collectConfiguredExternalSpecifiers(config)),
          federationExposeEntries: federationExposeEntryIds
        }
      });
      state.tiers.chunks = {
        state: "published",
        artifactCount: chunkResult.artifacts,
        byteCount: chunkResult.codeBytes + chunkResult.mapBytes,
        ms: chunkResult.ms,
        reason: `chunks=${chunkResult.chunks}, codeBytes=${chunkResult.codeBytes}, mapBytes=${chunkResult.mapBytes}`
      };
      tier4ChunkManifestHash = chunkResult.artifactManifestHash;
      state.timingsMs.chunks = chunkResult.ms;
    }
    recordPublishedPlanDepsBinding(readinessPlanForIdentity, depsRoot, workspace.workspaceRoot);
    state.state = "published";
    state.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    state.plannedDefineHash = plannedDefineHash;
    const committedPublication = writeProductionPublicationState(ionifyDir, state);
    if (committedPublication) commitResolutionProof?.(committedPublication.planHash, readinessPlanForIdentity);
    clearProductionPublicationProgress(ionifyDir);
    try {
      const readinessWrite = writeProductionPublicationReadinessRecord(
        ionifyDir,
        createPartialProductionReadinessRecord({
          producer: phase === "B" ? "publish-artifacts" : "publish-contracts",
          configHash,
          workspaceRoot: workspace.workspaceRoot,
          projectRoot: rootDir,
          depsHash,
          plan: readinessPlanForIdentity,
          tier4ChunkManifestHash,
          depsOptimizerOutputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION2,
          // L2-1A: `readinessPlanForIdentity` is a private clone, referenced only by its serializer and this record.
          committedPlanPublication: committedPublication && serializedPlanHash !== null && committedPublication.planHash === serializedPlanHash ? { plan: readinessPlanForIdentity, ...committedPublication } : null,
          planPublicationEvidence: [recordOnDisk]
        }),
        {
          producedTransformArtifacts: transformResult.transformed,
          // G1: the publication this run replaced, i.e. the plan the current dist may have been emitted from.
          priorPublication: priorPublicationState ? {
            planHash: priorPublicationState.planHash ?? null,
            planFileHash: priorPublicationState.planFileHash ?? null,
            plannedDefineHash: priorPublicationState.plannedDefineHash ?? null
          } : null
        }
      );
      if (readinessWrite === "verified-preserved") {
        logInfo("[PRA] Preserved exact deploy-ready proof; PAP published no dist mutation");
      }
    } catch (err) {
      logWarn(`[PRA] Skipped partial deploy-ready.v1 emit during publish: ${err instanceof Error ? err.message : String(err)}`);
    }
    if (committedPublication) {
      try {
        retireUnreferencedPublicationPlans(ionifyDir, [
          priorPublicationState?.planHash,
          readOutputBaseClaim(readProductionReadinessRecord(ionifyDir))?.publication.planHash
        ]);
      } catch (err) {
        logWarn(`[PAP] Skipped superseded plan envelope removal: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
    logInfo(
      `[publish] Published ${targetLabel} (${planSummary.entries} entries, ${planSummary.chunks} chunks, ${planSummary.modules} modules, transform artifacts=${transformResult.transformed}, hits=${transformResult.hits}${phase === "B" ? ", chunk artifacts=yes" : ""}); no build output written.`
    );
  } catch (err) {
    logError("ionify publish failed", err);
    throw err;
  } finally {
    if (previousNodeEnv === void 0) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = previousNodeEnv;
    if (previousMode === void 0) delete process.env.MODE;
    else process.env.MODE = previousMode;
    if (previousIonifyMode === void 0) delete process.env.IONIFY_MODE;
    else process.env.IONIFY_MODE = previousIonifyMode;
    if (previousConfigHash === void 0) delete process.env.IONIFY_CONFIG_HASH;
    else process.env.IONIFY_CONFIG_HASH = previousConfigHash;
    if (previousDepsHash === void 0) delete process.env.IONIFY_DEPS_HASH;
    else process.env.IONIFY_DEPS_HASH = previousDepsHash;
    if (previousVendorMaxChunkBytes === void 0) delete process.env.IONIFY_VENDOR_MAX_CHUNK_BYTES;
    else process.env.IONIFY_VENDOR_MAX_CHUNK_BYTES = previousVendorMaxChunkBytes;
  }
}
function resolvePublicationPhase(options) {
  if (options.contracts && options.artifacts) {
    throw new Error("Choose either `ionify publish --contracts` or `ionify publish --artifacts`, not both.");
  }
  if (options.artifacts) return "B";
  if (options.contracts) return "A";
  return normalizePublicationPhase(options.phase);
}
function normalizePublicationPhase(phase) {
  if (phase === void 0) return "A";
  const normalized = String(phase ?? "A").trim().toUpperCase();
  if (normalized === "A" || normalized === "CONTRACTS" || normalized === "PRODUCTION_CONTRACTS") return "A";
  if (normalized === "B" || normalized === "ARTIFACTS" || normalized === "PRODUCTION_ARTIFACTS") return "B";
  return null;
}
function countManifestEntries(depsRoot) {
  try {
    const manifest = JSON.parse(fs10.readFileSync(path8.join(depsRoot, "manifest.json"), "utf8"));
    return Object.keys(manifest?.entries ?? {}).length;
  } catch {
    return 0;
  }
}

// src/cli/commands/add.ts
init_esm_shims();
import fs11 from "fs";
import path9 from "path";

// src/cli/components/registry.ts
init_esm_shims();
function normalizeNewlines(value) {
  return value.replace(/\r\n/g, "\n");
}
var BUTTON_TSX = normalizeNewlines(`import * as React from "react";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary" | "ghost";
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "default", className = "", ...props }, ref) => {
    const base = "ionify-button";
    const v =
      variant === "secondary"
        ? "ionify-button--secondary"
        : variant === "ghost"
          ? "ionify-button--ghost"
          : "";
    const cn = [base, v, className].filter(Boolean).join(" ");
    return <button ref={ref} className={cn} {...props} />;
  },
);
Button.displayName = "Button";
`);
var BUTTON_JSX = normalizeNewlines(`import * as React from "react";

export const Button = React.forwardRef(function Button(
  { variant = "default", className = "", ...props },
  ref,
) {
  const base = "ionify-button";
  const v =
    variant === "secondary"
      ? "ionify-button--secondary"
      : variant === "ghost"
        ? "ionify-button--ghost"
        : "";
  const cn = [base, v, className].filter(Boolean).join(" ");
  return <button ref={ref} className={cn} {...props} />;
});
`);
var CARD_TSX = normalizeNewlines(`import * as React from "react";

export function Card({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={["ionify-card", className].filter(Boolean).join(" ")} {...props} />;
}

export function CardHeader({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={["ionify-card__header", className].filter(Boolean).join(" ")} {...props} />;
}

export function CardTitle({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={["ionify-card__title", className].filter(Boolean).join(" ")} {...props} />;
}

export function CardContent({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={["ionify-card__content", className].filter(Boolean).join(" ")} {...props} />;
}
`);
var CARD_JSX = normalizeNewlines(`import * as React from "react";

export function Card({ className = "", ...props }) {
  return <div className={["ionify-card", className].filter(Boolean).join(" ")} {...props} />;
}

export function CardHeader({ className = "", ...props }) {
  return <div className={["ionify-card__header", className].filter(Boolean).join(" ")} {...props} />;
}

export function CardTitle({ className = "", ...props }) {
  return <h3 className={["ionify-card__title", className].filter(Boolean).join(" ")} {...props} />;
}

export function CardContent({ className = "", ...props }) {
  return <div className={["ionify-card__content", className].filter(Boolean).join(" ")} {...props} />;
}
`);
var DIALOG_TSX = normalizeNewlines(`import * as React from "react";

type DialogContextValue = {
  open: boolean;
  setOpen(next: boolean): void;
};

const DialogContext = React.createContext<DialogContextValue | null>(null);

function useDialogContext(): DialogContextValue {
  const ctx = React.useContext(DialogContext);
  if (!ctx) throw new Error("Dialog components must be used inside <Dialog />");
  return ctx;
}

export function Dialog({
  open,
  onOpenChange,
  children,
}: {
  open: boolean;
  onOpenChange(next: boolean): void;
  children: React.ReactNode;
}) {
  const value = React.useMemo(
    () => ({ open, setOpen: onOpenChange }),
    [open, onOpenChange],
  );
  return <DialogContext.Provider value={value}>{children}</DialogContext.Provider>;
}

export function DialogTrigger({
  children,
}: {
  children: React.ReactElement;
}) {
  const { open, setOpen } = useDialogContext();
  return React.cloneElement(children, {
    onClick: (e: any) => {
      children.props.onClick?.(e);
      setOpen(!open);
    },
  });
}

export function DialogOverlay({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { open, setOpen } = useDialogContext();
  if (!open) return null;
  return (
    <div
      className={["ionify-dialog__overlay", className].filter(Boolean).join(" ")}
      onClick={() => setOpen(false)}
      {...props}
    />
  );
}

export function DialogContent({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { open } = useDialogContext();
  if (!open) return null;
  return <div className={["ionify-dialog__content", className].filter(Boolean).join(" ")} {...props} />;
}
`);
var DIALOG_JSX = normalizeNewlines(`import * as React from "react";

const DialogContext = React.createContext(null);

function useDialogContext() {
  const ctx = React.useContext(DialogContext);
  if (!ctx) throw new Error("Dialog components must be used inside <Dialog />");
  return ctx;
}

export function Dialog({ open, onOpenChange, children }) {
  const value = React.useMemo(
    () => ({ open, setOpen: onOpenChange }),
    [open, onOpenChange],
  );
  return <DialogContext.Provider value={value}>{children}</DialogContext.Provider>;
}

export function DialogTrigger({ children }) {
  const { open, setOpen } = useDialogContext();
  return React.cloneElement(children, {
    onClick: (e) => {
      children.props.onClick?.(e);
      setOpen(!open);
    },
  });
}

export function DialogOverlay({ className = "", ...props }) {
  const { open, setOpen } = useDialogContext();
  if (!open) return null;
  return (
    <div
      className={["ionify-dialog__overlay", className].filter(Boolean).join(" ")}
      onClick={() => setOpen(false)}
      {...props}
    />
  );
}

export function DialogContent({ className = "", ...props }) {
  const { open } = useDialogContext();
  if (!open) return null;
  return <div className={["ionify-dialog__content", className].filter(Boolean).join(" ")} {...props} />;
}
`);
var IONIFY_COMPONENTS = {
  button: {
    name: "button",
    description: "Basic <Button /> with variants (no external deps)",
    fileBase: "button",
    tsx: BUTTON_TSX,
    jsx: BUTTON_JSX
  },
  card: {
    name: "card",
    description: "Card primitives (<Card />, <CardHeader />, etc.)",
    fileBase: "card",
    tsx: CARD_TSX,
    jsx: CARD_JSX
  },
  dialog: {
    name: "dialog",
    description: "Lightweight dialog primitives (context-based, no external deps)",
    fileBase: "dialog",
    tsx: DIALOG_TSX,
    jsx: DIALOG_JSX
  }
};

// src/cli/commands/add.ts
function findProjectRoot(startDir) {
  let dir = path9.resolve(startDir);
  for (let i = 0; i < 15; i++) {
    const pkg = path9.join(dir, "package.json");
    if (fs11.existsSync(pkg) && fs11.statSync(pkg).isFile()) return dir;
    const parent = path9.dirname(dir);
    if (!parent || parent === dir) break;
    dir = parent;
  }
  return null;
}
function isTypeScriptProject(projectRoot) {
  const tsconfig = path9.join(projectRoot, "tsconfig.json");
  if (fs11.existsSync(tsconfig) && fs11.statSync(tsconfig).isFile()) return true;
  try {
    const pkg = JSON.parse(fs11.readFileSync(path9.join(projectRoot, "package.json"), "utf8"));
    const deps = { ...pkg?.dependencies ?? {}, ...pkg?.devDependencies ?? {} };
    return typeof deps.typescript === "string";
  } catch {
    return false;
  }
}
async function runAddCommand(componentName, options = {}) {
  const { list, force } = options;
  const templates = IONIFY_COMPONENTS;
  if (list || !componentName) {
    const names = Object.keys(templates).sort();
    logInfo(`Available components (${names.length}):`);
    for (const name of names) {
      const t = templates[name];
      console.log(`- ${t.name}: ${t.description}`);
    }
    if (!componentName) return;
  }
  const normalized = String(componentName ?? "").trim().toLowerCase();
  const template = templates[normalized];
  if (!template) {
    logError(`Unknown component '${componentName}'. Use 'ionify add --list' to see available components.`);
    process.exitCode = 1;
    return;
  }
  const projectRoot = findProjectRoot(process.cwd());
  if (!projectRoot) {
    logError("Could not find project root (package.json). Run this inside a project directory.");
    process.exitCode = 1;
    return;
  }
  const ts = isTypeScriptProject(projectRoot);
  const targetDir = path9.resolve(projectRoot, options.dir ?? "src/components/ui");
  const ext = ts ? "tsx" : "jsx";
  const outFile = path9.join(targetDir, `${template.fileBase}.${ext}`);
  fs11.mkdirSync(targetDir, { recursive: true });
  if (fs11.existsSync(outFile) && !force) {
    logError(`File already exists: ${outFile} (use --force to overwrite)`);
    process.exitCode = 1;
    return;
  }
  const code = ts ? template.tsx : template.jsx;
  fs11.writeFileSync(outFile, code, "utf8");
  logInfo(`Added ${template.name} \u2192 ${path9.relative(projectRoot, outFile)}`);
}

// src/cli/commands/push.ts
init_esm_shims();
import fs14 from "fs";
import path14 from "path";

// src/cli/utils/cloud-binding.ts
init_esm_shims();
import childProcess from "child_process";
import crypto3 from "crypto";
import fs12 from "fs";
import os2 from "os";
import path10 from "path";
var BINDINGS_FILE = path10.join(os2.homedir(), ".ionify", "bindings.json");
function normalizeProjectSlug(input) {
  const cleaned = input.trim().replace(/^@/, "").replace(/\//g, "-").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "").replace(/-{2,}/g, "-");
  return cleaned || "ionify-project";
}
function normalizeGitRemoteUrl(input) {
  let raw = input.trim();
  if (!raw) return "";
  raw = raw.replace(/\/+$/, "");
  const scpLike = raw.match(/^(?:([^@/:]+)@)?([^/:]+):(.+)$/);
  if (scpLike && !raw.includes("://")) {
    const host = scpLike[2].toLowerCase();
    const repoPath = normalizeRemotePath(scpLike[3]);
    return `https://${host}/${repoPath}`;
  }
  try {
    const url2 = new URL(raw);
    url2.username = "";
    url2.password = "";
    const host = url2.host.toLowerCase();
    const repoPath = normalizeRemotePath(url2.pathname);
    return `https://${host}/${repoPath}`;
  } catch {
    return normalizeRemotePath(raw).toLowerCase();
  }
}
function normalizeRemotePath(input) {
  return input.replace(/\\/g, "/").replace(/^\/+/, "").replace(/\/+$/, "").replace(/\.git$/i, "").replace(/\/{2,}/g, "/");
}
function computeFingerprintV1(parts) {
  const canonical = `ionify:fingerprint:v1
remote=${parts.normalizedRemote}
workspace=${parts.workspaceRelPath}
slug=${normalizeProjectSlug(parts.projectSlug)}
`;
  return crypto3.createHash("sha256").update(canonical).digest("hex");
}
function resolveBindingContext(workspace, opts = {}) {
  const git = readGitRepositoryInfo(workspace.projectRoot);
  const projectSlug = normalizeProjectSlug(opts.projectSlug ?? inferProjectSlug(workspace.projectRoot));
  const workspaceRelPath = normalizeWorkspaceRelPath(
    git?.repositoryRoot ? path10.relative(git.repositoryRoot, workspace.projectRoot) : workspace.projectRelPath
  );
  const normalizedRemote = git?.normalizedRemote ?? null;
  const fingerprint = normalizedRemote ? computeFingerprintV1({ normalizedRemote, workspaceRelPath, projectSlug }) : null;
  return {
    normalizedRemote,
    repositoryRoot: git?.repositoryRoot ?? null,
    workspaceRelPath,
    projectSlug,
    fingerprint,
    localPathHash: computeLocalPathHash(workspace.projectRoot)
  };
}
function bindProject(workspace, opts) {
  const context = resolveBindingContext(workspace, { projectSlug: opts.projectSlug });
  if (!context.normalizedRemote && !opts.allowLocal) {
    throw stacklessError(
      "bind: no git remote was found for this folder.\n  Ionify will not create a trusted binding automatically.\n  For local experiments, run `ionify bind --project <project-id> --allow-local`."
    );
  }
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const binding = {
    version: 1,
    projectId: opts.projectId,
    apiUrl: opts.apiUrl,
    projectSlug: context.projectSlug,
    bindingType: context.normalizedRemote ? "git_verified" : "local_unverified",
    fingerprint: context.fingerprint,
    normalizedRemote: context.normalizedRemote,
    workspaceRelPath: context.workspaceRelPath,
    localProjectRelPath: workspace.projectRelPath,
    localPathHash: context.localPathHash,
    createdAt: now,
    updatedAt: now
  };
  writeProjectBinding(binding);
  return binding;
}
function resolveProjectBinding(workspace) {
  const bindings = readBindingsFile()?.bindings ?? [];
  if (bindings.length === 0) return null;
  for (const entry of bindings) {
    if (entry.bindingType !== "git_verified") continue;
    const context2 = resolveBindingContext(workspace, { projectSlug: entry.projectSlug });
    if (context2.fingerprint && entry.fingerprint === context2.fingerprint) {
      return { binding: entry, context: context2 };
    }
  }
  const context = resolveBindingContext(workspace);
  const localMatch = bindings.find((entry) => entry.localPathHash === context.localPathHash);
  if (localMatch) {
    return {
      binding: localMatch,
      context: resolveBindingContext(workspace, { projectSlug: localMatch.projectSlug })
    };
  }
  return null;
}
function assertValidProjectBinding(resolved, command, expectedProjectId) {
  if (!resolved) {
    throw stacklessError(
      `${command}: this folder is not bound to an Ionify Cloud project.
  Run \`ionify bind --project <project-id>\` from the project root.
  For local experiments without a git remote, use \`--allow-local\` explicitly.`
    );
  }
  const { binding, context } = resolved;
  if (expectedProjectId && expectedProjectId !== binding.projectId) {
    throw stacklessError(
      `${command}: cloud.projectId does not match this folder's binding.
  binding project : ${binding.projectId}
  config project  : ${expectedProjectId}
  Re-bind this folder or update the config before pushing.`
    );
  }
  if (binding.bindingType === "local_unverified" && binding.localPathHash !== context.localPathHash) {
    throw stacklessError(
      `${command}: the saved local binding is invalid for this folder.
  Local unverified bindings are path-scoped and must be recreated after moving a project.`
    );
  }
  return binding;
}
function bindingWarning(resolved) {
  const { binding, context } = resolved;
  if (binding.bindingType === "git_verified" && context.fingerprint && binding.fingerprint !== context.fingerprint) {
    return "[cloud] Fingerprint V1 changed for this bound folder. Continuing because authorization is token/RBAC/project-binding based; audit metadata will be sent.";
  }
  if (binding.bindingType === "local_unverified") {
    return "[cloud] local_unverified project binding in use. Allowed for local experiments; do not use this binding for CI/team workflows.";
  }
  return null;
}
function writeProjectBinding(binding) {
  const dir = path10.dirname(BINDINGS_FILE);
  fs12.mkdirSync(dir, { recursive: true });
  const existing = readBindingsFile()?.bindings ?? [];
  const next = existing.filter((entry) => {
    if (binding.bindingType === "git_verified" && entry.fingerprint === binding.fingerprint) return false;
    if (entry.localPathHash === binding.localPathHash) return false;
    return true;
  });
  next.push(binding);
  fs12.writeFileSync(
    BINDINGS_FILE,
    JSON.stringify({ bindings: next }, null, 2) + "\n",
    { encoding: "utf8", mode: 384 }
  );
}
function readBindingsFile() {
  if (!fs12.existsSync(BINDINGS_FILE)) return null;
  try {
    const raw = fs12.readFileSync(BINDINGS_FILE, "utf8");
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
function readGitRepositoryInfo(startDir) {
  const repositoryRoot = execGit(startDir, ["rev-parse", "--show-toplevel"]);
  if (!repositoryRoot) return null;
  const remote = execGit(repositoryRoot, ["config", "--get", "remote.origin.url"]);
  return {
    repositoryRoot: path10.resolve(repositoryRoot),
    normalizedRemote: remote ? normalizeGitRemoteUrl(remote) : null
  };
}
function execGit(cwd, args) {
  try {
    return childProcess.execFileSync("git", args, {
      cwd,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    }).trim() || null;
  } catch {
    return null;
  }
}
function inferProjectSlug(projectRoot) {
  const pkgPath = path10.join(projectRoot, "package.json");
  try {
    const pkg = JSON.parse(fs12.readFileSync(pkgPath, "utf8"));
    if (typeof pkg.name === "string" && pkg.name.trim()) return pkg.name;
  } catch {
  }
  return path10.basename(projectRoot);
}
function normalizeWorkspaceRelPath(input) {
  const normalized = input.split(path10.sep).join("/").replace(/^\.\/?$/, "");
  return normalized && normalized !== "." ? normalized : "root";
}
function computeLocalPathHash(projectRoot) {
  return crypto3.createHash("sha256").update(`ionify:local-binding:v1:${path10.resolve(projectRoot)}`).digest("hex");
}
function stacklessError(message) {
  const error = new Error(message);
  error.stack = void 0;
  return error;
}

// src/cli/utils/cloud-client.ts
init_esm_shims();
import { createRequire as createRequire2 } from "module";
import { URL as URL2 } from "url";
import crypto4 from "crypto";
var DEFAULT_LIMITS = {
  idleTimeoutMs: 3e4,
  attemptTimeoutMs: 10 * 6e4,
  retryBaseDelayMs: 250
};
var MAX_TRANSIENT_ATTEMPTS = 4;
var MAX_TIMEOUT_ATTEMPTS = 2;
var TRANSIENT_STATUS = /* @__PURE__ */ new Set([408, 423, 429, 503]);
var TRANSIENT_CONNECTION_CODES = /* @__PURE__ */ new Set(["ECONNRESET", "EPIPE", "ECONNABORTED"]);
var CloudApiError = class extends Error {
  constructor(statusCode, body, message, parsedBody = parseCloudApiErrorBody(body)) {
    super(message);
    this.statusCode = statusCode;
    this.body = body;
    this.parsedBody = parsedBody;
    this.name = "CloudApiError";
  }
};
function parseCloudApiErrorBody(body) {
  try {
    const parsed = JSON.parse(body);
    if (!parsed || typeof parsed !== "object") return {};
    const record = parsed;
    return {
      error: typeof record.error === "string" ? record.error : void 0,
      message: typeof record.message === "string" ? record.message : void 0,
      limit_kind: typeof record.limit_kind === "string" ? record.limit_kind : void 0,
      scope: typeof record.scope === "string" ? record.scope : void 0,
      current_value: typeof record.current_value === "number" ? record.current_value : void 0,
      limit_value: typeof record.limit_value === "number" ? record.limit_value : void 0,
      retry_after_secs: typeof record.retry_after_secs === "number" ? record.retry_after_secs : void 0,
      retryable: typeof record.retryable === "boolean" ? record.retryable : void 0
    };
  } catch {
    return {};
  }
}
var CloudUnreachableError = class extends Error {
  constructor(cause) {
    super(
      `Cloud unreachable: ${cause instanceof Error ? cause.message : String(cause)}`
    );
    this.name = "CloudUnreachableError";
    if (cause instanceof Error) this.cause = cause;
  }
};
var CloudIntegrityError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "CloudIntegrityError";
  }
};
var CloudTimeoutError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "CloudTimeoutError";
  }
};
var CloudClient = class {
  baseUrl;
  token;
  projectId;
  binding;
  intent;
  limits;
  constructor(opts) {
    this.baseUrl = opts.apiUrl.replace(/\/$/, "");
    this.token = opts.token;
    this.projectId = opts.projectId;
    this.binding = opts.binding ?? null;
    this.intent = opts.intent ?? "read";
    this.limits = { ...DEFAULT_LIMITS, ...opts.limits };
  }
  // ── CDC (Tier-2) ─────────────────────────────────────────────────────────
  async createSession(depsHash, optimizerVersion, nodeEnv) {
    const body = JSON.stringify({
      deps_hash: depsHash,
      optimizer_version: optimizerVersion,
      node_env: nodeEnv
    });
    const res = await this._request(
      "POST",
      `/v1/deps-cache/sessions?project_id=${this.projectId}`,
      body,
      { "Content-Type": "application/json" }
    );
    return res.json;
  }
  async uploadArtifact(sessionId, artifactType, cacheKey, bytes, contentHash) {
    const resolvedContentHash = contentHash ?? computeContentHash(bytes);
    const encodedKey = encodeURIComponent(cacheKey);
    const res = await this._request(
      "PUT",
      `/v1/deps-cache/sessions/${encodeURIComponent(sessionId)}/artifacts/${artifactType}/${encodedKey}?project_id=${this.projectId}`,
      bytes,
      {
        "Content-Type": "application/octet-stream",
        "x-content-hash": resolvedContentHash
      }
    );
    return res.json;
  }
  async attachArtifact(sessionId, artifactType, cacheKey, contentHash) {
    const encodedKey = encodeURIComponent(cacheKey);
    const res = await this._request(
      "POST",
      `/v1/deps-cache/sessions/${encodeURIComponent(sessionId)}/artifact-links/${artifactType}/${encodedKey}?project_id=${this.projectId}`,
      JSON.stringify({ content_hash: contentHash }),
      { "Content-Type": "application/json" }
    );
    return res.json;
  }
  async completeSession(sessionId) {
    const res = await this._request(
      "POST",
      `/v1/deps-cache/sessions/${encodeURIComponent(sessionId)}/complete?project_id=${this.projectId}`,
      "",
      {}
    );
    return res.json;
  }
  /**
   * Look up a committed CDC session. Returns null if none exists (cache miss).
   * This is the hydration entry point.
   */
  async lookupSession(depsHash, optimizerVersion, nodeEnv) {
    const qs = new URLSearchParams({
      project_id: this.projectId,
      deps_hash: depsHash,
      optimizer_version: optimizerVersion,
      node_env: nodeEnv
    });
    try {
      const res = await this._request(
        "GET",
        `/v1/deps-cache/sessions?${qs}`,
        null,
        this.writeProbeHeaders()
      );
      return res.json;
    } catch (err) {
      if (err instanceof CloudApiError && err.statusCode === 404) return null;
      throw err;
    }
  }
  /**
   * Download one artifact. The bytes are returned only when their SHA-256 equals the `x-content-hash` of the
   * answer (no header: refused) and, when the lookup named one, `expectedHash`.
   */
  async downloadArtifact(sessionId, artifactType, cacheKey, expectedHash) {
    const encodedKey = encodeURIComponent(cacheKey);
    const res = await this._request(
      "GET",
      `/v1/deps-cache/sessions/${encodeURIComponent(sessionId)}/artifacts/${encodeURIComponent(artifactType)}/${encodedKey}?project_id=${this.projectId}`,
      null,
      {}
    );
    const header = res.headers?.["x-content-hash"];
    const declared = Array.isArray(header) ? header[0] : header;
    if (!declared) throw new CloudIntegrityError(`${cacheKey}: the answer has no x-content-hash; the bytes were refused.`);
    assertContentHash(cacheKey, res.raw, declared);
    if (expectedHash !== void 0) assertContentHash(cacheKey, res.raw, expectedHash);
    return res.raw;
  }
  async putBlob(bytes) {
    const res = await this._request(
      "POST",
      `/v1/blobs?project_id=${this.projectId}`,
      bytes,
      { "Content-Type": "application/octet-stream" }
    );
    const raw = res.json;
    return { blob_hash: raw.hash, size_bytes: raw.size_bytes };
  }
  async getNamespace(scope, name) {
    const res = await this._request(
      "GET",
      `/v1/namespaces/${encodeURIComponent(scope)}/${encodeURIComponent(name)}?project_id=${this.projectId}`,
      null,
      this.writeProbeHeaders()
    );
    const raw = res.json;
    return { version: raw.version, etag: raw.etag, current_manifest_hash: raw.current_manifest_hash };
  }
  /**
   * Create a namespace. Used by push when the target namespace does not exist
   * yet (first push for a project). Cloud API requires the namespace to exist
   * before `publishManifest` will accept entries.
   */
  async createNamespace(scope, name) {
    const body = JSON.stringify({
      project_id: this.projectId,
      scope,
      name
    });
    const res = await this._request(
      "POST",
      `/v1/namespaces`,
      body,
      { "Content-Type": "application/json" }
    );
    const raw = res.json;
    return { version: raw.version, etag: raw.etag, current_manifest_hash: raw.current_manifest_hash };
  }
  /** Download one blob; `hash` is the SHA-256 of its bytes, and only those bytes are returned. */
  async getBlobBytes(hash) {
    if (!isContentHash(hash)) throw new CloudIntegrityError("The blob hash is not a SHA-256 value; nothing was requested.");
    const res = await this._request(
      "GET",
      `/v1/blobs/${hash}/bytes?project_id=${this.projectId}`,
      null,
      {}
    );
    assertContentHash(`blob ${hash.slice(0, 12)}`, res.raw, hash);
    return res.raw;
  }
  async publishManifest(req) {
    const body = JSON.stringify({
      project_id: this.projectId,
      scope: req.scope,
      name: req.name,
      expected_namespace_version: req.expected_namespace_version,
      entries: req.entries
    });
    const res = await this._request(
      "POST",
      `/v1/manifests?project_id=${this.projectId}`,
      body,
      { "Content-Type": "application/json" }
    );
    return res.json;
  }
  async getManifest(manifestHash) {
    const res = await this._request(
      "GET",
      `/v1/manifests/${encodeURIComponent(manifestHash)}?project_id=${this.projectId}`,
      null,
      {}
    );
    const raw = res.json;
    return { manifest_hash: raw.manifest_hash, entries: raw.entries, version: raw.version };
  }
  async getUsage() {
    const res = await this._request(
      "GET",
      `/v1/usage?project_id=${this.projectId}`,
      null,
      {}
    );
    return res.json;
  }
  // ── Internal HTTP ─────────────────────────────────────────────────────────
  async _request(method, urlPath, body, extraHeaders) {
    const fullUrl = new URL2(this.baseUrl + urlPath);
    const bodyBuf = body === null ? null : typeof body === "string" ? Buffer.from(body, "utf8") : body;
    const headers = {
      Authorization: `Bearer ${this.token}`,
      Accept: "application/json",
      ...extraHeaders
    };
    if (this.binding) {
      headers["x-ionify-binding-type"] = this.binding.bindingType;
      headers["x-ionify-project-slug"] = this.binding.projectSlug;
      if (this.binding.normalizedRemote) {
        headers["x-ionify-normalized-remote"] = this.binding.normalizedRemote;
      }
      if (this.binding.workspaceRelPath) {
        headers["x-ionify-workspace-rel-path"] = this.binding.workspaceRelPath;
      }
      if (this.binding.localProjectRelPath) {
        headers["x-ionify-local-project-rel-path"] = this.binding.localProjectRelPath;
      }
      if (this.binding.fingerprint) {
        headers["x-ionify-fingerprint-v1"] = this.binding.fingerprint;
      }
    }
    if (bodyBuf !== null) {
      headers["Content-Length"] = String(bodyBuf.length);
    }
    const maxAttempts = 8;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      let answer;
      try {
        answer = await this.sendOnce(method, fullUrl, headers, bodyBuf);
      } catch (err) {
        const limit = err instanceof CloudTimeoutError ? MAX_TIMEOUT_ATTEMPTS : TRANSIENT_CONNECTION_CODES.has(String(err?.code)) ? MAX_TRANSIENT_ATTEMPTS : 1;
        if (attempt >= limit) throw new CloudUnreachableError(err);
        await sleep(this.limits.retryBaseDelayMs * 2 ** (attempt - 1));
        continue;
      }
      const { statusCode, raw } = answer;
      const text = raw.toString("utf8");
      if (statusCode < 200 || statusCode >= 300) {
        const parsedBody = parseCloudApiErrorBody(text);
        if (shouldRetryCloudRateLimit(statusCode, parsedBody, attempt, maxAttempts)) {
          await sleep((parsedBody.retry_after_secs ?? 1) * 1e3);
          continue;
        }
        const delay = transientRetryDelayMs(answer, parsedBody, attempt, this.limits.retryBaseDelayMs);
        if (delay !== null) {
          await sleep(delay);
          continue;
        }
        const cloudMessage = parsedBody.message ?? text.slice(0, 200);
        throw new CloudApiError(
          statusCode,
          text,
          `Cloud API ${method} ${urlPath} returned ${statusCode}: ${cloudMessage}`,
          parsedBody
        );
      }
      let json = null;
      try {
        if (text.trim().length > 0) json = JSON.parse(text);
      } catch {
      }
      return { json, raw, headers: answer.headers };
    }
    throw new CloudUnreachableError(new Error(`Cloud API ${method} ${urlPath} exhausted retry attempts`));
  }
  /** One attempt: a whole answer, or an error (a cut-off answer is an error, never shorter bytes). */
  sendOnce(method, url2, headers, body) {
    return new Promise((resolve, reject) => {
      const builtinRequire = createRequire2(import.meta.url);
      const transport = url2.protocol === "https:" ? builtinRequire("https") : builtinRequire("http");
      const chunks = [];
      let settled = false;
      const settle = (action) => {
        if (settled) return;
        settled = true;
        clearTimeout(deadline);
        action();
      };
      const req = transport.request(
        {
          hostname: url2.hostname,
          port: url2.port || (url2.protocol === "https:" ? 443 : 80),
          path: url2.pathname + url2.search,
          method,
          headers
        },
        (res) => {
          const cutOff = () => {
            const err = new Error("the answer was cut off");
            err.code = "ECONNRESET";
            settle(() => reject(err));
          };
          res.on("data", (chunk) => chunks.push(chunk));
          res.on("end", () => {
            if (!res.complete) return cutOff();
            settle(() => resolve({ statusCode: res.statusCode ?? 0, headers: res.headers, raw: Buffer.concat(chunks) }));
          });
          res.on("aborted", cutOff);
          res.on("error", (err) => settle(() => reject(err)));
        }
      );
      const expire = (message) => {
        const err = new CloudTimeoutError(message);
        settle(() => reject(err));
        req.destroy(err);
      };
      const { idleTimeoutMs, attemptTimeoutMs } = this.limits;
      const deadline = setTimeout(() => expire(`no complete answer within ${attemptTimeoutMs} ms`), attemptTimeoutMs);
      req.setTimeout(idleTimeoutMs, () => expire(`no answer within ${idleTimeoutMs} ms`));
      req.on("error", (err) => settle(() => reject(err)));
      if (body !== null) req.write(body);
      req.end();
    });
  }
  writeProbeHeaders() {
    if (this.intent !== "write") return {};
    return { "x-ionify-quota-intent": "write-probe" };
  }
};
function isContentHash(value) {
  return typeof value === "string" && /^[0-9a-f]{64}$/.test(value);
}
function assertContentHash(what, bytes, expected) {
  if (!isContentHash(expected)) throw new CloudIntegrityError(`${what}: the declared hash is not a SHA-256 value.`);
  const actual = computeContentHash(bytes);
  if (actual !== expected) {
    throw new CloudIntegrityError(
      `${what}: the bytes do not match their hash (expected ${expected.slice(0, 12)}, received ${actual.slice(0, 12)}).`
    );
  }
}
function transientRetryDelayMs(answer, body, attempt, baseDelayMs) {
  if (!TRANSIENT_STATUS.has(answer.statusCode) || attempt >= MAX_TRANSIENT_ATTEMPTS) return null;
  if (body.retryable === false) return null;
  if (answer.statusCode === 429 && body.retryable !== true) return null;
  const header = Number(answer.headers["retry-after"]);
  const seconds = body.retry_after_secs ?? (Number.isFinite(header) && header > 0 ? header : void 0);
  if (seconds === void 0) return baseDelayMs * 2 ** (attempt - 1);
  return seconds <= 30 ? Math.max(0, seconds) * 1e3 : null;
}
function computeContentHash(bytes) {
  return crypto4.createHash("sha256").update(bytes).digest("hex");
}
function shouldRetryCloudRateLimit(statusCode, body, attempt, maxAttempts) {
  return statusCode === 429 && body.retryable === true && typeof body.retry_after_secs === "number" && body.retry_after_secs > 0 && body.retry_after_secs <= 30 && attempt < maxAttempts;
}
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// src/cli/utils/cloud-endpoint.ts
init_esm_shims();
var DEFAULT_CLOUD_API_URL = "https://api.ionify.cloud";
function resolveCloudApiUrl(command, sources) {
  const chosen = clean(sources.explicit) ?? clean(sources.binding) ?? clean(sources.profile);
  if (chosen) return chosen;
  const repository = clean(sources.repository);
  if (repository && repository !== DEFAULT_CLOUD_API_URL) {
    const error = new Error(
      `${command}: this project's config names its own Cloud address (${repository}), and you have not approved it.
  Your Cloud token was not sent.
  If you trust this address, run \`ionify login --api ${repository}\` and retry.
  Otherwise remove cloud.apiUrl from the project's config.`
    );
    error.stack = error.message;
    throw error;
  }
  return DEFAULT_CLOUD_API_URL;
}
function clean(value) {
  const trimmed = value?.trim().replace(/\/+$/, "");
  return trimmed ? trimmed : null;
}

// src/cli/utils/cloud-snapshot.ts
init_esm_shims();
import fs13 from "fs";
import path11 from "path";
import { randomBytes as randomBytes2 } from "crypto";
var DEPS_MANIFEST_FILE = "manifest.json";
var PACK_INDEX_FILE = "vendor-pack.v2.index.json";
function classifyArtifact(filename) {
  if (filename === DEPS_MANIFEST_FILE) return "manifest";
  if (filename === PACK_INDEX_FILE) return "pack_index";
  if (!filename.endsWith(".js")) return null;
  if (filename.startsWith("shared.") || filename.startsWith("vendor-core.")) return "shared_chunk";
  if (filename.startsWith("vendor-pack.")) return "vendor_pack";
  return "dep_wrapper";
}
function isSafeFileName(name) {
  return name.length > 0 && Buffer.byteLength(name, "utf8") <= 255 && !name.startsWith(".") && // eslint-disable-next-line no-control-regex
  !/[\u0000-\u001f\u007f/\\:*?"<>|]/.test(name);
}
function localFileNameOfCacheKey(cacheKey, expected) {
  const prefix = `${expected.depsHash}:${expected.optimizerVersion}:${expected.artifactType}:`;
  if (!cacheKey.startsWith(prefix)) throw new Error(`cache key ${JSON.stringify(cacheKey)} is not of this snapshot`);
  const name = cacheKey.slice(prefix.length);
  if (!isSafeFileName(name)) throw new Error(`cache key ${JSON.stringify(cacheKey)} does not name one safe file`);
  if (classifyArtifact(name) !== expected.artifactType) {
    throw new Error(`file ${JSON.stringify(name)} is not a ${expected.artifactType}`);
  }
  return name;
}
function filesRequiredByGeneration(root) {
  const required = /* @__PURE__ */ new Set([DEPS_MANIFEST_FILE]);
  const add = (name) => {
    if (typeof name !== "string" || !name.endsWith(".js")) return;
    if (!isSafeFileName(name)) throw new Error(`the manifest names ${JSON.stringify(name)}, which is not one safe file name`);
    required.add(name);
  };
  const manifest = parseDepsManifest(fs13.readFileSync(path11.join(root, DEPS_MANIFEST_FILE), "utf8"));
  const seenLists = /* @__PURE__ */ new Set();
  for (const entry of Object.values(manifest?.entries ?? {})) {
    add(entry?.outFile ?? entry?.out_file);
    for (const list of [entry?.sharedImports, entry?.chunkFiles]) {
      if (!Array.isArray(list) || seenLists.has(list)) continue;
      seenLists.add(list);
      for (const name of list) add(name);
    }
  }
  const packIndexPath = path11.join(root, PACK_INDEX_FILE);
  if (fs13.existsSync(packIndexPath)) {
    required.add(PACK_INDEX_FILE);
    const index = JSON.parse(fs13.readFileSync(packIndexPath, "utf8"));
    for (const [pack, shared] of Object.entries(index?.packFileToSharedFile ?? {})) {
      add(pack);
      add(shared);
    }
    for (const chunks of Object.values(index?.packFileToChunkFiles ?? {})) {
      if (Array.isArray(chunks)) for (const name of chunks) add(name);
    }
  }
  return required;
}
function missingGenerationFiles(root, required) {
  return [...required].filter((name) => !isRegularFile(path11.join(root, name))).sort();
}
function generationIsVerified(depsRoot) {
  if (!fs13.existsSync(path11.join(depsRoot, ".verified"))) return false;
  try {
    return native?.depsVerifiedGenerationCurrent?.(depsRoot) === true;
  } catch {
    return false;
  }
}
function createStagingRoot(depsRoot) {
  const parent = path11.join(path11.dirname(path11.dirname(depsRoot)), "cloud-staging");
  fs13.mkdirSync(parent, { recursive: true });
  const oldest = Date.now() - 24 * 60 * 60 * 1e3;
  for (const name of fs13.readdirSync(parent)) {
    const left = path11.join(parent, name);
    try {
      if (fs13.statSync(left).mtimeMs < oldest) fs13.rmSync(left, { recursive: true, force: true });
    } catch {
    }
  }
  const staging = path11.join(parent, `${path11.basename(depsRoot)}-${process.pid}-${randomBytes2(6).toString("hex")}`);
  fs13.mkdirSync(staging);
  return staging;
}
function stageFile(staging, name, bytes) {
  const target = path11.join(staging, name);
  if (!isSafeFileName(name) || path11.dirname(target) !== path11.resolve(staging)) {
    throw new Error(`refusing to write ${JSON.stringify(name)} outside the download folder`);
  }
  fs13.writeFileSync(target, bytes, { flag: "wx" });
}
function generationIsOfProject(root, project) {
  const manifest = parseDepsManifest(fs13.readFileSync(path11.join(root, DEPS_MANIFEST_FILE), "utf8"));
  const real = (dir) => fs13.existsSync(dir) ? fs13.realpathSync(dir) : path11.resolve(dir);
  const workspaceRoot = real(project.workspaceRoot);
  const projectRoot = real(project.projectRoot);
  const holds = (dir, file) => file === dir || file.startsWith(dir + path11.sep);
  let named = 0;
  let resolved = 0;
  for (const [key, entry] of Object.entries(manifest?.entries ?? {})) {
    const file = typeof entry?.entryPath === "string" ? entry.entryPath : key;
    if (!path11.isAbsolute(file) || path11.resolve(file) !== file || !holds(workspaceRoot, file)) return false;
    named++;
    const at = file.indexOf(`${path11.sep}node_modules${path11.sep}`);
    if (at >= 0 && holds(file.slice(0, at), projectRoot)) resolved++;
  }
  return named === 0 || resolved > 0;
}
function publishStagedGeneration(staging, depsRoot, project) {
  const required = filesRequiredByGeneration(staging);
  const missing = missingGenerationFiles(staging, required);
  if (missing.length > 0) {
    throw new Error(`the snapshot lacks ${missing.length} file(s) its manifest names (first: ${missing[0]})`);
  }
  if (!generationIsOfProject(staging, project)) {
    throw new Error(
      "it was made in a folder with another path. A dependency snapshot can be used only where the project has the same path as where it was pushed"
    );
  }
  const names = [];
  let ignored = 0;
  for (const name of fs13.readdirSync(staging).sort()) {
    if (required.has(name)) {
      names.push(name);
      continue;
    }
    fs13.rmSync(path11.join(staging, name), { recursive: true });
    ignored++;
  }
  fs13.mkdirSync(path11.dirname(depsRoot), { recursive: true });
  if (!fs13.existsSync(depsRoot)) {
    try {
      fs13.renameSync(staging, depsRoot);
      return { added: names.length, kept: 0, ignored };
    } catch (err) {
      if (!["EEXIST", "ENOTEMPTY", "EXDEV", "EPERM"].includes(String(err.code))) throw err;
    }
  }
  const created = !fs13.existsSync(depsRoot);
  if (created) fs13.mkdirSync(depsRoot);
  const fresh = [];
  let kept = 0;
  for (const name of names) {
    const target = path11.join(depsRoot, name);
    if (!fs13.existsSync(target)) fresh.push(name);
    else if (sameFile(path11.join(staging, name), target)) kept++;
    else throw new Error(`local file ${name} differs from the snapshot; the local files were kept`);
  }
  fresh.sort((a, b) => Number(a === DEPS_MANIFEST_FILE) - Number(b === DEPS_MANIFEST_FILE));
  const added = [];
  try {
    for (const name of fresh) {
      addWithoutReplacing(path11.join(staging, name), path11.join(depsRoot, name));
      added.push(name);
    }
  } catch (err) {
    for (const name of added) fs13.rmSync(path11.join(depsRoot, name), { force: true });
    if (created) {
      try {
        fs13.rmdirSync(depsRoot);
      } catch {
      }
    }
    throw err;
  }
  return { added: added.length, kept, ignored };
}
function addWithoutReplacing(from, to) {
  try {
    fs13.linkSync(from, to);
  } catch (err) {
    if (err.code === "EEXIST") throw err;
    fs13.copyFileSync(from, to, fs13.constants.COPYFILE_EXCL);
  }
}
function sameFile(a, b) {
  if (!isRegularFile(b) || fs13.statSync(a).size !== fs13.statSync(b).size) return false;
  return computeContentHash(fs13.readFileSync(a)) === computeContentHash(fs13.readFileSync(b));
}
function isRegularFile(file) {
  try {
    return fs13.lstatSync(file).isFile();
  } catch {
    return false;
  }
}

// src/cli/utils/cloud-tier1.ts
init_esm_shims();
import path12 from "path";
function tier1ArtifactFileName(moduleId) {
  if (!isCssLikePath(moduleId)) return "transformed.js";
  return isCssModuleLikePath(moduleId) || cssImportMode(moduleId) === "module" ? null : "transformed.css";
}
async function resolveTier1Namespace(args) {
  if (args.explicitNamespace) return { name: args.explicitNamespace, source: "option" };
  if (args.fixedConfigNamespace) return { name: args.fixedConfigNamespace, source: "config" };
  const branch = await resolveGitBranch();
  if (branch) return { name: branch, source: "branch" };
  const folder = path12.basename(args.rootDir).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return folder ? { name: folder, source: "folder" } : null;
}
async function resolveGitBranch() {
  try {
    const { execSync } = await import("child_process");
    const branch = execSync("git rev-parse --abbrev-ref HEAD", {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    }).trim();
    return !branch || branch === "HEAD" ? null : branch;
  } catch {
    return null;
  }
}

// src/cli/utils/cloud-errors.ts
init_esm_shims();
function isCloudQuotaError(error) {
  return error instanceof CloudApiError && error.statusCode === 429;
}
function quotaDetails(error) {
  const body = error.parsedBody;
  const message = body.message ?? error.body;
  const kind = inferQuotaKind(body.limit_kind, message);
  const usage = formatQuotaUsage(body.current_value, body.limit_value) ?? inferQuotaUsage(message);
  const retry = body.retry_after_secs && body.retry_after_secs > 0 ? `${body.retry_after_secs}s` : extractRetryHint(message);
  return {
    kind,
    scope: body.scope === "workspace" ? "Workspace" : "Project",
    reason: formatQuotaReason(kind, message),
    usage,
    retry,
    retryable: body.retryable === true
  };
}
function formatCloudQuotaError(command, action, error) {
  const details = quotaDetails(error);
  return `${command} stopped: Ionify Cloud limit reached.
  Action : ${action}
  Scope  : ${details.scope} quota shared by the owner and members
  Limit  : ${details.reason}
` + (details.usage ? `  Usage  : ${details.usage}
` : "") + (details.retry ? `  Retry  : wait about ${details.retry}, then retry the command.
` : "  Retry  : this limit does not reset in seconds; free usage or change the workspace plan.\n") + "  Billing: open Usage & billing to see storage, reads, writes, and member limits.";
}
function formatCloudAuthError(command) {
  return `${command} failed: the saved Ionify Cloud session is not authorized.
  Run \`ionify login\`, then retry \`${command}\` for this project.`;
}
function inferQuotaKind(limitKind, message) {
  if (isKnownQuotaKind(limitKind)) return limitKind;
  if (/blob_write rate limit exceeded|source\/blob upload burst/i.test(message)) return "blob_write_rate";
  if (/meta_write rate limit exceeded|metadata write burst/i.test(message)) return "meta_write_rate";
  if (/monthly write limit exceeded/i.test(message)) return "monthly_write_ops";
  if (/monthly read limit exceeded/i.test(message)) return "monthly_read_ops";
  if (/storage limit/i.test(message)) return "storage";
  if (/member limit/i.test(message)) return "member_count";
  return "unknown";
}
function isKnownQuotaKind(value) {
  return value === "storage" || value === "monthly_write_ops" || value === "monthly_read_ops" || value === "blob_write_rate" || value === "meta_write_rate" || value === "member_count";
}
function formatQuotaReason(kind, message) {
  if (kind === "blob_write_rate") {
    return "source/blob upload burst rate exceeded (per-minute writes), not storage.";
  }
  if (kind === "meta_write_rate") return "metadata write burst rate exceeded (per-minute metadata ops).";
  if (kind === "monthly_write_ops") return "monthly write quota exceeded.";
  if (kind === "monthly_read_ops") return "monthly read quota exceeded.";
  if (kind === "storage") return "artifact storage quota exceeded.";
  if (kind === "member_count") return "workspace member limit exceeded.";
  return message.replace(/^quota exceeded:\s*/i, "").trim() || "plan quota exceeded.";
}
function formatQuotaUsage(current, limit) {
  if (typeof current !== "number" || typeof limit !== "number") return null;
  return `${current.toLocaleString()} / ${limit.toLocaleString()}`;
}
function inferQuotaUsage(message) {
  const match = message.match(/\((\d[\d,]*)\s*\/\s*(\d[\d,]*)\s+(?:rolling\s+30d\s+)?(?:read|write)?\s*ops?\)/i);
  if (!match) return null;
  return `${match[1]} / ${match[2]}`;
}
function extractRetryHint(message) {
  const match = message.match(/retry in ~?(\d+)s/i);
  if (!match) return null;
  return `${match[1]}s`;
}

// src/cli/utils/cloud-env.ts
init_esm_shims();
var NODE_ENV_TAGS = ["development", "production"];
function readNodeEnv() {
  const raw = process.env.NODE_ENV;
  if (raw === "development" || raw === "production") return raw;
  return null;
}

// src/cli/utils/deps-identity.ts
init_esm_shims();
import path13 from "path";
var DEPS_OPTIMIZER_OUTPUT_VERSION3 = getDepsOptimizerOutputVersion();
async function computeStandaloneDepsIdentity(config, workspace, rootDir, nodeEnv) {
  const lockfile = readCanonicalLockfile(workspace, rootDir);
  const { minifier, treeshake, scopeHoist } = resolveProductionOptimizationSettings(config);
  const parserMode = resolveParser(config, { envMode: process.env.IONIFY_PARSER });
  const entries = resolveConfiguredEntries(config, rootDir);
  const rawVersionInputs = createProductionGraphVersionInputs({
    config,
    parserMode,
    minifier,
    treeshake,
    scopeHoist,
    entries
  });
  const configHash = computeGraphVersion(rawVersionInputs);
  const depsSourcemapEnabled = config?.optimizeDeps?.sourcemap === true;
  const depsBundleEsmEnabled = config?.optimizeDeps?.bundleEsm !== false;
  const depsSharedChunksMode = normalizeSharedChunksMode(config?.optimizeDeps?.sharedChunks);
  return {
    depsHash: computeDepsHash(configHash, lockfile, {
      nodeEnv,
      sourcemap: depsSourcemapEnabled,
      bundleEsm: depsBundleEsmEnabled,
      sharedChunks: depsSharedChunksMode,
      outputVersion: DEPS_OPTIMIZER_OUTPUT_VERSION3,
      optimizeDeps: config?.optimizeDeps
    }),
    configHash
  };
}
function readCanonicalLockfile(workspace, rootDir) {
  return readLockfile(workspace.workspaceRoot, rootDir);
}
function resolveConfiguredEntries(config, rootDir) {
  if (!config?.entry) return void 0;
  const entries = Array.isArray(config.entry) ? config.entry : [config.entry];
  return entries.map(
    (entry) => entry.startsWith("/") ? path13.join(rootDir, entry) : path13.resolve(rootDir, entry)
  );
}
function normalizeSharedChunksMode(sharedChunks) {
  if (sharedChunks === void 0 || sharedChunks === "auto") return "auto";
  if (sharedChunks === true) return "1";
  if (sharedChunks === false) return "0";
  return String(sharedChunks);
}

// src/cli/utils/push-target-state.ts
init_esm_shims();
function selectPreparedPushTargets(probes) {
  const out = [];
  for (const probe of probes) {
    if (probe.hasCommittedCloudSession) {
      out.push({
        nodeEnv: probe.nodeEnv,
        depsHash: probe.depsHash,
        configHash: probe.configHash,
        depsRoot: probe.depsRoot,
        source: "cloud-committed",
        tier2Disposition: "reuse-committed-cloud-session",
        committedCloudSessionId: probe.committedCloudSessionId,
        committedCloudArtifactCount: probe.committedCloudArtifactCount,
        committedCloudTotalBytes: probe.committedCloudTotalBytes
      });
      continue;
    }
    if (probe.hasVerified) {
      out.push({
        nodeEnv: probe.nodeEnv,
        depsHash: probe.depsHash,
        configHash: probe.configHash,
        depsRoot: probe.depsRoot,
        source: "local-verified",
        tier2Disposition: "upload-local-snapshot",
        committedCloudSessionId: probe.committedCloudSessionId,
        committedCloudArtifactCount: probe.committedCloudArtifactCount,
        committedCloudTotalBytes: probe.committedCloudTotalBytes
      });
    }
  }
  return out;
}
function hasLocalSnapshotEvidence(probes) {
  return probes.some((probe) => probe.hasVerified || probe.hasDevStable);
}

// src/core/cloud/dev-tier1-manifest.ts
init_esm_shims();

// src/core/cloud/tier1-publish-source.ts
init_esm_shims();
function inferTier1ModuleKind(moduleId) {
  const normalized = moduleId.startsWith("ws://") ? moduleId.slice("ws://".length) : moduleId;
  const lower = normalized.toLowerCase();
  if (lower.endsWith(".css")) return "css";
  if (lower.endsWith(".js") || lower.endsWith(".mjs") || lower.endsWith(".cjs") || lower.endsWith(".ts") || lower.endsWith(".tsx") || lower.endsWith(".jsx")) {
    return "js";
  }
  return "asset";
}
function isTier1SourceTransformModule(moduleId, kind) {
  const resolvedKind = typeof kind === "string" && kind.length > 0 ? kind.toLowerCase() : inferTier1ModuleKind(moduleId);
  return resolvedKind === "js" || resolvedKind.startsWith("css");
}

// src/core/cloud/dev-tier1-manifest.ts
function enumerateTier1ModulesFromGraph(options) {
  if (!native?.graphLoad) return [];
  ensureNativeGraph(options.graphDbPath, options.configHash);
  const nodes = native.graphLoad();
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const node of nodes) {
    if (!node || typeof node.id !== "string") continue;
    if (typeof node.hash !== "string" || node.hash.length === 0) continue;
    if (node.origin === "dep") continue;
    if (node.kind === "dep") continue;
    if (!isTier1SourceTransformModule(node.id, node.kind)) continue;
    if (seen.has(node.id)) continue;
    seen.add(node.id);
    out.push({
      moduleId: node.id,
      artifactHash: node.hash,
      kind: node.kind ?? "js"
    });
  }
  out.sort((a, b) => a.moduleId < b.moduleId ? -1 : a.moduleId > b.moduleId ? 1 : 0);
  return out;
}

// src/cli/commands/push.ts
import chalk2 from "chalk";
var DEPS_OPTIMIZER_OUTPUT_VERSION4 = getDepsOptimizerOutputVersion();
var EMPTY_PROJECT_ID = "00000000-0000-0000-0000-000000000000";
function createConcurrencyLimiter(limit) {
  let running = 0;
  const queue = [];
  function next() {
    if (running >= limit || queue.length === 0) return;
    running++;
    const fn = queue.shift();
    fn();
  }
  return function run(task) {
    return new Promise((resolve, reject) => {
      queue.push(() => {
        task().then((val) => {
          running--;
          resolve(val);
          next();
        }).catch((err) => {
          running--;
          reject(err);
          next();
        });
      });
      next();
    });
  };
}
async function runPushCommand(options = {}) {
  const doBoth = !options.tier1 && !options.tier2;
  const doTier1 = doBoth || !!options.tier1;
  const doTier2 = doBoth || !!options.tier2;
  const config = await loadIonifyConfig();
  const cloud = config?.cloud;
  const cwd = process.cwd();
  const rootDir = config?.root ? path14.resolve(cwd, config.root) : cwd;
  const workspace = resolveWorkspace(rootDir, { projectRootOverride: rootDir });
  const stateBoundTo = workspaceStateBoundElsewhere(workspace);
  if (stateBoundTo !== null) {
    logError(
      `push: the project state in ${workspace.ionifyDir} was created for ${stateBoundTo}, not ${workspace.workspaceRoot}.
  Run \`ionify build\` here first (it rebinds the state to this checkout), then push again.`
    );
    process.exit(1);
  }
  const resolvedBinding = resolveProjectBinding(workspace);
  const configuredProjectId = cloud?.projectId === EMPTY_PROJECT_ID ? void 0 : cloud?.projectId;
  const binding = assertValidProjectBinding(resolvedBinding, "push", configuredProjectId);
  const bindingWarn = resolvedBinding ? bindingWarning(resolvedBinding) : null;
  if (bindingWarn) logWarn(bindingWarn);
  const projectId = binding.projectId;
  if (!projectId) {
    logError(
      "push: cloud project is not configured.\n  Run `ionify bind --project <project-id>` from the project root."
    );
    process.exit(1);
  }
  let token = resolveCloudToken();
  if (!token) {
    if (process.stdin.isTTY && process.stdout.isTTY) {
      const choice = await selectMenu({
        title: chalk2.yellow("No cloud token found."),
        subtitle: "Pick how to authenticate before pushing:",
        options: [
          {
            label: "Run `ionify login` now",
            description: "Interactively saves a token to ~/.ionify/credentials.json.",
            value: "login",
            recommended: true
          },
          {
            label: "Cancel",
            description: "Set IONIFY_CLOUD_TOKEN env var or run `ionify login` separately.",
            value: "cancel"
          }
        ],
        initial: 0
      });
      if (choice !== "login") {
        logInfo(chalk2.dim("[push] Cancelled \u2014 no token."));
        return;
      }
      const { runLoginCommand: runLoginCommand2 } = await import("../login-J2KTVX5Z.js");
      await runLoginCommand2();
      logInfo(chalk2.dim("[push] Login complete. Re-run `ionify bind --project <project-id>` if this folder is not bound yet."));
      token = resolveCloudToken();
      if (!token) {
        logError("push: login did not produce a token. Aborting.");
        process.exit(1);
      }
    } else {
      logError(
        "push: no cloud token found.\n  Set IONIFY_CLOUD_TOKEN env var (CI/CD) or run `ionify login` (developer machine)."
      );
      process.exit(1);
    }
  }
  const concurrency = options.concurrency ?? cloud?.uploadConcurrency ?? 8;
  const apiUrl = resolveCloudApiUrl("push", {
    binding: binding.apiUrl,
    profile: resolveCloudProfile()?.apiUrl,
    repository: cloud?.apiUrl
  });
  const client = new CloudClient({ apiUrl, token, projectId, binding, intent: "write" });
  const ionifyDir = workspace.ionifyDir;
  const loadTargetProbes = () => resolvePushTargetProbes(
    config,
    workspace,
    rootDir,
    options.env,
    doTier2 ? client : null,
    projectId
  );
  let targetProbes = await loadTargetProbes();
  let targets = selectPreparedPushTargets(targetProbes);
  const tier1Only = doTier1 && !doTier2;
  if (targets.length === 0 && !tier1Only) {
    const requested = options.env ? ` for env=${options.env}` : "";
    const depsDir = path14.join(ionifyDir, "deps");
    const interactive = process.stdin.isTTY === true && process.stdout.isTTY === true && !process.env.CI;
    const partialCandidates = extractPartialTargets(targetProbes);
    const localSnapshotEvidence = hasLocalSnapshotEvidence(targetProbes);
    if (!interactive) {
      logError(
        `push: no prepared dependency snapshot found${requested} under ${depsDir}, and cloud does not have the exact committed deps tuple.
  Run \`ionify build\`, \`ionify optimize-all\`, or \`ionify dev\` to prepare deps first, then retry \`ionify push\`.
` + (partialCandidates.length > 0 ? `  (${partialCandidates.length} partial dev-stable snapshot(s) detected \u2014 re-run interactively to choose complete snapshot prep or partial push.)
` : "") + "  Tip: NODE_ENV during the build determines which env snapshot is produced."
      );
      process.exit(1);
    }
    logWarn(
      `push: no prepared dependency snapshot found${requested} under ${depsDir}, and cloud does not have the exact committed deps tuple.`
    );
    if (partialCandidates.length === 0) {
      const choice = await promptStateANoSnapshot(options.env, localSnapshotEvidence);
      if (choice === null || choice === "cancel") {
        logInfo(chalk2.dim("[push] Cancelled by user."));
        return;
      }
      if (choice === "run-dev") {
        await runDevInteractiveAndWait(rootDir);
        targetProbes = await loadTargetProbes();
        targets = selectPreparedPushTargets(targetProbes);
        if (targets.length === 0) {
          const partialAfter = extractPartialTargets(targetProbes);
          if (partialAfter.length === 0) {
            logError(
              `push: dev session exited but no snapshot was produced${requested}. Aborting.`
            );
            process.exit(1);
          }
          const followup = await promptStateBPartialOnly(partialAfter);
          if (followup === null || followup === "cancel") {
            logInfo(chalk2.dim("[push] Cancelled by user."));
            return;
          }
          if (followup === "optimize-all") {
            const { runOptimizeAllCommand } = await import("../optimize-all-WQ6BQQOY.js");
            await runOptimizeAllCommand({ env: options.env });
            targetProbes = await loadTargetProbes();
            targets = selectPreparedPushTargets(targetProbes);
            if (targets.length === 0) {
              logError(
                `push: dependency snapshot preparation ran but produced no complete local snapshot${requested}. Aborting.`
              );
              process.exit(1);
            }
          } else {
            logPartialPushBanner();
            targets = partialAfter.map((target) => ({
              ...target,
              source: "local-verified",
              tier2Disposition: "upload-local-snapshot",
              committedCloudSessionId: null
            }));
          }
        }
      } else if (choice === "optimize-all") {
        const { runOptimizeAllCommand } = await import("../optimize-all-WQ6BQQOY.js");
        await runOptimizeAllCommand({ env: options.env });
        targetProbes = await loadTargetProbes();
        targets = selectPreparedPushTargets(targetProbes);
        if (targets.length === 0) {
          logError(
            `push: dependency snapshot preparation ran but produced no complete local snapshot${requested}. Aborting.`
          );
          process.exit(1);
        }
      }
    } else {
      const choice = await promptStateBPartialOnly(partialCandidates);
      if (choice === null || choice === "cancel") {
        logInfo(chalk2.dim("[push] Cancelled by user."));
        return;
      }
      if (choice === "optimize-all") {
        const { runOptimizeAllCommand } = await import("../optimize-all-WQ6BQQOY.js");
        await runOptimizeAllCommand({ env: options.env });
        targetProbes = await loadTargetProbes();
        targets = selectPreparedPushTargets(targetProbes);
        if (targets.length === 0) {
          logError(
            `push: dependency snapshot preparation ran but produced no complete local snapshot${requested}. Aborting.`
          );
          process.exit(1);
        }
      } else {
        logPartialPushBanner();
        targets = partialCandidates.map((target) => ({
          ...target,
          source: "local-verified",
          tier2Disposition: "upload-local-snapshot",
          committedCloudSessionId: null
        }));
      }
    }
  }
  const effectiveTier2Mode = doTier2 ? targets.some((target) => target.tier2Disposition === "upload-local-snapshot") ? "sync" : "reuse" : null;
  const activeWork = [doTier1 && "Tier-1", effectiveTier2Mode === "sync" && "Tier-2 sync", effectiveTier2Mode === "reuse" && "Tier-2 reuse"].filter(Boolean).join(" + ");
  logInfo(
    `[push] Targets: ${targets.length > 0 ? targets.map((t) => `${t.nodeEnv}(${t.depsHash})${t.source === "cloud-committed" ? "[cloud]" : "[local]"}`).join(", ") : "none"}${activeWork ? ` \u2022 Active work: ${activeWork}` : ""}`
  );
  const tier2Results = [];
  for (const target of targets) {
    logInfo(`[push] \u2500\u2500 env=${target.nodeEnv} depsHash=${target.depsHash} \u2500\u2500`);
    if (doTier2) {
      if (target.tier2Disposition === "reuse-committed-cloud-session") {
        logInfo(
          `[push:tier2] Dependency snapshot already exists in cloud (${target.committedCloudSessionId ?? "exact tuple"}). Skipping artifact upload.`
        );
        tier2Results.push({
          status: "reused-cloud",
          nodeEnv: target.nodeEnv,
          depsHash: target.depsHash,
          sessionId: target.committedCloudSessionId,
          artifactCount: target.committedCloudArtifactCount ?? 0,
          logicalBytes: target.committedCloudTotalBytes ?? 0,
          linkedArtifacts: 0,
          linkedBytes: 0,
          uploadedArtifacts: 0,
          uploadedBytes: 0
        });
        logInfo(
          chalk2.dim(
            "[push:tier2] Tip: run `ionify hydrate` if you want the local dependency files before dev/build on this machine."
          )
        );
      } else {
        tier2Results.push(
          await pushTier2(client, target.depsRoot, target.depsHash, target.nodeEnv, concurrency, projectId)
        );
      }
    }
  }
  let tier1Result = null;
  if (doTier1) {
    const namespace = await resolveTier1Namespace({
      explicitNamespace: options.namespace,
      fixedConfigNamespace: cloud?.namespace,
      rootDir
    });
    if (!namespace) {
      logError(
        "push: Tier-1 requires a namespace.\n  Use --namespace, add cloud.namespace only if you want a fixed namespace,\n  or run from a named git branch or workspace folder."
      );
      process.exit(1);
    }
    if (namespace.source === "folder") {
      logInfo(`[push:tier1] No named git branch found. Using workspace namespace "${namespace.name}".`);
    }
    const tier1ConfigHash = targets.length > 0 ? targets[0].configHash : await computeStandaloneConfigHash(config, workspace, rootDir, options.env);
    for (const t of targets) {
      if (t.configHash !== tier1ConfigHash) {
        logWarn(
          `[push:tier1] configHash mismatch across env targets (${tier1ConfigHash} vs ${t.configHash}); Tier-1 only pushes once per invocation \u2014 using the first target.`
        );
        break;
      }
    }
    const outDir = resolveBuildOutDir({ cliOutDir: options.outDir, config, cwd, projectRoot: rootDir }).outDirAbs;
    process.env.IONIFY_OUT_DIR = outDir;
    const tier1Mode = targets.find((target) => target.nodeEnv === "production")?.nodeEnv ?? targets[0]?.nodeEnv ?? options.env ?? "production";
    tier1Result = await pushTier1({
      client,
      ionifyDir,
      configHash: tier1ConfigHash,
      outDir,
      namespace: namespace.name,
      concurrency,
      rootDir,
      workspaceRoot: workspace.workspaceRoot,
      config,
      nodeEnv: tier1Mode
    });
  }
  logPushSummary(tier1Result, tier2Results, { doTier1, doTier2 });
  if (tier1Result?.status === "occ-conflict") process.exit(1);
}
async function resolvePushTargetProbes(config, workspace, rootDir, envFilter, client, projectId) {
  const envDepsHash = process.env.IONIFY_DEPS_HASH;
  const envConfigHash = process.env.IONIFY_CONFIG_HASH;
  const envNodeEnv = process.env.IONIFY_NODE_ENV;
  if (envDepsHash && envConfigHash && (envNodeEnv === "development" || envNodeEnv === "production")) {
    const depsRoot = process.env.IONIFY_DEPS_ROOT ?? path14.join(workspace.ionifyDir, "deps", envDepsHash);
    if (!generationIsVerified(depsRoot)) {
      logError(
        `push: deps at ${depsRoot} are not verified (env=${envNodeEnv}).
  The build that invoked --push did not complete the deps optimizer.`
      );
      process.exit(1);
    }
    logInfo(`[push] Using handoff from build: env=${envNodeEnv} depsHash=${envDepsHash}`);
    return [
      {
        nodeEnv: envNodeEnv,
        depsHash: envDepsHash,
        configHash: envConfigHash,
        depsRoot,
        hasVerified: true,
        hasDevStable: false,
        hasCommittedCloudSession: false,
        committedCloudSessionId: null,
        committedCloudArtifactCount: null,
        committedCloudTotalBytes: null
      }
    ];
  }
  const envsToProbe = envFilter ? [envFilter] : [...NODE_ENV_TAGS];
  const candidates = [];
  for (const nodeEnv of envsToProbe) {
    const { depsHash, configHash } = await computeStandaloneDepsHash(
      config,
      workspace,
      rootDir,
      nodeEnv
    );
    const depsRoot = path14.join(workspace.ionifyDir, "deps", depsHash);
    const hasVerified = generationIsVerified(depsRoot);
    const hasDevStable = fs14.existsSync(path14.join(depsRoot, ".dev-stable"));
    let hasCommittedCloudSession = false;
    let committedCloudSessionId = null;
    let committedCloudArtifactCount = null;
    let committedCloudTotalBytes = null;
    if (client) {
      const existing = await client.lookupSession(depsHash, String(DEPS_OPTIMIZER_OUTPUT_VERSION4), nodeEnv).catch((err) => throwPushCloudError(err, "lookup CDC session"));
      if (existing && existing.status === "committed") {
        hasCommittedCloudSession = true;
        committedCloudSessionId = existing.session_id;
        committedCloudArtifactCount = existing.artifact_count;
        committedCloudTotalBytes = existing.artifacts.reduce((sum, artifact) => sum + artifact.size_bytes, 0);
      }
    }
    candidates.push({
      nodeEnv,
      depsHash,
      configHash,
      depsRoot,
      hasVerified,
      hasDevStable,
      hasCommittedCloudSession,
      committedCloudSessionId,
      committedCloudArtifactCount,
      committedCloudTotalBytes
    });
  }
  return candidates;
}
function extractPartialTargets(probes) {
  return probes.filter((probe) => !probe.hasVerified && probe.hasDevStable).map(({ nodeEnv, depsHash, configHash, depsRoot }) => ({
    nodeEnv,
    depsHash,
    configHash,
    depsRoot
  }));
}
async function pushTier2(client, depsRoot, depsHash, nodeEnv, concurrency, projectId) {
  const optimizerVersion = String(DEPS_OPTIMIZER_OUTPUT_VERSION4);
  let files;
  try {
    const required = filesRequiredByGeneration(depsRoot);
    const missing = missingGenerationFiles(depsRoot, required);
    if (missing.length > 0) {
      throw new Error(`it lacks ${missing.length} file(s) its manifest names (first: ${missing[0]})`);
    }
    files = [...required];
    const brokenPack = files.find(
      (file) => classifyArtifact(file) === "vendor_pack" && !validatePackHeader(path14.join(depsRoot, file))
    );
    if (brokenPack) throw new Error(`${brokenPack} has no valid vendor-pack-v2 header`);
  } catch (err) {
    logError(
      `push: the dependency snapshot at ${depsRoot} is not complete: ${err instanceof Error ? err.message : String(err)}.
  Nothing was uploaded. Run \`ionify build\` or \`ionify optimize-all\`, then push again.`
    );
    process.exit(1);
  }
  logInfo(`[push:tier2] Local dependency snapshot for env=${nodeEnv}: ${files.length} file(s).`);
  logInfo("[push:tier2] Checking cloud for reusable artifact bytes\u2026");
  const existing = await client.lookupSession(depsHash, optimizerVersion, nodeEnv).catch((err) => throwPushCloudError(err, "lookup CDC session"));
  if (existing && existing.status === "committed") {
    const logicalBytes = existing.artifacts.reduce((sum, artifact) => sum + artifact.size_bytes, 0);
    logInfo(`[push:tier2] Exact dependency snapshot already committed in cloud (${existing.session_id}).`);
    return {
      status: "reused-cloud",
      nodeEnv,
      depsHash,
      sessionId: existing.session_id,
      artifactCount: existing.artifact_count,
      logicalBytes,
      linkedArtifacts: 0,
      linkedBytes: 0,
      uploadedArtifacts: 0,
      uploadedBytes: 0
    };
  }
  logInfo(`[push:tier2] Creating snapshot session (env=${nodeEnv})\u2026`);
  const session = await client.createSession(depsHash, optimizerVersion, nodeEnv).catch((err) => {
    if (err instanceof CloudApiError && err.statusCode === 409) {
      logError(
        `push: Cloud did not open a session for this dependency snapshot: ${err.message}
  An earlier session for the same snapshot failed, and pushing again does not reopen it.`
      );
      process.exit(1);
    }
    return throwPushCloudError(err, "create CDC session");
  });
  logInfo(`[push:tier2] Session ${session.session_id} (${session.status})`);
  if (session.status !== "uploading") {
    logError(
      `push: the Cloud session for this dependency snapshot is "${session.status}" and takes no files. Nothing was uploaded.`
    );
    process.exit(1);
  }
  const packIndexFiles = files.filter((f) => classifyArtifact(f) === "pack_index");
  const uploadFirstFiles = files.filter((f) => classifyArtifact(f) !== "pack_index");
  logInfo(
    `[push:tier2] Syncing ${files.length} authorized artifacts (attach-or-upload, concurrency=${concurrency})\u2026`
  );
  const limit = createConcurrencyLimiter(concurrency);
  let completed = 0;
  let uploaded = 0;
  let uploadedBytes = 0;
  let linked = 0;
  let linkedBytes = 0;
  let failed = 0;
  const sentHashes = /* @__PURE__ */ new Map();
  const uploadFile = (filename) => limit(async () => {
    const artifactType = classifyArtifact(filename);
    const filePath = path14.join(depsRoot, filename);
    const bytes = fs14.readFileSync(filePath);
    const contentHash = computeContentHash(bytes);
    sentHashes.set(`${depsHash}:${optimizerVersion}:${artifactType}:${filename}`, contentHash);
    try {
      const linkedArtifact = await client.attachArtifact(session.session_id, artifactType, filename, contentHash);
      linked++;
      linkedBytes += linkedArtifact.size_bytes;
      completed++;
      if (completed % 50 === 0) {
        logInfo(
          `[push:tier2] ${completed}/${files.length} synced\u2026 (${linked} linked, ${uploaded} uploaded)`
        );
      }
    } catch (err) {
      if (err instanceof CloudApiError && err.statusCode === 404) {
        try {
          const uploadedArtifact = await client.uploadArtifact(session.session_id, artifactType, filename, bytes, contentHash);
          uploaded++;
          uploadedBytes += uploadedArtifact.size_bytes;
          completed++;
          if (completed % 50 === 0) {
            logInfo(
              `[push:tier2] ${completed}/${files.length} synced\u2026 (${linked} linked, ${uploaded} uploaded)`
            );
          }
        } catch (uploadErr) {
          if (uploadErr instanceof CloudApiError && (uploadErr.statusCode === 403 || uploadErr.statusCode === 429)) {
            throwPushCloudError(uploadErr, `upload CDC artifact ${filename}`);
          } else {
            failed++;
            logWarn(
              `[push:tier2] Failed to upload ${filename}: ${uploadErr instanceof Error ? uploadErr.message : String(uploadErr)}`
            );
          }
        }
        return;
      }
      if (err instanceof CloudApiError && (err.statusCode === 403 || err.statusCode === 429)) {
        throwPushCloudError(err, `attach CDC artifact ${filename}`);
      }
      failed++;
      logWarn(`[push:tier2] Failed to link ${filename}: ${err instanceof Error ? err.message : String(err)}`);
    }
  });
  await Promise.all(uploadFirstFiles.map(uploadFile));
  if (failed > 0) {
    logError(`[push:tier2] ${failed} artifact(s) failed to sync. Session not completed.`);
    process.exit(1);
  }
  for (const filename of packIndexFiles) {
    await uploadFile(filename);
  }
  if (failed > 0) {
    logError(`[push:tier2] pack_index sync failed. Session not completed.`);
    process.exit(1);
  }
  logInfo(
    `[push:tier2] Completing session (${completed} artifacts: ${linked} linked, ${uploaded} uploaded)\u2026`
  );
  const completedSession = await client.completeSession(session.session_id).catch(async (err) => {
    if (err instanceof CloudApiError && err.statusCode === 409) {
      const current = await client.lookupSession(depsHash, optimizerVersion, nodeEnv).catch((lookupErr) => throwPushCloudError(lookupErr, "look up the CDC session"));
      if (current?.status === "committed" && holdsExactly(current, sentHashes)) {
        return {
          session_id: current.session_id,
          artifact_count: current.artifact_count,
          total_bytes: current.artifacts.reduce((sum, artifact) => sum + artifact.size_bytes, 0)
        };
      }
      logError(`push: Cloud did not complete the dependency snapshot: ${err.message}`);
      process.exit(1);
    }
    return throwPushCloudError(err, "complete CDC session");
  });
  logInfo(
    `[push:tier2] Session committed. artifacts=${completedSession.artifact_count} total_bytes=${completedSession.total_bytes}`
  );
  return {
    status: "synced",
    nodeEnv,
    depsHash,
    sessionId: completedSession.session_id,
    artifactCount: completedSession.artifact_count,
    logicalBytes: completedSession.total_bytes,
    linkedArtifacts: linked,
    linkedBytes,
    uploadedArtifacts: uploaded,
    uploadedBytes
  };
}
function holdsExactly(session, sent) {
  return session.artifacts.length === sent.size && session.artifacts.every((a) => a.content_hash !== void 0 && sent.get(a.cache_key) === a.content_hash);
}
function validatePackHeader(filePath) {
  try {
    const fd = fs14.openSync(filePath, "r");
    const buf = Buffer.alloc(256);
    const n = fs14.readSync(fd, buf, 0, 256, 0);
    fs14.closeSync(fd);
    const firstLine = buf.subarray(0, n).toString("utf8").split("\n")[0];
    return /^\/\/ ionify:vendor-pack-v2 [0-9a-fA-F]{32,}$/.test(firstLine);
  } catch {
    return false;
  }
}
var TIER1_RESOLVER_VERSION = "0.1.0";
async function pushTier1(options) {
  const {
    client,
    ionifyDir,
    configHash,
    outDir,
    namespace,
    concurrency,
    rootDir,
    workspaceRoot,
    config,
    nodeEnv
  } = options;
  const casRoot = path14.join(ionifyDir, "cas");
  const casVersionDir = path14.join(casRoot, configHash);
  const envSignature = "shared";
  const limiter = createConcurrencyLimiter(concurrency);
  let graphModules = [];
  try {
    graphModules = enumerateTier1ModulesFromGraph({
      graphDbPath: path14.join(ionifyDir, "graph.db"),
      configHash
    });
  } catch (err) {
    logWarn(`[push:tier1] Graph-walk failed: ${err.message}; falling back to CAS recovery.`);
  }
  let modules = graphModules;
  if (modules.length > 0) {
    logInfo(`[push:tier1] Graph-authoritative mode: ${modules.length} source module(s) from .ionify/graph.db.`);
    modules = await refreshTier1SourceTransforms({
      modules,
      casRoot,
      configHash,
      rootDir,
      workspaceRoot,
      config,
      nodeEnv
    });
  }
  if (modules.length === 0) {
    if (!fs14.existsSync(casVersionDir)) {
      logWarn(
        `[push:tier1] No CAS found at ${casVersionDir}.
  Run \`ionify dev\` or \`ionify build\` to populate the CAS first.`
      );
      return {
        status: "no-cas",
        verifiedBlobCount: 0,
        publishedEntryCount: 0,
        namespace,
        manifestHash: null
      };
    }
    const artifactDirs = fs14.readdirSync(casVersionDir).filter((d) => fs14.statSync(path14.join(casVersionDir, d)).isDirectory());
    if (artifactDirs.length === 0) {
      logWarn("[push:tier1] CAS directory is empty. Nothing to push.");
      return {
        status: "empty-cas",
        verifiedBlobCount: 0,
        publishedEntryCount: 0,
        namespace,
        manifestHash: null
      };
    }
    logInfo(
      `[push:tier1] CAS-scan mode: ${artifactDirs.length} artifact(s) found.
  Uploading blobs... (no manifest published \u2014 run \`ionify build && ionify push\` to publish)`
    );
    let uploaded = 0;
    let skipped = 0;
    await Promise.all(
      artifactDirs.map(
        (artifactHash) => limiter(async () => {
          const jsPath = path14.join(casVersionDir, artifactHash, "transformed.js");
          const cssPath = path14.join(casVersionDir, artifactHash, "transformed.css");
          const blobPath = fs14.existsSync(jsPath) ? jsPath : fs14.existsSync(cssPath) ? cssPath : null;
          if (!blobPath) {
            skipped++;
            return;
          }
          await client.putBlob(fs14.readFileSync(blobPath)).catch((err) => throwPushCloudError(err, "upload source blob"));
          uploaded++;
        })
      )
    );
    logInfo(`[push:tier1] CAS-scan: ${uploaded} blob reference(s) verified, ${skipped} skipped.`);
    return {
      status: "prewarmed-blobs",
      verifiedBlobCount: uploaded,
      publishedEntryCount: 0,
      namespace,
      manifestHash: null
    };
  }
  const results = [];
  let cassMisses = 0;
  let cssModules = 0;
  await Promise.all(
    modules.map(
      (mod) => limiter(async () => {
        const fileName = tier1ArtifactFileName(mod.moduleId);
        if (fileName === null) {
          cssModules++;
          return;
        }
        const casFile = path14.join(casVersionDir, mod.artifactHash, fileName);
        const blobPath = fs14.existsSync(casFile) ? casFile : null;
        if (!blobPath) {
          logWarn(
            `[push:tier1] CAS miss: ${mod.moduleId} (${mod.artifactHash.slice(0, 8)}) \u2014 skipped.`
          );
          cassMisses++;
          return;
        }
        const bytes = fs14.readFileSync(blobPath);
        const { blob_hash } = await client.putBlob(bytes).catch((err) => throwPushCloudError(err, "upload source blob"));
        if (blob_hash !== computeContentHash(bytes)) {
          throw new Error(`Cloud stored ${mod.moduleId} under a hash that is not its content's; no manifest was published`);
        }
        results.push({ moduleId: mod.moduleId, artifactHash: mod.artifactHash, kind: mod.kind, blobHash: blob_hash });
      })
    )
  );
  if (cssModules > 0) {
    logInfo(`[push:tier1] ${cssModules} CSS module(s) left out: one blob cannot hold a stylesheet and its class names.`);
  }
  if (cassMisses > 0) {
    logWarn(`[push:tier1] ${cassMisses} module(s) had CAS misses and were excluded from the manifest.`);
  }
  if (results.length === 0) {
    logWarn("[push:tier1] No source blob references were verified. Cannot publish manifest.");
    return {
      status: "no-blobs",
      verifiedBlobCount: 0,
      publishedEntryCount: 0,
      namespace,
      manifestHash: null
    };
  }
  logInfo(`[push:tier1] ${results.length} source blob reference(s) verified.`);
  let expectedNamespaceVersion = 0;
  let currentManifestHashBeforePublish = null;
  try {
    const ns = await client.getNamespace("branch", namespace);
    expectedNamespaceVersion = ns.version;
    currentManifestHashBeforePublish = ns.current_manifest_hash;
    logInfo(`[push:tier1] Namespace "${namespace}" exists at version ${expectedNamespaceVersion}.`);
  } catch (err) {
    if (err instanceof CloudApiError && err.statusCode === 404) {
      logInfo(`[push:tier1] Namespace "${namespace}" does not exist. Creating\u2026`);
      const created = await client.createNamespace("branch", namespace).catch((createErr) => throwPushCloudError(createErr, "create namespace"));
      expectedNamespaceVersion = created.version;
      logInfo(`[push:tier1] Namespace "${namespace}" created at version ${expectedNamespaceVersion}.`);
    } else {
      throw err;
    }
  }
  const entries = results.map((r) => ({
    module_id: r.moduleId,
    artifact_hash: r.artifactHash,
    artifact_type: "source_transform",
    blob_hash: r.blobHash,
    config_hash: configHash,
    resolver_version: TIER1_RESOLVER_VERSION,
    env_signature: envSignature
  }));
  logInfo(
    `[push:tier1] Publishing manifest (${entries.length} entries) \u2192 namespace "${namespace}"...`
  );
  try {
    const result = await client.publishManifest({
      scope: "branch",
      name: namespace,
      expected_namespace_version: expectedNamespaceVersion,
      entries
    }).catch(async (publishErr) => {
      const held = publishErr instanceof CloudApiError && publishErr.statusCode === 409 ? await publishedManifestWithEntries(client, namespace, entries) : null;
      return held ?? throwPushCloudError(publishErr, "publish manifest");
    });
    const noChanges = currentManifestHashBeforePublish !== null && currentManifestHashBeforePublish === result.manifest_hash;
    if (noChanges) {
      logInfo("[push:tier1] No new artifacts to publish.");
    } else {
      logInfo(
        `[push:tier1] Manifest published. hash=${result.manifest_hash} ns_version=${result.namespace_version ?? "new"}`
      );
    }
    return {
      status: noChanges ? "no-changes" : "published",
      verifiedBlobCount: results.length,
      publishedEntryCount: entries.length,
      namespace,
      manifestHash: result.manifest_hash
    };
  } catch (err) {
    if (err instanceof CloudApiError && err.statusCode === 409) {
      logWarn(
        `[push:tier1] OCC conflict: namespace "${namespace}" was updated concurrently.
  Re-run ionify push to retry.`
      );
      return {
        status: "occ-conflict",
        verifiedBlobCount: results.length,
        publishedEntryCount: entries.length,
        namespace,
        manifestHash: null
      };
    }
    throw err;
  }
}
async function publishedManifestWithEntries(client, namespace, entries) {
  const keyOf = (entry) => JSON.stringify([
    entry.module_id,
    entry.artifact_hash,
    entry.artifact_type,
    entry.blob_hash,
    entry.config_hash,
    entry.resolver_version,
    entry.env_signature
  ]);
  try {
    const current = await client.getNamespace("branch", namespace);
    if (!current.current_manifest_hash) return null;
    const manifest = await client.getManifest(current.current_manifest_hash);
    const held = new Set(manifest.entries.map(keyOf));
    if (held.size !== entries.length || !entries.every((entry) => held.has(keyOf(entry)))) return null;
    return { manifest_hash: manifest.manifest_hash, namespace_version: current.version, version: manifest.version };
  } catch {
    return null;
  }
}
async function refreshTier1SourceTransforms(options) {
  const planModules = options.modules.map((mod) => {
    const fsPath = resolveTier1ModuleFsPath(mod.moduleId, options.workspaceRoot);
    if (!fsPath || !fs14.existsSync(fsPath)) return null;
    const kind = normalizeTier1ModuleKind(mod.kind);
    if (kind !== "js" && kind !== "css") return null;
    const sourceHash = getCacheKey(fs14.readFileSync(fsPath, "utf8"));
    return {
      id: mod.moduleId,
      fsPath,
      hash: sourceHash,
      kind,
      deps: [],
      dynamicDeps: []
    };
  }).filter((mod) => mod !== null);
  if (planModules.length === 0) return options.modules;
  configurePushTransformEnvironment(options);
  const parserMode = resolveParser(options.config, { envMode: process.env.IONIFY_PARSER });
  const defineConfig = buildPushDefineConfig(options.config, options.rootDir, options.nodeEnv);
  const plan = {
    entries: [],
    chunks: [
      {
        id: "cloud-tier1",
        modules: planModules,
        entry: false,
        shared: true,
        consumers: [],
        css: [],
        assets: []
      }
    ]
  };
  stampWorkspaceTransformProofKinds(plan, options.workspaceRoot);
  const unclassified = new Set(
    planModules.filter((mod) => mod.kind === "js" && mod.proofKind !== "TransformArtifactProof").map((mod) => mod.id)
  );
  if (unclassified.size > 0) {
    plan.chunks[0].modules = planModules.filter((mod) => !unclassified.has(mod.id));
    logInfo(`[push:tier1] ${unclassified.size} dependency script(s) left out: they are not source transforms.`);
  }
  const result = await publishProductionTransformCas({
    plan,
    casRoot: options.casRoot,
    configHash: options.configHash,
    workspaceRoot: options.workspaceRoot,
    parserMode,
    defineConfig,
    cssOptions: options.config?.css
  });
  if (result.transformed > 0 || result.defineDerived > 0) {
    logInfo(
      `[push:tier1] Refreshed ${result.transformed + result.defineDerived} stale source transform(s) before publishing.`
    );
  }
  const refreshedById = /* @__PURE__ */ new Map();
  for (const mod of plan.chunks[0]?.modules ?? []) {
    if (typeof mod.hash !== "string" || mod.hash.length === 0) continue;
    refreshedById.set(mod.id, {
      moduleId: mod.id,
      artifactHash: mod.hash,
      kind: mod.kind
    });
  }
  return options.modules.filter((mod) => !unclassified.has(mod.moduleId)).map((mod) => refreshedById.get(mod.moduleId) ?? mod);
}
function resolveTier1ModuleFsPath(moduleId, workspaceRoot) {
  if (!moduleId.startsWith(WS_MODULE_PREFIX)) return null;
  return fromWsModuleId(moduleId, workspaceRoot);
}
function normalizeTier1ModuleKind(kind) {
  const lower = kind.toLowerCase();
  if (lower === "css" || lower.startsWith("css")) return "css";
  if (lower === "js") return "js";
  return "asset";
}
function configurePushTransformEnvironment(options) {
  const ionifyDir = path14.dirname(options.casRoot);
  fs14.mkdirSync(ionifyDir, { recursive: true });
  process.env.IONIFY_PROJECT_ROOT = options.rootDir;
  process.env.IONIFY_WORKSPACE_ROOT = options.workspaceRoot;
  process.env.IONIFY_STATE_DIR = ionifyDir;
  process.env.IONIFY_CONFIG_HASH = options.configHash;
  process.env.MODE = options.nodeEnv;
  process.env.NODE_ENV = options.nodeEnv;
  try {
    const preOpts = options.config?.css?.preprocessorOptions;
    process.env.IONIFY_CSS_PREPROCESSOR_OPTIONS = preOpts ? JSON.stringify(preOpts) : "";
  } catch {
    process.env.IONIFY_CSS_PREPROCESSOR_OPTIONS = "";
  }
}
function buildPushDefineConfig(config, rootDir, nodeEnv) {
  const envFromFiles = loadEnv(nodeEnv, rootDir);
  const envValues = {
    ...envFromFiles,
    NODE_ENV: nodeEnv,
    MODE: nodeEnv
  };
  const envPrefix = config?.envPrefix || ["VITE_", "IONIFY_"];
  return buildDefineConfig(config?.define, envValues, envPrefix, {
    baseUrl: baseUrlValue(normalizeDeploymentBase(config?.base))
  });
}
async function computeStandaloneDepsHash(config, workspace, rootDir, nodeEnv) {
  return computeStandaloneDepsIdentity(config, workspace, rootDir, nodeEnv);
}
async function computeStandaloneConfigHash(config, workspace, rootDir, envFilter) {
  const { configHash } = await computeStandaloneDepsHash(
    config,
    workspace,
    rootDir,
    envFilter ?? "development"
  );
  return configHash;
}
function formatBytes2(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex++;
  }
  const digits = value >= 100 || unitIndex === 0 ? 0 : value >= 10 ? 1 : 2;
  return `${value.toFixed(digits)} ${units[unitIndex]}`;
}
function logPushSummary(tier1Result, tier2Results, options) {
  if (tier1Result?.status === "occ-conflict") logWarn("Push incomplete: the source-transform manifest was not published");
  else logInfo("Push complete");
  if (options.doTier1) {
    if (!tier1Result) {
      logInfo("  Tier-1: skipped");
    } else if (tier1Result.status === "no-changes") {
      logInfo("  Tier-1: no changes");
    } else if (tier1Result.status === "published") {
      logInfo(
        `  Tier-1: published ${tier1Result.publishedEntryCount} entry(s) from ${tier1Result.verifiedBlobCount} verified blob reference(s)`
      );
    } else if (tier1Result.status === "prewarmed-blobs") {
      logInfo(`  Tier-1: prewarmed ${tier1Result.verifiedBlobCount} blob reference(s)`);
    } else if (tier1Result.status === "occ-conflict") {
      logInfo("  Tier-1: namespace conflict (retry needed)");
    } else {
      logInfo("  Tier-1: no changes");
    }
  }
  if (options.doTier2) {
    if (tier2Results.length === 0) {
      logInfo("  Tier-2: skipped");
    } else {
      const reused = tier2Results.filter((result) => result.status === "reused-cloud");
      const synced = tier2Results.filter((result) => result.status === "synced");
      const logicalBytes = tier2Results.reduce((sum, result) => sum + result.logicalBytes, 0);
      const linkedArtifacts = synced.reduce((sum, result) => sum + result.linkedArtifacts, 0);
      const linkedBytes = synced.reduce((sum, result) => sum + result.linkedBytes, 0);
      const uploadedArtifacts = synced.reduce((sum, result) => sum + result.uploadedArtifacts, 0);
      const uploadedBytes = synced.reduce((sum, result) => sum + result.uploadedBytes, 0);
      if (synced.length === 0) {
        logInfo(`  Tier-2: reused cloud snapshot${reused.length > 1 ? "s" : ""}`);
      } else {
        logInfo(`  Tier-2: linked ${linkedArtifacts}, uploaded ${uploadedArtifacts}`);
      }
      if (logicalBytes > 0) {
        logInfo(`  Tier-2 logical snapshot: ${formatBytes2(logicalBytes)}`);
      }
      if (linkedBytes > 0) {
        logInfo(`  Tier-2 linked artifact bytes: ${formatBytes2(linkedBytes)}`);
      }
      if (uploadedBytes > 0) {
        logInfo(`  Tier-2 uploaded artifact bytes: ${formatBytes2(uploadedBytes)}`);
      }
    }
  }
}
function throwUnreachable(err) {
  if (err instanceof CloudUnreachableError) {
    logError(
      `${err.message}
  Your local build succeeded. Run \`ionify push\` again when cloud is available.`
    );
    process.exit(1);
  }
  throw err;
}
function throwPushCloudError(err, action) {
  if (err instanceof CloudApiError && err.statusCode === 429) {
    logError(formatCloudQuotaError("Push", action, err));
    process.exit(1);
  }
  if (err instanceof CloudApiError && err.statusCode === 401) {
    logError(formatCloudAuthError("Push"));
    process.exit(1);
  }
  if (err instanceof CloudApiError && err.statusCode === 403) {
    logError(
      `push: cloud rejected ${action}.
  The saved token is likely scoped to a different project or lacks access.
  Run \`ionify login\` with this Project ID, or update cloud.projectId in ionify.config.ts.`
    );
    process.exit(1);
  }
  return throwUnreachable(err);
}
async function promptStateANoSnapshot(envFilter, hasLocalEvidence) {
  const envHint = envFilter ? ` (env=${envFilter})` : "";
  const devCommand = detectDevCommand(process.cwd());
  const result = await selectMenu({
    title: `No prepared dependency snapshot found${envHint}.`,
    subtitle: hasLocalEvidence ? "This exact deps tuple is not complete locally or in cloud yet. Pick how to prepare it before pushing:" : "This exact deps tuple is not available locally or in cloud yet. Pick how to prepare it before pushing:",
    options: [
      {
        label: "Prepare a complete dependency snapshot now",
        description: "Recommended. Runs `ionify optimize-all` and creates the full snapshot teammates and CI can hydrate.",
        value: "optimize-all",
        recommended: true
      },
      {
        label: `Run \`${devCommand.label}\` and render the app`,
        description: "Fastest. Captures only what the first page actually loads (partial dependency snapshot).",
        value: "run-dev"
      },
      {
        label: "Cancel",
        value: "cancel"
      }
    ],
    initial: 0
  });
  return result;
}
async function promptStateBPartialOnly(partialCandidates) {
  const summary = partialCandidates.map((c) => `${c.nodeEnv} (${c.depsHash.slice(0, 12)})`).join(", ");
  const result = await selectMenu({
    title: `Found a ${chalk2.yellow("PARTIAL")} dependency snapshot from a dev session: ${chalk2.cyan(summary)}`,
    subtitle: "This covers what the browser loaded, but not the full dependency snapshot.",
    options: [
      {
        label: "Prepare the complete dependency snapshot and push it",
        description: "Captures every dependency. Best for teammates and CI hydrate.",
        value: "optimize-all",
        recommended: true
      },
      {
        label: "Push partial snapshot anyway",
        description: "Experimental. Teammates hydrating this may get fewer deps than a complete snapshot.",
        value: "push-anyway"
      },
      {
        label: "Cancel",
        value: "cancel"
      }
    ],
    initial: 0
  });
  return result;
}
function logPartialPushBanner() {
  logWarn(
    chalk2.yellow(
      `[push] Pushing PARTIAL dev-stable dependency snapshot(s) \u2014 only what the browser actually loaded.`
    )
  );
  logWarn(
    chalk2.dim(
      `       Experimental DX path: hydrate may miss deps that were not loaded during this dev session.`
    )
  );
}
function detectPackageManager(cwd) {
  if (fs14.existsSync(path14.join(cwd, "pnpm-lock.yaml"))) return "pnpm";
  if (fs14.existsSync(path14.join(cwd, "yarn.lock"))) return "yarn";
  if (fs14.existsSync(path14.join(cwd, "bun.lockb"))) return "bun";
  return "npm";
}
function readPackageScripts(rootDir) {
  try {
    const raw = fs14.readFileSync(path14.join(rootDir, "package.json"), "utf8");
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && parsed.scripts && typeof parsed.scripts === "object" ? parsed.scripts : {};
  } catch {
    return {};
  }
}
function detectDevCommand(rootDir) {
  const pm = detectPackageManager(rootDir);
  const scripts = readPackageScripts(rootDir);
  const preferredScript = typeof scripts.start === "string" ? "start" : typeof scripts.dev === "string" ? "dev" : null;
  if (preferredScript) {
    const args = pm === "npm" ? ["run", preferredScript] : pm === "bun" ? ["run", preferredScript] : [preferredScript];
    return {
      command: pm,
      args,
      label: `${pm} ${args.join(" ")}`
    };
  }
  return {
    command: "ionify",
    args: ["dev"],
    label: "ionify dev"
  };
}
async function runDevInteractiveAndWait(rootDir) {
  const { spawn: spawn2 } = await import("child_process");
  const devCommand = detectDevCommand(rootDir);
  logInfo("");
  logInfo(chalk2.cyan.bold(`\u25B6 Launching \`${devCommand.label}\`\u2026`));
  logInfo(chalk2.dim(`  Render your app in the browser, then press Ctrl+C to return to push.`));
  logInfo("");
  return new Promise((resolve) => {
    const child = spawn2(devCommand.command, devCommand.args, { stdio: "inherit", cwd: rootDir, shell: false });
    const onParentSigint = () => {
      try {
        child.kill("SIGINT");
      } catch {
      }
    };
    process.on("SIGINT", onParentSigint);
    child.on("exit", () => {
      process.removeListener("SIGINT", onParentSigint);
      logInfo("");
      logInfo(chalk2.dim(`\u25C0 Dev session ended \u2014 re-checking for snapshot\u2026`));
      logInfo("");
      resolve();
    });
    child.on("error", (err) => {
      process.removeListener("SIGINT", onParentSigint);
      logWarn(chalk2.yellow(`[push] Failed to launch \`${devCommand.label}\`: ${String(err)}`));
      resolve();
    });
  });
}

// src/cli/commands/hydrate.ts
init_esm_shims();
import fs15 from "fs";
import path15 from "path";
var DEPS_OPTIMIZER_OUTPUT_VERSION5 = getDepsOptimizerOutputVersion();
var EMPTY_PROJECT_ID2 = "00000000-0000-0000-0000-000000000000";
function createConcurrencyLimiter2(limit) {
  let running = 0;
  const queue = [];
  function next() {
    if (running >= limit || queue.length === 0) return;
    running++;
    const fn = queue.shift();
    fn();
  }
  return function run(task) {
    return new Promise((resolve, reject) => {
      queue.push(() => {
        task().then((val) => {
          running--;
          resolve(val);
          next();
        }).catch((err) => {
          running--;
          reject(err);
          next();
        });
      });
      next();
    });
  };
}
async function runHydrateCommand(options = {}) {
  const doBoth = !options.tier1 && !options.tier2;
  const doTier1 = doBoth || !!options.tier1;
  const doTier2 = doBoth || !!options.tier2;
  const config = await loadIonifyConfig();
  const cloud = config?.cloud;
  const profile = resolveCloudProfile();
  const cwd = process.cwd();
  const rootDir = config?.root ? path15.resolve(cwd, config.root) : cwd;
  loadEnv(process.env.MODE, rootDir);
  const workspace = resolveWorkspace(rootDir, { projectRootOverride: rootDir });
  const resolvedBinding = resolveProjectBinding(workspace);
  const configuredProjectId = cloud?.projectId === EMPTY_PROJECT_ID2 ? void 0 : cloud?.projectId;
  const binding = assertValidProjectBinding(resolvedBinding, "hydrate", configuredProjectId);
  const bindingWarn = resolvedBinding ? bindingWarning(resolvedBinding) : null;
  if (bindingWarn) logWarn(bindingWarn);
  const projectId = binding.projectId;
  if (!projectId) {
    throw hydrateError(
      "hydrate: cloud project is not configured.\n  Run `ionify bind --project <project-id>` from the project root."
    );
  }
  const token = resolveCloudToken();
  if (!token) {
    throw hydrateError(
      "hydrate: no cloud token found.\n  Set IONIFY_CLOUD_TOKEN env var (CI/CD) or run `ionify login` (developer machine)."
    );
  }
  const apiUrl = resolveCloudApiUrl("hydrate", {
    binding: binding.apiUrl,
    profile: profile?.apiUrl,
    repository: cloud?.apiUrl
  });
  const concurrency = options.concurrency ?? cloud?.uploadConcurrency ?? 8;
  const client = new CloudClient({ apiUrl, token, projectId, binding });
  let cloudHydrationBlocked = false;
  let quotaSkipLogged = false;
  const reportHydrateQuotaSkip = (action, err) => {
    if (!quotaSkipLogged) {
      quotaSkipLogged = true;
      logHydrateQuotaSkip(action, err);
    }
    cloudHydrationBlocked = true;
  };
  const ionifyDir = workspace.ionifyDir;
  const targets = [];
  let configHashForTier1 = null;
  const envHandoff = process.env.IONIFY_DEPS_HASH && process.env.IONIFY_CONFIG_HASH && (process.env.IONIFY_NODE_ENV === "development" || process.env.IONIFY_NODE_ENV === "production") ? process.env.IONIFY_NODE_ENV : null;
  if (envHandoff) {
    const depsHash = process.env.IONIFY_DEPS_HASH;
    const configHash = process.env.IONIFY_CONFIG_HASH;
    const depsRoot = process.env.IONIFY_DEPS_ROOT ?? path15.join(ionifyDir, "deps", depsHash);
    targets.push({ nodeEnv: envHandoff, depsHash, configHash, depsRoot });
    configHashForTier1 = configHash;
    logInfo(`[hydrate] Using handoff from build: env=${envHandoff} depsHash=${depsHash}`);
    logInfo(`[hydrate] Using configHash from env: ${configHash}`);
  } else {
    const envFromNode = readNodeEnv();
    const envsToProbe = options.env ? [options.env] : envFromNode ? [envFromNode] : [...NODE_ENV_TAGS];
    if (!options.env && !envFromNode) {
      logInfo(
        `[hydrate] No --env or NODE_ENV; probing all envs: ${envsToProbe.join(", ")}.`
      );
    }
    for (const nodeEnv of envsToProbe) {
      const { depsHash, configHash } = await computeDepsHashFromConfig(
        config,
        workspace,
        rootDir,
        nodeEnv
      );
      configHashForTier1 = configHash;
      const depsRoot = path15.join(ionifyDir, "deps", depsHash);
      targets.push({ nodeEnv, depsHash, configHash, depsRoot });
      logInfo(`[hydrate] env=${nodeEnv} depsHash=${depsHash}`);
    }
  }
  if (doTier2) {
    let alreadyVerified = 0;
    let downloadedSessions = 0;
    let missingSessions = 0;
    let failedSessions = 0;
    for (const target of targets) {
      if (cloudHydrationBlocked) break;
      if (generationIsVerified(target.depsRoot)) {
        logInfo(
          `[hydrate] env=${target.nodeEnv}: deps already verified locally (depsHash=${target.depsHash}). Skipping Tier-2.`
        );
        alreadyVerified++;
        continue;
      }
      const ok = await hydrateTier2ForTarget(client, target, concurrency);
      if (ok === "downloaded") downloadedSessions++;
      else if (ok === "missing") missingSessions++;
      else failedSessions++;
    }
    if (targets.length > 1 && !cloudHydrationBlocked) {
      logInfo(
        `[hydrate] Tier-2 summary: ${alreadyVerified} already verified, ${downloadedSessions} downloaded, ${missingSessions} no committed session, ${failedSessions} failed.`
      );
    }
  }
  if (doTier1 && configHashForTier1) {
    if (cloudHydrationBlocked) return;
    const namespace = await resolveTier1Namespace({
      explicitNamespace: options.namespace,
      fixedConfigNamespace: cloud?.namespace,
      rootDir
    });
    if (!namespace) {
      logWarn(
        "[hydrate:tier1] Skipping Tier-1 \u2014 no namespace available.\n  Set cloud.namespace in ionify.config.ts, use --namespace flag,\n  or ensure you are on a named git branch."
      );
    } else {
      await hydrateTier1(client, ionifyDir, configHashForTier1, namespace.name, concurrency);
    }
  }
  async function hydrateTier2ForTarget(client2, target, concurrency2) {
    const optimizerVersion = String(DEPS_OPTIMIZER_OUTPUT_VERSION5);
    logInfo(
      `[hydrate] Looking up cloud CDC session (env=${target.nodeEnv} depsHash=${target.depsHash})\u2026`
    );
    let session;
    try {
      session = await client2.lookupSession(target.depsHash, optimizerVersion, target.nodeEnv);
    } catch (err) {
      if (err instanceof CloudUnreachableError) {
        logWarn(
          `[hydrate] ${err.message}
  Proceeding without Tier-2 hydration \u2014 optimizer will run locally.`
        );
        return "failed";
      }
      if (isCloudQuotaError(err)) {
        reportHydrateQuotaSkip("lookup dependency session", err);
        return "failed";
      }
      throw err;
    }
    if (!session) {
      logInfo(
        `[hydrate] env=${target.nodeEnv}: no committed CDC session for depsHash=${target.depsHash}.`
      );
      return "missing";
    }
    if (session.status !== "committed") {
      logInfo(
        `[hydrate] env=${target.nodeEnv}: session status is "${session.status}" (not committed).`
      );
      return "missing";
    }
    logInfo(
      `[hydrate] env=${target.nodeEnv}: found session ${session.session_id} with ${session.artifact_count} artifact(s). Downloading\u2026`
    );
    const staging = createStagingRoot(target.depsRoot);
    const limit = createConcurrencyLimiter2(concurrency2);
    let downloaded = 0;
    let failure = null;
    try {
      await Promise.all(
        session.artifacts.map(
          (artifact) => limit(async () => {
            if (failure) return;
            const { cache_key, artifact_type } = artifact;
            try {
              const name = localFileNameOfCacheKey(cache_key, {
                depsHash: target.depsHash,
                optimizerVersion,
                artifactType: artifact_type
              });
              const bytes = await client2.downloadArtifact(
                session.session_id,
                artifact_type,
                cache_key,
                artifact.content_hash
              );
              stageFile(staging, name, bytes);
              downloaded++;
              if (downloaded % 50 === 0) {
                logInfo(
                  `[hydrate] env=${target.nodeEnv}: ${downloaded}/${session.artifact_count} downloaded\u2026`
                );
              }
            } catch (error) {
              failure ??= { cacheKey: cache_key, error };
            }
          })
        )
      );
      const failed = failure;
      if (failed) {
        if (isCloudQuotaError(failed.error)) {
          reportHydrateQuotaSkip("download dependency artifact", failed.error);
          return "failed";
        }
        throw new Error(`${failed.cacheKey}: ${errorMessage(failed.error)}`);
      }
      const { added, kept, ignored } = publishStagedGeneration(staging, target.depsRoot, workspace);
      logInfo(
        `[hydrate] env=${target.nodeEnv}: Tier-2 done. ${added} file(s) added, ${kept} already present (depsHash=${target.depsHash}). ` + (ignored > 0 ? `${ignored} downloaded file(s) its manifest does not name were not used. ` : "") + "The dependency optimizer checks them on this machine before it uses them."
      );
      return "downloaded";
    } catch (err) {
      logWarn(
        `[hydrate] env=${target.nodeEnv}: the snapshot was not used: ${errorMessage(err)}
  No local dependency file was changed; the dependency optimizer will run locally.`
      );
      return "failed";
    } finally {
      fs15.rmSync(staging, { recursive: true, force: true });
    }
  }
}
function hydrateError(message) {
  const error = new Error(message);
  error.stack = message;
  return error;
}
function errorMessage(err) {
  return err instanceof Error ? err.message : String(err);
}
async function computeDepsHashFromConfig(config, workspace, rootDir, nodeEnv) {
  const identity = await computeStandaloneDepsIdentity(config, workspace, rootDir, nodeEnv);
  const configHash = identity.configHash;
  logInfo(`[hydrate] Computed configHash: ${configHash}`);
  return identity;
}
async function hydrateTier1(client, ionifyDir, configHash, namespace, concurrency) {
  logInfo(`[hydrate:tier1] Looking up namespace "${namespace}"\u2026`);
  let manifestHash;
  try {
    const ns = await client.getNamespace("branch", namespace);
    if (!ns.current_manifest_hash) {
      logInfo(`[hydrate:tier1] Namespace "${namespace}" has no manifest yet. Nothing to hydrate.`);
      return;
    }
    manifestHash = ns.current_manifest_hash;
    logInfo(`[hydrate:tier1] Found manifest ${manifestHash.slice(0, 12)}\u2026 (ns version ${ns.version})`);
  } catch (err) {
    if (err instanceof CloudApiError && err.statusCode === 404) {
      logInfo(`[hydrate:tier1] Namespace "${namespace}" not found. Nothing to hydrate.`);
      return;
    }
    if (err instanceof CloudUnreachableError) {
      logWarn(`[hydrate:tier1] ${err.message}  Skipping Tier-1 hydration.`);
      return;
    }
    if (isCloudQuotaError(err)) {
      logHydrateQuotaSkip("lookup namespace", err);
      return;
    }
    throw err;
  }
  let manifest;
  try {
    manifest = await client.getManifest(manifestHash);
  } catch (err) {
    if (err instanceof CloudUnreachableError) {
      logWarn(`[hydrate:tier1] ${err.message}  Skipping Tier-1 hydration.`);
      return;
    }
    if (isCloudQuotaError(err)) {
      logHydrateQuotaSkip("download manifest", err);
      return;
    }
    throw err;
  }
  const casRoot = path15.join(ionifyDir, "cas");
  const transforms = manifest.entries.filter((e) => e.artifact_type === "source_transform");
  const entries = transforms.filter((e) => e.config_hash === configHash);
  if (entries.length < transforms.length) {
    logInfo(`[hydrate:tier1] ${transforms.length - entries.length} transform(s) of another configuration ignored.`);
  }
  logInfo(`[hydrate:tier1] ${entries.length} source transform(s) to hydrate.`);
  if (entries.length === 0) return;
  const limit = createConcurrencyLimiter2(concurrency);
  let hydrated = 0;
  let skipped = 0;
  let failed = 0;
  let unsupported = 0;
  let tmpSerial = 0;
  let quotaLogged = false;
  await Promise.all(
    entries.map(
      (entry) => limit(async () => {
        try {
          if (!/^[0-9a-f]{16}$/.test(entry.config_hash) || !isContentHash(entry.artifact_hash)) {
            throw new Error("the manifest entry has a malformed hash");
          }
          const fileName = tier1ArtifactFileName(entry.module_id);
          if (fileName === null) {
            unsupported++;
            return;
          }
          const casDir = path15.join(casRoot, entry.config_hash, entry.artifact_hash);
          const destPath = path15.join(casDir, fileName);
          if (fs15.existsSync(destPath)) {
            skipped++;
            return;
          }
          const bytes = await client.getBlobBytes(entry.blob_hash);
          fs15.mkdirSync(casDir, { recursive: true });
          const tmpPath = `${destPath}.${process.pid}-${++tmpSerial}.tmp`;
          try {
            fs15.writeFileSync(tmpPath, bytes, { flag: "wx" });
            fs15.renameSync(tmpPath, destPath);
          } finally {
            fs15.rmSync(tmpPath, { force: true });
          }
          hydrated++;
        } catch (err) {
          failed++;
          if (isCloudQuotaError(err)) {
            if (!quotaLogged) {
              quotaLogged = true;
              logHydrateQuotaSkip("download source transform", err);
            }
            return;
          }
          logWarn(
            `[hydrate:tier1] Failed to download blob for ${entry.module_id}: ${err instanceof Error ? err.message : String(err)}`
          );
        }
      })
    )
  );
  if (failed > 0) {
    logWarn(
      `[hydrate:tier1] ${failed} blob(s) failed. Affected modules will be recompiled locally.`
    );
  }
  logInfo(
    `[hydrate:tier1] Done. ${hydrated} downloaded, ${skipped} already cached` + (unsupported > 0 ? `, ${unsupported} CSS module(s) not transferable` : "") + ". A production build still compiles these modules: it accepts a transform only with its proof, which is not transferred yet."
  );
}
function logHydrateQuotaSkip(action, err) {
  const details = quotaDetails(err);
  const message = formatCloudQuotaError("Hydrate", action, err).replace(
    /^Hydrate stopped:/,
    "Hydrate skipped:"
  );
  logWarn(
    message + "\n  Local  : no local dependency file was changed; existing local artifacts remain usable.\n  Hydrate: skipping cloud hydration; local build/push can continue from local artifacts."
  );
  if (details.kind !== "monthly_read_ops") {
    logWarn("[hydrate] Non-read quota reached during hydration; this may indicate a cloud endpoint classification issue.");
  }
}

// src/cli/commands/bind.ts
init_esm_shims();
import path16 from "path";
async function runBindCommand(options = {}) {
  const projectId = options.projectId?.trim();
  if (!projectId) {
    logError("bind: --project <project-id> is required.");
    process.exit(1);
  }
  const config = await loadIonifyConfig();
  const cloud = config?.cloud;
  const profile = resolveCloudProfile();
  const apiUrl = resolveCloudApiUrl("bind", {
    explicit: options.apiUrl,
    profile: profile?.apiUrl,
    repository: cloud?.apiUrl
  });
  const token = resolveCloudToken();
  if (!token) {
    logError(
      "bind: no cloud token found.\n  Run `ionify login --token <token>` first, or set IONIFY_CLOUD_TOKEN for CI."
    );
    process.exit(1);
  }
  await verifyProjectAccess(apiUrl, token, projectId);
  const cwd = process.cwd();
  const rootDir = config?.root ? path16.resolve(cwd, config.root) : cwd;
  const workspace = resolveWorkspace(rootDir, { projectRootOverride: rootDir });
  let binding;
  try {
    binding = bindProject(workspace, {
      projectId,
      apiUrl,
      projectSlug: options.slug,
      allowLocal: !!options.allowLocal
    });
  } catch (err) {
    logError(err instanceof Error ? err.message : String(err));
    process.exit(1);
  }
  logInfo("\u2713 Project binding saved to ~/.ionify/bindings.json");
  logInfo(`  project_id   : ${binding.projectId}`);
  logInfo(`  api_url      : ${apiUrl}`);
  logInfo(`  project_slug : ${binding.projectSlug}`);
  logInfo(`  binding_type : ${binding.bindingType}`);
  if (binding.fingerprint) logInfo(`  fingerprint  : ${binding.fingerprint.slice(0, 16)}\u2026`);
  const warning = bindingWarning({ binding, context: resolveBindingContext(workspace, { projectSlug: binding.projectSlug }) });
  if (warning) logWarn(warning);
}
async function verifyProjectAccess(apiUrl, token, projectId) {
  logInfo("Verifying project access\u2026");
  const client = new CloudClient({ apiUrl, token, projectId });
  try {
    await client._request("GET", `/v1/usage?project_id=${projectId}`, null, {});
  } catch (err) {
    if (err instanceof CloudUnreachableError) {
      logError(`bind: ${err.message}`);
      process.exit(1);
    }
    if (err instanceof CloudApiError && (err.statusCode === 401 || err.statusCode === 403)) {
      logError("bind: token is invalid or does not have access to this project.");
      process.exit(1);
    }
  }
}

// src/cli/commands/status.ts
init_esm_shims();
import path17 from "path";
var EMPTY_PROJECT_ID3 = "00000000-0000-0000-0000-000000000000";
async function runStatusCommand(options = {}) {
  const config = await loadIonifyConfig();
  const cloud = config?.cloud;
  const profile = resolveCloudProfile();
  const token = resolveCloudToken();
  const cwd = process.cwd();
  const rootDir = config?.root ? path17.resolve(cwd, config.root) : cwd;
  const workspace = resolveWorkspace(rootDir, { projectRootOverride: rootDir });
  const resolvedBinding = resolveProjectBinding(workspace);
  const binding = resolvedBinding?.binding ?? null;
  const bindingWarn = resolvedBinding ? bindingWarning(resolvedBinding) : null;
  const configuredProjectId = cloud?.projectId === EMPTY_PROJECT_ID3 ? void 0 : cloud?.projectId;
  const apiUrl = resolveCloudApiUrl("status", {
    binding: binding?.apiUrl,
    profile: profile?.apiUrl,
    repository: cloud?.apiUrl
  });
  const projectId = binding?.projectId ?? configuredProjectId ?? null;
  let cloudState = "not_checked";
  let cloudMessage = null;
  let usage = null;
  if (token && projectId) {
    const client = new CloudClient({
      apiUrl,
      token,
      projectId,
      binding: binding ?? void 0
    });
    try {
      usage = await client.getUsage();
      cloudState = "reachable";
    } catch (err) {
      if (err instanceof CloudUnreachableError) {
        cloudState = "unreachable";
        cloudMessage = err.message;
      } else if (err instanceof CloudApiError && (err.statusCode === 401 || err.statusCode === 403)) {
        cloudState = "unauthorized";
        cloudMessage = `Cloud API rejected the token for project ${projectId}.`;
      } else if (err instanceof Error) {
        cloudState = "error";
        cloudMessage = err.message;
      } else {
        cloudState = "error";
        cloudMessage = String(err);
      }
    }
  }
  const payload = {
    cwd,
    apiUrl,
    hasToken: Boolean(token),
    tokenSource: process.env.IONIFY_CLOUD_TOKEN ? "IONIFY_CLOUD_TOKEN" : token ? "~/.ionify/credentials.json" : null,
    projectId,
    configuredProjectId: configuredProjectId ?? null,
    binding: binding ? {
      projectId: binding.projectId,
      projectSlug: binding.projectSlug,
      bindingType: binding.bindingType,
      fingerprint: binding.fingerprint,
      normalizedRemote: binding.normalizedRemote,
      workspaceRelPath: binding.workspaceRelPath,
      localProjectRelPath: binding.localProjectRelPath,
      createdAt: binding.createdAt,
      updatedAt: binding.updatedAt
    } : null,
    bindingWarning: bindingWarn,
    cloud: {
      state: cloudState,
      message: cloudMessage,
      usage
    }
  };
  if (options.json) {
    process.stdout.write(`${JSON.stringify(payload, null, 2)}
`);
    return;
  }
  logInfo("Ionify Cloud status");
  logInfo(`  cwd          : ${cwd}`);
  logInfo(`  api_url      : ${apiUrl}`);
  logInfo(`  token        : ${payload.hasToken ? `found (${payload.tokenSource})` : "missing"}`);
  logInfo(`  project_id   : ${projectId ?? "not bound"}`);
  if (configuredProjectId && binding && configuredProjectId !== binding.projectId) {
    logWarn(`config project_id differs from binding: ${configuredProjectId}`);
  }
  if (binding) {
    logInfo(`  binding      : ${binding.bindingType}`);
    logInfo(`  project_slug : ${binding.projectSlug}`);
    logInfo(`  workspace    : ${binding.workspaceRelPath}`);
    if (binding.normalizedRemote) logInfo(`  git_remote   : ${binding.normalizedRemote}`);
    if (binding.fingerprint) logInfo(`  fingerprint  : ${binding.fingerprint.slice(0, 16)}\u2026`);
    if (bindingWarn) logWarn(bindingWarn);
  } else {
    logWarn("No project binding found. Run `ionify bind --project <project-id>` from this project root.");
  }
  if (!token) {
    logWarn("Cloud check skipped: no token found. Run `ionify login --token <token>`.");
  } else if (!projectId) {
    logWarn("Cloud check skipped: no project binding found.");
  } else if (cloudState === "reachable") {
    logInfo("  cloud        : reachable");
  } else {
    logError(`  cloud        : ${cloudState}${cloudMessage ? ` \u2014 ${cloudMessage}` : ""}`);
  }
}

// src/cli/commands/migrate.ts
init_esm_shims();
import fs16 from "fs";
import path18 from "path";
import { createRequire as createRequire3 } from "module";
var VITE_CONFIG_NAMES = [
  "vite.config.ts",
  "vite.config.mts",
  "vite.config.cts",
  "vite.config.js",
  "vite.config.mjs",
  "vite.config.cjs"
];
async function runMigrateCommand(options = {}) {
  const cwd = options.cwd ? path18.resolve(options.cwd) : process.cwd();
  const report = [];
  const viteConfigPath = VITE_CONFIG_NAMES.map((name) => path18.join(cwd, name)).find((p) => fs16.existsSync(p)) ?? null;
  const pkgPath = path18.join(cwd, "package.json");
  const pkg = readJson2(pkgPath);
  const hasViteDep = !!(pkg && (pkg.dependencies && pkg.dependencies.vite || pkg.devDependencies && pkg.devDependencies.vite));
  if (!viteConfigPath && !hasViteDep) {
    logError(
      "No Vite project detected here (no vite.config.* and no `vite` dependency). Run `ionify migrate` from the project root."
    );
    process.exit(1);
  }
  const ionifyConfigOut = path18.join(cwd, "ionify.config.ts");
  if (fs16.existsSync(ionifyConfigOut) && !options.force) {
    logError(
      "ionify.config.ts already exists. Re-run with --force to overwrite (a .bak copy is kept)."
    );
    process.exit(1);
  }
  logInfo(`Migrating Vite \u2192 Ionify in ${cwd}`);
  let viteConfig = {};
  const viteConfigSource = viteConfigPath ? readText(viteConfigPath) : null;
  if (viteConfigPath) {
    try {
      viteConfig = await loadViteConfig(viteConfigPath);
      logInfo(`Resolved ${path18.basename(viteConfigPath)}`);
    } catch (err) {
      logWarn(
        `Could not execute ${path18.basename(viteConfigPath)} (${String(
          err?.message ?? err
        )}); using best-effort static parse.`
      );
      report.push(
        `\u26A0 The Vite config could not be executed; values were extracted by static parse. Review the generated ionify.config.ts against ${path18.basename(viteConfigPath)}.`
      );
      viteConfig = staticParseViteConfig(viteConfigSource ?? "");
    }
  } else {
    report.push("\u26A0 No vite.config.* found \u2014 generated a minimal ionify.config.ts from package.json.");
  }
  const { ionifyConfig, notes, pluginNames } = mapViteToIonify(viteConfig, cwd);
  report.push(...notes);
  const tailwind = planTailwindConversion({
    cwd,
    pkg,
    viteConfigName: viteConfigPath ? path18.basename(viteConfigPath) : null,
    viteConfigSource,
    pluginNames
  });
  if (tailwind.kind === "refuse") throw new MigrateTailwindConversionError(tailwind.message);
  if (tailwind.kind === "none" && tailwind.note) report.push(tailwind.note);
  if (fs16.existsSync(ionifyConfigOut)) {
    const backup = backupFile(ionifyConfigOut);
    if (backup) report.push(`\u2022 Backed up the existing ionify.config.ts \u2192 ${path18.basename(backup)}`);
  }
  fs16.writeFileSync(ionifyConfigOut, serializeIonifyConfig(ionifyConfig), "utf8");
  logInfo("Wrote ionify.config.ts");
  if (viteConfigPath) {
    const backup = backupFile(viteConfigPath);
    if (backup) report.push(`\u2022 Backed up ${path18.basename(viteConfigPath)} \u2192 ${path18.basename(backup)}`);
  }
  if (tailwind.kind === "convert") report.push(...applyTailwindConversion(tailwind, pkg));
  if (pkg) {
    const backup = backupFile(pkgPath);
    const engineRange = engineDependencyRange({ upgrade: options.upgrade, running: options.running });
    report.push(...updatePackageJson(pkg, pkgPath, engineRange, backup));
    logInfo(`Updated package.json scripts + ensured the \`${IONIFY_ENGINE_PACKAGE}\` devDependency (vite left installed)`);
  }
  writeReport(cwd, viteConfigPath, ionifyConfig, report);
  logInfo("");
  logInfo("\u2705 Migration complete.");
  logInfo("   1. Install Ionify:  npm install   (or pnpm/yarn install)");
  logInfo("   2. Start dev:       ionify dev");
  logInfo("   3. Review MIGRATION_REPORT.md for anything that needs manual attention.");
}
async function loadViteConfig(configPath) {
  const mod = await importNativeConfigModule(configPath);
  let cfg = mod.default ?? mod;
  if (typeof cfg === "function") {
    cfg = await cfg({
      command: "build",
      mode: "production",
      isSsrBuild: false,
      isPreview: false,
      ssrBuild: false
    });
  }
  cfg = await cfg;
  return cfg && typeof cfg === "object" ? cfg : {};
}
function staticParseViteConfig(source) {
  const out = {};
  const baseMatch = source.match(/\bbase\s*:\s*["'`]([^"'`]+)["'`]/);
  if (baseMatch) out.base = baseMatch[1];
  const portMatch = source.match(/\bport\s*:\s*(\d+)/);
  const outDirMatch = source.match(/\boutDir\s*:\s*["'`]([^"'`]+)["'`]/);
  if (portMatch) out.server = { port: Number(portMatch[1]) };
  if (outDirMatch) out.build = { outDir: outDirMatch[1] };
  return out;
}
function mapViteToIonify(vite, cwd) {
  const out = {
    productionArtifactPublishing: "auto"
  };
  const notes = [
    "\u2022 Enabled Production Publishing in auto mode; set productionArtifactPublishing: false to opt out."
  ];
  const v = (k) => vite[k];
  const alias = v("resolve")?.alias;
  const aliasObj = {};
  if (Array.isArray(alias)) {
    for (const entry of alias) {
      if (entry && typeof entry.find === "string" && typeof entry.replacement === "string") {
        aliasObj[entry.find] = toRootRelative(entry.replacement, cwd);
      }
    }
  } else if (alias && typeof alias === "object") {
    for (const [k, val] of Object.entries(alias)) {
      if (typeof val === "string") aliasObj[k] = toRootRelative(val, cwd);
    }
  }
  if (Object.keys(aliasObj).length) out.resolve = { alias: aliasObj };
  const server = {};
  const vServer = v("server");
  if (typeof vServer?.port === "number") server.port = vServer.port;
  if (typeof vServer?.host === "string") server.host = vServer.host;
  else if (vServer?.host === true) server.host = "0.0.0.0";
  if (vServer?.https) {
    server.https = true;
    notes.push("\u2022 server.https \u2192 `true`. If you used custom cert/key, set them in Ionify's server.https config.");
  }
  if (vServer?.cors !== void 0) server.cors = !!vServer.cors;
  if (vServer?.proxy) {
    notes.push("\u26A0 server.proxy is set in Vite \u2014 Ionify's dev proxy is configured differently. Port it manually.");
  }
  if (Object.keys(server).length) out.server = server;
  const build = {};
  const vBuild = v("build");
  if (typeof vBuild?.outDir === "string") build.outDir = vBuild.outDir;
  if (typeof vBuild?.sourcemap === "boolean") build.sourcemap = vBuild.sourcemap;
  if (vBuild?.minify !== void 0) build.minify = vBuild.minify !== false;
  if (typeof vBuild?.target === "string") build.target = vBuild.target;
  if (Object.keys(build).length) out.build = build;
  const vCss = v("css");
  if (vCss) {
    const css = {};
    if (vCss.modules) css.modules = vCss.modules === true ? {} : vCss.modules;
    if (typeof vCss.postcss === "string") css.postcss = vCss.postcss;
    if (Object.keys(css).length) out.css = css;
    if (vCss.preprocessorOptions) {
      notes.push("\u26A0 css.preprocessorOptions (Sass/Less) present \u2014 verify under Ionify css config.");
    }
  }
  if (vite.define && typeof vite.define === "object") out.define = vite.define;
  if (vite.envPrefix) out.envPrefix = vite.envPrefix;
  if (typeof vite.base === "string" && vite.base !== "/") out.base = vite.base;
  if (typeof vite.publicDir === "string") out.publicDir = toRootRelative(vite.publicDir, cwd);
  else if (vite.publicDir === false) out.publicDir = false;
  const plugins = Array.isArray(vite.plugins) ? vite.plugins.flat(Infinity) : [];
  const pluginNames = [];
  for (const p of plugins) {
    const name = pluginName(p);
    if (!name) continue;
    pluginNames.push(name);
    if (isTailwindVitePlugin(name)) continue;
    if (/(^|[^a-z])react([^a-z]|$)/i.test(name)) {
      notes.push(`\u2022 Plugin "${name}" \u2192 Ionify has built-in React + Fast Refresh; no plugin needed.`);
    } else {
      notes.push(`\u26A0 Plugin "${name}" is not auto-mapped \u2014 check whether Ionify covers it natively.`);
    }
  }
  return { ionifyConfig: out, notes, pluginNames };
}
var MIGRATE_TAILWIND_POSTCSS = "IONIFY_MIGRATE_TAILWIND_POSTCSS";
var TAILWIND_VITE_PLUGIN = "@tailwindcss/vite";
var TAILWIND_POSTCSS_CONFIG = `export default {
  plugins: {
    "${TAILWIND4_POSTCSS_PLUGIN}": {},
  },
};
`;
var DEPENDENCY_SECTIONS = ["dependencies", "devDependencies", "optionalDependencies", "peerDependencies"];
var MigrateTailwindConversionError = class extends Error {
  code = MIGRATE_TAILWIND_POSTCSS;
  constructor(message) {
    super(message);
    this.name = "MigrateTailwindConversionError";
  }
};
function isTailwindVitePlugin(name) {
  return name === TAILWIND_VITE_PLUGIN || name.startsWith(`${TAILWIND_VITE_PLUGIN}:`);
}
function declaredIn(pkg, name) {
  if (!pkg) return null;
  return DEPENDENCY_SECTIONS.find(
    (section) => pkg[section] && typeof pkg[section] === "object" && typeof pkg[section][name] === "string"
  ) ?? null;
}
function installedVersion(cwd, name) {
  try {
    const req = createRequire3(path18.join(cwd, "package.json"));
    const manifest = JSON.parse(fs16.readFileSync(req.resolve(`${name}/package.json`), "utf8"));
    return typeof manifest?.version === "string" ? manifest.version : null;
  } catch {
    return null;
  }
}
function postcssConfigDeclaresPlugin(file) {
  const text = readText(file) ?? "";
  if (path18.basename(file) === "package.json") {
    try {
      const postcss = JSON.parse(text)?.postcss;
      const plugins = postcss?.plugins;
      if (Array.isArray(plugins)) return plugins.some((p) => p === TAILWIND4_POSTCSS_PLUGIN || Array.isArray(p) && p[0] === TAILWIND4_POSTCSS_PLUGIN);
      return !!plugins && typeof plugins === "object" && TAILWIND4_POSTCSS_PLUGIN in plugins;
    } catch {
      return false;
    }
  }
  return text.includes(TAILWIND4_POSTCSS_PLUGIN);
}
function planTailwindConversion(input) {
  const { cwd, pkg } = input;
  const usedByConfig = input.pluginNames.some(isTailwindVitePlugin) || input.viteConfigSource !== null && /["']@tailwindcss\/vite["']/.test(input.viteConfigSource);
  if (!usedByConfig || !input.viteConfigName) {
    const declared = declaredIn(pkg, TAILWIND_VITE_PLUGIN);
    return {
      kind: "none",
      note: declared ? `\u2022 ${declared} declares \`${TAILWIND_VITE_PLUGIN}\` and the Vite config does not use it; nothing was converted. Ionify compiles Tailwind 4 through \`${TAILWIND4_POSTCSS_PLUGIN}\` in a PostCSS config.` : null
    };
  }
  const subject = `${input.viteConfigName} uses ${TAILWIND_VITE_PLUGIN}, a Vite plugin Ionify does not run`;
  const refuse = (reason, fix) => ({
    kind: "refuse",
    message: [
      `[migrate] ${MIGRATE_TAILWIND_POSTCSS}: ${subject}, and the conversion to ${TAILWIND4_POSTCSS_PLUGIN} cannot be made safely: ${reason}`,
      "Nothing was changed.",
      ...fix.map((step) => `fix: ${step}`),
      "Then run `ionify migrate` again."
    ].join("\n")
  });
  let writeConfig = null;
  let keptConfigShown = null;
  const selected = postcssConfigDiscovery(cwd).selected;
  if (selected) {
    const shown = path18.relative(cwd, selected).replace(/\\/g, "/") || selected;
    if (!postcssConfigDeclaresPlugin(selected)) {
      return refuse(
        `${shown} is the PostCSS config that applies to this project and it does not declare ${TAILWIND4_POSTCSS_PLUGIN}. Ionify does not edit a PostCSS config the project declares` + (path18.dirname(selected) === cwd ? "." : ", and a new one here would replace it for this project."),
        [`add "${TAILWIND4_POSTCSS_PLUGIN}": {} to the plugins of ${shown}.`]
      );
    }
    keptConfigShown = shown;
  } else {
    writeConfig = path18.join(cwd, "postcss.config.mjs");
  }
  let addRange = null;
  const keptIn = declaredIn(pkg, TAILWIND4_POSTCSS_PLUGIN);
  if (!keptIn) {
    const viteIn = declaredIn(pkg, TAILWIND_VITE_PLUGIN);
    const installed = installedVersion(cwd, "tailwindcss");
    addRange = installed ? `^${installed}` : viteIn ? String(pkg[viteIn][TAILWIND_VITE_PLUGIN]) : null;
    if (!pkg) {
      return refuse("the project has no readable package.json to declare it in.", [
        `add ${TAILWIND4_POSTCSS_PLUGIN} to the project's devDependencies.`
      ]);
    }
    if (!addRange) {
      return refuse(
        `the project declares no ${TAILWIND_VITE_PLUGIN} range and no tailwindcss is installed, so the ${TAILWIND4_POSTCSS_PLUGIN} version is unknown.`,
        [`add ${TAILWIND4_POSTCSS_PLUGIN} at your tailwindcss version to the project's devDependencies.`]
      );
    }
  }
  return { kind: "convert", viteConfigName: input.viteConfigName, writeConfig, keptConfigShown, addRange, keptIn };
}
function applyTailwindConversion(plan, pkg) {
  const notes = [
    `\u2022 ${plan.viteConfigName} uses \`${TAILWIND_VITE_PLUGIN}\`, a Vite plugin Ionify does not run. Converted to \`${TAILWIND4_POSTCSS_PLUGIN}\`, the supported Tailwind 4 integration:`
  ];
  if (plan.writeConfig) {
    fs16.writeFileSync(plan.writeConfig, TAILWIND_POSTCSS_CONFIG, { encoding: "utf8", flag: "wx" });
    notes.push(`  \u2022 Wrote ${path18.basename(plan.writeConfig)} declaring \`${TAILWIND4_POSTCSS_PLUGIN}\`.`);
  } else if (plan.keptConfigShown) {
    notes.push(`  \u2022 Kept ${plan.keptConfigShown}: it already declares \`${TAILWIND4_POSTCSS_PLUGIN}\`.`);
  }
  if (plan.addRange && pkg) {
    pkg.devDependencies = pkg.devDependencies || {};
    pkg.devDependencies[TAILWIND4_POSTCSS_PLUGIN] = plan.addRange;
    notes.push(`  \u2022 Added \`${TAILWIND4_POSTCSS_PLUGIN}@${plan.addRange}\` to devDependencies \u2014 run your package manager's install.`);
  } else if (plan.keptIn) {
    notes.push(`  \u2022 Kept the existing \`${TAILWIND4_POSTCSS_PLUGIN}\` declaration in ${plan.keptIn}.`);
  }
  notes.push(
    `  \u2022 \`${TAILWIND_VITE_PLUGIN}\` is left installed and ${plan.viteConfigName} is left as it was (backed up), so you can revert. The generated ionify.config.ts carries no Vite plugins.`
  );
  return notes;
}
function pluginName(plugin) {
  if (!plugin) return null;
  if (Array.isArray(plugin)) {
    for (const p of plugin) {
      const n = pluginName(p);
      if (n) return n;
    }
    return null;
  }
  if (typeof plugin === "object" && typeof plugin.name === "string") {
    return plugin.name;
  }
  return null;
}
function toRootRelative(p, cwd) {
  if (!path18.isAbsolute(p)) {
    return "/" + p.replace(/^\.\//, "").replace(/^\/+/, "");
  }
  const rel = path18.relative(cwd, p);
  if (rel.startsWith("..")) return p;
  return "/" + rel.split(path18.sep).join("/");
}
function updatePackageJson(pkg, pkgPath, engineRange, backup) {
  const notes = [];
  pkg.scripts = pkg.scripts || {};
  for (const [name, raw] of Object.entries(pkg.scripts)) {
    if (typeof raw !== "string") continue;
    if (/\bvite\s+preview\b/.test(raw)) {
      notes.push(
        `\u2022 Script "${name}" runs \`vite preview\` \u2014 Ionify has no preview server; serve the build output with any static file server.`
      );
      continue;
    }
    const next = raw.replace(/\bvite\s+build\b/g, "ionify build").replace(/\bvite\s+optimize\b/g, "ionify build").replace(/(^|\s)vite(\s|$)/g, "$1ionify dev$2").trimEnd();
    if (next !== raw) pkg.scripts[name] = next;
  }
  const sections = ["dependencies", "devDependencies", "optionalDependencies", "peerDependencies"];
  const declaredIn2 = sections.find(
    (section) => pkg[section] && typeof pkg[section] === "object" && IONIFY_ENGINE_PACKAGE in pkg[section]
  );
  if (declaredIn2) {
    notes.push(
      `\u2022 Kept the existing \`${IONIFY_ENGINE_PACKAGE}\` declaration in ${declaredIn2} (${String(pkg[declaredIn2][IONIFY_ENGINE_PACKAGE])}).`
    );
  } else {
    pkg.devDependencies = pkg.devDependencies || {};
    pkg.devDependencies[IONIFY_ENGINE_PACKAGE] = engineRange;
    notes.push(
      `\u2022 Added \`${IONIFY_ENGINE_PACKAGE}@${engineRange}\` to devDependencies \u2014 run your package manager's install.`
    );
  }
  const unscopedIn = sections.find(
    (section) => pkg[section] && typeof pkg[section] === "object" && "ionify" in pkg[section]
  );
  if (unscopedIn) {
    notes.push(
      `\u2022 ${unscopedIn} declares the unscoped package \`ionify\`. That is not the Ionify engine (the engine is \`${IONIFY_ENGINE_PACKAGE}\`). If an earlier \`ionify migrate\` added it, remove it and reinstall; it was left untouched here.`
    );
  }
  fs16.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n", "utf8");
  notes.push(
    `\u2022 package.json scripts rewritten (vite \u2192 ionify)` + (backup ? `; the previous package.json saved as ${path18.basename(backup)}.` : "; it could not be backed up.")
  );
  return notes;
}
function serializeIonifyConfig(config) {
  const body = Object.keys(config).length ? JSON.stringify(config, null, 2) : "{}";
  return `import { defineConfig } from "${IONIFY_ENGINE_PACKAGE}";

// Generated by \`ionify migrate\`. Review against your previous vite.config.
export default defineConfig(${body});
`;
}
function writeReport(cwd, viteConfigPath, ionifyConfig, notes) {
  const lines = [];
  lines.push("# Ionify Migration Report", "");
  lines.push(`Migrated from: \`${viteConfigPath ? path18.basename(viteConfigPath) : "(no vite.config)"}\``);
  lines.push("Generated: `ionify.config.ts` + updated `package.json` scripts", "");
  lines.push("## Mapped configuration", "");
  lines.push("```ts");
  lines.push(serializeIonifyConfig(ionifyConfig).trim());
  lines.push("```", "");
  lines.push("## Notes & manual steps", "");
  if (notes.length === 0) {
    lines.push("- Nothing flagged \u2014 a clean, fully-mapped migration. \u{1F389}");
  } else {
    for (const n of notes) lines.push(`${/^\s+•/.test(n) ? "  " : ""}- ${n.replace(/^[•\s]+/, "")}`);
  }
  lines.push("", "## Runtime compatibility (already handled by Ionify)", "");
  lines.push("- `.env` files load in Vite order; `%VITE_*%` placeholders in `index.html` are substituted.");
  lines.push("- `index.html` is the entry document as in Vite \u2014 no change needed.");
  lines.push("- `vite` is left installed so you can revert via the `.bak` files if needed.");
  fs16.writeFileSync(path18.join(cwd, "MIGRATION_REPORT.md"), lines.join("\n") + "\n", "utf8");
}
function backupFile(filePath) {
  for (let n = 0; n < 1e3; n++) {
    const target = n === 0 ? `${filePath}.bak` : `${filePath}.bak.${n}`;
    try {
      fs16.copyFileSync(filePath, target, fs16.constants.COPYFILE_EXCL);
      return target;
    } catch (err) {
      if (err?.code === "EEXIST") continue;
      return null;
    }
  }
  return null;
}
function readText(filePath) {
  try {
    return fs16.readFileSync(filePath, "utf8");
  } catch {
    return null;
  }
}
function readJson2(filePath) {
  try {
    return JSON.parse(fs16.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}

// src/cli/commands/purge-outputs.ts
init_esm_shims();
import path20 from "path";

// src/core/output-purge.ts
init_esm_shims();
import fs17 from "fs";
import path19 from "path";
import crypto5 from "crypto";
import zlib2 from "zlib";
var PurgeOutputsError = class extends Error {
  code;
  constructor(code, message) {
    super(message);
    this.name = "PurgeOutputsError";
    this.code = code;
  }
};
function decodeSidecar(file, suffix) {
  try {
    const raw = fs17.readFileSync(file);
    return suffix === ".br" ? zlib2.brotliDecompressSync(raw) : zlib2.gunzipSync(raw);
  } catch {
    return null;
  }
}
function ownedSidecars(abs, hash) {
  const out = [];
  for (const suffix of [".br", ".gz"]) {
    const decoded = decodeSidecar(abs + suffix, suffix);
    if (decoded && getCacheKey(decoded) === hash) out.push(abs + suffix);
  }
  return out;
}
var posixRel = (outDirAbs, abs) => path19.relative(outDirAbs, abs).split(path19.sep).join("/");
var byKey = (a, b) => a < b ? -1 : a > b ? 1 : 0;
function purgeCandidateLines(plan) {
  return plan.candidates.map(
    (c) => `${c.class}	${c.rel}	${c.present ? "present" : "absent"}	${c.bytes}	${c.hash}	${c.generations.join(",") || "-"}	${c.sidecars.length}`
  );
}
function listHashOf(statsHash, anchor, candidates) {
  return crypto5.createHash("sha256").update(`ionify.purge-outputs.v2
${statsHash}
${anchor}
${purgeCandidateLines({ candidates }).join("\n")}`, "utf8").digest("hex");
}
function proveActiveStats(input) {
  const outDirAbs = path19.resolve(input.outDirAbs);
  const evidence = input.evidence;
  if (!evidence || typeof evidence.buildStatsHash !== "string" || !evidence.buildStatsHash) {
    throw new PurgeOutputsError("IONIFY_PURGE_UNPROVEN", "no production readiness record proves this output directory; nothing is owned, nothing is purged");
  }
  if (evidence.outDir && path19.resolve(evidence.outDir) !== outDirAbs) {
    throw new PurgeOutputsError("IONIFY_PURGE_OTHER_OUTDIR", `the readiness record proves ${evidence.outDir}, not ${outDirAbs}`);
  }
  if (isInside(outDirAbs, input.ionifyDir) || isInside(input.ionifyDir, outDirAbs)) {
    throw new PurgeOutputsError("IONIFY_PURGE_STATE_OVERLAP", "the output directory overlaps the .ionify state directory; refusing to purge");
  }
  let statsBytes;
  try {
    statsBytes = fs17.readFileSync(path19.join(outDirAbs, "build.stats.json"));
  } catch {
    throw new PurgeOutputsError("IONIFY_PURGE_UNPROVEN", "build.stats.json is missing; nothing is owned, nothing is purged");
  }
  const statsHash = getCacheKey(statsBytes);
  if (statsHash !== evidence.buildStatsHash) {
    throw new PurgeOutputsError(
      "IONIFY_PURGE_UNCOMMITTED",
      "build.stats.json is not the committed one the readiness record proves (an interrupted or foreign build); run `ionify build` first"
    );
  }
  return { outDirAbs, statsHash, stats: JSON.parse(statsBytes.toString("utf8")) };
}
function currentPaths(outDirAbs, stats) {
  const current = /* @__PURE__ */ new Set([
    ...listedOutputs(stats).keys(),
    ...statsRoots(stats).keys(),
    ...Object.keys(readRetentionHead(stats)?.roots ?? {}),
    ...publicOutputs(stats).keys(),
    "build.stats.json"
  ]);
  try {
    const routing = JSON.parse(fs17.readFileSync(path19.join(outDirAbs, "ionify.manifest.json"), "utf8"));
    for (const chunk of Array.isArray(routing?.chunks) ? routing.chunks : []) {
      for (const kind of ["js", "css", "assets"]) {
        for (const file of chunk?.files?.[kind] ?? []) current.add(String(file).replace(/^\//, ""));
      }
    }
  } catch {
  }
  return current;
}
var unproven = (reason) => new PurgeOutputsError(
  "IONIFY_PURGE_RETENTION_UNPROVEN",
  `the retention history cannot be proven (${reason}); the files it retained are left in place and are not purgeable \u2014 run \`ionify purge-outputs --check\` to inspect it, or \`ionify build\` to start a new retention history`
);
function openRetentionState(input, proven, lease, at) {
  const stats = proven.stats;
  if (!carriesRetentionHead(stats)) {
    const v2 = readRetainedRecord(stats);
    if (v2.generations.length || Object.keys(v2.unreachable ?? {}).length) {
      throw new PurgeOutputsError(
        "IONIFY_PURGE_UNMIGRATED",
        "the retained outputs are recorded in the earlier (v2) format; run `ionify build` once to migrate them, then purge"
      );
    }
    return null;
  }
  const common = { ionifyDir: input.ionifyDir, projectRoot: input.projectRoot, outDirAbs: proven.outDirAbs, stats, at };
  const probe = openRetentionChain({ ...common, lease: null });
  if (probe.mode !== "proven") throw unproven(probe.brokenAnchor?.reason ?? "no retention head");
  const chain = lease ? openRetentionChain({ ...common, lease }) : probe;
  if (chain.mode !== "proven") throw unproven(chain.brokenAnchor?.reason ?? "no retention head");
  const walked = readRetentionHistory(chain);
  if (!walked.ok) throw unproven(walked.reason);
  const records = /* @__PURE__ */ new Map();
  for (const [genId, digest] of listGenerationMarkers(chain.epochDir)) {
    const record = walked.history.records.has(digest) ? readGenerationRecord(chain.epochDir, digest) : null;
    if (!record || record.gen !== genId) {
      throw unproven(`the record of retained generation ${genId.slice(0, 12)} is unreadable or not named by the journal`);
    }
    records.set(genId, record);
  }
  return { chain, history: walked.history, records };
}
function planFromState(input, proven, state) {
  const { outDirAbs, statsHash, stats } = proven;
  const current = currentPaths(outDirAbs, stats);
  const currentGen = generationId(listedOutputs(stats));
  const retained = state ? [...state.records].filter(([genId]) => genId !== currentGen) : [];
  const prefixes = input.generations ?? [];
  const selected = /* @__PURE__ */ new Set();
  if (prefixes.length === 0) {
    for (const [genId] of retained) selected.add(genId);
  } else {
    for (const prefix of prefixes) {
      const matches = retained.filter(([genId]) => genId.startsWith(prefix));
      if (matches.length !== 1) {
        throw new PurgeOutputsError(
          "IONIFY_PURGE_GENERATION",
          `generation prefix "${prefix}" matches ${matches.length} retained generation(s); give a longer prefix`
        );
      }
      selected.add(matches[0][0]);
    }
  }
  const owners = /* @__PURE__ */ new Map();
  const keptByOther = /* @__PURE__ */ new Set();
  const inSomeRecord = /* @__PURE__ */ new Set();
  for (const [genId, record] of retained) {
    for (const [rel, proof] of Object.entries(record.files)) {
      inSomeRecord.add(rel);
      if (!selected.has(genId)) {
        keptByOther.add(rel);
        continue;
      }
      const entry = owners.get(rel);
      if (entry) entry.generations.push(genId);
      else owners.set(rel, { proof, generations: [genId] });
    }
  }
  const raw = [];
  const unreachable = state?.chain.unreachable ?? /* @__PURE__ */ new Map();
  for (const [rel, proof] of unreachable) {
    if (inSomeRecord.has(rel)) continue;
    raw.push({ class: "safe", rel, proof, recordedBytes: proof.bytes, generations: [] });
  }
  for (const [rel, marker] of state?.history.obligations ?? []) {
    if (inSomeRecord.has(rel) || unreachable.has(rel) || current.has(rel)) continue;
    raw.push({ class: "safe", rel, proof: null, recordedBytes: marker.b, generations: [] });
  }
  if (!input.safeOnly) {
    for (const [rel, entry] of owners) {
      if (keptByOther.has(rel)) continue;
      raw.push({ class: "force", rel, proof: entry.proof, recordedBytes: entry.proof.bytes, generations: entry.generations.sort(byKey) });
    }
  }
  const publicDirAbs = input.publicDirAbs ? path19.resolve(input.publicDirAbs) : null;
  const candidates = [];
  const skipped = [];
  for (const item of raw) {
    const skip = (reason) => skipped.push({ rel: item.rel, reason });
    if (!isSafeOutputRel(item.rel)) {
      skip("not a relative output path");
      continue;
    }
    if (current.has(item.rel)) {
      skip("current output");
      continue;
    }
    const abs = path19.join(outDirAbs, ...item.rel.split("/"));
    if (!isInside(outDirAbs, abs) || abs === outDirAbs) {
      skip("outside the output directory");
      continue;
    }
    if (isInside(input.ionifyDir, abs)) {
      skip("inside .ionify");
      continue;
    }
    if (publicDirAbs && isInside(publicDirAbs, abs)) {
      skip("inside publicDir (a source)");
      continue;
    }
    let st;
    try {
      st = fs17.lstatSync(abs);
    } catch (err) {
      if (err.code !== "ENOENT") {
        skip("not readable");
        continue;
      }
      st = null;
    }
    if (!st) {
      const hash2 = item.proof?.hash ?? "-";
      candidates.push({
        class: item.class,
        rel: item.rel,
        bytes: item.recordedBytes,
        hash: hash2,
        generations: item.generations,
        sidecars: item.proof ? ownedSidecars(abs, hash2).map((s) => posixRel(outDirAbs, s)) : [],
        present: false
      });
      continue;
    }
    if (!st.isFile()) {
      skip("not a regular file");
      continue;
    }
    let bytes;
    try {
      bytes = fs17.readFileSync(abs);
    } catch {
      skip("not readable");
      continue;
    }
    const hash = getCacheKey(bytes);
    if (item.proof ? hash !== item.proof.hash : bytes.length !== item.recordedBytes) {
      skip("bytes changed since they were recorded (not owned)");
      continue;
    }
    candidates.push({
      class: item.class,
      rel: item.rel,
      bytes: bytes.length,
      hash,
      generations: item.generations,
      sidecars: ownedSidecars(abs, hash).map((s) => posixRel(outDirAbs, s)),
      present: true
    });
  }
  candidates.sort((a, b) => a.class !== b.class ? a.class === "safe" ? -1 : 1 : byKey(a.rel, b.rel));
  skipped.sort((a, b) => byKey(a.rel, b.rel));
  const anchor = state?.chain.tip?.entry ?? "-";
  const releaseGenerations = input.safeOnly ? [] : [...selected].sort(byKey).map((genId) => ({
    genId,
    rels: candidates.filter((c) => c.class === "force" && c.generations.includes(genId)).map((c) => c.rel)
  }));
  const notes = state ? state.chain.notes.slice() : [];
  if (state?.chain.pendingPurge) notes.push("an interrupted purge awaits its receipt; executing records it first, so run the dry run again after it");
  return {
    outDir: outDirAbs,
    statsHash,
    anchor,
    generations: retained.map(([genId, record]) => {
      let bytes = 0;
      for (const proof of Object.values(record.files)) bytes += proof.bytes;
      return {
        gen: genId,
        kind: record.kind,
        unclosable: record.unclosable,
        supersededAt: state?.history.supersededAt.get(genId) ?? "",
        selected: selected.has(genId),
        files: Object.keys(record.files).length,
        bytes
      };
    }),
    candidates,
    skipped,
    listHash: listHashOf(statsHash, anchor, candidates),
    notes,
    releaseGenerations
  };
}
function planOutputPurge(input) {
  const proven = proveActiveStats(input);
  return planFromState(input, proven, openRetentionState(input, proven, null, (/* @__PURE__ */ new Date()).toISOString()));
}
async function executeOutputPurge(input) {
  const lease = await acquireOutputLease({
    ionifyDir: input.ionifyDir,
    projectRoot: input.projectRoot,
    outDirAbs: path19.resolve(input.outDirAbs),
    op: "purge",
    ...input.leaseWaitMs !== void 0 ? { waitMs: input.leaseWaitMs } : {}
  });
  try {
    const at = (/* @__PURE__ */ new Date()).toISOString();
    const leased = input.readEvidence ? { ...input, evidence: input.readEvidence() } : input;
    const proven = proveActiveStats(leased);
    const state = openRetentionState(leased, proven, lease, at);
    const plan = planFromState(leased, proven, state);
    if (input.confirm !== plan.listHash) {
      throw new PurgeOutputsError(
        "IONIFY_PURGE_CONFIRM_MISMATCH",
        "--confirm does not match the current candidate list (it changed, or it was never listed); run the dry run again"
      );
    }
    const force = plan.candidates.some((c) => c.class === "force");
    if (force && !input.forceReachable) {
      throw new PurgeOutputsError(
        "IONIFY_PURGE_FORCE_REQUIRED",
        "the list removes reachable files of retained generations, which may break older deployed clients; pass --force-reachable to proceed, or list --safe-only"
      );
    }
    const result = { removed: [], released: [], sidecars: [], left: [], receipt: null };
    if (!state || !plan.candidates.length && !plan.releaseGenerations.length) return { plan, result };
    const start = beginRetentionPurge(state.chain, {
      candidates: plan.candidates.map((c) => ({ rel: c.rel, hash: c.hash, bytes: c.bytes })),
      releaseGenerations: plan.releaseGenerations,
      listHash: plan.listHash,
      force,
      at
    });
    const outcomes = /* @__PURE__ */ new Map();
    const touched = /* @__PURE__ */ new Set();
    const publicDirAbs = input.publicDirAbs ? path19.resolve(input.publicDirAbs) : null;
    const keep = (rel, kept, reason) => {
      outcomes.set(rel, { kept });
      result.left.push({ rel, reason });
    };
    const removeSidecars = (abs, hash) => {
      if (hash === "-") return;
      for (const sidecar of ownedSidecars(abs, hash)) {
        try {
          fs17.unlinkSync(sidecar);
          result.sidecars.push(posixRel(plan.outDir, sidecar));
        } catch {
        }
      }
    };
    for (const candidate of plan.candidates) {
      const abs = path19.join(plan.outDir, ...candidate.rel.split("/"));
      if (!isSafeOutputRel(candidate.rel) || !isInside(plan.outDir, abs) || isInside(input.ionifyDir, abs) || publicDirAbs && isInside(publicDirAbs, abs)) {
        keep(candidate.rel, "not-owned", "path guard");
        continue;
      }
      let st;
      try {
        st = fs17.lstatSync(abs);
      } catch (err) {
        if (err.code !== "ENOENT") {
          keep(candidate.rel, "failed", "not readable at removal time");
          continue;
        }
        st = null;
      }
      if (!st) {
        removeSidecars(abs, candidate.hash);
        outcomes.set(candidate.rel, "absent");
        result.released.push(candidate.rel);
        continue;
      }
      if (!st.isFile() || !candidate.present) {
        keep(candidate.rel, "changed", candidate.present ? "not a regular file at removal time" : "present again since the dry run");
        continue;
      }
      let bytes;
      try {
        bytes = fs17.readFileSync(abs);
      } catch {
        keep(candidate.rel, "failed", "not readable at removal time");
        continue;
      }
      if (getCacheKey(bytes) !== candidate.hash) {
        keep(candidate.rel, "changed", "bytes changed since the dry run");
        continue;
      }
      removeSidecars(abs, candidate.hash);
      try {
        fs17.unlinkSync(abs);
        outcomes.set(candidate.rel, "removed");
        result.removed.push(candidate.rel);
        touched.add(path19.dirname(abs));
      } catch (err) {
        keep(candidate.rel, "failed", `remove failed: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
    const receipt = finishRetentionPurge(state.chain, start, outcomes, (/* @__PURE__ */ new Date()).toISOString());
    result.receipt = receipt.entry.seq;
    for (const dir of [...touched].sort((a, b) => b.length - a.length)) {
      let cursor = dir;
      while (cursor !== plan.outDir && isInside(plan.outDir, cursor)) {
        try {
          fs17.rmdirSync(cursor);
        } catch {
          break;
        }
        cursor = path19.dirname(cursor);
      }
    }
    return { plan, result };
  } finally {
    lease.release();
  }
}
function checkFromState(proven, state, hash) {
  const { outDirAbs, statsHash, stats } = proven;
  const current = currentPaths(outDirAbs, stats);
  const currentGen = generationId(listedOutputs(stats));
  const sizeOf = (rel) => {
    try {
      const st = fs17.lstatSync(path19.join(outDirAbs, ...rel.split("/")));
      return st.isFile() ? st.size : null;
    } catch {
      return null;
    }
  };
  const report = {
    outDir: outDirAbs,
    statsHash,
    anchor: state?.chain.tip?.entry ?? "-",
    entries: state?.history.entries ?? 0,
    generations: [],
    missingMarkers: [],
    uncorroboratedMarkers: state?.history.uncorroborated.slice() ?? [],
    obligations: { files: 0, recordedBytes: 0, presentFiles: 0, onDiskBytes: 0, missing: [] },
    recordedTotals: state ? { ...state.chain.totals } : null,
    computedTotals: { generations: 0, files: 0, bytes: 0, sidecarBytes: 0 },
    accounting: "unverified",
    unreconciled: state?.chain.unreconciled ? { ...state.chain.unreconciled } : null,
    otherEpochs: state ? otherRetentionEpochs(state.chain) : [],
    notes: state?.chain.notes.slice() ?? []
  };
  if (!state) return report;
  const missingMarkers = /* @__PURE__ */ new Set();
  for (const [genId, record] of state.records) {
    if (genId === currentGen) continue;
    report.computedTotals.generations += 1;
    const row = {
      gen: genId,
      kind: record.kind,
      unclosable: record.unclosable,
      supersededAt: state.history.supersededAt.get(genId) ?? "",
      files: 0,
      bytes: 0,
      present: 0,
      missing: [],
      changed: []
    };
    for (const [rel, proof] of Object.entries(record.files)) {
      row.files += 1;
      row.bytes += proof.bytes;
      if (!state.history.obligations.has(rel) && !state.history.released.has(rel)) missingMarkers.add(rel);
      const size = sizeOf(rel);
      if (size === null) {
        row.missing.push(rel);
        continue;
      }
      row.present += 1;
      if (size !== proof.bytes) row.changed.push(rel);
      else if (hash) {
        try {
          if (getCacheKey(fs17.readFileSync(path19.join(outDirAbs, ...rel.split("/")))) !== proof.hash) row.changed.push(rel);
        } catch {
          row.changed.push(rel);
        }
      }
    }
    report.generations.push(row);
  }
  report.missingMarkers = [...missingMarkers].sort(byKey);
  for (const [rel, marker] of state.history.obligations) {
    if (current.has(rel)) continue;
    report.obligations.files += 1;
    report.obligations.recordedBytes += marker.b;
    report.computedTotals.files += 1;
    report.computedTotals.bytes += marker.b;
    report.computedTotals.sidecarBytes += marker.s;
    const size = sizeOf(rel);
    if (size === null) report.obligations.missing.push(rel);
    else {
      report.obligations.presentFiles += 1;
      report.obligations.onDiskBytes += size;
    }
  }
  report.obligations.missing.sort(byKey);
  const t = report.recordedTotals;
  const c = report.computedTotals;
  const equal = t.generations === c.generations && t.files === c.files && t.bytes === c.bytes && t.sidecarBytes === c.sidecarBytes;
  report.accounting = equal && !report.missingMarkers.length && !report.uncorroboratedMarkers.length && !report.unreconciled ? "reconciled" : "unreconciled";
  if (state.chain.pendingPurge) report.notes.push("an interrupted purge awaits its receipt (the next build or purge records it)");
  return report;
}
function checkRetainedOutputs(input) {
  const proven = proveActiveStats(input);
  return checkFromState(proven, openRetentionState(input, proven, null, (/* @__PURE__ */ new Date()).toISOString()), !!input.hash);
}
async function repairRetainedOutputsIndex(input) {
  const lease = await acquireOutputLease({
    ionifyDir: input.ionifyDir,
    projectRoot: input.projectRoot,
    outDirAbs: path19.resolve(input.outDirAbs),
    op: "index-repair",
    ...input.leaseWaitMs !== void 0 ? { waitMs: input.leaseWaitMs } : {}
  });
  try {
    const at = (/* @__PURE__ */ new Date()).toISOString();
    const proven = proveActiveStats(input);
    const state = openRetentionState(input, proven, lease, at);
    if (!state) return checkFromState(proven, null, !!input.hash);
    const repaired = repairRetentionIndex(state.chain, {
      history: state.history,
      records: state.records,
      current: currentPaths(proven.outDirAbs, proven.stats),
      currentGenId: generationId(listedOutputs(proven.stats)),
      at
    });
    const walked = readRetentionHistory(state.chain);
    if (!walked.ok) throw unproven(walked.reason);
    const report = checkFromState(proven, { ...state, history: walked.history }, !!input.hash);
    report.repaired = repaired.repaired;
    return report;
  } finally {
    lease.release();
  }
}

// src/cli/commands/purge-outputs.ts
function printCheck(report) {
  logInfo(`[purge-outputs] --check ${report.outDir} (proven build.stats.json ${report.statsHash.slice(0, 16)}\u2026, ${report.entries} journal entr${report.entries === 1 ? "y" : "ies"})`);
  for (const note of report.notes) logInfo(`[purge-outputs] ${note}`);
  for (const g of report.generations) {
    logInfo(
      `[purge-outputs] generation ${g.gen}${g.kind === "legacy" ? " (legacy)" : ""}${g.unclosable ? " (retained whole)" : ""} superseded ${g.supersededAt || "?"}: ${g.files} file(s), ${g.bytes} bytes; present ${g.present}, missing ${g.missing.length}, changed ${g.changed.length}`
    );
    for (const rel of g.missing) logInfo(`  missing  ${rel}`);
    for (const rel of g.changed) logInfo(`  changed  ${rel}`);
  }
  const o = report.obligations;
  logInfo(
    `[purge-outputs] retained obligations (not current): ${o.files} file(s), ${o.recordedBytes} bytes recorded; ${o.presentFiles} on disk, ${o.onDiskBytes} bytes on disk; ${o.missing.length} missing`
  );
  const r = report.recordedTotals;
  const c = report.computedTotals;
  if (r) {
    const same = r.generations === c.generations && r.files === c.files && r.bytes === c.bytes && r.sidecarBytes === c.sidecarBytes;
    logInfo(
      `[purge-outputs] totals recorded ${r.generations} gen / ${r.files} files / ${r.bytes} bytes / ${r.sidecarBytes} sidecar bytes; recomputed ${c.generations} / ${c.files} / ${c.bytes} / ${c.sidecarBytes}${same ? " (equal)" : " (differ)"}`
    );
  }
  if (report.unreconciled) {
    logWarn(`[purge-outputs] a build recorded at ${report.unreconciled.at} that the totals may not be exact: ${report.unreconciled.reason}`);
  }
  if (report.accounting === "reconciled") {
    logInfo("[purge-outputs] accounting: reconciled (recorded totals equal the journal-corroborated obligations; every retained file has its marker)");
  } else if (report.accounting === "unreconciled") {
    logWarn(
      "[purge-outputs] accounting: unreconciled \u2014 the recorded totals are not established as exact; nothing is removed on their word. `ionify purge-outputs --check --repair-index` reconciles them"
    );
  } else {
    logInfo("[purge-outputs] accounting: unverified (no proven retention state)");
  }
  if (report.missingMarkers.length) {
    logWarn(`[purge-outputs] ${report.missingMarkers.length} retained file(s) have no membership marker; \`--check --repair-index\` restores them`);
    for (const rel of report.missingMarkers) logInfo(`  marker   ${rel}`);
  }
  if (report.uncorroboratedMarkers.length) {
    logWarn(`[purge-outputs] ${report.uncorroboratedMarkers.length} membership marker(s) are not corroborated by the journal (ignored by purge)`);
  }
  if (report.otherEpochs.length) {
    logInfo(`[purge-outputs] other retention histories left in place (not purgeable): ${report.otherEpochs.join(", ")}`);
  }
  if (report.repaired) logInfo(`[purge-outputs] repaired ${report.repaired.length} membership marker(s) (index-repair entry recorded)`);
}
async function runPurgeOutputsCommand(options = {}) {
  const config = await loadIonifyConfig(process.cwd(), options.mode ?? "production");
  const projectRootOverride = config?.root ? path20.resolve(config.root) : null;
  const workspace = resolveWorkspace(projectRootOverride ?? process.cwd(), { projectRootOverride });
  const stateOwner = workspaceStateApplicationConflict(workspace);
  if (stateOwner !== null) {
    const err = new WorkspaceApplicationConflictError(workspace.ionifyDir, stateOwner, workspace.projectRelPath);
    logError(`[purge-outputs] ${err.message}`);
    throw err;
  }
  const outDirAbs = resolveBuildOutDir({
    cliOutDir: options.outDir,
    config,
    cwd: process.cwd(),
    projectRoot: workspace.projectRoot
  }).outDirAbs;
  const publicDirAbs = resolvePublicDir(workspace.projectRoot, config?.publicDir);
  const readEvidence = () => {
    const record = readProductionReadinessRecord(workspace.ionifyDir);
    return record && record.proofs.workspace.workspaceRoot === workspace.workspaceRoot && record.proofs.workspace.projectRoot === workspace.projectRoot ? record.proofs.dist : null;
  };
  const input = {
    outDirAbs,
    ionifyDir: workspace.ionifyDir,
    projectRoot: workspace.projectRoot,
    publicDirAbs,
    evidence: readEvidence(),
    generations: options.generation,
    safeOnly: !!options.safeOnly
  };
  const fail = (err) => {
    if (err instanceof PurgeOutputsError) logError(`[purge-outputs] ${err.code}: ${err.message}`);
    else if (err instanceof OutputBusyError || err instanceof OutputLeaseUnsafeError) logError(`[purge-outputs] ${err.message}`);
    throw err;
  };
  if (options.check || options.repairIndex) {
    let report;
    try {
      report = options.repairIndex ? await repairRetainedOutputsIndex({ ...input, hash: !!options.hash }) : checkRetainedOutputs({ ...input, hash: !!options.hash });
    } catch (err) {
      return fail(err);
    }
    if (options.json) console.log(JSON.stringify(report, null, 2));
    else printCheck(report);
    return { plan: null, executed: false, result: null, check: report };
  }
  let plan;
  try {
    plan = planOutputPurge(input);
  } catch (err) {
    return fail(err);
  }
  const safe = plan.candidates.filter((c) => c.class === "safe");
  const force = plan.candidates.filter((c) => c.class === "force");
  const sum = (list) => list.reduce((n, c) => n + (c.present ? c.bytes : 0), 0);
  const state = (c) => c.present ? "" : "  (absent: release of a missing obligation)";
  if (options.json) {
    console.log(JSON.stringify({ ...plan, executed: false }, null, 2));
  } else {
    logInfo(`[purge-outputs] ${plan.outDir} (proven build.stats.json ${plan.statsHash.slice(0, 16)}\u2026, retention ${plan.anchor.slice(0, 16)})`);
    for (const note of plan.notes) logInfo(`[purge-outputs] ${note}`);
    for (const g of plan.generations) {
      logInfo(
        `[purge-outputs] generation ${g.gen}${g.kind === "legacy" ? " (legacy)" : ""}${g.unclosable ? " (retained whole)" : ""} superseded ${g.supersededAt || "?"}, ${g.files} file(s), ${g.bytes} bytes${g.selected ? "" : " \u2014 not selected"}`
      );
    }
    logInfo(
      `[purge-outputs] safe: ${safe.length} file(s), ${sum(safe)} bytes on disk \u2014 unreachable from the current generation and every retained root, or recorded outside every retained generation`
    );
    for (const c of safe) logInfo(`  safe   ${c.rel}  ${c.bytes} bytes  ${c.hash}  sidecars=${c.sidecars.length}${state(c)}`);
    logInfo(
      `[purge-outputs] force: ${force.length} file(s), ${sum(force)} bytes on disk \u2014 reachable files of retained generations; removing them may break older deployed clients`
    );
    for (const c of force) {
      logInfo(
        `  force  ${c.rel}  ${c.bytes} bytes  ${c.hash}  gen=${c.generations.map((g) => g.slice(0, 12)).join(",")}  sidecars=${c.sidecars.length}${state(c)}`
      );
    }
    for (const s of plan.skipped) logInfo(`  skip   ${s.rel}  (${s.reason})`);
    logInfo(`[purge-outputs] candidate list hash: ${plan.listHash}`);
  }
  if (!options.confirm) {
    if (!options.json) {
      logInfo(
        `[purge-outputs] Dry run: nothing was removed. To remove exactly this list, run again with --confirm ${plan.listHash}` + (force.length ? " --force-reachable" : "")
      );
    }
    return { plan, executed: false, result: null };
  }
  let executed;
  try {
    executed = await executeOutputPurge({ ...input, readEvidence, confirm: options.confirm, forceReachable: !!options.forceReachable });
  } catch (err) {
    return fail(err);
  }
  const result = executed.result;
  logInfo(
    `[purge-outputs] Removed ${result.removed.length} file(s) and ${result.sidecars.length} sidecar(s); released ${result.released.length} missing obligation(s)` + (result.receipt !== null ? `; receipt recorded (journal entry ${result.receipt})` : "") + ". build.stats.json and the readiness record were not modified."
  );
  if (result.left.length) {
    logWarn(`[purge-outputs] Left ${result.left.length} file(s): ${result.left.map((l) => `${l.rel} (${l.reason})`).join(", ")}`);
  }
  return { plan: executed.plan, executed: true, result };
}

// src/cli/main.ts
if (!process.env.NODE_COMPILE_CACHE) {
  const home = process.env.HOME ?? process.env.USERPROFILE ?? "";
  if (home) process.env.NODE_COMPILE_CACHE = home + "/.ionify/global/compile-cache";
}
function resolveCliVersion() {
  try {
    const here = dirname(fileURLToPath2(import.meta.url));
    const pkg = JSON.parse(readFileSync(join(here, "..", "..", "package.json"), "utf8"));
    return typeof pkg?.version === "string" && pkg.version.length > 0 ? pkg.version : "0.0.0";
  } catch {
    return "0.0.0";
  }
}
var program = new Command();
function validateEnvFlag(cmd, value) {
  if (value === "development" || value === "production") return value;
  logError(`${cmd}: --env must be 'development' or 'production' (got '${value}')`);
  process.exit(1);
}
function logPushCommandError(err) {
  if (err instanceof CloudApiError && err.statusCode === 401) {
    logError(formatCloudAuthError("Push"));
    return;
  }
  if (err instanceof CloudApiError && err.statusCode === 429) {
    logError(formatCloudQuotaError("Push", "cloud request", err));
    return;
  }
  logError("Push failed", err);
}
function logHydrateCommandError(err) {
  if (err instanceof CloudApiError && err.statusCode === 401) {
    logError(formatCloudAuthError("Hydrate"));
    return;
  }
  if (err instanceof CloudApiError && err.statusCode === 429) {
    logError(formatCloudQuotaError("Hydrate", "cloud request", err));
    return;
  }
  logError("Hydrate failed", err);
}
program.name("ionify").description("Ionify \u2013 Instant, Intelligent, Unified Build Engine").version(resolveCliVersion());
program.command("dev").description("Start Ionify development server").option("-p, --port <port>", "Port to run the server on", "5173").option("-m, --mode <mode>", "Environment mode, loads .env.<mode> file (default: development)").option("--hydrate", "Not available for Dev yet: prints a notice and starts normally").option("--hydrate-tier1", "Not available for Dev yet: prints a notice and starts normally").option("--namespace <name>", "Tier-1 namespace for hydration (overrides config.cloud.namespace)").option("--concurrency <n>", "Upload/download concurrency for cloud ops", parseInt).action(async (options) => {
  try {
    if (options.hydrate || options.hydrateTier1) {
      logWarn("Dev cannot use Ionify Cloud artifacts yet: nothing was downloaded, and dependencies are prepared locally.");
    }
    const port = parseInt(options.port, 10);
    await startDevServer({ port, mode: options.mode });
  } catch (err) {
    logError("Failed to start dev server", err);
    process.exit(1);
  }
});
program.command("build").description("Create production build using Ionify bundler").option("-o, --out-dir <dir>", "Output directory (default: config build.outDir, then config outDir, then dist)").option("-m, --mode <mode>", "Environment mode, loads .env.<mode> while keeping production build semantics").option("--push", "Push artifacts to Ionify Cloud after build (Tier-1 + Tier-2 by default)").option("--tier1", "With --push: push only Tier-1 (source transforms)").option("--tier2", "With --push: push only Tier-2 (CDC deps cache)").option("--hydrate", "Hydrate Tier-2 deps from cloud before building").option("--hydrate-tier1", "Also hydrate Tier-1 source transforms before building").option("--namespace <name>", "Tier-1 namespace name (overrides config.cloud.namespace)").option("--concurrency <n>", "Upload/download concurrency for cloud ops", parseInt).action(async (options) => {
  try {
    if (options.mode) {
      process.env.MODE = options.mode;
      process.env.IONIFY_MODE = options.mode;
    }
    if (options.hydrate || options.hydrateTier1) {
      try {
        await runHydrateCommand({
          tier1: !!options.hydrateTier1,
          tier2: !options.hydrateTier1 || !!options.hydrate,
          namespace: options.namespace,
          concurrency: options.concurrency,
          env: "production"
        });
      } catch (err) {
        logHydrateCommandError(err);
        logWarn("Building without Ionify Cloud artifacts.");
      }
    }
    await runBuildCommand({ outDir: options.outDir, mode: options.mode, ownsProcess: true });
    if (options.push) {
      try {
        await runPushCommand({
          tier1: !!options.tier1,
          tier2: !!options.tier2,
          concurrency: options.concurrency,
          namespace: options.namespace,
          outDir: options.outDir
        });
      } catch (err) {
        logPushCommandError(err);
        process.exit(1);
      }
    }
  } catch {
    process.exit(1);
  }
});
program.command("publish").description("Publish production contracts or artifacts into .ionify without writing build output").option("-m, --mode <mode>", "Environment mode, loads .env.<mode> while keeping production publication semantics").option("--contracts", "Publish Production Contracts (graph, plan, dependency contracts, transform artifacts)").option("--artifacts", "Publish Production Artifacts (contracts plus chunk artifacts)").addOption(new Option("--phase <phase>", "Internal compatibility alias: A/contracts or B/artifacts").hideHelp()).action(async (options) => {
  try {
    await runPublishCommand({
      mode: options.mode,
      phase: options.phase,
      contracts: !!options.contracts,
      artifacts: !!options.artifacts
    });
  } catch {
    process.exit(1);
  }
});
program.command("push").description("Push build artifacts to Ionify Cloud (Tier-1 + Tier-2 by default)").option("--tier1", "Push only Tier-1 (source transform blobs + manifest)").option("--tier2", "Push only Tier-2 (CDC deps cache session)").option("--namespace <name>", "Tier-1 namespace name (overrides config.cloud.namespace)").option("--env <env>", "Restrict push to a single env (development|production); default: every verified env on disk").option("--concurrency <n>", "Upload concurrency", parseInt).action(async (options) => {
  try {
    const env = options.env ? validateEnvFlag("push", options.env) : void 0;
    await runPushCommand({
      tier1: !!options.tier1,
      tier2: !!options.tier2,
      namespace: options.namespace,
      concurrency: options.concurrency,
      env
    });
  } catch (err) {
    logPushCommandError(err);
    process.exit(1);
  }
});
program.command("optimize-all").description("Fully optimize every dependency without starting dev or pushing").option("--env <env>", "Env to optimize (development|production); default: NODE_ENV or development").action(async (options) => {
  try {
    const env = options.env ? validateEnvFlag("optimize-all", options.env) : void 0;
    const { runOptimizeAllCommand } = await import("../optimize-all-WQ6BQQOY.js");
    await runOptimizeAllCommand({ env });
  } catch (err) {
    logError("optimize-all failed", err);
    process.exit(1);
  }
});
program.command("hydrate").description("Hydrate artifacts from Ionify Cloud (Tier-1 + Tier-2 by default)").option("--tier1", "Hydrate only Tier-1 (source transform blobs from manifest)").option("--tier2", "Hydrate only Tier-2 (CDC deps cache)").option("--namespace <name>", "Tier-1 namespace name (overrides config.cloud.namespace)").option("--env <env>", "Env to hydrate (development|production); default: NODE_ENV or production").option("--concurrency <n>", "Download concurrency", parseInt).action(async (options) => {
  try {
    const env = options.env ? validateEnvFlag("hydrate", options.env) : void 0;
    await runHydrateCommand({
      tier1: !!options.tier1,
      tier2: !!options.tier2,
      namespace: options.namespace,
      concurrency: options.concurrency,
      env
    });
  } catch (err) {
    logHydrateCommandError(err);
    process.exit(1);
  }
});
program.command("login").description("Log in to Ionify Cloud (auth only; project binding is separate)").option("--api <url>", "Ionify Cloud API URL").option("--token <token>", "Existing project token from the dashboard").action(async (options) => {
  try {
    await runLoginCommand({
      apiUrl: options.api,
      token: options.token
    });
  } catch (err) {
    logError("Login failed", err);
    process.exit(1);
  }
});
program.command("bind").description("Bind the current folder to an Ionify Cloud project").requiredOption("--project <projectId>", "Project ID from the dashboard").option("--api <url>", "Ionify Cloud API URL").option("--slug <slug>", "Project slug/name used in the Fingerprint V1 hash").option("--allow-local", "Create a local_unverified binding when no git remote exists").action(async (options) => {
  try {
    await runBindCommand({
      projectId: options.project,
      apiUrl: options.api,
      slug: options.slug,
      allowLocal: !!options.allowLocal
    });
  } catch (err) {
    logError("Bind failed", err);
    process.exit(1);
  }
});
program.command("status").description("Show local binding and Ionify Cloud project status").option("--json", "Print machine-readable status JSON").action(async (options) => {
  try {
    await runStatusCommand({ json: !!options.json });
  } catch (err) {
    logError("Status failed", err);
    process.exit(1);
  }
});
program.command("logout").description("Log out from Ionify Cloud").action(() => runLogoutCommand());
program.command("whoami").description("Show current Ionify Cloud identity").action(async () => {
  try {
    await runWhoamiCommand();
  } catch (err) {
    logError("whoami failed", err);
    process.exit(1);
  }
});
program.command("purge-outputs").description("List (dry run) or remove retained earlier published outputs in the build output directory; never touches .ionify").option("-o, --out-dir <dir>", "Output directory (default: config build.outDir, then config outDir, then dist)").option("-m, --mode <mode>", "Config mode used to resolve root/publicDir", "production").option("-g, --generation <id>", "Purge only this retained generation (id prefix; repeatable)", (value, prev = []) => [...prev, value]).option("--safe-only", "List only files proven unreachable from every current and retained root").option("--confirm <hash>", "Remove exactly the candidate list whose hash the dry run printed").option("--force-reachable", "Also remove reachable files of retained generations (may break older deployed clients)").option("--check", "Report every retained generation's present, missing and changed files and the on-disk bytes (writes nothing)").option("--hash", "With --check: also compare the content hash of each present retained file").option("--repair-index", "With --check: re-create missing membership markers from the generation records").option("--json", "Print the candidate list (or the check report) as JSON").action(async (options) => {
  try {
    await runPurgeOutputsCommand({
      outDir: options.outDir,
      mode: options.mode,
      generation: options.generation,
      safeOnly: !!options.safeOnly,
      confirm: options.confirm,
      forceReachable: !!options.forceReachable,
      check: !!options.check,
      hash: !!options.hash,
      repairIndex: !!options.repairIndex,
      json: !!options.json
    });
  } catch {
    process.exit(1);
  }
});
program.command("migrate").description("Convert a Vite project to Ionify (config + scripts), with backups + a report").option("-f, --force", "Overwrite an existing ionify.config.ts (a .bak is kept)").option("-C, --cwd <dir>", "Project directory to migrate (defaults to current directory)").option("--upgrade", "Depend on the latest Ionify release instead of this CLI's own release").action(async (options) => {
  try {
    await runMigrateCommand({ cwd: options.cwd, force: !!options.force, upgrade: !!options.upgrade });
  } catch (err) {
    logError("Migration failed", err);
    process.exit(1);
  }
});
program.command("add").description("Add a copy-paste component to your project (shadcn-style, Ionify-native)").argument("[component]", "Component name, e.g. button").option("--list", "List available components").option("-d, --dir <dir>", "Target directory", "src/components/ui").option("-f, --force", "Overwrite if file exists").action(async (component, options) => {
  try {
    await runAddCommand(component, {
      list: !!options.list,
      dir: options.dir,
      force: !!options.force
    });
  } catch (err) {
    logError("Failed to add component", err);
    process.exit(1);
  }
});
program.command("analyze").description("Inspect graph, build, packs, routes, and Phase B analyzer findings").option("--json", "Output summary as JSON").option("--verbose", "Show full detailed analyzer sections after the summary").option("--section <name>", "Focus on one section: graph, build, deps, packs, routes, findings").option("-l, --limit <count>", "Limit list outputs", "10").option("--top <count>", "Alias for --limit").option("--graph", "Show graph summary").option("--tree", "Include dependency tree in graph summary").option("--deps", "Alias for --tree").option("--build", "Show build manifest/build.stats summary").option("--packs", "Show vendor-pack summary").option("--routes", "Show route-hint summary").option("--findings", "Show duplicate, bloat, and suggestion findings").option("--deps-hash <hash>", "Pin analyzer pack summary to a specific depsHash").option("--out-dir <dir>", "Build output directory to inspect (default: config build.outDir, then config outDir, then dist)").action(async (options) => {
  try {
    const rawLimit = options.top ?? options.limit ?? "10";
    const limit = parseInt(rawLimit, 10);
    const section = typeof options.section === "string" && options.section.length > 0 ? options.section.toLowerCase() : void 0;
    if (section && !["graph", "build", "deps", "packs", "routes", "findings"].includes(section)) {
      throw new Error(`Invalid --section value "${options.section}"`);
    }
    await runAnalyzeCommand({
      json: !!options.json,
      verbose: !!options.verbose,
      section,
      limit: Number.isFinite(limit) ? limit : 10,
      graph: !!options.graph,
      tree: !!options.tree,
      deps: !!options.deps,
      build: !!options.build,
      packs: !!options.packs,
      routes: !!options.routes,
      findings: !!options.findings,
      depsHash: options.depsHash,
      outDir: options.outDir
    });
  } catch (err) {
    logError("Analyzer failed", err);
    process.exit(1);
  }
});
program.parse(process.argv);
