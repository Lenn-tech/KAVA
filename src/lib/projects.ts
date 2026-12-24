import { getContent } from "@/data/content";
import { projectSlugs } from "@/data/project-slugs";
import type { Project } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export function getProjects(locale: Locale): Project[] {
  return [...getContent(locale).projects].sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(locale: Locale): Project[] {
  return getProjects(locale).filter((project) => project.featured);
}

export function getProjectBySlug(
  locale: Locale,
  slug: string,
): Project | undefined {
  return getProjects(locale).find((project) => project.slug === slug);
}

export function getProjectSlugs(): readonly string[] {
  return projectSlugs;
}

export function getAdjacentProjects(
  locale: Locale,
  slug: string,
): {
  previous: Project | null;
  next: Project | null;
} {
  const projects = getProjects(locale);
  const position = projects.findIndex((project) => project.slug === slug);

  if (position === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: position > 0 ? projects[position - 1] : null,
    next: position < projects.length - 1 ? projects[position + 1] : null,
  };
}
