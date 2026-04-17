"use client";

import type { MouseEvent, ReactNode } from "react";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type MagneticLinkProps = {
  children: ReactNode;
  href: string;
  className?: string;
  rel?: string;
  target?: string;
};

const springConfig = {
  stiffness: 180,
  damping: 16,
  mass: 0.45,
};

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function MagneticLink({
  children,
  href,
  className,
  rel,
  target,
}: MagneticLinkProps) {
  const shouldReduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  function handleMove(event: MouseEvent<HTMLAnchorElement>) {
    if (shouldReduceMotion) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const offsetX = (event.clientX - rect.left) / rect.width - 0.5;
    const offsetY = (event.clientY - rect.top) / rect.height - 0.5;

    rawX.set(clamp(offsetX * 18, -10, 10));
    rawY.set(clamp(offsetY * 14, -8, 8));
  }

  function handleLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <motion.a
      className={className}
      href={href}
      onMouseLeave={handleLeave}
      onMouseMove={handleMove}
      rel={rel}
      style={shouldReduceMotion ? undefined : { x, y }}
      target={target}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
    >
      {children}
    </motion.a>
  );
}
