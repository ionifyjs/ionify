# create-ionify

Scaffold a new Ionify project (Basic/Dashboard templates, optional monorepo, testing presets, and smart defaults).

## Usage

```bash
npm create ionify@latest
```

Or directly:

```bash
npx create-ionify@latest
```

## Notes

- This package is intentionally dependency-light and uses Node built-ins for prompts and file generation.
- Interactive prompts support arrow-key navigation (Up/Down) with defaults clearly marked.
- It generates projects that run `ionify dev` by default.

## Version policy

Each `create-ionify` release generates projects for one Ionify engine release:
the generated `package.json` names `@ionify/ionify` by that exact version, not
by `latest` or a range. A later engine release has not been checked against the
template, so the project does not pick it up on its own. To move a project to
another engine release, upgrade explicitly:

```bash
npm install -D @ionify/ionify@<version>
```

React is bounded to the major version checked with that engine release. Every
other generated dependency is bounded to its major version (a `0.x` dependency
to its minor version). No generated dependency is named by a dist-tag.

## Exit status

| Status | Meaning |
| --- | --- |
| `0` | The project was created and every requested step (git, install) completed. |
| `1` | The project was not created. |
| `2` | The project files were created, but a requested step failed. The files are kept and the exact commands to finish are printed. |

A failed dependency install is never reported as a completed setup. If the
package manager stops because dependency build scripts need approval, review and
approve them with your package manager (for pnpm: `pnpm approve-builds`), then
run the install again. `create-ionify` does not approve build scripts for you
and does not write a build-script policy into the project.

## Release

The engine and scaffolder are separate npm package identities. From the private
engine repository, `pnpm build:create` produces the public release payload at
`dist/create-ionify/`. Publish that directory independently:

```bash
cd dist/create-ionify
npm publish
```
