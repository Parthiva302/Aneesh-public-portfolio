import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import FeaturedProject from "@/components/sections/FeaturedProject";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-text selection:bg-primary/30 selection:text-white">
      {/* Floating Header Navigation */}
      <Navbar />

      {/* Main Sections */}
      <Hero />
      <About />
      <FeaturedProject />
      <Projects />
      <Skills />
      <Experience />
      <Education />
      <Contact />

      {/* Premium Footer */}
      <footer className="py-12 border-t border-white/5 bg-background relative overflow-hidden px-6 lg:px-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          
          {/* Logo & Slogan */}
          <div className="text-center md:text-left space-y-1">
            <span className="font-display font-semibold tracking-wider text-base bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              B. PARTHIVA ANEESH
            </span>
            <p className="text-xs text-muted">AI Engineer. Builder. Problem Solver. Future Founder.</p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/Parthiva302"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-white transition-colors duration-200"
              aria-label="GitHub Profile"
            >
              <Github className="w-4.5 h-4.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/parthiva-aneesh/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-white transition-colors duration-200"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </a>
            <a
              href="mailto:parthivaaneesh@gmail.com"
              className="text-muted hover:text-white transition-colors duration-200"
              aria-label="Email Me"
            >
              <Mail className="w-4.5 h-4.5" />
            </a>
          </div>

          {/* Copyright info */}
          <div className="text-xs text-muted text-center md:text-right">
            <span>&copy; {new Date().getFullYear()} B. Parthiva Aneesh. All rights reserved.</span>
          </div>

        </div>
      </footer>
    </main>
  );
}
