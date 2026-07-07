"use client";

import { Github, ExternalLink } from "lucide-react";
import React from "react";
import { TiltedCard } from "../ui/TiltedCard";
import { Magnet } from "../ui/Magnet";
import { ScrollReveal } from "../ui/ScrollReveal";

interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
  bgGradient: string;
  graphic: React.ReactNode;
}

const projects: Project[] = [
  {
    title: "Haven — Safe Space",
    description: "A privacy-first emotional well-being application offering guided breathing, mood logging, and reflection tools to help users release stress and grow.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Lucide Icons"],
    github: "https://github.com/Parthiva302/Haven-Hackathon",
    demo: "https://haven-hackathon.vercel.app/",
    bgGradient: "from-emerald-600 to-teal-600",
    graphic: (
      <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-40 transition-opacity">
        <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="30" stroke="url(#paint_haven_1)" strokeWidth="0.8" />
          <circle cx="50" cy="50" r="20" stroke="url(#paint_haven_2)" strokeWidth="1" />
          <path d="M50 35C45 35 42 38 42 42C42 48 50 54 50 54C50 54 58 48 58 42C58 38 55 35 50 35Z" fill="#10B981" opacity="0.4" />
          <defs>
            <linearGradient id="paint_haven_1" x1="20" y1="20" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop stopColor="#10B981" />
              <stop offset="1" stopColor="#14B8A6" />
            </linearGradient>
            <linearGradient id="paint_haven_2" x1="30" y1="30" x2="70" y2="70" gradientUnits="userSpaceOnUse">
              <stop stopColor="#34D399" />
              <stop offset="1" stopColor="#059669" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    ),
  },
  {
    title: "RateFluencer Studio",
    description: "An influencer review hub creating transparency in the creator economy with verified reviews of creator-led products, courses, and communities.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "Vercel"],
    github: "https://github.com/Parthiva302/ratefluencer",
    demo: "https://ratefluencer-ten.vercel.app/",
    bgGradient: "from-amber-600 to-orange-600",
    graphic: (
      <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-40 transition-opacity">
        <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="30" width="50" height="40" rx="4" stroke="url(#paint_rate_1)" strokeWidth="1" />
          <path d="M35 42H55M35 50H65M35 58H48" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M72 45L74.5 50H80L76 53L77.5 58L72 55L66.5 58L68 53L64 50H69.5L72 45Z" fill="#F59E0B" opacity="0.8" />
          <defs>
            <linearGradient id="paint_rate_1" x1="25" y1="30" x2="75" y2="70" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F59E0B" />
              <stop offset="1" stopColor="#D97706" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    ),
  },
  {
    title: "Election Guide AI",
    description: "A multilingual civic assistant using AI models to simplify democratic processes, explain ballot measures, and assist first-time voters.",
    tech: ["React", "Tailwind CSS", "Gemini API", "Framer Motion", "Lucide"],
    github: "https://github.com/Parthiva302/election-assistant-ai",
    demo: "https://election-assistant-ai-eight.vercel.app/",
    bgGradient: "from-blue-600 to-indigo-600",
    graphic: (
      <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-40 transition-opacity">
        <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="30" y="45" width="40" height="30" rx="3" stroke="url(#paint_elec_1)" strokeWidth="1" />
          <path d="M40 45V35H60V45" stroke="url(#paint_elec_1)" strokeWidth="1" />
          <line x1="45" y1="45" x2="55" y2="45" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <path d="M42 25L48 31L58 18" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <defs>
            <linearGradient id="paint_elec_1" x1="30" y1="35" x2="70" y2="75" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3B82F6" />
              <stop offset="1" stopColor="#4F46E5" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    ),
  },
  {
    title: "Premium Portfolio",
    description: "My personal digital space built using Next.js 15, React Three Fiber, Lenis, and Framer Motion, showcasing smooth scrolling and elegant graphics.",
    tech: ["Next.js 15", "Three.js", "React Three Fiber", "Framer Motion", "GSAP"],
    github: "https://github.com/Parthiva302",
    demo: "https://haven-hackathon.vercel.app/",
    bgGradient: "from-purple-600 to-pink-600",
    graphic: (
      <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-40 transition-opacity">
        <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="25" stroke="url(#paint_port_1)" strokeWidth="1" />
          <rect x="35" y="35" width="30" height="30" stroke="url(#paint_port_2)" strokeWidth="0.8" transform="rotate(45 50 50)" />
          <circle cx="50" cy="50" r="3" fill="#8B5CF6" />
          <defs>
            <linearGradient id="paint_port_1" x1="25" y1="25" x2="75" y2="75" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8B5CF6" />
              <stop offset="1" stopColor="#EC4899" />
            </linearGradient>
            <linearGradient id="paint_port_2" x1="35" y1="35" x2="65" y2="65" gradientUnits="userSpaceOnUse">
              <stop stopColor="#EC4899" />
              <stop offset="1" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    ),
  },
];

function CardSpotlight({ project }: { project: Project }) {
  return (
    <TiltedCard className="group">
      <div
        className="relative h-full rounded-2xl border border-white/5 bg-gradient-to-b from-slate-900/60 to-black/60 p-6 overflow-hidden transition-all duration-500 group-hover:border-white/10 group-hover:shadow-[0_0_40px_-10px_rgba(124,58,237,0.3)]"
      >
        
        {/* Vercel/Linear Mouse Spotlight Overlay - Optional if TiltedCard handles it, but keeping subtle overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 bg-gradient-to-br from-white/[0.03] to-transparent"
        />
      
        {/* Project Banner Graphic */}
        <div className={`relative h-44 rounded-xl bg-gradient-to-br ${project.bgGradient} overflow-hidden border border-white/5 flex items-center justify-center mb-6 transition-transform duration-700 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:scale-[1.05]`}>
          
          {/* SVG Noise filter for pixel transition effect */}
          <div className="absolute inset-0 z-10 mix-blend-overlay opacity-0 group-hover:opacity-40 transition-opacity duration-700 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%221%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')]" />

          {/* Soft background pattern */}
          <div className="absolute inset-0 bg-grid-pattern opacity-25" />
          
          {/* Project Specific Graphic (Wrapped for slight parallax) */}
          <div className="transform transition-transform duration-700 group-hover:scale-110">
            {project.graphic}
          </div>
          
          {/* Glass overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-20" />
        </div>

      {/* Info */}
      <div className="relative z-10 space-y-4">
        <h4 className="text-xl font-bold text-white tracking-tight group-hover:text-primary transition-colors duration-300">
          {project.title}
        </h4>
        <p className="text-sm text-muted leading-relaxed min-h-[60px]">
          {project.description}
        </p>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.tech.map((t, idx) => (
            <span
              key={idx}
              className="text-[10px] font-semibold bg-white/5 border border-white/5 text-slate-300 px-2 py-0.5 rounded-md"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-4 pt-3 border-t border-white/5 relative z-20">
          <Magnet>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-white transition-colors duration-200"
            >
              <Github className="w-3.5 h-3.5" />
              Code
            </a>
          </Magnet>
          <Magnet>
            <a
              href={project.demo}
              className="flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-white transition-colors duration-200"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
          </Magnet>
        </div>
      </div>
      </div>
    </TiltedCard>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden px-6 lg:px-12 bg-background">
      {/* Background glow */}
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center md:text-left mb-16 space-y-3">
          <h3 className="text-xs uppercase tracking-widest text-primary font-semibold">My Works</h3>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Projects I Have Developed
          </h2>
          <p className="text-sm text-muted max-w-lg">
            A selection of key applications bridging front-end excellence with artificial intelligence models.
          </p>
        </div>

        {/* Projects Grid */}
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <CardSpotlight key={idx} project={project} />
            ))}
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
