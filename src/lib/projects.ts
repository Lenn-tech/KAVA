import { projects } from "@/data/projects";
import type { Project } from "@/lib/content";

/** Projects ordered for display; sorting is derived, data stays declarative. */
const orderedProjects = [...projects].sort((a, b) => a.order - b.order);

export function getAllProjects(): Project[] {
  return orderedProjects;
}

export function getFeaturedProjects(): Project[] {
  return orderedProjects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return orderedProjects.find((project) => project.slug === slug);
}

export function getProjectSlugs(): string[] {
  return orderedProjects.map((project) => project.slug);
}

export function getAdjacentProjects(slug: string): {
  previous: Project | null;
  next: Project | null;
} {
  const position = orderedProjects.findIndex(
    (project) => project.slug === slug,
  );

  if (position === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: position > 0 ? orderedProjects[position - 1] : null,
    next:
      position < orderedProjects.length - 1
        ? orderedProjects[position + 1]
        : null,
  };
}
