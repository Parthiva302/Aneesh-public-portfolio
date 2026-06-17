"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";

// Dynamically import R3F Canvas to avoid SSR issues
const HeroCanvas = dynamic(() => import("../canvas/HeroCanvas"), { ssr: false });

export default function Hero() {
  // Parallax tilt effect for the portrait image
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Map mouse positions to rotational degrees
  const rotateX = useTransform(y, [-300, 300], [15, -15]);
  const rotateY = useTransform(x, [-300, 300], [-15, 15]);

  function handleMouse(event: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left - width / 2;
    const mouseY = event.clientY - rect.top - height / 2;
    x.set(mouseX);
    y.set(mouseY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden px-6 lg:px-12 bg-radial-gradient">
      {/* 3D R3F Canvas background */}
      <HeroCanvas />

      {/* Grid container */}
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Column: Copy & Actions */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          {/* Current Focus Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border-white/5 text-xs font-medium text-blue-400"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span>Current Focus: Building NextStep AI</span>
          </motion.div>

          {/* Heading */}
          <div className="space-y-2">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white"
            >
              B. Parthiva Aneesh
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl sm:text-2xl font-semibold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-primary via-indigo-400 to-secondary"
            >
              AI Engineer & Full Stack Developer
            </motion.h2>
          </div>

          {/* Bio Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg text-muted max-w-xl leading-relaxed"
          >
            Building intelligent AI-powered products that solve real-world problems and help students discover their next step. Specializing in LLMs, RAG, and AI Agents.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={() => scrollToSection("projects")}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold tracking-wide bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/95 hover:to-indigo-600/95 text-white shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 transform active:scale-95 cursor-pointer"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="/Parthiva_Aneesh_Resume.pdf"
              download
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold tracking-wide glass hover:bg-white/10 text-white border-white/10 hover:border-white/20 transition-all duration-300"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>

            <button
              onClick={() => scrollToSection("contact")}
              className="flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-white transition-colors duration-200 ml-2 group"
            >
              Contact Me
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Right Column: Interactive Portrait */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96"
            style={{ perspective: 1000 }}
          >
            {/* Background Glow */}
            <div className="absolute -inset-2 bg-gradient-to-r from-primary to-secondary rounded-full opacity-30 blur-2xl animate-pulse-slow" />

            {/* Parallax Container */}
            <motion.div
              className="w-full h-full rounded-full overflow-hidden border-2 border-white/10 shadow-2xl relative cursor-pointer"
              onMouseMove={handleMouse}
              onMouseLeave={handleMouseLeave}
              style={{ rotateX, rotateY }}
            >
              <Image
                src="/portrait.jpg"
                alt="B. Parthiva Aneesh"
                fill
                priority
                sizes="(max-width: 768px) 288px, (max-width: 1024px) 320px, 384px"
                className="object-cover transition-transform duration-300 hover:scale-105"
              />
              {/* Overlay Glass Reflection */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
            </motion.div>
          </motion.div>
        </div>

      </div>

      {/* Bottom decoration */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
        <span className="text-[10px] uppercase tracking-widest text-muted">Scroll to explore</span>
        <div className="w-1.5 h-6 rounded-full bg-white/20 relative">
          <div className="w-1.5 h-2 rounded-full bg-white absolute top-1" />
        </div>
      </div>
    </section>
  );
}
