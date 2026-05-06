import React from "react";
import { motion } from "framer-motion";

/**
 * Realistic phone bezel wrapping a screenshot.
 */
const PhoneMockup = ({ src, alt = "Mudoo screen", className = "", tilt = false, testId }) => {
  return (
    <motion.div
      data-testid={testId}
      className={`phone-bezel relative inline-block ${className}`}
      style={tilt ? { transform: "perspective(1400px) rotateY(-12deg) rotateX(4deg)" } : undefined}
      whileHover={tilt ? { rotateY: -6, rotateX: 2, scale: 1.02 } : { scale: 1.01 }}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
    >
      <div className="overflow-hidden rounded-[36px] bg-black">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="block w-[260px] md:w-[300px] lg:w-[340px] h-auto select-none pointer-events-none"
          draggable={false}
        />
      </div>
      {/* Notch */}
      <div className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 w-24 h-5 rounded-full bg-black/90 z-10" />
      {/* Side reflection */}
      <div className="pointer-events-none absolute inset-0 rounded-[44px] bg-gradient-to-tr from-white/0 via-white/5 to-white/0" />
    </motion.div>
  );
};

export default PhoneMockup;
