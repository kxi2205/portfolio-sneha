"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Interests", href: "#interests" },
  { name: "Skills", href: "#skills" },
  { name: "Soft Skills", href: "#approach" },
  { name: "Projects", href: "#projects" },
  { name: "Resume", href: "#resume" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      {/* MAIN BAR */}
      <div className="relative border-b border-t border-[#C2A96A]/40 bg-[#061B16]/85 backdrop-blur-sm">

        {/* faint ornamental lines */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute inset-x-0 top-1/2 h-[1px] bg-[#C2A96A]/20" />
        </div>

        <div className="flex items-center justify-between px-6 md:px-12 py-4">

          {/* LEFT EMBLEM */}
          <div className="flex items-center gap-4">
            <div className="relative h-10 w-10 flex items-center justify-center border border-[#C2A96A]/40">
              <div className="absolute inset-1 border border-[#C2A96A]/20 rotate-45" />
              <div className="w-2 h-2 bg-[#C2A96A]" />
            </div>
          </div>

          {/* CENTER NAV */}
          <div className="flex items-center gap-8 md:gap-10">
            {navItems.map((item, i) => (
              <div key={item.name} className="flex items-center gap-6">
                <Link
                  href={item.href}
                  className="text-[10px] tracking-[0.35em] uppercase text-[#C2A96A]/70 hover:text-[#C2A96A] transition"
                >
                  {item.name}
                </Link>

                {/* tiny diamond separator */}
                {i !== navItems.length - 1 && (
                  <div className="w-[4px] h-[4px] rotate-45 bg-[#C2A96A]/40" />
                )}
              </div>
            ))}
          </div>

         {/* RIGHT GREEN FADE (BACKGROUND EFFECT, NOT OBJECT) */}
<div className="pointer-events-none absolute right-0 top-0 h-full w-[260px]">
  <div className="absolute inset-0 bg-gradient-to-l from-[rgba(34,197,94,0.25)] via-[rgba(34,197,94,0.12)] to-transparent blur-[40px]" />
  <div className="absolute inset-0 bg-gradient-to-l from-[rgba(34,197,94,0.15)] to-transparent" />
</div>

        </div>

        {/* bottom thin line detail */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C2A96A]/50 to-transparent" />
      </div>
    </motion.nav>
  );
}