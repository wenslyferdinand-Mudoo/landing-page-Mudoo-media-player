import React from "react";
import { motion } from "framer-motion";
import { Download, Play, Sparkles } from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";
import PhoneMockup from "./PhoneMockup";

const SCREEN_NOW = "https://customer-assets.emergentagent.com/job_7a13c917-e4f1-451b-aedf-539ab9989b20/artifacts/wzm8sr3m_Screenshot_20260506-111224.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.7, ease: "easeOut" },
  }),
};

const FloatingChip = ({ label, x, y, delay = 0, color = "text-teal-300" }) => (
  <motion.div
    initial={{ opacity: 0, y: 20, scale: 0.8 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ delay, duration: 0.7, ease: "easeOut" }}
    className="absolute glass rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide"
    style={{ left: x, top: y }}
  >
    <motion.span
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 4 + delay * 2, repeat: Infinity, ease: "easeInOut" }}
      className={`flex items-center gap-1.5 ${color}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
      {label}
    </motion.span>
  </motion.div>
);

const Hero = () => {
  const { t } = useI18n();

  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative pt-36 md:pt-40 pb-24 md:pb-28 overflow-hidden"
    >
      {/* Animated background blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-[-200px] left-[-100px] w-[520px] h-[520px] rounded-full bg-teal-500/20 blur-[120px] animate-pulse-glow" />
        <div className="absolute top-[100px] right-[-160px] w-[640px] h-[640px] rounded-full bg-purple-600/20 blur-[140px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
        <div className="absolute bottom-[-200px] left-[30%] w-[480px] h-[480px] rounded-full bg-pink-500/15 blur-[140px] animate-pulse-glow" style={{ animationDelay: "3s" }} />
        {/* grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-[1.05fr_1fr] gap-14 items-center">
        {/* Left: Text */}
        <div className="text-left">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 text-[11px] md:text-xs font-semibold tracking-[0.2em] uppercase text-teal-300"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {t("hero.overline")}
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            data-testid="hero-title"
            className="font-display mt-6 text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.02] tracking-tighter"
          >
            <span className="block text-white">{t("hero.title_1")}</span>
            <span className="block text-slate-300">{t("hero.title_2")}</span>
            <span className="block gradient-text">{t("hero.title_3")}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mt-6 max-w-xl text-base md:text-lg text-slate-400 leading-relaxed"
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a
              href="#download"
              data-testid="hero-cta-primary"
              className="group relative inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-medium text-black bg-white hover:bg-slate-100 transition-all shadow-[0_8px_40px_-8px_rgba(255,255,255,0.6)] hover:shadow-[0_8px_40px_-8px_rgba(167,139,250,0.9)]"
            >
              <Download className="w-4 h-4" />
              {t("hero.cta_primary")}
            </a>
            <a
              href="#experience"
              data-testid="hero-cta-secondary"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-medium text-white border border-white/15 hover:border-white/40 hover:bg-white/5 transition-all"
            >
              <Play className="w-4 h-4" />
              {t("hero.cta_secondary")}
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-400"
          >
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-400 shadow-[0_0_12px] shadow-teal-400" />
              {t("hero.badge_offline")}
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_12px] shadow-blue-400" />
              {t("hero.badge_android")}
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-pink-400 shadow-[0_0_12px] shadow-pink-400" />
              {t("hero.badge_free")}
            </span>
          </motion.div>
        </div>

        {/* Right: Phone + floating chips */}
        <div className="relative flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: 0.4, duration: 1.1, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 -z-10 blur-[80px] opacity-60 bg-gradient-to-tr from-teal-500 via-blue-500 to-purple-600 rounded-full scale-90" />
            <PhoneMockup
              testId="hero-phone-mockup"
              src={SCREEN_NOW}
              alt="Mudoo Now Playing"
              tilt
            />

            {/* Floating chips */}
            <FloatingChip label="Compas" x="-26%" y="14%" delay={0.6} color="text-pink-300" />
            <FloatingChip label="Zouk" x="-18%" y="58%" delay={0.9} color="text-purple-300" />
            <FloatingChip label="Afro" x="92%" y="10%" delay={1.1} color="text-teal-300" />
            <FloatingChip label="Latino" x="98%" y="50%" delay={1.3} color="text-blue-300" />
            <FloatingChip label="FLAC · MP3" x="-14%" y="86%" delay={1.5} color="text-slate-300" />

            {/* Stat card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="hidden md:flex absolute -right-8 bottom-8 glass-strong rounded-2xl p-4 items-center gap-3 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.7)]"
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
                <div className="text-xs text-slate-400">Now playing</div>
                <div className="text-sm font-medium text-white">Chill Vibes</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
