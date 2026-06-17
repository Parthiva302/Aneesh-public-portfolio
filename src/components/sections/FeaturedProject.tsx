"use client";

import { motion } from "framer-motion";
import { Check, Github, ExternalLink, Activity, Sparkles, AlertCircle, TrendingUp } from "lucide-react";

const features = [
  "Resume Analysis & Feedback",
  "AI Career Path Guidance",
  "Placement Readiness Score",
  "Skill Gap Detection",
  "Personalized Learning Paths",
  "AI Opportunity Matching",
];

const techStack = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "OpenAI",
  "PostgreSQL",
];

export default function FeaturedProject() {
  return (
    <section id="featured-project" className="py-24 relative overflow-hidden px-6 lg:px-12 bg-surface">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="text-center md:text-left mb-16 space-y-3">
          <h3 className="text-xs uppercase tracking-widest text-primary font-semibold">Featured Project</h3>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            NextStep AI
          </h2>
          <p className="text-lg text-blue-400 font-medium">Your Next Step, Powered by AI</p>
        </div>

        {/* Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Product Story */}
          <div className="lg:col-span-6 space-y-8">
            {/* Problem & Solution */}
            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-500 bg-rose-500/10 px-2.5 py-1 rounded-md">
                  The Problem
                </span>
                <p className="text-slate-300 mt-2.5 text-base sm:text-lg">
                  Students struggle to understand their career readiness and receive fragmented guidance across multiple disconnected platforms.
                </p>
              </div>
              <div className="pt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-md">
                  The Solution
                </span>
                <p className="text-slate-300 mt-2.5 text-base sm:text-lg">
                  An AI-powered student career intelligence platform providing unified, personalized insights, skill-gap analysis, and actionable learning roadmaps.
                </p>
              </div>
            </div>

            {/* Features list */}
            <div>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                Core Features
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-sm text-slate-300">
                    <div className="w-5 h-5 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/5 text-slate-300 hover:border-primary/20 hover:text-white transition-all duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://github.com/Parthiva302"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-white text-background hover:bg-slate-200 transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub Repos
              </a>
              <a
                href="#"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold glass border-white/10 text-white hover:bg-white/5 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            </div>
          </div>

          {/* Right Side: Interactive Mockup Dashboard */}
          <div className="lg:col-span-6 flex justify-center w-full">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-lg rounded-2xl glass border border-white/10 overflow-hidden shadow-2xl relative"
            >
              {/* Browser bar */}
              <div className="h-10 border-b border-white/5 bg-background/40 flex items-center px-4 justify-between">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="text-[10px] text-muted font-mono tracking-widest">NEXTSTEP.AI</div>
                <div className="w-6" />
              </div>

              {/* Mock Dashboard Body */}
              <div className="p-6 bg-[#090D1C] space-y-6">
                
                {/* Header widget */}
                <div className="flex justify-between items-center">
                  <div>
                    <h5 className="text-sm font-bold text-white">Student Dashboard</h5>
                    <p className="text-[10px] text-muted">Welcome back, B. Parthiva Aneesh</p>
                  </div>
                  <span className="text-xs bg-primary/20 text-indigo-300 border border-primary/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-primary" /> Premium Plan
                  </span>
                </div>

                {/* Main Widgets row */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Score Widget */}
                  <div className="glass-card p-4 rounded-xl bg-white/5 border-white/5 flex flex-col justify-between h-28">
                    <div className="flex justify-between items-center text-muted">
                      <span className="text-[10px] font-semibold uppercase tracking-wider">Placement Score</span>
                      <Activity className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <span className="text-3xl font-bold text-white">88%</span>
                      <span className="text-[9px] text-emerald-400 block">+4.2% from last week</span>
                    </div>
                  </div>

                  {/* Skills Widget */}
                  <div className="glass-card p-4 rounded-xl bg-white/5 border-white/5 flex flex-col justify-between h-28">
                    <div className="flex justify-between items-center text-muted">
                      <span className="text-[10px] font-semibold uppercase tracking-wider">Skill Gaps</span>
                      <AlertCircle className="w-4 h-4 text-rose-400" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[9px] text-slate-300">
                        <span>TypeScript API design</span>
                        <span className="text-rose-400">High Priority</span>
                      </div>
                      <div className="flex justify-between text-[9px] text-slate-300">
                        <span>System Architecture</span>
                        <span className="text-amber-400">Medium</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI Recommendations widget */}
                <div className="glass-card p-4 rounded-xl bg-white/5 border-white/5 space-y-3">
                  <div className="flex items-center gap-2 text-[10px] font-semibold text-white uppercase tracking-wider">
                    <TrendingUp className="w-4 h-4 text-primary" /> Recommended Roadmap
                  </div>
                  <div className="space-y-2">
                    <div className="bg-background/50 border border-white/5 p-2 rounded-lg flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded font-mono">STEP 1</span>
                        <span className="text-xs text-white">Optimize REST API endpoints</span>
                      </div>
                      <span className="text-[10px] text-emerald-400">90% match</span>
                    </div>
                    <div className="bg-background/50 border border-white/5 p-2 rounded-lg flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded font-mono">STEP 2</span>
                        <span className="text-xs text-white">Integrate OpenAI Embeddings</span>
                      </div>
                      <span className="text-[10px] text-emerald-400">98% match</span>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
