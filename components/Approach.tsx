"use client";

import { motion } from "framer-motion";

const darshans = [
  {
    name: "Spantamad",
    color: "#D96237",
    title: "Adaptability",
    description: "I adjust quickly when tools, constraints, or project direction change.",
  },
  {
    name: "Vahumana",
    color: "#D8B44A",
    title: "Curiosity",
    description: "I like understanding the why behind systems, not just the implementation.",
  },
  {
    name: "Amurta",
    color: "#5FA35A",
    title: "Empathy",
    description: "I care about building applications that are useful, accessible, and human-centered.",
  },
  {
    name: "Rtawahist",
    color: "#3C8FC7",
    title: "Pattern Thinking",
    description: "I look for structure in data, problems, workflows, and user behavior.",
  },
  {
    name: "Haravatat",
    color: "#8B7A66",
    title: "Communication",
    description: "I value clear documentation, readable explanations, and team coordination.",
  },
  {
    name: "Kshahrewar",
    color: "#B7B9C8",
    title: "Execution",
    description: "I focus on turning ideas into stable, working systems with clean architecture.",
  },
];

function DarshanIcon({ color }: { color: string }) {
  return (
    <div className="relative flex h-12 w-12 items-center justify-center">
      <div
        className="absolute inset-0 rotate-45 border"
        style={{ borderColor: color }}
      />
      <div
        className="h-5 w-5 rounded-full border"
        style={{ borderColor: color }}
      />
    </div>
  );
}

export default function Approach() {
  return (
    <section id="approach" className="relative h-full p-6 md:p-8">
      <div className="mb-8 flex items-start gap-3">
        <span className="font-serif text-lg text-[#C2A96A]">04 —</span>
        <div>
          <h2 className="font-serif text-2xl uppercase tracking-wide text-[#C2A96A]">
            Soft Skills
          </h2>
          <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-[#C2A96A]/45">
            Soft skills mapped through Akademiya-inspired schools of thought
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[420px_1fr] gap-8 items-center">
        {/* Wheel Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto h-[500px] w-[500px] flex items-center justify-center"
        >
          <img
            src="/wheel_of_darshans.png"
            alt="Wheel of Darshans"
            className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(194,169,106,0.3)]"
          />
        </motion.div>

        {/* Descriptions */}
        <div className="space-y-4">
          {darshans.map((d, index) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0, x: 14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="grid grid-cols-[52px_1fr] gap-4 items-start"
            >
              <div className="pt-1">
                <DarshanIcon color={d.color} />
              </div>

              <div>
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3
                    className="font-serif text-sm uppercase tracking-wide"
                    style={{ color: d.color }}
                  >
                    {d.name}
                  </h3>
                  <span className="text-xs text-[#C2A96A]/70">
                    — {d.title}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-5 text-[#E8E6E3]/62">
                  {d.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* right ornamental line (Attached to outer border) */}
      <div className="absolute right-0 top-0 bottom-0 hidden lg:block w-px bg-[#C2A96A]/10">
        <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[#C2A96A]/40 bg-[#061B16]" />
      </div>
    </section>
  );
}