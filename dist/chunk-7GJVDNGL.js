#!/usr/bin/env node
import {
  init_esm_shims
} from "./chunk-N7RHLGQS.js";

// src/core/cache.ts
init_esm_shims();
import fs from "fs";
import path from "path";
import crypto from "crypto";
function resolveIonifyDir() {
  const fromEnv = process.env.IONIFY_STATE_DIR;
  if (fromEnv && path.isAbsolute(fromEnv)) return fromEnv;
  const projectRoot = process.env.IONIFY_PROJECT_ROOT;
  if (projectRoot && path.isAbsolute(projectRoot)) return path.join(projectRoot, ".ionify");
  return path.join(process.cwd(), ".ionify");
}
function cacheDir() {
  return path.join(resolveIonifyDir(), "cache");
}
function ensureCacheDir() {
  const dir = cacheDir();
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}
function getCacheKey(content) {
  return crypto.createHash("sha256").update(content).digest("hex");
}
function writeCache(hash, data) {
  ensureCacheDir();
  const target = path.join(cacheDir(), hash);
  fs.writeFileSync(target, data);
}
function readCache(hash) {
  const target = path.join(cacheDir(), hash);
  return fs.existsSync(target) ? fs.readFileSync(target) : null;
}
function clearCache() {
  const dir = cacheDir();
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

export {
  getCacheKey,
  writeCache,
  readCache,
  clearCache
};
