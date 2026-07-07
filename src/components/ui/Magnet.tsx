"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useSpring, useReducedMotion } from "framer-motion";

interface MagnetProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function Magnet({ children, className, strength = 0.2 }: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const springConfig = { stiffness: 150, damping: 15, mass: 0.1 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current || !isHovered) return;
      
      const { clientX, clientY } = e;
      const { height, width, left, top } = ref.current.getBoundingClientRect();
      
      const middleX = clientX - (left + width / 2);
      const middleY = clientY - (top + height / 2);
      
      x.set(middleX * strength);
      y.set(middleY * strength);
    };

    if (isHovered) {
      window.addEventListener("mousemove", handleMouseMove);
    } else {
      x.set(0);
      y.set(0);
    }

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isHovered, x, y, strength, shouldReduceMotion]);

  return (
    <motion.div
      ref={ref}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ x: shouldReduceMotion ? 0 : x, y: shouldReduceMotion ? 0 : y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
