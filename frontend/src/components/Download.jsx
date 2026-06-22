import React, { useState } from "react";
import { motion } from "framer-motion";
import { Download, Smartphone, Loader2 } from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";
import { toast } from "sonner";
import { useRelease } from "../hooks/useRelease";

const DownloadSection = () => {
  const { t } = useI18n();
  const [hovered, setHovered] = useState(null);
  const { data, status } = useRelease();

  const apkUrl = data?.download_url || null;
  const apkVersion = data?.version ? `v${data.version}` : null;
  const apkReady = !!apkUrl;

  const handlePlayClick = () => {
    toast(t("download.coming"), { description: "Google Play Store" });
  };

  return (
    <section
      id="download"
      data-testid="download-section"
      className="relative py-24 md:py-36 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-purple-600/15 blur-[160px] animate-pulse-glow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-teal-500/10 blur-[140px]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 md:px-10 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center glass rounded-full px-3.5 py-1.5 text-[11px] md:text-xs font-bold uppercase tracking-[0.25em] text-teal-300"
        >
          {t("download.overline")}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-display mt-6 text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tighter leading-[1.05]"
        >
          <span className="block text-white">{t("download.heading")}</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 text-slate-400 text-base md:text-lg max-w-2xl mx-auto"
        >
          {t("download.sub")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* APK — live download from GitHub Release */}
          {apkReady ? (
            <a
              href={apkUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="download-apk-btn"
              onMouseEnter={() => setHovered("apk")}
              onMouseLeave={() => setHovered(null)}
              className="group relative inline-flex items-center gap-3 rounded-2xl px-7 py-4 bg-white text-black font-semibold transition-all hover:bg-slate-100 shadow-[0_0_60px_-15px_rgba(255,255,255,0.6)] hover:shadow-[0_0_80px_-10px_rgba(167,139,250,0.9)]"
            >
              <Download className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-[0.25em] text-black/60">
                  {apkVersion ? `${apkVersion} · GitHub` : "GitHub"}
                </div>
                <div className="text-sm md:text-base font-display font-semibold">
                  {t("download.apk")}
                </div>
              </div>
              {hovered === "apk" && (
                <span className="absolute -top-9 left-1/2 -translate-x-1/2 glass-strong text-xs text-white px-3 py-1.5 rounded-lg whitespace-nowrap">
                  {apkVersion} ✦
                </span>
              )}
            </a>
          ) : (
            <button
              data-testid="download-apk-btn"
              disabled={status === "loading"}
              onMouseEnter={() => setHovered("apk")}
              onMouseLeave={() => setHovered(null)}
              className="group relative inline-flex items-center gap-3 rounded-2xl px-7 py-4 bg-white/80 text-black/60 font-semibold cursor-not-allowed"
            >
              {status === "loading" ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Download className="w-5 h-5" />
              )}
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-[0.25em] text-black/40">Direct</div>
                <div className="text-sm md:text-base font-display font-semibold">
                  {t("download.apk")}
                </div>
              </div>
              {hovered === "apk" && status !== "loading" && (
                <span className="absolute -top-9 left-1/2 -translate-x-1/2 glass-strong text-xs text-white px-3 py-1.5 rounded-lg whitespace-nowrap">
                  {t("download.coming")} ✦
                </span>
              )}
            </button>
          )}

          {/* Google Play — coming soon */}
          <button
            data-testid="download-play-btn"
            onClick={handlePlayClick}
            onMouseEnter={() => setHovered("play")}
            onMouseLeave={() => setHovered(null)}
            className="group relative inline-flex items-center gap-3 rounded-2xl px-7 py-4 glass-strong text-white font-medium border border-white/20 hover:border-white/40 transition-all"
          >
            <Smartphone className="w-5 h-5" />
            <div className="text-left">
              <div className="text-[10px] uppercase tracking-[0.25em] text-slate-400">Get it on</div>
              <div className="text-sm md:text-base font-display font-semibold">{t("download.play")}</div>
            </div>
            {hovered === "play" && (
              <span className="absolute -top-9 left-1/2 -translate-x-1/2 glass-strong text-xs text-white px-3 py-1.5 rounded-lg whitespace-nowrap">
                {t("download.coming")} ✦
              </span>
            )}
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-xs text-slate-500"
        >
          {t("download.requirements")}
        </motion.p>
      </div>
    </section>
  );
};

export default DownloadSection;
