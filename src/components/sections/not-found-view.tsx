import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import type { NotFoundCopy } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";

type NotFoundViewProps = {
  locale: Locale;
  copy: NotFoundCopy;
};

/**
 * Shared 404 content, used by both the localized not-found boundary and the
 * proxy's 404 route so every miss renders the same designed page.
 */
export function NotFoundView({ locale, copy }: NotFoundViewProps) {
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
            {copy.eyebrow}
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
            {copy.titleLead}{" "}
            <span className="bg-[linear-gradient(100deg,#FFFFFF_10%,#C7D9FF_60%,#7FA8FF_100%)] bg-clip-text font-serif text-[1.14em] font-normal italic tracking-[-0.02em] text-transparent">
              {copy.titleAccent}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-[1.8] text-muted">
            {copy.description}
          </p>

          <div className="mt-9 flex w-full flex-col justify-center gap-3 min-[430px]:w-auto min-[430px]:flex-row">
            <ButtonLink
              href={localePath(locale, "/")}
              className="w-full min-[430px]:w-auto"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              {copy.home}
            </ButtonLink>
            <ButtonLink
              href={localePath(locale, "#projects")}
              variant="secondary"
              className="w-full min-[430px]:w-auto"
            >
              {copy.projects}
              <ArrowUpRight aria-hidden="true" className="size-4 text-accent-bright" />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
