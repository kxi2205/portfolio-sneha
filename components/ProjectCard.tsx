"use client";

import { motion } from "framer-motion";
import { CodeXml, ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  techStack: string[];
  description: string;
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
  index: number;
}

export default function ProjectCard({
  title,
  techStack,
  description,
  githubUrl,
  liveUrl,
  imageUrl,
  index,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, delay: index * 0.08 }}
      className="group relative min-h-[355px] border border-[#C2A96A]/35 bg-[#061B16]/80 transition hover:border-[#C2A96A]/65"
    >
      {/* inner border */}
      <div className="absolute inset-2 border border-[#C2A96A]/10 pointer-events-none" />

      {/* corner cuts / ornament feel */}
      <div className="absolute -left-1 -top-1 h-5 w-5 border-l border-t border-[#C2A96A]/60" />
      <div className="absolute -right-1 -top-1 h-5 w-5 border-r border-t border-[#C2A96A]/60" />
      <div className="absolute -left-1 -bottom-1 h-5 w-5 border-l border-b border-[#C2A96A]/60" />
      <div className="absolute -right-1 -bottom-1 h-5 w-5 border-r border-b border-[#C2A96A]/60" />

      {/* Image */}
      <div className="relative h-36 overflow-hidden border-b border-[#C2A96A]/25">
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061B16]/85 via-[#061B16]/10 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-5">
        <h3 className="font-serif text-lg leading-6 text-[#C2A96A]">
          {title}
        </h3>

        <p className="mt-3 min-h-[60px] text-sm leading-6 text-[#E8E6E3]/72">
          {description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="border border-[#C2A96A]/30 px-2.5 py-1 text-[10px] text-[#C2A96A]/80"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-end gap-4 text-[#C2A96A]/75">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C2A96A] transition"
            aria-label={`${title} GitHub`}
          >
            <CodeXml size={18} strokeWidth={1.4} className="opacity-80" />
          </a>

          {liveUrl !== "#" && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C2A96A] transition"
              aria-label={`${title} Live Demo`}
            >
              <ExternalLink size={18} strokeWidth={1.6} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}