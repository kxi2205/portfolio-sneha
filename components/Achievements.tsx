"use client";

import { motion } from "framer-motion";
import { Trophy, BookOpen } from "lucide-react";

export default function Achievements() {
  return (
    <section className="relative p-6 lg:px-10 py-8 border-b border-[#C2A96A]/20">
      <div className="flex flex-col lg:flex-row items-center gap-12 max-w-[1400px] mx-auto">
        
        {/* Title Block */}
        <div className="flex items-center gap-4 shrink-0">
          <span className="font-serif text-lg text-[#C2A96A]/60">06 —</span>
          <h2 className="font-serif text-2xl uppercase tracking-widest text-[#C2A96A]">
            Milestones
          </h2>
        </div>

        {/* Horizontal Content */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1fr_260px] gap-10 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-6"
          >
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-[#C2A96A]/25 text-[#C2A96A]/80">
              <div className="absolute inset-2 rounded-full border border-[#C2A96A]/10" />
              <Trophy size={32} strokeWidth={1.2} />
            </div>
            <div>
              <h3 className="font-serif text-base text-[#C2A96A] leading-tight">Smart India Hackathon Finalist</h3>
              <p className="mt-1 text-[11px] leading-relaxed text-[#E8E6E3]/60">Selected nationwide for innovative engineering solutions.</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-6"
          >
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center text-[#C2A96A]/70">
              <div className="absolute inset-0 rotate-45 border border-[#C2A96A]/20" />
              <BookOpen size={36} strokeWidth={1.1} />
            </div>
            <div>
              <h3 className="font-serif text-base text-[#C2A96A] leading-tight">Book Chapter Author</h3>
              <p className="mt-1 text-[11px] leading-relaxed text-[#E8E6E3]/60">Co-authored research on sustainable AI and system integrity.</p>
            </div>
          </motion.div>

          {/* Right Decoration (Absolute to fill full height) */}
          <div className="absolute right-0 top-0 bottom-0 hidden lg:block w-[260px] overflow-hidden">
             <img src="/footer_archive_desk.png" alt="Archive" className="h-full w-full object-cover opacity-75" />
             <div className="absolute inset-0 bg-gradient-to-r from-[#061B16] via-[#061B16]/60 to-transparent" />
          </div>

        </div>

      </div>
    </section>
  );
}