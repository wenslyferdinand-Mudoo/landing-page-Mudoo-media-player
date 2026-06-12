import React, { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Tag,
  Clock,
} from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";
import { toast } from "sonner";

const VERSION_URL =
  process.env.REACT_APP_VERSION_JSON_URL || "/mudoo-version.json";

const POLL_INTERVAL_MS = 60_000; // refresh every 60s

const formatRelative = (date, locale) => {
  if (!date) return null;
  const now = Date.now();
  const ts = new Date(date).getTime();
  if (Number.isNaN(ts)) return null;
  const diff = Math.max(0, now - ts);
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

const LatestRelease = () => {
  const { t, locale } = useI18n();
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ok | error
  const [lastFetched, setLastFetched] = useState(null);
  const [error, setError] = useState(null);

  const fetchVersion = useCallback(async () => {
    try {
      const res = await fetch(`${VERSION_URL}?ts=${Date.now()}`, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      // Basic shape validation
      if (!json || typeof json.version !== "string") {
        throw new Error("Invalid JSON shape");
      }
      setData(json);
      setLastFetched(new Date());
      setStatus("ok");
      setError(null);
    } catch (e) {
      console.error("[LatestRelease] fetch failed:", e);
      setError(e.message || "unknown");
      setStatus((prev) => (prev === "ok" ? "ok" : "error"));
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    const safeFetch = () => {
      if (mounted) fetchVersion();
    };
    safeFetch();
    const interval = setInterval(safeFetch, POLL_INTERVAL_MS);
    window.addEventListener("focus", safeFetch);
    return () => {
      mounted = false;
      clearInterval(interval);
      window.removeEventListener("focus", safeFetch);
    };
  }, [fetchVersion]);

  const handleRetry = () => {
    setStatus("loading");
    setError(null);
    fetchVersion();
  };

  const handleDownload = () => {
    if (!data?.download_url) {
      toast.error(t("release.no_url"));
      return;
    }
    // Open the APK in a new tab; user can also use it as direct href via the anchor
    window.open(data.download_url, "_blank", "noopener,noreferrer");
  };

  const relative = useMemo(
    () => formatRelative(lastFetched, locale),
    [lastFetched, locale]
  );

  return (
    <section
      id="release"
      data-testid="release-section"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 -left-32 w-[500px] h-[500px] rounded-full bg-teal-500/10 blur-[140px]" />
        <div className="absolute bottom-0 -right-32 w-[500px] h-[500px] rounded-full bg-purple-500/10 blur-[140px]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 md:px-10">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 text-[11px] md:text-xs font-bold uppercase tracking-[0.25em] text-teal-300"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {t("release.overline")}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display mt-5 text-3xl md:text-5xl font-semibold tracking-tight text-white"
          >
            {t("release.heading")}
          </motion.h2>
          <p className="mt-4 text-slate-400">{t("release.sub")}</p>
        </div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          data-testid="release-card"
          className="relative rounded-3xl p-7 md:p-10 overflow-hidden glass-strong"
        >
          {/* Decorative gradient halo */}
          <div className="absolute -top-32 -right-24 w-72 h-72 rounded-full bg-purple-500/30 blur-3xl" />
          <div className="absolute -bottom-32 -left-24 w-72 h-72 rounded-full bg-teal-500/30 blur-3xl" />

          {/* Loading state */}
          {status === "loading" && !data && (
            <div
              data-testid="release-loading"
              className="relative animate-pulse space-y-5"
            >
              <div className="flex items-center gap-3">
                <div className="h-7 w-24 rounded-full bg-white/10" />
                <div className="h-7 w-32 rounded-full bg-white/5" />
              </div>
              <div className="h-9 w-2/3 rounded-lg bg-white/10" />
              <div className="space-y-2 pt-3">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-4 w-full max-w-md rounded bg-white/5" />
                ))}
              </div>
              <div className="h-12 w-48 rounded-2xl bg-white/10" />
            </div>
          )}

          {/* Error state (only when no data yet) */}
          {status === "error" && !data && (
            <div
              data-testid="release-error"
              className="relative flex flex-col items-center text-center py-6"
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-red-500/10 border border-red-500/20 mb-4">
                <AlertTriangle className="w-6 h-6 text-red-300" />
              </div>
              <h3 className="text-lg font-semibold text-white">
                {t("release.error_title")}
              </h3>
              <p className="mt-2 text-sm text-slate-400 max-w-md">
                {t("release.error_sub")}
              </p>
              {error && (
                <p className="mt-2 text-xs text-slate-500 font-mono">{error}</p>
              )}
              <button
                onClick={handleRetry}
                data-testid="release-retry-btn"
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-white/15 text-sm text-white hover:border-white/30 transition-all"
              >
                <RefreshCw className="w-4 h-4" />
                {t("release.retry")}
              </button>
            </div>
          )}

          {/* Loaded data */}
          {data && (
            <div className="relative grid lg:grid-cols-[1fr_auto] gap-8 items-start">
              <div className="flex-1 min-w-0">
                {/* Badge row */}
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span
                    data-testid="release-version-badge"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-mono font-bold text-white"
                    style={{
                      background:
                        "linear-gradient(90deg, #5EEAD4 0%, #60A5FA 50%, #A78BFA 100%)",
                      boxShadow:
                        "0 0 24px -6px rgba(167,139,250,0.55), 0 0 18px -6px rgba(94,234,212,0.45)",
                    }}
                  >
                    <Tag className="w-3.5 h-3.5" />v{data.version}
                  </span>
                  <span
                    data-testid="release-auto-updated"
                    className="inline-flex items-center gap-1.5 text-xs text-slate-400"
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-60" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400 shadow-[0_0_10px_#5EEAD4]" />
                    </span>
                    {t("release.auto_updated")}
                    {relative && (
                      <span className="text-slate-500 flex items-center gap-1 ml-1">
                        <Clock className="w-3 h-3" />
                        {relative}
                      </span>
                    )}
                  </span>
                </div>

                {/* Title */}
                <h3
                  data-testid="release-title"
                  className="font-display text-2xl md:text-3xl lg:text-4xl font-semibold text-white tracking-tight"
                >
                  {data.title || t("release.default_title")}
                </h3>

                {/* Changelog */}
                {Array.isArray(data.changelog) && data.changelog.length > 0 && (
                  <ul
                    data-testid="release-changelog"
                    className="mt-6 space-y-3"
                  >
                    {data.changelog.map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-start gap-3 text-slate-200 text-sm md:text-base"
                      >
                        <CheckCircle2 className="w-4 h-4 mt-1 flex-shrink-0 text-teal-300" />
                        <span className="leading-relaxed">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Right side: Download CTA */}
              <div className="flex flex-col items-stretch lg:items-end gap-3 lg:min-w-[240px]">
                <a
                  href={data.download_url || "#"}
                  onClick={(e) => {
                    if (!data.download_url) {
                      e.preventDefault();
                      handleDownload();
                    }
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="release-download-btn"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-2xl px-6 py-4 font-semibold text-black bg-white hover:bg-slate-100 transition-all shadow-[0_0_40px_-10px_rgba(255,255,255,0.6)] hover:shadow-[0_0_60px_-10px_rgba(167,139,250,0.9)]"
                >
                  <Download className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
                  <div className="text-left">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-black/60 font-medium">
                      v{data.version}
                    </div>
                    <div className="text-sm md:text-base font-display font-semibold leading-tight">
                      {t("release.download")}
                    </div>
                  </div>
                </a>
                <button
                  onClick={() => {
                    fetchVersion();
                    toast.success(t("release.refreshed"));
                  }}
                  data-testid="release-refresh-btn"
                  className="inline-flex items-center justify-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors py-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  {t("release.check_again")}
                </button>
              </div>
            </div>
          )}
        </motion.div>

        {/* Status footer when error occurred but stale data is shown */}
        {data && status === "error" && (
          <p className="mt-3 text-center text-xs text-amber-300/80">
            <AlertTriangle className="inline w-3 h-3 mr-1" />
            {t("release.stale_warning")}
          </p>
        )}
      </div>
    </section>
  );
};

export default LatestRelease;
