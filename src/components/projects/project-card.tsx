import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectMedia } from "@/components/projects/project-media";
import { TagList } from "@/components/ui/tag-list";
import type {
  Project,
  ProjectDetailCopy,
  ProjectsCopy,
} from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";

type ProjectCardProps = {
  project: Project;
  index: number;
  locale: Locale;
  labels: ProjectsCopy["card"];
  detailLabels: Pick<
    ProjectDetailCopy,
    "blueprintPreview" | "caseLabel" | "institution" | "role"
  >;
  variant?: "grid" | "showcase";
};

/**
 * Featured project card. The title link stretches across the whole card via a
 * pseudo-element, keeping one clear tab stop while the entire surface is
 * clickable. Hover motion is CSS-only. A single featured project uses the
 * wider `showcase` layout; multiple projects fall back to the `grid` card.
 */
export function ProjectCard({
  project,
  index,
  locale,
  labels,
  detailLabels,
  variant = "grid",
}: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");
  const href = localePath(locale, `/projects/${project.slug}`);
  const hasMeta = Boolean(project.institution || project.role);

  if (variant === "showcase") {
    return (
      <article className="capability-card group relative grid overflow-hidden rounded-[30px] border border-white/[0.07] bg-[linear-gradient(180deg,rgba(255,255,255,0.045)_0%,rgba(255,255,255,0.018)_100%)] transition-[translate,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-accent-bright/25 hover:shadow-[0_30px_60px_-30px_rgba(37,99,235,0.5)] focus-within:border-accent-bright/25 lg:grid-cols-[1.06fr_0.94fr]">
        <div className="relative m-2 flex overflow-hidden rounded-[22px] border border-white/[0.06]">
          <ProjectMedia
            media={project.cover}
            eyebrow={`${labels.project} ${number}`}
            previewLabel={detailLabels.blueprintPreview}
            caseLabel={detailLabels.caseLabel}
            className="aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-auto lg:h-full lg:min-h-[30rem]"
            sizes="(min-width: 1024px) 680px, (min-width: 640px) 90vw, 92vw"
            phoneSizes="(min-width: 1024px) 300px, (min-width: 640px) 260px, 55vw"
          />
        </div>

        <div className="flex min-w-0 flex-col px-6 pb-7 pt-4 sm:px-8 sm:pb-8 lg:px-8 lg:py-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
              {labels.caseStudy} / {number}
            </span>
            {project.projectType && (
              <span className="inline-flex items-center gap-2 rounded-full border border-accent-bright/20 bg-accent/[0.1] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-accent-bright">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-accent-bright shadow-[0_0_10px_2px_rgba(96,165,250,0.45)]"
                />
                {project.projectType}
              </span>
            )}
          </div>

          <h3 className="mt-5 text-[2rem] font-medium leading-[1.02] tracking-[-0.04em] text-ink sm:text-[2.35rem]">
            <Link
              href={href}
              className="rounded-sm outline-none after:absolute after:inset-0 after:z-20 after:rounded-[30px] after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-accent-bright focus-visible:after:ring-inset"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-3 bg-[linear-gradient(100deg,#FFFFFF_18%,#C7D9FF_62%,#8FB4FF_100%)] bg-clip-text font-serif text-[1.3rem] font-normal italic leading-[1.2] tracking-[-0.01em] text-transparent sm:text-[1.45rem]">
            {project.tagline}
          </p>

          <p className="mt-4 text-[14.5px] leading-[1.8] text-muted">
            {project.summary}
          </p>

          {hasMeta && (
            <dl className="mt-6 divide-y divide-white/[0.06] border-y border-white/[0.06]">
              {project.institution && (
                <div className="grid gap-1 py-3 sm:grid-cols-[6.5rem_1fr] sm:items-baseline sm:gap-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                    {detailLabels.institution}
                  </dt>
                  <dd className="text-[13.5px] leading-relaxed text-ink/90">
                    {project.institution}
                  </dd>
                </div>
              )}
              <div className="grid gap-1 py-3 sm:grid-cols-[6.5rem_1fr] sm:items-baseline sm:gap-4">
                <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                  {detailLabels.role}
                </dt>
                <dd className="text-[13.5px] leading-relaxed text-ink/90">
                  {project.role}
                </dd>
              </div>
            </dl>
          )}

          <div className="mt-auto pt-7">
            <TagList
              items={project.tech}
              label={`${project.title} ${labels.technologies}`}
            />

            <div className="mt-6 flex items-center justify-end gap-4 border-t border-white/[0.06] pt-5">
              <span className="inline-flex shrink-0 items-center gap-2 text-[13.5px] font-medium text-ink transition-colors duration-300 group-hover:text-accent-bright">
                {labels.view}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 text-accent-bright transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="capability-card group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/[0.07] bg-[linear-gradient(180deg,rgba(255,255,255,0.045)_0%,rgba(255,255,255,0.018)_100%)] transition-[translate,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-accent-bright/25 hover:shadow-[0_30px_60px_-30px_rgba(37,99,235,0.5)] focus-within:border-accent-bright/25">
      <div className="relative m-2 overflow-hidden rounded-[21px] border border-white/[0.06]">
        <ProjectMedia
          media={project.cover}
          eyebrow={`${labels.project} ${number}`}
          previewLabel={detailLabels.blueprintPreview}
          caseLabel={detailLabels.caseLabel}
          className="aspect-[16/10]"
          sizes="(min-width: 1024px) 580px, (min-width: 768px) 45vw, 92vw"
          phoneSizes="(min-width: 1024px) 170px, (min-width: 768px) 150px, 120px"
        />
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6 pt-4 sm:px-7 sm:pb-7">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
            {labels.caseStudy} / {number}
          </span>
          {project.year && (
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              {project.year}
            </span>
          )}
        </div>

        <h3 className="mt-4 text-[1.45rem] font-medium leading-[1.15] tracking-[-0.03em] text-ink sm:text-[1.65rem]">
          <Link
            href={href}
            className="rounded-sm outline-none after:absolute after:inset-0 after:z-20 after:rounded-[28px] after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-accent-bright focus-visible:after:ring-inset"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-3 text-[14px] leading-[1.75] text-muted">
          {project.summary}
        </p>

        <div className="mt-auto pt-7">
          <TagList
            items={project.tech}
            label={`${project.title} ${labels.technologies}`}
          />

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.06] pt-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
              {project.role}
            </span>
            <span className="inline-flex shrink-0 items-center gap-2 text-[13px] font-medium text-ink transition-colors duration-300 group-hover:text-accent-bright">
              {labels.view}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 text-accent-bright transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
