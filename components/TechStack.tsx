"use client";

import { motion } from "framer-motion";

const skills = [
  {
    category: "Languages",
    items: ["Python", "C++", "JavaScript", "TypeScript"],
  },
  {
    category: "Web",
    items: ["React.js", "Next.js", "Node.js", "Express.js"],
  },
  {
    category: "Databases",
    items: ["MongoDB", "SQL"],
  },
  {
    category: "Tools",
    items: ["Git", "VS Code", "Jupyter Notebook", "Google Colab"],
  },
  {
    category: "Design",
    items: ["Photoshop", "Canva", "Content Design"],
  },
  {
    category: "Data / ML",
    items: ["Pandas", "NumPy", "Scikit-learn", "TensorFlow"],
  },
];

function GoldLeaf() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="text-[#C2A96A]/70 shrink-0">
      <path d="M12 21V9" stroke="currentColor" strokeWidth="1.2" />
      <path d="M12 9C8 8 6 5 6 2C10 3 12 6 12 9Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M12 9C16 8 18 5 18 2C14 3 12 6 12 9Z" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export default function TechStack() {
  return (
    <section className="relative h-full p-6 md:p-8 border-r border-[#C2A96A]/30">
      <div className="mb-8 flex items-center gap-3">
        <span className="font-serif text-lg text-[#C2A96A]">03 —</span>
        <h2 className="font-serif text-2xl uppercase tracking-wide text-[#C2A96A]">
          Technical Areas
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-9">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.category}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.07 }}
            className="relative"
          >
            <div className="mb-3 flex items-center gap-2">
              <GoldLeaf />
              <h3 className="font-serif text-xs uppercase tracking-[0.18em] text-[#C2A96A]">
                {skill.category}
              </h3>
            </div>

            <ul className="space-y-2 pl-6">
              {skill.items.map((item) => (
                <li key={item} className="text-sm leading-5 text-[#E8E6E3]/72">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}