"use client";

import { Mail, CodeXml, UserRound, FileText, Download } from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative bg-[#061B16]/95"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr_1fr_260px]">
        {/* Left emblem + quote */}
        <div className="relative min-h-[160px] border-r border-[#C2A96A]/20 p-5 flex items-center gap-6">
          <div className="relative h-24 w-24 shrink-0 rounded-full border border-[#C2A96A]/20 flex items-center justify-center">
            <div className="absolute inset-3 rounded-full border border-[#C2A96A]/10" />
            <div className="h-10 w-10 rotate-45 border border-[#C2A96A]/30 flex items-center justify-center">
              <div className="h-2 w-2 border border-[#C2A96A]/40" />
            </div>
          </div>

          <div>
            <p className="font-serif text-lg italic leading-tight text-[#C2A96A]">
              “The pursuit of knowledge
              <br />
              is a journey without end.”
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-widest text-[#C2A96A]/40">
              — Akademiya Motto
            </p>
          </div>
        </div>

        {/* Contact */}
        <div className="border-r border-[#C2A96A]/20 p-5">
          <h3 className="mb-4 font-serif text-lg uppercase tracking-wide text-[#C2A96A]">
            Contact
          </h3>

          <div className="space-y-3 text-sm text-[#E8E6E3]/70">
            <a
              href="https://github.com/kxi2205"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-[#C2A96A]"
            >
              <CodeXml size={17} className="text-[#C2A96A]" />
              github.com/kxi2205
            </a>

            <a
              href="https://linkedin.com/in/sneha-srijaya"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-[#C2A96A]"
            >
              <UserRound size={17} className="text-[#C2A96A]" />
              linkedin.com/in/sneha-srijaya
            </a>

            <a
              href="mailto:snehasrijaya2005@gmail.com"
              className="flex items-center gap-3 hover:text-[#C2A96A]"
            >
              <Mail size={17} className="text-[#C2A96A]" />
              snehasrijaya2005@gmail.com
            </a>
          </div>
        </div>

        {/* Resume buttons */}
        <div id="resume" className="p-5 flex flex-col justify-center gap-3">
          <a
            href="https://drive.google.com/file/d/1wLnwsJ8zH3NsDcBxpH7n-nmuL_bjSWgD/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-between border border-[#C2A96A]/40 px-5 py-3 text-xs text-[#C2A96A] hover:bg-[#C2A96A] hover:text-[#061B16] transition"
          >
            <span className="flex items-center gap-2">
              <FileText size={15} />
              View Resume
            </span>
            <span>→</span>
          </a>

          <a
            href="https://drive.google.com/uc?export=download&id=1wLnwsJ8zH3NsDcBxpH7n-nmuL_bjSWgD"
            className="group relative flex items-center justify-between border border-[#C2A96A]/20 px-5 py-3 text-xs text-[#C2A96A]/70 hover:border-[#C2A96A] hover:text-[#C2A96A] transition"
          >
            <span className="flex items-center gap-2">
              <Download size={15} />
              Download
            </span>
            <span>→</span>
          </a>
        </div>

        {/* Glowing leaf window */}
        <div className="relative hidden lg:block min-h-[160px] overflow-hidden">
          <div className="absolute inset-4 rounded-t-[70px] border border-[#C2A96A]/25" />
          <div className="absolute inset-8 rounded-t-[55px] border border-[#C2A96A]/10" />

          <img
            src="/footer_glowing_leaf.png"
            alt="Glowing knowledge leaf"
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#061B16]/90 via-[#061B16]/30 to-[#061B16]/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061B16] via-[#061B16]/20 to-transparent" />
        </div>
      </div>

      {/* Bottom copyright strip */}
      <div className="border-x border-t border-[#C2A96A]/30 px-8 py-4 text-center">
        <p className="text-[11px] text-[#C2A96A]/55">
          © 2026 Sneha Srijaya. All rights reserved.
        </p>
      </div>
    </footer>
  );
}