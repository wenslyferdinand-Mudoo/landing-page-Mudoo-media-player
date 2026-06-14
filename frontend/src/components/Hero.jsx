import React from "react";
import { motion } from "framer-motion";
import {
  Download,
  Play,
  Smartphone,
  Github,
  Shield,
  Tag,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";
import { useRelease, formatRelative } from "../hooks/useRelease";

const SCREEN_NOW =
  "https://customer-assets.emergentagent.com/job_7a13c917-e4f1-451b-aedf-539ab9989b20/artifacts/wzm8sr3m_Screenshot_20260506-111224.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.6, ease: "easeOut" },
  }),
};

/* Animated full-bleed sound wave behind hero */
const AmbientWave = () => (
  <svg
    aria-hidden
    className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-[300px] opacity-30"
    viewBox="0 0 1440 200"
    preserveAspectRatio="none"
  >
    <defs>
      <linearGradient id="waveGrad" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0" />
        <stop offset="30%" stopColor="#60A5FA" stopOpacity="0.8" />
        <stop offset="60%" stopColor="#A78BFA" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#F472B6" stopOpacity="0" />
      </linearGradient>
    </defs>
    <motion.path
      initial={false}
      animate={{
        d: [
          "M0,120 C240,80 480,160 720,120 C960,80 1200,160 1440,120 L1440,200 L0,200 Z",
          "M0,140 C240,100 480,80 720,140 C960,100 1200,80 1440,140 L1440,200 L0,200 Z",
          "M0,120 C240,80 480,160 720,120 C960,80 1200,160 1440,120 L1440,200 L0,200 Z",
        ],
      }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      fill="url(#waveGrad)"
    />
  </svg>
);

const Hero = () => {
  const { t, locale } = useI18n();
  const { data: release, lastFetched } = useRelease();

  const version = release?.version;
  const relative = formatRelative(lastFetched, locale);
  const downloadUrl = release?.download_url;
  const isGithubRelease = downloadUrl && downloadUrl.includes("github.com");

  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative pt-32 md:pt-36 pb-20 md:pb-24 overflow-hidden"
    >
      {/* Layered background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-[-180px] left-[-100px] w-[520px] h-[520px] rounded-full bg-teal-500/20 blur-[120px] animate-pulse-glow" />
        <div
          className="absolute top-[80px] right-[-160px] w-[640px] h-[640px] rounded-full bg-purple-600/20 blur-[140px] animate-pulse-glow"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="absolute bottom-[-200px] left-[30%] w-[480px] h-[480px] rounded-full bg-pink-500/15 blur-[140px] animate-pulse-glow"
          style={{ animationDelay: "3s" }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            maskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 80%)",
          }}
        />
        <AmbientWave />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
        {/* Left: copy */}
        <div className="text-left">
          {/* Live status pill */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 text-[11px] md:text-xs font-semibold uppercase tracking-[0.2em]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-70" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400 shadow-[0_0_10px_#5EEAD4]" />
            </span>
            <span className="text-teal-300">{t("hero.overline")}</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            data-testid="hero-title"
            className="font-display mt-6 text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.02] tracking-tighter"
          >
            <span className="block text-white">{t("hero.headline_1")}</span>
            <span className="block gradient-text">{t("hero.headline_2")}</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mt-6 max-w-xl text-base md:text-lg text-slate-400 leading-relaxed"
          >
            {t("hero.subheadline")}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mt-9 flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3"
          >
            <div className="relative">
              {/* "Recommended version" badge above CTA */}
              <span
                data-testid="hero-cta-badge"
                className="absolute -top-3 left-4 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] z-10"
                style={{
                  background:
                    "linear-gradient(90deg, #5EEAD4 0%, #A78BFA 100%)",
                  color: "#0a0a0e",
                  boxShadow: "0 4px 14px -4px rgba(167,139,250,0.6)",
                }}
              >
                ★ {t("hero.cta_primary_badge")}
              </span>
              <a
                href={downloadUrl || "#download"}
                target={downloadUrl ? "_blank" : undefined}
                rel={downloadUrl ? "noopener noreferrer" : undefined}
                data-testid="hero-cta-primary"
                className="group relative inline-flex items-center gap-2.5 rounded-2xl px-7 py-4 text-base md:text-lg font-semibold text-black bg-white hover:bg-slate-100 transition-all shadow-[0_10px_50px_-10px_rgba(255,255,255,0.7)] hover:shadow-[0_10px_50px_-10px_rgba(167,139,250,1)]"
              >
                <Download className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
                <span className="flex flex-col items-start leading-tight">
                  <span>{t("hero.cta_primary")}</span>
                  {version && (
                    <span className="text-[10px] font-mono uppercase tracking-wider text-black/60 mt-0.5">
                      v{version} · stable
                    </span>
                  )}
                </span>
              </a>
            </div>
            <a
              href="#release"
              data-testid="hero-cta-secondary"
              className="inline-flex items-center gap-2 rounded-2xl px-6 py-4 font-medium text-white border border-white/15 hover:border-white/40 hover:bg-white/5 transition-all"
            >
              <Play className="w-4 h-4" />
              {t("hero.cta_secondary")}
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
            data-testid="hero-trust"
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs"
          >
            {/* GitHub Release badge */}
            <span
              data-testid="trust-github"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-white/10 text-slate-200"
            >
              <Github className="w-3.5 h-3.5 text-white" />
              <span className="font-medium">{t("hero.trust_github")}</span>
              {isGithubRelease && (
                <CheckCircle2 className="w-3 h-3 text-teal-300" />
              )}
            </span>

            {/* Live version */}
            {version && (
              <span
                data-testid="trust-version"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-white/10"
                style={{ color: "#5EEAD4" }}
              >
                <Tag className="w-3.5 h-3.5" />
                <span className="font-mono font-semibold">v{version}</span>
              </span>
            )}

            {/* Last update */}
            {relative && (
              <span
                data-testid="trust-update"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-white/10 text-slate-300"
              >
                <Clock className="w-3.5 h-3.5 text-purple-300" />
                <span>{t("hero.trust_updated")} {relative}</span>
              </span>
            )}

            {/* Security */}
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-white/10 text-slate-300">
              <Shield className="w-3.5 h-3.5 text-pink-300" />
              <span>{t("hero.trust_secure")}</span>
            </span>

            {/* Android */}
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-white/10 text-slate-300">
              <Smartphone className="w-3.5 h-3.5 text-blue-300" />
              <span>{t("hero.badge_android")}</span>
            </span>
          </motion.div>
        </div>

        {/* Right: phone mockup with floating stat card */}
        <div className="relative flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, y: 50, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 -z-10 blur-[80px] opacity-60 bg-gradient-to-tr from-teal-500 via-blue-500 to-purple-600 rounded-full scale-90" />
            <div
              className="phone-bezel relative inline-block"
              style={{ transform: "perspective(1400px) rotateY(-12deg) rotateX(4deg)" }}
            >
              <div className="overflow-hidden rounded-[36px] bg-black">
                <img
                  src={SCREEN_NOW}
                  alt="Mudoo Now Playing"
                  loading="eager"
                  className="block w-[260px] md:w-[300px] lg:w-[340px] h-auto select-none pointer-events-none"
                  draggable={false}
                />
              </div>
              <div className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 w-24 h-5 rounded-full bg-black/90 z-10" />
            </div>

            {/* Floating Now Playing card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.7 }}
              className="hidden md:flex absolute -right-8 bottom-10 glass-strong rounded-2xl p-4 items-center gap-3 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.7)] z-20"
            >
              <div className="flex items-end gap-0.5 h-8">
                {[0.5, 0.8, 0.4, 0.95, 0.65, 0.85, 0.5].map((h, i) => (
                  <span
                    key={i}
                    className="eq-bar w-1 rounded-full bg-gradient-to-t from-teal-400 to-purple-400"
                    style={{ height: `${h * 100}%`, animationDelay: `${i * 0.12}s` }}
                  />
                ))}
              </div>
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  {t("hero.floating_label")}
                </div>
                <div className="text-sm font-medium text-white">Chill Vibes</div>
              </div>
            </motion.div>

            {/* GitHub badge */}
            <motion.a
              href={downloadUrl || "#release"}
              target={downloadUrl ? "_blank" : undefined}
              rel={downloadUrl ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.7 }}
              className="hidden md:inline-flex absolute -left-12 top-12 glass-strong rounded-xl px-3 py-2.5 items-center gap-2 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.7)] z-20 hover:scale-105 transition-transform"
              data-testid="hero-floating-github"
            >
              <Github className="w-4 h-4 text-white" />
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  GitHub
                </div>
                <div className="text-xs font-mono font-medium text-white">
                  {version ? `v${version}` : "Release"}
                </div>
              </div>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
