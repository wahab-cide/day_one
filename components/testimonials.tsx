"use client";
import React from "react";
import { motion } from "motion/react";

export function Testimonials() {
  return (
    <section id="about" className="w-full max-w-7xl mx-auto py-24 px-4 md:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left — label + statement */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-8 bg-[#D4A827]" />
            <span className="font-medium tracking-widest text-[#D4A827] text-sm">ABOUT DAY ONE</span>
          </div>

          <h2
            className="font-semibold text-white leading-tight tracking-tight mb-6"
            style={{ fontSize: "clamp(2.2rem, 4.5vw, 4.5rem)" }}
          >
            The biggest stories
            <br />
            of our time are
            <br />
            being written{" "}
            <span style={{ color: "#D4A827" }}>in tech.</span>
          </h2>
        </motion.div>

        {/* Right — description */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col gap-6"
        >
          <p className="text-white/60 text-base leading-relaxed">
            Day One is a media company built on a single belief: the defining stories of this generation aren&apos;t unfolding in politics or sport — they&apos;re happening in technology.
          </p>
          <p className="text-white/60 text-base leading-relaxed">
            We make documentaries, conduct interviews, and produce podcasts about the founders, researchers, and builders shaping the future. We tell these stories with the craft and seriousness they deserve.
          </p>

          <div className="pt-4 border-t border-white/10">
            <div className="grid grid-cols-3 gap-6">
              {[
                { num: "1", label: "DOCUMENTARY\nRELEASED" },
                { num: "2+", label: "IN\nDEVELOPMENT" },
                { num: "∞", label: "STORIES\nTO TELL" },
              ].map((stat, idx) => (
                <div key={idx}>
                  <p
                    className="font-bold text-white leading-none mb-1"
                    style={{ fontSize: "2.5rem" }}
                  >
                    {stat.num}
                  </p>
                  <p className="font-medium tracking-widest text-white/30 text-xs whitespace-pre-line">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
