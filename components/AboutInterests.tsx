"use client";

import { motion } from "framer-motion";
import { Code, Brain, Zap, Puzzle } from "lucide-react";

const interests = [
  {
    title: "Full Stack Development",
    description: "Building end-to-end web applications",
    icon: <Code size={34} strokeWidth={1.4} />,
  },
  {
    title: "AI / ML Systems",
    description: "Creating models that solve real problems",
    icon: <Brain size={34} strokeWidth={1.4} />,
  },
  {
    title: "Real-time Applications",
    description: "Working with live data systems",
    icon: <Zap size={34} strokeWidth={1.4} />,
  },
  {
    title: "Problem Solving & Systems Thinking",
    description: "Breaking down complex systems",
    icon: <Puzzle size={34} strokeWidth={1.4} />,
  },
];

export default function AboutInterests() {
  return (
    <section className="bg-[#061B16]/95">
      <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_2fr]">

        {/* ================= LEFT — ABOUT ================= */}
        <div id="about" className="grid grid-cols-[170px_1fr] gap-10 p-6 md:p-8 lg:border-r border-[#C2A96A]/30">

          {/* ARCH WINDOW IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative w-[170px] h-[260px]"
          >
            {/* outer arch */}
            <div className="absolute inset-0 border border-[#C2A96A]/50 rounded-t-[90px]" />

            {/* inner frame */}
            <div className="absolute inset-[8px] overflow-hidden rounded-t-[82px] border border-[#C2A96A]/20 bg-[#061B16]">
              <img
                src="/about_akademiya_hall.png"
                alt="Akademiya interior"
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061B16]/60 via-transparent to-transparent" />
            </div>

            {/* bottom diamond */}
            <div className="absolute left-1/2 -bottom-2 w-3 h-3 -translate-x-1/2 rotate-45 border border-[#C2A96A]/60 bg-[#061B16]" />
          </motion.div>

          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[#C2A96A] font-serif text-lg">01 —</span>
              <h2 className="text-[#C2A96A] font-serif text-2xl uppercase tracking-wide">
                About Me
              </h2>
            </div>

            <div className="space-y-5 text-[#E8E6E3]/75 text-sm leading-7">
              <p>
                I am a Computer Science and Data Science student who enjoys
                building intelligent systems and meaningful digital experiences.
              </p>

              <p>
                I like solving complex problems, understanding how systems work,
                and turning ideas into real-world applications that create impact.
              </p>
            </div>

            {/* LEAF DIVIDER (Attached to bottom) */}
            <div className="mt-6 flex items-center gap-4 justify-center text-[#C2A96A]/40">
              <span className="h-px w-12 bg-[#C2A96A]/20" />
              <span className="text-base italic font-serif">❦</span>
              <span className="h-px w-12 bg-[#C2A96A]/20" />
            </div>
          </motion.div>
        </div>

        {/* ================= RIGHT — INTERESTS ================= */}
        <div id="interests" className="p-6 md:p-8 relative">

          <div className="flex items-center gap-3 mb-8">
            <span className="text-[#C2A96A] font-serif text-lg">02 —</span>
            <h2 className="text-[#C2A96A] font-serif text-2xl uppercase tracking-wide">
              Interests
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {interests.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="relative min-h-[190px] border border-[#C2A96A]/30 bg-[#061B16]/60 p-5 text-center group hover:border-[#C2A96A]/60 transition"
              >
                {/* inner border */}
                <div className="absolute inset-2 border border-[#C2A96A]/10 pointer-events-none" />

                {/* top diamond */}
                <div className="absolute left-1/2 -top-1.5 w-3 h-3 -translate-x-1/2 rotate-45 border border-[#C2A96A]/45 bg-[#061B16]" />

                {/* bottom diamond */}
                <div className="absolute left-1/2 -bottom-1.5 w-3 h-3 -translate-x-1/2 rotate-45 border border-[#C2A96A]/45 bg-[#061B16]" />

                <div className="relative z-10 flex flex-col items-center justify-center h-full">

                  {/* ICON FRAME */}
                  <div className="mb-5 w-20 h-20 rounded-full border border-[#C2A96A]/35 flex items-center justify-center text-[#C2A96A]">
                    <div className="w-14 h-14 rounded-full border border-[#C2A96A]/15 flex items-center justify-center">
                      {item.icon}
                    </div>
                  </div>

                  <h3 className="text-[#C2A96A] font-serif text-base leading-5">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[11px] text-[#E8E6E3]/55 leading-5 max-w-[130px]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* SIDE LINE DECOR (Attached to right border) */}
          <div className="absolute right-0 top-0 bottom-0 hidden lg:block w-px bg-[#C2A96A]/10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rotate-45 border border-[#C2A96A]/40 bg-[#061B16]" />
          </div>
        </div>

      </div>
    </section>
  );
}