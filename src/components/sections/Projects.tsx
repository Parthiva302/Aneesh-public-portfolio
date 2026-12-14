"use client";

import Link from "next/link";
import { Github, ExternalLink, ArrowUpRight, Sparkles } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { TiltedCard } from "../ui/TiltedCard";
import { Magnet } from "../ui/Magnet";
import { ScrollReveal } from "../ui/ScrollReveal";

function ProjectCard({ project, isLead = false }: { project: ProjectItem; isLead?: boolean }) {
  return (
    <TiltedCard className={`group project-card ${isLead ? "md:col-span-2" : ""}`}>
      <div className="relative h-full rounded-2xl glass-card p-7 sm:p-8 overflow-hidden flex flex-col justify-between gap-6">
        {/* Top Accent Hairline */}
        <div
          className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${project.accent} opacity-70 group-hover:opacity-100 transition-opacity`}
        />

        {/* Subtle Ambient Glow */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-10 group-hover:opacity-25 transition-opacity duration-500"
          style={{ background: project.accentHex }}
        />

        <div className="space-y-5 relative z-10">
          {/* Category & Action Row */}
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/[0.04] border border-white/10 text-slate-300">
              {isLead && <Sparkles className="w-3 h-3 text-violet-400" />}
              {project.category}
            </span>

            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-white transition-colors"
            >
              Details
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Title & Tagline */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight group-hover:text-violet-300 transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-cyan-300/90 font-medium mt-1">{project.tagline}</p>
          </div>

          {/* Description */}
          <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-3xl">
            {project.description}
          </p>

          {/* Highlights for lead project or compact list */}
          {isLead && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
              {project.highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-center gap-2 text-xs text-slate-200 bg-white/[0.03] border border-white/8 rounded-lg px-3 py-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom: Tech Tags + Links */}
        <div className="space-y-5 relative z-10 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-[11px] font-mono bg-white/[0.03] border border-white/10 text-slate-300 px-2.5 py-1 rounded"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/8">
            <Magnet strength={0.12}>
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-white/8 hover:bg-white/15 border border-white/12 px-3.5 py-2 rounded-lg transition-colors"
              >
                Case Study
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </Magnet>

            <Magnet strength={0.12}>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </Magnet>

            {project.demo && (
              <Magnet strength={0.12}>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              </Magnet>
            )}
          </div>
        </div>
      </div>
    </TiltedCard>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-28 relative overflow-hidden px-6 lg:px-12 bg-surface border-t border-white/5">
      <div className="absolute bottom-0 right-1/4 w-[480px] h-[480px] bg-blue-600/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal className="mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-blue-400">
            <span className="w-6 h-[1px] bg-blue-400/70" />
            <span>03 / Selected Engineering Works</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight">
            AI Platforms &amp; Full-Stack Applications
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
            Production web applications and AI-powered systems engineered with React, Next.js, TypeScript, Node.js, and modern LLM APIs.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} isLead={idx === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
