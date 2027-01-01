#!/usr/bin/env node
import {
  init_esm_shims
} from "../chunk-N7RHLGQS.js";

// src/cli/index.ts
init_esm_shims();
import module from "module";

// src/cli/compile-cache.ts
init_esm_shims();
import { join } from "path";
function enableCliCompileCache(env, enable) {
  try {
    if (typeof enable !== "function") return null;
    const configured = env.NODE_COMPILE_CACHE;
    const home = env.HOME ?? env.USERPROFILE ?? "";
    const dir = configured && configured.length > 0 ? configured : home ? join(home, ".ionify", "global", "compile-cache") : "";
    if (!dir) return null;
    enable(dir);
    if (!configured) env.NODE_COMPILE_CACHE = dir;
    return dir;
  } catch {
    return null;
  }
}

// src/cli/index.ts
enableCliCompileCache(process.env, module.enableCompileCache);
var main = new URL(import.meta.url.endsWith(".cjs") ? "./main.cjs" : "./main.js", import.meta.url).href;
import(main).catch((err) => {
  console.error(err);
  process.exit(1);
});
