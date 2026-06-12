import React from "react";
import { motion } from "framer-motion";
import {
  Smartphone,
  Cloud,
  FileJson,
  Github,
  Download,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";

const StepNode = ({ icon: Icon, color, glow, label, sub, index, total }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    data-testid={`how-step-${index}`}
    className="relative flex-1 flex flex-col items-center text-center px-3"
  >
    {/* Connector line — hidden for last item, only on desktop */}
    {index < total - 1 && (
      <div
        aria-hidden
        className="hidden lg:block absolute top-9 left-1/2 w-full h-[2px] pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 100%)",
        }}
      />
    )}

    {/* Step number above icon */}
    <span
      className="relative z-10 absolute -top-3 -right-1 hidden md:inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-mono font-bold border border-white/15 bg-[#0a0a0e] text-slate-300"
      style={{ position: "absolute", top: -8, right: "calc(50% - 38px)" }}
    >
      {String(index + 1).padStart(2, "0")}
    </span>

    {/* Icon halo */}
    <div className="relative z-10">
      <div
        className="absolute inset-0 rounded-2xl blur-2xl opacity-60"
        style={{ background: glow }}
      />
      <div
        className="relative w-[72px] h-[72px] rounded-2xl glass-strong flex items-center justify-center"
        style={{
          boxShadow: `0 0 0 1px ${color}40, 0 12px 30px -8px ${glow}`,
        }}
      >
        <Icon className="w-7 h-7" style={{ color }} />
      </div>
    </div>

    <h3 className="font-display mt-5 text-base md:text-lg font-semibold text-white tracking-tight">
      {label}
    </h3>
    <p className="mt-1.5 text-xs md:text-sm text-slate-400 max-w-[200px]">{sub}</p>
  </motion.div>
);

const ArrowConnector = ({ delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.4 }}
    className="hidden lg:flex flex-shrink-0 items-center justify-center w-10 h-10 self-start mt-4"
  >
    <ArrowRight className="w-5 h-5 text-slate-600" />
  </motion.div>
);

const HowItWorks = () => {
  const { t } = useI18n();

  const steps = [
    {
      icon: Smartphone,
      color: "#5EEAD4",
      glow: "rgba(94, 234, 212, 0.45)",
      label: t("how.s1_title"),
      sub: t("how.s1_sub"),
    },
    {
      icon: Cloud,
      color: "#FFCA28",
      glow: "rgba(255, 202, 40, 0.45)",
      label: t("how.s2_title"),
      sub: t("how.s2_sub"),
    },
    {
      icon: FileJson,
      color: "#A78BFA",
      glow: "rgba(167, 139, 250, 0.45)",
      label: t("how.s3_title"),
      sub: t("how.s3_sub"),
    },
    {
      icon: Github,
      color: "#F8FAFC",
      glow: "rgba(248, 250, 252, 0.35)",
      label: t("how.s4_title"),
      sub: t("how.s4_sub"),
    },
    {
      icon: Download,
      color: "#F472B6",
      glow: "rgba(244, 114, 182, 0.45)",
      label: t("how.s5_title"),
      sub: t("how.s5_sub"),
    },
  ];

  return (
    <section
      id="how"
      data-testid="how-section"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-purple-500/8 blur-[140px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 text-[11px] md:text-xs font-bold uppercase tracking-[0.25em] text-purple-300"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {t("how.overline")}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display mt-5 text-3xl md:text-5xl font-semibold tracking-tight text-white"
          >
            {t("how.heading")}
          </motion.h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">{t("how.sub")}</p>
        </div>

        {/* Steps flow */}
        <div className="relative glass-strong rounded-3xl p-8 md:p-12 overflow-hidden">
          {/* subtle ambient grid */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
              maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, black 30%, transparent 80%)",
            }}
          />

          <div className="relative flex flex-col lg:flex-row items-stretch lg:items-start gap-10 lg:gap-3">
            {steps.map((s, i) => (
              <React.Fragment key={i}>
                <StepNode {...s} index={i} total={steps.length} />
                {i < steps.length - 1 && <ArrowConnector delay={i * 0.1 + 0.3} />}
              </React.Fragment>
            ))}
          </div>

          {/* Bottom architecture tags */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="relative mt-12 pt-8 border-t border-white/5 flex flex-wrap items-center justify-center gap-2 text-xs"
          >
            <span className="text-slate-500 uppercase tracking-[0.2em] mr-2">
              {t("how.stack")}
            </span>
            {[
              { label: "Flutter", color: "#5EEAD4" },
              { label: "Firebase Hosting", color: "#FFCA28" },
              { label: "GitHub Releases", color: "#F8FAFC" },
              { label: "Offline-first", color: "#A78BFA" },
              { label: "AI Curation", color: "#F472B6" },
            ].map((tag, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full glass border border-white/10"
                style={{ color: tag.color }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: tag.color }}
                />
                {tag.label}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
