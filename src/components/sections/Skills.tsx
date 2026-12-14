"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BrainCircuit, Bot, Monitor, Server, Database, Wrench } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";
import { ScrollReveal } from "../ui/ScrollReveal";
import { TiltedCard } from "../ui/TiltedCard";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "ai-ml": BrainCircuit,
  "llms-agents": Bot,
  frontend: Monitor,
  backend: Server,
  databases: Database,
  tools: Wrench,
};

export default function Skills() {
  const [selectedDomain, setSelectedDomain] = useState<string>("all");

  const visibleGroups =
    selectedDomain === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedDomain);

  return (
    <section id="skills" className="py-28 relative overflow-hidden px-6 lg:px-12 bg-background border-t border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-cyan-500/6 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <ScrollReveal className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-cyan-400">
              <span className="w-6 h-[1px] bg-cyan-400/70" />
              <span>04 / Technical Stack</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight">
              Technology Architecture
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-xl">
              Core engineering capabilities across AI systems, LLM orchestration, full-stack web architecture, and cloud databases.
            </p>
          </ScrollReveal>

          {/* Interactive Domain Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedDomain("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all cursor-pointer ${
                selectedDomain === "all"
                  ? "bg-violet-500/20 border-violet-400/50 text-white"
                  : "bg-white/[0.02] border-white/10 text-slate-400 hover:text-white"
              }`}
            >
              All Domains
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                onClick={() => setSelectedDomain(group.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all cursor-pointer ${
                  selectedDomain === group.id
                    ? "bg-violet-500/20 border-violet-400/50 text-white"
                    : "bg-white/[0.02] border-white/10 text-slate-400 hover:text-white"
                }`}
              >
                {group.title}
              </button>
            ))}
          </div>
        </div>

        {/* 6-Domain Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleGroups.map((group, idx) => {
            const Icon = iconMap[group.id] ?? BrainCircuit;
            return (
              <TiltedCard key={group.id} className="h-full">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="glass-card rounded-2xl p-6 h-full flex flex-col justify-between gap-6 relative overflow-hidden group"
                >
                  <div
                    className="absolute -top-16 -right-16 w-36 h-36 rounded-full blur-2xl opacity-15 group-hover:opacity-30 transition-opacity pointer-events-none"
                    style={{ background: group.accent }}
                  />

                  <div className="space-y-4 relative z-10">
                    <div className="flex items-center justify-between">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/10 bg-white/[0.04]"
                        style={{ color: group.accent }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                        {group.items.length} Technologies
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-white tracking-tight">{group.title}</h3>
                      <p className="text-xs text-slate-400 mt-1">{group.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 relative z-10">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.035] border border-white/8 text-slate-200 group-hover:border-white/15 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </TiltedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
