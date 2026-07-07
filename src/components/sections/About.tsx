"use client";

import { motion } from "framer-motion";
import { GraduationCap, Cpu, Award, GitMerge, CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "../ui/ScrollReveal";

const stats = [
  {
    icon: GraduationCap,
    value: "9.08 CGPA",
    title: "Academic Excellence",
    description: "SRM University AP",
    color: "from-blue-500 to-indigo-500",
  },
  {
    icon: Cpu,
    value: "Multiple",
    title: "AI Projects Built",
    description: "NextStep, AI Interview & more",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Award,
    value: "Certifications",
    title: "Industry Verified",
    description: "Google, Hugging Face, AWS",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: GitMerge,
    value: "Open Source",
    title: "Contributions",
    description: "Active GitHub Builder",
    color: "from-emerald-500 to-teal-500",
  },
];

const interests = [
  "Artificial Intelligence",
  "Large Language Models",
  "AI Agents",
  "Retrieval-Augmented Generation (RAG)",
  "Full Stack Development",
  "Modern Web Technologies",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
} as const;

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
} as const;

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden px-6 lg:px-12 bg-background">
      {/* Background radial highlight */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <ScrollReveal className="text-center md:text-left mb-16 space-y-3">
          <h3 className="text-xs uppercase tracking-widest text-primary font-semibold">About Me</h3>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Turning Ideas Into Intelligent Products
          </h2>
        </ScrollReveal>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Bio & Interests */}
          <div className="lg:col-span-6 space-y-6 text-muted text-base sm:text-lg leading-relaxed">
            <ScrollReveal delay={0.2}>
              <p>
                I am a Computer Science Engineering student specializing in{" "}
                <span className="text-white font-medium">AI & Future Technologies</span> at{" "}
                <span className="text-white font-medium">SRM University AP</span> with a CGPA of 9.08.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <p>
                I enjoy building AI-powered applications, full-stack products, and intelligent systems
                that create meaningful impact. My focus lies at the intersection of robust backend
                architecture and cutting-edge artificial intelligence, resulting in seamless, intelligent
                user experiences.
              </p>
            </ScrollReveal>

            {/* Interests checklist */}
            <ScrollReveal delay={0.4} className="pt-4">
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                Core Interests
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {interests.map((interest, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>{interest}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right Side: Stats Cards Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full"
          >
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  variants={cardVariants}
                  whileHover={{ y: -5 }}
                  className="glass-card p-6 rounded-2xl flex flex-col justify-between h-44 hover:shadow-lg relative overflow-hidden group"
                >
                  {/* Subtle hover gradient background */}
                  <div className={`absolute -right-12 -bottom-12 w-28 h-28 rounded-full bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500`} />
                  
                  <div>
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 w-fit mb-4 text-slate-200 group-hover:text-primary transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-2xl font-bold text-white tracking-tight block">
                      {stat.value}
                    </span>
                    <span className="text-sm font-semibold text-slate-200 mt-1 block">
                      {stat.title}
                    </span>
                  </div>
                  <span className="text-xs text-muted">
                    {stat.description}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
