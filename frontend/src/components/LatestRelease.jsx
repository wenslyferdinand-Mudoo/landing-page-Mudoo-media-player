import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
  Download,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Tag,
  Clock,
  Github,
  Cloud,
  HardDrive,
  Globe,
  Link2,
} from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";
import { toast } from "sonner";
import { useRelease, formatRelative } from "../hooks/useRelease";

const VERSION_URL =
  process.env.REACT_APP_VERSION_JSON_URL || "/mudoo-version.json";

// Known mirror providers — visual metadata
const MIRROR_META = {
  github:     { label: "GitHub",       icon: Github,    color: "#F8FAFC" },
  gitlab:     { label: "GitLab",       icon: Globe,     color: "#FC6D26" },
  cloudflare: { label: "Cloudflare",   icon: Cloud,     color: "#F38020" },
  drive:      { label: "Google Drive", icon: HardDrive, color: "#34A853" },
  gdrive:     { label: "Google Drive", icon: HardDrive, color: "#34A853" },
  dropbox:    { label: "Dropbox",      icon: HardDrive, color: "#0061FF" },
  mega:       { label: "MEGA",         icon: HardDrive, color: "#D9272E" },
  mediafire:  { label: "MediaFire",    icon: HardDrive, color: "#3B82F6" },
  s3:         { label: "AWS S3",       icon: Cloud,     color: "#FF9900" },
  firebase:   { label: "Firebase",     icon: Cloud,     color: "#FFCA28" },
  direct:     { label: "Direct",       icon: Download,  color: "#A78BFA" },
};

// Infer provider key from a URL (best-effort)
const inferProviderFromUrl = (url) => {
  if (!url || typeof url !== "string") return "direct";
  const u = url.toLowerCase();
  if (u.includes("github.com") || u.includes("githubusercontent")) return "github";
  if (u.includes("gitlab.com")) return "gitlab";
  if (u.includes("cloudflare") || u.includes("r2.dev") || u.includes("pages.dev")) return "cloudflare";
  if (u.includes("drive.google.com") || u.includes("googleapis")) return "drive";
  if (u.includes("dropbox.com")) return "dropbox";
  if (u.includes("mega.nz")) return "mega";
  if (u.includes("mediafire")) return "mediafire";
  if (u.includes("s3.") || u.includes("amazonaws")) return "s3";
  if (u.includes("firebaseapp") || u.includes("web.app") || u.includes("firebasestorage")) return "firebase";
  return "direct";
};

// Normalize the various `download_urls` shapes coming from the JSON into a
// stable array of { key, label, url, icon, color }.
//
// Accepted formats:
//   1. download_urls: [{ label, url }, ...]
//   2. download_urls: { github: "url", cloudflare: "url", drive: "url" }
//   3. download_urls: ["https://...", "https://..."]
//   4. download_urls: ["github", "cloudflare"]  ← labels only (informational, falls back to download_url)
//
// `primaryUrl` (the legacy `download_url`) is always prepended so the main CTA
// stays at index 0 even if download_urls is empty.
const parseMirrors = (raw, primaryUrl) => {
  const mirrors = [];
  const seen = new Set();

  const push = (key, label, url) => {
    if (!url || typeof url !== "string" || seen.has(url)) return;
    seen.add(url);
    const meta = MIRROR_META[key] || MIRROR_META[inferProviderFromUrl(url)];
    mirrors.push({
      key,
      label: label || meta.label,
      url,
      icon: meta.icon,
      color: meta.color,
    });
  };

  // Primary (legacy single URL) goes first
  if (primaryUrl) {
    const k = inferProviderFromUrl(primaryUrl);
    push(k, MIRROR_META[k]?.label, primaryUrl);
  }

  if (Array.isArray(raw)) {
    raw.forEach((entry) => {
      if (!entry) return;
      if (typeof entry === "string") {
        // Could be a URL or a label-only string
        if (/^https?:\/\//i.test(entry)) {
          const k = inferProviderFromUrl(entry);
          push(k, MIRROR_META[k]?.label, entry);
        } else {
          // Label only — fall back to primary URL with that label
          const k = entry.toLowerCase();
          if (primaryUrl) push(k, MIRROR_META[k]?.label || entry, primaryUrl);
        }
      } else if (typeof entry === "object") {
        const url = entry.url || entry.href || entry.link;
        const key = (entry.key || entry.id || entry.label || inferProviderFromUrl(url) || "direct")
          .toString()
          .toLowerCase();
        push(key, entry.label || MIRROR_META[key]?.label, url);
      }
    });
  } else if (raw && typeof raw === "object") {
    Object.entries(raw).forEach(([key, val]) => {
      const k = key.toLowerCase();
      if (typeof val === "string") {
        push(k, MIRROR_META[k]?.label, val);
      } else if (val && typeof val === "object") {
        push(k, val.label || MIRROR_META[k]?.label, val.url || val.href);
      }
    });
  }

  return mirrors;
};

const LatestRelease = () => {
  const { t, locale } = useI18n();
  const { data, status, error, lastFetched, refetch } = useRelease();

  const handleRetry = () => {
    refetch();
  };

  const relative = useMemo(
    () => formatRelative(lastFetched, locale),
    [lastFetched, locale]
  );

  const mirrors = useMemo(
    () => (data ? parseMirrors(data.download_urls, data.download_url) : []),
    [data]
  );
  const primaryMirror = mirrors[0];
  const secondaryMirrors = mirrors.slice(1);

  const handleDownload = () => {
    if (!primaryMirror) {
      toast.error(t("release.no_url"));
      return;
    }
    window.open(primaryMirror.url, "_blank", "noopener,noreferrer");
  };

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
            className="inline-flex items-center glass rounded-full px-3.5 py-1.5 text-[11px] md:text-xs font-bold uppercase tracking-[0.25em] text-teal-300"
          >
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
                    {data.changelog.map((item, i) => {
                      // Strip leading emoji + whitespace (e.g. "🎧 Refined…" → "Refined…")
                      const clean = String(item).replace(
                        /^[\p{Extended_Pictographic}\u2600-\u27BF\uFE0F\u200D]+\s*/u,
                        ""
                      );
                      return (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="flex items-start gap-3 text-slate-200 text-sm md:text-base"
                        >
                          <CheckCircle2 className="w-4 h-4 mt-1 flex-shrink-0 text-teal-300" />
                          <span className="leading-relaxed">{clean}</span>
                        </motion.li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Right side: Download CTA + mirror fallbacks */}
              <div className="flex flex-col items-stretch lg:items-end gap-3 lg:min-w-[260px]">
                {primaryMirror ? (
                  <a
                    href={primaryMirror.url}
                    onClick={(e) => {
                      if (!primaryMirror.url) {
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
                        v{data.version} · {primaryMirror.label}
                      </div>
                      <div className="text-sm md:text-base font-display font-semibold leading-tight">
                        {t("release.download")}
                      </div>
                    </div>
                  </a>
                ) : (
                  <div
                    data-testid="release-no-download"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-4 glass border border-white/10 text-slate-300 text-sm"
                  >
                    <AlertTriangle className="w-4 h-4 text-amber-300" />
                    {t("release.no_url")}
                  </div>
                )}

                {/* Fallback mirrors */}
                {secondaryMirrors.length > 0 && (
                  <div
                    data-testid="release-mirrors"
                    className="flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-slate-500 font-semibold">
                      <Link2 className="w-3 h-3" />
                      {t("release.mirrors")}
                    </div>
                    <div className="flex flex-wrap lg:justify-end gap-2">
                      {secondaryMirrors.map((m, i) => {
                        const Icon = m.icon || Download;
                        return (
                          <a
                            key={`${m.key}-${i}`}
                            href={m.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid={`mirror-${m.key}`}
                            title={m.url}
                            className="group inline-flex items-center gap-2 px-3 py-2 rounded-xl glass border border-white/10 hover:border-white/30 text-xs text-slate-200 transition-all"
                          >
                            <Icon
                              className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5"
                              style={{ color: m.color }}
                            />
                            <span className="font-medium">{m.label}</span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => {
                    refetch();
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
