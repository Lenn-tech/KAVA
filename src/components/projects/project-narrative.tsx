import { Reveal } from "@/components/motion/reveal";
import type { ProjectSection } from "@/lib/content";

type ProjectNarrativeProps = {
  sections: ProjectSection[];
};

/**
 * Renders the extensible case-study body. Add, remove, or reorder sections in
 * project data without touching this component.
 */
export function ProjectNarrative({ sections }: ProjectNarrativeProps) {
  if (sections.length === 0) {
    return (
      <p className="rounded-[24px] border border-dashed border-white/[0.12] bg-white/[0.02] p-6 text-sm leading-relaxed text-muted">
        [Add narrative sections to this project in{" "}
        <code className="font-mono text-[12px] text-ink/80">
          src/data/projects.ts
        </code>
        .]
      </p>
    );
  }

  return (
    <div className="space-y-12 sm:space-y-14">
      {sections.map((section, index) => {
        const headingId = `project-section-${index}-title`;

        return (
          <Reveal key={`${section.id}-${index}`} delay={0.04 * index}>
            <section aria-labelledby={headingId}>
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="font-mono text-[10px] tracking-[0.22em] text-accent-bright"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-white/10"
                />
                <h2
                  id={headingId}
                  className="text-[1.7rem] font-medium leading-tight tracking-[-0.035em] text-ink sm:text-[2rem]"
                >
                  {section.heading}
                </h2>
              </div>

              {section.paragraphs.length > 0 && (
                <div className="mt-5 space-y-4">
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={paragraphIndex}
                      className="text-[15px] leading-[1.85] text-muted sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-6 space-y-3 rounded-[22px] border border-white/[0.06] bg-white/[0.02] p-5 sm:p-6">
                  {section.bullets.map((bullet, bulletIndex) => (
                    <li
                      key={bulletIndex}
                      className="flex gap-3 text-[14px] leading-[1.75] text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-accent-bright/70 shadow-[0_0_10px_1px_rgba(96,165,250,0.35)]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </Reveal>
        );
      })}
    </div>
  );
}
