"use client";

import dynamic from "next/dynamic";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Sparkles, Terminal } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Magnet } from "../ui/Magnet";
import { ScrambleText } from "../ui/HeroText";
import { WebGLGuard } from "../canvas/WebGLBoundary";

const HeroCanvas = dynamic(() => import("../canvas/HeroCanvas"), {
  ssr: false,
  loading: () => <HeroCanvasFallback />,
});

function HeroCanvasFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center relative">
      <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full border border-violet-500/25 flex items-center justify-center relative">
        <div className="w-40 h-40 sm:w-52 sm:h-52 rounded-full border border-blue-500/30 flex items-center justify-center animate-pulse-slow">
          <div className="w-20 h-20 rounded-2xl rotate-45 bg-gradient-to-br from-violet-500/30 via-blue-500/20 to-cyan-400/20 border border-white/15 backdrop-blur-md" />
        </div>
      </div>
    </div>
  );
}

const floatingNodes = [
  { label: "AI", sub: "Core Systems", x: "6%", y: "14%", depth: 18, accent: "border-violet-500/35 text-violet-300" },
  { label: "LLMs", sub: "Inference & Tuning", x: "72%", y: "10%", depth: 24, accent: "border-blue-500/35 text-blue-300" },
  { label: "RAG", sub: "Vector Retrieval", x: "78%", y: "48%", depth: 15, accent: "border-cyan-500/35 text-cyan-300" },
  { label: "Agents", sub: "Tool Orchestration", x: "62%", y: "82%", depth: 22, accent: "border-violet-400/35 text-violet-200" },
  { label: "React", sub: "Interactive UI", x: "2%", y: "62%", depth: 20, accent: "border-cyan-400/35 text-cyan-200" },
  { label: "Backend", sub: "Node & MongoDB", x: "18%", y: "86%", depth: 14, accent: "border-blue-400/35 text-blue-200" },
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 22 });

  const stageRotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const stageRotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden px-6 lg:px-12 bg-background"
    >
      {/* Architectural Grid & Atmospheric Lighting */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 -left-24 w-[520px] h-[520px] rounded-full bg-violet-600/12 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[480px] h-[480px] rounded-full bg-cyan-500/10 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center relative z-10">
        {/* Left Column: Typography, Identity, Actions */}
        <div className="lg:col-span-6 space-y-7">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-sm glass border-white/10 text-xs font-mono tracking-wider text-cyan-300"
          >
            <Terminal className="w-3.5 h-3.5 text-violet-400" />
            <span>SRM UNIVERSITY AP • B.TECH CSE (AI) • 9.08 CGPA</span>
          </motion.div>

          <div className="space-y-3">
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="text-4xl sm:text-5xl xl:text-6xl font-display font-bold tracking-tight text-white leading-[1.06]"
            >
              <ScrambleText text="B. PARTHIVA ANEESH." />
            </motion.h1>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="flex items-center gap-3 text-lg sm:text-2xl font-medium tracking-tight"
            >
              <span className="h-[1px] w-8 bg-gradient-to-r from-violet-500 to-cyan-400" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-300">
                {PROFILE.role}
              </span>
            </motion.div>
          </div>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="text-base sm:text-lg text-slate-300/90 max-w-xl leading-relaxed"
          >
            {PROFILE.intro}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="flex flex-wrap items-center gap-3.5 pt-1"
          >
            <Magnet>
              <button
                onClick={() => scrollToSection("proofnest")}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg text-sm font-semibold bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white shadow-[0_0_30px_-5px_rgba(139,92,246,0.5)] transition-all duration-300 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </button>
            </Magnet>

            <Magnet>
              <button
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold glass hover:bg-white/10 text-white border-white/15 transition-all duration-300 cursor-pointer"
              >
                Contact Me
              </button>
            </Magnet>

            <Magnet>
              <a
                href={PROFILE.resumePath}
                download
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white border border-white/10 hover:border-white/25 transition-colors"
              >
                <Download className="w-4 h-4" />
                Resume
              </a>
            </Magnet>
          </motion.div>

          {/* Direct Social Links */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex items-center gap-5 pt-2 text-xs font-mono text-slate-400"
          >
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4 text-violet-400" />
              github.com/Parthiva302
            </a>
            <span className="text-white/15">/</span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4 text-cyan-400" />
              LinkedIn
            </a>
          </motion.div>
        </div>

        {/* Right Column: Interactive 3D Centerpiece + Floating Tech Nodes */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          style={{
            perspective: 1200,
            rotateX: shouldReduceMotion ? 0 : stageRotateX,
            rotateY: shouldReduceMotion ? 0 : stageRotateY,
          }}
          className="lg:col-span-6 relative h-[420px] sm:h-[500px] lg:h-[560px] w-full flex items-center justify-center"
        >
          {/* Ambient halo behind 3D scene */}
          <div className="absolute inset-8 rounded-full bg-radial-glow pointer-events-none" />

          {/* WebGL 3D Neural Core */}
          <div className="w-full h-full relative z-10">
            <WebGLGuard fallback={<HeroCanvasFallback />}>
              <HeroCanvas />
            </WebGLGuard>
          </div>

          {/* Floating Mouse-Parallax Tech Nodes */}
          {floatingNodes.map((node, i) => (
            <FloatingTechNode
              key={node.label}
              node={node}
              index={i}
              smoothX={smoothX}
              smoothY={smoothY}
              reduced={Boolean(shouldReduceMotion)}
            />
          ))}
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <button
        onClick={() => scrollToSection("about")}
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 hover:text-white transition-colors cursor-pointer z-10"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.28em]">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5">
          <motion.span
            animate={shouldReduceMotion ? undefined : { y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-1 h-1.5 rounded-full bg-cyan-400"
          />
        </div>
      </button>
    </section>
  );
}

function FloatingTechNode({
  node,
  index,
  smoothX,
  smoothY,
  reduced,
}: {
  node: (typeof floatingNodes)[number];
  index: number;
  smoothX: ReturnType<typeof useSpring>;
  smoothY: ReturnType<typeof useSpring>;
  reduced: boolean;
}) {
  const tx = useTransform(smoothX, [-0.5, 0.5], [-node.depth, node.depth]);
  const ty = useTransform(smoothY, [-0.5, 0.5], [-node.depth, node.depth]);

  return (
    <motion.div
      style={{
        left: node.x,
        top: node.y,
        x: reduced ? 0 : tx,
        y: reduced ? 0 : ty,
      }}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.35 + index * 0.06 }}
      className={`hidden sm:flex flex-col px-3 py-2 rounded-lg glass border ${node.accent} absolute z-20 pointer-events-none shadow-lg`}
    >
      <span className="text-xs font-mono font-semibold tracking-wide">{node.label}</span>
      <span className="text-[10px] text-slate-400">{node.sub}</span>
    </motion.div>
  );
}
