"use client";

import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";

export function Aurora({ className }: { className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-40",
        className
      )}
    >
      <div className="absolute inset-0 bg-background/50 backdrop-blur-[100px] z-10" />
      
      {/* Primary Glow */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                rotate: [0, 180, 360],
                scale: [1, 1.1, 1],
              }
        }
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] md:w-[40vw] md:h-[40vw] rounded-full bg-primary/30 blur-[120px] mix-blend-screen"
      />
      
      {/* Secondary Glow */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                rotate: [360, 180, 0],
                scale: [1, 1.2, 1],
              }
        }
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] md:w-[35vw] md:h-[35vw] rounded-full bg-secondary/20 blur-[120px] mix-blend-screen"
      />
      
      {/* Indigo Glow */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                x: [0, 100, 0],
                y: [0, -100, 0],
              }
        }
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[20%] right-[20%] w-[50vw] h-[50vw] md:w-[30vw] md:h-[30vw] rounded-full bg-indigo-500/20 blur-[100px] mix-blend-screen"
      />
    </div>
  );
}
