import Image from "next/image";
import { DeviceStage } from "@/components/projects/device-stage";
import { LogoGlyph } from "@/components/ui/logo";
import type { ProjectMedia as ProjectMediaData } from "@/lib/content";
import { cn } from "@/lib/utils";

type ProjectMediaProps = {
  media: ProjectMediaData | null;
  eyebrow: string;
  previewLabel: string;
  caseLabel: string;
  className?: string;
  sizes?: string;
  phoneSizes?: string;
  preload?: boolean;
};

/**
 * Project cover. Portrait screenshots are presented inside a phone mockup on
 * a dark stage; landscape artwork fills the frame; missing artwork falls back
 * to a purely decorative blueprint.
 */
export function ProjectMedia({
  media,
  eyebrow,
  previewLabel,
  caseLabel,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  phoneSizes = "(min-width: 1024px) 300px, (min-width: 640px) 180px, 140px",
  preload = false,
}: ProjectMediaProps) {
  if (!media) {
    return (
      <div
        className={cn(
          "relative isolate w-full overflow-hidden bg-[#080B11]",
          className,
        )}
      >
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(90%_110%_at_78%_10%,rgba(37,99,235,0.34),transparent_58%)]" />
          <div className="blueprint-dots absolute inset-0 opacity-50" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_75%_80%_at_50%_50%,#000_20%,transparent_85%)]" />

          <span className="absolute left-4 top-4 font-mono text-[9px] uppercase tracking-[0.22em] text-faint sm:left-5 sm:top-5">
            {eyebrow}
          </span>
          <span className="absolute right-4 top-4 font-mono text-[9px] uppercase tracking-[0.2em] text-faint/80 sm:right-5 sm:top-5">
            {caseLabel}
          </span>

          <div className="absolute left-1/2 top-1/2 aspect-square w-[44%] max-w-[300px] -translate-x-1/2 -translate-y-1/2">
            <span className="absolute inset-0 rounded-full border border-white/[0.05]" />
            <span className="absolute inset-[12%] rounded-full border border-dashed border-accent-bright/20" />
            <span className="absolute inset-[24%] rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.35),transparent)]" />
            <span className="absolute inset-[30%] grid place-items-center rounded-[26%] border border-white/[0.1] bg-[linear-gradient(145deg,rgba(255,255,255,0.1),rgba(255,255,255,0.02))] text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_24px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-sm">
              <LogoGlyph className="size-[54%]" />
            </span>
            <span className="absolute left-1/2 top-0 h-[26%] w-px -translate-x-1/2 bg-gradient-to-b from-white/20 to-transparent" />
            <span className="absolute bottom-0 left-1/2 h-[26%] w-px -translate-x-1/2 bg-gradient-to-t from-white/20 to-transparent" />
          </div>

          <span className="absolute bottom-4 left-4 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-faint sm:bottom-5 sm:left-5">
            <span className="size-1.5 rounded-full bg-accent-bright/80 shadow-[0_0_10px_2px_rgba(96,165,250,0.45)]" />
            {previewLabel}
          </span>
        </div>
      </div>
    );
  }

  if (media.height > media.width) {
    return (
      <DeviceStage
        media={media}
        sizes={phoneSizes}
        preload={preload}
        className={className}
        labels={{
          topLeft: eyebrow,
          topRight: caseLabel,
          bottomLeft: (
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-accent-bright/80 shadow-[0_0_10px_2px_rgba(96,165,250,0.45)]" />
              {previewLabel}
            </span>
          ),
          bottomRight: "9 : 19.5",
        }}
      />
    );
  }

  return (
    <div
      className={cn(
        "relative isolate w-full overflow-hidden bg-[#080B11]",
        className,
      )}
    >
      <Image
        src={media.src}
        alt={media.alt}
        fill
        sizes={sizes}
        preload={preload}
        quality={90}
        className="object-cover transition-[scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,11,17,0)_55%,rgba(8,11,17,0.45)_100%)]"
      />
    </div>
  );
}
