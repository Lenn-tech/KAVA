import type { MetadataRoute } from "next";
import { projectSlugs } from "@/data/project-slugs";
import { defaultLocale, locales, localePath, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/site";

type LocalizedPaths = Partial<Record<Locale, string>>;

function languageAlternates(paths: LocalizedPaths): Record<string, string> {
  const languages: Record<string, string> = {};

  for (const locale of locales) {
    const path = paths[locale];
    if (path) languages[locale] = absoluteUrl(path);
  }

  const xDefaultPath =
    paths[defaultLocale] ?? locales.map((locale) => paths[locale]).find(Boolean);

  if (xDefaultPath) languages["x-default"] = absoluteUrl(xDefaultPath);

  return languages;
}

/**
 * Public, indexable routes: the two localized home pages plus every published
 * project page in each locale, with hreflang alternates. Placeholder projects
 * and routes the proxy rejects are excluded.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  const homePaths: LocalizedPaths = {};
  for (const locale of locales) {
    homePaths[locale] = localePath(locale);
  }

  for (const locale of locales) {
    const path = homePaths[locale];
    if (!path) continue;

    entries.push({
      url: absoluteUrl(path),
      alternates: { languages: languageAlternates(homePaths) },
    });
  }

  const knownSlugs = new Set<string>(projectSlugs);
  const projectPaths = new Map<string, LocalizedPaths>();

  for (const locale of locales) {
    for (const project of getProjects(locale)) {
      if (project.status === "placeholder" || !knownSlugs.has(project.slug)) {
        continue;
      }

      const paths = projectPaths.get(project.slug) ?? {};
      paths[locale] = localePath(locale, `/projects/${project.slug}`);
      projectPaths.set(project.slug, paths);
    }
  }

  for (const paths of projectPaths.values()) {
    const languages = languageAlternates(paths);

    for (const locale of locales) {
      const path = paths[locale];
      if (!path) continue;

      entries.push({
        url: absoluteUrl(path),
        alternates: { languages },
      });
    }
  }

  return entries;
}
