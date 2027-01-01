"use strict";
/**
 * The one glob dialect of PostCSS directory dependencies (`dir-dependency` / `context-dependency`):
 * `**`, `*`, `?` and `{a,b}` alternatives, matched against the path relative to the directory.
 * Used by the CSS CAS directory-membership proof (css-cas-proof.ts) and by the CSS worker's
 * expansion (worker.cjs), so the files a job depends on and the files its proof covers are one set.
 *
 * Alternatives nest and carry glob syntax (Tailwind 4 emits `{*,**\/*.{aspx,…,vue}}`, issue #17):
 * each alternative is translated by the same rules. A `{` without its closing `}` is a literal.
 * Every other character is matched literally (regular-expression metacharacters escaped).
 */

const REGEXP_META = /[|\\{}()[\]^$+?.*]/g;

function matchingBrace(glob, open) {
  let depth = 0;
  for (let i = open; i < glob.length; i++) {
    const ch = glob[i];
    if (ch === "{") depth += 1;
    else if (ch === "}") {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function splitAlternatives(body) {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (ch === "{") depth += 1;
    else if (ch === "}") depth -= 1;
    else if (ch === "," && depth === 0) {
      parts.push(body.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(body.slice(start));
  return parts;
}

function translate(glob) {
  let out = "";
  for (let i = 0; i < glob.length; i++) {
    const ch = glob[i];
    if (ch === "*") {
      if (glob[i + 1] === "*") {
        if (glob[i + 2] === "/") {
          out += "(?:.*/)?";
          i += 2;
        } else {
          out += ".*";
          i += 1;
        }
      } else {
        out += "[^/]*";
      }
      continue;
    }
    if (ch === "?") {
      out += "[^/]";
      continue;
    }
    if (ch === "{") {
      const end = matchingBrace(glob, i);
      if (end !== -1) {
        out += `(?:${splitAlternatives(glob.slice(i + 1, end)).map(translate).join("|")})`;
        i = end;
        continue;
      }
    }
    out += ch.replace(REGEXP_META, "\\$&");
  }
  return out;
}

/** The anchored RegExp for a directory-dependency glob (backslashes read as `/`, a leading `./` dropped). */
function cssDirDependencyGlobRegExp(glob) {
  const normalized = String(glob).replace(/\\+/g, "/").replace(/^\.\//, "");
  return new RegExp(`^${translate(normalized)}$`);
}

module.exports = { cssDirDependencyGlobRegExp };
