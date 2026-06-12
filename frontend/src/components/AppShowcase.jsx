import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";

const VISUALS = [
  {
    id: "now-playing",
    src: "https://customer-assets.emergentagent.com/job_smart-audio-player-3/artifacts/er5wad9k_image-qmtbzd3pgu.png",
    titleKey: "showcase.np_title",
    subKey: "showcase.np_sub",
    overlineKey: "showcase.np_overline",
    accent: "from-cyan-400 via-blue-500 to-purple-600",
    glow: "rgba(96, 165, 250, 0.4)",
    tags: ["MP3", "FLAC", "WAV", "AAC"],
  },
  {
    id: "equalizer",
    src: "https://customer-assets.emergentagent.com/job_smart-audio-player-3/artifacts/idsroooq_image-q14qj4any1.png",
    titleKey: "showcase.eq_title",
    subKey: "showcase.eq_sub",
    overlineKey: "showcase.eq_overline",
    accent: "from-purple-500 via-pink-500 to-orange-400",
    glow: "rgba(167, 139, 250, 0.4)",
    tags: ["5-band EQ", "Bass Boost", "Reverb", "Presets"],
  },
];

const ShowcaseCard = ({ item, t, reverse, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.9, delay: index * 0.1 }}
    data-testid={`showcase-${item.id}`}
    className={`relative grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
      reverse ? "lg:[direction:rtl]" : ""
    }`}
  >
    {/* Image side */}
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className="relative [direction:ltr]"
    >
      <div
        className="absolute inset-0 -z-10 blur-3xl rounded-full opacity-60"
        style={{ background: item.glow }}
      />
      <div
        className="relative rounded-3xl overflow-hidden ring-1 ring-white/10"
        style={{
          boxShadow:
            "0 30px 80px -20px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)",
        }}
      >
        <img
          src={item.src}
          alt={t(item.titleKey)}
          loading="lazy"
          className="block w-full h-auto"
        />
        {/* Subtle gradient sheen on hover */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-700" />
      </div>
    </motion.div>

    {/* Text side */}
    <div className="relative [direction:ltr]">
      <div
        className={`inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 text-[11px] md:text-xs font-bold uppercase tracking-[0.25em] bg-gradient-to-r ${item.accent} bg-clip-text text-transparent`}
        style={{ WebkitBackgroundClip: "text" }}
      >
        <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
        {t(item.overlineKey)}
      </div>

      <h3 className="font-display mt-5 text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tighter leading-[1.05]">
        <span className={`bg-gradient-to-r ${item.accent} bg-clip-text text-transparent`}>
          {t(item.titleKey)}
        </span>
      </h3>

      <p className="mt-5 text-base md:text-lg text-slate-400 leading-relaxed max-w-lg">
        {t(item.subKey)}
      </p>

      <div className="mt-7 flex flex-wrap gap-2">
        {item.tags.map((tag, i) => (
          <motion.span
            key={tag}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs glass border border-white/10 text-slate-200"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${item.accent}`}
            />
            {tag}
          </motion.span>
        ))}
      </div>

      <a
        href="#download"
        data-testid={`showcase-${item.id}-cta`}
        className="group inline-flex items-center gap-1.5 mt-8 text-sm font-medium text-white border-b border-white/30 hover:border-white pb-1 transition-colors"
      >
        {t("showcase.cta")}
        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </div>
  </motion.div>
);

const AppShowcase = () => {
  const { t } = useI18n();

  return (
    <section
      id="showcase"
      data-testid="showcase-section"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-blue-500/8 blur-[160px]" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full bg-purple-500/8 blur-[160px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 md:mb-28">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 text-[11px] md:text-xs font-bold uppercase tracking-[0.25em] text-purple-300"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {t("showcase.overline")}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display mt-5 text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white"
          >
            {t("showcase.heading")}
          </motion.h2>
          <p className="mt-5 text-slate-400 text-base md:text-lg">
            {t("showcase.sub")}
          </p>
        </div>

        {/* Cards */}
        <div className="space-y-24 md:space-y-32">
          {VISUALS.map((item, i) => (
            <ShowcaseCard
              key={item.id}
              item={item}
              t={t}
              reverse={i % 2 === 1}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;
