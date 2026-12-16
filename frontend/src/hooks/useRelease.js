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
export const normalizeGitHub = (gh = {}) => {
  const tag = gh.tag_name || "";
  const tagVersion = tag.startsWith("v") ? tag.slice(1) : tag;
  const apkAssets = (gh.assets || [])
    .filter((asset) => typeof asset.name === "string" && /\.apk$/i.test(asset.name))
    .sort((a, b) => {
      const versionA = a.name.match(/(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)\.apk$/i)?.[1];
      const versionB = b.name.match(/(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)\.apk$/i)?.[1];
      if (versionA && versionB && versionA !== versionB) {
        return versionB.localeCompare(versionA, undefined, { numeric: true, sensitivity: "base" });
      }
      if (versionA && !versionB) return -1;
      if (!versionA && versionB) return 1;
      return (Date.parse(b.updated_at || b.created_at || "") || 0) -
        (Date.parse(a.updated_at || a.created_at || "") || 0);
    });
  const apkAsset = apkAssets[0] || null;
  const assetVersion = apkAsset?.name.match(/(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)\.apk$/i)?.[1];
  const changelog = (gh.body || "")
    .split("\n")
    .map((line) => line.replace(/^[-*]\s*/, "").trim())
    .filter(Boolean)
    .slice(0, 8);

  return {
    version: assetVersion || tagVersion,
    title: assetVersion ? "Mudoo " + assetVersion : (gh.name || "Mudoo " + tag),
    download_url: apkAsset?.browser_download_url || null,
    released_at: apkAsset?.updated_at || apkAsset?.created_at || gh.published_at || null,
    changelog: changelog.length ? changelog : ["See GitHub Release notes for full changelog"],
  };
};

/**
 * Shared release hook — fetches the latest published Mudoo version metadata.
 *
 * Fallback order:
 *   1. Explicitly configured version endpoint, when provided
 *   2. /api/release when the app uses its built-in static metadata path
 *   3. /mudoo-version.json as a static fallback
 *   4. GitHub Releases API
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
    const versionUrls = VERSION_URL === "/mudoo-version.json"
      ? [FALLBACK_URL, VERSION_URL]
      : [VERSION_URL, FALLBACK_URL];
    const sources = [
      ...new Set(versionUrls.filter(Boolean)),
    ].map((url) => ({ url, normalize: null })).concat([
      { url: GITHUB_API_URL, normalize: normalizeGitHub },
    ]);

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
