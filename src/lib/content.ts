/**
 * Content types and placeholder helpers for the KAVA portfolio.
 *
 * Copy that requires personal input is wrapped with `placeholder()` so it is
 * visibly bracketed in the UI and can be detected by guards (`isPlaceholder`).
 * Missing URLs stay `null` and must never be rendered as active links.
 */

export type Placeholder = `[${string}]`;

export type LinkHref = string | null;

export const placeholder = (label: string): Placeholder => `[${label}]`;

export const isPlaceholder = (value: string): value is Placeholder =>
  /^\[.*\]$/.test(value);

/** True when a link contains a real destination rather than a placeholder. */
export function isRealHref(href: LinkHref): href is string {
  if (typeof href !== "string") return false;

  const trimmed = href.trim();
  return trimmed.length > 0 && !isPlaceholder(trimmed);
}

/** Only real http(s) destinations are allowed for external links. */
export function isExternalHttpUrl(href: LinkHref): href is string {
  return isRealHref(href) && /^https?:\/\//i.test(href.trim());
}

/** True when an email string is a real address rather than placeholder copy. */
export function isEmailAddress(value: string): boolean {
  const trimmed = value.trim();
  return (
    trimmed.length > 0 &&
    !isPlaceholder(trimmed) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
  );
}

/* -------------------------------------------------------------------------- */
/*  About                                                                      */
/* -------------------------------------------------------------------------- */

export type AboutFact = {
  label: string;
  value: string;
};

export type AboutPrinciple = {
  title: string;
  description: string;
};

export type AboutContent = {
  heading: { lead: string; accent: string };
  intro: string[];
  principles: AboutPrinciple[];
  facts: AboutFact[];
  portrait: { src: string; alt: string } | null;
  resume: { label: string; href: LinkHref } | null;
};

/* -------------------------------------------------------------------------- */
/*  Tech stack                                                                 */
/* -------------------------------------------------------------------------- */

export type StackTool = {
  name: string;
  note?: string;
};

export type StackGroup = {
  id: string;
  label: string;
  summary?: string;
  tools: StackTool[];
};

export type TechStackContent = {
  intro: string;
  groups: StackGroup[];
};

/* -------------------------------------------------------------------------- */
/*  Projects                                                                   */
/* -------------------------------------------------------------------------- */

export type ProjectMedia = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Project = {
  slug: string;
  status: "published" | "placeholder";
  featured: boolean;
  order: number;
  title: string;
  tagline: string;
  summary: string;
  year: string;
  role: string;
  timeline?: string;
  tech: string[];
  highlights: string[];
  cover: ProjectMedia | null;
  links: {
    live: LinkHref;
    repo: LinkHref;
  };
  sections: ProjectSection[];
  gallery: ProjectMedia[];
};

/* -------------------------------------------------------------------------- */
/*  Experience & education                                                     */
/* -------------------------------------------------------------------------- */

export type ExperienceEntry = {
  id: string;
  role: string;
  organization: string;
  location?: string;
  type?: string;
  start: string;
  end: string;
  summary?: string;
  highlights: string[];
  tech: string[];
  link: LinkHref;
};

export type EducationEntry = {
  id: string;
  credential: string;
  institution: string;
  location?: string;
  start: string;
  end: string;
  details: string[];
};

export type TimelineContent = {
  intro: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
};

/* -------------------------------------------------------------------------- */
/*  Contact                                                                    */
/* -------------------------------------------------------------------------- */

export type SocialLink = {
  label: string;
  href: LinkHref;
  handle?: string;
};

export type ContactContent = {
  heading: { lead: string; accent: string };
  intro: string;
  email: string;
  socials: SocialLink[];
  availability?: string;
};
