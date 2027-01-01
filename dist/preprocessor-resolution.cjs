"use strict";
/**
 * P-5 (Owner Ruling 39): observation coverage of Sass/Less partial resolution. One implementation,
 * used by the main-thread pre-pass (loaders/css.ts) and the CSS worker (worker.cjs).
 *
 * The compilers report the files a stylesheet loaded (Sass `loadedUrls`, Less `imports`) but not
 * the paths their resolvers examined and found absent. A partial created at such a path later
 * (a nearer partial that shadows the one loaded from a farther load path, a file that takes
 * precedence over a directory index, a sibling variant that makes a Sass load ambiguous) changes
 * the output without changing any recorded dependency. This module replays the candidate paths
 * each resolver examines up to the one it loaded; the caller records them as dependencies, whose
 * proof is "absent" until a file appears there (file-proof.ts, graph virtual nodes in dev).
 *
 * - Sass: an observing importer placed first in `importers` sees every load that relative
 *   resolution did not satisfy (Sass tries relative, then `importers`, then `loadPaths`) with its
 *   containing URL. Its misses are the relative candidates, then each load path's candidates up to
 *   the first that holds a loaded file. Every loaded file also contributes its sibling variants
 *   (`_x`/`x`, `.import`, `.sass`/`.scss`/`.css`) and, for a directory index, the file variants that
 *   would take precedence over it. The observer returns null: resolution is unchanged.
 * - Less: an observing file manager (plugin) whose `supports` returns false sees each import
 *   with its current directory. Less tries the current directory, then `paths`, then `.`, each
 *   with every prefix, stopping at the first readable file; the misses are the paths before it.
 *
 * Coverage that cannot be established is reported as `unobserved`: user Sass importers, a Sass
 * load without a file containing URL, a Less import that reaches the process-relative `.` path
 * (cwd and npm resolution) or another Less file manager. The caller then records the
 * UNOBSERVED_DIR_GLOB directory dependency, whose proof is never current (css-cas-proof.ts),
 * so reuse is refused and the stylesheet recompiles.
 *
 * The module requires nothing: the ESM bundle inlines it (as css-dir-glob.cjs), where a CommonJS
 * `require` of a builtin throws. Callers pass Node's `path` and `fileURLToPath`.
 */

const UNOBSERVED_DIR_GLOB = "\0ionify:preprocessor-resolution-unobserved";

function createPreprocessorResolution(path, fileURLToPath) {

const SASS_EXTS = [".sass", ".scss", ".css"];

function sassFileVariants(dir, name, ext) {
  const out = [];
  for (const e of ext ? [ext] : SASS_EXTS) {
    for (const prefix of ["", "_"]) {
      out.push(path.join(dir, `${prefix}${name}.import${e}`), path.join(dir, `${prefix}${name}${e}`));
    }
  }
  return out;
}

/** Every path Sass examines for `spec` under `base` (file variants, then directory index variants). */
function sassCandidates(base, spec) {
  const target = path.join(base, spec);
  const ext = path.extname(target);
  if (SASS_EXTS.includes(ext)) return sassFileVariants(path.dirname(target), path.basename(target, ext), ext);
  return [...sassFileVariants(path.dirname(target), path.basename(target), null), ...sassFileVariants(target, "index", null)];
}

/** The variants that compete with a loaded file at its own location. */
function sassLoadedVariants(file) {
  const ext = path.extname(file);
  if (!SASS_EXTS.includes(ext)) return [];
  const dir = path.dirname(file);
  const stem = path.basename(file, ext).replace(/^_/, "").replace(/\.import$/, "");
  if (stem === "index") {
    return [...sassFileVariants(path.dirname(dir), path.basename(dir), null), ...sassFileVariants(dir, "index", null)];
  }
  return sassFileVariants(dir, stem, null);
}

function sassResolutionObserver() {
  const misses = [];
  const seen = new Set();
  const importer = {
    findFileUrl(url, context) {
      const containing = context && context.containingUrl ? String(context.containingUrl) : null;
      const key = `${containing}\0${url}`;
      if (!seen.has(key)) {
        seen.add(key);
        misses.push({ url: String(url), containing });
      }
      return null;
    },
  };
  return { importer, misses };
}

const URL_SCHEME_RE = /^[a-z][a-z0-9+.-]*:/i;

function fileOfUrl(url) {
  try {
    return fileURLToPath(url);
  } catch {
    return null;
  }
}

/**
 * The absent-candidate paths of one Sass compilation and whether coverage holds.
 * `loadedFiles`: absolute paths from `loadedUrls`; `loadPaths`: the effective load paths.
 */
function sassResolutionDeps({ misses, loadedFiles, loadPaths, userImporters }) {
  const loaded = new Set(loadedFiles.map((file) => path.resolve(file)));
  const out = new Set();
  let unobserved = Boolean(userImporters);
  for (const file of loaded) for (const candidate of sassLoadedVariants(file)) out.add(candidate);
  for (const miss of misses) {
    if (URL_SCHEME_RE.test(miss.url)) continue; // absolute URL: no search, so nothing to shadow
    const containingFile = miss.containing && miss.containing.startsWith("file:") ? fileOfUrl(miss.containing) : null;
    if (!containingFile) {
      unobserved = true;
      continue;
    }
    let spec;
    try {
      spec = decodeURIComponent(miss.url);
    } catch {
      unobserved = true;
      continue;
    }
    if (spec.startsWith("/")) continue;
    for (const base of [path.dirname(containingFile), ...loadPaths.map((p) => path.resolve(String(p)))]) {
      const candidates = sassCandidates(base, spec);
      for (const candidate of candidates) out.add(candidate);
      if (candidates.some((candidate) => loaded.has(candidate))) break;
    }
  }
  for (const file of loaded) out.delete(file);
  return { deps: Array.from(out).sort(), unobserved };
}

function lessResolutionObserver() {
  const requests = [];
  const seen = new Set();
  let pluginManager = null;
  const record = (filename, currentDirectory) => {
    const key = `${currentDirectory}\0${filename}`;
    if (seen.has(key)) return;
    seen.add(key);
    requests.push({ filename: String(filename), currentDirectory: currentDirectory == null ? null : String(currentDirectory) });
  };
  const fileManager = {
    supports(filename, currentDirectory) {
      record(filename, currentDirectory);
      return false;
    },
    supportsSync(filename, currentDirectory) {
      record(filename, currentDirectory);
      return false;
    },
  };
  const plugin = {
    install(_less, manager) {
      pluginManager = manager;
      manager.addFileManager(fileManager);
    },
  };
  const otherFileManagers = () => {
    const managers = pluginManager && typeof pluginManager.getFileManagers === "function" ? pluginManager.getFileManagers() : [];
    return managers.filter((manager) => manager !== fileManager).length;
  };
  return { plugin, requests, otherFileManagers };
}

// less/lib/less/environment/abstract-file-manager.js
const LESS_ABSOLUTE_RE = /^(?:[a-z-]+:|\/|\\|#)/i;
const LESS_HAS_EXT_RE = /(\.[a-z]*$)|([?;].*)$/;

/** The absent-candidate paths of one Less compilation and whether coverage holds. */
function lessResolutionDeps({ requests, loadedFiles, paths, prefixes, otherFileManagers }) {
  const loaded = new Set(loadedFiles.map((file) => path.resolve(file)));
  const out = new Set();
  let unobserved = otherFileManagers > 0;
  const prefixList = Array.isArray(prefixes) && prefixes.length ? prefixes.map(String) : [""];
  for (const request of requests) {
    if (LESS_ABSOLUTE_RE.test(request.filename)) continue;
    if (request.currentDirectory == null) {
      unobserved = true;
      continue;
    }
    const slash = request.filename.lastIndexOf("/");
    const rawPath = slash >= 0 ? request.filename.slice(0, slash + 1) : "";
    const name = slash >= 0 ? request.filename.slice(slash + 1) : request.filename;
    const bases = [request.currentDirectory, ...paths.map(String)];
    let found = false;
    for (const base of bases) {
      if (base === "." || !base) {
        unobserved = true;
        found = true;
        break;
      }
      for (const prefix of prefixList) {
        const full = path.join(base, rawPath + prefix + name);
        const candidate = path.resolve(LESS_HAS_EXT_RE.test(full) ? full : `${full}.less`);
        if (loaded.has(candidate)) {
          found = true;
          break;
        }
        out.add(candidate);
      }
      if (found) break;
    }
    if (!found) unobserved = true; // resolved past the explicit paths: `.` (cwd, npm)
  }
  for (const file of loaded) out.delete(file);
  return { deps: Array.from(out).sort(), unobserved };
}

return {
  sassCandidates,
  sassLoadedVariants,
  sassResolutionObserver,
  sassResolutionDeps,
  lessResolutionObserver,
  lessResolutionDeps,
};
}

module.exports = { UNOBSERVED_DIR_GLOB, createPreprocessorResolution };
