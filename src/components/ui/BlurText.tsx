"use client";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  wordClassName?: string;
}

export function BlurText({ text, className, delay = 0, wordClassName }: BlurTextProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(" ");

  return (
    <div className={cn("flex flex-wrap", className)}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { filter: "blur(12px)", opacity: 0, y: 30 }
          }
          animate={
            shouldReduceMotion
              ? { opacity: 1 }
              : { filter: "blur(0px)", opacity: 1, y: 0 }
          }
          transition={{ duration: 0.8, delay: delay + i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          className={cn("mr-2 md:mr-3", wordClassName)}
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
}
