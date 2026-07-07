"use client";

import { motion } from "framer-motion";
import { Briefcase, Code, Rocket, Globe } from "lucide-react";
import anime from "animejs";

import { ScrollReveal } from "../ui/ScrollReveal";

interface TimelineEvent {
  role: string;
  company: string;
  duration: string;
  description: string;
  points: string[];
  tech?: string[];
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const experiences: TimelineEvent[] = [
  {
    role: "Open Source Contributor",
    company: "GirlScript Summer of Code",
    duration: "May 2026 - Present",
    description: "Selected as a contributor for GSOC 2026. Contributing to multiple open-source repositories and building developer utilities under mentor guidance.",
    points: [
      "Contributing to 5+ open-source repositories including Brownie Bliss, BiblioDrift, DevPath, CricScope, and career-pilot.",
      "Building developer utilities and modern web technologies under mentor guidance.",
      "Collaborating with standard community workflows using Git and GitHub."
    ],
    tech: ["Git", "GitHub", "React", "JavaScript", "TypeScript"],
    icon: Code,
    color: "bg-amber-500 shadow-amber-500/50",
  },
  {
    role: "Front-end AI Engineering Intern",
    company: "FlyRank AI",
    duration: "Jun 2026 - Present",
    description: "Focusing on Front-end AI Engineering, application performance optimization, and integrating AI models into user interfaces.",
    points: [
      "Building AI-integrated user interfaces that handle large language model responses seamlessly.",
      "Developing, prototyping, and testing modern web features to optimize visual performance."
    ],
    tech: ["React", "TailwindCSS", "AI APIs"],
    icon: Rocket,
    color: "bg-blue-500 shadow-blue-500/50",
  },
  {
    role: "Web Developer (Dual Roles)",
    company: "InAmigos Foundation",
    duration: "Jun 2026 - Present",
    description: "Executing dual tracks focusing on both web application development and AI blog/content optimization.",
    points: [
      "AI Blog Writing: Creating AI-assisted blog content and LinkedIn strategy, optimizing content for a developer audience.",
      "Web Developer: Analyzing and improving website UX/UI, building responsive web features with React and TailwindCSS, and implementing modern design systems."
    ],
    tech: ["React", "TailwindCSS", "Figma", "AI Tools"],
    icon: Briefcase,
    color: "bg-purple-500 shadow-purple-500/50",
  },
  {
    role: "Web Developer Intern",
    company: "SkillCraft Technology",
    duration: "Jun 2026",
    description: "Built modular front-end interfaces, optimized SQL database queries, and implemented RESTful API routes.",
    points: [
      "Built modular, reusable React components with Tailwind CSS.",
      "Designed and optimized SQL database queries in PostgreSQL.",
      "Implemented secure authentication and RESTful APIs."
    ],
    tech: ["React", "TailwindCSS", "Node.js", "PostgreSQL", "Express"],
    icon: Globe,
    color: "bg-emerald-500 shadow-emerald-500/50",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden px-6 lg:px-12 bg-background">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <ScrollReveal className="text-center mb-16 space-y-3">
          <h3 className="text-xs uppercase tracking-widest text-primary font-semibold">My Journey</h3>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Work Experience
          </h2>
          <p className="text-sm text-muted max-w-md mx-auto">
            A history of my professional internships, open-source work, and product development.
          </p>
        </ScrollReveal>

        {/* Timeline */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          onViewportEnter={() => {
            const tl = anime.timeline({
              easing: 'easeOutExpo',
            });
            tl.add({
              targets: '.timeline-svg-path',
              strokeDashoffset: [anime.setDashoffset, 0],
              duration: 1500,
              easing: 'easeInOutSine',
            }).add({
              targets: '.experience-card',
              opacity: [0, 1],
              translateX: (el: HTMLElement, i: number) => {
                return i % 2 === 0 ? [50, 0] : [-50, 0];
              },
              duration: 800,
              delay: anime.stagger(200),
            }, '-=1000');
          }}
          className="relative border-l border-white/10 pl-6 ml-4 md:ml-6 space-y-12"
        >
          {/* Animated SVG line */}
          <div className="absolute top-0 -left-[10px] w-[20px] h-full z-0 overflow-hidden pointer-events-none">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 20 1000">
              <path 
                className="timeline-svg-path" 
                d="M10,0 L10,1000" 
                stroke="url(#timelineGrad)" 
                strokeWidth="2" 
                fill="none" 
              />
              <defs>
                <linearGradient id="timelineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="50%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {experiences.map((exp, idx) => {
            const Icon = exp.icon;
            return (
              <div
                key={idx}
                className="relative group experience-card opacity-0"
              >
                {/* Timeline Node Icon */}
                <span className={`absolute -left-[39px] top-1.5 flex items-center justify-center w-7 h-7 rounded-full ${exp.color} text-white shadow-lg z-10`}>
                  <Icon className="w-3.5 h-3.5" />
                </span>

                {/* Card Container */}
                <div className="glass-card p-6 rounded-2xl relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
                  {/* Subtle top indicator bar */}
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-white group-hover:text-primary transition-colors duration-300">
                        {exp.role}
                      </h4>
                      <p className="text-sm text-slate-300 font-medium">{exp.company}</p>
                    </div>
                    <span className="text-xs font-semibold text-muted bg-white/5 px-2.5 py-1 rounded-full border border-white/5 shrink-0 self-start sm:self-center">
                      {exp.duration}
                    </span>
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-muted mb-4">{exp.description}</p>

                  {/* Key Highlights */}
                  <ul className="space-y-2">
                    {exp.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2 text-xs text-slate-400 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack Pills */}
                  {exp.tech && (
                    <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-white/5 relative z-20">
                      {exp.tech.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] font-semibold bg-white/5 border border-white/5 text-slate-300 px-2 py-0.5 rounded-md hover:bg-white/10 transition-colors duration-200 cursor-default"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
