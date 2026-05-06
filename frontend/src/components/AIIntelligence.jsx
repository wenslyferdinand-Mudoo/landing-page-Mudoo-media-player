import React from "react";
import { motion } from "framer-motion";
import { Brain, Languages, Tags, BarChart3 } from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";

const SCREEN_STYLE = "https://customer-assets.emergentagent.com/job_7a13c917-e4f1-451b-aedf-539ab9989b20/artifacts/mozim861_Screenshot_20260417-204603.jpg";

const FloatingTag = ({ label, color, top, left, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.7, y: 10 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="absolute glass-strong rounded-full px-3 py-1.5 text-xs font-medium z-20"
    style={{ top, left, color }}
  >
    <motion.span
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 3 + delay, repeat: Infinity, ease: "easeInOut" }}
      className="flex items-center gap-1.5"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {label}
    </motion.span>
  </motion.div>
);

const AIIntelligence = () => {
  const { t } = useI18n();

  const items = [
    { icon: Languages, label: t("ai.tag_lang"), color: "text-teal-300" },
    { icon: Tags, label: t("ai.tag_genre"), color: "text-blue-300" },
    { icon: BarChart3, label: t("ai.tag_habits"), color: "text-purple-300" },
    { icon: Brain, label: t("ai.tag_culture"), color: "text-pink-300" },
  ];

  return (
    <section
      id="intelligence"
      data-testid="ai-section"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 -left-40 w-[600px] h-[600px] rounded-full bg-purple-600/15 blur-[140px]" />
        <div className="absolute bottom-0 -right-32 w-[520px] h-[520px] rounded-full bg-teal-500/15 blur-[140px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-[1fr_1fr] gap-14 items-center">
        {/* Left: text */}
        <div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 text-[11px] md:text-xs font-bold uppercase tracking-[0.25em] text-purple-300"
          >
            <Brain className="w-3.5 h-3.5" />
            {t("ai.overline")}
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display mt-6 text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tighter leading-[1.05]"
          >
            <span className="block text-white">{t("ai.heading_1")}</span>
            <span className="block gradient-text">{t("ai.heading_2")}</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-slate-400 text-base md:text-lg max-w-xl leading-relaxed"
          >
            {t("ai.sub")}
          </motion.p>

          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            {items.map((it, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                data-testid={`ai-item-${i}`}
                className="glass rounded-2xl p-4 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl glass flex items-center justify-center">
                  <it.icon className={`w-4 h-4 ${it.color}`} />
                </div>
                <span className="text-sm text-slate-200 font-medium">{it.label}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: phone with floating AI tags */}
        <div className="relative flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="absolute inset-0 -z-10 blur-[80px] opacity-50 bg-gradient-to-br from-teal-500 via-purple-500 to-pink-500 rounded-full" />
            <div className="phone-bezel rounded-[44px]">
              <div className="overflow-hidden rounded-[36px] bg-black">
                <img
                  src={SCREEN_STYLE}
                  alt="Mudoo Library by Style"
                  className="block w-[280px] md:w-[320px] lg:w-[340px] h-auto"
                />
              </div>
            </div>

            {/* Floating tags */}
            <FloatingTag label="Compas · 95%" color="#5EEAD4" top="8%" left="-22%" delay={0.3} />
            <FloatingTag label="Lang: HT" color="#F472B6" top="32%" left="98%" delay={0.5} />
            <FloatingTag label="Energy: High" color="#A78BFA" top="68%" left="-26%" delay={0.7} />
            <FloatingTag label="Mood: Party" color="#60A5FA" top="84%" left="92%" delay={0.9} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AIIntelligence;
