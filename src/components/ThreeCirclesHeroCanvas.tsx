"use client";

import { motion } from "framer-motion";

export default function ThreeCirclesHeroCanvas() {
  return (
    <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center pointer-events-none select-none">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-radial from-[#f7d6d0]/40 via-[#ffe479]/10 to-transparent rounded-full blur-3xl -z-10" />

      {/* Circle 1 - Outer Ring */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.02, 1],
        }}
        transition={{
          rotate: { duration: 32, repeat: Infinity, ease: "linear" },
          scale: { duration: 8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute w-[90%] h-[90%] rounded-full border border-dashed border-[#d87d7d]/35 flex items-center justify-center"
      >
        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#ffe479] shadow-[0_0_12px_#ffe479] border border-white" />
      </motion.div>

      {/* Circle 2 - Middle Orbital */}
      <motion.div
        animate={{
          rotate: -360,
          scale: [1, 0.98, 1],
        }}
        transition={{
          rotate: { duration: 24, repeat: Infinity, ease: "linear" },
          scale: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute w-[68%] h-[68%] rounded-full border border-[#d87d7d]/40 flex items-center justify-center shadow-[inset_0_0_30px_rgba(247,214,208,0.25)]"
      >
        <span className="absolute -bottom-1.5 right-1/4 w-3 h-3 rounded-full bg-[#f7d6d0] shadow-[0_0_10px_#f7d6d0] border border-[#d87d7d]/50" />
      </motion.div>

      {/* Circle 3 - Inner Core */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.05, 1],
        }}
        transition={{
          rotate: { duration: 16, repeat: Infinity, ease: "linear" },
          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute w-[44%] h-[44%] rounded-full border border-[#d87d7d]/50 flex items-center justify-center backdrop-blur-sm bg-white/40"
      >
        {/* Pulsing center point */}
        <motion.div
          animate={{
            scale: [1, 1.35, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="w-4 h-4 rounded-full bg-[#d87d7d] shadow-[0_0_20px_rgba(216,125,125,0.7)] border border-white"
        />
      </motion.div>

      {/* Subtle intersecting axis lines */}
      <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-[#d87d7d]/20 to-transparent" />
      <div className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-[#d87d7d]/20 to-transparent" />
    </div>
  );
}
