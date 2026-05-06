import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";

const SocialProof = () => {
  const { t } = useI18n();

  const testimonials = [
    {
      quote: t("social.t1_quote"),
      name: t("social.t1_name"),
      role: t("social.t1_role"),
      initials: "MD",
      gradient: "from-teal-400 to-blue-500",
    },
    {
      quote: t("social.t2_quote"),
      name: t("social.t2_name"),
      role: t("social.t2_role"),
      initials: "AB",
      gradient: "from-pink-400 to-purple-500",
    },
    {
      quote: t("social.t3_quote"),
      name: t("social.t3_name"),
      role: t("social.t3_role"),
      initials: "DR",
      gradient: "from-yellow-400 to-pink-500",
    },
    {
      quote: t("social.t4_quote"),
      name: t("social.t4_name"),
      role: t("social.t4_role"),
      initials: "LM",
      gradient: "from-purple-400 to-blue-500",
    },
    {
      quote: t("social.t5_quote"),
      name: t("social.t5_name"),
      role: t("social.t5_role"),
      initials: "JP",
      gradient: "from-cyan-400 to-teal-500",
    },
    {
      quote: t("social.t6_quote"),
      name: t("social.t6_name"),
      role: t("social.t6_role"),
      initials: "CV",
      gradient: "from-orange-400 to-red-500",
    },
  ];

  return (
    <section
      id="social-proof"
      data-testid="social-section"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Massive background text */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none select-none whitespace-nowrap font-display text-[18vw] md:text-[14vw] font-bold leading-none tracking-tighter opacity-[0.03] text-white text-center">
        MUDOO LOVED
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 text-[11px] md:text-xs font-bold uppercase tracking-[0.25em] text-yellow-300"
          >
            <Star className="w-3.5 h-3.5 fill-current" />
            {t("social.overline")}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display mt-5 text-3xl md:text-5xl font-semibold tracking-tight text-white"
          >
            {t("social.heading")}
          </motion.h2>
          <p className="mt-4 text-slate-400">{t("social.sub")}</p>
          <div className="mt-5 flex items-center justify-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.6)]" />
            ))}
            <span className="ml-3 text-sm text-slate-300 font-medium">4.9 / 5 — beta users</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              whileHover={{ y: -6 }}
              data-testid={`testimonial-${i}`}
              className="glass rounded-2xl p-6 relative group"
            >
              <Quote className="absolute top-5 right-5 w-7 h-7 text-white/5" />
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-slate-200 text-sm md:text-base leading-relaxed">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-xs font-bold text-white`}>
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm text-white font-medium">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
