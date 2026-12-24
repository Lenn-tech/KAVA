import {
  Braces,
  Database,
  Layers3,
  PanelsTopLeft,
  Rocket,
} from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { SiteContent } from "@/lib/content";
import { getSectionIndex } from "@/lib/sections";

const GROUP_ICONS = {
  interface: PanelsTopLeft,
  systems: Braces,
  data: Database,
  delivery: Rocket,
} as const;

type TechStackProps = {
  content: SiteContent;
};

export function TechStack({ content }: TechStackProps) {
  const { intro, groups } = content.techStack;
  const copy = content.techStackCopy;

  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-title"
      className="relative border-t border-white/[0.06] bg-[#080B10]/55 py-24 sm:py-28 lg:py-36"
    >
      <div className="container-shell">
        <SectionHeading
          id="tech-stack-title"
          index={getSectionIndex("tech-stack")}
          label={copy.eyebrow}
          title={copy.title}
          accent={copy.accent}
          description={intro}
        />

        <ul className="mt-14 grid gap-4 sm:mt-16 md:grid-cols-2 lg:gap-5">
          {groups.map((group, index) => {
            const Icon =
              GROUP_ICONS[group.id as keyof typeof GROUP_ICONS] ?? Layers3;

            return (
              <li key={group.id} className="h-full">
                <Reveal delay={0.06 * index} className="h-full">
                  <article className="capability-card group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/[0.07] bg-[linear-gradient(180deg,rgba(255,255,255,0.04)_0%,rgba(255,255,255,0.015)_100%)] p-6 transition-[translate,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-accent-bright/25 hover:shadow-[0_30px_60px_-30px_rgba(37,99,235,0.5)] sm:p-7">
                    <div className="relative z-10 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span className="grid size-11 place-items-center rounded-2xl border border-accent-bright/20 bg-accent/[0.12] text-accent-bright shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-[rotate,scale,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-3 group-hover:scale-105 group-hover:bg-accent/[0.18]">
                          <Icon
                            aria-hidden="true"
                            className="size-5"
                            strokeWidth={1.6}
                          />
                        </span>
                        <div>
                          <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-faint">
                            {copy.layerLabel} {String(index + 1).padStart(2, "0")}
                          </p>
                          <h3 className="mt-1 text-[1.3rem] font-medium tracking-[-0.025em] text-ink">
                            {group.label}
                          </h3>
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className="font-mono text-[10px] tracking-[0.2em] text-faint"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {group.summary && (
                      <p className="relative z-10 mt-5 text-[14px] leading-[1.75] text-muted">
                        {group.summary}
                      </p>
                    )}

                    <ul className="relative z-10 mt-6 divide-y divide-white/[0.06] border-t border-white/[0.06]">
                      {group.tools.map((tool, toolIndex) => (
                        <li
                          key={`${group.id}-${toolIndex}`}
                          className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3.5 last:pb-0"
                        >
                          <span className="flex items-baseline gap-3 text-[14.5px] font-medium leading-snug tracking-[-0.01em] text-ink/90">
                            <span
                              aria-hidden="true"
                              className="size-1.5 shrink-0 translate-y-[-1px] rounded-full bg-accent-bright/70 shadow-[0_0_10px_1px_rgba(96,165,250,0.35)]"
                            />
                            {tool.name}
                          </span>
                          {tool.note && (
                            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-faint">
                              {tool.note}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
