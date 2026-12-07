"use client";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { MouseEvent, ReactNode } from "react";

interface MagneticProps {
  children: ReactNode;
  /** How far the element follows the cursor (0–1). */
  strength?: number;
}

/** Pulls its child slightly toward the cursor while hovered. */
export default function Magnetic({ children, strength = 0.3 }: MagneticProps) {
  const reduceMotion = useReducedMotion();
  // Damped enough that the element settles without bouncing.
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 26 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 26 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className="inline-block"
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </motion.div>
  );
}
