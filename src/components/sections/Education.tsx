"use client";

import { motion } from "framer-motion";
import { Trophy, Award, Landmark, BookOpen, Star } from "lucide-react";

interface Certification {
  name: string;
  issuer: string;
  color: string;
  icon: React.ReactNode;
}

const certifications: Certification[] = [
  {
    name: "AI Agents Fundamentals",
    issuer: "Hugging Face",
    color: "from-yellow-400 to-amber-500",
    icon: (
      <span className="text-3xl select-none">🤗</span>
    )
  },
  {
    name: "AI Fluency Framework & Foundations",
    issuer: "Anthropic",
    color: "from-zinc-700 to-stone-900",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#191919" />
        <path d="M7 17L11.5 6H12.5L17 17H15.2L12 9L8.8 17H7ZM9.5 13H14.5V14.2H9.5V13Z" fill="#FBF9F6" />
      </svg>
    )
  },
  {
    name: "Prompt Engineering Guide",
    issuer: "Google",
    color: "from-blue-600 to-red-500",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.87-2.6-2.87-4.53 0-6.63z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
      </svg>
    )
  },
  {
    name: "Introduction to Generative AI Studio",
    issuer: "Simplilearn",
    color: "from-blue-500 to-orange-500",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="4" width="4" height="16" rx="1.5" fill="#2563EB" />
        <rect x="11" y="9" width="4" height="11" rx="1.5" fill="#3B82F6" />
        <rect x="17" y="6" width="4" height="14" rx="1.5" fill="#F97316" />
      </svg>
    )
  },
  {
    name: "Claude 101",
    issuer: "Anthropic",
    color: "from-amber-800 to-stone-900",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#191919" />
        <path d="M7 17L11.5 6H12.5L17 17H15.2L12 9L8.8 17H7ZM9.5 13H14.5V14.2H9.5V13Z" fill="#FBF9F6" />
      </svg>
    )
  }
];

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden px-6 lg:px-12 bg-surface">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center md:text-left mb-16 space-y-3">
          <h3 className="text-xs uppercase tracking-widest text-primary font-semibold">Credentials</h3>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Education & Certifications
          </h2>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Education */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-8 rounded-2xl relative overflow-hidden h-full">
              {/* Decorative vertical line */}
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-secondary" />

              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-200">
                  <Landmark className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-muted">University</h4>
                  <h3 className="text-lg font-bold text-white">SRM University AP</h3>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h5 className="text-sm font-semibold text-slate-200">Degree</h5>
                  <p className="text-sm text-slate-300">Bachelor of Technology (B.Tech)</p>
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-slate-200">Specialization</h5>
                  <p className="text-sm text-slate-300">Computer Science Engineering (AI & Future Technologies)</p>
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-slate-200">Grade</h5>
                  <p className="text-sm text-primary font-bold">9.08 CGPA</p>
                </div>
              </div>

              <div className="pt-6 border-t border-white/5 mt-6 space-y-3">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Star className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Strong academic performance</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <BookOpen className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>AI-focused curriculum & advanced ML research</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Trophy className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Continuous learning mindset & hackathon enthusiast</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Certifications Horizontal Showcase */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
                Certifications
              </h4>
              <span className="text-xs text-muted">Swipe or scroll horizontally</span>
            </div>

            {/* Horizontal Scroll Area */}
            <div className="flex gap-4 overflow-x-auto pb-6 pt-2 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -6 }}
                  className="flex-shrink-0 w-64 glass-card p-6 rounded-2xl border border-white/5 relative overflow-hidden flex flex-col justify-between h-48 group"
                >
                  {/* Subtle top light bar */}
                  <div className={`absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r ${cert.color} opacity-80`} />
                  
                  {/* Card Icon */}
                  <div className="p-3 bg-white/5 w-fit rounded-xl border border-white/5 text-white mb-4 transition-transform group-hover:scale-110">
                    {cert.icon}
                  </div>

                  {/* Cert Info */}
                  <div>
                    <h5 className="text-sm font-bold text-white tracking-tight leading-snug group-hover:text-primary transition-colors">
                      {cert.name}
                    </h5>
                    <p className="text-[11px] text-muted font-medium mt-1">
                      {cert.issuer}
                    </p>
                  </div>

                  {/* Footer details */}
                  <div className="flex items-center gap-1 text-[10px] text-primary font-semibold mt-3">
                    <Award className="w-3.5 h-3.5" />
                    <span>Verified Credential</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
