"use strict";
/**
 * The files a CSS Module composes or takes values from (`composes: x from "…"`, `@value x from "…"`), observed while
 * postcss-modules' own loader reads them.
 *
 * postcss-modules prints the failure of such a file and goes on: the importing stylesheet then "compiles" with its
 * `:import(…)` block still in the CSS and a class map that names nothing, and the file that failed is not among its
 * inputs, so fixing that file changed nothing. Here the failure belongs to the importing compile: it is refused by
 * name once every file was asked, and the refusal carries the files read, so Dev knows what to wait for.
 */
const CSS_MODULE_IMPORT_FAILED = "IONIFY_CSS_MODULE_IMPORT_FAILED";

class CssModuleImportError extends Error {
  constructor(message, inputs) {
    super(message);
    this.name = "CssModuleImportError";
    this.code = CSS_MODULE_IMPORT_FAILED;
    /** Every file the compile asked for, the failed ones included (absolute paths). */
    this.inputs = inputs;
  }
}

function failureText(error, show) {
  if (error && error.name === "CssSyntaxError") {
    const at = error.file ? `${show(error.file)}${error.line ? `:${error.line}:${error.column}` : ""}: ` : "";
    return `${at}${error.reason}`;
  }
  return String((error && error.message) || error).split("\n")[0];
}

/**
 * postcss-modules' loader for one stylesheet. `inputs` receives every file it read. `path` is handed in: this file is
 * required by the worker and bundled into the engine, where nothing can be required. `resolve` is the producer's own
 * stylesheet resolver (`resolveCssSpecifier`): a package file, `~package` or `@/` names the file it names everywhere
 * else in a stylesheet. Relative and absolute names stay with postcss-modules.
 */
function observedCssModuleLoader(BaseLoader, { path, filePath, rootDir, inputs, resolve }) {
  // The loader names the files it loads `//abs/path`.
  const plainPath = (file) => path.resolve(String(file));
  const show = (file) => {
    const relative = path.relative(path.resolve(rootDir), plainPath(file)).replace(/\\/g, "/");
    return relative && !relative.startsWith("../") ? relative : plainPath(file);
  };
  return class extends BaseLoader {
    failures = [];

    fetch(requested, relativeTo, trace) {
      const specifier = String(requested).replace(/^["']|["']$/g, "");
      const importer = plainPath(relativeTo);
      const named = /^[./]/.test(specifier) || path.isAbsolute(specifier) ? null : resolve(specifier, importer, rootDir);
      return super.fetch(named === null ? requested : named, relativeTo, trace).catch((error) => {
        const file = named === null ? path.resolve(path.dirname(importer), specifier) : named;
        this.failures.push({ specifier, importer, file, error });
        // Reported once, below; the parser would print it and keep the block.
        return {};
      });
    }

    get finalSource() {
      for (const file of Object.keys(this.sources)) inputs.add(file);
      const [failure] = this.failures;
      if (failure) {
        throw new CssModuleImportError(
          `[CSS] ${CSS_MODULE_IMPORT_FAILED}: ${show(failure.importer)} imports "${failure.specifier}" and it could not be compiled: ` +
            `${failureText(failure.error, show)}` +
            `${failure.importer === path.resolve(filePath) ? "" : ` (while compiling ${show(path.resolve(filePath))})`}`,
          Array.from(new Set([...inputs, ...this.failures.map((item) => item.file)])),
        );
      }
      return super.finalSource;
    }
  };
}

/**
 * Ruling 50 §4 (R50-E): postcss-modules binds a class that `composes` names and the composed file does not define to
 * the word `undefined` (a generated scoped name is never a bare `undefined`). That stylesheet is refused by name, like
 * a composed file that does not compile, with the files read, so Dev knows what to wait for.
 */
function assertComposedClassesDefined(tokens, { path, filePath, rootDir, inputs }) {
  if (!tokens) return;
  const undefinedNames = Object.keys(tokens).filter((name) => String(tokens[name]).split(/\s+/).includes("undefined"));
  if (undefinedNames.length === 0) return;
  const relative = path.relative(path.resolve(rootDir), path.resolve(filePath)).replace(/\\/g, "/");
  const shown = relative && !relative.startsWith("../") ? relative : path.resolve(filePath);
  throw new CssModuleImportError(
    `[CSS] ${CSS_MODULE_IMPORT_FAILED}: ${shown} composes a class that the composed file does not define ` +
      `(${undefinedNames.join(", ")})`,
    Array.from(inputs),
  );
}

module.exports = { CSS_MODULE_IMPORT_FAILED, observedCssModuleLoader, assertComposedClassesDefined };
