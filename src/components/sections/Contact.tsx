"use client";

import React, { useState } from "react";
import { Mail, Linkedin, Github, Send, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Magnet } from "../ui/Magnet";
import { ScrollReveal } from "../ui/ScrollReveal";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("All fields are required.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Failed to send message. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("An unexpected error occurred. Please try again later.");
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden px-6 lg:px-12 bg-surface">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <ScrollReveal className="text-center md:text-left mb-16 space-y-3">
          <h3 className="text-xs uppercase tracking-widest text-primary font-semibold">Connect</h3>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Let&apos;s Build Something Meaningful
          </h2>
        </ScrollReveal>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Side: Contact Info & Socials */}
          <div className="lg:col-span-5 space-y-8">
            <ScrollReveal delay={0.1}>
              <p className="text-base sm:text-lg text-muted leading-relaxed">
                I am open to internships, freelance projects, and collaborations in AI, LLMs, and Full Stack development. Let&apos;s create the next big thing together.
              </p>
            </ScrollReveal>

            <div className="space-y-4">
              {/* Email Card */}
              <ScrollReveal delay={0.2}>
                <Magnet strength={0.1}>
                  <a
                    href="mailto:parthivaaneesh@gmail.com"
                    className="flex items-center gap-4 p-4 rounded-2xl glass-card border border-white/5 group hover:border-primary/20 w-full"
                  >
                    <div className="p-3 bg-white/5 rounded-xl text-primary group-hover:bg-primary/10 transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">Email Me</h4>
                      <p className="text-sm font-semibold text-white mt-0.5 break-all">parthivaaneesh@gmail.com</p>
                    </div>
                  </a>
                </Magnet>
              </ScrollReveal>

              {/* LinkedIn Card */}
              <ScrollReveal delay={0.3}>
                <Magnet strength={0.1}>
                  <a
                    href="https://www.linkedin.com/in/parthiva-aneesh/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl glass-card border border-white/5 group hover:border-primary/20 w-full"
                  >
                    <div className="p-3 bg-white/5 rounded-xl text-primary group-hover:bg-primary/10 transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">LinkedIn</h4>
                      <p className="text-sm font-semibold text-white mt-0.5 break-all">linkedin.com/in/parthiva-aneesh</p>
                    </div>
                  </a>
                </Magnet>
              </ScrollReveal>

              {/* GitHub Card */}
              <ScrollReveal delay={0.4}>
                <Magnet strength={0.1}>
                  <a
                    href="https://github.com/Parthiva302"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl glass-card border border-white/5 group hover:border-primary/20 w-full"
                  >
                    <div className="p-3 bg-white/5 rounded-xl text-primary group-hover:bg-primary/10 transition-colors">
                      <Github className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">GitHub</h4>
                      <p className="text-sm font-semibold text-white mt-0.5 break-all">github.com/Parthiva302</p>
                    </div>
                  </a>
                </Magnet>
              </ScrollReveal>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-8 rounded-3xl border border-white/5 bg-gradient-to-b from-slate-900/40 to-black/40">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name */}
                <div className="relative group">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="block w-full px-4 pt-6 pb-2 rounded-xl bg-background/50 border border-white/5 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all text-sm peer"
                    required
                    placeholder=" "
                  />
                  <label 
                    htmlFor="name" 
                    className="absolute text-sm text-slate-400 duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-primary"
                  >
                    Name
                  </label>
                </div>

                {/* Email */}
                <div className="relative group">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="block w-full px-4 pt-6 pb-2 rounded-xl bg-background/50 border border-white/5 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all text-sm peer"
                    required
                    placeholder=" "
                  />
                  <label 
                    htmlFor="email" 
                    className="absolute text-sm text-slate-400 duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-primary"
                  >
                    Email Address
                  </label>
                </div>

                {/* Message */}
                <div className="relative group">
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="block w-full px-4 pt-6 pb-2 rounded-xl bg-background/50 border border-white/5 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all text-sm resize-none peer"
                    required
                    placeholder=" "
                  />
                  <label 
                    htmlFor="message" 
                    className="absolute text-sm text-slate-400 duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-primary"
                  >
                    Message
                  </label>
                </div>

                {/* Submit button */}
                <ScrollReveal delay={0.4}>
                  <Magnet>
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/95 hover:to-indigo-600/95 text-white shadow-lg shadow-primary/10 transition-all duration-300 disabled:opacity-50"
                    >
                      {status === "submitting" ? (
                        <motion.div
                          animate={{ x: [0, 5, 0], y: [0, -5, 0] }}
                          transition={{ repeat: Infinity, duration: 1 }}
                        >
                          <Send className="w-4 h-4 text-white" />
                        </motion.div>
                      ) : status === "success" ? (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring" }}
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </motion.div>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </Magnet>
                </ScrollReveal>
              </form>

              {/* Status Message Display */}
              <AnimatePresence mode="wait">
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Your message has been sent successfully! I will get back to you soon.</span>
                  </motion.div>
                )}

                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-2.5"
                  >
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
