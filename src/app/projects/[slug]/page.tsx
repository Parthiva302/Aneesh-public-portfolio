import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github, CheckCircle2, Layers } from "lucide-react";
import { PROOFNEST_DATA, PROJECTS } from "@/data/portfolio";
import ProofNestShowcase from "@/components/sections/ProofNestShowcase";

export function generateStaticParams() {
  return [{ slug: "proofnest" }, ...PROJECTS.map((p) => ({ slug: p.slug }))];
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "proofnest") {
    return (
      <main className="min-h-screen bg-background text-text pt-12 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Link
            href="/#proofnest"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition-colors mb-10"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>

          <div className="glass-card rounded-2xl p-8 sm:p-10 mb-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-violet-300 bg-violet-500/10 border border-violet-500/25 px-3 py-1 rounded">
                Flagship Full-Stack &amp; AI Case Study
              </span>
              <a
                href={PROOFNEST_DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-white glass px-4 py-2 rounded-lg border-white/15 hover:bg-white/10"
              >
                <Github className="w-4 h-4" />
                View on GitHub
              </a>
            </div>

            <h1 className="text-4xl sm:text-5xl font-display font-bold text-white tracking-tight">
              {PROOFNEST_DATA.title}
            </h1>
            <p className="text-lg text-cyan-300 font-medium">{PROOFNEST_DATA.tagline}</p>
            <p className="text-slate-300 max-w-3xl leading-relaxed">
              {PROOFNEST_DATA.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-white/10">
              <div className="p-4 rounded-xl bg-white/[0.025] border border-white/8">
                <span className="text-[11px] font-mono text-slate-400 uppercase">Frontend</span>
                <p className="text-sm text-white font-medium mt-1">React, JavaScript, Tailwind CSS</p>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.025] border border-white/8">
                <span className="text-[11px] font-mono text-slate-400 uppercase">Backend &amp; Data</span>
                <p className="text-sm text-white font-medium mt-1">Node.js, Express, MongoDB Atlas, Mongoose</p>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.025] border border-white/8">
                <span className="text-[11px] font-mono text-slate-400 uppercase">Intelligence</span>
                <p className="text-sm text-white font-medium mt-1">OCR &amp; Conversational AI APIs</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Interactive Product Walkthrough */}
        <ProofNestShowcase />
      </main>
    );
  }

  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background text-text py-16 px-6 lg:px-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="max-w-5xl mx-auto relative z-10 space-y-10">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>

        <div className="glass-card rounded-2xl p-8 sm:p-10 space-y-6 relative overflow-hidden">
          <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${project.accent}`} />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-300 bg-white/[0.04] border border-white/10 px-3 py-1 rounded">
              {project.category}
            </span>

            <div className="flex items-center gap-3">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-white glass px-4 py-2 rounded-lg border-white/15 hover:bg-white/10"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 rounded-lg"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              )}
            </div>
          </div>

          <div>
            <h1 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-cyan-300 font-medium mt-2">{project.tagline}</p>
          </div>

          <p className="text-slate-300 leading-relaxed text-base">{project.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4">
            <div className="p-5 rounded-xl bg-white/[0.025] border border-white/8 space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-rose-400">
                Problem
              </span>
              <p className="text-sm text-slate-300 leading-relaxed">{project.problem}</p>
            </div>
            <div className="p-5 rounded-xl bg-white/[0.025] border border-white/8 space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                Solution
              </span>
              <p className="text-sm text-slate-300 leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <h2 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-violet-400" />
              Key Capabilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 p-3 rounded-lg bg-white/[0.025] border border-white/8 text-sm text-slate-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-white/10">
            <h2 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded text-xs font-mono bg-white/[0.04] border border-white/10 text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
