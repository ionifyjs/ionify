#!/usr/bin/env node
import {
  cssDemandWorkerExtractFile,
  pinTailwindDemandOracle,
  runCssDemandColdPrefetch
} from "./chunk-SJSYIXC5.js";
import "./chunk-3PO4MCWG.js";
import "./chunk-FHXXO743.js";

// src/core/loaders/css-demand-worker.ts
import { parentPort, workerData } from "worker_threads";
var port = parentPort;
if (!port) throw new Error("css-demand-worker must run in a worker thread");
var started = Date.now();
var { rootDir, stateDir, prefetch } = workerData;
var pinned = null;
if (prefetch) {
  const testHook = process.env.IONIFY_TEST_CSS_DEMAND_PREFETCH;
  runCssDemandColdPrefetch(rootDir).then(
    (result) => {
      if (testHook === "fail-after-write") throw new Error("test hook: prefetch failed after writing its state");
      if (testHook === "hold-after-write") return;
      port.postMessage({ type: "prefetched", files: result.files, ms: Date.now() - started });
    }
  ).catch((err) => port.postMessage({ type: "error", error: err instanceof Error ? err.message : String(err) }));
  if (testHook === "hold-after-write") setInterval(() => {
  }, 1 << 30);
} else {
  try {
    pinned = pinTailwindDemandOracle(rootDir, stateDir);
    pinned?.oracle.candidates("", "css-demand-worker-setup.js");
    port.postMessage({ type: "ready", recipe: pinned?.recipe ?? null, setupMs: Date.now() - started });
  } catch (err) {
    port.postMessage({ type: "error", error: err instanceof Error ? err.message : String(err) });
  }
}
port.on("message", (message) => {
  try {
    if (!pinned) throw new Error("no Tailwind demand oracle in this worker");
    const { oracle, recipe } = pinned;
    if (message.type === "extract") {
      port.postMessage({
        type: "extracted",
        id: message.id,
        results: (message.files ?? []).map((file) => cssDemandWorkerExtractFile(rootDir, oracle, recipe, file))
      });
    } else if (message.type === "classify") {
      port.postMessage({
        type: "classified",
        id: message.id,
        results: (message.candidates ?? []).map((candidate) => oracle.producesRule(candidate))
      });
    } else {
      throw new Error(`unknown message ${message.type}`);
    }
  } catch (err) {
    port.postMessage({ type: "error", id: message.id, error: err instanceof Error ? err.message : String(err) });
  }
});
