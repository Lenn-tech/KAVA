import { Briefcase, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ExternalLink } from "@/components/ui/external-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { TagList } from "@/components/ui/tag-list";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { isExternalHttpUrl } from "@/lib/content";
import { getSectionIndex } from "@/lib/sections";

export function ExperienceEducation() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative border-t border-white/[0.06] py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="container-shell">
        <SectionHeading
          id="experience-title"
          index={getSectionIndex("experience")}
          label="Experience & education"
          title="A path shaped by"
          accent="shipping and learning."
          description="The roles, collaborations, and formal learning that sit behind the work."
        />

        <div className="mt-14 grid gap-4 sm:mt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-5">
          <Reveal className="h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/[0.07] bg-[linear-gradient(180deg,rgba(255,255,255,0.04)_0%,rgba(255,255,255,0.015)_100%)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.15),transparent)]"
              />

              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-accent-bright/20 bg-accent/[0.12] text-accent-bright shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                    <Briefcase
                      aria-hidden="true"
                      className="size-[18px]"
                      strokeWidth={1.6}
                    />
                  </span>
                  <h3 className="text-[1.2rem] font-medium tracking-[-0.025em] text-ink">
                    Experience
                  </h3>
                </div>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-faint">
                  {String(experience.length).padStart(2, "0")}{" "}
                  {experience.length === 1 ? "role" : "roles"}
                </span>
              </div>

              {experience.length > 0 ? (
                <ol className="relative z-10 mt-8 space-y-8">
                  {experience.map((entry) => (
                    <li
                      key={entry.id}
                      className="relative border-l border-white/[0.08] pl-5 sm:pl-6"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[4.5px] top-1.5 size-[9px] rounded-full border border-accent-bright/70 bg-background shadow-[0_0_0_4px_rgba(37,99,235,0.12)]"
                      />

                      <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-faint">
                        <span className="text-accent-bright">
                          {entry.start} — {entry.end}
                        </span>
                        {entry.type && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{entry.type}</span>
                          </>
                        )}
                      </p>

                      <h4 className="mt-3 text-[1.2rem] font-medium leading-snug tracking-[-0.025em] text-ink">
                        {entry.role}
                      </h4>

                      <p className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] text-muted">
                        <span>{entry.organization}</span>
                        {entry.location && (
                          <>
                            <span
                              aria-hidden="true"
                              className="size-1 rounded-full bg-white/25"
                            />
                            <span>{entry.location}</span>
                          </>
                        )}
                      </p>

                      {entry.summary && (
                        <p className="mt-4 text-[14px] leading-[1.75] text-muted">
                          {entry.summary}
                        </p>
                      )}

                      {entry.highlights.length > 0 && (
                        <ul className="mt-4 space-y-2.5">
                          {entry.highlights.map((highlight, index) => (
                            <li
                              key={index}
                              className="flex gap-3 text-[14px] leading-[1.7] text-muted"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-accent-bright/70"
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {entry.tech.length > 0 && (
                        <TagList
                          items={entry.tech}
                          label={`${entry.role} technologies`}
                          className="mt-5"
                        />
                      )}

                      {isExternalHttpUrl(entry.link) && (
                        <ExternalLink
                          href={entry.link}
                          className="group mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-bright transition-colors hover:text-white"
                        >
                          Visit organization
                        </ExternalLink>
                      )}
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="relative z-10 mt-8 rounded-[20px] border border-dashed border-white/[0.12] bg-white/[0.02] p-5 text-sm leading-relaxed text-muted">
                  [Add experience entries in{" "}
                  <code className="font-mono text-[12px] text-ink/80">
                    src/data/experience.ts
                  </code>
                  .]
                </p>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/[0.07] bg-[#0D1118]/80 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-accent-bright">
                    <GraduationCap
                      aria-hidden="true"
                      className="size-[19px]"
                      strokeWidth={1.6}
                    />
                  </span>
                  <h3 className="text-[1.2rem] font-medium tracking-[-0.025em] text-ink">
                    Education
                  </h3>
                </div>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-faint">
                  {String(education.length).padStart(2, "0")}{" "}
                  {education.length === 1 ? "entry" : "entries"}
                </span>
              </div>

              {education.length > 0 ? (
                <ol className="mt-8 space-y-4">
                  {education.map((entry) => (
                    <li
                      key={entry.id}
                      className="rounded-[20px] border border-white/[0.06] bg-white/[0.02] p-5"
                    >
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-accent-bright">
                        {entry.start} — {entry.end}
                      </p>
                      <h4 className="mt-3 text-[1.1rem] font-medium leading-snug tracking-[-0.02em] text-ink">
                        {entry.credential}
                      </h4>
                      <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13.5px] text-muted">
                        <span>{entry.institution}</span>
                        {entry.location && (
                          <>
                            <span
                              aria-hidden="true"
                              className="size-1 rounded-full bg-white/25"
                            />
                            <span>{entry.location}</span>
                          </>
                        )}
                      </p>

                      {entry.details.length > 0 && (
                        <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                          {entry.details.map((detail, index) => (
                            <li
                              key={index}
                              className="flex gap-2.5 text-[13.5px] leading-[1.65] text-muted"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-[0.5rem] size-1 shrink-0 rounded-full bg-white/25"
                              />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-8 rounded-[20px] border border-dashed border-white/[0.12] bg-white/[0.02] p-5 text-sm leading-relaxed text-muted">
                  [Add education entries in{" "}
                  <code className="font-mono text-[12px] text-ink/80">
                    src/data/education.ts
                  </code>
                  .]
                </p>
              )}

              <div aria-hidden="true" className="mt-auto pt-8">
                <div className="h-px w-full bg-gradient-to-r from-white/[0.08] via-white/[0.03] to-transparent" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
