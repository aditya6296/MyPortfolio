"use client";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  HTMLMotionProps,
} from "framer-motion";
import { MouseEvent } from "react";

interface SpotlightCardProps extends HTMLMotionProps<"div"> {
  /** Max 3D tilt in degrees. 0 disables tilt (spotlight only). */
  tilt?: number;
  /** Override the spotlight fill colour (any CSS colour). */
  spotColor?: string;
}

/**
 * Card whose glow and border highlight follow the cursor (see `.spotlight`
 * in globals.css), with an optional 3D tilt. Accepts the usual motion props,
 * so it drops in wherever a `motion.div` card was used.
 */
export default function SpotlightCard({
  tilt = 0,
  spotColor,
  className = "",
  style,
  children,
  onMouseMove,
  onMouseLeave,
  ...rest
}: SpotlightCardProps) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const tiltOn = tilt > 0 && !reduceMotion;

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    if (tiltOn) {
      rotateY.set((x / rect.width - 0.5) * 2 * tilt);
      rotateX.set(-(y / rect.height - 0.5) * 2 * tilt);
    }
    onMouseMove?.(e);
  };

  const handleLeave = (e: MouseEvent<HTMLDivElement>) => {
    rotateX.set(0);
    rotateY.set(0);
    onMouseLeave?.(e);
  };

  return (
    <motion.div
      className={`spotlight ${className}`}
      style={{
        ...(spotColor ? { ["--spot-color" as string]: spotColor } : {}),
        ...(tiltOn ? { rotateX, rotateY, transformPerspective: 900 } : {}),
        ...style,
      }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
