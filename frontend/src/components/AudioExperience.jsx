import React, { useState } from "react";
import { motion } from "framer-motion";
import { Volume2, Waves } from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";

const AudioExperience = () => {
  const { t } = useI18n();
  const [activePreset, setActivePreset] = useState("chill");

  const presets = [
    { id: "chill", label: t("audio.preset_chill"), values: [0.4, 0.6, 0.5, 0.7, 0.6, 0.5, 0.4] },
    { id: "bass", label: t("audio.preset_bass"), values: [0.95, 0.9, 0.7, 0.5, 0.4, 0.3, 0.3] },
    { id: "focus", label: t("audio.preset_focus"), values: [0.5, 0.6, 0.7, 0.8, 0.7, 0.6, 0.5] },
    { id: "party", label: t("audio.preset_party"), values: [0.8, 0.7, 0.6, 0.9, 0.7, 0.85, 0.95] },
    { id: "vocal", label: t("audio.preset_vocal"), values: [0.4, 0.5, 0.7, 0.95, 0.95, 0.7, 0.5] },
  ];

  const current = presets.find((p) => p.id === activePreset) || presets[0];
  const bandLabels = ["32", "64", "125", "500", "1k", "4k", "16k"];

  return (
    <section
      id="audio"
      data-testid="audio-section"
      className="relative py-24 md:py-36 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/20 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full bg-blue-500/10 blur-[200px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 text-[11px] md:text-xs font-bold uppercase tracking-[0.25em] text-blue-300"
          >
            <Waves className="w-3.5 h-3.5" />
            {t("audio.overline")}
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display mt-5 text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight"
          >
            <span className="gradient-text">{t("audio.heading")}</span>
          </motion.h2>
          <p className="mt-4 text-slate-400 text-base md:text-lg">{t("audio.sub")}</p>
        </div>

        {/* Big EQ console */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          data-testid="audio-console"
          className="relative glass-strong rounded-3xl p-6 md:p-10 overflow-hidden"
        >
          <div className="absolute -top-32 -left-20 w-72 h-72 rounded-full bg-teal-500/20 blur-3xl" />
          <div className="absolute -bottom-32 -right-20 w-80 h-80 rounded-full bg-purple-500/20 blur-3xl" />

          <div className="relative flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl glass flex items-center justify-center">
                <Volume2 className="w-4.5 h-4.5 text-teal-300" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.25em] text-slate-400">Equalizer</div>
                <div className="font-display text-lg md:text-xl text-white font-semibold">
                  {current.label} preset
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActivePreset(p.id)}
                  data-testid={`preset-${p.id}`}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                    p.id === activePreset
                      ? "bg-white text-black"
                      : "glass text-slate-300 hover:text-white"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* EQ bars */}
          <div className="relative grid grid-cols-7 gap-3 md:gap-5 h-56 md:h-64 items-end">
            {current.values.map((v, i) => (
              <motion.div
                key={i}
                animate={{ height: `${v * 100}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
                className="relative w-full rounded-xl bg-gradient-to-t from-pink-500/70 via-purple-500 to-teal-300"
                style={{ minHeight: "20px" }}
              >
                <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-[10px] text-slate-500 font-mono">
                  {bandLabels[i]}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 pt-6 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-slate-500 font-mono">— ∞  ▌▌▌▌▌▌▌▌▌▌▌▌▌▌  + 12 dB</div>
            <div className="flex items-center gap-3">
              <span className="flex items-end gap-0.5 h-7">
                {[0.5, 0.8, 0.4, 0.95, 0.65, 0.85, 0.5, 0.7, 0.5].map((h, i) => (
                  <span
                    key={i}
                    className="eq-bar w-0.5 rounded-full bg-gradient-to-t from-teal-400 to-purple-400"
                    style={{ height: `${h * 100}%`, animationDelay: `${i * 0.1}s` }}
                  />
                ))}
              </span>
              <span className="text-xs text-slate-400 font-medium">High-fidelity playback</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AudioExperience;
