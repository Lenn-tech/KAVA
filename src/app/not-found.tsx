import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist or has moved.",
};

export default function NotFound() {
  return (
    <section
      id="not-found"
      aria-labelledby="not-found-title"
      className="relative isolate flex min-h-[calc(100svh-72px)] items-center overflow-hidden py-24 sm:py-28"
    >
      <span id="top" aria-hidden="true" className="absolute left-0 top-0" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.2),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="blueprint-dots pointer-events-none absolute inset-0 -z-10 opacity-30 [mask-image:radial-gradient(ellipse_65%_60%_at_50%_50%,#000_10%,transparent_80%)]"
      />

      <div className="container-shell">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-faint">
            <span className="text-accent-bright">404</span>
            <span aria-hidden="true" className="h-px w-8 bg-white/15" />
            Page not found
          </p>

          <p
            aria-hidden="true"
            className="mt-8 bg-[linear-gradient(100deg,#FFFFFF_10%,#C7D9FF_58%,#5B8FFF_100%)] bg-clip-text font-serif text-[clamp(6.5rem,22vw,12rem)] font-normal italic leading-[0.78] tracking-[-0.04em] text-transparent"
          >
            404
          </p>

          <h1
            id="not-found-title"
            className="mt-8 text-[2.2rem] font-medium leading-[1.05] tracking-[-0.045em] text-ink sm:text-[3rem]"
          >
            This page slipped{" "}
            <span className="bg-[linear-gradient(100deg,#FFFFFF_10%,#C7D9FF_60%,#7FA8FF_100%)] bg-clip-text font-serif text-[1.14em] font-normal italic tracking-[-0.02em] text-transparent">
              off the map.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-[1.8] text-muted">
            The address may be mistyped, or the page may have moved. Head back
            to the homepage, or jump straight to the selected work.
          </p>

          <div className="mt-9 flex w-full flex-col justify-center gap-3 min-[430px]:w-auto min-[430px]:flex-row">
            <ButtonLink href="/" className="w-full min-[430px]:w-auto">
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back to home
            </ButtonLink>
            <ButtonLink
              href="/#projects"
              variant="secondary"
              className="w-full min-[430px]:w-auto"
            >
              View projects
              <ArrowUpRight aria-hidden="true" className="size-4 text-accent-bright" />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
