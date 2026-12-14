"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  UploadCloud,
  ScanText,
  CheckSquare,
  Package,
  Bot,
  ArrowRight,
  ArrowUpRight,
  Github,
  FileText,
  Check,
  Search,
  Send,
  Sparkles,
  Calendar,
  Tag,
  Lock,
} from "lucide-react";
import { PROOFNEST_DATA } from "@/data/portfolio";
import { Magnet } from "../ui/Magnet";

gsap.registerPlugin(ScrollTrigger);

interface PurchaseRecord {
  id: string;
  productName: string;
  vendor: string;
  price: string;
  purchaseDate: string;
  category: string;
}

const INITIAL_RECORDS: PurchaseRecord[] = [
  {
    id: "rec-1",
    productName: "Keychron K2 Mechanical Keyboard",
    vendor: "Keychron Store",
    price: "$99.00",
    purchaseDate: "2026-02-14",
    category: "Hardware",
  },
  {
    id: "rec-2",
    productName: "Sony WH-1000XM5 Headphones",
    vendor: "AudioHub",
    price: "$348.00",
    purchaseDate: "2026-01-28",
    category: "Audio",
  },
  {
    id: "rec-3",
    productName: "LG UltraFine 27-inch Monitor",
    vendor: "DisplayDirect",
    price: "$429.00",
    purchaseDate: "2025-12-19",
    category: "Hardware",
  },
];

const stageIcons = [UploadCloud, ScanText, CheckSquare, Package, Bot];

export default function ProofNestShowcase() {
  const [activeStage, setActiveStage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [records, setRecords] = useState<PurchaseRecord[]>(INITIAL_RECORDS);
  const [draftItem, setDraftItem] = useState({
    productName: "Logitech MX Master 3S",
    vendor: "TechMart Retail",
    price: "$99.99",
    purchaseDate: "2026-03-04",
    category: "Hardware",
  });
  const [savedNotice, setSavedNotice] = useState(false);

  const [chatMessages, setChatMessages] = useState<Array<{ role: "user" | "assistant"; text: string }>>([
    {
      role: "assistant",
      text: "Hello! I'm the ProofNest AI Product Assistant. Ask me about your saved purchases, dates, or categories.",
    },
  ]);
  const [chatInput, setChatInput] = useState("");

  const sectionRef = useRef<HTMLElement>(null);
  const stageTriggerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();

  // 3D Browser Window Perspective Tilt
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const springX = useSpring(cardX, { stiffness: 120, damping: 20 });
  const springY = useSpring(cardY, { stiffness: 120, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);

  const handleWindowMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    cardX.set((e.clientX - rect.left) / rect.width - 0.5);
    cardY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleWindowMouseLeave = () => {
    cardX.set(0);
    cardY.set(0);
  };

  // GSAP ScrollTrigger for scroll-driven stage progression on desktop
  useEffect(() => {
    if (shouldReduceMotion) return;
    const ctx = gsap.context(() => {
      stageTriggerRefs.current.forEach((el, index) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => setActiveStage(index),
          onEnterBack: () => setActiveStage(index),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const handleConfirmSave = () => {
    const exists = records.some((r) => r.productName === draftItem.productName && r.purchaseDate === draftItem.purchaseDate);
    if (!exists) {
      setRecords((prev) => [
        {
          id: `rec-${Date.now()}`,
          ...draftItem,
        },
        ...prev,
      ]);
    }
    setSavedNotice(true);
    setTimeout(() => {
      setSavedNotice(false);
      setActiveStage(3);
    }, 650);
  };

  const handleSendChat = (promptText?: string) => {
    const query = (promptText ?? chatInput).trim();
    if (!query) return;

    const lower = query.toLowerCase();
    let reply = `You currently have ${records.length} verified purchases in your ProofNest vault, including ${records[0].productName} (${records[0].price}) purchased on ${records[0].purchaseDate}.`;

    if (lower.includes("hardware")) {
      const hw = records.filter((r) => r.category.toLowerCase() === "hardware");
      reply = `Found ${hw.length} Hardware items: ${hw.map((h) => `${h.productName} (${h.price})`).join(", ")}.`;
    } else if (lower.includes("recent") || lower.includes("latest")) {
      const latest = records[0];
      reply = `Your most recent saved item is ${latest.productName} from ${latest.vendor} for ${latest.price} on ${latest.purchaseDate}.`;
    } else if (lower.includes("audio") || lower.includes("sony")) {
      const audio = records.find((r) => r.category.toLowerCase() === "audio");
      reply = audio
        ? `${audio.productName} was purchased from ${audio.vendor} on ${audio.purchaseDate} for ${audio.price}.`
        : "No audio products were found in your current walkthrough vault.";
    }

    setChatMessages((prev) => [
      ...prev,
      { role: "user", text: query },
      { role: "assistant", text: reply },
    ]);
    if (!promptText) setChatInput("");
  };

  const filteredRecords = records.filter(
    (r) =>
      r.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentStage = PROOFNEST_DATA.stages[activeStage];

  return (
    <section
      id="proofnest"
      ref={sectionRef}
      className="py-28 relative px-6 lg:px-12 bg-background border-t border-white/5 overflow-x-clip"
    >
      {/* Subtle Architectural Lighting */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-violet-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-violet-400">
              <span className="w-6 h-[1px] bg-violet-400/70" />
              <span>02 / Flagship Product Showcase</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              ProofNest
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {PROOFNEST_DATA.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Magnet>
              <Link
                href="/projects/proofnest"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white shadow-lg shadow-violet-500/20 transition-all"
              >
                Full Case Study
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Magnet>
            <Magnet>
              <a
                href={PROOFNEST_DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold glass border-white/10 text-white hover:bg-white/10 transition-colors"
              >
                <Github className="w-4 h-4" />
                Source Code
              </a>
            </Magnet>
          </div>
        </div>

        {/* Tech Stack Strip */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          <span className="text-xs font-mono text-slate-400 mr-2">STACK:</span>
          {PROOFNEST_DATA.tech.map((item) => (
            <span
              key={item}
              className="px-3 py-1 rounded text-xs font-mono bg-white/[0.03] border border-white/10 text-slate-200"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Interactive Stage Tabs with Animated Pipeline Connectors */}
        <div className="mb-10 overflow-x-auto pb-2">
          <div className="flex items-center min-w-max gap-1">
            {PROOFNEST_DATA.stages.map((stage, idx) => {
              const Icon = stageIcons[idx];
              const isActive = activeStage === idx;
              const isPast = idx < activeStage;

              return (
                <React.Fragment key={stage.id}>
                  <button
                    onClick={() => setActiveStage(idx)}
                    className={`group flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isActive
                        ? "bg-violet-500/15 border-violet-400/50 text-white shadow-[0_0_25px_-5px_rgba(139,92,246,0.4)]"
                        : "bg-white/[0.02] border-white/8 text-slate-400 hover:text-white hover:border-white/20"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-colors ${
                        isActive
                          ? "bg-violet-500/20 border-violet-400/50 text-violet-300"
                          : isPast
                          ? "bg-cyan-500/15 border-cyan-500/30 text-cyan-300"
                          : "bg-white/5 border-white/10 text-slate-400"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        Step {stage.step}
                      </div>
                      <div className="text-xs sm:text-sm font-semibold whitespace-nowrap">
                        {stage.title}
                      </div>
                    </div>
                  </button>

                  {idx < PROOFNEST_DATA.stages.length - 1 && (
                    <div className="w-8 h-[2px] bg-white/10 relative overflow-hidden shrink-0">
                      <motion.div
                        initial={false}
                        animate={{
                          width: idx < activeStage ? "100%" : idx === activeStage ? "55%" : "0%",
                        }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-violet-500 to-cyan-400"
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Main 2-Column Interactive Walkthrough: Scroll/Step Narrative + 3D Floating Browser Window */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Workflow Steps (Scroll-triggered & clickable) */}
          <div className="lg:col-span-4 space-y-4">
            {PROOFNEST_DATA.stages.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <div
                  key={stage.id}
                  ref={(el) => {
                    stageTriggerRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveStage(idx)}
                  className={`p-5 rounded-xl border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "glass-card border-violet-400/45 bg-violet-500/[0.06]"
                      : "border-white/5 bg-white/[0.015] opacity-65 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-mono text-cyan-300">
                      {stage.step} / {stage.badge}
                    </span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
                    )}
                  </div>
                  <h3 className="text-base font-bold text-white">{stage.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300/90 mt-1.5 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky 3D Perspective Browser Mockup */}
          <div className="lg:col-span-8 lg:sticky lg:top-24" style={{ perspective: 1400 }}>
            <motion.div
              onMouseMove={handleWindowMouseMove}
              onMouseLeave={handleWindowMouseLeave}
              style={{
                rotateX: shouldReduceMotion ? 0 : rotateX,
                rotateY: shouldReduceMotion ? 0 : rotateY,
                transformStyle: "preserve-3d",
              }}
              className="rounded-2xl border border-white/12 bg-[#070b14]/95 shadow-[0_30px_90px_-20px_rgba(139,92,246,0.28)] overflow-hidden relative"
            >
              {/* Browser Window Top Chrome */}
              <div className="h-11 px-4 border-b border-white/10 bg-[#0b1020] flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>

                <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-black/50 border border-white/8 text-[11px] font-mono text-slate-300 truncate max-w-xs sm:max-w-md">
                  <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span className="truncate">{currentStage.windowTitle}</span>
                </div>

                <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-violet-500/15 text-violet-300 border border-violet-500/25">
                  Interactive Walkthrough
                </span>
              </div>

              {/* Application Body */}
              <div className="p-5 sm:p-7 min-h-[450px] flex flex-col justify-between bg-gradient-to-b from-[#070b14] to-[#04070e]">
                <AnimatePresence mode="wait">
                  {/* STAGE 1: INVOICE UPLOAD */}
                  {activeStage === 0 && (
                    <motion.div
                      key="stage-upload"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6 my-auto"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-lg font-semibold text-white">Upload Purchase Invoice</h4>
                          <p className="text-xs text-slate-400 mt-0.5">
                            Supported formats: PDF, PNG, JPG • Processed via OCR &amp; AI pipeline
                          </p>
                        </div>
                        <span className="text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 px-2.5 py-1 rounded">
                          Step 01
                        </span>
                      </div>

                      <div className="border-2 border-dashed border-violet-500/35 rounded-2xl p-8 bg-violet-500/[0.03] flex flex-col items-center text-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300">
                          <UploadCloud className="w-7 h-7" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-white">
                            Drop retail invoice or receipt here
                          </p>
                          <p className="text-xs text-slate-400">
                            Simulated sample: <span className="font-mono text-slate-200">techmart_invoice_0304.pdf</span>
                          </p>
                        </div>
                        <button
                          onClick={() => setActiveStage(1)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-violet-600 hover:bg-violet-500 text-white transition-colors cursor-pointer"
                        >
                          Run OCR Extraction
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-3 gap-3 text-xs">
                        <div className="p-3 rounded-lg bg-white/[0.03] border border-white/8">
                          <span className="text-slate-400 block text-[11px]">Sample File</span>
                          <span className="text-white font-mono">invoice_0304.pdf</span>
                        </div>
                        <div className="p-3 rounded-lg bg-white/[0.03] border border-white/8">
                          <span className="text-slate-400 block text-[11px]">Pipeline</span>
                          <span className="text-cyan-300 font-mono">OCR + LLM Parser</span>
                        </div>
                        <div className="p-3 rounded-lg bg-white/[0.03] border border-white/8">
                          <span className="text-slate-400 block text-[11px]">Target Store</span>
                          <span className="text-emerald-300 font-mono">MongoDB Atlas</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* STAGE 2: OCR EXTRACTION */}
                  {activeStage === 1 && (
                    <motion.div
                      key="stage-ocr"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-5 my-auto"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-lg font-semibold text-white">OCR Field Extraction</h4>
                          <p className="text-xs text-slate-400">
                            Extracting product names, prices, vendor, and purchase date
                          </p>
                        </div>
                        <button
                          onClick={() => setActiveStage(2)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-colors cursor-pointer"
                        >
                          Review Fields
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Simulated Scanned Receipt */}
                        <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 relative overflow-hidden font-mono text-xs space-y-2.5">
                          <motion.div
                            animate={shouldReduceMotion ? undefined : { top: ["0%", "90%", "0%"] }}
                            transition={{ repeat: Infinity, duration: 3.4, ease: "easeInOut" }}
                            className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#06B6D4]"
                          />
                          <div className="flex items-center gap-2 text-slate-400 pb-2 border-b border-white/10">
                            <FileText className="w-3.5 h-3.5 text-cyan-400" />
                            <span>techmart_invoice_0304.pdf</span>
                          </div>
                          <div className="p-2 rounded bg-violet-500/10 border border-violet-400/30 text-slate-200">
                            VENDOR: {draftItem.vendor}
                          </div>
                          <div className="p-2 rounded bg-blue-500/10 border border-blue-400/30 text-slate-200">
                            ITEM: {draftItem.productName}
                          </div>
                          <div className="flex gap-2">
                            <div className="flex-1 p-2 rounded bg-cyan-500/10 border border-cyan-400/30 text-cyan-200">
                              TOTAL: {draftItem.price}
                            </div>
                            <div className="flex-1 p-2 rounded bg-emerald-500/10 border border-emerald-400/30 text-emerald-200">
                              DATE: {draftItem.purchaseDate}
                            </div>
                          </div>
                        </div>

                        {/* Extracted Structured Output */}
                        <div className="rounded-xl bg-black/50 border border-white/10 p-4 font-mono text-xs space-y-2">
                          <div className="text-[11px] text-slate-400 uppercase tracking-wider mb-2">
                            Parsed JSON Payload
                          </div>
                          <pre className="text-slate-200 leading-relaxed overflow-x-auto">
{`{
  "productName": "${draftItem.productName}",
  "vendor": "${draftItem.vendor}",
  "price": "${draftItem.price}",
  "purchaseDate": "${draftItem.purchaseDate}",
  "category": "${draftItem.category}"
}`}
                          </pre>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* STAGE 3: REVIEW BEFORE SAVING */}
                  {activeStage === 2 && (
                    <motion.div
                      key="stage-review"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-5 my-auto"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-lg font-semibold text-white">Review Before Saving</h4>
                          <p className="text-xs text-slate-400">
                            Edit or verify extracted fields before persisting to MongoDB Atlas
                          </p>
                        </div>
                        <span className="text-[11px] font-mono text-amber-300 bg-amber-500/10 border border-amber-500/25 px-2.5 py-1 rounded">
                          Editable Preview
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">
                            Product Name
                          </label>
                          <input
                            type="text"
                            value={draftItem.productName}
                            onChange={(e) => setDraftItem({ ...draftItem, productName: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-white/[0.04] border border-white/12 text-sm text-white focus:outline-none focus:border-violet-400"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">
                            Vendor
                          </label>
                          <input
                            type="text"
                            value={draftItem.vendor}
                            onChange={(e) => setDraftItem({ ...draftItem, vendor: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-white/[0.04] border border-white/12 text-sm text-white focus:outline-none focus:border-violet-400"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">
                            Price
                          </label>
                          <input
                            type="text"
                            value={draftItem.price}
                            onChange={(e) => setDraftItem({ ...draftItem, price: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-white/[0.04] border border-white/12 text-sm text-white focus:outline-none focus:border-violet-400"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">
                            Purchase Date
                          </label>
                          <input
                            type="date"
                            value={draftItem.purchaseDate}
                            onChange={(e) => setDraftItem({ ...draftItem, purchaseDate: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-white/[0.04] border border-white/12 text-sm text-white focus:outline-none focus:border-violet-400"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs text-slate-400">
                          Try editing a field above, then save to update the walkthrough vault.
                        </span>
                        <button
                          onClick={handleConfirmSave}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer"
                        >
                          {savedNotice ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Saved to Vault
                            </>
                          ) : (
                            <>
                              Confirm &amp; Save
                              <ArrowRight className="w-3.5 h-3.5" />
                            </>
                          )}
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* STAGE 4: PRODUCT MANAGEMENT */}
                  {activeStage === 3 && (
                    <motion.div
                      key="stage-manage"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4 my-auto"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h4 className="text-lg font-semibold text-white">Product &amp; Purchase Vault</h4>
                          <p className="text-xs text-slate-400">
                            {records.length} verified records stored in walkthrough state
                          </p>
                        </div>
                        <div className="relative">
                          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Filter products..."
                            className="pl-8 pr-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs text-white focus:outline-none focus:border-violet-400"
                          />
                        </div>
                      </div>

                      <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
                        {filteredRecords.map((rec) => (
                          <div
                            key={rec.id}
                            className="p-3.5 rounded-xl bg-white/[0.03] border border-white/8 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                          >
                            <div>
                              <div className="text-sm font-semibold text-white">{rec.productName}</div>
                              <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-0.5">
                                <span>{rec.vendor}</span>
                                <span className="inline-flex items-center gap-1">
                                  <Calendar className="w-3 h-3" /> {rec.purchaseDate}
                                </span>
                                <span className="inline-flex items-center gap-1 text-cyan-300">
                                  <Tag className="w-3 h-3" /> {rec.category}
                                </span>
                              </div>
                            </div>
                            <div className="text-sm font-mono font-bold text-emerald-300">{rec.price}</div>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-end pt-1">
                        <button
                          onClick={() => setActiveStage(4)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-violet-600 hover:bg-violet-500 text-white transition-colors cursor-pointer"
                        >
                          Ask AI Product Assistant
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* STAGE 5: AI PRODUCT ASSISTANT */}
                  {activeStage === 4 && (
                    <motion.div
                      key="stage-assistant"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4 my-auto"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-cyan-400" />
                          <h4 className="text-lg font-semibold text-white">AI Product Assistant</h4>
                        </div>
                        <span className="text-[11px] font-mono text-slate-400">
                          Context: {records.length} Vault Items
                        </span>
                      </div>

                      {/* Suggested Queries */}
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          "What was my most recent purchase?",
                          "List all hardware items",
                          "When did I buy Sony headphones?",
                        ].map((chip) => (
                          <button
                            key={chip}
                            onClick={() => handleSendChat(chip)}
                            className="text-[11px] px-2.5 py-1 rounded-md bg-white/[0.04] hover:bg-violet-500/20 border border-white/10 text-slate-200 transition-colors cursor-pointer"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>

                      {/* Messages */}
                      <div className="space-y-2.5 max-h-[210px] overflow-y-auto p-3 rounded-xl bg-black/40 border border-white/8">
                        {chatMessages.map((msg, i) => (
                          <div
                            key={i}
                            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                          >
                            <div
                              className={`max-w-[85%] px-3.5 py-2 rounded-xl text-xs leading-relaxed ${
                                msg.role === "user"
                                  ? "bg-violet-600/80 text-white"
                                  : "bg-white/[0.06] text-slate-200 border border-white/8"
                              }`}
                            >
                              {msg.text}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Input */}
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleSendChat();
                        }}
                        className="flex gap-2"
                      >
                        <input
                          type="text"
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          placeholder="Ask about your saved products or invoices..."
                          className="flex-1 px-3.5 py-2 rounded-lg bg-white/[0.04] border border-white/12 text-xs text-white focus:outline-none focus:border-cyan-400"
                        />
                        <button
                          type="submit"
                          className="px-3.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" />
                          Ask
                        </button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom Status Bar */}
                <div className="pt-4 mt-4 border-t border-white/8 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>
                    Stage {currentStage.step} of 05 • {currentStage.title}
                  </span>
                  <span>Simulated Product Walkthrough</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
