"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export function LoadingScreen({ children }: { children: React.ReactNode }) {
  const shouldReduceMotion = useReducedMotion();
  const [showCurtain, setShowCurtain] = useState(true);

  useEffect(() => {
    if (shouldReduceMotion) {
      setShowCurtain(false);
      return;
    }

    const timer = setTimeout(() => {
      setShowCurtain(false);
    }, 480);

    return () => clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <>
      <AnimatePresence>
        {showCurtain && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
            className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#03050a] pointer-events-none"
          >
            <div className="flex flex-col items-center gap-4">
              <span className="font-mono text-xs tracking-[0.35em] text-slate-400 uppercase">
                B. Parthiva Aneesh
              </span>
              <div className="w-36 h-[1px] bg-white/10 overflow-hidden relative">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 0.42, ease: "easeOut" }}
                  className="absolute inset-0 bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </>
  );
}
