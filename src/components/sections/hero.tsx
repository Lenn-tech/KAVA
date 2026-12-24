import { ArrowDown, ArrowDownRight, CodeXml } from "lucide-react";
import { FadeIn } from "@/components/motion/reveal";
import { HeroTitle } from "@/components/motion/hero-title";
import { SystemCanvas } from "@/components/sections/system-canvas";
import { ButtonLink } from "@/components/ui/button-link";
import type { SiteContent } from "@/lib/content";
import { getSectionIndex, sectionCount } from "@/lib/sections";

type HeroProps = {
  content: SiteContent;
};

export function Hero({ content }: HeroProps) {
  const copy = content.hero;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pb-6 pt-28 sm:pb-8 sm:pt-32"
    >
      {/* Local light behind the system canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-14rem] top-[10%] -z-10 size-[42rem] rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.25),transparent_72%)] lg:right-[-5rem] lg:top-[12%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-22rem] left-[-16rem] -z-10 size-[38rem] rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.08),transparent)]"
      />

      <div className="container-shell relative flex flex-1 flex-col">
        <div className="flex flex-1 items-center py-4 sm:py-6 lg:py-8">
          <div className="grid w-full items-center gap-14 sm:gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 xl:gap-16">
            <div className="relative z-10 max-w-[680px]">
              <FadeIn delay={0.05} y={14}>
                <p className="inline-flex flex-wrap items-center gap-x-3 gap-y-2 rounded-full border border-white/[0.08] bg-white/[0.03] py-1.5 pl-2.5 pr-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-ink/90">
                    <span aria-hidden="true" className="relative flex size-1.5">
                      <span className="absolute inline-flex size-full rounded-full bg-accent-bright opacity-60 motion-safe:animate-ping" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-accent-bright" />
                    </span>
                    {copy.role}
                  </span>
                  <span aria-hidden="true" className="hidden h-3 w-px bg-white/15 sm:block" />
                  <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-faint sm:inline">
                    {copy.portfolioLabel}
                  </span>
                </p>
              </FadeIn>

              <HeroTitle title={copy.title} />

              <FadeIn delay={0.34} y={20} className="mt-7 max-w-[34rem] sm:mt-8">
                <p className="text-[15px] leading-[1.75] text-muted sm:text-base sm:leading-[1.8]">
                  {copy.description}
                </p>
              </FadeIn>

              <FadeIn delay={0.44} y={18} className="mt-8 sm:mt-9">
                <div className="flex flex-col gap-3 min-[430px]:flex-row sm:gap-4">
                  <ButtonLink href="#capabilities" className="w-full min-[430px]:w-auto">
                    {copy.primaryCta}
                    <ArrowDownRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    />
                  </ButtonLink>
                  <ButtonLink
                    href="#stack"
                    variant="secondary"
                    className="w-full min-[430px]:w-auto"
                  >
                    <CodeXml aria-hidden="true" className="size-4 text-accent-bright" />
                    {copy.secondaryCta}
                  </ButtonLink>
                </div>
              </FadeIn>

              <FadeIn delay={0.54} y={16} className="mt-8 sm:mt-9">
                <ul
                  aria-label={copy.focusLabel}
                  className="flex flex-wrap items-center gap-x-5 gap-y-2.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-faint sm:gap-x-6 sm:text-[10px]"
                >
                  {copy.layers.map((layer, index) => (
                    <li key={layer} className="flex items-center gap-2">
                      <span className="text-accent-bright/80">0{index + 1}</span>
                      <span className="text-muted">{layer}</span>
                    </li>
                  ))}
                </ul>
              </FadeIn>
            </div>

            <FadeIn
              delay={0.2}
              duration={1}
              y={30}
              className="relative w-full lg:pl-1 xl:pl-4"
            >
              <SystemCanvas labels={content.systemCanvas} />
            </FadeIn>
          </div>
        </div>

        <FadeIn
          delay={0.68}
          y={12}
          className="mt-4 border-t border-white/[0.06] pt-4 sm:mt-6 sm:pt-5"
        >
          <div className="flex items-center justify-between gap-4 font-mono text-[9.5px] uppercase tracking-[0.2em] text-faint sm:text-[10px]">
            <span className="inline-flex items-center gap-2.5 text-muted">
              <ArrowDown
                aria-hidden="true"
                className="size-3.5 text-accent-bright motion-safe:animate-bounce"
              />
              {copy.scroll}
            </span>
            <span className="hidden items-center gap-2 md:inline-flex">
              <span
                aria-hidden="true"
                className="h-px w-10 bg-gradient-to-r from-transparent to-white/20"
              />
              {copy.footnote}
            </span>
            <span>
              <span className="text-ink/80">{getSectionIndex("top")}</span> /{" "}
              {String(sectionCount).padStart(2, "0")}
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
