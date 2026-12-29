/**
 * Ionify HMR client (SSE + Fetch handshake).
 * Listens for graph-diff updates over SSE, then POSTs to fetch the payload.
 * For now, reloads the page when a module is deleted or update fails.
 */

const SSE_URL = "/__ionify_hmr";
const APPLY_URL = "/__ionify_hmr/apply";
const ERROR_URL = "/__ionify_hmr/error";
const INVALIDATE_URL = "/__ionify_hmr/invalidate";

const log = (...args) => console.log("[Ionify HMR]", ...args);
const warn = (...args) => console.warn("[Ionify HMR]", ...args);
let overlayModulePromise = null;
let isNavigatingAway = false;
// A page whose modules did not all load (a file the server refused, an import the browser could not resolve) runs a
// part of the application: no update can be applied to it, so the next one reloads it.
let brokenLoad = false;
let applying = 0;
// Requests the server refused outside an update. One this page made is a module it does not have.
const refusedRequests = new Set();
// Requests the server refused while this page applied an update: the update's own, also when the server says them
// again to a client that connects again.
const refusedInUpdate = new Set();
// What a browser says of an import it could not resolve or link: no request reaches the server for these.
const LOAD_FAILURE =
  /Failed to resolve module specifier|was a bare specifier|does not resolve to a valid URL|does not provide an export named|doesn't provide an export named|Importing binding name .* is not found/i;
// What a browser says of a dynamic import whose module, or one below it, did not load, when it names the address
// (Chrome, Firefox). The application did not handle it: the part of it behind that import is not on the page.
const IMPORT_FAILURE = /(?:Failed to fetch|error loading) dynamically imported module:?\s*(\S+)/i;

// What this page recorded before this script ran (`EARLY_RECORDER_SOURCE`, src/core/hmr.ts): the client starts after
// the modules of the application, so it cannot have seen their load.
const early = globalThis.__IONIFY_EARLY__ ?? null;

// The addresses this page asked for to take an update, shared with the recorder. One the server refuses is not a
// file this page lacks: the page still runs what it had, and what it is behind on is kept with the update's error
// (`behindOn`). Each is one address of one update, so it never names a request of the page's own load. The oldest
// leave past a bound: such a refusal then counts as a refused load, which only reloads the page.
const updateAsks = early?.asks instanceof Set ? early.asks : new Set();
const UPDATE_ASKS_KEPT = 4096;
function askForUpdate(url) {
  try {
    const href = new URL(url, location.href).href;
    updateAsks.delete(href);
    updateAsks.add(href);
    if (updateAsks.size > UPDATE_ASKS_KEPT) updateAsks.delete(updateAsks.values().next().value);
  } catch {
    // Not an address the browser can ask for: the import says so.
  }
  return url;
}
const readEarly = () => {
  try {
    if (early?.observer) early.note(early.observer.takeRecords());
  } catch {
    // The recorder is read as it is.
  }
};

/**
 * This page holds the text of the file at `url`: a script, an import or a preload fetched it and it was not refused.
 * The browser reports a preloaded module and an imported one alike, so this alone does not say the page uses it.
 */
function fetchedHere(url) {
  if (!early) return false;
  try {
    readEarly();
    return early.fetched.has(new URL(url, location.href).pathname);
  } catch {
    return false;
  }
}

/** Scripts this page began to evaluate and did not finish (`withEvaluationMarks`, src/core/hmr-propagation.ts). */
const unfinishedScripts = () => globalThis.__IONIFY_EVALUATING__?.size ?? 0;

/**
 * Imports this page asked for with `import()` (`HmrModuleGraph.serve` makes each say so), whose script it fetched and
 * that script never ran to its end: its graph did not link, something below it threw, or it is still on its way.
 */
function unansweredImports() {
  const asked = globalThis.__IONIFY_ASKED__;
  if (!early || !asked?.size) return 0;
  readEarly();
  const ran = globalThis.__IONIFY_EVALUATED__;
  let count = 0;
  for (const entry of asked) {
    try {
      // A path, or the importer's path and the value a computed import had.
      const cut = entry.indexOf("\n");
      const url =
        cut < 0
          ? new URL(entry, location.href)
          : new URL(entry.slice(cut + 1), new URL(entry.slice(0, cut), location.href));
      if (url.origin !== location.origin || /[?&](raw|url|worker|sharedworker)\b/.test(url.search)) continue;
      const path = url.pathname;
      if (!early.script(path) || !early.fetched.has(path)) continue;
      if (ran?.has(path) || ran?.has(decodeURI(path))) continue;
      count += 1;
    } catch {
      // Not a URL: nothing was fetched for it.
    }
  }
  return count;
}

function sameOrigin(url) {
  try {
    return new URL(url, location.href).origin === location.origin;
  } catch {
    return false;
  }
}

/** This page asked for `url` and was refused (a browser that does not record the status counts the request). */
function refusedToThisPage(url) {
  try {
    const path = new URL(url, location.href).pathname;
    if (early) {
      readEarly();
      if (early.refused.has(path)) return true;
    }
    const entries = globalThis.performance?.getEntriesByType?.("resource") ?? [];
    return entries.some((entry) => {
      const asked = new URL(entry.name, location.href);
      return (
        asked.pathname === path &&
        !updateAsks.has(asked.href) &&
        (typeof entry.responseStatus !== "number" || entry.responseStatus === 0 || entry.responseStatus >= 400)
      );
    });
  } catch {
    return false;
  }
}

/** `message` reports a dynamic import of a module of this origin that did not load. */
function ownImportFailed(message) {
  const named = IMPORT_FAILURE.exec(message)?.[1];
  return !!named && sameOrigin(named);
}

function loadedCompletely() {
  if (brokenLoad) return false;
  for (const url of refusedRequests) if (refusedToThisPage(url)) return false;
  return true;
}

/** `message` after what the server said since `since` (a count of `raised`) about a request it refused. */
function withServerSaid(since, message) {
  let said = null;
  for (const entry of standing.values()) {
    if (entry.at <= since || (entry.key !== "server" && !entry.key.startsWith("request:"))) continue;
    if (!said || entry.at > said.at) said = entry;
  }
  return said && !message.includes(said.message) ? `${said.message}\n\n${message}` : message;
}

/**
 * Updates this page could not take when they came, because it had not evaluated the module: public path to the newest
 * one. The module's first answer may have been in flight then, holding the text from before the update; when that
 * answer runs, the update is taken (`takeLate`). A module this page never loads keeps its entry and nothing happens.
 */
const skippedUpdates = new Map();

function noteLoadFailure(message, details) {
  brokenLoad = true;
  // This page holds an update it could not take, for a file it fetched: the text that failed may be the one from
  // before that update, with the rest of its graph from after it. A reload reads one state; a failure that is in
  // the source comes back after it, and nothing is held then.
  for (const url of skippedUpdates.keys()) {
    if (!fetchedHere(url)) continue;
    warn(`a load failed while ${url} waited with an update this page could not take: reloading`);
    location.reload();
    return;
  }
  if (message) raise("page", message, details);
}

async function loadOverlayModule() {
  if (!overlayModulePromise) {
    overlayModulePromise = import("/__ionify_overlay.js").catch((error) => {
      overlayModulePromise = null;
      throw error;
    });
  }
  return overlayModulePromise;
}

/**
 * The errors that stand on this page, oldest first. Each is withdrawn by what answers it and by nothing else: an
 * update of another file leaves it, and so does a stylesheet that applied.
 *
 *   request:<path>  the server refused a request, of any page. Withdrawn when the server says it is settled: the path
 *                   was served, its file changed, an update brings its module again, or nothing imports it any more.
 *   update:<id>     an update this page could not take. `scripts`, `styles`: the paths it is behind on; `partial`:
 *                   a part of the update may have been evaluated. Withdrawn when later updates brought every one of
 *                   them again (`settleScripts`, `settleStyle`).
 *   page            this page did not load completely. Never withdrawn: the next update reloads the page.
 *   runtime         an error thrown by a module Ionify serves. Withdrawn when an update evaluates a script here.
 *   server          anything else the server said. Withdrawn by the next update applied here.
 */
const standing = new Map();
let raised = 0;
// The entry the overlay was last given. The developer can close the overlay: it comes back for another error only.
let shown = null;
let overlayWork = Promise.resolve();

const pathIn = (url) => {
  try {
    return new URL(url, location.href).pathname;
  } catch {
    return String(url);
  }
};

/** Shows the newest error that stands, or nothing; does nothing when that is what the overlay was last given. */
function syncOverlay() {
  overlayWork = overlayWork.then(async () => {
    let newest = null;
    for (const entry of standing.values()) newest = entry;
    if (newest === shown) return;
    shown = newest;
    try {
      const mod = await loadOverlayModule();
      if (newest) mod?.showErrorOverlay?.(newest.message, newest.details);
      else mod?.clearErrorOverlay?.();
    } catch {
      // ignore overlay load failures
    }
  });
  return overlayWork;
}

/** `behind`: what an update left this page behind on (`behindOn`). The same error said again is not a new one. */
function raise(key, message, details, behind) {
  const held = standing.get(key);
  if (held && !behind && held.message === message && held.details === details) {
    held.at = ++raised;
    return held;
  }
  standing.delete(key);
  const entry = { key, message, details, at: ++raised, ...behind };
  standing.set(key, entry);
  void syncOverlay();
  return entry;
}

function withdraw(key) {
  if (standing.delete(key)) void syncOverlay();
}

/**
 * What a page that could not take `modules` is behind on. Not the unchanged modules an update only passes through
 * (`between`): whatever brings the change again evaluates the modules that are between it and its boundaries then.
 */
function behindOn(modules, partial) {
  const scripts = new Set();
  const styles = new Set();
  for (const mod of modules) {
    if (!mod || typeof mod.url !== "string" || mod.between) continue;
    (STYLE_MODULE_URL.test(mod.url) ? styles : scripts).add(pathIn(mod.url));
  }
  return { scripts, styles, partial };
}

/**
 * The scripts of an update ran here: `paths`, and `styles` are the stylesheets it brings. An update this page could
 * not take is answered when this one brought every script of it again and brings the stylesheets it still owes. When
 * this one brought some of its scripts only, or ran scripts on a page that holds a part of another update, or leaves
 * a stylesheet owed that nothing brings, the page cannot be made whole by updates: it reloads (false). An update
 * that touches none of them leaves the error where it is.
 */
function settleScripts(paths, styles, evaluated) {
  for (const [key, entry] of [...standing]) {
    if (key === "server" || (key === "runtime" && evaluated)) {
      standing.delete(key);
      continue;
    }
    if (!entry.scripts) continue;
    if (entry.scripts.size) {
      let taken = 0;
      for (const path of entry.scripts) if (paths.has(path)) taken += 1;
      if (!taken && !(entry.partial && evaluated)) continue;
      let owed = taken < entry.scripts.size;
      for (const path of entry.styles) if (!styles.has(path)) owed = true;
      if (owed) {
        warn(`this page is behind on an earlier update (${entry.message}): reloading`);
        location.reload();
        return false;
      }
      entry.scripts.clear();
    }
    if (!entry.styles.size) standing.delete(key);
  }
  void syncOverlay();
  return true;
}

/** The stylesheet at `path` was asked for again: no earlier update is waiting for it. */
function settleStyle(path) {
  for (const [key, entry] of [...standing]) {
    if (!entry.styles?.delete(path)) continue;
    if (!entry.scripts.size && !entry.styles.size) standing.delete(key);
  }
}

async function showWarningToast(message, details) {
  try {
    const mod = await loadOverlayModule();
    mod?.showWarningToast?.(message, details);
  } catch {
    // ignore overlay load failures
  }
}

/**
 * Returns true if the error stack contains a frame from an Ionify-managed URL
 * (the deps bundle, an HMR-served module, or the overlay/hmr client itself).
 * Third-party DevTools errors (SolidJS, React, etc.) originate from URLs that
 * do NOT contain these prefixes and are intentionally excluded.
 */
function isIonifyManagedError(event) {
  const stack = (event?.error?.stack ?? event?.reason?.stack ?? "");
  const filename = event?.filename ?? "";
  return (
    stack.includes("/@deps/") ||
    stack.includes("/__ionify_") ||
    filename.includes("/@deps/") ||
    filename.includes("/__ionify_")
  );
}

function isBenignRuntimeCancellation(value) {
  if (!value) return false;

  const name = typeof value.name === "string" ? value.name.toLowerCase() : "";
  const code = typeof value.code === "string" ? value.code.toLowerCase() : "";
  const message =
    typeof value.message === "string"
      ? value.message.trim().toLowerCase()
      : typeof value === "string"
        ? value.trim().toLowerCase()
        : "";

  if (name === "aborterror" || name === "cancelederror" || name === "cancelerror") return true;
  if (code === "err_canceled" || code === "abort_err") return true;
  if (value.__CANCEL__ === true) return true;
  if (message === "canceled" || message === "cancelled") return true;
  if (message === "the operation was aborted" || message === "operation aborted") return true;
  return false;
}

function isBenignRuntimeCancellationEvent(event) {
  return isBenignRuntimeCancellation(event?.reason) || isBenignRuntimeCancellation(event?.error);
}

// Surface runtime errors from Ionify-managed modules only.
// Third-party devtools components (React Query DevTools, Redux DevTools, etc.)
// may throw runtime TypeErrors due to API version mismatches; these should never
// block the app with a full-screen overlay.
globalThis.addEventListener?.("error", (event) => {
  if (isBenignRuntimeCancellationEvent(event)) return;
  if (!isIonifyManagedError(event)) return;
  void (async () => {
    const message = event?.message || "Runtime error";
    const details = event?.error?.stack || event?.error?.message;
    raise("runtime", message, details);
    await overlayWork;
  })();
});

globalThis.addEventListener?.("unhandledrejection", (event) => {
  if (isBenignRuntimeCancellationEvent(event)) return;
  if (!isIonifyManagedError(event)) return;
  void (async () => {
    const reason = event?.reason;
    const message = reason instanceof Error ? reason.message : "Unhandled promise rejection";
    const details = reason instanceof Error ? reason.stack : String(reason ?? "");
    raise("runtime", message, details);
    await overlayWork;
  })();
});

// A module script whose own file or one of its imports failed to load reports it on its element; an import the
// browser could not resolve or link reports it on the window.
const onLoadError = (event) => {
  const target = event?.target;
  if (target && target !== globalThis && target.tagName === "SCRIPT") {
    // A module script of this origin (or an inline one) whose graph did not load.
    if (target.type === "module" && (!target.src || sameOrigin(target.src))) noteLoadFailure();
    return;
  }
  if (typeof event?.message !== "string") return;
  if (LOAD_FAILURE.test(event.message)) noteLoadFailure(event.message, event?.error?.stack);
  // What the server said of the request it refused is the reason; the browser's sentence follows it.
  else if (ownImportFailed(event.message)) noteLoadFailure(withServerSaid(0, event.message), event?.error?.stack);
};
const onLoadRejection = (event) => {
  const message = event?.reason instanceof Error ? event.reason.message : "";
  if (!message) return;
  if (LOAD_FAILURE.test(message)) noteLoadFailure(message, event.reason.stack);
  else if (ownImportFailed(message)) noteLoadFailure(withServerSaid(0, message), event.reason.stack);
};
globalThis.addEventListener?.("error", onLoadError, true);
globalThis.addEventListener?.("unhandledrejection", onLoadRejection);

// The load failures from before this script ran. Only those: an application's own early errors stay its own.
if (early && !early.done) {
  early.done = true;
  for (const event of early.events.splice(0)) {
    if (event?.type === "unhandledrejection") onLoadRejection(event);
    else onLoadError(event);
  }
}

globalThis.addEventListener?.("beforeunload", () => {
  isNavigatingAway = true;
});

globalThis.addEventListener?.("pagehide", () => {
  isNavigatingAway = true;
});

// B-11: the token this document was served with. The server compares it on connect and tells this page to
// reload if the document is no longer current (a reload it missed before connecting, or a server restart).
const DOCUMENT_TOKEN = (() => {
  try {
    return document.querySelector("script[data-ionify-document]")?.getAttribute("data-ionify-document") || null;
  } catch {
    return null;
  }
})();
// The number of updates the server had queued when it served this document. One queued after that and before
// this client connected was not sent to this page: the server sends it when the client connects with this.
const DOCUMENT_POSITION = (() => {
  try {
    const at = document.querySelector("script[data-ionify-updates]")?.getAttribute("data-ionify-updates");
    return at && /^[0-9]+$/.test(at) ? at : null;
  } catch {
    return null;
  }
})();
// One served document: the same token and position again is the same (cached) document.
const DOCUMENT_ID = DOCUMENT_TOKEN && DOCUMENT_POSITION ? `${DOCUMENT_TOKEN}@${DOCUMENT_POSITION}` : DOCUMENT_TOKEN;
const DOC_RELOAD_KEY = "__ionify_doc_reload";

// Establish SSE channel used to notify about pending graph diffs.
const source = new EventSource(
  DOCUMENT_TOKEN
    ? `${SSE_URL}?doc=${encodeURIComponent(DOCUMENT_TOKEN)}${DOCUMENT_POSITION ? `&at=${DOCUMENT_POSITION}` : ""}`
    : SSE_URL
);

source.addEventListener("error", (e) => {
  if (isNavigatingAway || source.readyState === EventSource.CLOSED) {
    return;
  }
  warn("SSE error", e);
  void (async () => {
  // Show overlay if server streamed a structured error payload.
  const data = e && typeof e === "object" && "data" in e ? e.data : undefined;
    if (data) {
      try {
        const payload = JSON.parse(data);
        if (payload?.message) {
          if (typeof payload.url === "string") {
            // A request the server refused outside an update: a page that made it did not load completely. Inside
            // one it is the update's own, and still is when the server says it again to this client (`retained`:
            // raised before this client connected, so not by the update it may be applying now).
            if (payload.retained ? !refusedInUpdate.has(payload.url) : !applying) refusedRequests.add(payload.url);
            else if (!payload.retained) refusedInUpdate.add(payload.url);
            raise(`request:${payload.url}`, payload.message);
          } else {
            raise("server", payload.message, payload.id ? `Update ${payload.id}` : undefined);
          }
          await overlayWork;
        }
      } catch {
        raise("server", String(data || "HMR connection error"));
        await overlayWork;
      }
    }
  })();
});

// The server settled what it said of a request: the path was served, its file changed, or nothing imports it now.
// A page that made the request and was refused is still a page that did not load completely.
source.addEventListener("error-settled", (event) => {
  let url = null;
  try {
    url = JSON.parse(event.data)?.url;
  } catch {
    return;
  }
  if (typeof url !== "string") return;
  refusedInUpdate.delete(url);
  withdraw(`request:${url}`);
});

// Sent when this client connects, after the errors that stand: one shown here that is not among them was settled
// while this client was away.
source.addEventListener("errors-standing", (event) => {
  let urls = null;
  try {
    urls = JSON.parse(event.data)?.urls;
  } catch {
    return;
  }
  if (!Array.isArray(urls)) return;
  const still = new Set(urls);
  for (const key of [...standing.keys()]) {
    if (key.startsWith("request:") && !still.has(key.slice("request:".length))) standing.delete(key);
  }
  void syncOverlay();
});

// P19R: Non-blocking peer dependency version mismatch warnings from the deps optimizer.
// Surface them without competing with the initial document paint.
source.addEventListener("peer-dep-warning", (event) => {
  void (async () => {
    const payload = JSON.parse(event.data);
    const warnings = Array.isArray(payload?.warnings) ? payload.warnings : [];
    if (warnings.length === 0) return;
    const message = warnings.join("\n");
    warn(`Peer dep version mismatch detected (${warnings.length} issue${warnings.length > 1 ? "s" : ""})`);
    await showWarningToast(
      `Peer dependency version mismatch (${warnings.length} issue${warnings.length > 1 ? "s" : ""})`,
      message
    );
  })().catch(() => {
    // ignore malformed payload
  });
});

source.addEventListener("dependency-generation", (event) => {
  let payload = null;
  try {
    payload = JSON.parse(event.data);
  } catch (_) {
    payload = null;
  }
  if (payload?.reason) {
    // Connect-time verdict on this document. Reload once per served document: if a reload brings back the
    // same token (a cached document), stop instead of looping.
    let last = null;
    try {
      last = sessionStorage.getItem(DOC_RELOAD_KEY);
    } catch (_) {}
    if (DOCUMENT_ID && last === DOCUMENT_ID) {
      warn(`document not current (${payload.reason}) but already reloaded once for it; not reloading again`);
      return;
    }
    try {
      if (DOCUMENT_ID) sessionStorage.setItem(DOC_RELOAD_KEY, DOCUMENT_ID);
    } catch (_) {}
    log(`document not current (${payload.reason}); reloading`);
    location.reload();
    return;
  }
  log(`dependency generation activated ${payload?.previous ?? "unknown"} -> ${payload?.current ?? "unknown"}`);
  location.reload();
});

// One update at a time: each compares the modules this page runs with their new versions. The next one does not wait
// for the stylesheets of this one.
let updates = Promise.resolve();

source.addEventListener("update", (event) => {
  const scripts = updates.then(() => receiveUpdate(event));
  updates = scripts;
  return scripts.then((applied) => applied?.styles);
});

/** Resolves when the scripts of the update have run; `styles` when its stylesheets have too. */
async function receiveUpdate(event) {
  let summary;
  try {
    summary = JSON.parse(event.data);
  } catch (err) {
    warn("invalid update payload", err);
    return;
  }
  if (!summary || summary.type !== "update" || typeof summary.id !== "string") {
    return;
  }

  log(`update ${summary.id} received (${summary.modules?.length ?? 0} modules)`);
  if (!loadedCompletely()) {
    warn("the page did not load completely: reloading");
    location.reload();
    return;
  }

  applying += 1;
  let applied;
  // Whether the update reached the modules of this page: before that, the page is as it was.
  let began = false;
  try {
    const response = await fetch(APPLY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: summary.id }),
    });
    if (response.status === 404) {
      // The server no longer holds this update: the page cannot take it, and it is behind until it reloads.
      warn(`update ${summary.id} is no longer held by the server: reloading`);
      location.reload();
      return;
    }
    if (!response.ok) {
      const text = await response.text();
      let said = text;
      try {
        const answer = JSON.parse(text);
        if (answer && typeof answer.error === "string") {
          said = typeof answer.message === "string" && answer.message ? `${answer.error}\n\n${answer.message}` : answer.error;
        }
      } catch {
        // Not JSON: shown as sent.
      }
      throw new Error(said || `apply status ${response.status}`);
    }
    const payload = await response.json();
    began = true;
    applied = await applyUpdate(payload);
    return applied;
  } catch (err) {
    await reportError(summary.id, err);
    const message = err instanceof Error ? err.message : String(err);
    // This page is behind on every module of the update until later updates bring them again.
    raise(`update:${summary.id}`, "Failed to apply update", message, behindOn(summary.modules ?? [], began));
    await overlayWork;
    warn("apply failed", err);
  } finally {
    // Its stylesheets are still part of it.
    const done = () => {
      applying -= 1;
    };
    if (applied?.styles) applied.styles.then(done, done);
    else done();
  }
}

async function reportError(id, err) {
  const message = err instanceof Error ? err.message : String(err);
  try {
    await fetch(ERROR_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, message }),
    });
  } catch (_) {
    // swallow network errors
  }
}

// Stylesheet module URLs as the dev server queues them (`/x.css?inline`, `?module`, preprocessors).
const STYLE_MODULE_URL = /\.(css|scss|sass|less|styl)(\?|$)/i; // = CSS_LIKE_EXTENSIONS (src/core/utils/css-ext.ts)

/**
 * F6: public path to the instance URL this page runs, for every module that can take an update. Served modules add
 * themselves (`src/core/hmr-propagation.ts`), so a module this page never loaded is not evaluated by an update.
 */
const loadedModules = () => (globalThis.__IONIFY_HMR_LOADED__ ??= new Map());

const versionIn = (url) => Number(/[?&]ionify-hmr=(\d+)/.exec(String(url))?.[1] ?? 0);

/** Public path to the version a registered module's text was read at (`HmrModuleGraph.serve`). */
const textVersions = new Map();

{
  const loaded = loadedModules();
  const register = Map.prototype.set.bind(loaded);
  loaded.set = (url, instance, readAt = 0) => {
    // An older answer that arrives after a newer one does not become the instance this page runs.
    const current = loaded.get(url);
    if (current && versionIn(current) > versionIn(instance)) return loaded;
    register(url, instance);
    textVersions.set(url, readAt);
    const held = skippedUpdates.get(url);
    if (held) {
      skippedUpdates.delete(url);
      if (readAt < held.mod.version) takeLate(held);
    }
    return loaded;
  };
}

/** Stylesheet path to the update this page could not take, and to the number of the first answer it applied. */
const untakenStyles = new Map();
const firstStyles = new Map();
const stylePath = (url) => new URL(url, location.href).pathname;

/** Either can come first: the update that was not taken, or the first answer (`__IONIFY_CSS_FIRST__`). */
function settleFirstStyle(path) {
  const held = untakenStyles.get(path);
  if (!held || !firstStyles.has(path)) return;
  untakenStyles.delete(path);
  if (firstStyles.get(path) < (held.mod.version || held.mod.order || 0)) takeLate(held);
}

globalThis.__IONIFY_CSS_FIRST__ = (url, order) => {
  try {
    const path = stylePath(url);
    firstStyles.set(path, Number(order) || 0);
    settleFirstStyle(path);
  } catch (err) {
    warn("first stylesheet answer not recorded", err);
  }
};

/** Takes, after the updates in progress, an update whose module ran an older text since. */
function takeLate(held) {
  const run = updates.then(async () => {
    log(`update ${held.id ?? "unknown"}: ${held.mod.url} loaded with an older text; taking it now`);
    if (!loadedCompletely()) {
      location.reload();
      return;
    }
    applying += 1;
    let applied;
    // Its own error: the update it comes from may have one of its own on this page.
    const key = `update:${held.id}:${held.mod.url}`;
    try {
      applied = await applyUpdate({ id: held.id, modules: [held.mod] }, key);
    } catch (err) {
      await reportError(held.id, err);
      raise(key, "Failed to apply update", err instanceof Error ? err.message : String(err), behindOn([held.mod], true));
      await overlayWork;
      warn("apply failed", err);
    } finally {
      const done = () => {
        applying -= 1;
      };
      if (applied?.styles) applied.styles.then(done, done);
      else done();
    }
  });
  updates = run;
}

const withVersion = (url, version) => `${url}${url.includes("?") ? "&" : "?"}ionify-hmr=${version}`;

/** Marks the stylesheet module this client evaluates for an update (`CSS_UPDATE_PARAM`, src/core/loaders/css.ts). */
const CSS_UPDATE_PARAM = "ionify-update";

/**
 * Evaluates a stylesheet module for an update; false when this page never took the stylesheet as a style, so the
 * module left the page as it was (a route not opened here, a stylesheet held as text, as an address or by a `<link>`).
 */
let styleTakes = 0;
async function takeStyleUpdate(url) {
  // A new address each time: a module this page evaluated already is not evaluated again.
  const marked = `${url}${url.includes("?") ? "&" : "?"}${CSS_UPDATE_PARAM}=${++styleTakes}`;
  await import(/* @vite-ignore */ askForUpdate(marked));
  const notTaken = globalThis.__IONIFY_CSS_NOT_TAKEN__;
  const href = new URL(marked, location.href).href;
  if (!notTaken?.has(href)) return true;
  notTaken.delete(href);
  return false;
}

/** A `<link rel="stylesheet">` of the document that names the changed stylesheet is fetched again, then replaced. */
function refreshStyleLinks(url, version) {
  const path = new URL(url, location.href).pathname;
  const waits = [];
  for (const link of document.querySelectorAll('link[rel~="stylesheet"]')) {
    let target;
    try {
      target = new URL(link.href, location.href);
    } catch {
      continue;
    }
    if (target.origin !== location.origin || target.pathname !== path) continue;
    target.searchParams.set("ionify-hmr", String(version));
    const next = link.cloneNode();
    next.href = askForUpdate(`${target.pathname}${target.search}`);
    waits.push(
      new Promise((resolve, reject) => {
        next.addEventListener("load", () => {
          link.remove();
          resolve();
        });
        next.addEventListener("error", () => {
          next.remove();
          reject(new Error(`Failed to load stylesheet ${next.href}`));
        });
      }),
    );
    link.after(next);
  }
  return Promise.all(waits);
}

/** What the server said about a module it could not send (the compiler's message), or nothing. */
async function serverSaid(url) {
  try {
    const response = await fetch(askForUpdate(url), { headers: { Accept: "text/plain" } });
    return response.ok ? "" : (await response.text()).slice(0, 4000);
  } catch {
    return "";
  }
}

function isPlainObject(value) {
  return Object.prototype.toString.call(value) === "[object Object]" && !value.$$typeof;
}

/** The components a module exports, also as the members of an object (`export const Menu = { Item, List }`). */
function* exportedComponents(runtime, exports) {
  for (const [name, value] of Object.entries(exports)) {
    if (runtime.isLikelyComponentType(value)) yield [name, value];
    else if (isPlainObject(value)) {
      for (const [key, member] of Object.entries(value)) {
        if (runtime.isLikelyComponentType(member)) yield [`${name}.${key}`, member];
      }
    }
  }
}

/**
 * Whether importers may keep the exports they bound: each export is unchanged, or is a component React Refresh replaces
 * in place. Anything else (a changed constant, a hook, a removed export) must be bound again by the importers.
 */
function exportsStillBound(runtime, previous, next) {
  const same = (before, after) => {
    if (before === after) return true;
    if (runtime.isLikelyComponentType(before) && runtime.isLikelyComponentType(after)) {
      const family = runtime.getFamilyByType(after);
      return Boolean(family) && family === runtime.getFamilyByType(before);
    }
    return false;
  };
  const names = Object.keys(previous);
  return (
    Object.keys(next).length > 0 &&
    names.every((name) => {
      if (!(name in next)) return false;
      if (same(previous[name], next[name])) return true;
      const before = previous[name];
      const after = next[name];
      return (
        isPlainObject(before) &&
        isPlainObject(after) &&
        Object.keys(before).length > 0 &&
        Object.keys(before).every((key) => runtime.isLikelyComponentType(before[key]) && same(before[key], after[key]))
      );
    })
  );
}

/**
 * Public path to how often the Hooks behind a module changed: components keep their state while it is the same. The
 * refresh runtime signs the components a module registers with it while the module is evaluated.
 */
const hookRevisions = () => (globalThis.__IONIFY_HOOK_REVISIONS__ ??= new Map());
const hookRevision = (url) => hookRevisions().get(new URL(url, "http://ionify.invalid").pathname) ?? 0;

/** Registers the components the instrumentation does not name (memo, forwardRef, wrapped ones), and signs them all. */
function registerExports(runtime, url, exports) {
  const signature = String(hookRevision(url));
  for (const [name, component] of exportedComponents(runtime, exports)) {
    if (!runtime.getFamilyByType(component)) runtime.register(component, `${url} export ${name}`);
    runtime.setSignature(component, signature);
  }
}

/** Evaluates a module's new version in place of `previous`. False: its importers must bind its exports again. */
async function acceptModule(mod, previous) {
  const runtime = globalThis.__IONIFY_REACT_REFRESH__;
  const next = await import(/* @vite-ignore */ askForUpdate(withVersion(mod.url, mod.version)));
  log(`refreshed ${mod.url}`);
  if (!runtime) return false;
  registerExports(runtime, mod.url, next);
  return exportsStillBound(runtime, previous, next);
}

/** Evaluates a CSS Module's new version. False: its class names changed, so its importers must bind them again. */
async function acceptCssModule(mod) {
  const previous = await import(/* @vite-ignore */ askForUpdate(mod.previousUrl)).catch(() => null);
  const next = await import(/* @vite-ignore */ askForUpdate(withVersion(mod.url, mod.version)));
  return Boolean(previous) && JSON.stringify(previous.default) === JSON.stringify(next.default);
}

/** Asks the server to update the importers of modules whose exports they must bind again. */
async function updateImporters(id, urls) {
  const response = await fetch(INVALIDATE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, urls }),
  });
  if (!response.ok) location.reload();
}

/** `key`: the name of the error this update leaves on this page when it cannot be taken (`standing`). */
async function applyUpdate(payload, key = `update:${payload?.id}`) {
  const modules = Array.isArray(payload?.modules) ? payload.modules : [];
  if (!modules.length) {
    log(`update ${payload?.id ?? "unknown"} had no modules`);
    return;
  }
  // What the server says from here on is about this update's requests.
  const since = raised;

  // Entry/root-render modules have top-level DOM side effects. Importing them
  // during HMR can create a second React root in the same container, so reload.
  if (modules.some((m) => m.status === "deleted" || m.status === "reload")) {
    warn("module requires full reload");
    location.reload();
    return;
  }

  const timestamp = Date.now();
  const hmrTarget = (url) => `${url}${url.includes("?") ? "&" : "?"}ionify-hmr=${timestamp}`;
  // Stylesheet modules are applied after React Refresh and never block it: a JSX edit also queues
  // the Tailwind entry stylesheet, whose recompilation must not delay the component update
  // (HMR investigation 2026-11-18 §0.1). New utility classes appear when their stylesheet lands.
  const scriptModules = [];
  const styleModules = [];
  for (const mod of modules) {
    if (!mod || typeof mod.url !== "string") continue;
    // HTML imports still force reload until we add declarative overlays.
    if (/\.(html)(\?|$)/.test(mod.url)) {
      warn(`${mod.url} requires full reload`);
      location.reload();
      return;
    }
    if (STYLE_MODULE_URL.test(mod.url)) styleModules.push(mod);
    else scriptModules.push(mod);
  }

  // Done before anything is evaluated: an accepting module can evaluate another one of this update that it imports.
  const previous = new Map();
  const runtime = globalThis.__IONIFY_REACT_REFRESH__;
  for (const mod of scriptModules) {
    const loadedUrl = mod.version && loadedModules().get(mod.url);
    if (!loadedUrl) continue;
    const exports = await import(/* @vite-ignore */ loadedUrl);
    previous.set(mod.url, exports);
    if (runtime) registerExports(runtime, mod.url, exports);
  }
  for (const mod of scriptModules) {
    if (mod.remount) hookRevisions().set(new URL(mod.url, "http://ionify.invalid").pathname, hookRevision(mod.url) + 1);
  }
  const unbound = [];
  // Whether this update ran a script on this page: one that only names modules the page does not run changes nothing.
  let evaluated = false;
  for (const mod of scriptModules) {
    // Evaluated by the modules of this update that import it.
    if (mod.status === "via-importers") continue;
    try {
      if (mod.version) {
        if (!previous.has(mod.url)) {
          const late = loadedModules().get(mod.url);
          if (!late) {
            // This page has the module's text and did not run it. Alone that means nothing: Dev preloads the
            // modules of a route, and one that was not used yet takes the update when it runs (`skippedUpdates`).
            // With a script that started and did not end, or an import the page asked for and never got, the page
            // holds something it could not run: the text here is the one from before this update, nothing on the
            // page can replace it, and what failed may depend on it.
            if (fetchedHere(mod.url) && (unfinishedScripts() > 0 || unansweredImports() > 0)) {
              warn(`${mod.url} was loaded on this page, which holds a script that did not run to its end: reloading`);
              location.reload();
              return;
            }
            // Not evaluated here. Its first answer may be in flight, with the text from before this update.
            skippedUpdates.set(mod.url, { mod, id: payload?.id });
            continue;
          }
          // Registered while this update was being applied: nothing to take when its text already has the change.
          if ((textVersions.get(mod.url) ?? 0) >= mod.version) continue;
          const exports = await import(/* @vite-ignore */ late);
          previous.set(mod.url, exports);
          if (runtime) registerExports(runtime, mod.url, exports);
        }
        const kept = await acceptModule(mod, previous.get(mod.url));
        evaluated = true;
        if (!kept) unbound.push(mod.url);
        continue;
      }
      await import(/* @vite-ignore */ askForUpdate(hmrTarget(mod.url)));
      evaluated = true;
      log(`refreshed ${mod.url}`);
    } catch (err) {
      await reportError(payload?.id, err);
      const message = err instanceof Error ? err.message : String(err);
      // A part of this update may have run: the page is behind on all of it until later updates bring it again.
      raise(key, `Failed to refresh ${mod.url}`, withServerSaid(since, message), behindOn(modules, true));
      await overlayWork;
      warn(`failed to refresh ${mod.url}`, err);
      return;
    }
  }

  // If React Refresh runtime is present, trigger it after importing updated script modules.
  try {
    const refreshRuntime = globalThis.__IONIFY_REACT_REFRESH__;
    if (refreshRuntime?.performReactRefresh) {
      refreshRuntime.performReactRefresh();
      log("react refresh performed");
    }
  } catch (err) {
    warn("React Refresh failed", err);
  }

  // The errors this update answers.
  const answered = settleScripts(
    new Set(scriptModules.map((mod) => pathIn(mod.url))),
    new Set(styleModules.map((mod) => pathIn(mod.url))),
    evaluated,
  );
  if (!answered) return;

  if (unbound.length) await updateImporters(payload.id, unbound);
  return { styles: applyStyles(payload, styleModules, hmrTarget, key) };
}

async function applyStyles(payload, styleModules, hmrTarget, key) {
  const styleResults = await Promise.allSettled(
    styleModules.map(async (mod) => {
      // `order`: the server's number of this update among the answers of the stylesheet, which applies itself by it.
      const target = mod.version || mod.order ? withVersion(mod.url, mod.version || mod.order) : hmrTarget(mod.url);
      mod.asked = target;
      await refreshStyleLinks(mod.url, mod.version || mod.order || Date.now());
      // A page that does not have the stylesheet as a style has nothing to replace and no class names to bind again.
      if (!(await takeStyleUpdate(target))) {
        // Its first answer may still be in flight, with the text from before this update: taken when it is applied.
        const path = stylePath(mod.url);
        untakenStyles.set(path, { mod, id: payload?.id });
        settleFirstStyle(path);
        return;
      }
      if (mod.version && !(await acceptCssModule(mod))) await updateImporters(payload.id, [mod.url]);
    }),
  );
  const failed = [];
  for (let i = 0; i < styleResults.length; i++) {
    const mod = styleModules[i];
    const result = styleResults[i];
    // Asked for again by this update: it answers for the stylesheet from here on, also when it failed.
    settleStyle(pathIn(mod.url));
    if (result.status === "fulfilled") {
      log(`refreshed ${mod.url}`);
      continue;
    }
    failed.push(mod);
    if (failed.length > 1) continue;
    const err = result.reason;
    await reportError(payload?.id, err);
    const message = err instanceof Error ? err.message : String(err);
    const said = mod.asked ? await serverSaid(mod.asked) : "";
    // The scripts of this update ran: the page is behind on the stylesheets that failed, and on nothing else.
    raise(key, `Failed to refresh ${mod.url}`, said ? `${said}\n\n${message}` : message, behindOn([], false));
    warn(`failed to refresh ${mod.url}`, err);
  }
  if (failed.length) {
    const entry = standing.get(key);
    for (const mod of failed) entry?.styles.add(pathIn(mod.url));
    await syncOverlay();
    return;
  }

  log(`update ${payload?.id ?? "unknown"} applied`);
  await syncOverlay();
}
