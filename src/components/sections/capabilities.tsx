import { Braces, PanelsTopLeft, Rocket } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { getSectionIndex } from "@/lib/sections";

const CAPABILITIES = [
  {
    index: "01",
    title: "Interface",
    description:
      "Sharp, responsive interfaces where typography, motion, and interaction work together — accessible by default and fast on every screen.",
    tags: ["UI engineering", "Interaction", "Accessibility"],
    icon: PanelsTopLeft,
  },
  {
    index: "02",
    title: "Systems",
    description:
      "Dependable application logic and APIs, structured so data moves cleanly and the product stays easy to evolve.",
    tags: ["Architecture", "APIs", "Data flow"],
    icon: Braces,
  },
  {
    index: "03",
    title: "Delivery",
    description:
      "The last mile is part of the craft: performance budgets, deployment pipelines, and details that keep products healthy in production.",
    tags: ["Performance", "Deployment", "Observability"],
    icon: Rocket,
  },
] as const;

export function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="relative border-t border-white/[0.06] bg-[#080B10]/70 py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
      />

      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-faint">
              <span className="text-accent-bright">
                {getSectionIndex("capabilities")}
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-white/15" />
              Capabilities
            </p>
            <h2
              id="capabilities-title"
              className="mt-6 text-[2.4rem] font-medium leading-[1.02] tracking-[-0.05em] text-ink sm:text-[3.2rem] lg:text-[3.65rem]"
            >
              One developer.
              <br />
              <span className="bg-[linear-gradient(100deg,#FFFFFF_10%,#C7D9FF_60%,#7FA8FF_100%)] bg-clip-text font-serif text-[1.14em] font-normal italic leading-[0.95] tracking-[-0.02em] text-transparent">
                Every layer.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-[30rem] text-[15px] leading-[1.8] text-muted lg:justify-self-end lg:pb-1.5">
              A full-stack practice built around the whole product: the
              interface people touch, the systems that carry it, and the
              delivery that keeps it dependable after launch.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-4 sm:mt-16 md:grid-cols-3 lg:gap-5">
          {CAPABILITIES.map((capability, index) => {
            const Icon = capability.icon;

            return (
              <li key={capability.title} className="h-full">
                <Reveal delay={0.08 * index} className="h-full">
                  <article className="capability-card group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/[0.07] bg-[linear-gradient(180deg,rgba(255,255,255,0.045)_0%,rgba(255,255,255,0.018)_100%)] p-6 transition-[translate,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-accent-bright/25 hover:shadow-[0_30px_60px_-30px_rgba(37,99,235,0.5)] sm:p-7">
                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <span className="grid size-12 place-items-center rounded-2xl border border-accent-bright/20 bg-accent/[0.12] text-accent-bright shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-[rotate,scale,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-3 group-hover:scale-105 group-hover:bg-accent/[0.18]">
                        <Icon
                          aria-hidden="true"
                          className="size-[21px]"
                          strokeWidth={1.6}
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-[10px] tracking-[0.2em] text-faint"
                      >
                        {capability.index}
                      </span>
                    </div>

                    <div className="relative z-10 mt-8 flex flex-1 flex-col">
                      <h3 className="text-[1.35rem] font-medium tracking-[-0.025em] text-ink">
                        {capability.title}
                      </h3>
                      <p className="mt-3 text-[14px] leading-[1.75] text-muted">
                        {capability.description}
                      </p>

                      <ul
                        aria-label={`${capability.title} focus areas`}
                        className="mt-7 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-5"
                      >
                        {capability.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-white/[0.06] bg-white/[0.025] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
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
