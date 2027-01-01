"use strict";
/**
 * Ruling 43 §6: one Tailwind 4 compiler preparation per stylesheet compile.
 *
 * `@tailwindcss/postcss` prepares the compiler, scans every source of the project and reports each of them, on every
 * compile. The production jobs (worker.cjs, and css-jobs.ts in process) run the same steps here, with the same
 * packages the installed plugin loads, and in the same order:
 *
 *   compileAst() → design system (its registered utilities) → sources → candidates → build() → optimize()
 *
 * so one compile supplies the CSS and the facts the CSS authority records (registered utilities, sources, scanned
 * files). When the authority supplies the scan of these sources as already established (css-tailwind4-demand.ts:
 * directory membership proven, every file's candidates bound to its bytes), that scan is consumed instead of repeated:
 * its possibly-effective candidates under the same registered utilities, else everything extracted from the same
 * files (Ruling 44 §8.1). The real compiler still derives the CSS.
 *
 * Everything outside the qualified domain below, and every failure, is left to the plugin itself, which then compiles,
 * or reports the error, exactly as it does alone. Dev does not use this module (the plugin is incremental there).
 */
const POSTCSS_PLUGIN = "@tailwindcss/postcss";
/** The compiler versions whose plugin this module was checked against, byte for byte (tests/css-tailwind4-direct.test.ts). */
const QUALIFIED = [
  ["4.1.18", "4.1.18"],
  ["4.2.4", "4.2.4"],
  ["4.3.1", "4.3.5"],
];
/** What the plugin looks for before it does anything (its "quick bail check"). */
const COMPILED_AT_RULES = new Set(["import", "reference", "theme", "variant", "config", "plugin", "apply", "tailwind"]);
/** A named source whose directories are many: beyond this, only those found so far are listed. */
const MAX_LISTED_SOURCE_DIRS = 2000;

/** The Node modules come from the caller, as in preprocessor-resolution.cjs: the bundle that inlines this has no `require`. */
function createTailwind4Direct({ fs, path, createRequire, pathToFileURL, cssDirDependencyGlobRegExp }) {
function versionNumber(version) {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
  return match ? Number(match[1]) * 1e6 + Number(match[2]) * 1e3 + Number(match[3]) : null;
}

function tailwind4DirectVersion(version) {
  const at = versionNumber(String(version));
  return at !== null && QUALIFIED.some(([from, to]) => at >= versionNumber(from) && at <= versionNumber(to));
}

function packageAt(entry, name) {
  for (let dir = path.dirname(entry), depth = 0; depth < 8; dir = path.dirname(dir), depth++) {
    const file = path.join(dir, "package.json");
    if (!fs.existsSync(file)) continue;
    const pkg = JSON.parse(fs.readFileSync(file, "utf8"));
    if (pkg.name === name) return { dir, pkg };
  }
  return null;
}

function moduleEntryOf(found) {
  const exported = found.pkg.exports && found.pkg.exports["."] ? found.pkg.exports["."].import : null;
  const file = typeof exported === "string" ? exported : exported && typeof exported.default === "string" ? exported.default : null;
  return file ? path.join(found.dir, file) : null;
}

/**
 * The compiler packages of the plugin `creator` is, in the module format the PostCSS config loaded it in (a second
 * format would be a second copy of the compiler), or null when `creator` is not the installed plugin itself.
 */
async function compilerOf(creator, configDir) {
  const entry = createRequire(path.join(configDir, "package.json")).resolve(POSTCSS_PLUGIN);
  const plugin = packageAt(entry, POSTCSS_PLUGIN);
  if (!plugin || !tailwind4DirectVersion(plugin.pkg.version)) return null;
  const pluginRequire = createRequire(entry);
  const nodeEntry = pluginRequire.resolve("@tailwindcss/node");
  let node = null;
  const loaded = pluginRequire.cache[entry];
  if (loaded && loaded.exports === creator) {
    node = pluginRequire("@tailwindcss/node");
  } else {
    const esm = moduleEntryOf(plugin);
    if (!esm || (await import(pathToFileURL(esm).href)).default !== creator) return null;
    const found = packageAt(nodeEntry, "@tailwindcss/node");
    const nodeEsm = found && moduleEntryOf(found);
    if (!nodeEsm) return null;
    node = await import(pathToFileURL(nodeEsm).href);
  }
  const { Scanner } = pluginRequire("@tailwindcss/oxide");
  const complete =
    typeof node.compileAst === "function" &&
    typeof node.optimize === "function" &&
    typeof node.__unstable__loadDesignSystem === "function" &&
    node.Features && typeof node.Features.Utilities === "number" &&
    node.Polyfills && typeof node.Polyfills.AtProperty === "number" &&
    typeof Scanner === "function";
  return complete ? { node, Scanner } : null;
}

/** The sorted names of the utilities a design system registers. */
function registeredUtilities(designSystem) {
  const names = new Set();
  for (const kind of ["static", "functional"]) for (const name of designSystem.utilities.keys(kind)) names.add(String(name));
  return Array.from(names).sort();
}

const hasGlob = (segment) => /[*?{}[\]!()]/.test(segment);
/** A segment the shared glob dialect has no syntax for (a class, a brace holding `/`) matches every entry. */
const segmentMatcher = (segment) =>
  /[[\]!()]/.test(segment) || segment.split("{").length !== segment.split("}").length
    ? { test: () => true }
    : cssDirDependencyGlobRegExp(segment);

/**
 * The directories whose entries decide what a source names. The compiler reports what it found: a named source that
 * matches nothing yet, or a pattern over directories (`packages/*\/src`), is in no report, so a file or directory
 * appearing there would not be a change of any input. Listed until the pattern's `**`, whose directories it reports.
 */
function sourceListings(sources) {
  const listed = new Set();
  for (const { base, pattern, negated } of sources) {
    if (negated || typeof base !== "string" || typeof pattern !== "string") continue;
    const normalized = pattern.replace(/\\+/g, "/");
    let frontier = [path.isAbsolute(normalized) ? path.parse(normalized).root : path.resolve(base)];
    const segments = normalized.split("/").filter((segment) => segment !== "" && segment !== ".");
    if (segments.length === 0 || segments[0] === "**") for (const dir of frontier) listed.add(dir);
    for (const segment of segments) {
      if (segment === "**" || frontier.length === 0 || listed.size > MAX_LISTED_SOURCE_DIRS) break;
      const next = [];
      for (const dir of frontier) {
        if (!hasGlob(segment)) {
          const child = path.resolve(dir, segment);
          if (fs.existsSync(child)) next.push(child);
          else listed.add(dir);
          continue;
        }
        listed.add(dir);
        const matches = segmentMatcher(segment);
        let entries = [];
        try {
          entries = fs.readdirSync(dir, { withFileTypes: true });
        } catch {
          continue;
        }
        for (const entry of entries) {
          if (entry.isDirectory() && matches.test(entry.name)) next.push(path.join(dir, entry.name));
        }
      }
      frontier = next;
    }
  }
  return Array.from(listed).sort();
}

/** The sources a stylesheet names, read from its at-rules (the plugin's own compile does not report them). */
function namedSources(root, base) {
  const sources = [];
  root.walkAtRules((node) => {
    const params = String(node.params || "").trim();
    const quoted =
      node.name === "source"
        ? /^(["'])(.*)\1$/.exec(params)
        : /^(?:import|reference|tailwind)$/.test(node.name)
          ? /\bsource\(\s*(["'])(.*?)\1\s*\)/.exec(params)
          : null;
    if (quoted) sources.push({ base, pattern: quoted[2], negated: false });
  });
  return sources;
}

/** `root` as the compiler's tree, the way the plugin converts it; null when a node comes from another stylesheet. */
function compilerTree(root, stylesheet) {
  let own = true;
  const convert = (container, nodes) => {
    container.each((node) => {
      const file = node.source && node.source.input && node.source.input.file;
      if (file && path.resolve(file) !== stylesheet) own = false;
      if (node.type === "decl") {
        nodes.push({ kind: "declaration", property: node.prop, value: node.value, important: node.important });
      } else if (node.type === "rule") {
        nodes.push({ kind: "rule", selector: node.selector, nodes: convert(node, []) });
      } else if (node.type === "atrule") {
        nodes.push({ kind: "at-rule", name: `@${node.name}`, params: node.params, nodes: node.nodes ? convert(node, []) : [] });
      } else if (node.type === "comment" && node.text.startsWith("!")) {
        nodes.push({ kind: "comment", value: node.text });
      }
    });
    return nodes;
  };
  const nodes = convert(root, []);
  return own ? nodes : null;
}

/** The compiled tree as the text the plugin hands the optimizer. */
function printTree(nodes, depth = 0) {
  const indent = "  ".repeat(depth);
  let css = "";
  for (const node of nodes) {
    if (node.kind === "declaration") {
      css += `${indent}${node.property}: ${node.value}${node.important ? " !important" : ""};\n`;
    } else if (node.kind === "rule") {
      css += `${indent}${node.selector} {\n${printTree(node.nodes, depth + 1)}${indent}}\n`;
    } else if (node.kind === "at-rule") {
      css += node.nodes.length === 0
        ? `${indent}${node.name} ${node.params};\n`
        : `${indent}${node.name}${node.params ? ` ${node.params} ` : " "}{\n${printTree(node.nodes, depth + 1)}${indent}}\n`;
    } else if (node.kind === "comment") {
      css += `${indent}/*${node.value}*/\n`;
    }
  }
  return css;
}

const sameList = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((item, index) => item === b[index]);

/**
 * One direct compile of `root`, or null when the stylesheet is outside the qualified domain. Throws what the compiler
 * throws; the caller then lets the plugin report it.
 */
async function compileDirect(root, { result, postcss }, compiler, established) {
  const from = result.opts.from;
  if (process.env.NODE_ENV !== "production" || typeof from !== "string" || from.length === 0) return null;
  let compiled = false;
  let loadsCode = false;
  root.walkAtRules((node) => {
    if (COMPILED_AT_RULES.has(node.name)) compiled = true;
    if (node.name === "plugin" || node.name === "config") loadsCode = true;
  });
  if (!compiled || loadsCode) return null;
  const { node, Scanner } = compiler;
  const stylesheet = path.resolve(from);
  const tree = compilerTree(root, stylesheet);
  if (tree === null) return null;
  const css = printTree(tree);
  const base = path.dirname(stylesheet);
  const imported = [];
  const build = await node.compileAst(tree, {
    from,
    base,
    shouldRewriteUrls: true,
    onDependency: (file) => imported.push(path.resolve(file)),
    polyfills: from.endsWith(".module.css") ? node.Polyfills.All ^ node.Polyfills.AtProperty : node.Polyfills.All,
  });
  // Anything but a stylesheet here is code a `@plugin` or `@config` of the closure loaded.
  if (build.features === node.Features.None || imported.some((file) => !/\.css$/i.test(file))) return null;
  const designSystem = await node.__unstable__loadDesignSystem(css, { base });
  const utilities = registeredUtilities(designSystem);

  const messages = imported.map((file) => ({ type: "dependency", plugin: POSTCSS_PLUGIN, file, parent: from }));
  let candidates = [];
  let facts = null;
  if (build.features & node.Features.Utilities) {
    const cwd = process.cwd();
    const root_ = build.root === "none" ? [] : build.root === null
      ? [{ base: cwd, pattern: "**/*", negated: false }]
      : [{ ...build.root, negated: false }];
    const sources = root_.concat(build.sources);
    const sourcesKey = JSON.stringify(sources.map((source) => [source.base, source.pattern, source.negated === true]));
    // The same sources: the established files and globs. Under other registered utilities (an `@utility` changed)
    // the compiler is handed everything extracted from those files (`all`), which is what its own scan returns.
    const known = established && established.sources === sourcesKey ? established : null;
    let files;
    let globs;
    if (known) {
      ({ files, globs } = known);
      candidates = sameList(known.utilities, utilities) ? known.candidates : known.all;
    } else {
      const scanner = new Scanner({ sources });
      candidates = scanner.scan();
      files = scanner.files.map((file) => path.resolve(file)).sort();
      globs = scanner.globs
        .map((glob) => ({ base: glob.base, pattern: glob.pattern }))
        .sort((a, b) => (a.base + "\0" + a.pattern < b.base + "\0" + b.pattern ? -1 : 1));
    }
    for (const file of files) {
      if (file !== stylesheet) messages.push({ type: "dependency", plugin: POSTCSS_PLUGIN, file, parent: from });
    }
    // `exact`: the scanned files are reported above, each by name; the directory names membership only.
    for (const glob of globs) {
      messages.push(
        glob.pattern === ""
          ? { type: "dependency", plugin: POSTCSS_PLUGIN, file: path.resolve(glob.base), parent: from }
          : { type: "dir-dependency", plugin: POSTCSS_PLUGIN, dir: path.resolve(glob.base), glob: glob.pattern, parent: from, exact: true },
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

/**
 * Puts the direct compile in the place of the Tailwind 4 plugin's own main step, for a plugin the PostCSS config
 * declares without options (its options are not observable on an instance). Call it before the creators of `pipeline`
 * are instantiated. `observed.facts` receives what the compile established; it stays null when the plugin compiled.
 */
function installTailwind4Direct(pipeline, configDir, established) {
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
          const done = compiler && (await compileDirect(root, helpers, compiler, established));
          if (done) {
            observed.direct = true;
            observed.facts = done.facts;
            return;
          }
          observed.refused = compiler ? "stylesheet" : "compiler";
        } catch (err) {
          // The plugin compiles the untouched stylesheet itself and reports what is wrong with it.
          observed.refused = String((err && err.message) || err);
        }
        const from = helpers.result.opts.from;
        if (typeof from === "string" && from.length > 0) {
          for (const dir of sourceListings(namedSources(root, path.dirname(path.resolve(from))))) {
            helpers.result.messages.push({ type: "dir-dependency", plugin: POSTCSS_PLUGIN, dir, glob: "*", parent: from, exact: true });
          }
        }
        return main.Once(root, helpers);
      },
    };
    pipeline[index] = { ...instance, plugins: [fixPaths, direct] };
  }
  return observed;
}

return { installTailwind4Direct, sourceListings, tailwind4DirectVersion };
}

module.exports = { createTailwind4Direct };
