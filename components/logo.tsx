"use client";
import Link from "next/link";

export const Logo = () => {
  return (
    <Link
      href="/"
      className="flex items-center gap-0 shrink-0 relative z-20"
    >
      <span className="font-bold text-sm tracking-widest text-white">DAY</span>
      <span className="font-bold text-sm tracking-widest ml-1.5" style={{ color: "#D4A827" }}>
        ONE
      </span>
    </Link>
  );
};
