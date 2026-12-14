import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import ProofNestShowcase from "@/components/sections/ProofNestShowcase";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";
import { Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-text selection:bg-violet-500/30 selection:text-white">
      <Navbar />

      <Hero />
      <About />
      <ProofNestShowcase />
      <Projects />
      <Skills />
      <Experience />
      <Education />
      <Contact />

      <footer className="py-12 border-t border-white/8 bg-background relative overflow-hidden px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="text-center md:text-left space-y-1">
            <span className="font-mono font-semibold tracking-wider text-sm text-white">
              {PROFILE.name.toUpperCase()}
            </span>
            <p className="text-xs text-slate-400">
              {PROFILE.role} • {PROFILE.university}
            </p>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="Email Me"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <div className="text-xs text-slate-400 text-center md:text-right font-mono">
            <span>&copy; {new Date().getFullYear()} {PROFILE.name}</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
