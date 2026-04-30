"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export function Hero() {
  const parentRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;
  const { scrollY } = useScroll({ target: parentRef });
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const translateY = useTransform(scrollY, [0, 300], [0, -40]);

  return (
    <div
      ref={parentRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black px-6"
    >
      <motion.div
        style={{ y: translateY, opacity }}
        className="relative z-20 flex flex-col items-center text-center max-w-4xl mx-auto"
      >
        {/* Eyebrow label */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-medium tracking-[0.25em] text-[#D4A827] text-xs mb-10"
        >
          DAY ONE
        </motion.p>

        {/* Main headline — mixed case, restrained size */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white font-semibold leading-[1.05] tracking-tight"
          style={{ fontSize: "clamp(2.4rem, 6vw, 5.5rem)" }}
        >
          The biggest stories
          <br />
          are now{" "}
          <span style={{ color: "#D4A827" }}>in tech.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="w-10 h-px bg-[#D4A827]/60 mt-8 mb-7"
        />

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="text-white/40 text-sm md:text-base leading-relaxed max-w-md"
        >
          Documentaries, films, and podcasts about the people building the future.
        </motion.p>

        <motion.a
          href="https://youtu.be/TjOXqTdv85E"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-10 font-medium tracking-widest text-xs px-8 py-3 border border-[#D4A827]/50 text-[#D4A827] hover:bg-[#D4A827] hover:text-black transition-all duration-300"
        >
          WATCH NOW
        </motion.a>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent mx-auto"
        />
      </motion.div>
    </div>
  );
}
