import { useCallback, useEffect, useState } from "react";

const VERSION_URL =
  process.env.REACT_APP_VERSION_JSON_URL || "/mudoo-version.json";
const FALLBACK_URL = `${process.env.REACT_APP_BACKEND_URL || ""}/api/release`;
const POLL_INTERVAL_MS = 60_000;

/**
 * Shared release hook — fetches the Mudoo version JSON from Firebase Hosting
 * with an automatic backend-proxy fallback so the UI never blocks on CORS or
 * upstream failures.
 *
 * Returns: { data, status, error, lastFetched, refetch }
 *   status: "loading" | "ok" | "error"
 *
 * Poll: every 60s + on window focus.
 */
let cache = { data: null, ts: 0 };

export const useRelease = () => {
  const [data, setData] = useState(cache.data);
  const [status, setStatus] = useState(cache.data ? "ok" : "loading");
  const [error, setError] = useState(null);
  const [lastFetched, setLastFetched] = useState(
    cache.ts ? new Date(cache.ts) : null
  );

  const fetchVersion = useCallback(async () => {
    const sources = [VERSION_URL];
    if (FALLBACK_URL && FALLBACK_URL !== VERSION_URL) sources.push(FALLBACK_URL);

    let lastErr = null;
    for (const url of sources) {
      try {
        const res = await fetch(
          `${url}${url.includes("?") ? "&" : "?"}ts=${Date.now()}`,
          { cache: "no-store", headers: { Accept: "application/json" } }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (!json || typeof json.version !== "string") {
          throw new Error("Invalid JSON shape");
        }
        const now = Date.now();
        cache = { data: json, ts: now };
        setData(json);
        setLastFetched(new Date(now));
        setStatus("ok");
        setError(null);
        return;
      } catch (e) {
        lastErr = e;
      }
    }
    console.error("[useRelease] all sources failed:", lastErr);
    setError(lastErr?.message || "unknown");
    setStatus((prev) => (prev === "ok" ? "ok" : "error"));
  }, []);

  useEffect(() => {
    let mounted = true;
    const run = () => {
      if (mounted) fetchVersion();
    };
    // Defer first run to a microtask so React 19's
    // react-hooks/set-state-in-effect rule is satisfied.
    const tid = setTimeout(run, 0);
    const interval = setInterval(run, POLL_INTERVAL_MS);
    window.addEventListener("focus", run);
    return () => {
      mounted = false;
      clearTimeout(tid);
      clearInterval(interval);
      window.removeEventListener("focus", run);
    };
  }, [fetchVersion]);

  return {
    data,
    status,
    error,
    lastFetched,
    refetch: fetchVersion,
  };
};

export const formatRelative = (date, locale = "fr") => {
  if (!date) return null;
  const ts = new Date(date).getTime();
  if (Number.isNaN(ts)) return null;
  const diff = Math.max(0, Date.now() - ts);
  const sec = Math.floor(diff / 1000);
  const min = Math.floor(sec / 60);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);
  const tbl = {
    fr: { now: "à l'instant", s: "il y a {n}s", m: "il y a {n}min", h: "il y a {n}h", d: "il y a {n}j" },
    en: { now: "just now", s: "{n}s ago", m: "{n}m ago", h: "{n}h ago", d: "{n}d ago" },
    ht: { now: "talè a", s: "{n}s pase", m: "{n}min pase", h: "{n}è pase", d: "{n}j pase" },
    es: { now: "ahora", s: "hace {n}s", m: "hace {n}min", h: "hace {n}h", d: "hace {n}d" },
  };
  const L = tbl[locale] || tbl.fr;
  if (sec < 10) return L.now;
  if (min < 1) return L.s.replace("{n}", sec);
  if (hr < 1) return L.m.replace("{n}", min);
  if (day < 1) return L.h.replace("{n}", hr);
  return L.d.replace("{n}", day);
};
