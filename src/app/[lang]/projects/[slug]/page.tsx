import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight, ListChecks } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ProjectHeader } from "@/components/projects/project-header";
import { ProjectMedia } from "@/components/projects/project-media";
import { ProjectNarrative } from "@/components/projects/project-narrative";
import { ProjectNav } from "@/components/projects/project-nav";
import { getContent } from "@/data/content";
import { projectSlugs } from "@/data/project-slugs";
import { isLocale, localePath } from "@/lib/i18n";
import {
  getAdjacentProjects,
  getProjectBySlug,
} from "@/lib/projects";
import { siteConfig } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ lang: string; slug: string }>;
};

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { lang, slug } = await params;

  if (!isLocale(lang)) notFound();

  const project = getProjectBySlug(lang, slug);

  if (!project) {
    notFound();
  }

  const isPlaceholder = project.status === "placeholder";
  const socialTitle = `${project.title} — ${siteConfig.name}`;

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/${lang}/projects/${project.slug}`,
      languages: {
        en: `/en/projects/${project.slug}`,
        id: `/id/projects/${project.slug}`,
        "x-default": `/en/projects/${project.slug}`,
      },
    },
    robots: isPlaceholder
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: "article",
      locale: lang === "en" ? "en_US" : "id_ID",
      siteName: siteConfig.name,
      title: socialTitle,
      description: project.summary,
    },
    twitter: {
      card: "summary",
      title: socialTitle,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { lang, slug } = await params;

  if (!isLocale(lang)) notFound();

  const content = getContent(lang);
  const project = getProjectBySlug(lang, slug);

  if (!project) {
    notFound();
  }

  const labels = content.projectDetail;
  const { previous, next } = getAdjacentProjects(lang, project.slug);
  const coverEyebrow =
    project.status === "placeholder"
      ? labels.placeholderPreview
      : labels.preview;

  return (
    <article
      id="top"
      className="relative isolate overflow-hidden pb-24 pt-28 sm:pb-28 sm:pt-32 lg:pb-32 lg:pt-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-16rem] top-[-10rem] -z-10 size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.2),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-18rem] top-[28rem] -z-10 size-[38rem] rounded-full bg-[radial-gradient(closest-side,rgba(29,78,216,0.09),transparent)]"
      />

      <div className="container-shell">
        <Reveal>
          <nav aria-label={labels.breadcrumbLabel}>
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-faint">
              <li>
                <Link
                  href={localePath(lang, "/")}
                  className="rounded-sm outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                >
                  {labels.breadcrumbHome}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3" />
              </li>
              <li>
                <Link
                  href={localePath(lang, "#projects")}
                  className="rounded-sm outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                >
                  {labels.breadcrumbProjects}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3" />
              </li>
              <li
                aria-current="page"
                className="max-w-[15rem] truncate text-muted sm:max-w-xs"
              >
                {project.title}
              </li>
            </ol>
          </nav>
        </Reveal>

        <div className="mt-10 sm:mt-12">
          <ProjectHeader project={project} labels={labels} />
        </div>

        <Reveal delay={0.12} className="mt-12 sm:mt-14 lg:mt-16">
          <div className="rounded-[30px] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(255,255,255,0.045)_0%,rgba(255,255,255,0.015)_100%)] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_50px_100px_-50px_rgba(0,0,0,0.9)]">
            <div className="overflow-hidden rounded-[22px] border border-white/[0.06]">
              <ProjectMedia
                media={project.cover}
                eyebrow={coverEyebrow}
                previewLabel={labels.blueprintPreview}
                caseLabel={labels.caseLabel}
                className="aspect-[16/10] sm:aspect-[16/9]"
                sizes="(min-width: 1360px) 1280px, 100vw"
              />
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 sm:mt-16 lg:mt-20 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-start lg:gap-16">
          <Reveal className="lg:sticky lg:top-28">
            <aside
              aria-labelledby="project-highlights-title"
              className="rounded-[28px] border border-white/[0.07] bg-[#0D1118]/80 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl border border-accent-bright/20 bg-accent/[0.12] text-accent-bright shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                  <ListChecks
                    aria-hidden="true"
                    className="size-[18px]"
                    strokeWidth={1.6}
                  />
                </span>
                <div>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-faint">
                    {labels.snapshot}
                  </p>
                  <h2
                    id="project-highlights-title"
                    className="mt-0.5 text-[1.2rem] font-medium tracking-[-0.025em] text-ink"
                  >
                    {labels.highlights}
                  </h2>
                </div>
              </div>

              {project.highlights.length > 0 ? (
                <ol className="mt-6 space-y-4 border-t border-white/[0.06] pt-6">
                  {project.highlights.map((highlight, index) => (
                    <li key={index} className="flex gap-3.5">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 font-mono text-[9.5px] tracking-[0.16em] text-accent-bright"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[14px] leading-[1.75] text-muted">
                        {highlight}
                      </span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-6 border-t border-white/[0.06] pt-6 text-sm leading-relaxed text-muted">
                  {labels.emptyHighlights}
                </p>
              )}

              <div className="mt-7 border-t border-white/[0.06] pt-5">
                <Link
                  href={localePath(lang, "#projects")}
                  className="group inline-flex items-center gap-2 rounded-lg text-[13px] font-medium text-ink transition-colors hover:text-accent-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                >
                  <ArrowLeft
                    aria-hidden="true"
                    className="size-4 text-accent-bright transition-transform duration-300 group-hover:-translate-x-0.5"
                  />
                  {labels.allProjects}
                </Link>
              </div>
            </aside>
          </Reveal>

          <div>
            <ProjectNarrative sections={project.sections} labels={labels} />

            {project.gallery.length > 0 && (
              <div className="mt-12 sm:mt-14">
                <h2 className="text-[1.5rem] font-medium tracking-[-0.03em] text-ink">
                  {labels.gallery}
                </h2>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {project.gallery.map((media, index) => (
                    <li key={`${media.src}-${index}`}>
                      <Reveal delay={0.05 * index}>
                        <div className="overflow-hidden rounded-[22px] border border-white/[0.07]">
                          <ProjectMedia
                            media={media}
                            eyebrow={labels.preview}
                            previewLabel={labels.blueprintPreview}
                            caseLabel={labels.caseLabel}
                            className="aspect-[4/3]"
                            sizes="(min-width: 1024px) 30vw, 100vw"
                          />
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {(previous || next) && (
          <div className="mt-16 border-t border-white/[0.06] pt-8 sm:mt-20">
            <ProjectNav
              previous={previous}
              next={next}
              locale={lang}
              labels={labels}
            />
          </div>
        )}
      </div>
    </article>
  );
}
