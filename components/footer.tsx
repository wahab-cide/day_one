import Link from "next/link";
import React from "react";
import { Logo } from "./logo";
import {
  IconBrandYoutube,
  IconBrandInstagram,
  IconBrandX,
  IconBrandLinkedin,
} from "@tabler/icons-react";

export function Footer() {
const socials = [
    { title: "YouTube", href: "https://youtu.be/TjOXqTdv85E", icon: IconBrandYoutube },
    { title: "Instagram", href: "https://instagram.com/outhills.studio", icon: IconBrandInstagram },
    { title: "X", href: "https://x.com/___wahab____", icon: IconBrandX },
    { title: "LinkedIn", href: "https://www.linkedin.com/company/studio-275/", icon: IconBrandLinkedin },
  ];

  return (
    <div className="relative border-t border-white/[0.06] px-8 py-16 bg-black w-full overflow-hidden mx-auto max-w-7xl">
      <div className="flex flex-col md:flex-row justify-between items-start gap-10">
        {/* Brand */}
        <div>
          <Logo />
          <p className="font-medium tracking-widest text-white/25 text-xs mt-4 max-w-xs">
            THE BIGGEST STORIES ARE NOW IN TECH.
          </p>
          <div className="flex gap-3 mt-6">
            {socials.map((social, idx) => (
              <Link
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center border border-white/10 hover:border-[#D4A827]/50 hover:text-[#D4A827] text-white/40 transition-all duration-200"
              >
                <social.icon strokeWidth={1.5} width={14} height={14} />
              </Link>
            ))}
          </div>
        </div>

      </div>

      <div className="mt-16 pt-6 border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-medium tracking-widest text-white/20 text-xs">
          © {new Date().getFullYear()} DAY ONE. ALL RIGHTS RESERVED.
        </p>
        <p className="font-medium tracking-widest text-white/15 text-xs">
          MADE WITH INTENTION.
        </p>
      </div>
    </div>
  );
}
