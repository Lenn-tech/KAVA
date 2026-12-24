import { FileText } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ExternalLink } from "@/components/ui/external-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { isRealHref, type SiteContent } from "@/lib/content";
import { getSectionIndex } from "@/lib/sections";
import { cn } from "@/lib/utils";

type AboutProps = {
  content: SiteContent;
};

export function About({ content }: AboutProps) {
  const { heading, intro, principles, facts, resume } = content.about;
  const copy = content.aboutCopy;
  const resumeHref = resume && isRealHref(resume.href) ? resume.href : null;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative border-t border-white/[0.06] py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="container-shell">
        <SectionHeading
          id="about-title"
          index={getSectionIndex("about")}
          label={copy.eyebrow}
          title={heading.lead}
          accent={heading.accent}
          description={copy.description}
        />

        <div className="mt-14 grid gap-4 sm:mt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-5">
          <Reveal className="h-full">
            <div className="relative h-full overflow-hidden rounded-[28px] border border-white/[0.07] bg-[linear-gradient(180deg,rgba(255,255,255,0.045)_0%,rgba(255,255,255,0.018)_100%)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:p-8 lg:p-10">
              <div
                aria-hidden="true"
                className="blueprint-dots pointer-events-none absolute -right-10 -top-10 size-56 opacity-40"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.22),transparent)]"
              />

              <div className="relative z-10 flex items-center gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                  {copy.profileLabel}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-white/[0.06]"
                />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  {copy.profileMeta}
                </span>
              </div>

              <div className="relative z-10 mt-7 space-y-5">
                {intro.map((paragraph, index) => (
                  <p
                    key={index}
                    className={cn(
                      "text-[15px] leading-[1.85] sm:text-base",
                      index === 0 ? "text-ink/90" : "text-muted",
                    )}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {resume && resumeHref && (
                <div className="relative z-10 mt-8">
                  <ExternalLink
                    href={resumeHref}
                    newTabLabel={content.ui.opensInNewTab}
                    className="group inline-flex items-center gap-2.5 border border-white/[0.09] bg-white/[0.03] px-5 py-2.5 text-[13px] font-medium text-ink transition-[translate,background-color,border-color] duration-300 hover:-translate-y-0.5 hover:border-white/[0.18] hover:bg-white/[0.06]"
                  >
                    <FileText
                      aria-hidden="true"
                      className="size-4 text-accent-bright"
                    />
                    {resume.label}
                  </ExternalLink>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/[0.07] bg-[#0D1118]/80 p-6 sm:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                {copy.glanceLabel}
              </p>

              <dl className="mt-6 flex flex-1 flex-col justify-center divide-y divide-white/[0.06] border-y border-white/[0.06]">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid gap-1.5 py-5 sm:grid-cols-[7.5rem_1fr] sm:items-baseline sm:gap-4"
                  >
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-faint">
                      {fact.label}
                    </dt>
                    <dd className="text-[14.5px] leading-relaxed text-ink/90">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <ol className="mt-4 grid gap-4 sm:mt-5 md:grid-cols-3 lg:gap-5">
          {principles.map((principle, index) => (
            <li key={principle.title} className="h-full">
              <Reveal delay={0.08 * index} className="h-full">
                <article className="capability-card group relative flex h-full flex-col rounded-[24px] border border-white/[0.07] bg-[linear-gradient(180deg,rgba(255,255,255,0.035)_0%,rgba(255,255,255,0.015)_100%)] p-6 transition-[translate,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-accent-bright/25 hover:shadow-[0_30px_60px_-30px_rgba(37,99,235,0.5)]">
                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <span
                      aria-hidden="true"
                      className="font-mono text-[10px] tracking-[0.2em] text-accent-bright"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px w-8 bg-white/10 transition-[width,background-color] duration-500 group-hover:w-12 group-hover:bg-accent-bright/50"
                    />
                  </div>
                  <h3 className="relative z-10 mt-5 text-[1.15rem] font-medium tracking-[-0.025em] text-ink">
                    {principle.title}
                  </h3>
                  <p className="relative z-10 mt-2.5 text-[14px] leading-[1.75] text-muted">
                    {principle.description}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
