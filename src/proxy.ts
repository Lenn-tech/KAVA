import { NextResponse, type NextRequest } from "next/server";
import { projectSlugs } from "@/data/project-slugs";
import { defaultLocale, isLocale } from "@/lib/i18n";

const knownProjectSlugs = new Set<string>(projectSlugs);
const LOCALE_HEADER = "x-kava-locale";

/**
 * Locale routing and real 404 responses.
 *
 * Every page lives under `/{locale}`. Unprefixed paths are redirected to the
 * default English locale. With Cache Components, `notFound()` inside a route
 * runs after the streaming shell and cannot set a 404 status, so unknown paths
 * are rewritten to an unmatched URL; Next.js then renders the localized
 * `global-not-found` page with a real 404 status.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];

  // Next.js metadata and icon routes must reach the app untouched.
  if (
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/-/icon.svg"
  ) {
    return NextResponse.next();
  }
  if (segments.length === 2 && segments[1] === "icon.svg") {
    return NextResponse.next();
  }

  if (!first || !isLocale(first)) {
    const url = request.nextUrl.clone();
    url.pathname =
      pathname === "/" ? `/${defaultLocale}` : `/${defaultLocale}${pathname}`;
    return NextResponse.redirect(url);
  }

  const rest = segments.slice(1);
  const isHome = rest.length === 0;

  let isKnownProject = false;
  if (rest.length === 2 && rest[0] === "projects") {
    try {
      isKnownProject = knownProjectSlugs.has(decodeURIComponent(rest[1]));
    } catch {
      isKnownProject = false;
    }
  }

  if (isHome || isKnownProject) return NextResponse.next();

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(LOCALE_HEADER, first);

  const url = request.nextUrl.clone();
  url.pathname = `/${first}/__missing`;

  return NextResponse.rewrite(url, {
    request: { headers: requestHeaders },
    status: 404,
  });
}

export const config = {
  // Next.js metadata routes and static artwork in `public/images` must bypass
  // locale routing so they resolve at the root instead of being redirected to
  // a locale-prefixed path.
  matcher: [
    "/((?!_next/|__nextjs|images/|robots[.]txt$|sitemap[.]xml$).*)",
  ],
};
