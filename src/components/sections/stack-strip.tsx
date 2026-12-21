import { Reveal } from "@/components/motion/reveal";
import { getSectionIndex } from "@/lib/sections";

const STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Motion",
  "Lucide React",
] as const;

export function StackStrip() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="relative border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="container-shell">
        <Reveal className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div>
            <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-faint">
              <span className="text-accent-bright">
                {getSectionIndex("stack")}
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-white/15" />
              Stack
            </p>
            <h2
              id="stack-title"
              className="mt-5 text-[2rem] font-medium leading-[1.05] tracking-[-0.045em] text-ink sm:text-[2.4rem]"
            >
              A modern foundation.
            </h2>
            <p className="mt-4 max-w-sm text-[14.5px] leading-[1.75] text-muted">
              This site is engineered with a focused toolkit chosen for speed,
              type safety, and motion that feels natural.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[24px] border border-white/[0.07] bg-white/[0.07] min-[350px]:grid-cols-2 sm:grid-cols-3">
            {STACK.map((name, index) => (
              <li
                key={name}
                className="group relative flex min-h-[92px] flex-col justify-between bg-[#0D1118] p-5 transition-colors duration-500 hover:bg-[#121826] sm:min-h-[118px] sm:p-6"
              >
                <span className="font-mono text-[9px] tracking-[0.2em] text-faint">
                  0{index + 1}
                </span>
                <span className="flex items-center justify-between gap-2 text-[15px] font-medium tracking-[-0.02em] text-ink/85 transition-colors duration-300 group-hover:text-white sm:text-[18px]">
                  {name}
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-white/10 transition-[background-color,box-shadow] duration-300 group-hover:bg-accent-bright group-hover:shadow-[0_0_12px_2px_rgba(96,165,250,0.45)]"
                  />
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
