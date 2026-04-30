"use client";
import { cn } from "@/lib/utils";
import { IconMenu2, IconX } from "@tabler/icons-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import Link from "next/link";
import React, { useRef, useState } from "react";
import { Logo } from "./logo";

interface NavbarProps {
  navItems: {
    name: string;
    link: string;
  }[];
  visible: boolean;
}

export const Navbar = () => {
  const navItems = [
    { name: "Work", link: "/#work" },
    { name: "Watch", link: "/#watch" },
    { name: "About", link: "/#about" },
  ];

  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const [visible, setVisible] = useState<boolean>(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 100);
  });

  return (
    <motion.div ref={ref} className="w-full fixed top-2 inset-x-0 z-50">
      <DesktopNav visible={visible} navItems={navItems} />
      <MobileNav visible={visible} navItems={navItems} />
    </motion.div>
  );
};

const DesktopNav = ({ navItems, visible }: NavbarProps) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <motion.div
      onMouseLeave={() => setHoveredIndex(null)}
      animate={{
        backdropFilter: "blur(16px)",
        background: visible ? "rgba(0,0,0,0.8)" : "rgba(0,0,0,0.3)",
        width: visible ? "36%" : "70%",
        height: visible ? "44px" : "60px",
        y: visible ? 8 : 0,
      }}
      initial={{ width: "70%", height: "60px", background: "rgba(0,0,0,0.3)" }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className="hidden lg:flex flex-row self-center items-center justify-between py-2 mx-auto px-6 rounded-full relative z-[60] border border-white/10"
    >
      <Logo />
      <motion.div
        className="lg:flex flex-row flex-1 items-center justify-center space-x-1 text-sm"
        animate={{ scale: visible ? 0.9 : 1, justifyContent: visible ? "flex-end" : "center" }}
      >
        {navItems.map((navItem, idx) => (
          <motion.div
            key={`nav-item-${idx}`}
            onHoverStart={() => setHoveredIndex(idx)}
            className="relative"
          >
            <Link
              className="font-medium tracking-wide text-white/80 hover:text-white relative px-3 py-1.5 transition-colors text-sm"
              href={navItem.link}
            >
              <span className="relative z-10">{navItem.name}</span>
              {hoveredIndex === idx && (
                <motion.div
                  layoutId="menu-hover"
                  className="absolute inset-0 rounded-full bg-white/10"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1.1 }}
                  exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                  transition={{ type: "spring", bounce: 0.4, duration: 0.4 }}
                />
              )}
            </Link>
          </motion.div>
        ))}
      </motion.div>
      <AnimatePresence mode="popLayout" initial={false}>
        {!visible && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, transition: { type: "spring", stiffness: 400, damping: 25 } }}
            exit={{ scale: 0.8, opacity: 0, transition: { duration: 0.2 } }}
          >
            <Link
              href="https://youtu.be/TjOXqTdv85E"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:block font-medium tracking-widest text-xs px-4 py-1.5 rounded-full border border-[#D4A827]/60 text-[#D4A827] hover:bg-[#D4A827] hover:text-black transition-all duration-200"
            >
              WATCH
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const MobileNav = ({ navItems, visible }: NavbarProps) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <motion.div
        animate={{
          backdropFilter: "blur(16px)",
          background: visible ? "rgba(0,0,0,0.8)" : "rgba(0,0,0,0.4)",
          width: visible ? "80%" : "90%",
          y: visible ? 0 : 8,
          padding: "8px 16px",
        }}
        initial={{ width: "80%", background: "rgba(0,0,0,0.4)" }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className={cn(
          "flex relative flex-col lg:hidden w-full justify-between items-center max-w-[calc(100vw-2rem)] mx-auto z-50 border border-white/20 rounded-full"
        )}
      >
        <div className="flex flex-row justify-between items-center w-full">
          <Logo />
          {open ? (
            <IconX className="text-white/80" onClick={() => setOpen(!open)} />
          ) : (
            <IconMenu2 className="text-white/80" onClick={() => setOpen(!open)} />
          )}
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="flex rounded-3xl absolute top-16 bg-black/90 backdrop-blur-xl inset-x-0 z-50 flex-col items-start justify-start gap-4 w-full px-6 py-8"
            >
              {navItems.map((navItem, idx) => (
                <Link
                  key={`link-${idx}`}
                  href={navItem.link}
                  onClick={() => setOpen(false)}
                  className="font-medium tracking-widest text-sm text-white/80 hover:text-white transition-colors"
                >
                  {navItem.name}
                </Link>
              ))}
              <Link
                href="https://youtu.be/TjOXqTdv85E"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium tracking-widest text-sm mt-2"
                style={{ color: "#D4A827" }}
                onClick={() => setOpen(false)}
              >
                WATCH NOW →
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
};
