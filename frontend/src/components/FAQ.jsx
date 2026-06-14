import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  HelpCircle,
  Headphones,
  Gem,
  WifiOff,
  Wand2,
  Brain,
  FolderPlus,
  Lock,
  Smartphone,
  ListMusic,
  RefreshCcw,
} from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";

const FAQ_ITEMS = [
  { id: "what", Icon: Headphones },
  { id: "free", Icon: Gem },
  { id: "offline", Icon: WifiOff },
  { id: "diff", Icon: Wand2 },
  { id: "ai", Icon: Brain },
  { id: "import", Icon: FolderPlus },
  { id: "privacy", Icon: Lock },
  { id: "platforms", Icon: Smartphone },
  { id: "playlists", Icon: ListMusic },
  { id: "updates", Icon: RefreshCcw },
];

const FAQ = () => {
  const { t } = useI18n();
  const [open, setOpen] = useState(0);

  // Structured data for SEO (FAQPage schema)
  const jsonLd = useMemo(() => {
    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: t(`faq.${item.id}_q`),
        acceptedAnswer: {
          "@type": "Answer",
          text: t(`faq.${item.id}_a`),
        },
      })),
    };
  }, [t]);

  return (
    <section
      id="faq"
      data-testid="faq-section"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* SEO: FAQPage structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 -left-32 w-[500px] h-[500px] rounded-full bg-teal-500/8 blur-[140px]" />
        <div className="absolute bottom-1/3 -right-32 w-[500px] h-[500px] rounded-full bg-purple-500/8 blur-[140px]" />
      </div>

      <div className="relative max-w-3xl mx-auto px-6 md:px-10">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 text-[11px] md:text-xs font-bold uppercase tracking-[0.25em] text-teal-300"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            {t("faq.overline")}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display mt-5 text-3xl md:text-5xl font-semibold tracking-tight text-white"
          >
            {t("faq.heading")}
          </motion.h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">{t("faq.sub")}</p>
        </div>

        <div className="space-y-3" itemScope itemType="https://schema.org/FAQPage">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = open === i;
            const Icon = item.Icon;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.04 }}
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
                data-testid={`faq-item-${item.id}`}
                className={`group glass rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? "border-purple-400/30 shadow-[0_0_30px_-10px_rgba(167,139,250,0.4)]"
                    : "hover:border-white/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  data-testid={`faq-trigger-${item.id}`}
                  className="w-full flex items-center gap-4 text-left px-5 md:px-7 py-5"
                >
                  {/* Ultra-futuristic glass icon — unique color (teal-300) for all FAQ items */}
                  <span
                    aria-hidden
                    data-testid={`faq-icon-${item.id}`}
                    className="relative flex-shrink-0 w-10 h-10 md:w-11 md:h-11 rounded-xl flex items-center justify-center overflow-hidden"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(94,234,212,0.18) 0%, rgba(94,234,212,0.06) 50%, rgba(255,255,255,0.02) 100%)",
                      border: "1px solid rgba(94,234,212,0.25)",
                      boxShadow:
                        "inset 0 1px 0 rgba(255,255,255,0.08), 0 0 0 1px rgba(255,255,255,0.02), 0 8px 24px -12px rgba(94,234,212,0.35)",
                      backdropFilter: "blur(14px)",
                      WebkitBackdropFilter: "blur(14px)",
                    }}
                  >
                    {/* inner highlight */}
                    <span
                      aria-hidden
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.12) 0%, transparent 60%)",
                      }}
                    />
                    <Icon className="relative w-[18px] h-[18px] md:w-5 md:h-5 text-teal-300" strokeWidth={1.75} />
                  </span>
                  <h3
                    itemProp="name"
                    className="flex-1 font-display text-base md:text-lg font-semibold text-white tracking-tight"
                  >
                    {t(`faq.${item.id}_q`)}
                  </h3>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 280, damping: 20 }}
                    className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
                      isOpen
                        ? "bg-gradient-to-br from-teal-400 to-purple-400 border-transparent text-black"
                        : "border-white/15 text-slate-300 group-hover:text-white group-hover:border-white/30"
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      id={`faq-panel-${item.id}`}
                      itemScope
                      itemProp="acceptedAnswer"
                      itemType="https://schema.org/Answer"
                      className="overflow-hidden"
                    >
                      <div
                        itemProp="text"
                        className="px-5 md:px-7 pb-6 pt-1 text-slate-300 text-sm md:text-base leading-relaxed ml-12 md:ml-14 border-t border-white/5"
                      >
                        <div className="pt-4">{t(`faq.${item.id}_a`)}</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

        {/* Contact fallback */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 text-center text-sm text-slate-400"
        >
          {t("faq.more")}{" "}
          <a
            href="mailto:mudooplayer.feedback@gmail.com"
            data-testid="faq-contact-link"
            className="text-teal-300 hover:text-teal-200 underline underline-offset-2"
          >
            mudooplayer.feedback@gmail.com
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
