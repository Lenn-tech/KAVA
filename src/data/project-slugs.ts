/**
 * Project slugs shared by every locale. Kept free of content imports so the
 * proxy can validate routes without pulling localized copy into its bundle.
 */
export const projectSlugs = ["heartcare"] as const;

export type ProjectSlug = (typeof projectSlugs)[number];
