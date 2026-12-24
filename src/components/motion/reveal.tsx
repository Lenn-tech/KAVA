"use client";

import type { ReactNode } from "react";
import { motion, type Transition } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/** Shared "out-expo" curve used across CSS and Motion animations. */
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

type FadeInProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
};

/**
 * Plays once on mount. Ideal for above-the-fold content such as the hero.
 * Passes server-rendered children through, so content stays a Server Component.
 */
export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.85,
  y = 24,
}: FadeInProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const transition: Transition = {
    duration: prefersReducedMotion ? 0 : duration,
    delay: prefersReducedMotion ? 0 : delay,
    ease: EASE_OUT,
  };

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}

type RevealProps = FadeInProps & {
  amount?: number;
};

/**
 * Reveals content once it scrolls into view. Used for below-the-fold sections.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.75,
  y = 26,
  amount = 0.2,
}: RevealProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const transition: Transition = {
    duration: prefersReducedMotion ? 0 : duration,
    delay: prefersReducedMotion ? 0 : delay,
    ease: EASE_OUT,
  };

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y }}
      animate={prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
