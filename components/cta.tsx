"use client";
import React, { useEffect } from "react";
import { motion, useAnimation, useInView } from "motion/react";
import { IconBrandYoutube, IconBrandInstagram, IconBrandX, IconBrandLinkedin } from "@tabler/icons-react";

const BackgroundGrid = () => {
  const controls = useAnimation();
  const ref = React.useRef(null);
  const inView = useInView(ref, { amount: 0.3, once: true });

  useEffect(() => {
    if (inView) controls.start({ opacity: 1, scale: 1, transition: { duration: 1 } });
  }, [controls, inView]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={controls}
        className="absolute w-full h-full"
        style={{
          background: `radial-gradient(circle at center, rgba(212,168,39,0.06) 0%, rgba(20,20,20,0.4) 50%, rgba(0,0,0,0) 70%)`,
        }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(212,168,39,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(212,168,39,0.2) 1px, transparent 1px)`,
            backgroundSize: "120px 120px",
          }}
        />
      </motion.div>
    </div>
  );
};

const socials = [
  { label: "YouTube", href: "https://youtu.be/TjOXqTdv85E", icon: IconBrandYoutube },
  { label: "Instagram", href: "https://instagram.com/outhills.studio", icon: IconBrandInstagram },
  { label: "X", href: "https://x.com/___wahab____", icon: IconBrandX },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/studio-275/", icon: IconBrandLinkedin },
];

export default function CTA() {
  const controls = useAnimation();
  const ref = React.useRef(null);
  const inView = useInView(ref, { amount: 0.3, once: true });

  useEffect(() => {
    if (inView) controls.start({ opacity: 1, y: 0, transition: { duration: 0.8 } });
  }, [controls, inView]);

  return (
    <div className="bg-black w-full max-w-7xl mx-auto min-h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <BackgroundGrid />

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={controls}
        className="w-full max-w-3xl mx-auto text-center py-16 md:py-24 relative z-10"
      >
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-8 bg-[#D4A827]" />
          <span className="font-medium tracking-widest text-[#D4A827] text-sm">STAY INFORMED</span>
          <div className="h-px w-8 bg-[#D4A827]" />
        </div>

        <h2
          className="font-semibold text-white leading-tight tracking-tight mb-6"
          style={{ fontSize: "clamp(2.4rem, 5vw, 4.5rem)" }}
        >
          Be the first to know.
        </h2>

        <p className="text-white/40 text-sm md:text-base mb-10 max-w-md mx-auto leading-relaxed">
          New films, interviews, and stories as they happen.
        </p>

        <div className="flex flex-wrap gap-8 justify-center relative z-10">
          {socials.map((s, idx) => (
            <motion.a
              key={idx}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="flex items-center gap-2 text-white/40 hover:text-[#D4A827] transition-colors duration-200 group"
            >
              <s.icon size={14} className="shrink-0" />
              <span className="text-sm underline underline-offset-4 decoration-white/20 group-hover:decoration-[#D4A827]/50 transition-colors">
                {s.label}
              </span>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
