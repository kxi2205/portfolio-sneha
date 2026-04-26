"use client";

import { motion } from "framer-motion";

const navItems = ["About", "Interests", "Skills", "Approach", "Projects", "Resume", "Contact"];

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#061B16] text-[#E8E6E3]">
      {/* Background Tree */}
      <img
        src="/sumeru_big_tree_hero_reference.png"
        alt="Sumeru Akademiya Tree"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Overlays (Reduced opacity for brightness) */}
      <div className="absolute inset-0 bg-[#061B16]/15" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#04120F]/75 via-[#061B16]/40 to-[#061B16]/5" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#061B16]/20 via-transparent to-[#061B16]/50" />

      {/* Ornate Borders (Attached to corners) */}
      <div className="absolute inset-0 border border-[#C2A96A]/30 pointer-events-none" />
      <div className="absolute inset-2 border border-[#C2A96A]/10 pointer-events-none" />



      {/* Corner Flourishes */}
      <div className="absolute left-4 top-4 z-20 h-32 w-32 border-l border-t border-[#C2A96A]/55 pointer-events-none">
        <div className="absolute left-8 top-8 h-20 w-20 rounded-full border border-[#C2A96A]/20" />
        <div className="absolute left-0 top-20 h-px w-24 bg-[#C2A96A]/20" />
        <div className="absolute left-20 top-0 h-24 w-px bg-[#C2A96A]/20" />
      </div>

      <div className="absolute right-4 top-4 z-20 h-32 w-32 border-r border-t border-[#C2A96A]/55 pointer-events-none">
        <div className="absolute right-8 top-8 h-20 w-20 rounded-full border border-[#C2A96A]/20" />
        <div className="absolute right-0 top-20 h-px w-24 bg-[#C2A96A]/20" />
        <div className="absolute right-20 top-0 h-24 w-px bg-[#C2A96A]/20" />
      </div>

      <div className="absolute left-4 bottom-4 z-20 h-28 w-28 border-l border-b border-[#C2A96A]/45 pointer-events-none" />
      <div className="absolute right-4 bottom-4 z-20 h-28 w-28 border-r border-b border-[#C2A96A]/45 pointer-events-none" />

      {/* Vertical Divider (Attached to grid) */}
      <div className="absolute right-[240px] top-0 bottom-0 z-20 hidden lg:block border-l border-[#C2A96A]/20" />

      {/* Hero Content (Compact Grid) */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_0.6fr_240px] min-h-[500px] lg:h-[620px]">
        {/* Left Text Panel */}
        <div className="relative flex items-center px-10 md:px-20 lg:px-28">
          {/* Big Radial Geometry */}
          <div className="absolute left-4 md:left-16 top-1/2 -translate-y-1/2 pointer-events-none opacity-45">
            <svg width="520" height="520" viewBox="0 0 520 520" className="max-w-[82vw]">
              <circle cx="260" cy="260" r="240" fill="none" stroke="#C2A96A" strokeWidth="0.8" opacity="0.6" />
              <circle cx="260" cy="260" r="210" fill="none" stroke="#C2A96A" strokeWidth="0.45" opacity="0.35" />
              <circle cx="260" cy="260" r="175" fill="none" stroke="#C2A96A" strokeWidth="0.35" opacity="0.25" />
              <circle cx="260" cy="260" r="126" fill="none" stroke="#C2A96A" strokeWidth="0.35" opacity="0.2" />
              <line x1="20" y1="260" x2="500" y2="260" stroke="#C2A96A" strokeWidth="0.35" opacity="0.35" />
              <line x1="260" y1="20" x2="260" y2="500" stroke="#C2A96A" strokeWidth="0.35" opacity="0.35" />

              {/* Diamond nodes */}
              <rect x="252" y="12" width="16" height="16" transform="rotate(45 260 20)" fill="none" stroke="#C2A96A" strokeWidth="0.8" />
              <rect x="252" y="492" width="16" height="16" transform="rotate(45 260 500)" fill="none" stroke="#C2A96A" strokeWidth="0.8" />
              <rect x="12" y="252" width="16" height="16" transform="rotate(45 20 260)" fill="none" stroke="#C2A96A" strokeWidth="0.8" />
              <rect x="492" y="252" width="16" height="16" transform="rotate(45 500 260)" fill="none" stroke="#C2A96A" strokeWidth="0.8" />

              <motion.circle
                cx="260"
                cy="260"
                r="224"
                fill="none"
                stroke="#C2A96A"
                strokeWidth="0.5"
                strokeDasharray="3 12"
                animate={{ rotate: 360 }}
                transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "260px 260px" }}
                opacity="0.55"
              />
            </svg>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 max-w-xl"
          >
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-12 bg-[#C2A96A]/55" />
              <span className="text-[10px] uppercase tracking-[0.38em] text-[#C2A96A]/80">
                Knowledge • Inquiry • Impact
              </span>
            </div>

            <h1 className="font-serif text-6xl md:text-8xl lg:text-[7.8rem] leading-[0.9] tracking-tight text-[#C2A96A] drop-shadow-[0_4px_20px_rgba(0,0,0,0.55)]">
              Sneha <br />
              Srijaya
            </h1>

            <p className="mt-7 max-w-md text-base md:text-lg leading-7 text-[#E8E6E3]/82">
              Building thoughtful software systems through logic, structure,
              and practical design.
            </p>

            <button
              onClick={() =>
                document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
              }
              className="relative mt-9 border border-[#C2A96A]/60 px-7 py-3 font-serif text-xs uppercase tracking-[0.16em] text-[#C2A96A] bg-[#061B16]/35 hover:bg-[#C2A96A] hover:text-[#061B16] transition"
            >
              <span className="absolute -left-2 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border border-[#C2A96A]/50 bg-[#061B16]" />
              <span className="absolute -right-2 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border border-[#C2A96A]/50 bg-[#061B16]" />
              Scroll to Explore
            </button>
          </motion.div>
        </div>

        {/* Center empty space lets tree show */}
        <div className="hidden lg:block" />

        {/* Right Akademiya Side Panel (Border-Aligned) */}
        <aside className="relative hidden lg:flex flex-col items-center justify-center px-8 border-l border-[#C2A96A]/20 bg-[#061B16]/20 backdrop-blur-[1px]">
          <div className="absolute top-8 h-16 w-16 rounded-full border border-[#C2A96A]/40 flex items-center justify-center text-[#C2A96A]/80">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
              <path d="M12 21V8" stroke="currentColor" strokeWidth="1" />
              <path d="M12 8C8 7 6 4 6 2C10 3 12 6 12 8Z" stroke="currentColor" strokeWidth="1" />
              <path d="M12 8C16 7 18 4 18 2C14 3 12 6 12 8Z" stroke="currentColor" strokeWidth="1" />
              <path d="M12 15C8 14 5 11 4 7C9 8 12 11 12 15Z" stroke="currentColor" strokeWidth="1" />
              <path d="M12 15C16 14 19 11 20 7C15 8 12 11 12 15Z" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>

          <div className="mt-20 flex flex-col items-center">
            <div className="mb-8 h-16 w-px bg-[#C2A96A]/35" />
            <div className="mb-6 h-3 w-3 rotate-45 border border-[#C2A96A]/65" />

            <h2 className="font-serif text-2xl text-center uppercase leading-tight tracking-[0.08em] text-[#C2A96A]">
              The <br /> Akademiya
            </h2>

            <div className="my-6 flex items-center gap-3">
              <span className="h-px w-8 bg-[#C2A96A]/35" />
              <span className="h-2 w-2 rotate-45 border border-[#C2A96A]/45" />
              <span className="h-px w-8 bg-[#C2A96A]/35" />
            </div>

            <p className="max-w-[120px] text-center font-serif text-sm leading-6 text-[#C2A96A]/80">
              Where curiosity becomes understanding, and understanding creates change.
            </p>

            <div className="mt-8 h-3 w-3 rotate-45 border border-[#C2A96A]/65" />
            <div className="mt-8 h-20 w-px bg-[#C2A96A]/35" />
          </div>
        </aside>
      </div>

      {/* Faint Gold Particles */}
      <div className="absolute right-[18%] top-24 h-[70%] w-[40%] pointer-events-none overflow-hidden">
        {[...Array(14)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: `${Math.random() * 100}%`,
              y: "110%",
              opacity: 0,
            }}
            animate={{
              y: "-10%",
              opacity: [0, 0.28, 0],
            }}
            transition={{
              duration: Math.random() * 12 + 16,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 10,
            }}
            className="absolute h-[2px] w-[2px] rounded-full bg-[#C2A96A] blur-[0.5px]"
          />
        ))}
      </div>
    </section>
  );
}