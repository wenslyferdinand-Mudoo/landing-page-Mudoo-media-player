import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { BarChart3, Waves, RotateCcw, Power } from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";

/**
 * Replicates the Mudoo in-app Equalizer visual language:
 *  - Preset pills row (Custom · Normal · Pop · Rock · Jazz · Hip-Hop)
 *  - Smooth cyan EQ curve graph
 *  - 5 vertical band sliders with colored dB pills and colored knobs
 *  - Bands: 60Hz, 230Hz, 910Hz, 3.6kHz, 14kHz
 *  - Palette per band: purple, cyan, green, orange, magenta
 */

// dB values per preset, keyed to the 5 bands
const PRESETS = [
  { id: "custom", label: "Custom", values: [2, 1, 0, 1, 2] },
  { id: "normal", label: "Normal", values: [0, 0, 0, 0, 0] },
  { id: "pop", label: "Pop", values: [-1, 2, 4, 2, -1] },
  { id: "rock", label: "Rock", values: [5, 3, -1, 3, 5] },
  { id: "jazz", label: "Jazz", values: [3, 2, -1, 2, 4] },
  { id: "hiphop", label: "Hip-Hop", values: [6, 4, 1, 2, 3] },
];

const BANDS = [
  { hz: "60Hz", color: "#A78BFA", glow: "rgba(167, 139, 250, 0.5)" },  // purple
  { hz: "230Hz", color: "#22D3EE", glow: "rgba(34, 211, 238, 0.5)" },   // cyan
  { hz: "910Hz", color: "#34D399", glow: "rgba(52, 211, 153, 0.5)" },   // green
  { hz: "3.6kHz", color: "#FB923C", glow: "rgba(251, 146, 60, 0.5)" }, // orange
  { hz: "14kHz", color: "#E879F9", glow: "rgba(232, 121, 249, 0.5)" }, // magenta
];

// Convert dB (-8..+8) to vertical percentage (0..100, center = 50)
const dbToPct = (db) => Math.max(0, Math.min(100, 50 + (db / 8) * 45));

// Build a smooth SVG path (Catmull-Rom-ish) through 5 points
const smoothPath = (points) => {
  if (points.length < 2) return "";
  let d = `M ${points[0].x},${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`;
  }
  return d;
};

const AudioExperience = () => {
  const { t } = useI18n();
  const [activePreset, setActivePreset] = useState("rock");
  const [enabled, setEnabled] = useState(true);

  const current = PRESETS.find((p) => p.id === activePreset) || PRESETS[0];

  // Curve points in SVG coordinates (viewBox 500 x 120)
  const curvePoints = useMemo(() => {
    const w = 500;
    const h = 120;
    const pad = 20;
    const step = (w - pad * 2) / (current.values.length - 1);
    return current.values.map((db, i) => ({
      x: pad + i * step,
      // invert Y: higher dB → smaller y
      y: h - 10 - ((dbToPct(db) / 100) * (h - 20)),
    }));
  }, [current]);

  const curveD = smoothPath(curvePoints);
  const areaD = `${curveD} L ${curvePoints[curvePoints.length - 1].x},120 L ${curvePoints[0].x},120 Z`;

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

      <div className="relative max-w-6xl mx-auto px-6 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 text-[11px] md:text-xs font-bold uppercase tracking-[0.25em] text-cyan-300"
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

        {/* Mudoo-style EQ console */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          data-testid="audio-console"
          className="relative rounded-[28px] p-6 md:p-9 overflow-hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,10,14,0.85) 0%, rgba(5,6,12,0.92) 100%)",
            border: "1px solid rgba(255,255,255,0.06)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.04), 0 30px 80px -20px rgba(34,211,238,0.15), 0 40px 100px -30px rgba(167,139,250,0.2)",
          }}
        >
          <div className="absolute -top-32 -left-20 w-72 h-72 rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="absolute -bottom-32 -right-20 w-80 h-80 rounded-full bg-purple-500/15 blur-3xl" />

          {/* Header: title + power toggle + reset */}
          <div className="relative flex items-center justify-between mb-6 md:mb-8">
            <div className="flex items-center gap-3">
              <div className="relative">
                <span className="block w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.9)]" />
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-semibold text-white tracking-tight">
                Equalizer
              </h3>
            </div>
            <div className="flex items-center gap-2">
              {/* Power toggle */}
              <button
                onClick={() => setEnabled((v) => !v)}
                data-testid="eq-power-toggle"
                className={`relative w-14 h-8 rounded-full transition-all ${
                  enabled
                    ? "bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_24px_rgba(34,211,238,0.55)]"
                    : "bg-slate-700/80"
                }`}
                aria-label="Toggle equalizer"
              >
                <span
                  className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-md transition-all ${
                    enabled ? "left-7" : "left-1"
                  }`}
                />
              </button>
              <button
                onClick={() => setActivePreset("normal")}
                data-testid="eq-reset-btn"
                aria-label="Reset EQ"
                className="w-9 h-9 rounded-full glass flex items-center justify-center text-cyan-300 hover:text-white transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Preset pills */}
          <div className="relative -mx-2 px-2 overflow-x-auto no-scrollbar pb-1 mb-6 md:mb-8">
            <div className="flex items-center gap-2.5 min-w-max">
              {PRESETS.map((p) => {
                const active = p.id === activePreset;
                return (
                  <button
                    key={p.id}
                    onClick={() => setActivePreset(p.id)}
                    data-testid={`preset-${p.id}`}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all border ${
                      active
                        ? "text-white border-transparent"
                        : "text-slate-400 border-white/10 hover:text-white hover:border-white/20"
                    }`}
                    style={
                      active
                        ? {
                            background:
                              "linear-gradient(90deg, #A78BFA 0%, #22D3EE 100%)",
                            boxShadow:
                              "0 0 24px -4px rgba(34,211,238,0.6), 0 0 18px -4px rgba(167,139,250,0.55)",
                          }
                        : undefined
                    }
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Curve graph */}
          <div
            className="relative rounded-2xl p-3 md:p-4 mb-8 overflow-hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(34,211,238,0.08) 0%, rgba(34,211,238,0.02) 100%)",
              border: "1px solid rgba(34,211,238,0.18)",
            }}
            data-testid="eq-curve"
          >
            <svg
              viewBox="0 0 500 120"
              preserveAspectRatio="none"
              className="w-full h-24 md:h-28"
            >
              <defs>
                <linearGradient id="curveArea" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
                </linearGradient>
                <filter id="curveGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Baseline 0 dB */}
              <line
                x1="20"
                y1="60"
                x2="480"
                y2="60"
                stroke="rgba(255,255,255,0.05)"
                strokeDasharray="3 5"
              />

              {/* Area under curve */}
              <motion.path
                d={areaD}
                fill="url(#curveArea)"
                initial={false}
                animate={{ d: areaD }}
                transition={{ type: "spring", stiffness: 80, damping: 18 }}
              />

              {/* Curve line */}
              <motion.path
                d={curveD}
                fill="none"
                stroke="#22D3EE"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#curveGlow)"
                initial={false}
                animate={{ d: curveD }}
                transition={{ type: "spring", stiffness: 80, damping: 18 }}
              />

              {/* Nodes at each band */}
              {curvePoints.map((p, i) => (
                <g key={i}>
                  <motion.circle
                    cx={p.x}
                    cy={p.y}
                    r="5"
                    fill="#22D3EE"
                    initial={false}
                    animate={{ cx: p.x, cy: p.y }}
                    transition={{ type: "spring", stiffness: 80, damping: 18 }}
                  />
                  <motion.circle
                    cx={p.x}
                    cy={p.y}
                    r="10"
                    fill="#22D3EE"
                    fillOpacity="0.25"
                    initial={false}
                    animate={{ cx: p.x, cy: p.y }}
                    transition={{ type: "spring", stiffness: 80, damping: 18 }}
                  />
                </g>
              ))}
            </svg>
          </div>

          {/* Vertical band sliders */}
          <div
            className="relative rounded-2xl p-5 md:p-6"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.01) 100%)",
              border: "1px solid rgba(255,255,255,0.05)",
            }}
            data-testid="eq-bands"
          >
            <div className="grid grid-cols-5 gap-3 md:gap-6">
              {BANDS.map((band, i) => {
                const db = current.values[i];
                const pct = dbToPct(db);
                const sign = db > 0 ? "+" : "";
                return (
                  <div
                    key={band.hz}
                    className="flex flex-col items-center gap-3"
                    data-testid={`band-${band.hz}`}
                  >
                    {/* dB pill */}
                    <motion.div
                      key={`${activePreset}-${i}`}
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3, delay: i * 0.04 }}
                      className="px-3 py-1 rounded-full text-xs md:text-sm font-semibold font-mono"
                      style={{
                        color: band.color,
                        background: `${band.glow}`,
                        border: `1px solid ${band.color}40`,
                        boxShadow: `0 0 18px -6px ${band.glow}`,
                        backdropFilter: "blur(8px)",
                      }}
                    >
                      {sign}
                      {db.toFixed(1)}dB
                    </motion.div>

                    {/* Vertical slider track */}
                    <div className="relative h-40 md:h-48 w-full flex justify-center">
                      {/* track */}
                      <div className="absolute top-0 bottom-0 w-0.5 bg-white/10 rounded-full" />
                      {/* colored filled portion from center to knob */}
                      <motion.div
                        className="absolute w-[3px] rounded-full"
                        initial={false}
                        animate={{
                          top: `${Math.min(50, 100 - pct)}%`,
                          height: `${Math.abs(pct - 50)}%`,
                        }}
                        transition={{ type: "spring", stiffness: 80, damping: 18 }}
                        style={{
                          background: `linear-gradient(180deg, ${band.color} 0%, ${band.color}70 100%)`,
                          boxShadow: `0 0 14px ${band.glow}`,
                        }}
                      />
                      {/* knob */}
                      <motion.div
                        className="absolute w-5 h-5 rounded-full"
                        initial={false}
                        animate={{ top: `calc(${100 - pct}% - 10px)` }}
                        transition={{ type: "spring", stiffness: 80, damping: 18 }}
                        style={{
                          background: band.color,
                          boxShadow: `0 0 0 4px ${band.color}22, 0 0 22px ${band.glow}`,
                        }}
                      />
                    </div>

                    {/* frequency label */}
                    <span className="text-[11px] md:text-xs text-slate-500 font-mono tracking-wider">
                      {band.hz}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer meta */}
          <div className="mt-7 pt-5 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <BarChart3 className="w-3.5 h-3.5 text-cyan-300" />
              <span className="font-mono">
                Preset: <span className="text-white">{current.label}</span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-end gap-0.5 h-6">
                {[0.5, 0.8, 0.4, 0.95, 0.65, 0.85, 0.5, 0.7, 0.5].map((h, i) => (
                  <span
                    key={i}
                    className="eq-bar w-0.5 rounded-full bg-gradient-to-t from-cyan-400 to-purple-400"
                    style={{ height: `${h * 100}%`, animationDelay: `${i * 0.1}s` }}
                  />
                ))}
              </span>
              <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
                <Power className={`w-3.5 h-3.5 ${enabled ? "text-cyan-300" : "text-slate-500"}`} />
                High-fidelity playback
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AudioExperience;
