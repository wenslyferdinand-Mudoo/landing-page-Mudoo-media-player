import React from "react";
import { motion } from "framer-motion";
import { Brain, Headphones, Database, Globe, Sparkles } from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";

const PILLARS = [
  {
    id: "ai",
    icon: Brain,
    color: "#A78BFA",
    glow: "rgba(167, 139, 250, 0.35)",
    titleKey: "about.p1_title",
    subKey: "about.p1_sub",
  },
  {
    id: "audio",
    icon: Headphones,
    color: "#5EEAD4",
    glow: "rgba(94, 234, 212, 0.35)",
    titleKey: "about.p2_title",
    subKey: "about.p2_sub",
  },
  {
    id: "engine",
    icon: Database,
    color: "#60A5FA",
    glow: "rgba(96, 165, 250, 0.35)",
    titleKey: "about.p3_title",
    subKey: "about.p3_sub",
  },
  {
    id: "vision",
    icon: Globe,
    color: "#F472B6",
    glow: "rgba(244, 114, 182, 0.35)",
    titleKey: "about.p4_title",
    subKey: "about.p4_sub",
  },
];

const AboutMudoo = () => {
  const { t } = useI18n();

  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-purple-500/8 blur-[160px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 text-[11px] md:text-xs font-bold uppercase tracking-[0.25em] text-purple-300"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {t("about.overline")}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display mt-5 text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white"
          >
            {t("about.heading")}
          </motion.h2>
          <p className="mt-5 text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {t("about.sub")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 md:gap-5">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                data-testid={`about-pillar-${p.id}`}
                className="relative glass rounded-2xl p-7 md:p-8 group overflow-hidden"
              >
                <div
                  className="absolute -top-20 -right-20 w-52 h-52 rounded-full blur-3xl opacity-20 group-hover:opacity-50 transition-opacity"
                  style={{ background: p.glow }}
                />
                <div className="relative">
                  <div
                    className="inline-flex w-12 h-12 rounded-2xl items-center justify-center mb-5"
                    style={{
                      background: p.glow,
                      boxShadow: `0 0 0 1px ${p.color}30, 0 12px 30px -10px ${p.glow}`,
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: p.color }} />
                  </div>
                  <h3 className="font-display text-xl md:text-2xl font-semibold text-white tracking-tight mb-3">
                    {t(p.titleKey)}
                  </h3>
                  <p className="text-sm md:text-base text-slate-400 leading-relaxed">
                    {t(p.subKey)}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Positioning statement */}
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative mt-14 md:mt-20 text-center max-w-3xl mx-auto"
        >
          <p className="font-display text-xl md:text-3xl font-medium tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-300 via-purple-300 to-pink-300">
              &ldquo;{t("about.statement")}&rdquo;
            </span>
          </p>
        </motion.blockquote>
      </div>
    </section>
  );
};

export default AboutMudoo;
