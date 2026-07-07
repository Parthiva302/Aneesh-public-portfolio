"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useVelocity, useTransform } from "framer-motion";

export function CursorFollower() {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorState, setCursorState] = useState<"default" | "pointer" | "text" | "project">("default");
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  // Main cursor coordinates (dot)
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Ring/trail coordinates (follows with delay)
  const ringX = useMotionValue(-100);
  const ringY = useMotionValue(-100);

  const springConfigDot = { damping: 30, stiffness: 400, mass: 0.1 };
  const springConfigRing = { damping: 20, stiffness: 150, mass: 0.4 };

  const dotX = useSpring(cursorX, springConfigDot);
  const dotY = useSpring(cursorY, springConfigDot);
  
  const rX = useSpring(ringX, springConfigRing);
  const rY = useSpring(ringY, springConfigRing);

  // Velocity stretch effect
  const velocityX = useVelocity(cursorX);
  const velocityY = useVelocity(cursorY);
  
  // Stretch cursor based on velocity (scaleX and scaleY depending on movement direction is complex without rotation, 
  // we will just scale slightly based on overall speed)
  const scaleX = useTransform(velocityX, [-2000, 0, 2000], [1.2, 1, 1.2]);
  const scaleY = useTransform(velocityY, [-2000, 0, 2000], [1.2, 1, 1.2]);

  useEffect(() => {
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 4);
      cursorY.set(e.clientY - 4);
      
      // Delay ring slightly
      ringX.set(e.clientX - 16);
      ringY.set(e.clientY - 16);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      if (target.closest('.project-card')) {
        setCursorState("project");
      } else if (
        window.getComputedStyle(target).cursor === "pointer" ||
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') !== null ||
        target.closest('button') !== null
      ) {
        setCursorState("pointer");
      } else if (window.getComputedStyle(target).cursor === "text" || target.tagName.toLowerCase() === 'input' || target.tagName.toLowerCase() === 'textarea') {
        setCursorState("text");
      } else {
        setCursorState("default");
      }
    };

    const handleClick = (e: MouseEvent) => {
      const newRipple = { id: Date.now(), x: e.clientX, y: e.clientY };
      setRipples(prev => [...prev, newRipple]);
      setTimeout(() => {
        setRipples(prev => prev.filter(r => r.id !== newRipple.id));
      }, 500);
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleClick);

    setIsVisible(true);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleClick);
    };
  }, [cursorX, cursorY, ringX, ringY]);

  if (!isVisible) return null;

  const getRingVariants = () => {
    switch (cursorState) {
      case "pointer":
        return { scale: 1.5, backgroundColor: "rgba(124, 58, 237, 0.1)", borderColor: "rgba(124, 58, 237, 0.5)" };
      case "project":
        return { scale: 2.5, backgroundColor: "rgba(255, 255, 255, 0.05)", borderColor: "rgba(255, 255, 255, 0.2)", mixBlendMode: "difference" as any };
      case "text":
        return { scale: 0.5, opacity: 0 };
      default:
        return { scale: 1, backgroundColor: "rgba(124, 58, 237, 0.05)", borderColor: "rgba(124, 58, 237, 0.3)" };
    }
  };

  return (
    <>
      {/* Ripples */}
      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          initial={{ scale: 0, opacity: 0.8 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed pointer-events-none z-[9998] rounded-full border border-primary/50 bg-primary/20"
          style={{
            left: ripple.x - 12,
            top: ripple.y - 12,
            width: 24,
            height: 24,
          }}
        />
      ))}

      {/* Trailing Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9999] border backdrop-blur-sm"
        style={{
          x: rX,
          y: rY,
          scaleX,
          scaleY,
        }}
        animate={getRingVariants()}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />
      
      {/* Center Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[10000] bg-white mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
        }}
        animate={{
          opacity: cursorState === "text" ? 0 : 1,
        }}
      />
    </>
  );
}
