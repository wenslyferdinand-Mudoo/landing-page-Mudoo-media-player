import React from "react";
import { motion } from "framer-motion";
import {
  WifiOff,
  Brain,
  ShieldCheck,
  Zap,
  GitBranch,
} from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";

const BENEFITS = [
  {
    id: "offline",
    icon: WifiOff,
    color: "#5EEAD4",
    glow: "rgba(94, 234, 212, 0.4)",
    titleKey: "why.b1_title",
    subKey: "why.b1_sub",
  },
  {
    id: "ai",
    icon: Brain,
    color: "#A78BFA",
    glow: "rgba(167, 139, 250, 0.4)",
    titleKey: "why.b2_title",
    subKey: "why.b2_sub",
  },
  {
    id: "updates",
    icon: GitBranch,
    color: "#F8FAFC",
    glow: "rgba(248, 250, 252, 0.3)",
    titleKey: "why.b3_title",
    subKey: "why.b3_sub",
  },
  {
    id: "fast",
    icon: Zap,
    color: "#FBBF24",
    glow: "rgba(251, 191, 36, 0.4)",
    titleKey: "why.b4_title",
    subKey: "why.b4_sub",
  },
  {
    id: "secure",
    icon: ShieldCheck,
    color: "#F472B6",
    glow: "rgba(244, 114, 182, 0.4)",
    titleKey: "why.b5_title",
    subKey: "why.b5_sub",
  },
];

const BenefitCard = ({ item, t, index, featured }) => {
  const Icon = item.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      data-testid={`why-${item.id}`}
      className={`relative glass rounded-2xl p-6 md:p-7 group overflow-hidden ${
        featured ? "md:col-span-2 md:row-span-1" : ""
      }`}
    >
      <div
        className="absolute -top-16 -right-16 w-44 h-44 rounded-full blur-3xl opacity-25 group-hover:opacity-50 transition-opacity"
        style={{ background: item.glow }}
      />
      <div className="relative">
        <div
          className="inline-flex w-11 h-11 rounded-xl items-center justify-center mb-5"
          style={{
            background: `${item.glow}`,
            boxShadow: `0 0 0 1px ${item.color}30, 0 8px 24px -8px ${item.glow}`,
          }}
        >
          <Icon className="w-5 h-5" style={{ color: item.color }} />
        </div>
        <h3 className="font-display text-lg md:text-xl font-semibold text-white mb-2 tracking-tight leading-snug">
          {t(item.titleKey)}
        </h3>
        <p className="text-sm md:text-base text-slate-400 leading-relaxed">
          {t(item.subKey)}
        </p>
      </div>
    </motion.div>
  );
};

const WhyMudoo = () => {
  const { t } = useI18n();

  return (
    <section
      id="why"
      data-testid="why-section"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-teal-500/8 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-purple-500/8 blur-[140px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 text-[11px] md:text-xs font-bold uppercase tracking-[0.25em] text-teal-300"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 shadow-[0_0_10px_#5EEAD4]" />
            {t("why.overline")}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display mt-5 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white"
          >
            {t("why.heading")}
          </motion.h2>
          <p className="mt-5 text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
            {t("why.sub")}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-5">
          {BENEFITS.map((b, i) => (
            <BenefitCard
              key={b.id}
              item={b}
              t={t}
              index={i}
              featured={i === 0 || i === 4}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyMudoo;
