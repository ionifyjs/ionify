# Ionify vs Vite 8: production build benchmark

A generated React 19 + TypeScript + Tailwind 4 app, built with Vite 8.4.2 and Ionify 0.1.40. It times the same four steps for each tool, then checks the output.

## The app

- 1,500 components in 30 route-level features, loaded with `React.lazy` (code splitting).
- Every component uses `useState`, Tailwind classes, a CSS Module, `clsx` and `date-fns`.
- Tailwind 4.3.1 goes through `@tailwindcss/postcss` for **both** tools, the path Ionify supports.

`scripts/generate.mjs` writes the components; change the size with `node scripts/generate.mjs <features> <componentsPerFeature>`.

## Run it

Needs Docker. Ionify requires Node 22 or 24, so everything runs in `node:22-bookworm`:

```bash
./scripts/run-in-docker.sh      # 3 runs per tool
```

The builds run with `--network none`, on the container's own disk.

## What is measured

For each tool, three runs of:

| Step | What happens |
| :--- | :--- |
| cold | Delete the output, `.ionify` and `node_modules/.vite`, then build |
| no change | Build again |
| one file | Change a string in one component, build, check the string is in the JS |
| Tailwind class | Add a new arbitrary class (`bg-[#…]`) to one component, build, check it is in the CSS |

Times are wall-clock for the whole command (`npx vite build` / `npx ionify build`), including Node startup.

## Results

Apple M5 Pro, OrbStack Linux VM (arm64, 18 CPUs, 16 GB), Node 22.23.5. Median of 3 runs, in milliseconds.

**On the container's own disk** (the fair comparison):

| Step | Vite 8.4.2 | Ionify 0.1.40 |
| :--- | ---: | ---: |
| cold | 294 | 1,723 |
| no change | 289 | 477 |
| one file | 291 | 1,275 |
| Tailwind class | 296 | 1,251 |

**On a macOS folder shared into the container** (bind mount, slow file I/O):

| Step | Vite 8.4.2 | Ionify 0.1.40 |
| :--- | ---: | ---: |
| cold | 423 | 4,270 |
| no change | 417 | 710 |
| one file | 390 | 3,443 |
| Tailwind class | 363 | 3,424 |

**Output:**

| | Vite | Ionify |
| :--- | ---: | ---: |
| JS files | 32 | 38 |
| JS total | 874 KB | 2,086 KB |
| CSS total | 9 KB | 17 KB |

Both builds were opened in Chromium (Playwright): the same 59 cards on a feature page, the counter button works, Tailwind colors and the CSS Module radius match, and lazy routes load. Every edit check passed for both tools.

## Observations

1. **A one-file edit costs ~74% of a cold build.** Ionify reports `CAS hits: 1544 (100%) • transforms needed: 1`, but the log also shows `cold canonical derivation: modules=1536` on that build, and it takes ~1.1 s.
2. **The output is 2.4× larger in JS** and 1.9× larger in CSS than Vite's for the same app.
3. **File I/O matters a lot to Ionify.** On a bind-mounted folder its cold build is 2.5× slower than on the container's disk; Vite changes far less.
4. **Tailwind 4 skips gitignored files.** The generated components are gitignored here, so `src/index.css` adds `@source "./features";`. That affects both tools equally.

These are numbers from one machine and one synthetic app. They don't cover dev-server or HMR speed.
