"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Code, Rocket, Globe } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { ScrollReveal } from "../ui/ScrollReveal";

gsap.registerPlugin(ScrollTrigger);

const icons = [Code, Rocket, Briefcase, Globe];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".exp-timeline-item", {
        opacity: 0,
        y: 28,
        duration: 0.7,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="py-28 relative overflow-hidden px-6 lg:px-12 bg-surface border-t border-white/5">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-violet-600/8 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <ScrollReveal className="mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-violet-400">
            <span className="w-6 h-[1px] bg-violet-400/70" />
            <span>05 / Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight">
            Engineering &amp; Open-Source Journey
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-xl">
            Verified internships, open-source contributions, and product engineering roles.
          </p>
        </ScrollReveal>

        <div ref={containerRef} className="relative pl-7 sm:pl-10 space-y-8 border-l border-white/10">
          {EXPERIENCES.map((exp, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div key={`${exp.company}-${exp.role}`} className="exp-timeline-item relative group">
                {/* Node */}
                <span
                  className="absolute -left-[43px] sm:-left-[55px] top-6 w-8 h-8 rounded-lg flex items-center justify-center border border-white/15 bg-[#070b14] text-white shadow-lg"
                  style={{ boxShadow: `0 0 20px -4px ${exp.accent}` }}
                >
                  <Icon className="w-4 h-4" />
                </span>

                <div className="glass-card rounded-2xl p-6 sm:p-7 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-violet-300 transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-cyan-300 font-medium">{exp.company}</p>
                    </div>
                    <span className="text-xs font-mono text-slate-300 bg-white/[0.04] border border-white/10 px-3 py-1 rounded self-start sm:self-center">
                      {exp.duration}
                    </span>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">{exp.description}</p>

                  <ul className="space-y-2">
                    {exp.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-1.5 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/8">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono bg-white/[0.03] border border-white/10 text-slate-300 px-2.5 py-0.5 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
