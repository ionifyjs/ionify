#!/usr/bin/env node
import {
  cssMayUseTailwindSyntax,
  detectPreprocessorLang
} from "./chunk-AVARRUN3.js";
import {
  containsCallable,
  cssDemandWorkerEntry,
  require_environment_observation
} from "./chunk-GM57UOZ6.js";
import {
  __toESM,
  init_esm_shims
} from "./chunk-N7RHLGQS.js";

// src/core/loaders/css-dev-compiler.ts
init_esm_shims();
import { Worker } from "worker_threads";
var import_environment_observation = __toESM(require_environment_observation(), 1);
function sendableError(error) {
  if (!(error instanceof Error)) return { name: "Error", message: String(error), fields: {} };
  const fields = Object.fromEntries(
    Object.entries(error).filter(
      ([, value]) => (Array.isArray(value) ? value : [value]).every((item) => item === null || ["string", "number", "boolean"].includes(typeof item))
    )
  );
  return { name: error.name, message: error.message, stack: error.stack, fields };
}
function receivedError(sent) {
  const error = Object.assign(new Error(sent.message), sent.fields);
  Object.defineProperty(error, "name", { value: sent.name, configurable: true, writable: true });
  if (sent.stack) error.stack = sent.stack;
  return error;
}
function compilesWithoutTailwindState(options) {
  return detectPreprocessorLang(options.filePath) === null && !cssMayUseTailwindSyntax(options.code);
}
function startDevCssCompiler(rootDir) {
  const entry = cssDemandWorkerEntry();
  if (!entry) return null;
  const requests = new Int32Array(new SharedArrayBuffer(2 * Int32Array.BYTES_PER_ELEMENT));
  const since = Date.now();
  const NO_REQUEST_YET = -(2 ** 30);
  requests[1] = NO_REQUEST_YET;
  const startLane = (ended) => {
    let worker;
    try {
      worker = new Worker(entry, { workerData: { rootDir, compiler: true, requests, requestsSince: since }, env: (0, import_environment_observation.rawEnvironment)() });
    } catch {
      return null;
    }
    worker.unref();
    let chainLoaded = () => {
    };
    const lane = {
      worker,
      ended: false,
      pending: /* @__PURE__ */ new Map(),
      chain: new Promise((resolve) => chainLoaded = resolve)
    };
    const end = () => {
      if (lane.ended) return;
      lane.ended = true;
      chainLoaded(null);
      ended(lane);
    };
    worker.once("error", end);
    worker.once("exit", end);
    worker.on("message", (message) => {
      if (lane.ended) return;
      if (message?.type === "chain-loaded") {
        chainLoaded(message.chain);
        return;
      }
      const waiting = lane.pending.get(message?.id);
      if (!waiting) return;
      lane.pending.delete(message.id);
      if (message.error) waiting.reject(receivedError(message.error));
      else waiting.resolve(message.result);
    });
    return lane;
  };
  const send = (lane, id, waiting) => {
    lane.pending.set(id, waiting);
    try {
      lane.worker.postMessage({ type: "compile", id, options: waiting.options, depsHash: (0, import_environment_observation.rawEnvironment)().IONIFY_DEPS_HASH });
    } catch {
      lane.pending.delete(id);
      waiting.resolve(null);
    }
  };
  const session = startLane((lane) => {
    for (const { resolve } of lane.pending.values()) resolve(null);
    lane.pending.clear();
  });
  if (!session) return null;
  const toSession = (lane) => {
    const waiting = [...lane.pending];
    lane.pending.clear();
    for (const [id, compile] of waiting) {
      if (session.ended) compile.resolve(null);
      else send(session, id, compile);
    }
  };
  let plain = startLane(toSession);
  const chain = Promise.all([session.chain, plain?.chain ?? null]).then(([first, second]) => {
    const agree = !second || second.configFile === first?.configFile;
    if (plain && (!first || !second || !agree)) {
      const lane = plain;
      plain = null;
      lane.ended = true;
      toSession(lane);
      void lane.worker.terminate();
    }
    if (!first) return null;
    return { loads: second ? [first.load, second.load] : [first.load], configFile: first.configFile, agree };
  });
  let nextId = 0;
  return {
    chain,
    compile(options) {
      if (session.ended || containsCallable(options)) return Promise.resolve(null);
      return new Promise((resolve, reject) => {
        const lane = plain && !plain.ended && compilesWithoutTailwindState(options) ? plain : session;
        send(lane, nextId++, { options, resolve, reject });
      });
    },
    reportRequests(active, lastEndedAt) {
      Atomics.store(requests, 0, active);
      Atomics.store(requests, 1, lastEndedAt > 0 ? Math.min(lastEndedAt - since, 2 ** 31 - 1) : NO_REQUEST_YET);
    },
    stop: () => Promise.all([session.worker.terminate(), plain?.worker.terminate()])
  };
}

export {
  sendableError,
  compilesWithoutTailwindState,
  startDevCssCompiler
};
