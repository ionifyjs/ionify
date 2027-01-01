<p align="center">
  <a href="https://ionify.cloud">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/ionifyjs/ionify/main/.github/readme/continuum-still.png">
      <img src="https://raw.githubusercontent.com/ionifyjs/ionify/main/.github/readme/continuum.gif" width="1200" alt="Ionify. Keep the work. Keep the flow. Three rotating, separated engine rings surround the Continuum mark: establish, verify, reuse.">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://ionify.cloud/getting-started"><strong>Get started ↗</strong></a> &nbsp; · &nbsp;
  <a href="https://ionify.cloud/guide">Read the guide</a> &nbsp; · &nbsp;
  <a href="https://ionify.cloud/compare">Compare workflows</a> &nbsp; · &nbsp;
  <a href="https://github.com/ionifyjs/ionify/issues">Report a finding</a>
</p>

<p align="center"><sub>Rust-powered · Persistent build knowledge · MIT licensed<br>3D artwork, not a live build trace. <a href="https://raw.githubusercontent.com/ionifyjs/ionify/main/.github/readme/continuum-still.png">View the still</a> · <a href="https://ionify.cloud/#layers">Explore the interactive engine ↗</a></sub></p>

# Ionify

### Your next edit deserves a shorter wait.

You change a component. Build. Check it. Find one more thing. Build again.

**Ionify helps reduce the repeated work between your idea and checking the result.** It is a Rust-powered frontend build engine that keeps valid build knowledge across local runs and, with a restored cache, across CI jobs, so the next build can benefit from the last—even after the process exits.

The first build establishes that knowledge. Later builds verify what still holds, reuse it, and rebuild what needs to change. Less time repeating work. More time working through your feature.

[Incremental CI](#incremental-ci--keep-the-work-between-pipeline-runs) · [See the benchmark](#01--the-next-build) · [Run it](#02--make-your-first-build) · [Try one edit](#03--make-one-change) · [Open the engine](#04--why-the-work-can-survive) · [Current limits](#05--know-the-boundaries)

---

## What’s new in 0.1.41

**Incremental CI. Faster rebuilds. More reliable JavaScript.**

- **Incremental CI:** save Ionify’s state at the end of a CI job, restore it in the next one, and reuse the work that still passes the engine’s validity checks. See [Incremental CI](#incremental-ci--keep-the-work-between-pipeline-runs).
- **Dependency and lockfile changes:** more unaffected output is kept after a dependency or lockfile change. A dependency-version change can still require substantial work.
- **Dev startup and restart:** on the public 15K benchmark, the first page load and the load after a restart are faster than Vite 8.3.8.
- **Monorepos and linked workspaces:** linked workspace packages are served as source, as one module instance, under pnpm workspaces (also through Turborepo) and Yarn 4 workspaces with the `node-modules` linker.
- **Live updates:** edits to `.ts`/`.tsx` modules, JSON modules, CSS Modules and linked workspace packages are applied without a page reload when the importers can keep the update.
- **Tailwind CSS:** Tailwind 3.4.15 to 3.4.19 are supported; missing Tailwind 3 classes and Tailwind 4 `@utility` and theme references are fixed.
- **JavaScript module correctness:** evaluation order, exports, namespaces and error handling were corrected, including cases found with targeted Test262 tests. This release does not claim complete ECMAScript or Test262 conformance.
- **Errors and recovery:** more cases that used to build and then fail in the browser now stop the build with a message that names the cause; Dev pages recover when the file is fixed.
- **`create-ionify` 0.1.3:** the Monorepo option’s shared UI package now declares React, so an application that uses its components builds.
- **Opt-in import-map chunk linking:** `build.chunkLinking: "importmap"` lets a change rename fewer chunks. It is off by default.

Release 0.1.41 passed all required CI qualification checks across eight native platform targets, with 93 successful jobs in the final run and seven previously qualified native builds preserved from the earlier run. Some behaviour changes on upgrade, and the first build after upgrading from 0.1.40 is a full build. Read the [0.1.41 release notes](docs/releases/0.1.41.md) before upgrading.

## Incremental CI — keep the work between pipeline runs

A new CI run should not have to repeat every step of the previous build.

Ionify can restore previously saved build state, verify its validity against the current project and reuse the work that remains valid. When inputs change, the engine rebuilds the affected output rather than starting from scratch. Restored state that is incompatible or no longer valid is not trusted just because it was restored.

On the public [15K-module benchmark](https://github.com/ionifyjs/ionify-benchmark-15k), the project we use for these numbers, restored CI pipelines completed with up to 23.4% less elapsed time than Vite 8.3.8.

| CI workload | Vite 8.3.8 | Ionify 0.1.41 | Elapsed time saved |
| :--- | ---: | ---: | ---: |
| First run + cache save | 8.83 s | 10.05 s | −13.8% |
| Restored, no changes | 8.74 s | 6.69 s | 23.4% |
| Restored, one file changed | 8.71 s | 6.97 s | 20.0% |
| Restored, ten files changed | 8.76 s | 7.16 s | 18.3% |
| Restored, dependency change | 8.71 s | 8.70 s | Within measurement variation |

Each time covers checkout, cache restore and the build; the first run also includes saving the cache. Both tools ran the same pipeline on one Mac as fresh CI runners; package installation and cache upload and download are outside the timed steps. Each time is the median of six runs in two qualification rounds on 27 December 2026, during 0.1.41 qualification.

The first run establishes reusable state. Later runs benefit from that work, subject to verification. Dependency-change performance remains an area of active improvement.

**What the pipeline keeps between runs:** the project’s `.ionify` folder, Ionify’s store in the runner’s home directory, and the build output directory. Each application needs its own `.ionify` folder.

The same verified restore is the foundation for future Ionify Cloud workflows that share build state across machines and teams. Ionify Cloud is not generally available.

## 01 / The next build

<img src="https://raw.githubusercontent.com/ionifyjs/ionify/main/.github/readme/benchmark-15k.png" width="1200" alt="Public 15K-module benchmark, Ionify 0.1.41 against Vite 8.3.8 on one Mac: output deploy-ready in 41 ms with no changes and 163 ms after one TypeScript file changed, against about 2.4 seconds for each Vite build; the first build is slower, 4.07 seconds against 3.62 seconds. Full table and method follow.">

Measured on the public [15K-module benchmark](https://github.com/ionifyjs/ionify-benchmark-15k), a reproducible synthetic React and TypeScript application and the project we use for these numbers, on one Mac on mains power, against **Vite 8.3.8**. Medians of three runs, measured on 27 December 2026 during 0.1.41 qualification.

| What you do | Vite total | Ionify total | Ionify deploy-ready |
| :--- | ---: | ---: | ---: |
| Build for the first time | 3.620 s | 4.266 s | 4.069 s |
| Change nothing and build again | 2.415 s | 97 ms | **41 ms** |
| Change one `.ts` file | 2.438 s | 242 ms | **163 ms** |
| Change one `.tsx` file | 2.469 s | 221 ms | **144 ms** |
| Change 10 files | 2.442 s | 374 ms | **294 ms** |
| Change 20 files | 2.409 s | 414 ms | **338 ms** |
| Change 100 files | 2.439 s | 577 ms | **493 ms** |
| Change only the lockfile | 2.440 s | 485 ms | **428 ms** |
| Change a dependency version | 2.443 s | 2.206 s | **2.105 s** |

**Total** is the whole command. **Deploy-ready** is the moment Ionify’s output is complete and safe to deploy; the rest of the command is housekeeping. Vite has no separate deploy-ready point, so its column is the whole command. **The first Ionify build is slower.** The `.ts` row is the first edit straight after the first build, which also files the previous output for cleanup once (about 25 ms).

Dev, time until the page is ready, same benchmark and machine, measured on 25 December 2026:

| Dev | Vite 8.3.8 | Ionify 0.1.41 |
| :--- | ---: | ---: |
| First start, nothing saved | 2.91 to 3.13 s | 2.69 to 2.78 s |
| Restart | 1.89 to 2.01 s | 0.86 to 0.87 s |

> **Scope:** one synthetic project on one machine. These figures describe production builds and Dev page loads—not HMR latency or a remote-cache hit. The [benchmark repository](https://github.com/ionifyjs/ionify-benchmark-15k) has the project, the scenarios and the method, so you can run them yourself. Treat them as a reason to try your own workflow, not a universal speed guarantee.

[Read the full Vite comparison →](https://ionify.cloud/compare/vite-vs-ionify)

## 02 / Make your first build

**Before you start:** this repository’s `0.1.41` package declares native packages for macOS (`darwin-arm64`, `darwin-x64`), Linux (arm64 and x64, GNU and musl), and Windows (arm64 and x64, MSVC). The loader selects the matching runtime. Keep optional dependencies enabled; they carry the native engine. A declared target is not itself evidence that every release-validation check has passed.

The package requires **Node.js 22.x or 24.x** (`^22.0.0 || ^24.0.0`). Check the version requirements of your chosen template too.

### Keep the frontend tools you use

Built-in support covers React and Fast Refresh; JavaScript, TypeScript, JSX and TSX; ES modules and CommonJS dependency interop; CSS and CSS Modules; static assets; dynamic imports and code splitting; HMR; environment files and `import.meta.env`; and workspace discovery. Sass and Less require their corresponding compiler packages. PostCSS uses your project’s own configuration; Tailwind CSS is compiled by its PostCSS plugin, as described below. Validate your app’s specific integrations before switching its build command.

### Monorepos and package managers

- **pnpm workspaces**, including the qualified Turborepo workflow.
- **Yarn 4 workspaces** with `nodeLinker: node-modules`.
- **Linked workspace packages consumed as source:** an edit to a linked package updates the application, and React stays one instance.
- **One Ionify state directory per application:** each application needs its own `.ionify` folder.

Projects installed with npm, pnpm, Yarn 1, or Yarn 4 with `node_modules` are qualified. Bun and Yarn Plug’n’Play installs are not. This is not a claim of support for every monorepo layout, package manager, framework or plugin.

### Use Tailwind CSS

Ionify compiles Tailwind through the PostCSS plugin your project declares and installs:

| Tailwind | Declare in your PostCSS config | Incremental builds tested on |
| :--- | :--- | :--- |
| 3.4 | `tailwindcss` | 3.4.15 to 3.4.19 |
| 4 | `@tailwindcss/postcss` | 4.3.1 |

Tailwind 4, as `create-ionify --tailwind 4` generates it:

```js
// postcss.config.mjs
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

Tailwind 3.4, as the dashboard template generates it:

```js
// postcss.config.cjs
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

- **Missing compiler:** if a stylesheet still contains `@tailwind …` or `@import "tailwindcss"` after your PostCSS plugins have run, the build and dev fail with `IONIFY_CSS_COMPILER_REQUIRED`. The message names the stylesheet, the PostCSS config, the installed compiler and the fix. A declared PostCSS config that fails to load also fails by name.
- **No automatic compiler:** Ionify installs no Tailwind compiler and does not run the `@tailwindcss/vite` plugin.
- **Incremental CSS:** stored CSS is reused only when its recorded inputs still match. On Tailwind 3.4.18 and 3.4.19, an edit that leaves the set of used classes unchanged skips the content rescan and the CSS compilation. On 4.3.1, the compiler still runs once per build.
- **Computed class names:** an edit of a file whose class names are computed (for example ``className={`btn-${size}`}``) runs Tailwind again over all of its content files. The output is correct; that edit takes longer.
- **Scope:** only the versions in the table are tested incrementally. The results are not a performance guarantee for other versions or for your project.


### Start a new app

```bash
pnpm create ionify@latest
```

Follow the scaffolder prompts and the generated project’s instructions. `create-ionify` 0.1.3 offers a React application and a Monorepo option; generated projects use `@ionify/ionify` 0.1.41. Prefer npm? Use `npm create ionify@latest`.

### Bring an existing app

Start in a branch or separate checkout. Keep your current build command while checking compatibility.

```bash
pnpm add -D @ionify/ionify
```

Coming from Vite? `pnpm exec ionify migrate` writes `ionify.config.ts` and the scripts, keeps backups and prints a report. It pins `@ionify/ionify` to the running CLI’s version; `--upgrade` writes the latest release instead.

Create `ionify.config.ts`, pointing at your app’s actual entry:

```typescript
import { defineConfig } from "@ionify/ionify";

export default defineConfig({
  entry: "/src/main.tsx",
});
```

Keep your HTML entry and required framework configuration. This example configures a build entry; it does not create the application or guarantee compatibility with every framework or plugin.

```bash
# Develop the app.
pnpm exec ionify dev

# In a separate terminal, or after stopping dev:
pnpm exec ionify build
```

[Setup guide →](https://ionify.cloud/getting-started) · [Configuration →](https://ionify.cloud/configs) · [CLI →](https://ionify.cloud/cli)

## 03 / Make one change

Choose a visible component—a button label is enough. The question is simple: **how soon can you check the correct production result after an edit?**

```bash
# 1. Establish the initial build.
pnpm exec ionify build

# 2. Keep .ionify and the output directory. Change nothing.
pnpm exec ionify build

# 3. Edit a visible string in an imported component, then:
pnpm exec ionify build

# 4. Check the built app. Run again without another edit.
pnpm exec ionify build
```

Keep the inputs and output requirements comparable. Record first-build and repeat-build times separately. Check the emitted app, not only the timer. Repeat with a stylesheet, dependency and configuration change before adopting a new engine.

**Changing one file does not promise a one-file rebuild.** Shared consumers, CSS demand, chunk relationships or incomplete reuse proofs can require wider work. Correct output comes before a cache hit.

<details>
<summary><strong>Use the environment your app actually runs in</strong></summary>

Ionify loads these files for the selected mode:

```text
.env
.env.local
.env.<mode>
.env.<mode>.local
```

```bash
pnpm exec ionify dev --mode staging
pnpm exec ionify build --mode staging
```

A configuration function receives `mode` and `env`:

```typescript
import { defineConfig } from "@ionify/ionify";

export default defineConfig(({ mode }) => ({
  entry: "/src/main.tsx",
  server: {
    port: mode === "staging" ? 5174 : 5173,
  },
  productionArtifactPublishing: "auto",
}));
```

Selecting `staging` changes the environment mode; `build` still uses production-build semantics. Do not put secrets in client-exposed environment variables.

</details>

<details>
<summary><strong>Already using Nx or Turborepo? Keep the team’s workflow.</strong></summary>

Try Ionify as one supported application’s build command. Keep your existing test runner, linting, task orchestration and remote-cache service.

```json
{
  "scripts": {
    "dev:ionify": "ionify dev",
    "build:ionify": "ionify build"
  }
}
```

These are pilot scripts, not a complete task-runner integration. Configure task inputs, outputs and environment for your repository. A whole-task cache hit can skip the engine entirely; check a real source edit that causes the build command to run, too.

[Nx example →](https://ionify.cloud/compare/nx-vs-ionify) · [Turborepo example →](https://ionify.cloud/compare/turborepo-vs-ionify)

</details>

## 04 / Why the work can survive

<img src="https://raw.githubusercontent.com/ionifyjs/ionify/main/.github/readme/memory-stack.png" width="1200" alt="Conceptual exploded 3D stack: a persistent graph remembers relationships, a content-addressed store retains artifacts, and Build Authority defines the owners and validity checks for reuse.">

**One Graph. One CAS. One Authority.** The architecture explains the feedback-loop benefit; it is not a substitute for measuring it.

| What you keep | How Ionify approaches it | Where the promise stops |
| :--- | :--- | :--- |
| **Project knowledge after a restart** | A persistent graph records module identities, content hashes and dependency edges. | A graph must be complete and valid for the decision consuming it. |
| **Useful work from the previous build** | A content-addressable store (CAS) retains artifacts by content-derived identity. | A matching hash alone does not prove that all relevant inputs were included. |
| **A shared interpretation across dev and build** | Authoritative producers publish dependency, styling and production contracts for later consumers. | Shared ownership reduces a source of disagreement; it does not guarantee zero bugs or identical work in every stage. |

Build Authority means giving each category of build knowledge an explicit owner, then checking identity and validity before reuse. When a proof is missing or stale, the safe path is to re-establish the work—not trust a file merely because it exists.

<details>
<summary><strong>Inside the authority layers: DPL, CSSA, PAP and PRA</strong></summary>

| Layer | Responsibility |
| :--- | :--- |
| **DPL · Dependency Publication Layer** | Publishes dependency identities, artifacts and export contracts for consumers. |
| **CSSA · CSS Authority** | Owns styling artifacts and the input/completeness proofs needed to reuse them. |
| **PAP · Production Artifact Publishing** | Publishes production contracts and, when requested, artifacts into `.ionify`. It is not deployment. |
| **PRA · Production Readiness Authority** | Verifies output readiness against the current build identity. It does not create the artifacts it verifies. |

The configured hybrid transformation path tries OXC first, with SWC as a compatibility fallback. Transformation speed is one part of the engine; ownership, persistence and validity determine whether that work needs repeating.

[Explore the architecture →](https://ionify.cloud/architecture) · [Build Authority →](https://ionify.cloud/build-authority)

</details>

## 05 / Know the boundaries

| Area | Current position |
| :--- | :--- |
| **Local persistent build reuse** | Measured on the public 15K benchmark, including local process restarts and dev-to-build consumption. Results depend on inputs and configuration. |
| **Verified CI state restoration** | Supported: state saved by one CI job is restored in the next and verified before reuse. Measured on the public 15K benchmark; measure your own pipeline. |
| **First-build cost** | Slower than Vite on the public benchmark (4.07 s deploy-ready against 3.62 s). Further improvement is possible. |
| **Dependency changes** | Unaffected output is kept, but a dependency-version change still does substantial work; in CI it is about even with Vite. Further improvement is possible. |
| **Ionify Cloud** | Cloud CAS is in progress and not generally available. Restoring CI state is not team-wide or cross-machine sharing. |
| **Framework and plugin fit** | Check your app’s required behavior. Ionify is not presented as a drop-in replacement for every Vite, webpack or Next.js integration. |
| **JavaScript semantics** | Evaluation order, exports and errors were corrected with targeted Test262 tests. Complete ECMAScript conformance is not claimed; the release notes list the known limits. |
| **Correctness and trust** | Validity checks and conservative fallback matter. Persistent state and hashes are not a blanket guarantee of invalidation completeness or supply-chain security. |

Other engines and task runners also provide incremental work and caching. Choose Ionify for the improvement you can demonstrate in your own edit–build–check loop—not a claim that other tools remember nothing.

[Development status →](https://ionify.cloud/status) · [Choose by workflow →](https://ionify.cloud/compare)

---

### Make your next build count.

Try one app. Keep your existing build available. Tell us what got faster, what did not, and whether the output behaved correctly.

For a useful issue, include the Ionify version, OS/CPU, command, cache state, a minimal reproduction when possible, and expected versus actual output. Remove credentials and private source before sharing.

**[Get started ↗](https://ionify.cloud/getting-started)** · [Open an issue](https://github.com/ionifyjs/ionify/issues) · [Contact](mailto:khaledsalem@ionify.cloud)

<sub>MIT · [License](LICENSE) · [Website](https://ionify.cloud) · [Visual asset sources](.github/readme/README.md)</sub>
