"use client";

import ProjectCard from "./ProjectCard";

const projectsData = [
  {
    title: "Secure Vault — Password Manager",
    techStack: ["Next.js", "TypeScript", "Node.js", "MongoDB"],
    description:
      "Zero-knowledge password manager with AES-GCM encryption and secure client-side architecture.",
    githubUrl: "https://secure-vault-app-five.vercel.app/",
    liveUrl: "#",
    imageUrl: "/project_secure_vault.png",
  },
  {
    title: "Steganography Detection System",
    techStack: ["Python", "OpenCV", "Scikit-learn", "Next.js"],
    description:
      "Detects hidden data in images using spatial, frequency, texture, and bit-plane analysis.",
    githubUrl: "https://github.com/kxi2205/stego-detection-ml",
    liveUrl: "#",
    imageUrl: "/project_stego.png",
  },
  {
    title: "Alzheimer’s Disease Prediction",
    techStack: ["Python", "Scikit-learn", "XGBoost", "Pandas"],
    description:
      "ML system for early Alzheimer’s risk prediction with ROC-AUC 0.96 and F1-score 0.92.",
    githubUrl: "https://alzheimer-prediction-system.streamlit.app/",
    liveUrl: "#",
    imageUrl: "/project_alzheimer.png",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative p-6 md:p-8 border-b border-[#C2A96A]/20">
      <div className="mb-7 flex items-center gap-3">
        <span className="font-serif text-lg text-[#C2A96A]">05 —</span>
        <h2 className="font-serif text-2xl uppercase tracking-wide text-[#C2A96A]">
          Projects
        </h2>
        <span className="text-[#C2A96A]/70 text-xl">✦</span>
      </div>

      <div className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.title} {...project} index={index} />
          ))}
        </div>

        {/* right ornamental line (Attached to outer border) */}
        <div className="absolute right-0 top-0 bottom-0 hidden lg:block w-px bg-[#C2A96A]/10">
          <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[#C2A96A]/40 bg-[#061B16]" />
        </div>
      </div>
    </section>
  );
}