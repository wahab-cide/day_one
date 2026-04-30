"use client";
import React from "react";
import { motion } from "motion/react";

const films = [
  {
    title: "When\nGeniuses\nFall",
    subtitle: "Delve: FTX & The Psychology of Founder Fraud",
    description:
      "A documentary about genius, hubris, and the collapse of one of the most audacious frauds in tech history.",
    tag: "DOCUMENTARY",
  },
  {
    title: "Wired for\nthe Easy\nAnswer",
    subtitle: "",
    description:
      "An exploration of how the architecture of modern technology shapes the way we think, decide, and understand the world.",
    tag: "DOCUMENTARY",
  },
];

export function Features() {
  return (
    <section id="watch" className="w-full max-w-7xl mx-auto py-24 px-4 md:px-8">
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12 flex items-center gap-4"
      >
        <div className="h-px w-8 bg-white/30" />
        <span className="font-medium tracking-widest text-white/40 text-sm">IN DEVELOPMENT</span>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {films.map((film, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: idx * 0.15 }}
            className="group relative bg-neutral-950 border border-white/5 hover:border-white/15 transition-colors duration-500 p-8 flex flex-col justify-between"
            style={{ minHeight: "380px" }}
          >
            {/* Coming soon badge */}
            <div className="flex items-center justify-between mb-auto">
              <span className="font-medium tracking-[0.15em] text-xs text-white/30 border border-white/10 px-3 py-1">
                {film.tag}
              </span>
              <span className="font-medium tracking-widest text-xs text-white/20">
                COMING SOON
              </span>
            </div>

            {/* Title */}
            <div className="mt-12">
              <h3
                className="font-semibold text-white leading-tight tracking-tight mb-4 whitespace-pre-line"
                style={{ fontSize: "clamp(1.8rem, 3vw, 2.75rem)" }}
              >
                {film.title}
              </h3>
              {film.subtitle && (
                <p className="text-[#D4A827]/60 text-sm mb-4 leading-snug">
                  {film.subtitle}
                </p>
              )}
              <div className="h-px w-8 bg-white/20 mb-4 group-hover:w-16 transition-all duration-500" />
              <p className="text-white/35 text-sm leading-relaxed max-w-sm">
                {film.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
