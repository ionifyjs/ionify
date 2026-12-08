# ⚡ Ionify

**The build engine that doesn't start over.**

One Graph. One CAS. One Authority.

---

Every layer of computing learned to stop redoing work it had already done — CPUs got caches, databases got indexes, compilers got incremental compilation. The build never learned it. Every run rediscovers your dependencies, re-transforms your modules, and rebuilds the same artifacts from zero.

Ionify is a build engine that **remembers**: a persistent dependency graph, a content-addressable store, and a single published authority over every dependency — shared by dev, build, and CI so they can never disagree.

## Quick Start

```bash
pnpm add -D @ionify/ionify
```

Create `ionify.config.ts`:

```typescript
export default {
  entry: "/src/main.ts",
  outDir: "dist",
  productionArtifactPublishing: "auto",
};
```

```bash
pnpm ionify dev     # development server
pnpm ionify build   # production build
```

## What Ionify Is

Ionify is not a faster bundler — it's a different category. It runs the entire lifecycle through one persistent engine: file watching, resolution, transformation, caching, and bundling. Because the engine *owns* the pipeline, it can persist what it learns:

- **One Graph** — a long-lived dependency graph that survives restarts. The engine understands how your project evolves over time, not just how it builds once.
- **One CAS** — a content-addressable store (`.ionify/cas/versionHash/moduleHash/…`). If content hasn't changed, its work is never done again. Deterministic, version-isolated, automatically invalidated by configuration hash.
- **One Authority** — each dependency's export surface is published once as a content-hashed contract. The dev server, the production bundler, and federation all consume the *same* contract. There is a single, enforced answer to "what does this dependency expose" — so dev and production cannot quietly drift.

That last part kills a whole class of bugs by construction, not by detection: *"works in dev, breaks in build"*, duplicate singletons, phantom exports — they're all the same disease (no single source of truth about a dependency), and they become structurally impossible when the truth has one owner.

## Architecture

```
Source Files
    ↓
  Resolver
    ↓
Persistent Dependency Graph (native)
    ↓
Transform Engine (OXC)
    ↓
Content-Addressable Store (.ionify/cas/versionHash/moduleHash/...)
    ↓
Dev Server / Bundler
```

### Hybrid Transformation Engine

Ionify uses a hybrid transformation strategy by design: **OXC** as the primary engine for parsing and transformation (performance, modern syntax), with **SWC** as a fallback layer for robustness across edge cases and evolving ecosystems. This keeps the engine framework-agnostic while balancing speed, correctness, and long-term maintainability.

### Storage

- **Graph persistence** — native Rust implementation
- **Transformed outputs** — stored in version-isolated CAS
- **Automatic invalidation** — via configuration hash

### Unified Dev + Production

Development and production share the same resolver, the same dependency semantics, the same transforms, and the same caching strategy. Unifying the pipeline eliminates the entire class of inconsistencies that appears when dev and build pipelines diverge.

## Environment Modes

Ionify loads `.env`, `.env.local`, `.env.<mode>`, and `.env.<mode>.local`.
Use `--mode` to select the app mode while keeping production build semantics:

```bash
pnpm ionify dev --mode staging
pnpm ionify build --mode staging
```

Config functions receive the selected mode and loaded env values:

```typescript
import { defineConfig } from "@ionify/ionify";

export default defineConfig(({ mode, env }) => ({
  cloud: {
    apiUrl: env.IONIFY_CLOUD_API_URL,
    namespace: mode,
  },
}));
```

## Project Status

| Capability                            | Status         |
| --------------------------------------| -------------- |
| Persistent Graph                      | ✅ Stable       |
| Content Addressable Storage           | ✅ Stable       |
| Native Dependency Resolver            | ✅ Stable       |
| Unified Dev + Build Pipeline          | ✅ Stable       |
| Dependency Publication Layer (DPL)    | ✅ Stable       |
| One Dependency Authority (ODA)        | ✅ Stable       |
| Production Artifact Publishing (PAP)  | ✅ Stable       |
| One CSS Authority (CSSA)              | ✅ Stable       |
| Federation Foundation                 | ✅ Stable       |
| Workspace Engine                      | ✅ Stable       |
| Ionify Analyze                        | ✅ Stable       |
| Cloud CAS                             | 🚧 In Progress |

The table above is the status of engine components. What a project can rely on is stated below.

## What's New

### 0.1.36 — Cross-platform native runtime

Fixed #6: Ionify could fail to load its native engine on environments that
didn't match the binary distributed with the package.

Ionify now automatically selects the correct native runtime for supported
macOS, Windows, and Linux environments, with no platform configuration
required.

## Supported Domains

Each row holds inside the domain it states. A project outside a row's domain is outside what Ionify supports, whether or not it builds.

<!-- capability-claims:begin (rendered from docs/contracts/public-capability-claims.json; do not edit by hand) -->
| Capability | Status | Domain and limits |
| --- | --- | --- |
| React applications | Supported | Client-rendered React with JSX or TSX, Fast Refresh in dev. React is the one UI framework Ionify compiles. |
| JavaScript, TypeScript, JSX, TSX | Supported | Project sources. TypeScript types are removed, not checked. Run `tsc --noEmit` for type checking. |
| npm dependencies (ES modules and CommonJS) | Supported when | Packages that run in a browser. A package that reads a Node global such as `process` needs a provider in `resolve.runtimeGlobals` or a `define` that settles the read. Without one the build is refused and names the global and the file that reads it. Ionify adds no polyfill on its own. |
| CSS, CSS Modules, assets referenced from CSS | Supported | Stylesheets imported from project sources. |
| Sass, SCSS, Less | Supported when | The project installs the compiler package (`sass` or `less`). Stylus is not supported. |
| PostCSS | Supported when | The project declares a PostCSS config and installs every plugin it names. Ionify runs the declared plugins and no others. |
| Tailwind CSS 3 | Supported when | The `tailwindcss` PostCSS plugin, declared in the project's PostCSS config. |
| Tailwind CSS 4 | Supported when | The `@tailwindcss/postcss` plugin, declared in the project's PostCSS config. `@tailwindcss/vite` is a Vite plugin and is not run. A Tailwind stylesheet that no declared plugin compiled is refused as `IONIFY_CSS_COMPILER_REQUIRED`; Ionify installs no compiler. |
| Static assets, dynamic imports, code splitting | Supported | Project sources and their dependencies. |
| Environment files, `import.meta.env`, `define` | Supported | `.env` files by mode, and `define` in project sources and in dependencies. |
| Aliases and tsconfig `paths` | Supported | `resolve.alias` and tsconfig `paths`, including a project nested inside a workspace. |
| Workspaces and linked packages | Supported | Projects installed with npm, pnpm or Yarn 1; workspace projects; a dependency the package manager links from outside the project root. Bun and Yarn Plug'n'Play installs are not qualified. |
| Deployment base | Supported | Root, sub-path, relative and absolute-URL `base`, in HTML, chunks, CSS, assets and `import.meta.env.BASE_URL`. |
| Platforms | Supported | Node.js 22 and 24 on macOS (arm64, x64), Linux (x64, arm64; glibc and musl) and Windows (x64, arm64). |
| Vue, Svelte, Solid, Angular, Astro | Not supported | Ionify runs no compiler for these. A `.vue`, `.svelte` or `.astro` file is not compiled. |
| Vite and Rollup plugins | Not supported | Ionify has no plugin API. A feature a project gets from a bundler plugin (file-based route generation, for example) has to come from that tool's own CLI or from code. |
| Next.js, server rendering, React Server Components | Not supported | Ionify builds client-rendered applications. |
<!-- capability-claims:end -->

## Links

Website: https://ionify.cloud
GitHub: https://github.com/ionifyjs/ionify
Issues: https://github.com/ionifyjs/ionify/issues
Contact: [khaledsalem@ionify.cloud](mailto:khaledsalem@ionify.cloud)

## License

MIT © Khaled Salem