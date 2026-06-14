import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";

/* -----------------------------------------------------------
   FounderAvatar — pure-SVG stylized AI portrait.
   Premium, minimal, neon-accented bust silhouette.
----------------------------------------------------------- */
const FounderAvatar = () => (
  <svg
    viewBox="0 0 220 220"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
    className="block w-full h-full"
  >
    <defs>
      <radialGradient id="avBg" cx="50%" cy="40%" r="65%">
        <stop offset="0%" stopColor="#1E1B4B" />
        <stop offset="55%" stopColor="#0F1428" />
        <stop offset="100%" stopColor="#05050A" />
      </radialGradient>
      <linearGradient id="avSkin" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor="#3B3F5A" />
        <stop offset="100%" stopColor="#1A1C2E" />
      </linearGradient>
      <linearGradient id="avEdge" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0.85" />
        <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.85" />
      </linearGradient>
      <linearGradient id="avNeck" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor="#2A2C44" />
        <stop offset="100%" stopColor="#0E0F1B" />
      </linearGradient>
      <linearGradient id="avHair" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor="#0A0B12" />
        <stop offset="100%" stopColor="#1B1D2E" />
      </linearGradient>
      <radialGradient id="avHighlight" cx="50%" cy="40%" r="50%">
        <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
      </radialGradient>
      <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* Background gradient field */}
    <circle cx="110" cy="110" r="108" fill="url(#avBg)" />
    <circle cx="110" cy="110" r="108" fill="url(#avHighlight)" />

    {/* Subtle neon arcs */}
    <g opacity="0.45" filter="url(#softGlow)">
      <circle
        cx="110"
        cy="110"
        r="92"
        fill="none"
        stroke="url(#avEdge)"
        strokeWidth="0.6"
        strokeDasharray="3 6"
      />
      <circle
        cx="110"
        cy="110"
        r="78"
        fill="none"
        stroke="#5EEAD4"
        strokeOpacity="0.25"
        strokeWidth="0.5"
      />
    </g>

    {/* Shoulder / neck base */}
    <path
      d="M30 200 C50 160 70 152 110 152 C150 152 170 160 190 200 L190 220 L30 220 Z"
      fill="url(#avNeck)"
    />

    {/* Collar / shirt accent */}
    <path
      d="M62 198 C82 172 100 170 110 170 C120 170 138 172 158 198 L158 210 L62 210 Z"
      fill="#13141F"
      stroke="rgba(94,234,212,0.18)"
      strokeWidth="0.6"
    />
    <line
      x1="110"
      y1="170"
      x2="110"
      y2="210"
      stroke="rgba(167,139,250,0.35)"
      strokeWidth="0.8"
    />

    {/* Neck */}
    <path
      d="M92 150 L92 168 Q110 178 128 168 L128 150 Z"
      fill="url(#avSkin)"
    />

    {/* Head (rounded oval) */}
    <ellipse cx="110" cy="100" rx="42" ry="50" fill="url(#avSkin)" />

    {/* Subtle face highlight (left cheek) */}
    <ellipse
      cx="92"
      cy="100"
      rx="14"
      ry="22"
      fill="#FFFFFF"
      opacity="0.04"
    />

    {/* Hair / fade silhouette */}
    <path
      d="M68 78 Q72 56 110 50 Q148 56 152 78 Q150 90 144 90 Q138 70 110 66 Q82 70 76 90 Q70 90 68 78 Z"
      fill="url(#avHair)"
    />
    <path
      d="M70 92 Q72 82 80 80 Q86 82 84 92 Z"
      fill="#0A0B12"
    />
    <path
      d="M150 92 Q148 82 140 80 Q134 82 136 92 Z"
      fill="#0A0B12"
    />

    {/* Eyebrows */}
    <path
      d="M86 96 Q94 94 102 96"
      stroke="#0A0B12"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M118 96 Q126 94 134 96"
      stroke="#0A0B12"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />

    {/* Eyes — neon cyan accent */}
    <g filter="url(#softGlow)">
      <ellipse cx="94" cy="104" rx="3" ry="2" fill="#5EEAD4" />
      <ellipse cx="126" cy="104" rx="3" ry="2" fill="#5EEAD4" />
    </g>

    {/* Nose (subtle) */}
    <path
      d="M110 110 L108 124 Q110 126 112 124 Z"
      fill="#0A0B12"
      opacity="0.45"
    />

    {/* Mouth — confident neutral */}
    <path
      d="M100 134 Q110 138 120 134"
      stroke="#0A0B12"
      strokeWidth="1.6"
      strokeLinecap="round"
      fill="none"
    />

    {/* Jaw shadow */}
    <path
      d="M76 130 Q88 156 110 158 Q132 156 144 130"
      stroke="rgba(0,0,0,0.35)"
      strokeWidth="1"
      fill="none"
    />

    {/* Floating accent dots (neon) */}
    <g opacity="0.9">
      <circle cx="178" cy="62" r="2" fill="#5EEAD4" />
      <circle cx="40" cy="148" r="1.6" fill="#A78BFA" />
      <circle cx="170" cy="160" r="1.8" fill="#F472B6" />
      <circle cx="48" cy="60" r="1.4" fill="#60A5FA" />
    </g>
  </svg>
);

const MeetTheFounder = () => {
  const { t } = useI18n();

  return (
    <section
      id="founder"
      data-testid="founder-section"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Animated gradient blob 1 */}
        <motion.div
          aria-hidden
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -20, 30, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-32 w-[520px] h-[520px] rounded-full bg-purple-600/15 blur-[140px]"
        />
        <motion.div
          aria-hidden
          animate={{
            x: [0, -30, 20, 0],
            y: [0, 30, -20, 0],
            scale: [1, 0.95, 1.08, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 -right-32 w-[520px] h-[520px] rounded-full bg-teal-500/15 blur-[140px]"
        />

        {/* Floating ambient particles */}
        {[...Array(14)].map((_, i) => {
          const left = (i * 73) % 100;
          const top = (i * 41) % 100;
          const size = 2 + (i % 3);
          const color = ["#5EEAD4", "#A78BFA", "#F472B6", "#60A5FA"][i % 4];
          const duration = 8 + (i % 5) * 2;
          return (
            <motion.span
              key={i}
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 0.6, 0],
                y: [0, -30, 0],
              }}
              transition={{
                duration,
                repeat: Infinity,
                delay: i * 0.7,
                ease: "easeInOut",
              }}
              className="absolute rounded-full"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size,
                background: color,
                boxShadow: `0 0 ${size * 4}px ${color}`,
              }}
            />
          );
        })}
      </div>

      <div className="relative max-w-5xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          data-testid="founder-card"
          whileHover={{ y: -4 }}
          className="relative group rounded-3xl"
        >
          {/* Gradient border (purple → teal) */}
          <div
            aria-hidden
            className="absolute inset-0 rounded-3xl p-[1px] opacity-80 group-hover:opacity-100 transition-opacity"
            style={{
              background:
                "linear-gradient(135deg, rgba(167,139,250,0.7) 0%, rgba(96,165,250,0.4) 40%, rgba(94,234,212,0.7) 100%)",
            }}
          >
            <div className="w-full h-full rounded-3xl bg-[#0a0a0e]" />
          </div>

          {/* Animated gradient sheen on hover */}
          <motion.div
            aria-hidden
            className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
            style={{
              background:
                "linear-gradient(120deg, transparent 30%, rgba(167,139,250,0.12) 50%, transparent 70%)",
            }}
          />

          {/* Card content */}
          <div
            className="relative rounded-3xl p-8 md:p-12 lg:p-14 backdrop-blur-3xl"
            style={{
              background:
                "radial-gradient(ellipse at top left, rgba(167,139,250,0.06) 0%, rgba(10,10,14,0.85) 60%)",
            }}
          >
            <div className="grid lg:grid-cols-[260px_1fr] gap-8 lg:gap-12 items-center">
              {/* Avatar */}
              <div className="relative flex justify-center lg:justify-start">
                <div className="relative w-44 h-44 md:w-52 md:h-52 lg:w-60 lg:h-60">
                  {/* Soft glow halo */}
                  <div
                    aria-hidden
                    className="absolute inset-0 rounded-full blur-2xl opacity-70"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(167,139,250,0.45) 0%, rgba(94,234,212,0.25) 60%, transparent 80%)",
                    }}
                  />
                  {/* Avatar frame */}
                  <div
                    className="relative w-full h-full rounded-full p-[2px]"
                    style={{
                      background:
                        "linear-gradient(135deg, #5EEAD4 0%, #60A5FA 35%, #A78BFA 70%, #F472B6 100%)",
                    }}
                  >
                    <div
                      className="w-full h-full rounded-full overflow-hidden"
                      data-testid="founder-avatar"
                      style={{
                        background:
                          "radial-gradient(circle at 30% 25%, #1E1B4B 0%, #05050A 75%)",
                      }}
                    >
                      <FounderAvatar />
                    </div>
                  </div>
                  {/* Rotating accent ring */}
                  <motion.div
                    aria-hidden
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 30,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute -inset-2 rounded-full pointer-events-none"
                    style={{
                      background:
                        "conic-gradient(from 0deg, transparent 0%, rgba(167,139,250,0.35) 25%, transparent 50%, rgba(94,234,212,0.35) 75%, transparent 100%)",
                      WebkitMask:
                        "radial-gradient(circle, transparent 60%, black 61%, black 100%)",
                      mask: "radial-gradient(circle, transparent 60%, black 61%, black 100%)",
                    }}
                  />
                </div>
              </div>

              {/* Content */}
              <div className="text-center lg:text-left">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 }}
                  className="inline-flex items-center gap-2 text-[11px] md:text-xs font-bold uppercase tracking-[0.3em] text-teal-300"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {t("founder.overline")}
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  data-testid="founder-name"
                  className="font-display mt-4 text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tighter"
                >
                  Wensly Ferdinand
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 }}
                  className="mt-3 text-sm md:text-base text-slate-300"
                >
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-300 via-purple-300 to-pink-300">
                    {t("founder.role")}
                  </span>
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="mt-6 space-y-4 text-slate-400 leading-relaxed text-base md:text-[17px] max-w-xl mx-auto lg:mx-0"
                >
                  <p>{t("founder.bio_1")}</p>
                  <p>{t("founder.bio_2")}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="mt-8 flex justify-center lg:justify-start"
                >
                  <motion.a
                    href="#why"
                    data-testid="founder-cta"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 320, damping: 18 }}
                    className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm md:text-base font-semibold text-white"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(167,139,250,0.18) 0%, rgba(94,234,212,0.18) 100%)",
                      border: "1px solid rgba(167,139,250,0.4)",
                      boxShadow:
                        "0 0 0 1px rgba(255,255,255,0.04), 0 10px 30px -10px rgba(167,139,250,0.5)",
                    }}
                  >
                    <span className="relative z-10">{t("founder.cta")}</span>
                    <ArrowUpRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    {/* Hover glow */}
                    <span
                      aria-hidden
                      className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(167,139,250,0.35) 0%, rgba(94,234,212,0.35) 100%)",
                        filter: "blur(14px)",
                      }}
                    />
                  </motion.a>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MeetTheFounder;
