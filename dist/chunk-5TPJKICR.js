#!/usr/bin/env node
import {
  DEPS_RUNTIME_PREFIX,
  MODULE_PREFIX,
  SourceCompilerRequiredError,
  browserBuiltinRefusal,
  browserEmptyModuleUrl,
  cacheDepRegistration,
  computeSubpathFromEntryPath,
  formatDepsRuntimeUrl,
  getCasArtifactPath,
  getDepEntry,
  importableRuntimeGlobalProvider,
  importedNamesOfStatement,
  instrumentReactRefresh,
  isAssetExt,
  isAssetModuleExt,
  isCoreSingletonDepFileName,
  isJsonModulePath,
  isTypeDeclarationPath,
  linkedSourceBuiltinImport,
  linkedSourceModulePath,
  linkedSourceRuntimeGlobalImports,
  linkedSourceServingEnabled,
  localRuntimeGlobalsProvidedBy,
  ownImportCandidates,
  publicPathForFile,
  publicPathForSourceIdentity,
  registerDepEntry,
  requiredSourceCompiler,
  resolveImport,
  resolveImportFresh,
  runtimeGlobalImportDeclarations,
  sourceCompilerProvided,
  sourceCompilerRequiredMessage
} from "./chunk-SB46AKWX.js";
import {
  isCssLikeExt,
  loadSwc,
  native,
  tryBundleNodeModule,
  tryNativeTransform
} from "./chunk-3MCVXBBW.js";
import {
  getCacheKey
} from "./chunk-7GJVDNGL.js";
import {
  init_esm_shims
} from "./chunk-N7RHLGQS.js";

// src/core/loaders/js.ts
init_esm_shims();
import { init, parse as parse3 } from "es-module-lexer";

// src/core/deps/open-surface.ts
init_esm_shims();
import fs from "fs";
import { parse } from "es-module-lexer";
var VALUE_EXPORT = "__ionify_cjs_namespace";
var RECHECK_MS = 100;
var known = /* @__PURE__ */ new Map();
function stamp(file) {
  try {
    const stat = fs.statSync(file);
    return `${stat.mtimeMs}:${stat.size}`;
  } catch {
    return "";
  }
}
var unchanged = (fact) => fact.files.every(([file, was]) => was !== "" && stamp(file) === was);
function surfaceOf(fileName, seed) {
  const held = known.get(fileName);
  if (held && (Date.now() - held.checked < RECHECK_MS || unchanged(held.fact))) {
    held.checked = Date.now();
    return held.fact;
  }
  let fact = !held && seed && unchanged(seed) ? seed : null;
  if (!fact) {
    const entryPath = getDepEntry(fileName)?.entryPath;
    if (!entryPath || !native?.dependencySurfaceProbe) return null;
    const started = Date.now();
    const probe = native.dependencySurfaceProbe(entryPath);
    const read = (file) => {
      const was = stamp(file);
      return Number.parseFloat(was) >= started ? "" : was;
    };
    fact = { fileName, open: probe.open, files: probe.files.map((file) => [file, read(file)]) };
  }
  known.set(fileName, { fact, checked: Date.now() });
  return fact;
}
function surfaceFactsCurrent(facts) {
  return facts.every((fact) => surfaceOf(fact.fileName, fact)?.open === fact.open);
}
function isSurfaceFact(value) {
  return value !== null && typeof value === "object" && typeof value.fileName === "string" && typeof value.open === "boolean" && Array.isArray(value.files) && value.files.every((file) => Array.isArray(file) && typeof file[0] === "string" && typeof file[1] === "string");
}
var EXPORT_READER = `function __ionifyDependencyExport(ns, name, from) { if (ns == null) return undefined; if (Object.hasOwn(ns, name)) return ns[name]; const value = ns[Symbol.toStringTag] === "Module" ? ns.${VALUE_EXPORT} : ns; if (value) return value[name]; throw new SyntaxError(\`The requested module '\${from}' does not provide an export named '\${name}'\`); }`;
var NAMESPACE_READER = `function __ionifyDependencyNamespace(ns) { const value = ns?.${VALUE_EXPORT}; if (!value) return ns; const own = Object.keys(ns).filter((name) => name !== "default" && !name.startsWith("__ionify_") && !(name in value)); return own.length === 0 ? value : Object.create(value, Object.fromEntries(own.map((name) => [name, { enumerable: true, get: () => ns[name] }]))); }`;
function readClause(text) {
  const tokens = (text.match(/\/\*[^]*?\*\/|\/\/[^\n]*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[{},*]|[^\s{},*"'/]+/g) ?? []).filter(
    (token) => !token.startsWith("/*") && !token.startsWith("//")
  );
  const isExport = tokens[0] === "export";
  if (tokens.at(-1) !== "from") return null;
  const body = tokens.slice(1, -1);
  const clause = { names: [] };
  let at = 0;
  if (!isExport && body[at] !== "{" && body[at] !== "*") {
    clause.default = body[at++];
    if (body[at] === ",") at += 1;
  }
  if (body[at] === "*") {
    if (body[at + 1] !== "as") return null;
    clause.namespace = body[at + 2];
  } else if (body[at] === "{") {
    for (at += 1; at < body.length && body[at] !== "}"; at += 1) {
      if (body[at] === ",") continue;
      const name = body[at];
      const local = body[at + 1] === "as" ? body[at += 2] : name;
      clause.names.push([name, local]);
    }
  }
  return clause;
}
var nameOf = (token) => /^["']/.test(token) ? new Function(`return ${token}`)() : token;
function bindOpenSurfaces(code, dependencyOf) {
  const facts = /* @__PURE__ */ new Map();
  const edits = [];
  const reads = [];
  const readers = /* @__PURE__ */ new Set();
  let count = 0;
  for (const record of code.includes("/@deps/") ? parse(code)[0] : []) {
    const fileName = record.n ? dependencyOf(record.n) : null;
    if (!fileName || record.t !== 1 && record.t !== 2) continue;
    const clause = record.t === 1 ? readClause(code.slice(record.ss, record.s - 1)) : null;
    const bound = clause?.names.filter(([name]) => nameOf(name) !== "default") ?? [];
    if (record.t === 1 && !clause?.namespace && bound.length === 0) continue;
    const fact = surfaceOf(fileName);
    if (!fact) continue;
    facts.set(fileName, fact);
    if (!fact.open) continue;
    if (!clause) {
      readers.add(NAMESPACE_READER);
      edits.push({ at: record.se, end: record.se, text: ".then(__ionifyDependencyNamespace)" });
      continue;
    }
    const isExport = code.startsWith("export", record.ss);
    const ns = `__ionify_open_${count++}`;
    const exported = [];
    const bind = (local, value) => {
      if (!isExport) return reads.push(`const ${local} = ${value};`);
      const held = `${ns}_${exported.length}`;
      reads.push(`const ${held} = ${value};`);
      exported.push(`${held} as ${local}`);
    };
    const defaults = clause.names.filter(([name]) => nameOf(name) === "default").map(([, local]) => local);
    let ownDefault = clause.default;
    if (!ownDefault && defaults.length > 0) ownDefault = isExport ? `${ns}_default` : defaults.shift();
    for (const local of defaults) bind(local, ownDefault);
    if (clause.namespace) {
      readers.add(NAMESPACE_READER);
      bind(clause.namespace, `__ionifyDependencyNamespace(${ns})`);
    }
    if (bound.length > 0) readers.add(EXPORT_READER);
    for (const [name, local] of bound) {
      bind(local, `__ionifyDependencyExport(${ns}, ${JSON.stringify(nameOf(name))}, ${JSON.stringify(record.n)})`);
    }
    const replaced = code.slice(record.ss, record.s - 1);
    edits.push({
      at: record.ss,
      end: record.s - 1,
      // The lines of the clause stay, so no later line moves.
      text: `import ${ownDefault ? `${ownDefault}, ` : ""}* as ${ns} from ${"\n".repeat(replaced.split("\n").length - 1)}`
    });
    if (exported.length > 0) edits.push({ at: record.se, end: record.se, text: `; export { ${exported.join(", ")} }` });
  }
  const consulted = Array.from(facts.values()).sort((a, b) => a.fileName < b.fileName ? -1 : 1);
  if (edits.length === 0) return { code, facts: consulted };
  edits.unshift({ at: 0, end: 0, text: [...readers, ...reads, ""].join(" ") });
  edits.sort((a, b) => a.at - b.at);
  let out = "";
  let last = 0;
  for (const edit of edits) {
    out += code.slice(last, edit.at) + edit.text;
    last = edit.end;
  }
  return { code: out + code.slice(last), facts: consulted };
}

// src/core/deps/app-surface.ts
init_esm_shims();
import { createHash } from "crypto";
import { parse as parse2 } from "es-module-lexer";
var SURFACE_PARAM = "surface";
var syntheticExport = (name) => name === "__ionify_cjs_namespace" || name.startsWith("__ionify_cjs_value_");
function appSurfaceUrl(url) {
  const hash = url.indexOf("#");
  const base = hash === -1 ? url : url.slice(0, hash);
  return `${base}${base.includes("?") ? "&" : "?"}${SURFACE_PARAM}`;
}
function surfaceDependencyUrl(url) {
  const hash = url.indexOf("#");
  const base = hash === -1 ? url : url.slice(0, hash);
  for (const separator of ["&", "?"]) {
    const tail = `${separator}${SURFACE_PARAM}`;
    if (base.endsWith(tail) && base.startsWith(DEPS_RUNTIME_PREFIX)) return base.slice(0, -tail.length);
  }
  return null;
}
var IDENTIFIER = /^[A-Za-z_$][\w$]*$/;
var moduleExportName = (name) => IDENTIFIER.test(name) ? name : JSON.stringify(name);
function routeDependencyNamespacesToSurfaces(code) {
  if (!code.includes(DEPS_RUNTIME_PREFIX)) return code;
  let records;
  try {
    [records] = parse2(code);
  } catch {
    return code;
  }
  const edits = [];
  for (const record of records) {
    const url = record.n;
    if (typeof url !== "string" || !url.startsWith(DEPS_RUNTIME_PREFIX) || surfaceDependencyUrl(url) !== null) continue;
    if (record.t === 1) {
      if (code.slice(record.s, record.e) !== url) continue;
      const clause = code.slice(record.ss, record.s - 1);
      const namespace = /^import\s*(?:[\w$]+\s*,\s*)?\*\s*as\s+([\w$]+)\s+from\s*$/.exec(clause);
      const star = /^export\s*\*/.test(clause);
      if (!(namespace && !namespace[1].startsWith("__ionify_open_")) && !star) continue;
      edits.push({ at: record.s, end: record.e, text: appSurfaceUrl(url) });
    } else if (record.t === 2) {
      if (code.startsWith(".then(__ionifyDependencyNamespace)", record.se)) continue;
      const quote = code[record.s];
      if (quote !== '"' && quote !== "'" || code.slice(record.s + 1, record.e - 1) !== url || code[record.e - 1] !== quote) continue;
      edits.push({ at: record.s + 1, end: record.e - 1, text: appSurfaceUrl(url) });
    }
  }
  if (edits.length === 0) return code;
  let out = "";
  let last = 0;
  for (const edit of edits) {
    out += code.slice(last, edit.at) + edit.text;
    last = edit.end;
  }
  return out + code.slice(last);
}
function patternNames(pattern, into) {
  if (!pattern) return;
  switch (pattern.type) {
    case "Identifier":
      into.push(pattern.value);
      return;
    case "BindingIdentifier":
      into.push(pattern.value ?? pattern.id?.value);
      return;
    case "AssignmentPattern":
      patternNames(pattern.left, into);
      return;
    case "RestElement":
      patternNames(pattern.argument, into);
      return;
    case "ArrayPattern":
      for (const element of pattern.elements ?? []) patternNames(element, into);
      return;
    case "ObjectPattern":
      for (const property of pattern.properties ?? []) {
        if (property.type === "KeyValuePatternProperty") patternNames(property.value, into);
        else if (property.type === "AssignmentPatternProperty") into.push(property.key.value);
        else if (property.type === "RestElement") patternNames(property.argument, into);
      }
      return;
  }
}
var nameOfExport = (node) => node ? typeof node.value === "string" ? node.value : null : null;
var surfaces = /* @__PURE__ */ new Map();
function dependencyAppSurfaceModule(code, url) {
  const key = `${url}\0${createHash("sha1").update(code).digest("hex")}`;
  const held = surfaces.get(key);
  if (held !== void 0) return held;
  const ast = loadSwc().parseSync(code, {
    syntax: "ecmascript",
    jsx: false,
    // `importAssertions` is the same field in swc's parse options: naming both is refused.
    importAttributes: true,
    target: "esnext"
  });
  const names = [];
  const stars = [];
  for (const item of ast?.body ?? []) {
    switch (item?.type) {
      case "ExportDeclaration": {
        const declaration = item.declaration;
        if (declaration?.type === "VariableDeclaration") {
          for (const declarator of declaration.declarations ?? []) patternNames(declarator.id, names);
        } else if (declaration?.identifier?.value) {
          names.push(declaration.identifier.value);
        }
        break;
      }
      case "ExportNamedDeclaration":
        for (const specifier of item.specifiers ?? []) {
          const name = specifier.type === "ExportSpecifier" ? nameOfExport(specifier.exported) ?? nameOfExport(specifier.orig) : specifier.type === "ExportNamespaceSpecifier" ? nameOfExport(specifier.name) : nameOfExport(specifier.exported);
          if (name !== null) names.push(name);
        }
        break;
      case "ExportDefaultDeclaration":
      case "ExportDefaultExpression":
        names.push("default");
        break;
      case "ExportAllDeclaration":
        if (typeof item.source?.value === "string") stars.push(item.source.value);
        break;
    }
  }
  const own = Array.from(new Set(names.filter((name) => !syntheticExport(name))));
  const lines = [`export { ${own.map(moduleExportName).join(", ")} } from ${JSON.stringify(url)};`];
  for (const specifier of stars) {
    let target = specifier;
    try {
      const resolved = new URL(specifier, `http://ionify.invalid${url}`);
      if (resolved.origin === "http://ionify.invalid") target = `${resolved.pathname}${resolved.search}`;
    } catch {
    }
    lines.push(`export * from ${JSON.stringify(target.startsWith(DEPS_RUNTIME_PREFIX) ? appSurfaceUrl(target) : target)};`);
  }
  const surface = `${lines.join("\n")}
`;
  if (surfaces.size >= 512) surfaces.clear();
  surfaces.set(key, surface);
  return surface;
}

// src/core/refresh/entryDetection.ts
init_esm_shims();
import path from "path";
var ENTRY_PATTERNS = [
  /\/src\/main\.(tsx?|jsx?)$/,
  /\/src\/index\.(tsx?|jsx?)$/
];
function normalizePath(input) {
  const normalized = path.normalize(input).replace(/\\/g, "/");
  return process.platform === "win32" ? normalized.toLowerCase() : normalized;
}
function isEntryModule(filePath, config) {
  const normalized = normalizePath(path.resolve(filePath));
  if (config?.entry) {
    const root = config.root ?? process.cwd();
    const entries = Array.isArray(config.entry) ? config.entry : [config.entry];
    for (const entry of entries) {
      const resolvedEntry = path.resolve(root, entry);
      const normalizedEntry = normalizePath(resolvedEntry);
      if (normalized === normalizedEntry) return true;
    }
  }
  if (linkedSourceModulePath(filePath)) return false;
  return ENTRY_PATTERNS.some((pattern) => pattern.test(normalized));
}

// src/core/refresh/refreshEligibility.ts
init_esm_shims();
function containsJSX(code) {
  const sample = code.slice(0, 8 * 1024);
  if (sample.includes("React.createElement")) return true;
  if (/\bjsx(?:s)?\s*\(/.test(sample)) return true;
  if (sample.includes("<>") || sample.includes("</>")) return true;
  if (/<[A-Za-z][A-Za-z0-9.$_-]*\b[^>]*\/>/.test(sample)) return true;
  if (/<[A-Za-z][A-Za-z0-9.$_-]*\b[^>]*>/.test(sample) && /<\/[A-Za-z]/.test(sample)) {
    return true;
  }
  return false;
}
var REACT_REFRESH_SESSION_ENV = "IONIFY_REACT_REFRESH";
var REACT_REFRESH_OFF_MARKER = "react-refresh-off:v1";
var REACT_REFRESH_REFUSED = "IONIFY_REACT_REFRESH_REFUSED";
var ReactRefreshRefusedError = class extends Error {
  code = REACT_REFRESH_REFUSED;
  constructor(message) {
    super(message);
    this.name = "ReactRefreshRefusedError";
  }
};
function resolveReactRefreshSession(input) {
  const production = input.effectiveNodeEnv === "production";
  const source = input.fromDefine ? 'the define "process.env.NODE_ENV": "production"' : "NODE_ENV=production";
  if (production && input.fastRefresh === true) {
    throw new ReactRefreshRefusedError(
      `${REACT_REFRESH_REFUSED}: fastRefresh is requested, but ${source} selects React's production build, which has no Refresh runtime. Remove fastRefresh or the production NODE_ENV.`
    );
  }
  if (input.fastRefresh === false) return { active: false, reason: "fastRefresh: false" };
  if (production) return { active: false, reason: source };
  return { active: true, reason: null };
}
function setReactRefreshSession(session) {
  if (session.active) delete process.env[REACT_REFRESH_SESSION_ENV];
  else process.env[REACT_REFRESH_SESSION_ENV] = "off";
}
function reactRefreshSessionOff() {
  return process.env[REACT_REFRESH_SESSION_ENV] === "off";
}
function isReactRefreshBoundaryChange(ext, status) {
  if (status === "deleted" || reactRefreshSessionOff()) return false;
  return ext === ".tsx" || ext === ".jsx";
}
function shouldUseReactRefresh(options) {
  const { ext, code, isDev, config } = options;
  if (!isDev) return false;
  if (config?.fastRefresh === false) return false;
  if (reactRefreshSessionOff()) return false;
  if (ext === ".jsx" || ext === ".tsx") return containsJSX(code);
  if (ext === ".js" || ext === ".ts" || ext === ".mjs" || ext === ".mts") return containsJSX(code);
  return false;
}

// src/core/loaders/js.ts
import fs2 from "fs";
import path2 from "path";
var JS_EXTENSIONS = /* @__PURE__ */ new Set([".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".mts", ".cts"]);
var BUNDLED_SCRIPT_EXTENSIONS = /* @__PURE__ */ new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);
var unconfiguredBuiltinWarned = /* @__PURE__ */ new Set();
function depsRuntimeUrl(fileName, chunkGroup) {
  return formatDepsRuntimeUrl(fileName, process.env.IONIFY_DEPS_HASH, chunkGroup);
}
function resolveIonifyDir(rootDir) {
  const fromEnv = process.env.IONIFY_STATE_DIR;
  if (fromEnv && path2.isAbsolute(fromEnv)) return fromEnv;
  return path2.join(rootDir, ".ionify");
}
function resolveDepsRoot(rootDir, depsHash) {
  return path2.join(resolveIonifyDir(rootDir), "deps", depsHash);
}
var featurePackIndexCache = null;
function getFeaturePackChunkGroupId(rootDir, fileName) {
  const depsHash = process.env.IONIFY_DEPS_HASH;
  if (!depsHash) return null;
  const depsRoot = resolveDepsRoot(rootDir, depsHash);
  const indexPath = path2.join(depsRoot, "vendor-pack.feature.index.json");
  if (!fs2.existsSync(indexPath)) return null;
  let stat;
  try {
    stat = fs2.statSync(indexPath);
  } catch {
    return null;
  }
  const mtimeMs = stat.mtimeMs;
  if (!featurePackIndexCache || featurePackIndexCache.depsRoot !== depsRoot || featurePackIndexCache.depsHash !== depsHash || featurePackIndexCache.mtimeMs !== mtimeMs) {
    try {
      const raw = fs2.readFileSync(indexPath, "utf8");
      const parsed = JSON.parse(raw);
      const mapping = /* @__PURE__ */ new Map();
      if (parsed?.version === 1 && parsed?.depsHash === depsHash) {
        const obj = parsed.fileNameToChunkGroupId;
        if (obj && typeof obj === "object") {
          for (const [k, v] of Object.entries(obj)) {
            if (typeof k !== "string" || typeof v !== "string") continue;
            mapping.set(k, v);
          }
        }
      }
      featurePackIndexCache = { depsRoot, depsHash, mtimeMs, mapping };
    } catch {
      featurePackIndexCache = { depsRoot, depsHash, mtimeMs, mapping: /* @__PURE__ */ new Map() };
    }
  }
  const cg = featurePackIndexCache.mapping.get(fileName) ?? null;
  if (!cg) return null;
  const sharedPath = path2.join(depsRoot, `shared.${cg}.js`);
  if (!fs2.existsSync(sharedPath)) return null;
  return cg;
}
var vendorPackV2IndexCache = null;
function vendorPackV2MemberKey(fileName) {
  return getCacheKey(`vp2:${fileName}`).slice(0, 12);
}
var vendorPackV2PackValidationCache = null;
function validateVendorPackV2Module(depsRoot, depsHash, packFileName, expectedKey, chunkFiles) {
  const packPath = path2.join(depsRoot, packFileName);
  if (!fs2.existsSync(packPath)) return false;
  for (const chunkFile of chunkFiles) {
    if (typeof chunkFile !== "string" || !chunkFile.endsWith(".js")) return false;
    if (!fs2.existsSync(path2.join(depsRoot, chunkFile))) return false;
  }
  if (!vendorPackV2PackValidationCache || vendorPackV2PackValidationCache.depsRoot !== depsRoot || vendorPackV2PackValidationCache.depsHash !== depsHash) {
    vendorPackV2PackValidationCache = { depsRoot, depsHash, byPackFile: /* @__PURE__ */ new Map() };
  }
  let stat;
  try {
    stat = fs2.statSync(packPath);
  } catch {
    return false;
  }
  const cached = vendorPackV2PackValidationCache.byPackFile.get(packFileName);
  if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
    if (!cached.ok) return false;
    if (expectedKey && cached.key !== expectedKey) return false;
    return true;
  }
  let ok = false;
  let actualKey = null;
  try {
    const head = fs2.readFileSync(packPath, "utf8").slice(0, 256);
    const match = head.match(/\/\/\s*ionify:vendor-pack-v2\s+([0-9a-fA-F]{32,})/);
    actualKey = match?.[1] ? String(match[1]).toLowerCase() : null;
    ok = !!actualKey && (!expectedKey || actualKey === expectedKey);
  } catch {
    ok = false;
  }
  vendorPackV2PackValidationCache.byPackFile.set(packFileName, {
    mtimeMs: stat.mtimeMs,
    size: stat.size,
    ok,
    key: actualKey
  });
  return ok;
}
function getVendorPackV2ImportFileName(rootDir, fileName) {
  if (isCoreSingletonDepFileName(fileName)) return null;
  const state = loadVendorPackV2IndexState(rootDir);
  return state ? routeVendorPackV2FileName(state, fileName) : null;
}
function loadVendorPackV2IndexState(rootDir) {
  const depsHash = process.env.IONIFY_DEPS_HASH;
  if (!depsHash) return null;
  const depsRoot = resolveDepsRoot(rootDir, depsHash);
  const indexPath = path2.join(depsRoot, "vendor-pack.v2.index.json");
  if (!fs2.existsSync(indexPath)) return null;
  let stat;
  try {
    stat = fs2.statSync(indexPath);
  } catch {
    return null;
  }
  const mtimeMs = stat.mtimeMs;
  if (!vendorPackV2IndexCache || vendorPackV2IndexCache.depsRoot !== depsRoot || vendorPackV2IndexCache.depsHash !== depsHash || vendorPackV2IndexCache.mtimeMs !== mtimeMs) {
    try {
      const raw = fs2.readFileSync(indexPath, "utf8");
      const parsed = JSON.parse(raw);
      const fileNameToPackFile = /* @__PURE__ */ new Map();
      const packFileToSharedFile = /* @__PURE__ */ new Map();
      const packFileToKey = /* @__PURE__ */ new Map();
      const packFileToChunkFiles = /* @__PURE__ */ new Map();
      if (parsed?.version === 1 && parsed?.depsHash === depsHash) {
        const sharedObj = parsed.packFileToSharedFile;
        if (sharedObj && typeof sharedObj === "object") {
          for (const [packFile, sharedFile] of Object.entries(sharedObj)) {
            if (typeof packFile !== "string" || typeof sharedFile !== "string") continue;
            if (!packFile.endsWith(".js") || !sharedFile.endsWith(".js")) continue;
            packFileToSharedFile.set(packFile, sharedFile);
          }
        }
        const keyObj = parsed.packFileToKey;
        if (keyObj && typeof keyObj === "object") {
          for (const [packFile, key] of Object.entries(keyObj)) {
            if (typeof packFile !== "string" || typeof key !== "string") continue;
            if (!packFile.endsWith(".js")) continue;
            const cleaned = key.trim().toLowerCase();
            if (!/^[0-9a-f]{32,}$/.test(cleaned)) continue;
            packFileToKey.set(packFile, cleaned);
          }
        }
        const chunkObj = parsed.packFileToChunkFiles;
        if (chunkObj && typeof chunkObj === "object") {
          for (const [packFile, chunkFiles] of Object.entries(chunkObj)) {
            if (typeof packFile !== "string" || !Array.isArray(chunkFiles)) continue;
            if (!packFile.endsWith(".js")) continue;
            const normalized = chunkFiles.map((v) => typeof v === "string" ? v : "").filter(Boolean).slice().sort();
            const unique = [];
            for (const file of normalized) {
              if (!file.endsWith(".js")) continue;
              if (unique.length === 0 || unique[unique.length - 1] !== file) unique.push(file);
            }
            if (unique.length > 0) packFileToChunkFiles.set(packFile, unique);
          }
        }
        const obj = parsed.fileNameToPackFile;
        if (obj && typeof obj === "object") {
          for (const [k, v] of Object.entries(obj)) {
            if (typeof k !== "string" || typeof v !== "string") continue;
            if (!v.endsWith(".js")) continue;
            fileNameToPackFile.set(k, v);
          }
        }
      }
      vendorPackV2IndexCache = {
        depsRoot,
        depsHash,
        mtimeMs,
        fileNameToPackFile,
        packFileToSharedFile,
        packFileToKey,
        packFileToChunkFiles
      };
      vendorPackV2PackValidationCache = null;
    } catch {
      vendorPackV2IndexCache = {
        depsRoot,
        depsHash,
        mtimeMs,
        fileNameToPackFile: /* @__PURE__ */ new Map(),
        packFileToSharedFile: /* @__PURE__ */ new Map(),
        packFileToKey: /* @__PURE__ */ new Map(),
        packFileToChunkFiles: /* @__PURE__ */ new Map()
      };
      vendorPackV2PackValidationCache = null;
    }
  }
  return { depsRoot, depsHash };
}
function routeVendorPackV2FileName(state, fileName) {
  if (isCoreSingletonDepFileName(fileName)) return null;
  const { depsRoot, depsHash } = state;
  if (!vendorPackV2IndexCache) return null;
  const packFileName = vendorPackV2IndexCache.fileNameToPackFile.get(fileName) ?? null;
  if (!packFileName) return null;
  const expectedKey = vendorPackV2IndexCache.packFileToKey.get(packFileName) ?? null;
  const chunkFiles = vendorPackV2IndexCache.packFileToChunkFiles.get(packFileName) ?? (() => {
    const shared = vendorPackV2IndexCache?.packFileToSharedFile.get(packFileName) ?? null;
    return shared ? [shared] : [];
  })();
  if (chunkFiles.length === 0) return null;
  if (!validateVendorPackV2Module(depsRoot, depsHash, packFileName, expectedKey, chunkFiles)) return null;
  return packFileName;
}
function extractDepsFileNameFromUrl(url) {
  if (!url.startsWith("/@deps/")) return null;
  let rest = url.slice("/@deps/".length);
  const queryIndex = rest.indexOf("?");
  const hashIndex = rest.indexOf("#");
  const splitIndex = queryIndex === -1 ? hashIndex : hashIndex === -1 ? queryIndex : Math.min(queryIndex, hashIndex);
  if (splitIndex !== -1) {
    rest = rest.slice(0, splitIndex);
  }
  if (!rest.endsWith(".js")) return null;
  return rest;
}
function vendorPackV2RewriteEnabled(config) {
  const vendorPacks = config?.optimizeDeps?.vendorPacks;
  return vendorPacks === "auto" || !!vendorPacks && typeof vendorPacks === "object";
}
function vendorPackV2RoutesCurrent(rootDir, routes) {
  if (routes.length === 0) return true;
  const state = loadVendorPackV2IndexState(rootDir);
  for (const route of routes) {
    const current = state ? routeVendorPackV2FileName(state, route.fileName) : null;
    if (current !== route.packFile) return false;
  }
  return true;
}
function readVendorPackV2Routes(code, rootDir) {
  let imports;
  try {
    [imports] = parse3(code);
  } catch {
    return null;
  }
  const state = loadVendorPackV2IndexState(rootDir);
  const routes = /* @__PURE__ */ new Map();
  for (const record of imports) {
    const specifier = record.n;
    if (typeof specifier !== "string") continue;
    const depFileName = extractDepsFileNameFromUrl(specifier);
    if (!depFileName || routes.has(depFileName)) continue;
    routes.set(depFileName, state ? routeVendorPackV2FileName(state, depFileName) : null);
  }
  return Array.from(routes, ([fileName, packFile]) => ({ fileName, packFile })).sort(
    (a, b) => a.fileName < b.fileName ? -1 : a.fileName > b.fileName ? 1 : 0
  );
}
function rewriteVendorPackV2Imports(code, rootDir) {
  const depsHash = process.env.IONIFY_DEPS_HASH;
  if (!depsHash) return { code, routes: [] };
  if (!code.includes("/@deps/")) return { code, routes: [] };
  const routes = readVendorPackV2Routes(code, rootDir);
  if (routes && !routes.some((route) => route.packFile !== null)) return { code, routes };
  let ast;
  try {
    ast = loadSwc().parseSync(code, {
      syntax: "ecmascript",
      jsx: true,
      decorators: true,
      dynamicImport: true,
      importAssertions: true
    });
  } catch {
    return { code, routes };
  }
  let mutated = false;
  const body = Array.isArray(ast?.body) ? ast.body : [];
  for (const item of body) {
    if (!item || item.type !== "ImportDeclaration") continue;
    const sourceValue = item.source?.value;
    if (typeof sourceValue !== "string") continue;
    const depFileName = extractDepsFileNameFromUrl(sourceValue);
    if (!depFileName) continue;
    const importFileName = getVendorPackV2ImportFileName(rootDir, depFileName);
    if (!importFileName) continue;
    const memberKey = vendorPackV2MemberKey(depFileName);
    const prefix = `__ionify_vp_${memberKey}`;
    const newSourceValue = depsRuntimeUrl(importFileName);
    const makeImportedIdent = (value, template) => ({
      type: "Identifier",
      span: template?.span ?? { start: 0, end: 0 },
      ctxt: 0,
      value,
      optional: false
    });
    const specifiers = Array.isArray(item.specifiers) ? item.specifiers : [];
    if (specifiers.length === 0) {
      item.source.value = newSourceValue;
      item.source.raw = JSON.stringify(newSourceValue);
      mutated = true;
      continue;
    }
    const nextSpecs = [];
    let ok = true;
    for (const spec of specifiers) {
      if (!spec || typeof spec.type !== "string") {
        ok = false;
        break;
      }
      if (spec.type === "ImportDefaultSpecifier") {
        const local = spec.local;
        nextSpecs.push({
          type: "ImportSpecifier",
          span: spec.span,
          local,
          imported: makeImportedIdent(`${prefix}__default`, local),
          isTypeOnly: false
        });
        continue;
      }
      if (spec.type === "ImportNamespaceSpecifier") {
        const local = spec.local;
        nextSpecs.push({
          type: "ImportSpecifier",
          span: spec.span,
          local,
          imported: makeImportedIdent(`${prefix}__ns`, local),
          isTypeOnly: false
        });
        continue;
      }
      if (spec.type === "ImportSpecifier") {
        const local = spec.local;
        const imported = spec.imported ?? local;
        const importedName = imported?.value;
        if (typeof importedName !== "string" || importedName.length === 0) {
          ok = false;
          break;
        }
        nextSpecs.push({
          type: "ImportSpecifier",
          span: spec.span,
          local,
          imported: makeImportedIdent(`${prefix}__${importedName}`, imported ?? local),
          isTypeOnly: false
        });
        continue;
      }
      ok = false;
      break;
    }
    if (!ok) continue;
    item.specifiers = nextSpecs;
    item.source.value = newSourceValue;
    item.source.raw = JSON.stringify(newSourceValue);
    mutated = true;
  }
  if (!mutated) return { code, routes };
  try {
    const printed = loadSwc().printSync(ast, { minify: false });
    return { code: printed?.code ?? code, routes };
  } catch {
    return { code, routes };
  }
}
function shouldTransform(ext, filePath) {
  if (!JS_EXTENSIONS.has(ext)) return false;
  return true;
}
var IDENTIFIER_PART = /[\w$]/;
function skipTrivia(code, at) {
  let i = at;
  let newline = false;
  for (; ; ) {
    const ch = code[i];
    if (ch === "\n" || ch === "\r" || ch === "\u2028" || ch === "\u2029") {
      newline = true;
      i += 1;
    } else if (ch === " " || ch === "	" || ch === "\v" || ch === "\f" || ch === "\xA0" || ch === "\uFEFF") {
      i += 1;
    } else if (ch === "/" && code[i + 1] === "/") {
      const end = code.indexOf("\n", i);
      i = end === -1 ? code.length : end;
    } else if (ch === "/" && code[i + 1] === "*") {
      const end = code.indexOf("*/", i + 2);
      if (end === -1) return { at: code.length, newline };
      if (/[\n\r\u2028\u2029]/.test(code.slice(i, end))) newline = true;
      i = end + 2;
    } else {
      return { at: i, newline };
    }
  }
}
function readAttributeName(code, at, identifier) {
  const quote = code[at];
  if (quote === '"' || quote === "'" || quote === "`" && !identifier) {
    const close = code.indexOf(quote, at + 1);
    if (close === -1) return null;
    const value = code.slice(at + 1, close);
    if (quote === "`" && value.includes("${")) return null;
    return /[\\\n\r]/.test(value) ? null : { value, end: close + 1 };
  }
  if (!identifier) return null;
  let end = at;
  while (end < code.length && IDENTIFIER_PART.test(code[end])) end += 1;
  return end > at && !/\d/.test(code[at]) ? { value: code.slice(at, end), end } : null;
}
function readAttributeObject(code, at) {
  const attributes = [];
  let i = skipTrivia(code, at + 1).at;
  while (code[i] !== "}") {
    const key = readAttributeName(code, i, true);
    if (!key) return null;
    i = skipTrivia(code, key.end).at;
    if (code[i] !== ":") return null;
    const value = readAttributeName(code, skipTrivia(code, i + 1).at, false);
    if (!value) return null;
    attributes.push([key.value, value.value]);
    i = skipTrivia(code, value.end).at;
    if (code[i] === ",") i = skipTrivia(code, i + 1).at;
    else if (code[i] !== "}") return null;
  }
  return { attributes, end: i + 1 };
}
function readStaticImportAttributes(code, from) {
  const before = skipTrivia(code, from);
  const keyword = code.startsWith("with", before.at) && !IDENTIFIER_PART.test(code[before.at + 4] ?? "") ? "with" : !before.newline && code.startsWith("assert", before.at) && !IDENTIFIER_PART.test(code[before.at + 6] ?? "") ? "assert" : null;
  if (!keyword) return null;
  const open = skipTrivia(code, before.at + keyword.length).at;
  if (code[open] !== "{") return null;
  const object = readAttributeObject(code, open);
  return { start: before.at, end: object?.end ?? before.at, attributes: object?.attributes ?? null };
}
function readDynamicImportOptions(code, from) {
  const start = skipTrivia(code, from).at;
  if (code[start] !== ",") return null;
  let i = skipTrivia(code, start + 1).at;
  if (code[i] === ")") return null;
  const computed = { start, end: start, attributes: null };
  let parens = 0;
  while (code[i] === "(") {
    parens += 1;
    i = skipTrivia(code, i + 1).at;
  }
  if (code[i] !== "{") return computed;
  i = skipTrivia(code, i + 1).at;
  let attributes = [];
  if (code[i] !== "}") {
    const key = readAttributeName(code, i, true);
    if (!key || key.value !== "with") return computed;
    i = skipTrivia(code, key.end).at;
    if (code[i] !== ":") return computed;
    i = skipTrivia(code, i + 1).at;
    const object = code[i] === "{" ? readAttributeObject(code, i) : null;
    if (!object) return computed;
    attributes = object.attributes;
    i = skipTrivia(code, object.end).at;
    if (code[i] === ",") i = skipTrivia(code, i + 1).at;
    if (code[i] !== "}") return computed;
  }
  i = skipTrivia(code, i + 1).at;
  for (; parens > 0; parens -= 1) {
    if (code[i] !== ")") return computed;
    i = skipTrivia(code, i + 1).at;
  }
  if (code[i] === ",") i = skipTrivia(code, i + 1).at;
  return code[i] === ")" ? { start, end: i, attributes } : computed;
}
function settleImportAttributes(code, record, specifier, resolvedPath, importer) {
  const clause = record.t === 2 ? readDynamicImportOptions(code, record.e) : readStaticImportAttributes(code, record.e + 1);
  if (!clause) return code;
  const { attributes } = clause;
  const consumed = () => code.slice(0, clause.start) + code.slice(clause.start, clause.end).replace(/[^\n\r]/g, " ") + code.slice(clause.end);
  const refuse = (name, message) => Object.assign(new Error(`[Ionify] ${name}: ${message}`), { code: name });
  if (attributes?.length === 0) return consumed();
  if (attributes?.some(([key, value]) => key === "type" && value === "css")) {
    throw refuse(
      "IONIFY_CSS_MODULE_SCRIPT",
      `"${specifier}" is imported with { type: "css" } (imported by ${importer}). CSS module scripts (a CSSStyleSheet default export) are not supported. Import the stylesheet without the attribute, or use ?inline for its text, ?url for its address or ?module for CSS Modules class names.`
    );
  }
  const written = (attributes ?? []).map(([key, value]) => `${key}: "${value}"`).join(", ");
  const file = resolvedPath.split(/[?#]/)[0];
  const query = specifier.includes("?") ? specifier.slice(specifier.indexOf("?")).split("#")[0] : "";
  if (isJsonModulePath(file + query)) {
    if (!attributes) {
      throw refuse(
        "IONIFY_JSON_MODULE",
        record.t === 2 ? `unsupported import form: the import options of JSON module "${specifier}" are not written as { with: { type: "json" } } (imported by ${importer}). Write them that way or leave them out.` : `unsupported import form: the import attributes of JSON module "${specifier}" are not written as { type: "json" } in plain strings (imported by ${importer}). Write them that way or leave them out.`
      );
    }
    if (attributes.length !== 1 || attributes[0][0] !== "type" || attributes[0][1] !== "json") {
      throw refuse(
        "IONIFY_JSON_MODULE",
        `unsupported import attributes { ${written} } on JSON module "${specifier}" (imported by ${importer}). A JSON module accepts only { type: "json" }.`
      );
    }
    return consumed();
  }
  if (!attributes) {
    if (record.t !== 2) {
      throw refuse(
        "IONIFY_IMPORT_ATTRIBUTES",
        `unsupported import form: the import attributes of "${specifier}" are not written in plain strings (imported by ${importer}). Ionify supports import attributes only as { type: "json" } on a JSON module; this import does not resolve to one. Remove the attributes.`
      );
    }
    if (BUNDLED_SCRIPT_EXTENSIONS.has(path2.extname(file).toLowerCase())) return code;
    throw refuse(
      "IONIFY_IMPORT_ATTRIBUTES",
      `unsupported import form: the import options of "${specifier}" are not written out (imported by ${importer}). The build binds this import itself, so no import() of the host would evaluate them. Remove the options.`
    );
  }
  if (/\.json$/i.test(file)) {
    throw refuse(
      "IONIFY_JSON_MODULE",
      `unsupported import attributes { ${written} } on "${specifier}" (imported by ${importer}). With ?raw the import is the file's text and with ?url its address, not a JSON module: remove the attributes, or remove the query to import the parsed value.`
    );
  }
  throw refuse(
    "IONIFY_IMPORT_ATTRIBUTES",
    `unsupported import attributes { ${written} } on "${specifier}" (imported by ${importer}). Ionify supports import attributes only as { type: "json" } on a JSON module; this import does not resolve to one.`
  );
}
function literalTemplateImport(code, record) {
  if (record.n || record.t !== 2) return record;
  const open = skipTrivia(code, record.s).at;
  if (code[open] !== "`") return record;
  const close = code.indexOf("`", open + 1);
  if (close === -1) return record;
  const name = code.slice(open + 1, close);
  if (name.length === 0 || name.includes("${") || name.includes("\\")) return record;
  const after = code[skipTrivia(code, close + 1).at];
  return after === ")" || after === "," ? { ...record, n: name, s: open, e: close + 1 } : record;
}
function isApplicationPackageFile(filePath, rootDir) {
  const real = (p) => {
    try {
      return fs2.realpathSync(p);
    } catch {
      return path2.resolve(p);
    }
  };
  const root = real(rootDir);
  let dir = path2.dirname(filePath);
  for (; ; ) {
    if (fs2.existsSync(path2.join(dir, "package.json"))) return real(dir) === root;
    const parent = path2.dirname(dir);
    if (parent === dir) return false;
    dir = parent;
  }
}
var LINKED_DPL_MODULE_EXT = /* @__PURE__ */ new Set([".js", ".cjs", ".mjs"]);
function computeSubpathForDep(fsPath, pkg) {
  const computed = computeSubpathFromEntryPath(fsPath);
  if (!computed && !fs2.existsSync(fsPath) && pkg && typeof pkg.subpath === "string") {
    const raw = pkg.subpath;
    const cleaned = raw.replace(/^\.\//, "").replace(/^\/+/, "");
    if (cleaned && cleaned !== "." && cleaned !== "index") {
      return cleaned;
    }
  }
  if (process.env.DEBUG_DEPS) {
    console.log(`[computeSubpathForDep] fsPath: ${fsPath}`);
    console.log(`[computeSubpathForDep] pkg.name: ${pkg?.name}, pkg.subpath: ${pkg?.subpath}`);
    console.log(`[computeSubpathForDep] computed: "${computed}"`);
  }
  return computed || null;
}
function looksLikeCjsWrapperSource(source) {
  const sample = source.slice(0, 16 * 1024);
  return sample.includes("module.exports") || sample.includes("exports.") || sample.includes("Object.defineProperty(exports") || sample.includes("Object.defineProperty(module.exports") || sample.includes("require(") || sample.includes("require (");
}
function looksLikeEsmSource(source) {
  const sample = source.slice(0, 16 * 1024);
  return sample.includes("import ") || sample.includes("export ") || sample.includes("import{") || sample.includes("export{") || sample.includes("import(");
}
function findNearestPackageJson(filePath) {
  let current = path2.dirname(filePath);
  for (let i = 0; i < 25; i++) {
    const candidate = path2.join(current, "package.json");
    if (fs2.existsSync(candidate)) return candidate;
    const parent = path2.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  return null;
}
function makeDepsProxyForFile(filePath, code, rootDir, recordDepEntry) {
  if (!looksLikeCjsWrapperSource(code)) return null;
  const pkgJsonPath = findNearestPackageJson(filePath);
  if (!pkgJsonPath) return null;
  try {
    const pkg = JSON.parse(fs2.readFileSync(pkgJsonPath, "utf8"));
    const depEntry = registerDepEntry({
      entryPath: filePath,
      packageName: pkg?.name ?? "dep",
      packageVersion: pkg?.version ?? "0.0.0",
      // Important: include the physical subpath so stable dep ids remain correct across restarts
      // and match the optimizer's stable id (e.g. react-refresh/runtime must include `__runtime`).
      subpath: computeSubpathForDep(filePath, pkg)
    });
    recordDepEntry(depEntry);
    const fileName = depEntry.fileName;
    const importFileName = getVendorPackV2ImportFileName(rootDir, fileName);
    if (importFileName) {
      const depsHash = process.env.IONIFY_DEPS_HASH;
      const depsRoot = depsHash ? resolveDepsRoot(rootDir, depsHash) : null;
      const wrapperPath = depsRoot ? path2.join(depsRoot, fileName) : null;
      let exportNames = [];
      if (wrapperPath && fs2.existsSync(wrapperPath)) {
        try {
          const wrapperCode = fs2.readFileSync(wrapperPath, "utf8");
          const names = [];
          for (const match of wrapperCode.matchAll(
            /export\s+\{\s*__ionify_export_[A-Za-z0-9_$]+\s+as\s+([A-Za-z0-9_$]+)\s*\}\s*;\s*/g
          )) {
            const name = match[1];
            if (typeof name === "string" && name.length > 0) names.push(name);
          }
          exportNames = names.slice().sort().filter((v, i, arr) => i === 0 || arr[i - 1] !== v);
        } catch {
          exportNames = [];
        }
      }
      const memberKey = vendorPackV2MemberKey(fileName);
      const prefix = `__ionify_vp_${memberKey}`;
      const packUrl = depsRuntimeUrl(importFileName);
      const lines = [];
      lines.push(`import { ${prefix}__default, ${prefix}__ns } from "${packUrl}";`);
      for (const name of exportNames) {
        lines.push(`import { ${prefix}__${name} as ${name} } from "${packUrl}";`);
      }
      lines.push(`export default ${prefix}__default;`);
      if (exportNames.length > 0) {
        lines.push(`export { ${exportNames.join(", ")} };`);
      }
      lines.push("");
      return lines.join("\n");
    }
    const cg = getFeaturePackChunkGroupId(rootDir, fileName);
    const url = depsRuntimeUrl(fileName, cg);
    return `import __ionify_dep__default, * as __ionify_dep__ns from "${url}";
export default __ionify_dep__default;
export * from "${url}";
`;
  } catch {
    return null;
  }
}
async function swcTranspile(code, filePath, ext, reactRefresh) {
  const isTypeScript = ext === ".ts" || ext === ".tsx" || ext === ".mts" || ext === ".cts" || isTypeDeclarationPath(filePath);
  const isTsx = ext === ".tsx";
  const isJsx = ext === ".jsx";
  const swcParser = isTypeScript ? {
    syntax: "typescript",
    tsx: isTsx,
    decorators: true,
    dynamicImport: true,
    dts: false
  } : {
    syntax: "ecmascript",
    jsx: isJsx,
    decorators: true,
    dynamicImport: true
  };
  const result = await loadSwc().transform(code, {
    filename: runtimeTransformFilename(filePath),
    jsc: {
      parser: swcParser,
      target: "es2022",
      transform: isTsx || isJsx ? {
        react: {
          // Canonical base transform: keep transpiled output consistent across dev/build/test.
          development: false,
          runtime: "automatic",
          ...reactRefresh ? { refresh: true } : {}
        }
      } : void 0
    },
    sourceMaps: false,
    module: {
      type: "es6"
    }
  });
  return result.code ?? code;
}
function runtimeTransformFilename(filePath) {
  if (!isTypeDeclarationPath(filePath)) return filePath;
  return filePath.replace(/\.d\.ts$/i, ".ts").replace(/\.d\.mts$/i, ".mts").replace(/\.d\.cts$/i, ".cts");
}
function currentMode() {
  const mode = (process.env.IONIFY_PARSER || "hybrid").toLowerCase();
  if (mode === "swc") return "swc";
  if (mode === "oxc") return "oxc";
  return "hybrid";
}
var jsLoader = {
  name: "js",
  order: 0,
  test: ({ ext, path: filePath }) => shouldTransform(ext, filePath),
  transform: async ({ path: filePath, code, ext, config }) => {
    const isNodeModules = filePath.includes("node_modules");
    const rewriteDebug = process.env.IONIFY_IMPORT_REWRITE_DEBUG === "1";
    const rootDir = config?.root ? path2.resolve(config.root) : process.cwd();
    const dependencyEntries = /* @__PURE__ */ new Map();
    const recordDepEntry = (entry) => {
      dependencyEntries.set(entry.fileName, cacheDepRegistration(entry, rootDir));
    };
    const stateDir = process.env.IONIFY_STATE_DIR && path2.isAbsolute(process.env.IONIFY_STATE_DIR) ? process.env.IONIFY_STATE_DIR : null;
    const versionHash = process.env.IONIFY_CONFIG_HASH || null;
    const casRoot = stateDir ? path2.join(stateDir, "cas") : null;
    let output = code;
    if (isNodeModules) {
      const depsProxy = makeDepsProxyForFile(filePath, code, rootDir, recordDepEntry);
      if (depsProxy) {
        output = depsProxy;
      } else {
        const shouldAttemptBundle = ext === ".cjs" || looksLikeCjsWrapperSource(code) || !looksLikeEsmSource(code) && ext !== ".mjs";
        if (shouldAttemptBundle) {
          const bundled = tryBundleNodeModule(filePath, code);
          if (bundled) {
            output = bundled;
          } else {
            output = code;
          }
        } else {
          output = code;
        }
      }
    } else {
      const isDev = process.env.NODE_ENV !== "production";
      const reactRefresh = shouldUseReactRefresh({ ext, code, isDev, config });
      const mode = currentMode();
      const runtimeFilename = runtimeTransformFilename(filePath);
      const isTypeScriptRuntime = ext === ".ts" || ext === ".tsx" || ext === ".mts" || ext === ".cts" || isTypeDeclarationPath(filePath);
      const nativeResult = tryNativeTransform(mode, code, {
        filename: runtimeFilename,
        jsx: ext === ".jsx" || ext === ".tsx",
        typescript: isTypeScriptRuntime,
        react_refresh: false
      });
      const transpiled = nativeResult ? nativeResult.code ?? code : await swcTranspile(code, filePath, ext, false);
      if (casRoot && versionHash) {
        try {
          const baseHash = getCacheKey(code);
          const baseDir = getCasArtifactPath(casRoot, versionHash, baseHash);
          const baseFile = path2.join(baseDir, "transformed.js");
          if (!fs2.existsSync(baseFile)) {
            fs2.mkdirSync(baseDir, { recursive: true });
            const tmp = `${baseFile}.tmp-${process.pid}`;
            fs2.writeFileSync(tmp, transpiled, "utf8");
            fs2.renameSync(tmp, baseFile);
          }
        } catch {
        }
      }
      output = transpiled;
      if (isDev && reactRefresh) {
        const isEntry = isEntryModule(filePath, config ?? void 0);
        if (process.env.IONIFY_REFRESH_DEBUG === "1") {
          console.log(`[Refresh] ${filePath} \u2192 isEntry=${isEntry}, ext=${ext}`);
        }
        const result = await instrumentReactRefresh({
          code: output,
          filePath,
          ext,
          isDev,
          isEntry
        });
        if (process.env.IONIFY_REFRESH_DEBUG === "1") {
          console.log(
            `[Refresh] instrument=${result.shouldInstrument} ${filePath} \u2192 isEntry=${isEntry}`
          );
        }
        if (result.shouldInstrument) {
          output = result.prologue + output + result.registrations + result.epilogue;
        } else {
          output += `
if (import.meta.hot) import.meta.hot.accept();
`;
        }
      } else if (isDev) {
        output += `
if (import.meta.hot) {
  import.meta.hot.accept();
}
`;
      }
    }
    const runtimeGlobalImports = runtimeGlobalImportDeclarations(linkedSourceRuntimeGlobalImports(code, filePath));
    if (runtimeGlobalImports) {
      const hashbangEnd = output.startsWith("#!") ? output.indexOf("\n") + 1 : 0;
      output = output.slice(0, hashbangEnd) + runtimeGlobalImports + output.slice(hashbangEnd);
    }
    await init;
    const lexedSource = output;
    const imports = parse3(lexedSource)[0].map((record) => literalTemplateImport(lexedSource, record));
    const runtimeDependencies = Array.from(
      new Map(
        imports.filter((record) => typeof record.n === "string" && record.n.length > 0).map((record) => {
          const dependency = {
            specifier: record.n,
            kind: record.t === 2 ? "dynamic" : "static"
          };
          return [`${dependency.kind}:${dependency.specifier}`, dependency];
        })
      ).values()
    ).sort(
      (a, b) => a.kind === b.kind ? a.specifier.localeCompare(b.specifier) : a.kind.localeCompare(b.kind)
    );
    if (rewriteDebug && ext === ".mjs" && isNodeModules) {
      console.warn(`[Ionify][rewrite] scanning ${imports.length} import(s) in ${filePath}`);
    }
    const localResolutions = [];
    const linkedSourceDecisions = /* @__PURE__ */ new Map();
    const noteLinkedSourceDecision = (target, servedAsSource) => {
      if (!linkedSourceServingEnabled()) return;
      let real = target;
      if (!servedAsSource) {
        try {
          real = fs2.realpathSync(target);
        } catch {
          return;
        }
      }
      if (!real.split(path2.sep).includes("node_modules")) linkedSourceDecisions.set(real, servedAsSource);
    };
    if (imports.length) {
      let rewritten = "";
      let lastIndex = 0;
      let mutated = false;
      for (const record of imports) {
        if (!record.n) continue;
        const spec = record.n;
        if (spec.startsWith("http://") || spec.startsWith("https://") || spec.startsWith(MODULE_PREFIX)) {
          continue;
        }
        let pathPart = spec;
        let suffix = "";
        const queryIndex = spec.indexOf("?");
        const hashIndex = spec.indexOf("#");
        const splitIndex = queryIndex === -1 ? hashIndex : hashIndex === -1 ? queryIndex : Math.min(queryIndex, hashIndex);
        if (splitIndex !== -1) {
          pathPart = spec.slice(0, splitIndex);
          suffix = spec.slice(splitIndex);
        }
        const isBare = !pathPart.startsWith(".") && !pathPart.startsWith("/") && !pathPart.startsWith("http://") && !pathPart.startsWith("https://");
        if (isBare && native?.resolveModule) {
          let resolvedNative = native.resolveModule(pathPart, filePath);
          if (resolvedNative?.kind === "Builtin") {
            const fallback = linkedSourceBuiltinImport(pathPart, filePath);
            if (fallback?.empty === true) {
              const statementStart = typeof record.ss === "number" ? record.ss : record.s;
              const replacement2 = browserEmptyModuleUrl(
                record.t === 2 ? [] : importedNamesOfStatement(output.slice(statementStart, record.s))
              );
              mutated = true;
              if (record.t === 2) {
                rewritten += output.slice(lastIndex, record.s + 1);
                rewritten += replacement2;
                rewritten += output[record.e - 1];
                lastIndex = record.e;
              } else {
                rewritten += output.slice(lastIndex, record.s);
                rewritten += replacement2;
                lastIndex = record.e;
              }
              continue;
            }
            if (fallback?.empty === false) resolvedNative = fallback.resolved;
          }
          const kind = resolvedNative?.kind;
          const fsPath = resolvedNative?.fsPath ?? resolvedNative?.fs_path ?? null;
          if (typeof fsPath === "string") output = settleImportAttributes(output, record, spec, fsPath, filePath);
          if (fsPath && isCssLikeExt(path2.extname(fsPath))) {
            const replacement2 = publicPathForFile(rootDir, fsPath) + (suffix || "?inline");
            mutated = true;
            if (record.t === 2) {
              rewritten += output.slice(lastIndex, record.s + 1);
              rewritten += replacement2;
              rewritten += output[record.e - 1];
              lastIndex = record.e;
            } else {
              rewritten += output.slice(lastIndex, record.s);
              rewritten += replacement2;
              lastIndex = record.e;
            }
            continue;
          }
          if (fsPath && kind === "PkgCjs") noteLinkedSourceDecision(fsPath, false);
          if (fsPath && kind !== "PkgCjs") {
            const linked = linkedSourceModulePath(fsPath);
            noteLinkedSourceDecision(linked ?? fsPath, linked !== null);
            if (linked) {
              const replacement2 = publicPathForSourceIdentity(rootDir, linked) + suffix;
              mutated = true;
              if (record.t === 2) {
                rewritten += output.slice(lastIndex, record.s + 1);
                rewritten += replacement2;
                rewritten += output[record.e - 1];
                lastIndex = record.e;
              } else {
                rewritten += output.slice(lastIndex, record.s);
                rewritten += replacement2;
                lastIndex = record.e;
              }
              continue;
            }
          }
          if (kind === "PkgCjs" && fsPath) {
            const pkg = resolvedNative?.pkg;
            const depEntry = registerDepEntry({
              entryPath: fsPath,
              packageName: pkg?.name ?? pathPart,
              packageVersion: pkg?.version ?? "0.0.0",
              subpath: computeSubpathForDep(fsPath, pkg)
            });
            recordDepEntry(depEntry);
            const fileName = depEntry.fileName;
            const cg = getFeaturePackChunkGroupId(rootDir, fileName);
            const replacement2 = depsRuntimeUrl(fileName, cg);
            if (!mutated) {
              mutated = true;
            }
            if (record.t === 2) {
              rewritten += output.slice(lastIndex, record.s + 1);
              rewritten += replacement2;
              rewritten += output[record.e - 1];
              lastIndex = record.e;
            } else {
              rewritten += output.slice(lastIndex, record.s);
              rewritten += replacement2;
              lastIndex = record.e;
            }
            continue;
          }
          if (kind === "PkgEsm" && fsPath) {
            try {
              const resolvedCode = fs2.readFileSync(fsPath, "utf8");
              if (looksLikeCjsWrapperSource(resolvedCode)) {
                const pkg2 = resolvedNative?.pkg;
                const depEntry2 = registerDepEntry({
                  entryPath: fsPath,
                  packageName: pkg2?.name ?? pathPart,
                  packageVersion: pkg2?.version ?? "0.0.0",
                  subpath: computeSubpathForDep(fsPath, pkg2)
                });
                recordDepEntry(depEntry2);
                const fileName2 = depEntry2.fileName;
                const cg2 = getFeaturePackChunkGroupId(rootDir, fileName2);
                const replacement3 = depsRuntimeUrl(fileName2, cg2);
                if (!mutated) mutated = true;
                if (record.t === 2) {
                  rewritten += output.slice(lastIndex, record.s + 1);
                  rewritten += replacement3;
                  rewritten += output[record.e - 1];
                  lastIndex = record.e;
                } else {
                  rewritten += output.slice(lastIndex, record.s);
                  rewritten += replacement3;
                  lastIndex = record.e;
                }
                continue;
              }
            } catch {
            }
            const pkg = resolvedNative?.pkg;
            const depEntry = registerDepEntry({
              entryPath: fsPath,
              packageName: pkg?.name ?? pathPart,
              packageVersion: pkg?.version ?? "0.0.0",
              subpath: computeSubpathForDep(fsPath, pkg)
            });
            recordDepEntry(depEntry);
            const fileName = depEntry.fileName;
            const cg = getFeaturePackChunkGroupId(rootDir, fileName);
            const replacement2 = depsRuntimeUrl(fileName, cg);
            if (!mutated) mutated = true;
            if (record.t === 2) {
              rewritten += output.slice(lastIndex, record.s + 1);
              rewritten += replacement2;
              rewritten += output[record.e - 1];
              lastIndex = record.e;
            } else {
              rewritten += output.slice(lastIndex, record.s);
              rewritten += replacement2;
              lastIndex = record.e;
            }
            continue;
          }
          if (kind === "Builtin" || kind === "Virtual") {
            if (kind === "Builtin" && linkedSourceModulePath(filePath) !== null) {
              const warned = `${filePath}\0${pathPart}`;
              if (!unconfiguredBuiltinWarned.has(warned)) {
                unconfiguredBuiltinWarned.add(warned);
                console.warn(
                  `[Ionify] ${browserBuiltinRefusal(pathPart, filePath)}. The browser cannot load it and the build refuses it: name an installed package or false for it in resolve.builtinFallback`
                );
              }
            }
            continue;
          }
        }
        let resolved = resolveImport(pathPart, filePath);
        if (!resolved && !isNodeModules) {
          const candidates = ownImportCandidates(pathPart, filePath);
          if (candidates.length) {
            resolved = resolveImportFresh(pathPart, filePath);
            if (!resolved && !candidates.some((candidate) => fs2.existsSync(candidate))) {
              throw Object.assign(
                new Error(
                  `Failed to resolve import "${spec}" from "${path2.relative(rootDir, filePath) || filePath}". Does the file exist?`
                ),
                { code: "IONIFY_UNRESOLVED_IMPORT", specifier: spec, importer: filePath, candidates }
              );
            }
          }
        }
        localResolutions.push([pathPart, resolved ?? null]);
        if (!resolved) {
          if (rewriteDebug) {
            console.warn(
              `[Ionify][rewrite] FAILED to resolve '${pathPart}' from '${filePath}'`
            );
          } else if (isBare && !isNodeModules) {
            console.warn(
              `[Ionify] Unable to resolve: ${pathPart} from ${filePath} (a bare import resolves from the importing file's own package; declare it there)`
            );
          }
          continue;
        }
        output = settleImportAttributes(output, record, spec, resolved, filePath);
        if (!suffix.includes("?") && resolved.endsWith(".cjs") && isApplicationPackageFile(resolved, rootDir)) {
          throw Object.assign(
            new Error(
              `[Ionify] IONIFY_APP_CJS: ${filePath} imports ${resolved}, a CommonJS module in application source. Application source is served as ES modules; write it as ESM (.js/.mjs/.ts) or move it into a package.`
            ),
            { code: "IONIFY_APP_CJS" }
          );
        }
        if (!suffix.includes("?") && !localRuntimeGlobalsProvidedBy(filePath) && localRuntimeGlobalsProvidedBy(resolved) && (importableRuntimeGlobalProvider(resolved) || linkedSourceModulePath(filePath) !== null)) {
          const provider = native?.resolveModule?.(resolved, filePath);
          const entryPath = provider?.fsPath ?? provider?.fs_path ?? resolved;
          const depEntry = registerDepEntry({
            entryPath,
            packageName: provider?.pkg?.name ?? "unknown",
            packageVersion: provider?.pkg?.version ?? "0.0.0",
            subpath: computeSubpathFromEntryPath(entryPath)
          });
          recordDepEntry(depEntry);
          const replacement2 = depsRuntimeUrl(depEntry.fileName, getFeaturePackChunkGroupId(rootDir, depEntry.fileName));
          mutated = true;
          if (record.t === 2) {
            rewritten += output.slice(lastIndex, record.s + 1);
            rewritten += replacement2;
            rewritten += output[record.e - 1];
          } else {
            rewritten += output.slice(lastIndex, record.s);
            rewritten += replacement2;
          }
          lastIndex = record.e;
          continue;
        }
        const linkedRelative = !suffix && LINKED_DPL_MODULE_EXT.has(path2.extname(resolved).toLowerCase()) && linkedSourceModulePath(filePath) !== null;
        const resolvedLinkedSource = linkedRelative ? linkedSourceModulePath(resolved) : null;
        if (linkedRelative) {
          noteLinkedSourceDecision(filePath, true);
          noteLinkedSourceDecision(resolvedLinkedSource ?? resolved, resolvedLinkedSource !== null);
        }
        if (linkedRelative && resolvedLinkedSource === null) {
          const pkgJsonPath = findNearestPackageJson(resolved);
          let pkg = null;
          try {
            pkg = pkgJsonPath ? JSON.parse(fs2.readFileSync(pkgJsonPath, "utf8")) : null;
          } catch {
            pkg = null;
          }
          const depEntry = registerDepEntry({
            entryPath: resolved,
            packageName: typeof pkg?.name === "string" ? pkg.name : "dep",
            packageVersion: typeof pkg?.version === "string" ? pkg.version : "0.0.0",
            subpath: computeSubpathForDep(resolved)
          });
          recordDepEntry(depEntry);
          const replacement2 = depsRuntimeUrl(depEntry.fileName, getFeaturePackChunkGroupId(rootDir, depEntry.fileName));
          mutated = true;
          if (record.t === 2) {
            rewritten += output.slice(lastIndex, record.s + 1);
            rewritten += replacement2;
            rewritten += output[record.e - 1];
          } else {
            rewritten += output.slice(lastIndex, record.s);
            rewritten += replacement2;
          }
          lastIndex = record.e;
          continue;
        }
        const resolvedExt = resolved.slice(resolved.lastIndexOf("."));
        let augmentedSuffix = suffix;
        const requiredCompiler = requiredSourceCompiler(`${resolved}${suffix}`);
        if (requiredCompiler && !sourceCompilerProvided(resolved)) {
          throw new SourceCompilerRequiredError(
            sourceCompilerRequiredMessage({
              sourceClass: requiredCompiler,
              source: path2.relative(rootDir, resolved) || resolved,
              specifier: spec,
              importer: path2.relative(rootDir, filePath) || filePath
            })
          );
        }
        if (isCssLikeExt(resolvedExt) && !suffix) {
          augmentedSuffix = "?inline";
        }
        if (!suffix) {
          const assetExt = path2.extname(resolved);
          if (isAssetExt(assetExt) || isAssetModuleExt(assetExt) && !sourceCompilerProvided(resolved)) {
            augmentedSuffix = "?import";
          }
        }
        if (resolvedExt.toLowerCase() === ".json") {
          const params = new URLSearchParams(suffix.startsWith("?") ? suffix.slice(1) : "");
          if (!suffix || suffix.startsWith("#")) {
            augmentedSuffix = `?import${suffix}`;
          } else if (!params.has("raw") && !params.has("url") && !params.has("import")) {
            augmentedSuffix = `${suffix}&import`;
          }
        }
        const replacementPath = publicPathForFile(rootDir, resolved);
        const replacement = replacementPath + augmentedSuffix;
        if (replacement === spec) continue;
        if (!mutated) {
          mutated = true;
        }
        if (record.t === 2) {
          rewritten += output.slice(lastIndex, record.s + 1);
          rewritten += replacement;
          rewritten += output[record.e - 1];
          lastIndex = record.e;
        } else {
          rewritten += output.slice(lastIndex, record.s);
          rewritten += replacement;
          lastIndex = record.e;
        }
      }
      if (mutated) {
        rewritten += output.slice(lastIndex);
        output = rewritten;
      } else if (rewriteDebug && isNodeModules) {
        const sample = imports.slice(0, 8).map((r) => r.n).filter(Boolean).join(", ");
        console.warn(
          `[Ionify][rewrite] no rewrites applied for ${filePath}; first imports: ${sample}`
        );
      }
    }
    const bound = bindOpenSurfaces(output, extractDepsFileNameFromUrl);
    output = routeDependencyNamespacesToSurfaces(bound.code);
    let vendorPackRoutes;
    if (vendorPackV2RewriteEnabled(config)) {
      const rewritten = rewriteVendorPackV2Imports(output, rootDir);
      output = rewritten.code;
      vendorPackRoutes = rewritten.routes;
    }
    return {
      ...vendorPackRoutes !== void 0 ? { vendorPackRoutes } : {},
      ...bound.facts.length > 0 ? { dependencySurfaces: bound.facts } : {},
      ...localResolutions.length > 0 ? { localResolutions } : {},
      ...linkedSourceDecisions.size > 0 ? { linkedSourceDecisions: [...linkedSourceDecisions] } : {},
      code: output,
      dependencyEntries: Array.from(dependencyEntries.values()).sort(
        (a, b) => a.fileName.localeCompare(b.fileName)
      ),
      runtimeDependencies
    };
  }
};

export {
  surfaceFactsCurrent,
  isSurfaceFact,
  REACT_REFRESH_OFF_MARKER,
  resolveReactRefreshSession,
  setReactRefreshSession,
  reactRefreshSessionOff,
  isReactRefreshBoundaryChange,
  surfaceDependencyUrl,
  dependencyAppSurfaceModule,
  isEntryModule,
  vendorPackV2RewriteEnabled,
  vendorPackV2RoutesCurrent,
  settleImportAttributes,
  literalTemplateImport,
  jsLoader
};
