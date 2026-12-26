/**
 * Canonical production origin for absolute URLs (canonical links, hreflang
 * alternates, sitemap, and robots). Keep this as the single source of truth.
 */
const PRODUCTION_URL = "https://kava-woad.vercel.app";

export const siteConfig = {
  name: "KAVA",
  url: PRODUCTION_URL,
  copyrightYear: 2026,
} as const;

/** Resolves an app-relative path against the canonical production origin. */
export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;

  return `${siteConfig.url}${normalized === "/" ? "" : normalized}`;
}
