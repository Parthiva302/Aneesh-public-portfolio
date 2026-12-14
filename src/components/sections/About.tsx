"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, Cpu, Layers, Sparkles } from "lucide-react";
import { PROFILE, SKILL_GROUPS } from "@/data/portfolio";
import { ScrollReveal } from "../ui/ScrollReveal";
import { WebGLGuard } from "../canvas/WebGLBoundary";
import type { ConstellationNode } from "../canvas/TechConstellationCanvas";

const TechConstellationCanvas = dynamic(() => import("../canvas/TechConstellationCanvas"), {
  ssr: false,
  loading: () => <ConstellationFallback />,
});

function ConstellationFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-48 h-48 rounded-full border border-violet-500/25 flex items-center justify-center">
        <div className="w-28 h-28 rounded-full border border-cyan-400/30 flex items-center justify-center">
          <Cpu className="w-8 h-8 text-violet-400" />
        </div>
      </div>
    </div>
  );
}

const constellationNodes: ConstellationNode[] = [
  { id: "ai-ml", label: "AI & ML", color: "#8B5CF6", position: [0, 1.45, 0.2] },
  { id: "llms-agents", label: "LLMs & Agents", color: "#06B6D4", position: [1.45, 0.65, -0.3] },
  { id: "frontend", label: "Frontend", color: "#3B82F6", position: [1.3, -0.95, 0.35] },
  { id: "backend", label: "Backend", color: "#A855F7", position: [0, -1.5, -0.2] },
  { id: "databases", label: "Databases", color: "#10B981", position: [-1.4, -0.8, 0.25] },
  { id: "tools", label: "Tools & DevOps", color: "#F59E0B", position: [-1.35, 0.75, -0.25] },
];

export default function About() {
  const [activeId, setActiveId] = useState<string>("llms-agents");
  const activeGroup = SKILL_GROUPS.find((g) => g.id === activeId) ?? SKILL_GROUPS[1];

  return (
    <section id="about" className="py-28 relative overflow-hidden px-6 lg:px-12 bg-surface border-t border-white/5">
      <div className="absolute top-0 right-1/4 w-[440px] h-[440px] bg-violet-600/8 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <ScrollReveal className="mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-cyan-400">
            <span className="w-6 h-[1px] bg-cyan-400/60" />
            <span>01 / Identity & Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight">
            Engineering Intelligence Into Real Products
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left: Profile + Academic Credentials + Interests */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="glass-card rounded-2xl p-7 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-white/15 shrink-0">
                  <Image
                    src="/portrait.jpg"
                    alt={PROFILE.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">{PROFILE.name}</h3>
                  <p className="text-sm text-violet-300 font-medium mt-0.5">{PROFILE.role}</p>
                  <p className="text-xs font-mono text-slate-400 mt-1">
                    {PROFILE.university} • {PROFILE.degree}
                  </p>
                </div>
              </div>

              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                I am a Computer Science Engineering student specializing in{" "}
                <span className="text-white font-medium">AI &amp; Future Technologies</span> at{" "}
                <span className="text-white font-medium">{PROFILE.university}</span> with a{" "}
                <span className="text-cyan-300 font-semibold">{PROFILE.cgpa} CGPA</span>. My work
                sits at the intersection of LLM orchestration, Retrieval-Augmented Generation (RAG),
                autonomous AI agents, and resilient full-stack engineering.
              </p>

              {/* Verified Academic Snapshot */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3.5">
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                    <GraduationCap className="w-3.5 h-3.5 text-violet-400" />
                    <span>CGPA</span>
                  </div>
                  <div className="text-lg font-bold text-white font-mono">{PROFILE.cgpa}</div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3.5">
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Specialization</span>
                  </div>
                  <div className="text-xs font-semibold text-white leading-snug">AI &amp; Future Tech</div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3.5">
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                    <Layers className="w-3.5 h-3.5 text-blue-400" />
                    <span>Focus</span>
                  </div>
                  <div className="text-xs font-semibold text-white leading-snug">LLMs, RAG &amp; Full Stack</div>
                </div>
              </div>
            </div>

            {/* Core Interests */}
            <div className="glass-card rounded-2xl p-6">
              <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-slate-400 mb-4">
                Core Engineering Interests
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PROFILE.interests.map((interest) => (
                  <div
                    key={interest}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-white/[0.025] border border-white/5 text-xs sm:text-sm text-slate-200"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                    <span>{interest}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Interactive 3D Technology Constellation */}
          <div className="lg:col-span-6 glass-card rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden min-h-[460px]">
            <div className="flex items-center justify-between gap-4 z-10">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-violet-300">
                  Interactive 3D Constellation
                </span>
                <h3 className="text-lg font-semibold text-white mt-0.5">
                  Click any node to inspect stack
                </h3>
              </div>
              <span className="text-[11px] font-mono text-slate-400 border border-white/10 px-2.5 py-1 rounded">
                3D WebGL
              </span>
            </div>

            {/* 3D Canvas */}
            <div className="h-[270px] sm:h-[300px] w-full relative my-2">
              <WebGLGuard fallback={<ConstellationFallback />}>
                <TechConstellationCanvas
                  nodes={constellationNodes}
                  activeId={activeId}
                  onSelect={setActiveId}
                />
              </WebGLGuard>
            </div>

            {/* Domain Selector Pills + Active Domain Readout */}
            <div className="space-y-3 z-10">
              <div className="flex flex-wrap gap-1.5">
                {SKILL_GROUPS.map((group) => {
                  const isActive = group.id === activeId;
                  return (
                    <button
                      key={group.id}
                      onClick={() => setActiveId(group.id)}
                      className={`px-2.5 py-1 rounded text-[11px] font-mono transition-all cursor-pointer border ${
                        isActive
                          ? "bg-white/10 text-white border-violet-400/50"
                          : "bg-white/[0.02] text-slate-400 border-white/5 hover:text-white"
                      }`}
                    >
                      {group.title}
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={activeGroup.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="rounded-xl bg-black/40 border border-white/8 p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-white">{activeGroup.title}</span>
                  <span className="text-[11px] font-mono text-slate-400">{activeGroup.subtitle}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeGroup.items.map((item) => (
                    <span
                      key={item}
                      className="text-[11px] px-2 py-0.5 rounded bg-white/5 border border-white/8 text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
