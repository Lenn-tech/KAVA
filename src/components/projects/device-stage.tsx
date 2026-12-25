import type { ReactNode } from "react";
import { PhoneMockup } from "@/components/projects/phone-mockup";
import type { ProjectMedia as ProjectMediaData } from "@/lib/content";
import { cn } from "@/lib/utils";

type DeviceStageLabels = {
  topLeft?: ReactNode;
  topRight?: ReactNode;
  bottomLeft?: ReactNode;
  bottomRight?: ReactNode;
};

type DeviceStageProps = {
  media: ProjectMediaData;
  sizes: string;
  preload?: boolean;
  labels?: DeviceStageLabels;
  className?: string;
};

/**
 * Dark presentation stage for portrait app screenshots: a branded blueprint
 * backdrop with a soft blue halo and a phone mockup that keeps the original
 * capture intact. Decorative labels are hidden from assistive technology.
 */
export function DeviceStage({
  media,
  sizes,
  preload = false,
  labels,
  className,
}: DeviceStageProps) {
  return (
    <div
      data-device-stage
      className={cn(
        "relative isolate w-full overflow-hidden bg-[#080B11]",
        className,
      )}
    >
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(90%_110%_at_50%_0%,rgba(37,99,235,0.32),transparent_62%)]" />
        <div className="blueprint-dots absolute inset-0 opacity-40" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_75%_80%_at_50%_50%,#000_16%,transparent_82%)]" />

        <div className="absolute left-1/2 top-1/2 aspect-square w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05]" />
        <div className="absolute left-1/2 top-1/2 aspect-square w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.045]" />
        <div className="absolute left-1/2 top-1/2 aspect-square w-[48%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.42),rgba(37,99,235,0.08)_58%,transparent_78%)]" />

        <svg
          className="absolute inset-x-0 top-1/2 h-[22%] w-full -translate-y-1/2 text-accent-bright/30"
          viewBox="0 0 1200 200"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 128 H160 L184 128 L202 108 L218 128 L250 128 L268 92 L286 166 L306 26 L326 160 L344 112 L362 128 H540 L562 128 L580 102 L596 128 L620 128 L636 86 L654 168 L674 38 L694 154 L712 116 L730 128 H930 L950 128 L966 104 L982 128 L1004 128 L1020 94 L1038 160 L1058 48 L1078 152 L1096 118 L1114 128 H1200"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,11,17,0)_55%,rgba(8,11,17,0.62)_100%)]" />
      </div>

      <div className="absolute inset-y-[9%] left-1/2 z-10 aspect-[200/419] -translate-x-1/2 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025] sm:inset-y-[8%]">
        <PhoneMockup media={media} sizes={sizes} preload={preload} />
      </div>

      {labels?.topLeft && (
        <span
          aria-hidden="true"
          className="absolute left-4 top-4 z-20 font-mono text-[9px] uppercase tracking-[0.22em] text-faint sm:left-5 sm:top-5"
        >
          {labels.topLeft}
        </span>
      )}
      {labels?.topRight && (
        <span
          aria-hidden="true"
          className="absolute right-4 top-4 z-20 font-mono text-[9px] uppercase tracking-[0.2em] text-faint/80 sm:right-5 sm:top-5"
        >
          {labels.topRight}
        </span>
      )}
      {labels?.bottomLeft && (
        <span
          aria-hidden="true"
          className="absolute bottom-4 left-4 z-20 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-faint sm:bottom-5 sm:left-5"
        >
          {labels.bottomLeft}
        </span>
      )}
      {labels?.bottomRight && (
        <span
          aria-hidden="true"
          className="absolute bottom-4 right-4 z-20 font-mono text-[9px] uppercase tracking-[0.2em] text-faint/80 sm:bottom-5 sm:right-5"
        >
          {labels.bottomRight}
        </span>
      )}
    </div>
  );
}
