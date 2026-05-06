import React from "react";
import { motion } from "framer-motion";
import { Zap, Layers, WifiOff } from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: "easeOut" },
  }),
};

const Pillar = ({ icon: Icon, title, desc, glow, index }) => (
  <motion.div
    variants={cardVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-80px" }}
    custom={index}
    data-testid={`pillar-card-${index}`}
    whileHover={{ y: -6 }}
    className="relative group glass rounded-3xl p-7 md:p-8 overflow-hidden"
  >
    <div
      className="absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-20 blur-3xl group-hover:opacity-40 transition-opacity"
      style={{ background: glow }}
    />
    <div className="relative">
      <div
        className="inline-flex w-12 h-12 rounded-2xl items-center justify-center mb-6"
        style={{ background: glow, boxShadow: `0 8px 30px -10px ${glow}` }}
      >
        <Icon className="w-5 h-5 text-white" />
      </div>
      <h3 className="font-display text-xl md:text-2xl font-semibold text-white mb-3 tracking-tight">
        {title}
      </h3>
      <p className="text-slate-400 text-sm md:text-base leading-relaxed">{desc}</p>
    </div>
    <div className="absolute inset-x-7 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
  </motion.div>
);

const CoreValue = () => {
  const { t } = useI18n();

  return (
    <section
      id="pillars"
      data-testid="pillars-section"
      className="relative py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center mb-14 md:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-white"
          >
            {t("pillars.heading")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 max-w-2xl mx-auto text-slate-400"
          >
            {t("pillars.sub")}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-7">
          <Pillar
            index={0}
            icon={Zap}
            title={t("pillars.smart_title")}
            desc={t("pillars.smart_desc")}
            glow="rgba(94, 234, 212, 0.5)"
          />
          <Pillar
            index={1}
            icon={Layers}
            title={t("pillars.org_title")}
            desc={t("pillars.org_desc")}
            glow="rgba(167, 139, 250, 0.5)"
          />
          <Pillar
            index={2}
            icon={WifiOff}
            title={t("pillars.offline_title")}
            desc={t("pillars.offline_desc")}
            glow="rgba(244, 114, 182, 0.5)"
          />
        </div>
      </div>
    </section>
  );
};

export default CoreValue;
