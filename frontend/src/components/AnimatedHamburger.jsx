import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * Premium hamburger ↔ X button with:
 *  - 3-bar morph (top + bottom rotate ±45°, middle fades & scales out)
 *  - Spring transitions (Apple-like cubic-bezier feel)
 *  - 3D rotateY flip during transition
 *  - Hover scale 1.05
 *  - Magnetic effect (cursor follows up to ±5px)
 *  - Glassmorphism background with subtle shadow
 */
const SPRING = { type: "spring", stiffness: 380, damping: 22, mass: 0.7 };
const EASE = [0.34, 1.56, 0.64, 1]; // Apple-like overshoot

const AnimatedHamburger = ({
  open,
  onToggle,
  className = "",
  ariaLabel = "Toggle menu",
  testId = "animated-hamburger",
}) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18 });
  const sy = useSpring(y, { stiffness: 250, damping: 18 });

  // 3D tilt while transitioning between states
  const rotateY = useTransform(sx, [-5, 5], [-8, 8]);
  const rotateX = useTransform(sy, [-5, 5], [6, -6]);

  const [hovering, setHovering] = useState(false);

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const max = 5;
    const len = Math.sqrt(dx * dx + dy * dy);
    const factor = len > 0 ? Math.min(max, len * 0.25) / len : 0;
    x.set(dx * factor);
    y.set(dy * factor);
  };

  const handleLeave = () => {
    setHovering(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      data-testid={testId}
      aria-label={ariaLabel}
      aria-expanded={open}
      onClick={onToggle}
      onMouseEnter={() => setHovering(true)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.94 }}
      animate={{ scale: hovering ? 1.05 : 1 }}
      transition={SPRING}
      style={{
        x: sx,
        y: sy,
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
        perspective: 600,
      }}
      className={`relative flex items-center justify-center w-11 h-11 md:w-12 md:h-12 rounded-2xl border border-white/10 glass overflow-hidden ${className}`}
    >
      {/* Dynamic micro-shadow that intensifies during transition */}
      <motion.span
        aria-hidden
        animate={{
          opacity: open ? 0.7 : 0.4,
          scale: hovering ? 1.1 : 1,
        }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none absolute -inset-1 rounded-2xl blur-xl"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(167,139,250,0.35), rgba(94,234,212,0.15) 60%, transparent 80%)",
        }}
      />

      {/* Bars container — uses 3D for the flip feel */}
      <span
        className="relative flex flex-col items-center justify-center gap-[5px] w-5 md:w-6"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Top bar */}
        <motion.span
          aria-hidden
          animate={{
            rotate: open ? 45 : 0,
            y: open ? 7 : 0,
            backgroundColor: open ? "#A78BFA" : "#F8FAFC",
          }}
          transition={{ ...SPRING, ease: EASE }}
          className="block h-[2px] w-full rounded-full origin-center"
          style={{ boxShadow: "0 0 8px rgba(167,139,250,0.4)" }}
        />
        {/* Middle bar */}
        <motion.span
          aria-hidden
          animate={{
            opacity: open ? 0 : 1,
            scaleX: open ? 0 : 1,
          }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="block h-[2px] w-full rounded-full origin-center"
          style={{
            backgroundColor: "#F8FAFC",
            boxShadow: "0 0 8px rgba(94,234,212,0.35)",
          }}
        />
        {/* Bottom bar */}
        <motion.span
          aria-hidden
          animate={{
            rotate: open ? -45 : 0,
            y: open ? -7 : 0,
            backgroundColor: open ? "#A78BFA" : "#F8FAFC",
          }}
          transition={{ ...SPRING, ease: EASE }}
          className="block h-[2px] w-full rounded-full origin-center"
          style={{ boxShadow: "0 0 8px rgba(167,139,250,0.4)" }}
        />
      </span>
    </motion.button>
  );
};

export default AnimatedHamburger;
