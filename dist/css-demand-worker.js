#!/usr/bin/env node
import {
  cssConfigEffect,
  cssDemandWorkerExtractFile,
  measurePostcssChain,
  pinTailwindDemandOracle,
  postcssChainLoadStart,
  require_environment_observation,
  runCssDemandColdPrefetch
} from "./chunk-GM57UOZ6.js";
import "./chunk-3MCVXBBW.js";
import "./chunk-7GJVDNGL.js";
import {
  __toESM,
  init_esm_shims
} from "./chunk-N7RHLGQS.js";

// src/core/loaders/css-demand-worker.ts
init_esm_shims();
import { parentPort, workerData } from "worker_threads";
var import_environment_observation = __toESM(require_environment_observation(), 1);
var port = parentPort;
if (!port) throw new Error("css-demand-worker must run in a worker thread");
var started = Date.now();
var { rootDir, stateDir, prefetch, configEffect, compiler, requests, requestsSince } = workerData;
var pinned = null;
if (prefetch) {
  const testHook = process.env.IONIFY_TEST_CSS_DEMAND_PREFETCH;
  runCssDemandColdPrefetch(rootDir).then(
    (result) => {
      cssConfigEffect(rootDir, stateDir);
      if (testHook === "fail-after-write") throw new Error("test hook: prefetch failed after writing its state");
      if (testHook === "hold-after-write") return;
      port.postMessage({ type: "prefetched", files: result.files, facts: result.facts, ms: Date.now() - started });
    }
  ).catch((err) => port.postMessage({ type: "error", error: err instanceof Error ? err.message : String(err) }));
  if (testHook === "hold-after-write") setInterval(() => {
  }, 1 << 30);
} else if (configEffect) {
  port.postMessage({ type: "chain-measured", chain: measurePostcssChain(rootDir, stateDir) });
  cssConfigEffect(rootDir, stateDir);
  port.postMessage({ type: "measured", ms: Date.now() - started });
} else if (compiler) {
  void runCompiler(port);
} else {
  try {
    pinned = pinTailwindDemandOracle(rootDir, stateDir);
    pinned?.oracle.candidates("", "css-demand-worker-setup.js");
    port.postMessage({ type: "ready", recipe: pinned?.recipe ?? null, setupMs: Date.now() - started });
  } catch (err) {
    port.postMessage({ type: "error", error: err instanceof Error ? err.message : String(err) });
  }
}
if (!compiler) port.on("message", (message) => {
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
async function runCompiler(port2) {
  const load = postcssChainLoadStart(rootDir);
  const { compileCss, loadPostcssChain, setDeferredCssDemandBusyGate: setCssDemandBusyCheck } = await import("./css-ZY3IV7OX.js");
  const { sendableError } = await import("./css-dev-compiler-WKKTZWSG.js");
  let compiling = 0;
  setCssDemandBusyCheck(
    () => compiling > 0 || requests !== void 0 && requestsSince !== void 0 && (Atomics.load(requests, 0) > 0 || Date.now() - requestsSince - Atomics.load(requests, 1) < 200)
  );
  port2.on("message", async ({ id, options, depsHash }) => {
    if (depsHash !== void 0) (0, import_environment_observation.rawEnvironment)().IONIFY_DEPS_HASH = depsHash;
    compiling += 1;
    try {
      port2.postMessage({ type: "compiled", id, result: await compileCss(options) });
    } catch (err) {
      port2.postMessage({ type: "compiled", id, error: sendableError(err) });
    } finally {
      compiling -= 1;
    }
  });
  const chain = await loadPostcssChain(rootDir).then((configFile) => ({ load, configFile }), () => null);
  port2.postMessage({ type: "chain-loaded", chain });
}
