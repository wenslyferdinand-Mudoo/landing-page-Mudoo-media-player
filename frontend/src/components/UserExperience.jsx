import React from "react";
import { motion } from "framer-motion";
import { useI18n } from "../i18n/LanguageContext";
import { Sparkles } from "lucide-react";

const SCREENS = [
  {
    src: "https://customer-assets.emergentagent.com/job_7a13c917-e4f1-451b-aedf-539ab9989b20/artifacts/5bib4wa0_Screenshot_20260417-205430.jpg",
    label: "Home & Stats",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_7a13c917-e4f1-451b-aedf-539ab9989b20/artifacts/wzm8sr3m_Screenshot_20260506-111224.jpg",
    label: "Now Playing",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_7a13c917-e4f1-451b-aedf-539ab9989b20/artifacts/mozim861_Screenshot_20260417-204603.jpg",
    label: "Library · Style",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_smart-audio-player-3/artifacts/7ldtsc4v_Screenshot_20260428-230958.jpg",
    label: "Library · Genre",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_smart-audio-player-3/artifacts/c9boz3gr_WhatsApp%20Image%202026-05-06%20at%201.44.10%20PM.jpeg",
    label: "Profile · Stats",
  },
];

const UserExperience = () => {
  const { t } = useI18n();

  return (
    <section
      id="experience"
      data-testid="ux-section"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 text-[11px] md:text-xs font-bold uppercase tracking-[0.25em] text-pink-300"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {t("ux.overline")}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display mt-5 text-3xl md:text-5xl font-semibold tracking-tight text-white"
          >
            {t("ux.heading")}
          </motion.h2>
          <p className="mt-4 text-slate-400">{t("ux.sub")}</p>
        </div>

        {/* Horizontal scroll showcase */}
        <div className="relative -mx-6 md:-mx-10 px-6 md:px-10 overflow-x-auto no-scrollbar">
          <div className="flex gap-6 md:gap-8 pb-6 min-w-max">
            {SCREENS.map((screen, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
                whileHover={{ y: -10 }}
                data-testid={`ux-screen-${i}`}
                className="relative flex-shrink-0"
              >
                <div className="absolute inset-0 -z-10 blur-[60px] opacity-40 bg-gradient-to-br from-teal-500 via-blue-500 to-purple-600 rounded-full scale-90" />
                <div className="phone-bezel rounded-[40px]">
                  <div className="overflow-hidden rounded-[32px] bg-black">
                    <img
                      src={screen.src}
                      alt={screen.label}
                      className="block w-[240px] md:w-[280px] h-auto"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="mt-5 text-center">
                  <span className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-xs text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-teal-400 to-purple-400" />
                    {screen.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserExperience;
