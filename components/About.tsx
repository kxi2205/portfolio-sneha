"use client";

import { motion } from "framer-motion";
import { Code, Brain, Zap, Puzzle } from "lucide-react";

const interests = [
  {
    title: "Full Stack Development",
    description: "Building end-to-end web applications.",
    icon: <Code size={34} strokeWidth={1.4} />,
  },
  {
    title: "AI / ML Systems",
    description: "Creating models that solve real problems.",
    icon: <Brain size={34} strokeWidth={1.4} />,
  },
  {
    title: "Real-time Applications",
    description: "Working with live data and dynamic systems.",
    icon: <Zap size={34} strokeWidth={1.4} />,
  },
  {
    title: "Problem Solving & Systems Thinking",
    description: "Breaking down complex problems.",
    icon: <Puzzle size={34} strokeWidth={1.4} />,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative border-b border-[#C2A96A]/30 bg-[#061B16]/95"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.65fr] border-x border-[#C2A96A]/30">

        {/* ABOUT SIDE */}
        <div className="relative grid grid-cols-1 md:grid-cols-[180px_1fr] gap-7 p-7 md:p-9 lg:border-r border-[#C2A96A]/30">

          {/* Window Image */}
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto h-[260px] w-[165px]"
          >
            <div className="absolute inset-0 border border-[#C2A96A]/45 rounded-t-[90px]" />
            <div className="absolute inset-[7px] overflow-hidden rounded-t-[82px] border border-[#C2A96A]/18 bg-[#061B16]">
              <img
                src="/about_akademiya_hall.png"
                alt="Akademiya interior"
                className="h-full w-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061B16]/50 via-transparent to-transparent" />
            </div>

            {/* tiny bottom diamond */}
            <div className="absolute left-1/2 -bottom-2 h-3 w-3 -translate-x-1/2 rotate-45 border border-[#C2A96A]/60 bg-[#061B16]" />
          </motion.div>

          {/* About Text */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="font-serif text-lg text-[#C2A96A]">01 —</span>
              <h2 className="font-serif text-2xl uppercase tracking-[0.04em] text-[#C2A96A]">
                About Me
              </h2>
            </div>

            <div className="space-y-5 text-sm leading-7 text-[#E8E6E3]/78">
              <p>
                I am a Computer Science and Data Science student who enjoys
                building intelligent systems and meaningful digital experiences.
              </p>

              <p>
                I like solving complex problems, understanding how systems work,
                and turning ideas into practical applications that create impact.
              </p>
            </div>

            {/* leaf divider */}
            <div className="mt-8 flex items-center justify-center gap-4 text-[#C2A96A]/70">
              <span className="h-px w-20 bg-[#C2A96A]/25" />
              <span className="text-lg">❦</span>
              <span className="h-px w-20 bg-[#C2A96A]/25" />
            </div>
          </motion.div>
        </div>

        {/* INTERESTS SIDE */}
        <div className="relative p-7 md:p-9">
          <div className="mb-7 flex items-center gap-3">
            <span className="font-serif text-lg text-[#C2A96A]">02 —</span>
            <h2 className="font-serif text-2xl uppercase tracking-[0.04em] text-[#C2A96A]">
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
                className="group relative min-h-[210px] border border-[#C2A96A]/28 bg-[#061B16]/50 p-5 text-center transition hover:border-[#C2A96A]/55"
              >
                {/* inner border */}
                <div className="absolute inset-2 border border-[#C2A96A]/10 pointer-events-none" />

                {/* corner diamonds */}
                <div className="absolute left-1/2 -top-1.5 h-3 w-3 -translate-x-1/2 rotate-45 border border-[#C2A96A]/45 bg-[#061B16]" />
                <div className="absolute left-1/2 -bottom-1.5 h-3 w-3 -translate-x-1/2 rotate-45 border border-[#C2A96A]/45 bg-[#061B16]" />

                <div className="relative z-10 flex h-full flex-col items-center justify-center">
                  <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-[#C2A96A]/30 text-[#C2A96A]">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C2A96A]/12">
                      {item.icon}
                    </div>
                  </div>

                  <h3 className="font-serif text-base leading-5 text-[#C2A96A]">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-[130px] text-[11px] leading-5 text-[#E8E6E3]/55">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* right decorative vertical line */}
          <div className="absolute right-5 top-1/2 hidden h-[70%] -translate-y-1/2 lg:block">
            <div className="h-full w-px bg-[#C2A96A]/20" />
            <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[#C2A96A]/45 bg-[#061B16]" />
          </div>
        </div>
      </div>
    </section>
  );
}