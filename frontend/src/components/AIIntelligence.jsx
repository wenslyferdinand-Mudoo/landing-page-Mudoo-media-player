import React from "react";
import { motion } from "framer-motion";
import { Brain } from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";

const SCREEN_STYLE = "https://customer-assets.emergentagent.com/job_7a13c917-e4f1-451b-aedf-539ab9989b20/artifacts/mozim861_Screenshot_20260417-204603.jpg";

const AIIntelligence = () => {
  const { t } = useI18n();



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

          <div className="mt-10 glass rounded-2xl p-5 flex items-start gap-4">
            <div className="w-11 h-11 shrink-0 rounded-xl glass flex items-center justify-center">
              <Brain className="w-5 h-5 text-purple-300" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{t("ai.status")}</p>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">{t("ai.disclaimer")}</p>
            </div>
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


          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AIIntelligence;
