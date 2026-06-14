import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Github,
  Cloud,
  CheckCircle2,
  Lock,
  ArrowRight,
  FileJson,
  Download,
  Tag,
  ExternalLink,
} from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";
import { useRelease } from "../hooks/useRelease";

const SecurityBullet = ({ icon: Icon, text, color = "#5EEAD4", index }) => (
  <motion.li
    initial={{ opacity: 0, x: -10 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.07, duration: 0.5 }}
    className="flex items-start gap-3"
  >
    <div
      className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center mt-0.5"
      style={{
        background: `${color}18`,
        border: `1px solid ${color}30`,
      }}
    >
      <Icon className="w-3.5 h-3.5" style={{ color }} />
    </div>
    <span className="text-sm md:text-base text-slate-200 leading-relaxed">
      {text}
    </span>
  </motion.li>
);

const PipelineNode = ({ icon: Icon, label, sub, color, glow, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="relative flex flex-col items-center text-center"
  >
    <div className="relative">
      <div
        className="absolute inset-0 rounded-2xl blur-2xl opacity-60"
        style={{ background: glow }}
      />
      <div
        className="relative w-16 h-16 md:w-20 md:h-20 rounded-2xl glass-strong flex items-center justify-center"
        style={{
          boxShadow: `0 0 0 1px ${color}40, 0 12px 30px -10px ${glow}`,
        }}
      >
        <Icon className="w-7 h-7 md:w-8 md:h-8" style={{ color }} />
      </div>
    </div>
    <div className="mt-3">
      <div className="text-sm md:text-base font-display font-semibold text-white tracking-tight">
        {label}
      </div>
      <div className="text-[11px] md:text-xs text-slate-500 mt-1">{sub}</div>
    </div>
  </motion.div>
);

const PipelineArrow = ({ delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, scaleX: 0 }}
    whileInView={{ opacity: 1, scaleX: 1 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.6 }}
    className="hidden md:flex items-center justify-center mt-7 md:mt-8 origin-left"
  >
    <div className="relative w-16 md:w-20 h-px bg-gradient-to-r from-white/30 to-white/10">
      <ArrowRight className="absolute -right-2 -top-2 w-4 h-4 text-white/40" />
    </div>
  </motion.div>
);

const TrustSecurity = () => {
  const { t } = useI18n();
  const { data: release } = useRelease();
  const version = release?.version;
  const downloadUrl = release?.download_url;
  const githubRepo =
    downloadUrl && downloadUrl.includes("github.com/")
      ? downloadUrl.split("github.com/")[1]?.split("/releases")[0]
      : null;

  const bullets = [
    { icon: Github, text: t("trust.b1"), color: "#F8FAFC" },
    { icon: FileJson, text: t("trust.b2"), color: "#FFCA28" },
    { icon: Lock, text: t("trust.b3"), color: "#A78BFA" },
    { icon: Tag, text: t("trust.b4"), color: "#5EEAD4" },
    { icon: CheckCircle2, text: t("trust.b5"), color: "#F472B6" },
  ];

  return (
    <section
      id="trust"
      data-testid="trust-section"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[400px] bg-teal-500/8 blur-[140px]" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[400px] bg-purple-500/8 blur-[140px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 text-[11px] md:text-xs font-bold uppercase tracking-[0.25em] text-teal-300"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            {t("trust.overline")}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display mt-5 text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white"
          >
            {t("trust.heading")}
          </motion.h2>
          <p className="mt-5 text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
            {t("trust.sub")}
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-12 items-start">
          {/* Left: 5 bullets */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-strong rounded-3xl p-7 md:p-9"
          >
            <h3 className="font-display text-xl md:text-2xl font-semibold text-white mb-6">
              {t("trust.list_title")}
            </h3>
            <ul className="space-y-4">
              {bullets.map((b, i) => (
                <SecurityBullet key={i} {...b} index={i} />
              ))}
            </ul>
            {githubRepo && (
              <a
                href={`https://github.com/${githubRepo}/releases`}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="trust-github-link"
                className="mt-7 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white border-b border-white/20 hover:border-white/60 pb-0.5 transition-colors"
              >
                <Github className="w-4 h-4" />
                {githubRepo}
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </motion.div>

          {/* Right: Pipeline diagram */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            data-testid="trust-pipeline"
            className="glass-strong rounded-3xl p-7 md:p-9"
          >
            <h3 className="font-display text-xl md:text-2xl font-semibold text-white mb-6">
              {t("trust.pipeline_title")}
            </h3>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-2">
              <PipelineNode
                icon={Cloud}
                label="Firebase"
                sub={t("trust.pipeline_n1")}
                color="#FFCA28"
                glow="rgba(255, 202, 40, 0.4)"
                delay={0}
              />
              <PipelineArrow delay={0.15} />
              <PipelineNode
                icon={Github}
                label="GitHub"
                sub={t("trust.pipeline_n2")}
                color="#F8FAFC"
                glow="rgba(248, 250, 252, 0.3)"
                delay={0.2}
              />
              <PipelineArrow delay={0.35} />
              <PipelineNode
                icon={Download}
                label="User"
                sub={t("trust.pipeline_n3")}
                color="#F472B6"
                glow="rgba(244, 114, 182, 0.4)"
                delay={0.4}
              />
            </div>

            {/* Verified release badge */}
            <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap items-center justify-center md:justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-300" />
                <span>{t("trust.verified")}</span>
              </div>
              {version && (
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-semibold"
                  style={{
                    background: "rgba(94, 234, 212, 0.12)",
                    border: "1px solid rgba(94, 234, 212, 0.3)",
                    color: "#5EEAD4",
                  }}
                >
                  <Tag className="w-3 h-3" />
                  v{version} · stable
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TrustSecurity;
