"use client";
import React from "react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

export function SpotlightLogoCloud() {
  return (
    <section id="work" className="w-full max-w-7xl mx-auto py-24 px-4 md:px-8">
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12 flex items-center gap-4"
      >
        <div className="h-px w-8 bg-[#D4A827]" />
        <span className="font-medium tracking-widest text-[#D4A827] text-sm">WORK</span>
      </motion.div>

      {/* Grid: documentary (large) + interview (text card) */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-stretch">

        {/* Documentary — large card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-3 group relative overflow-hidden bg-neutral-950"
          style={{ minHeight: "480px" }}
        >
          <Image
            src="/images/humanoids.jpg"
            alt="Humanoid — A Day One Documentary"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.1) 100%)",
            }}
          />
          {/* Badge */}
          <div className="absolute top-5 left-5 font-medium tracking-[0.15em] text-xs text-[#D4A827] border border-[#D4A827]/50 px-3 py-1">
            DOCUMENTARY
          </div>
          {/* Text */}
          <div className="absolute bottom-0 left-0 right-0 p-7">
            <h2
              className="font-semibold text-white leading-tight tracking-tight mb-2"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}
            >
              Humanoid
            </h2>
            <p className="font-medium tracking-widest text-white/40 text-xs mb-5">
              DOCUMENTARY · 2025
            </p>
            <Link
              href="https://youtu.be/TjOXqTdv85E"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium tracking-widest text-sm text-[#D4A827] border-b border-[#D4A827]/40 pb-0.5 hover:border-[#D4A827] transition-colors"
            >
              WATCH NOW →
            </Link>
          </div>
        </motion.div>

        {/* Jane Street Interview — text card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-2 group relative bg-neutral-950 border border-white/5 hover:border-[#D4A827]/30 transition-colors duration-500 flex flex-col justify-between p-7"
          style={{ minHeight: "480px" }}
        >
          {/* Badge */}
          <div className="font-medium tracking-[0.15em] text-xs text-[#D4A827] border border-[#D4A827]/50 px-3 py-1 self-start mb-auto">
            INTERVIEW
          </div>

          {/* Big editorial title */}
          <div className="mt-auto">
            <h2
              className="font-semibold text-white leading-tight tracking-tight mb-3"
              style={{ fontSize: "clamp(2.2rem, 3.5vw, 4rem)" }}
            >
              Jane Street
            </h2>
            <div className="h-px w-10 bg-[#D4A827]/60 mb-4 group-hover:w-full transition-all duration-700" />
            <p className="font-medium tracking-widest text-white/40 text-xs mb-6">
              AN INTERVIEW
            </p>
            <Link
              href="#"
              className="inline-flex items-center gap-2 font-medium tracking-widest text-sm text-[#D4A827] border-b border-[#D4A827]/40 pb-0.5 hover:border-[#D4A827] transition-colors"
            >
              WATCH →
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
