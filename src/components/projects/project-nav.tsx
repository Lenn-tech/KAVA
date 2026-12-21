import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/lib/content";
import { cn } from "@/lib/utils";

type ProjectNavProps = {
  previous: Project | null;
  next: Project | null;
};

export function ProjectNav({ previous, next }: ProjectNavProps) {
  if (!previous && !next) return null;

  return (
    <nav
      aria-label="Project navigation"
      className="flex flex-col gap-3 sm:flex-row sm:justify-between"
    >
      {previous && (
        <Link
          href={`/projects/${previous.slug}`}
          className="group flex min-w-0 flex-1 flex-col gap-2 rounded-[22px] border border-white/[0.07] bg-white/[0.02] p-5 outline-none transition-[translate,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-accent-bright/25 hover:bg-white/[0.04] focus-visible:ring-2 focus-visible:ring-accent-bright sm:max-w-[48%]"
        >
          <span className="inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-faint">
            <ArrowLeft
              aria-hidden="true"
              className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            Previous project
          </span>
          <span className="truncate text-[1.05rem] font-medium tracking-[-0.02em] text-ink transition-colors group-hover:text-white">
            {previous.title}
          </span>
        </Link>
      )}

      {next && (
        <Link
          href={`/projects/${next.slug}`}
          className={cn(
            "group flex min-w-0 flex-1 flex-col gap-2 rounded-[22px] border border-white/[0.07] bg-white/[0.02] p-5 outline-none transition-[translate,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-accent-bright/25 hover:bg-white/[0.04] focus-visible:ring-2 focus-visible:ring-accent-bright sm:max-w-[48%]",
            !previous && "sm:ml-auto",
            "sm:items-end sm:text-right",
          )}
        >
          <span className="inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-faint">
            Next project
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </span>
          <span className="max-w-full truncate text-[1.05rem] font-medium tracking-[-0.02em] text-ink transition-colors group-hover:text-white">
            {next.title}
          </span>
        </Link>
      )}
    </nav>
  );
}
