import { cn } from "@/lib/utils";

type LogoGlyphProps = {
  className?: string;
};

/** The standalone KAVA monogram, drawn in currentColor. */
export function LogoGlyph({ className }: LogoGlyphProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("block", className)}
    >
      <path
        d="M14 11.5V28.5M14 20L25.5 11.5M16.5 18.5L26 28.5"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="29.5" cy="11.5" r="2.2" fill="currentColor" />
    </svg>
  );
}

type LogoMarkProps = {
  className?: string;
};

/** The rounded, blue-gradient app-mark version of the KAVA monogram. */
export function LogoMark({ className = "size-9" }: LogoMarkProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-[11px] bg-[linear-gradient(140deg,#60A5FA_0%,#2563EB_44%,#1D4ED8_100%)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_0_0_1px_rgba(255,255,255,0.14),0_10px_24px_-10px_rgba(37,99,235,0.9)]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent"
      />
      <LogoGlyph className="relative size-full" />
    </span>
  );
}

type LogoProps = {
  href?: string;
  label?: string;
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
  onClick?: () => void;
};

export function Logo({
  href = "/#top",
  label = "KAVA — back to top",
  className,
  markClassName,
  wordmarkClassName,
  onClick,
}: LogoProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={label}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-4 focus-visible:ring-offset-background",
        className,
      )}
    >
      <span className="inline-flex shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6 group-hover:scale-[1.04]">
        <LogoMark className={markClassName} />
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "text-[15px] font-semibold leading-none tracking-[0.3em] text-ink",
          wordmarkClassName,
        )}
      >
        KAVA
      </span>
    </a>
  );
}
