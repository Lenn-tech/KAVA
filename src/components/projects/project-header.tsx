import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { TagList } from "@/components/ui/tag-list";
import {
  isExternalHttpUrl,
  type Project,
  type ProjectDetailCopy,
} from "@/lib/content";

type ProjectHeaderProps = {
  project: Project;
  labels: ProjectDetailCopy;
};

export function ProjectHeader({ project, labels }: ProjectHeaderProps) {
  const meta = [
    ...(project.projectType
      ? [{ label: labels.projectType, value: project.projectType }]
      : []),
    ...(project.institution
      ? [{ label: labels.institution, value: project.institution }]
      : []),
    { label: labels.role, value: project.role },
    ...(project.year ? [{ label: labels.year, value: project.year }] : []),
    ...(project.timeline
      ? [{ label: labels.timeline, value: project.timeline }]
      : []),
  ];

  const liveHref = isExternalHttpUrl(project.links.live)
    ? project.links.live
    : null;
  const repoHref = isExternalHttpUrl(project.links.repo)
    ? project.links.repo
    : null;
  const hasActions = Boolean(liveHref || repoHref);

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
      <Reveal>
        <p className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-faint">
          <span className="text-accent-bright">{labels.caseStudy}</span>
          <span aria-hidden="true" className="h-px w-8 bg-white/15" />
          {project.status === "placeholder"
            ? labels.placeholder
            : labels.overview}
        </p>

        <h1 className="mt-6 text-[clamp(2.6rem,7vw,5rem)] font-medium leading-[0.98] tracking-[-0.055em] text-balance text-ink">
          {project.title}
        </h1>

        <p className="mt-6 max-w-[38rem] bg-[linear-gradient(100deg,#FFFFFF_18%,#C7D9FF_62%,#8FB4FF_100%)] bg-clip-text font-serif text-[clamp(1.5rem,3.2vw,2.3rem)] font-normal italic leading-[1.18] tracking-[-0.015em] text-transparent">
          {project.tagline}
        </p>

        <p className="mt-6 max-w-[34rem] text-[15px] leading-[1.8] text-muted">
          {project.summary}
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="rounded-[26px] border border-white/[0.07] bg-[linear-gradient(180deg,rgba(255,255,255,0.045)_0%,rgba(255,255,255,0.018)_100%)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:p-7">
          <dl className="divide-y divide-white/[0.06]">
            {meta.map((item) => (
              <div
                key={item.label}
                className="grid gap-1.5 py-4 first:pt-0 last:pb-0 sm:grid-cols-[6.5rem_1fr] sm:items-baseline sm:gap-4"
              >
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-faint">
                  {item.label}
                </dt>
                <dd className="text-[14.5px] leading-relaxed text-ink/90">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          {project.tech.length > 0 && (
            <div className="mt-5 border-t border-white/[0.06] pt-5">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-faint">
                {labels.stack}
              </p>
              <TagList
                items={project.tech}
                label={`${project.title} ${labels.technologies}`}
                className="mt-3"
              />
            </div>
          )}

          {hasActions && (
            <div className="mt-6 flex flex-col gap-3 border-t border-white/[0.06] pt-5 min-[430px]:flex-row">
              {liveHref && (
                <ButtonLink
                  href={liveHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-[430px]:w-auto"
                >
                  {labels.viewLive}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                  <span className="sr-only"> ({labels.opensInNewTab})</span>
                </ButtonLink>
              )}
              {repoHref && (
                <ButtonLink
                  href={repoHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  className="w-full min-[430px]:w-auto"
                >
                  {labels.repository}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-accent-bright"
                  />
                  <span className="sr-only"> ({labels.opensInNewTab})</span>
                </ButtonLink>
              )}
            </div>
          )}
        </div>
      </Reveal>
    </div>
  );
}
