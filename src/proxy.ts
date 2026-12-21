import { NextResponse, type NextRequest } from "next/server";
import { getProjectSlugs } from "@/lib/projects";

const knownProjectSlugs = new Set(getProjectSlugs());

/**
 * With Cache Components, the page's notFound() check for an unlisted
 * `/projects/[slug]` runs after the `200` app shell starts streaming. Check
 * the slug here, before rendering, so unknown projects return a real `404`
 * status instead of a soft 404. Known slugs continue to the static page.
 */
export function proxy(request: NextRequest) {
  const match = /^\/projects\/([^/]+)\/?$/.exec(request.nextUrl.pathname);
  if (!match) return NextResponse.next();

  let slug: string;
  try {
    slug = decodeURIComponent(match[1]);
  } catch {
    return NextResponse.next();
  }

  if (knownProjectSlugs.has(slug)) return NextResponse.next();

  return NextResponse.rewrite(new URL("/_not-found", request.url), {
    status: 404,
  });
}

export const config = {
  matcher: ["/projects/:path*"],
};
