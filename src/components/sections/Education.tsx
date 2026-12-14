"use client";

import { Award, BookOpen, Landmark, Star, Trophy } from "lucide-react";
import { CERTIFICATIONS, PROFILE } from "@/data/portfolio";
import { ScrollReveal } from "../ui/ScrollReveal";
import { TiltedCard } from "../ui/TiltedCard";

export default function Education() {
  return (
    <section id="education" className="py-28 relative overflow-hidden px-6 lg:px-12 bg-background border-t border-white/5">
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-blue-600/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal className="mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-blue-400">
            <span className="w-6 h-[1px] bg-blue-400/70" />
            <span>06 / Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight">
            Education &amp; Certifications
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* University Card */}
          <div className="lg:col-span-5">
            <TiltedCard>
              <div className="glass-card rounded-2xl p-8 relative overflow-hidden space-y-6">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-violet-500 via-blue-500 to-cyan-400" />

                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-cyan-300">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                      University
                    </span>
                    <h3 className="text-xl font-bold text-white">{PROFILE.university}</h3>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-mono text-slate-400 block">Degree</span>
                    <p className="text-sm sm:text-base font-medium text-white">
                      Bachelor of Technology (B.Tech)
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 block">Specialization</span>
                    <p className="text-sm sm:text-base font-medium text-slate-200">
                      Computer Science Engineering (AI &amp; Future Technologies)
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 block">Academic Standing</span>
                    <p className="text-2xl font-mono font-bold text-cyan-300 mt-0.5">
                      {PROFILE.cgpa} CGPA
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/8 space-y-2.5 text-xs text-slate-300">
                  <div className="flex items-center gap-2.5">
                    <Star className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Strong academic performance in core CS &amp; AI coursework</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>AI-focused curriculum &amp; applied ML engineering</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Trophy className="w-4 h-4 text-violet-400 shrink-0" />
                    <span>Active hackathon builder &amp; open-source contributor</span>
                  </div>
                </div>
              </div>
            </TiltedCard>
          </div>

          {/* Certifications Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CERTIFICATIONS.map((cert) => (
              <TiltedCard key={`${cert.issuer}-${cert.name}`}>
                <div className="glass-card rounded-2xl p-6 h-full flex flex-col justify-between gap-5 relative overflow-hidden">
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{ background: cert.accent }}
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-300 px-2.5 py-1 rounded bg-white/[0.04] border border-white/10">
                      {cert.issuer}
                    </span>
                    <Award className="w-4 h-4 text-cyan-400" />
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-white leading-snug">{cert.name}</h4>
                    <p className="text-[11px] font-mono text-slate-400 mt-2">Verified Credential</p>
                  </div>
                </div>
              </TiltedCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
