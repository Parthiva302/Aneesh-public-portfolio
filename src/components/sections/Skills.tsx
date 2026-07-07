"use client";

import { motion } from "framer-motion";
import { Monitor, Server, BrainCircuit, Wrench } from "lucide-react";


import anime from "animejs";

const skillCategories = [
  {
    title: "Artificial Intelligence",
    icon: BrainCircuit,
    color: "text-purple-400 border-purple-500/20 bg-purple-500/5",
    glowColor: "group-hover:shadow-[0_0_30px_-5px_rgba(168,85,247,0.3)]",
    skills: [
      { name: "Python", level: 95 },
      { name: "OpenAI APIs", level: 90 },
      { name: "LangChain", level: 85 },
      { name: "LangGraph", level: 80 },
      { name: "Hugging Face", level: 85 },
      { name: "RAG Systems", level: 90 },
      { name: "AI Agents", level: 92 },
    ],
  },
  {
    title: "Frontend Development",
    icon: Monitor,
    color: "text-blue-400 border-blue-500/20 bg-blue-500/5",
    glowColor: "group-hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.3)]",
    skills: [
      { name: "HTML5 / CSS3", level: 95 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "React", level: 92 },
      { name: "Next.js 15", level: 88 },
      { name: "Tailwind CSS", level: 95 },
    ],
  },
  {
    title: "Backend & Database",
    icon: Server,
    color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5",
    glowColor: "group-hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.3)]",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 80 },
      { name: "Supabase", level: 88 },
      { name: "PostgreSQL", level: 82 },
    ],
  },
  {
    title: "Tools & DevOps",
    icon: Wrench,
    color: "text-amber-400 border-amber-500/20 bg-amber-500/5",
    glowColor: "group-hover:shadow-[0_0_30px_-5px_rgba(245,158,11,0.3)]",
    skills: [
      { name: "Git", level: 92 },
      { name: "GitHub", level: 95 },
      { name: "VS Code", level: 98 },
      { name: "Figma", level: 80 },
      { name: "Vercel", level: 90 },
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
          onViewportEnter={() => {
            const obj = { prop: 0 };
            anime({
              targets: '.skill-progress-bar',
              width: function (el: HTMLElement) {
                return el.getAttribute('data-level') + '%';
              },
              duration: 1500,
              easing: 'easeOutQuart',
              delay: anime.stagger(100),
              update: function(anim) {
                // To keep it simple and performant, we can animate a common property and use it to calculate percentages.
                // Or better, we can animate each individual percentage counter.
                document.querySelectorAll('.skill-percentage').forEach((el) => {
                  const targetLevel = parseInt(el.getAttribute('data-target') || '0', 10);
                  const currentProgression = anim.progress / 100; // 0 to 1
                  el.innerHTML = Math.round(targetLevel * currentProgression) + '%';
                });
              }
            });
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.05 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className={`glass-card p-8 rounded-2xl border ${category.color} transition-all duration-300 group hover:border-primary/30 ${category.glowColor}`}
              >
                {/* Title & Icon Header */}
                <div className="flex items-center gap-3 mb-6">
                  <motion.div 
                    animate={{ y: [0, -4, 0], rotate: [0, 5, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-200 group-hover:text-white transition-colors duration-300"
                  >
                    <Icon className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300 text-primary" />
                  </motion.div>
                  <h3 className="text-lg font-bold text-white tracking-wide">
                    {category.title}
                  </h3>
                </div>

                {/* Skill Badges with Progress */}
                <div className="flex flex-col gap-4">
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="w-full">
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-xs font-medium text-slate-300">{skill.name}</span>
                        <span className="skill-percentage text-[10px] font-bold text-primary/80" data-target={skill.level}>0%</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="skill-progress-bar h-full rounded-full bg-gradient-to-r from-primary to-secondary w-0"
                          data-level={skill.level}
                        />
                      </div>
                    </div>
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
