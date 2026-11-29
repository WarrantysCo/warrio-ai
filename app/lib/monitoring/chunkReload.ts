// After a new deploy, a visitor who already has the site open can click
// something that needs a JS file from the OLD build — the file is gone, so
// the click fails with "Loading chunk ... failed" and the page goes dead.
// The fix is a normal page reload: it fetches the current build fresh.
//
// Loop guard: we remember WHEN we last auto-reloaded (not just THAT we did).
// If the error comes back within a short window right after a reload, the
// new build itself is broken, so we stop and let the error be reported.
// If it comes back later (e.g. another deploy landed while the tab stayed
// open), that is a fresh stale-tab case and we reload again.
//
// The old guard was a plain "already reloaded once" flag that lasted for the
// whole browser-tab session. On a day with several deploys, a customer whose
// tab had auto-reloaded once in the morning got stuck on the error the next
// time (29 Nov 2026, /warranty-check, "Loading chunk 4219 failed").

const RELOAD_AT_KEY = "warrio_chunk_reload_at";
const LOOP_WINDOW_MS = 30_000;

export function isChunkLoadError(error: { name?: string; message?: string } | undefined | null) {
  if (!error) return false;
  const text = `${error.name ?? ""} ${error.message ?? ""}`;
  return /ChunkLoadError|Loading (CSS )?chunk .* failed|Importing a module script failed|Failed to fetch dynamically imported module|error loading dynamically imported module/i.test(
    text,
  );
}

// True if we auto-reloaded for a chunk error only moments ago, i.e. the
// reload did not fix it. Used so the report says so.
export function recentlyReloadedForChunkError(now = Date.now()) {
  if (typeof window === "undefined") return false;
  try {
    const last = Number(window.sessionStorage.getItem(RELOAD_AT_KEY) ?? 0);
    return last > 0 && now - last < LOOP_WINDOW_MS;
  } catch {
    return false;
  }
}

let reloadingThisPageLoad = false;

export function reloadForChunkError() {
  if (typeof window === "undefined") return false;
  // Several chunks can fail at once; one reload is enough.
  if (reloadingThisPageLoad) return true;
  const now = Date.now();
  try {
    if (recentlyReloadedForChunkError(now)) return false;
    window.sessionStorage.setItem(RELOAD_AT_KEY, String(now));
  } catch {
    // sessionStorage unavailable (private mode on some phones): without it
    // we can't detect a loop, so only reload if this page wasn't itself
    // just opened by a reload.
    const nav = performance.getEntriesByType?.("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (nav?.type === "reload") return false;
  }
  reloadingThisPageLoad = true;
  window.location.reload();
  return true;
}

// Message to report when a chunk error could not be auto-fixed.
export function describeChunkError(message: string) {
  return recentlyReloadedForChunkError()
    ? `${message} [still failing after automatic reload — the current build may be missing files]`
    : message;
}
