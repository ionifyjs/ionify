import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { assertPublicSurface } from "./hybrid-release-boundary.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
assertPublicSurface(root);
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const expectedTargets = [
  "darwin-arm64",
  "darwin-x64",
  "linux-arm64-gnu",
  "linux-arm64-musl",
  "linux-x64-gnu",
  "linux-x64-musl",
  "win32-arm64-msvc",
  "win32-x64-msvc",
];

function collectFiles(target) {
  const stat = fs.statSync(target);
  if (stat.isFile()) return [target];
  return fs.readdirSync(target, { withFileTypes: true }).flatMap((entry) =>
    collectFiles(path.join(target, entry.name)),
  );
}

if (pkg.name !== "@ionify/ionify" || !pkg.version) throw new Error("invalid main package identity");
if (fs.existsSync(path.join(root, "dist", "ionify_core.node"))) {
  throw new Error("main package must not contain a host-specific native addon");
}
for (const target of expectedTargets) {
  const native = JSON.parse(fs.readFileSync(path.join(root, "native-packages", target, "package.json"), "utf8"));
  const expectedName = `@ionify/ionify-${target}`;
  if (native.name !== expectedName || native.version !== pkg.version) {
    throw new Error(`${target} identity/version does not match the main package`);
  }
  if (pkg.optionalDependencies?.[expectedName] !== pkg.version) {
    throw new Error(`${expectedName} is not an exact optional dependency`);
  }
}
if (Object.keys(pkg.optionalDependencies ?? {}).length !== expectedTargets.length) {
  throw new Error("main package must declare exactly eight native optional dependencies");
}

// 0.1.40 npm README amendment (Owner Ruling 08 §2; enforcement Ruling 11 D5; record F-B40-README.v1.md). The README is the
// frozen 0.1.39 npm README (sha256 2dafbded98cbdd30…) plus exactly three edits: the defineConfig import from
// "@ionify/ionify", one sentence after the component status table, and "## Built-in Support" (with "### Integrated Tooling")
// replaced by "## Supported Domains" (rendered from docs/contracts/public-capability-claims.json). Each edit must occur exactly
// once and is reversed; the result must be the frozen bytes. The unchanged 0.1.39 checks below run on that reversed text.
const FROZEN_README_SHA256 = "2dafbded98cbdd308c871e4427f46fff9219304361558020eac432864bc8b36c";
const FROZEN_IMPORT = "import { defineConfig } from \"ionify\";";
const AMENDED_IMPORT = "import { defineConfig } from \"@ionify/ionify\";";
const AMENDED_INSERTION = "The table above is the status of engine components. What a project can rely on is stated below.\n\n";
const FROZEN_BUILT_IN = "## Built-in Support\n\nIonify handles common frontend capabilities directly, without requiring\nIonify-specific plugins:\n\n- React and Fast Refresh\n- JavaScript, TypeScript, JSX, and TSX\n- ES modules and CommonJS dependency interop\n- CSS and CSS Modules\n- Static assets\n- Dynamic imports and code splitting\n- Hot Module Replacement\n- Environment files and `import.meta.env`\n- Workspace and monorepo discovery\n- Sass and Less when the corresponding compiler package is installed\n\n### Integrated Tooling\n\nIonify also integrates directly with project-level tooling such as Tailwind CSS\nand PostCSS when their normal project packages and configuration are present.\n\n";
const AMENDED_SUPPORTED_DOMAINS = "## Supported Domains\n\nEach row holds inside the domain it states. A project outside a row's domain is outside what Ionify supports, whether or not it builds.\n\n<!-- capability-claims:begin (rendered from docs/contracts/public-capability-claims.json; do not edit by hand) -->\n| Capability | Status | Domain and limits |\n| --- | --- | --- |\n| React applications | Supported | Client-rendered React with JSX or TSX, Fast Refresh in dev. React is the one UI framework Ionify compiles. |\n| JavaScript, TypeScript, JSX, TSX | Supported | Project sources. TypeScript types are removed, not checked. Run `tsc --noEmit` for type checking. |\n| npm dependencies (ES modules and CommonJS) | Supported when | Packages that run in a browser. A package that reads a Node global such as `process` needs a provider in `resolve.runtimeGlobals` or a `define` that settles the read. Without one the build is refused and names the global and the file that reads it. Ionify adds no polyfill on its own. |\n| CSS, CSS Modules, assets referenced from CSS | Supported | Stylesheets imported from project sources. |\n| Sass, SCSS, Less | Supported when | The project installs the compiler package (`sass` or `less`). Stylus is not supported. |\n| PostCSS | Supported when | The project declares a PostCSS config and installs every plugin it names. Ionify runs the declared plugins and no others. |\n| Tailwind CSS 3 | Supported when | The `tailwindcss` PostCSS plugin, declared in the project's PostCSS config. |\n| Tailwind CSS 4 | Supported when | The `@tailwindcss/postcss` plugin, declared in the project's PostCSS config. `@tailwindcss/vite` is a Vite plugin and is not run. A Tailwind stylesheet that no declared plugin compiled is refused as `IONIFY_CSS_COMPILER_REQUIRED`; Ionify installs no compiler. |\n| Static assets, dynamic imports, code splitting | Supported | Project sources and their dependencies. |\n| Environment files, `import.meta.env`, `define` | Supported | `.env` files by mode, and `define` in project sources and in dependencies. |\n| Aliases and tsconfig `paths` | Supported | `resolve.alias` and tsconfig `paths`, including a project nested inside a workspace. |\n| Workspaces and linked packages | Supported | Projects installed with npm, pnpm or Yarn 1; workspace projects; a dependency the package manager links from outside the project root. Bun and Yarn Plug'n'Play installs are not qualified. |\n| Deployment base | Supported | Root, sub-path, relative and absolute-URL `base`, in HTML, chunks, CSS, assets and `import.meta.env.BASE_URL`. |\n| Platforms | Supported | Node.js 22 and 24 on macOS (arm64, x64), Linux (x64, arm64; glibc and musl) and Windows (x64, arm64). |\n| Vue, Svelte, Solid, Angular, Astro | Not supported | Ionify runs no compiler for these. A `.vue`, `.svelte` or `.astro` file is not compiled. |\n| Vite and Rollup plugins | Not supported | Ionify has no plugin API. A feature a project gets from a bundler plugin (file-based route generation, for example) has to come from that tool's own CLI or from code. |\n| Next.js, server rendering, React Server Components | Not supported | Ionify builds client-rendered applications. |\n<!-- capability-claims:end -->\n\n";
function exactlyOnce(text, needle, label) {
  const at = text.indexOf(needle);
  if (at < 0 || text.indexOf(needle, at + needle.length) >= 0) throw new Error(`README must contain exactly one ${label}`);
  return at;
}
const amendedReadme = fs.readFileSync(path.join(root, "README.md"), "utf8");
let reversedReadme = amendedReadme;
{
  const at = exactlyOnce(reversedReadme, AMENDED_SUPPORTED_DOMAINS, "0.1.40 Supported Domains section");
  reversedReadme = reversedReadme.slice(0, at) + FROZEN_BUILT_IN + reversedReadme.slice(at + AMENDED_SUPPORTED_DOMAINS.length);
}
{
  const at = exactlyOnce(reversedReadme, AMENDED_INSERTION + "## What's New\n", "0.1.40 status-table sentence");
  reversedReadme = reversedReadme.slice(0, at) + reversedReadme.slice(at + AMENDED_INSERTION.length);
}
{
  const at = exactlyOnce(reversedReadme, AMENDED_IMPORT, "0.1.40 defineConfig import");
  reversedReadme = reversedReadme.slice(0, at) + FROZEN_IMPORT + reversedReadme.slice(at + AMENDED_IMPORT.length);
}
if (crypto.createHash("sha256").update(reversedReadme).digest("hex") !== FROZEN_README_SHA256) {
  throw new Error("README differs from the frozen 0.1.39 npm README by more than the three authorized 0.1.40 edits");
}
const readme = reversedReadme;
const expectedWhatsNew = `## What's New

### 0.1.36 — Cross-platform native runtime

Fixed #6: Ionify could fail to load its native engine on environments that
didn't match the binary distributed with the package.

Ionify now automatically selects the correct native runtime for supported
macOS, Windows, and Linux environments, with no platform configuration
required.

`;
const expectedBuiltIn = `## Built-in Support

Ionify handles common frontend capabilities directly, without requiring
Ionify-specific plugins:

- React and Fast Refresh
- JavaScript, TypeScript, JSX, and TSX
- ES modules and CommonJS dependency interop
- CSS and CSS Modules
- Static assets
- Dynamic imports and code splitting
- Hot Module Replacement
- Environment files and \`import.meta.env\`
- Workspace and monorepo discovery
- Sass and Less when the corresponding compiler package is installed

### Integrated Tooling

Ionify also integrates directly with project-level tooling such as Tailwind CSS
and PostCSS when their normal project packages and configuration are present.

`;

function sectionRange(text, heading) {
  const marker = `${heading}\n`;
  const start = text.indexOf(marker);
  if (start < 0 || text.indexOf(marker, start + marker.length) >= 0) {
    throw new Error(`README must contain exactly one ${heading} section`);
  }
  const next = text.indexOf("\n## ", start + marker.length);
  return { start, end: next < 0 ? text.length : next + 1 };
}

function readSection(text, heading) {
  const { start, end } = sectionRange(text, heading);
  return text.slice(start, end);
}

function removeSection(text, heading, required = true) {
  if (!text.includes(`${heading}\n`)) {
    if (required) throw new Error(`README is missing ${heading}`);
    return text;
  }
  const { start, end } = sectionRange(text, heading);
  return text.slice(0, start) + text.slice(end);
}

function replaceSection(text, heading, replacement) {
  const { start, end } = sectionRange(text, heading);
  return text.slice(0, start) + replacement + text.slice(end);
}

if (readSection(readme, "## What's New") !== expectedWhatsNew) {
  throw new Error("README What's New must contain only the exact 0.1.36 release note");
}
if (readSection(readme, "## Built-in Support") !== expectedBuiltIn) {
  throw new Error("README Built-in Support differs from the audited built-in capability section");
}
if (/^### 0\.1\.37\b/m.test(readme)) {
  throw new Error("README must not contain a 0.1.37 release note");
}

const readmeBaseRef = process.env.IONIFY_README_BASE_REF || "origin/main";
const baselineResult = spawnSync("git", ["show", `${readmeBaseRef}:README.md`], {
  cwd: root,
  encoding: "utf8",
});
if (baselineResult.status !== 0) {
  throw new Error(
    `unable to read authoritative README baseline ${readmeBaseRef}: ${baselineResult.stderr.trim()}`,
  );
}
const baselineReadme = baselineResult.stdout;
const quickStart = readSection(readme, "## Quick Start");
const baselineQuickStart = readSection(baselineReadme, "## Quick Start");
const baselinePackageCommand = "pnpm add -D ionify";
const packageCommandOccurrences = baselineQuickStart.split(baselinePackageCommand).length - 1;
if (packageCommandOccurrences !== 1) {
  throw new Error(
    `authoritative README baseline must contain exactly one '${baselinePackageCommand}' in Quick Start`,
  );
}
const expectedQuickStart = baselineQuickStart.replace(
  baselinePackageCommand,
  "pnpm add -D @ionify/ionify",
);
if (quickStart !== expectedQuickStart) {
  throw new Error(
    `README Quick Start must differ from ${readmeBaseRef} only by the @ionify/ionify package-name correction`,
  );
}
const candidateOutsideAuthorizedSections = removeSection(
  removeSection(
    replaceSection(readme, "## Quick Start", baselineQuickStart),
    "## Built-in Support",
  ),
  "## What's New",
);
const baselineOutsideAuthorizedSections = removeSection(
  removeSection(baselineReadme, "## Built-in Support", false),
  "## What's New",
);
if (candidateOutsideAuthorizedSections !== baselineOutsideAuthorizedSections) {
  throw new Error(
    `README contains byte changes outside What's New, Built-in Support, and the Quick Start package name relative to ${readmeBaseRef}`,
  );
}
for (const script of ["publish-all.mjs", "real-registry-smoke.mjs", "release-local-registry.mjs"]) {
  if (!fs.existsSync(path.join(root, "scripts", script))) throw new Error(`missing release script: ${script}`);
}

const publicSurfaceFiles = [
  path.join(root, "src"),
  path.join(root, "dist"),
  path.join(root, "native-packages"),
  path.join(root, "README.md"),
  path.join(root, "package.json"),
].flatMap(collectFiles);
const privateMarker = new RegExp(
  String.raw`(?:DocsV\x32|Gate[ -]?\x32|G\x32-[A-Z0-9-]+|docs\/(?:gate-\x32|g\x32-)|\/Users\/khaled` +
    String.raw`salem|github_pa` +
    String.raw`t_|gh` +
    String.raw`p_)`,
  "i",
);
for (const file of publicSurfaceFiles) {
  const bytes = fs.readFileSync(file);
  if (bytes.includes(0)) continue;
  if (privateMarker.test(bytes.toString("utf8"))) {
    throw new Error(`private release marker found in public surface: ${path.relative(root, file)}`);
  }
}

const privateBinaryMarker = new RegExp(
  String.raw`(?:DocsV\x32|Gate[ -]?\x32|G\x32-[A-Z0-9-]+|\/Users\/[^/\0]+\/|\/home\/[^/\0]+\/|` +
    String.raw`[A-Z]:[\\/]Users[\\/][^\\/\0]+[\\/]|[A-Z]:[\\/]a[\\/][^\\/\0]+[\\/]|\/workspace\/)`,
  "i",
);
for (const nativeFile of publicSurfaceFiles.filter((file) => file.endsWith(".node"))) {
  if (privateBinaryMarker.test(fs.readFileSync(nativeFile).toString("latin1"))) {
    throw new Error(
      `private release marker or build-machine path found in native addon: ${path.relative(root, nativeFile)}`,
    );
  }
}
console.log(`[release-verify] ${pkg.version}: eight native packages, README, and release commands verified`);
