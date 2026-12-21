import { Reveal } from "@/components/motion/reveal";
import { ProjectCard } from "@/components/projects/project-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getFeaturedProjects } from "@/lib/projects";
import { getSectionIndex } from "@/lib/sections";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();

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
          label="Featured projects"
          title="Selected work."
          accent="Built end to end."
          description="A closer look at selected builds — the problem, the decisions behind them, and what shipped."
        />

        {projects.length > 0 ? (
          <ul className="mt-14 grid gap-4 sm:mt-16 md:grid-cols-2 lg:gap-5">
            {projects.map((project, index) => (
              <li key={project.slug} className="h-full">
                <Reveal delay={0.08 * index} className="h-full">
                  <ProjectCard project={project} index={index} />
                </Reveal>
              </li>
            ))}
          </ul>
        ) : (
          <Reveal className="mt-14 sm:mt-16">
            <p className="rounded-[26px] border border-dashed border-white/[0.12] bg-white/[0.02] p-8 text-sm leading-relaxed text-muted">
              [Add at least one project to{" "}
              <code className="font-mono text-[12px] text-ink/80">
                src/data/projects.ts
              </code>{" "}
              to populate this section.]
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
