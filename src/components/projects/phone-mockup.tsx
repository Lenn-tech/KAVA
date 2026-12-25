import Image from "next/image";
import type { ProjectMedia as ProjectMediaData } from "@/lib/content";
import { cn } from "@/lib/utils";

type PhoneMockupProps = {
  media: ProjectMediaData;
  sizes: string;
  preload?: boolean;
  className?: string;
};

/**
 * Portrait smartphone frame. The outer frame uses a 200:419 ratio and the
 * screen inset reproduces the screenshots' exact 1080:2340 ratio, so the full
 * capture stays visible without cropping. Sizing is controlled by the parent.
 */
export function PhoneMockup({
  media,
  sizes,
  preload = false,
  className,
}: PhoneMockupProps) {
  return (
    <div data-phone-mockup className={cn("@container relative size-full", className)}>
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[13cqw] bg-[linear-gradient(145deg,#566175_0%,#1d2534_20%,#080b11_52%,#222c3d_82%,#090d14_100%)] shadow-[0_50px_90px_-35px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.1)_inset,inset_0_1px_0_rgba(255,255,255,0.2)]"
      />
      <span
        aria-hidden="true"
        className="absolute -left-[1.15cqw] top-[20%] h-[7%] w-[1.35cqw] rounded-l-[0.9cqw] bg-[#2a3345]"
      />
      <span
        aria-hidden="true"
        className="absolute -left-[1.15cqw] top-[30%] h-[11%] w-[1.35cqw] rounded-l-[0.9cqw] bg-[#202838]"
      />
      <span
        aria-hidden="true"
        className="absolute -right-[1.15cqw] top-[25%] h-[14%] w-[1.35cqw] rounded-r-[0.9cqw] bg-[#2a3345]"
      />

      <div
        data-phone-screen
        className="absolute inset-[4cqw_3.5cqw] overflow-hidden rounded-[9.6cqw] bg-black shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
      >
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes={sizes}
          preload={preload}
          quality={90}
          className="object-contain"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.03)_11%,transparent_24%)]"
        />
      </div>
    </div>
  );
}
