import { Reveal } from "@/components/motion/reveal";
import { ProjectCard } from "@/components/projects/project-card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { SiteContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { getFeaturedProjects } from "@/lib/projects";
import { getSectionIndex } from "@/lib/sections";
import { cn } from "@/lib/utils";

type FeaturedProjectsProps = {
  locale: Locale;
  content: SiteContent;
};

export function FeaturedProjects({ locale, content }: FeaturedProjectsProps) {
  const projects = getFeaturedProjects(locale);
  const copy = content.projectsCopy;
  const isSingle = projects.length === 1;

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative border-t border-white/[0.06] py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="container-shell">
        <SectionHeading
          id="projects-title"
          index={getSectionIndex("projects")}
          label={copy.eyebrow}
          title={copy.title}
          accent={copy.accent}
          description={copy.description}
        />

        {projects.length > 0 ? (
          <ul
            className={cn(
              "mt-14 grid gap-4 sm:mt-16 lg:gap-5",
              !isSingle && "md:grid-cols-2",
            )}
          >
            {projects.map((project, index) => (
              <li key={project.slug} className="h-full">
                <Reveal delay={0.08 * index} className="h-full">
                  <ProjectCard
                    project={project}
                    index={index}
                    locale={locale}
                    labels={copy.card}
                    detailLabels={content.projectDetail}
                    variant={isSingle ? "showcase" : "grid"}
                  />
                </Reveal>
              </li>
            ))}
          </ul>
        ) : (
          <Reveal className="mt-14 sm:mt-16">
            <p className="rounded-[26px] border border-dashed border-white/[0.12] bg-white/[0.02] p-8 text-sm leading-relaxed text-muted">
              {copy.empty}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
