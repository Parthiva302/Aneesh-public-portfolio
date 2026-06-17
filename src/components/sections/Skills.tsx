"use client";

import { motion } from "framer-motion";
import { Monitor, Server, BrainCircuit, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Artificial Intelligence",
    icon: BrainCircuit,
    color: "text-purple-400 border-purple-500/20 bg-purple-500/5",
    glowColor: "group-hover:shadow-purple-500/10",
    skills: [
      "Python",
      "OpenAI APIs",
      "LangChain",
      "LangGraph",
      "Hugging Face",
      "RAG Systems",
      "AI Agents",
    ],
  },
  {
    title: "Frontend Development",
    icon: Monitor,
    color: "text-blue-400 border-blue-500/20 bg-blue-500/5",
    glowColor: "group-hover:shadow-blue-500/10",
    skills: [
      "HTML5 / CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js 15",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend & Database",
    icon: Server,
    color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5",
    glowColor: "group-hover:shadow-emerald-500/10",
    skills: [
      "Node.js",
      "Express.js",
      "Supabase",
      "PostgreSQL",
    ],
  },
  {
    title: "Tools & DevOps",
    icon: Wrench,
    color: "text-amber-400 border-amber-500/20 bg-amber-500/5",
    glowColor: "group-hover:shadow-amber-500/10",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Figma",
      "Vercel",
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
} as const;

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
} as const;

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden px-6 lg:px-12 bg-surface">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center md:text-left mb-16 space-y-3">
          <h3 className="text-xs uppercase tracking-widest text-primary font-semibold">Expertise</h3>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Technical Skillset
          </h2>
          <p className="text-sm text-muted max-w-lg">
            A breakdown of technologies and methodologies I specialize in. Built around modern AI integration and full-stack development.
          </p>
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className={`glass-card p-8 rounded-2xl border ${category.color} transition-all duration-300 group hover:shadow-xl ${category.glowColor}`}
              >
                {/* Title & Icon Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-200">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-wide">
                    {category.title}
                  </h3>
                </div>

                {/* Skill Badges/Tags */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, sIdx) => (
                    <motion.span
                      key={sIdx}
                      whileHover={{ scale: 1.05 }}
                      className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-background/80 border border-white/5 hover:border-primary/30 hover:text-white hover:bg-[#0B1020] transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
