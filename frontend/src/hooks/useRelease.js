import { useCallback, useEffect, useState } from "react";

const VERSION_URL =
  process.env.REACT_APP_VERSION_JSON_URL || "/mudoo-version.json";
const FALLBACK_URL = `${process.env.REACT_APP_BACKEND_URL || ""}/api/release`;
const GITHUB_API_URL =
  "https://api.github.com/repos/wenslyferdinand-Mudoo/Mudoo/releases/latest";
const POLL_INTERVAL_MS = 60_000;

/**
 * Converts a GitHub releases/latest API response into the app's version JSON
 * shape: { version, title, download_url, released_at, changelog }.
 */
const normalizeGitHub = (gh) => {
  const tag = gh.tag_name || "";
  const version = tag.startsWith("v") ? tag.slice(1) : tag;
  const apkAsset = (gh.assets || []).find(
    (a) => typeof a.name === "string" && a.name.endsWith(".apk")
  );
  const changelog = (gh.body || "")
    .split("\n")
    .map((l) => l.replace(/^[-*]\s*/, "").trim())
    .filter(Boolean)
    .slice(0, 8);
  return {
    version,
    title: gh.name || `Mudoo ${tag}`,
    download_url: apkAsset?.browser_download_url || null,
    released_at: gh.published_at || null,
    changelog: changelog.length ? changelog : ["See GitHub Release notes for full changelog"],
  };
};

/**
 * Shared release hook — fetches the Mudoo version JSON.
 *
 * Fallback chain (in order):
 *   1. /mudoo-version.json  (Firebase Hosting — set by CI/CD)
 *   2. /api/release          (backend proxy)
 *   3. GitHub releases/latest API  ← always available, no auth required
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
    const sources = [
      { url: VERSION_URL, normalize: null },
      ...(FALLBACK_URL && FALLBACK_URL !== VERSION_URL
        ? [{ url: FALLBACK_URL, normalize: null }]
        : []),
      { url: GITHUB_API_URL, normalize: normalizeGitHub },
    ];

    let lastErr = null;
    for (const { url, normalize } of sources) {
      try {
        const fetchUrl = normalize
          ? url
          : `${url}${url.includes("?") ? "&" : "?"}ts=${Date.now()}`;
        const res = await fetch(fetchUrl, {
          cache: "no-store",
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const raw = await res.json();
        const json = normalize ? normalize(raw) : raw;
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
