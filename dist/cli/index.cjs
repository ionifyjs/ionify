#!/usr/bin/env node
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/.pnpm/tsup@8.5.0_@swc+core@1.13.5_jiti@1.21.7_postcss@8.5.6_tsx@4.20.6_typescript@5.9.3_yaml@2.8.1/node_modules/tsup/assets/cjs_shims.js
var getImportMetaUrl = () => typeof document === "undefined" ? new URL(`file:${__filename}`).href : document.currentScript && document.currentScript.src || new URL("main.js", document.baseURI).href;
var importMetaUrl = /* @__PURE__ */ getImportMetaUrl();

// src/cli/index.ts
var import_node_module = __toESM(require("module"), 1);

// src/cli/compile-cache.ts
var import_node_path = require("path");
function enableCliCompileCache(env, enable) {
  try {
    if (typeof enable !== "function") return null;
    const configured = env.NODE_COMPILE_CACHE;
    const home = env.HOME ?? env.USERPROFILE ?? "";
    const dir = configured && configured.length > 0 ? configured : home ? (0, import_node_path.join)(home, ".ionify", "global", "compile-cache") : "";
    if (!dir) return null;
    enable(dir);
    if (!configured) env.NODE_COMPILE_CACHE = dir;
    return dir;
  } catch {
    return null;
  }
}

// src/cli/index.ts
enableCliCompileCache(process.env, import_node_module.default.enableCompileCache);
var main = new URL(importMetaUrl.endsWith(".cjs") ? "./main.cjs" : "./main.js", importMetaUrl).href;
import(main).catch((err) => {
  console.error(err);
  process.exit(1);
});
