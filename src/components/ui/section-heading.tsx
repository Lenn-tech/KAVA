import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  accent: ReactNode;
  description?: ReactNode;
  className?: string;
};

/**
 * Shared section header following the KAVA editorial pattern: numbered mono
 * eyebrow, sans lead line, serif italic gradient accent, and optional lead-in.
 * Content is passed from Server Components and revealed on scroll.
 */
export function SectionHeading({
  id,
  index,
  label,
  title,
  accent,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16",
        className,
      )}
    >
      <Reveal>
        <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-faint">
          <span className="text-accent-bright">{index}</span>
          <span aria-hidden="true" className="h-px w-8 bg-white/15" />
          {label}
        </p>
        <h2
          id={id}
          className="mt-6 text-[2.4rem] font-medium leading-[1.02] tracking-[-0.05em] text-ink sm:text-[3.2rem] lg:text-[3.65rem]"
        >
          {title}
          <br />
          <span className="bg-[linear-gradient(100deg,#FFFFFF_10%,#C7D9FF_60%,#7FA8FF_100%)] bg-clip-text font-serif text-[1.14em] font-normal italic leading-[0.95] tracking-[-0.02em] text-transparent">
            {accent}
          </span>
        </h2>
      </Reveal>

      {description && (
        <Reveal delay={0.1}>
          <p className="max-w-[30rem] text-[15px] leading-[1.8] text-muted lg:justify-self-end lg:pb-1.5">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
