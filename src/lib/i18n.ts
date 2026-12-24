/**
 * Locale registry and path helpers.
 *
 * The site is served from explicit locale prefixes (`/en`, `/id`). English is
 * the default: the proxy redirects unprefixed paths to `/en`, and every
 * internal link must be built with `localePath` so navigation never drops the
 * locale segment.
 */

export const locales = ["en", "id"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Prefixes an internal path with its locale. Hash paths are supported. */
export function localePath(locale: Locale, path = "/"): string {
  if (path === "" || path === "/") return `/${locale}`;

  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${normalized}`;
}

/** Swaps the locale segment of a pathname, preserving the rest of the route. */
export function switchLocalePath(pathname: string, locale: Locale): string {
  const rest = pathname.replace(/^\/(?:en|id)(?=\/|$)/, "");

  return `/${locale}${rest}`;
}
