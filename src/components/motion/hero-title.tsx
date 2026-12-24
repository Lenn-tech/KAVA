"use client";

import { motion, type Variants } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import type { HeroCopy } from "@/lib/content";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const headline: Variants = {
  hidden: {},
  visible: (reduced: boolean) => ({
    transition: reduced
      ? { staggerChildren: 0, delayChildren: 0 }
      : { staggerChildren: 0.11, delayChildren: 0.08 },
  }),
};

const line: Variants = {
  hidden: { y: "118%" },
  visible: (reduced: boolean) => ({
    y: "0%",
    transition: reduced ? { duration: 0 } : { duration: 1.05, ease: EASE_OUT },
  }),
};

const displaySize =
  "text-[clamp(3.55rem,17vw,6.2rem)] sm:text-[6.2rem] lg:text-[clamp(4.75rem,7.2vw,6.8rem)]";

type HeroTitleProps = {
  title: HeroCopy["title"];
};

/**
 * The hero headline. Each line is masked and rises into place on load; the
 * sans/serif contrast carries the editorial tone of the KAVA identity.
 */
export function HeroTitle({ title }: HeroTitleProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <motion.h1
      id="hero-title"
      custom={prefersReducedMotion}
      variants={headline}
      initial={prefersReducedMotion ? false : "hidden"}
      animate="visible"
      className="mt-6 text-ink sm:mt-7"
    >
      <span className="block overflow-hidden pb-[0.06em] pt-[0.06em] -mt-[0.04em] -mb-[0.02em] text-[clamp(2rem,10vw,3.5rem)] font-medium leading-[1.03] tracking-[-0.055em] text-ink sm:text-[3.5rem] lg:text-[clamp(3rem,5.1vw,4.65rem)]">
        <motion.span
          custom={prefersReducedMotion}
          variants={line}
          className="block"
        >
          {title.lead}
        </motion.span>
      </span>

      <span
        className={`-mt-[0.04em] block overflow-hidden pb-[0.16em] pt-[0.05em] font-serif ${displaySize} font-normal italic leading-[0.88] tracking-[-0.025em]`}
      >
        <motion.span
          custom={prefersReducedMotion}
          variants={line}
          className="block bg-[linear-gradient(100deg,#FFFFFF_18%,#C7D9FF_62%,#8FB4FF_100%)] bg-clip-text pb-[0.04em] text-transparent"
        >
          {title.accent}
        </motion.span>
      </span>

      <span
        className={`-mt-[0.16em] block overflow-hidden pb-[0.18em] pt-[0.04em] font-serif ${displaySize} font-normal italic leading-[0.88] tracking-[-0.025em]`}
      >
        <motion.span
          custom={prefersReducedMotion}
          variants={line}
          className="block bg-[linear-gradient(100deg,#EAF1FF_0%,#A9C4FF_55%,#4D86FF_100%)] bg-clip-text pb-[0.04em] text-transparent"
        >
          {title.accentAlt}
        </motion.span>
      </span>
    </motion.h1>
  );
}
