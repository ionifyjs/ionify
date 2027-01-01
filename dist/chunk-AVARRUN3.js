#!/usr/bin/env node
import {
  CSS_DEMAND_VIRTUAL_EXTENSION,
  TAILWIND4_POSTCSS_PLUGIN,
  applyTailwind4SourcePolicy,
  buildCssDemandAnalysis,
  classifyTailwindPostcssPlugins,
  computeCssDemandGraphContentStamp,
  cssDemandBearingFiles,
  import_css_dir_glob,
  observeTailwind4Input,
  pathAtOrInside,
  postcssConfigDiscovery,
  readCssDemandVirtualContent,
  readRawPostcssPlugins,
  require_environment_observation,
  require_preprocessor_resolution,
  tailwind3PipelineAdmissionReason,
  tailwind4Compiler,
  tailwindConfigDeclaration,
  tailwindContentOutsideGraph,
  unrecordedStateDirs,
  walkCssDirDependency,
  warmCssDemandSourceFacts
} from "./chunk-GM57UOZ6.js";
import {
  loadPostcss,
  loadPostcssLoadConfig,
  loadPostcssModules,
  loadPostcssModulesFileLoader,
  runInSynchronousRealpathStep
} from "./chunk-3MCVXBBW.js";
import {
  getCacheKey
} from "./chunk-7GJVDNGL.js";
import {
  __commonJS,
  __filename,
  __toESM,
  init_esm_shims
} from "./chunk-N7RHLGQS.js";

// src/core/worker/css-modules-loader.cjs
var require_css_modules_loader = __commonJS({
  "src/core/worker/css-modules-loader.cjs"(exports, module) {
    "use strict";
    init_esm_shims();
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
    function observedCssModuleLoader2(BaseLoader, { path: path3, filePath, rootDir, inputs, resolve }) {
      const plainPath = (file) => path3.resolve(String(file));
      const show = (file) => {
        const relative = path3.relative(path3.resolve(rootDir), plainPath(file)).replace(/\\/g, "/");
        return relative && !relative.startsWith("../") ? relative : plainPath(file);
      };
      return class extends BaseLoader {
        failures = [];
        fetch(requested, relativeTo, trace) {
          const specifier = String(requested).replace(/^["']|["']$/g, "");
          const importer = plainPath(relativeTo);
          const named = /^[./]/.test(specifier) || path3.isAbsolute(specifier) ? null : resolve(specifier, importer, rootDir);
          return super.fetch(named === null ? requested : named, relativeTo, trace).catch((error) => {
            const file = named === null ? path3.resolve(path3.dirname(importer), specifier) : named;
            this.failures.push({ specifier, importer, file, error });
            return {};
          });
        }
        get finalSource() {
          for (const file of Object.keys(this.sources)) inputs.add(file);
          const [failure] = this.failures;
          if (failure) {
            throw new CssModuleImportError(
              `[CSS] ${CSS_MODULE_IMPORT_FAILED}: ${show(failure.importer)} imports "${failure.specifier}" and it could not be compiled: ${failureText(failure.error, show)}${failure.importer === path3.resolve(filePath) ? "" : ` (while compiling ${show(path3.resolve(filePath))})`}`,
              Array.from(/* @__PURE__ */ new Set([...inputs, ...this.failures.map((item) => item.file)]))
            );
          }
          return super.finalSource;
        }
      };
    }
    function assertComposedClassesDefined2(tokens, { path: path3, filePath, rootDir, inputs }) {
      if (!tokens) return;
      const undefinedNames = Object.keys(tokens).filter((name) => String(tokens[name]).split(/\s+/).includes("undefined"));
      if (undefinedNames.length === 0) return;
      const relative = path3.relative(path3.resolve(rootDir), path3.resolve(filePath)).replace(/\\/g, "/");
      const shown = relative && !relative.startsWith("../") ? relative : path3.resolve(filePath);
      throw new CssModuleImportError(
        `[CSS] ${CSS_MODULE_IMPORT_FAILED}: ${shown} composes a class that the composed file does not define (${undefinedNames.join(", ")})`,
        Array.from(inputs)
      );
    }
    module.exports = { CSS_MODULE_IMPORT_FAILED, observedCssModuleLoader: observedCssModuleLoader2, assertComposedClassesDefined: assertComposedClassesDefined2 };
  }
});

// src/core/worker/tailwind4-direct.cjs
var require_tailwind4_direct = __commonJS({
  "src/core/worker/tailwind4-direct.cjs"(exports, module) {
    "use strict";
    init_esm_shims();
    var POSTCSS_PLUGIN = "@tailwindcss/postcss";
    var QUALIFIED = [
      ["4.1.18", "4.1.18"],
      ["4.2.4", "4.2.4"],
      ["4.3.1", "4.3.5"]
    ];
    var COMPILED_AT_RULES = /* @__PURE__ */ new Set(["import", "reference", "theme", "variant", "config", "plugin", "apply", "tailwind"]);
    var MAX_LISTED_SOURCE_DIRS = 2e3;
    function createTailwind4Direct2({ fs: fs3, path: path3, createRequire: createRequire3, pathToFileURL: pathToFileURL2, cssDirDependencyGlobRegExp: cssDirDependencyGlobRegExp2 }) {
      function versionNumber(version) {
        const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
        return match ? Number(match[1]) * 1e6 + Number(match[2]) * 1e3 + Number(match[3]) : null;
      }
      function tailwind4DirectVersion(version) {
        const at = versionNumber(String(version));
        return at !== null && QUALIFIED.some(([from, to]) => at >= versionNumber(from) && at <= versionNumber(to));
      }
      function packageAt(entry, name) {
        for (let dir = path3.dirname(entry), depth = 0; depth < 8; dir = path3.dirname(dir), depth++) {
          const file = path3.join(dir, "package.json");
          if (!fs3.existsSync(file)) continue;
          const pkg = JSON.parse(fs3.readFileSync(file, "utf8"));
          if (pkg.name === name) return { dir, pkg };
        }
        return null;
      }
      function moduleEntryOf(found) {
        const exported = found.pkg.exports && found.pkg.exports["."] ? found.pkg.exports["."].import : null;
        const file = typeof exported === "string" ? exported : exported && typeof exported.default === "string" ? exported.default : null;
        return file ? path3.join(found.dir, file) : null;
      }
      async function compilerOf(creator, configDir) {
        const entry = createRequire3(path3.join(configDir, "package.json")).resolve(POSTCSS_PLUGIN);
        const plugin = packageAt(entry, POSTCSS_PLUGIN);
        if (!plugin || !tailwind4DirectVersion(plugin.pkg.version)) return null;
        const pluginRequire = createRequire3(entry);
        const nodeEntry = pluginRequire.resolve("@tailwindcss/node");
        let node = null;
        const loaded = pluginRequire.cache[entry];
        if (loaded && loaded.exports === creator) {
          node = pluginRequire("@tailwindcss/node");
        } else {
          const esm = moduleEntryOf(plugin);
          if (!esm || (await import(pathToFileURL2(esm).href)).default !== creator) return null;
          const found = packageAt(nodeEntry, "@tailwindcss/node");
          const nodeEsm = found && moduleEntryOf(found);
          if (!nodeEsm) return null;
          node = await import(pathToFileURL2(nodeEsm).href);
        }
        const { Scanner } = pluginRequire("@tailwindcss/oxide");
        const complete = typeof node.compileAst === "function" && typeof node.optimize === "function" && typeof node.__unstable__loadDesignSystem === "function" && node.Features && typeof node.Features.Utilities === "number" && node.Polyfills && typeof node.Polyfills.AtProperty === "number" && typeof Scanner === "function";
        return complete ? { node, Scanner } : null;
      }
      function registeredUtilities(designSystem) {
        const names = /* @__PURE__ */ new Set();
        for (const kind of ["static", "functional"]) for (const name of designSystem.utilities.keys(kind)) names.add(String(name));
        return Array.from(names).sort();
      }
      const hasGlob = (segment) => /[*?{}[\]!()]/.test(segment);
      const segmentMatcher = (segment) => /[[\]!()]/.test(segment) || segment.split("{").length !== segment.split("}").length ? { test: () => true } : cssDirDependencyGlobRegExp2(segment);
      function sourceListings(sources) {
        const listed = /* @__PURE__ */ new Set();
        for (const { base, pattern, negated } of sources) {
          if (negated || typeof base !== "string" || typeof pattern !== "string") continue;
          const normalized = pattern.replace(/\\+/g, "/");
          let frontier = [path3.isAbsolute(normalized) ? path3.parse(normalized).root : path3.resolve(base)];
          const segments = normalized.split("/").filter((segment) => segment !== "" && segment !== ".");
          if (segments.length === 0 || segments[0] === "**") for (const dir of frontier) listed.add(dir);
          for (const segment of segments) {
            if (segment === "**" || frontier.length === 0 || listed.size > MAX_LISTED_SOURCE_DIRS) break;
            const next = [];
            for (const dir of frontier) {
              if (!hasGlob(segment)) {
                const child = path3.resolve(dir, segment);
                if (fs3.existsSync(child)) next.push(child);
                else listed.add(dir);
                continue;
              }
              listed.add(dir);
              const matches = segmentMatcher(segment);
              let entries = [];
              try {
                entries = fs3.readdirSync(dir, { withFileTypes: true });
              } catch {
                continue;
              }
              for (const entry of entries) {
                if (entry.isDirectory() && matches.test(entry.name)) next.push(path3.join(dir, entry.name));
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
            if (file && path3.resolve(file) !== stylesheet) own = false;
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
      async function compileDirect(root, { result, postcss }, compiler, established) {
        const from = result.opts.from;
        if (process.env.NODE_ENV !== "production" || typeof from !== "string" || from.length === 0) return null;
        let compiled = false;
        let loadsCode = false;
        root.walkAtRules((node2) => {
          if (COMPILED_AT_RULES.has(node2.name)) compiled = true;
          if (node2.name === "plugin" || node2.name === "config") loadsCode = true;
        });
        if (!compiled || loadsCode) return null;
        const { node, Scanner } = compiler;
        const stylesheet = path3.resolve(from);
        const tree = compilerTree(root, stylesheet);
        if (tree === null) return null;
        const css = printTree(tree);
        const base = path3.dirname(stylesheet);
        const imported = [];
        const build = await node.compileAst(tree, {
          from,
          base,
          shouldRewriteUrls: true,
          onDependency: (file) => imported.push(path3.resolve(file)),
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
            files = scanner.files.map((file) => path3.resolve(file)).sort();
            globs = scanner.globs.map((glob) => ({ base: glob.base, pattern: glob.pattern })).sort((a, b) => a.base + "\0" + a.pattern < b.base + "\0" + b.pattern ? -1 : 1);
          }
          for (const file of files) {
            if (file !== stylesheet) messages.push({ type: "dependency", plugin: POSTCSS_PLUGIN, file, parent: from });
          }
          for (const glob of globs) {
            messages.push(
              glob.pattern === "" ? { type: "dependency", plugin: POSTCSS_PLUGIN, file: path3.resolve(glob.base), parent: from } : { type: "dir-dependency", plugin: POSTCSS_PLUGIN, dir: path3.resolve(glob.base), glob: glob.pattern, parent: from, exact: true }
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
                const compiler = await compilerOf(creator, configDir);
                const done = compiler && await compileDirect(root, helpers, compiler, established);
                if (done) {
                  observed.direct = true;
                  observed.facts = done.facts;
                  return;
                }
                observed.refused = compiler ? "stylesheet" : "compiler";
              } catch (err) {
                observed.refused = String(err && err.message || err);
              }
              const from = helpers.result.opts.from;
              if (typeof from === "string" && from.length > 0) {
                for (const dir of sourceListings(namedSources(root, path3.dirname(path3.resolve(from))))) {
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
    module.exports = { createTailwind4Direct: createTailwind4Direct2 };
  }
});

// src/core/loaders/css.ts
init_esm_shims();
import fs2 from "fs";
import path2 from "path";
import crypto from "crypto";
import { performance } from "perf_hooks";
import { createRequire as createRequire2 } from "module";
import { pathToFileURL, fileURLToPath } from "url";
var import_css_modules_loader = __toESM(require_css_modules_loader(), 1);
var import_tailwind4_direct = __toESM(require_tailwind4_direct(), 1);
var import_preprocessor_resolution = __toESM(require_preprocessor_resolution(), 1);
var import_environment_observation = __toESM(require_environment_observation(), 1);

// src/core/css-compiler-requirement.ts
init_esm_shims();
import fs from "fs";
import path from "path";
import { createRequire } from "module";
var CSS_COMPILER_REQUIRED = "IONIFY_CSS_COMPILER_REQUIRED";
var CssCompilerRequiredError = class extends Error {
  code = CSS_COMPILER_REQUIRED;
  constructor(message) {
    super(message);
    this.name = "CssCompilerRequiredError";
  }
};
var POSTCSS_CONFIG_UNLOADABLE = "IONIFY_POSTCSS_CONFIG_UNLOADABLE";
var PostcssConfigUnloadableError = class extends Error {
  code = POSTCSS_CONFIG_UNLOADABLE;
  constructor(message) {
    super(message);
    this.name = "PostcssConfigUnloadableError";
  }
};
var DIRECTIVE_GATE_RE = /@tailwind\b|@import\b[^;{}]*\btailwindcss\b|@apply\b/i;
var IMPORT_SPECIFIER_RE = /^\s*(?:url\(\s*)?(?:"([^"]*)"|'([^']*)'|([^\s)"']+))/;
function importSpecifier(params) {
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
    req = createRequire(path.resolve(filePath));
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
var APPLY_SHOWN_CHARS = 60;
function isFileBeside(filePath, spec) {
  try {
    return fs.statSync(path.resolve(path.dirname(filePath), spec), { throwIfNoEntry: false })?.isFile() === true;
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
      const spec = importSpecifier(rule.params);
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
var CSS_MODULE_IMPORT_GATE_RE = /:import\(/;
function holdsUnlinkedModuleImport(css) {
  if (!CSS_MODULE_IMPORT_GATE_RE.test(css)) return false;
  let found = false;
  try {
    loadPostcss().parse(css).walkRules(/^:import\(/, () => {
      found = true;
      return false;
    });
  } catch {
    return true;
  }
  return found;
}
function storedCssHoldsCompilerDirective(stored, filePath, readCss) {
  const unlinked = CSS_MODULE_IMPORT_GATE_RE.test(stored);
  if (!unlinked && !DIRECTIVE_GATE_RE.test(stored)) return false;
  const css = readCss ? readCss() : stored;
  if (css === null) return true;
  return unlinked && holdsUnlinkedModuleImport(css) || residualCompilerDirectives(css, filePath).length > 0;
}
var compiledArtifactFiles = /* @__PURE__ */ new Set();
function storedCssFileHoldsCompilerDirective(artifactFile, filePath) {
  if (compiledArtifactFiles.has(artifactFile)) return false;
  let css;
  try {
    css = fs.readFileSync(artifactFile, "utf8");
  } catch {
    return true;
  }
  if (storedCssHoldsCompilerDirective(css, filePath)) return true;
  compiledArtifactFiles.add(artifactFile);
  return false;
}
function installedVersion(rootDir, packageName) {
  try {
    const req = createRequire(path.join(path.resolve(rootDir), "package.json"));
    const pkg = JSON.parse(fs.readFileSync(req.resolve(`${packageName}/package.json`), "utf8"));
    return typeof pkg?.version === "string" ? pkg.version : null;
  } catch {
    return null;
  }
}
function declaresDependency(rootDir, packageName) {
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(path.resolve(rootDir), "package.json"), "utf8"));
    return [pkg?.dependencies, pkg?.devDependencies].some(
      (deps) => deps && typeof deps === "object" && typeof deps[packageName] === "string"
    );
  } catch {
    return false;
  }
}
var V4_CONFIG = `export default { plugins: { "${TAILWIND4_POSTCSS_PLUGIN}": {} } }`;
var V3_CONFIG = "export default { plugins: { tailwindcss: {} } }";
async function postcssConfigLoadFailure(rootDir) {
  if (!postcssConfigDiscovery(rootDir).selected) return null;
  try {
    await loadPostcssLoadConfig()({}, rootDir);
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
  const rootDir = path.resolve(input.rootDir);
  const show = (file) => {
    const relative = path.relative(rootDir, file).replace(/\\/g, "/");
    return relative && !relative.startsWith("../") ? relative : file;
  };
  return [
    `[CSS] ${POSTCSS_CONFIG_UNLOADABLE}: ${show(input.configFile)} is the PostCSS config this project declares and it could not be loaded${input.filePath ? ` to compile ${show(input.filePath)}` : ""}: ${input.failure}`,
    "fix: make the declared PostCSS config loadable (install the project's dependencies; every plugin it names must resolve from the project), then run again.",
    "Ionify does not compile a stylesheet without the PostCSS config the project declares."
  ].join("\n");
}
var SHOWN_DIRECTIVES = 5;
function shownDirectives(directives) {
  const shown = directives.slice(0, SHOWN_DIRECTIVES).map((directive) => `\`${directive}\``).join(", ");
  const more = directives.length - SHOWN_DIRECTIVES;
  return more > 0 ? `${shown} and ${more} more` : shown;
}
function cssCompilerRequiredMessage(input) {
  const rootDir = path.resolve(input.rootDir);
  const relative = path.relative(rootDir, input.filePath).replace(/\\/g, "/");
  const subject = relative && !relative.startsWith("../") ? relative : input.filePath;
  const selected = postcssConfigDiscovery(rootDir).selected;
  const plugin = tailwind4Compiler(rootDir);
  const tailwind = installedVersion(rootDir, "tailwindcss");
  const major = tailwind ? Number.parseInt(tailwind, 10) : null;
  const lines = [
    `[CSS] ${CSS_COMPILER_REQUIRED}: ${subject} needs the Tailwind compiler and nothing in the PostCSS chain compiled it: ${shownDirectives(input.directives)} is still in the output, where a browser cannot use it.`,
    !selected ? "declared: no PostCSS config applies to this project." : input.configFailure ? `declared: ${path.relative(rootDir, selected).replace(/\\/g, "/") || selected} applies and could not be loaded, so none of its plugins ran: ${input.configFailure}` : `declared: ${path.relative(rootDir, selected).replace(/\\/g, "/") || selected} applies and does not run a Tailwind compiler on this stylesheet.`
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
  if (declaresDependency(rootDir, "@tailwindcss/vite")) {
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

// src/core/loaders/css.ts
var { lessResolutionDeps, lessResolutionObserver, sassResolutionDeps, sassResolutionObserver } = (0, import_preprocessor_resolution.createPreprocessorResolution)(path2, fileURLToPath);
var { installTailwind4Direct } = (0, import_tailwind4_direct.createTailwind4Direct)({ fs: fs2, path: path2, createRequire: createRequire2, pathToFileURL, cssDirDependencyGlobRegExp: import_css_dir_glob.cssDirDependencyGlobRegExp });
function detectPreprocessorLang(filePath) {
  const ext = path2.extname(filePath.split("?")[0].split("#")[0]).toLowerCase();
  if (ext === ".scss") return "scss";
  if (ext === ".sass") return "sass";
  if (ext === ".less") return "less";
  if (ext === ".styl" || ext === ".stylus") return "styl";
  return null;
}
function loadProjectPreprocessor(name, rootDir, fromFile) {
  for (const base of [fromFile, path2.join(rootDir, "package.json")]) {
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
        `[ionify:css] "${path2.basename(filePath)}" requires the "sass" package \u2014 install it in your project: pnpm add -D sass`
      );
    }
    const langOpts = options?.[lang] ?? options?.scss ?? {};
    const loadPaths = Array.isArray(langOpts.loadPaths) ? langOpts.loadPaths : [path2.dirname(filePath), rootDir, path2.join(rootDir, "node_modules")];
    const userImporters = Array.isArray(langOpts.importers) ? langOpts.importers : [];
    const observer = sassResolutionObserver();
    const result = sass.compileString(code, {
      syntax: lang === "sass" ? "indented" : "scss",
      url: pathToFileURL(filePath),
      ...langOpts,
      loadPaths,
      importers: [observer.importer, ...userImporters]
    });
    const loadedFiles = [];
    for (const u of result.loadedUrls ?? []) {
      try {
        const p = fileURLToPath(u);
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
    const less = loadProjectPreprocessor("less", rootDir, filePath);
    if (!less) {
      throw new Error(
        `[ionify:css] "${path2.basename(filePath)}" requires the "less" package \u2014 install it in your project: pnpm add -D less`
      );
    }
    const langOpts = options?.less ?? {};
    const paths = Array.isArray(langOpts.paths) ? langOpts.paths : [path2.dirname(filePath), rootDir];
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
var cachedPostcssConfigByRoot = /* @__PURE__ */ new Map();
var pendingPostcssConfigByRoot = /* @__PURE__ */ new Map();
async function getPostcssConfigProfiled(rootDir) {
  const declared = postcssConfigDiscovery(rootDir).selected;
  const key = `${path2.resolve(rootDir)}\0${declared ?? ""}`;
  const cached = cachedPostcssConfigByRoot.get(key);
  if (cached) return { config: cached, loadMs: 0, waitMs: 0, cacheHit: true };
  const pending = pendingPostcssConfigByRoot.get(key);
  if (pending) {
    const started2 = cssProfileNow();
    return { config: await pending, loadMs: 0, waitMs: cssProfileNow() - started2, cacheHit: false };
  }
  const started = cssProfileNow();
  const postcssLoadConfig = loadPostcssLoadConfig();
  const load = (async () => {
    try {
      const { value: result, read } = await (0, import_environment_observation.observeEnvironmentAsync)(async () => await postcssLoadConfig({}, rootDir), {
        compiler: (0, import_environment_observation.compilerPackages)(rootDir)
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
          postcssConfigUnloadableMessage({ rootDir, configFile: declared, failure: postcssConfigFailureText(error) })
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
  return { config: await load, loadMs: cssProfileNow() - started, waitMs: 0, cacheHit: false };
}
async function loadPostcssChain(rootDir) {
  return (await getPostcssConfigProfiled(rootDir)).config.configFile;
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
  return performance.now();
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
    const abs = path2.join(rootDir, candidate);
    if (fs2.existsSync(abs)) return abs;
  }
  return null;
}
function classifyTailwindPipeline(rootDir, plugins, configFile) {
  const raw = readRawPostcssPlugins(configFile);
  const classified = classifyTailwindPostcssPlugins(plugins, raw, tailwindConfigDeclaration(rootDir, raw));
  if (classified.reason !== null || classified.indexes.length === 0) return classified;
  const unadmitted = tailwind3PipelineAdmissionReason(rootDir, (0, import_environment_observation.rawEnvironment)().IONIFY_STATE_DIR || path2.join(rootDir, ".ionify"));
  return unadmitted === null ? classified : { indexes: [], configPath: null, reason: unadmitted };
}
function cssMayUseTailwindSyntax(css) {
  return /@(?:tailwind|apply|config|import|layer|screen|variants|responsive|theme|utility|variant|custom-variant)\b|\b(?:theme|screen)\s*\(/.test(css);
}
var CONTENT_INDEPENDENT_AT_RULES = /* @__PURE__ */ new Set([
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
    const req = createRequire2(path2.join(rootDir, "package.json"));
    const tailwindFactory = req("tailwindcss");
    const tailwindEntry = req.resolve("tailwindcss");
    const loadConfigPath = [
      path2.join(path2.dirname(tailwindEntry), "lib", "load-config.js"),
      path2.join(path2.dirname(tailwindEntry), "lib", "lib", "load-config.js")
    ].find((candidate) => fs2.existsSync(candidate)) ?? path2.join(path2.dirname(tailwindEntry), "lib", "load-config.js");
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
  if (trimmed.startsWith("/")) return path2.resolve(rootDir, "." + trimmed);
  if (trimmed.startsWith("@/")) return path2.resolve(rootDir, "src", trimmed.slice(2));
  if (trimmed.startsWith(".") || trimmed.startsWith("..")) return path2.resolve(path2.dirname(filePath), trimmed);
  const specifier = trimmed.startsWith("~") ? trimmed.slice(1) : trimmed;
  try {
    return createRequire2(filePath).resolve(specifier);
  } catch {
    return path2.resolve(path2.dirname(filePath), trimmed);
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
  return path2.isAbsolute(value) ? path2.resolve(value) : path2.resolve(path2.dirname(fromFile) || rootDir, value);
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
function collectPostcssMessageDeps(messages, rootDir, filePath, tailwindGraphFiles = null, dirDeps = null, provenance = null) {
  const deps = [];
  const seen = /* @__PURE__ */ new Set();
  const stateDirs = unrecordedStateDirs(messages, rootDir);
  const inEngineState = (target) => stateDirs.some(
    (dir) => path2.sep === "/" ? target === dir || target.startsWith(`${dir}/`) : pathAtOrInside(path2.resolve(target), dir)
  );
  const add = (depPath, plugin, kind = "dependency") => {
    if (!depPath) return;
    const normalized = path2.resolve(depPath).replace(/\\+/g, "/");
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
      add(normalizeDependencyPath(msg.file, rootDir, filePath), msg.plugin, msg.type);
      continue;
    }
    if (msg.type === "dir-dependency" && typeof msg.dir === "string") {
      const baseDir = normalizeDependencyPath(msg.dir, rootDir, filePath);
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
      const dep = raw ? normalizeDependencyPath(raw, rootDir, filePath) : null;
      if (!dep || inEngineState(dep)) continue;
      if (fs2.existsSync(dep) && fs2.statSync(dep).isDirectory()) {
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
  if (configFile && fs2.existsSync(configFile)) {
    try {
      const raw = fs2.readFileSync(configFile);
      configFileHash = getCacheKey(raw);
      const abs = path2.resolve(configFile);
      const rel = path2.relative(rootDir, abs).replace(/\\+/g, "/");
      configFileId = rel && !rel.startsWith("../") ? rel : path2.basename(abs);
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
      const baseName = path2.basename(filename || filePath).replace(/\.[^.]+$/, "");
      const rel = path2.relative(rootDir, filename || filePath).replace(/\\+/g, "/");
      const hashHex = crypto.createHash("sha256").update(`${rel}:${name}`).digest("hex");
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
    const relative = path2.relative(rootDir, filename || filePath).replace(/\\+/g, "/");
    const seed = crypto.createHash("sha1").update(relative).digest("hex").slice(0, 6);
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
  rootDir,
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
    const started = cssProfileNow();
    const pre = await runPreprocessor(code, filePath, rootDir, preprocessorLang, preprocessorOptions);
    preprocessorMs += cssProfileNow() - started;
    sourceCss = pre.css;
    preprocessorDeps.push(...pre.deps, ...pre.absentDeps);
    preprocessorUnobserved = pre.unobserved;
    preprocessorIdentity = { lang: preprocessorLang, version: pre.version, options: preprocessorOptions };
  }
  const configProfile = await getPostcssConfigProfiled(rootDir);
  const { plugins, options, configFile, environment: loadEnvironment } = configProfile.config;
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
  const tailwind4ConfigDir = configFile ? path2.dirname(configFile) : rootDir;
  const tailwind4Facts = tailwind4Direct && tailwind4Compiler(tailwind4ConfigDir) ? installTailwind4Direct(pipeline, tailwind4ConfigDir, tailwind4Direct.established) : null;
  const tailwind4Input = observeTailwind4Input(pipeline, tailwind4ConfigDir);
  applyTailwind4SourcePolicy(pipeline, rootDir);
  let tokens;
  const composedDependencies = /* @__PURE__ */ new Set();
  if (modules) {
    const scopedName = createScopedNameGenerator({ rootDir, filePath, modulesOptions });
    const CssModuleFileLoader = loadPostcssModulesFileLoader();
    pipeline.push(
      loadPostcssModules()({
        Loader: (0, import_css_modules_loader.observedCssModuleLoader)(CssModuleFileLoader, {
          path: path2,
          filePath,
          rootDir,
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
  const { value: result, read: processEnvironment } = await (0, import_environment_observation.observeEnvironmentAsync)(
    async () => await runner.process(sourceCss, {
      ...options,
      from: filePath,
      map: false
    }),
    { compiler: (0, import_environment_observation.compilerPackages)(rootDir) }
  );
  postcssProcessMs += cssProfileNow() - processStart;
  await assertCssCompiled({ css: result.css, filePath, rootDir });
  (0, import_css_modules_loader.assertComposedClassesDefined)(tokens, { path: path2, filePath, rootDir, inputs: composedDependencies });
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
  const tailwindGraphFiles = tailwindGraphContent.profile.enabled && tailwindContentAuthority.mode === "graph" ? new Set(tailwindContentAuthority.files.map((item) => path2.resolve(item).replace(/\\+/g, "/"))) : null;
  const dirDeps = [];
  if (preprocessorUnobserved) dirDeps.push({ dir: path2.dirname(filePath), glob: import_preprocessor_resolution.UNOBSERVED_DIR_GLOB });
  const depProvenance = /* @__PURE__ */ new Map();
  const readElsewhere = new Set(seenDeps);
  for (const dep of collectPostcssMessageDeps(result.messages || [], rootDir, filePath, tailwindGraphFiles, dirDeps, depProvenance)) {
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
    postcssConfigFile: configFile ?? null,
    configEnvironment: (0, import_environment_observation.mergeEnvironmentReads)(loadEnvironment, processEnvironment),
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
var CSS_INJECTOR_VERSION = "inject:4";
var CSS_UPDATE_PARAM = "ionify-update";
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

export {
  require_css_modules_loader,
  CSS_COMPILER_REQUIRED,
  POSTCSS_CONFIG_UNLOADABLE,
  holdsUnlinkedModuleImport,
  storedCssHoldsCompilerDirective,
  storedCssFileHoldsCompilerDirective,
  postcssConfigUnloadableMessage,
  assertCssCompiled,
  detectPreprocessorLang,
  tailwind4ScanDepsOf,
  loadPostcssChain,
  cssMayUseTailwindSyntax,
  cssNeedsTailwindContentScan,
  resolveCssSpecifier,
  rewriteCssUrls,
  setDeferredCssDemandBusyGate,
  flushDeferredCssDemandAnalysesForTests,
  compileCss,
  CSS_INJECTOR_VERSION,
  CSS_UPDATE_PARAM,
  renderCssModule,
  renderCssTokensModule,
  renderCssRawStringModule,
  renderCssUrlModule
};
