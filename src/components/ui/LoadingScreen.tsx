"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 1.5 seconds loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#030712] overflow-hidden"
          >
            {/* Background glowing particles/network */}
            <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
              <svg width="400" height="400" viewBox="0 0 400 400" fill="none" className="absolute">
                {/* Lines */}
                <motion.path 
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                  d="M100,100 L200,200 L300,150 L200,300 Z" 
                  stroke="url(#grad1)" 
                  strokeWidth="2" 
                />
                <motion.path 
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.2, ease: "easeInOut", delay: 0.2 }}
                  d="M50,200 L200,200 L250,50" 
                  stroke="url(#grad1)" 
                  strokeWidth="1.5" 
                />
                
                {/* Nodes */}
                {[
                  {cx: 100, cy: 100}, {cx: 200, cy: 200}, {cx: 300, cy: 150}, 
                  {cx: 200, cy: 300}, {cx: 50, cy: 200}, {cx: 250, cy: 50}
                ].map((node, i) => (
                  <motion.circle
                    key={i}
                    cx={node.cx}
                    cy={node.cy}
                    r="4"
                    fill="#8B5CF6"
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.5, 1] }}
                    transition={{ duration: 0.5, delay: 0.3 + (i * 0.1) }}
                  />
                ))}

                <defs>
                  <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="flex flex-col items-center gap-8 relative z-10">
              {/* Logo Morph */}
              <motion.div
                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="relative flex items-center justify-center"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary blur-2xl opacity-50 rounded-full animate-pulse-slow" />
                <h1 className="text-5xl md:text-7xl font-display font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-primary via-indigo-400 to-secondary relative z-10">
                  PA
                </h1>
              </motion.div>
              
              {/* Loading Bar */}
              <div className="w-48 h-[2px] bg-white/5 rounded-full overflow-hidden relative">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 1.3, ease: "easeInOut" }}
                  className="absolute inset-0 bg-gradient-to-r from-primary to-secondary shadow-[0_0_10px_rgba(139,92,246,0.5)]"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className={isLoading ? "opacity-0" : "opacity-100 transition-opacity duration-700"}>
        {!isLoading && children}
      </div>
    </>
  );
}
