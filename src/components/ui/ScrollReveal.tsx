"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  width?: "fit-content" | "100%";
}

export function ScrollReveal({ 
  children, 
  className, 
  delay = 0, 
  direction = "up",
  width = "100%"
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  const getDirectionOffset = () => {
    switch (direction) {
      case "up": return { y: 40, x: 0 };
      case "down": return { y: -40, x: 0 };
      case "left": return { x: 40, y: 0 };
      case "right": return { x: -40, y: 0 };
      default: return { y: 40, x: 0 };
    }
  };

  const initialOffset = getDirectionOffset();

  return (
    <motion.div
      initial={
        shouldReduceMotion 
          ? { opacity: 0 } 
          : { opacity: 0, filter: "blur(12px)", ...initialOffset }
      }
      whileInView={
        shouldReduceMotion 
          ? { opacity: 1 } 
          : { opacity: 1, filter: "blur(0px)", x: 0, y: 0 }
      }
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={cn(className)}
      style={{ width: width === "100%" ? "100%" : "auto" }}
    >
      {children}
    </motion.div>
  );
}
