/**
 * Content types for the KAVA portfolio.
 *
 * All copy is localized. `SiteContent` describes one complete language, so the
 * English and Indonesian files must satisfy exactly the same shape. Missing
 * links stay `null` and are never rendered as active destinations.
 */

import type { SectionId } from "@/lib/sections";

export type LinkHref = string | null;

/** True when a link contains a real destination rather than an empty value. */
export function isRealHref(href: LinkHref): href is string {
  if (typeof href !== "string") return false;

  const trimmed = href.trim();
  return trimmed.length > 0 && !/^\[.*\]$/.test(trimmed);
}

/** Only real http(s) destinations are allowed for external links. */
export function isExternalHttpUrl(href: LinkHref): href is string {
  return isRealHref(href) && /^https?:\/\//i.test(href.trim());
}

/** True when an email string is a real address rather than empty copy. */
export function isEmailAddress(value: string): boolean {
  const trimmed = value.trim();
  return (
    trimmed.length > 0 &&
    !/^\[.*\]$/.test(trimmed) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
  );
}

/* -------------------------------------------------------------------------- */
/*  Shared section copy                                                        */
/* -------------------------------------------------------------------------- */

export type SectionCopy = {
  label: string;
  navLabel: string;
};

export type SectionHeadingCopy = {
  eyebrow: string;
  title: string;
  accent: string;
  description?: string;
};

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

export type AboutCopy = SectionHeadingCopy & {
  profileLabel: string;
  profileMeta: string;
  glanceLabel: string;
};

/* -------------------------------------------------------------------------- */
/*  Hero                                                                       */
/* -------------------------------------------------------------------------- */

export type HeroCopy = {
  role: string;
  portfolioLabel: string;
  title: { lead: string; accent: string; accentAlt: string };
  description: string;
  primaryCta: string;
  secondaryCta: string;
  focusLabel: string;
  layers: string[];
  scroll: string;
  footnote: string;
  headerTagline: string;
};

export type SystemCanvasCopy = {
  systemMap: string;
  layersCore: string;
  profileMeta: string;
  chipTitle: string;
  chipSubtitle: string;
  codeLabel: string;
  nodes: Record<"interface" | "systems" | "data" | "delivery", string>;
};

/* -------------------------------------------------------------------------- */
/*  Capabilities                                                               */
/* -------------------------------------------------------------------------- */

export type Capability = {
  id: string;
  title: string;
  description: string;
  tags: string[];
};

export type CapabilitiesContent = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  tagsLabel: string;
  items: Capability[];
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

export type TechStackCopy = SectionHeadingCopy & {
  layerLabel: string;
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

export type ProjectGalleryItem = ProjectMedia & {
  id: string;
  title: string;
  caption: string;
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
  projectType?: string;
  institution?: string;
  year?: string;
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
  gallery: ProjectGalleryItem[];
};

export type ProjectsCopy = SectionHeadingCopy & {
  empty: string;
  card: {
    caseStudy: string;
    project: string;
    view: string;
    technologies: string;
  };
};

export type ProjectDetailCopy = {
  breadcrumbHome: string;
  breadcrumbProjects: string;
  caseStudy: string;
  overview: string;
  placeholder: string;
  projectType: string;
  institution: string;
  role: string;
  year: string;
  timeline: string;
  stack: string;
  highlights: string;
  snapshot: string;
  allProjects: string;
  gallery: string;
  galleryEyebrow: string;
  galleryDescription: string;
  demoNotice: string;
  previous: string;
  next: string;
  viewLive: string;
  repository: string;
  opensInNewTab: string;
  technologies: string;
  preview: string;
  placeholderPreview: string;
  blueprintPreview: string;
  breadcrumbLabel: string;
  caseLabel: string;
  emptyHighlights: string;
  emptyNarrative: string;
  projectNav: string;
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
  end?: string;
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
  end?: string;
  details: string[];
};

export type TimelineContent = {
  intro: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
};

export type TimelineCopy = SectionHeadingCopy & {
  experienceLabel: string;
  educationLabel: string;
  visit: string;
  technologies: string;
  counts: {
    role: [string, string];
    entry: [string, string];
  };
  emptyExperience: string;
  emptyEducation: string;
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
  email: string | null;
  socials: SocialLink[];
  availability?: string;
};

export type ContactCopy = {
  eyebrow: string;
  emailLabel: string;
  emailMissing: string;
  emailMissingNote: string;
  elsewhereLabel: string;
  sendEmail: string;
  copyEmail: {
    idle: string;
    copied: string;
    error: string;
    announcementCopied: string;
    announcementError: string;
  };
};

/* -------------------------------------------------------------------------- */
/*  Site stack, footer, 404                                                    */
/* -------------------------------------------------------------------------- */

export type StackStripContent = {
  eyebrow: string;
  title: string;
  description: string;
  items: string[];
};

export type NotFoundCopy = {
  metadataTitle: string;
  metadataDescription: string;
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  description: string;
  home: string;
  projects: string;
};

export type UiCopy = {
  skipToContent: string;
  primaryNav: string;
  mobileNav: string;
  openMenu: string;
  closeMenu: string;
  languageNav: string;
  switchToEnglish: string;
  switchToIndonesian: string;
  logoLabel: string;
  backToTop: string;
  opensInNewTab: string;
  rights: string;
};

export type MetaCopy = {
  description: string;
  keywords: string[];
};

/* -------------------------------------------------------------------------- */
/*  Complete locale                                                            */
/* -------------------------------------------------------------------------- */

export type SiteContent = {
  meta: MetaCopy;
  hero: HeroCopy;
  systemCanvas: SystemCanvasCopy;
  sections: Record<SectionId, SectionCopy>;
  about: AboutContent;
  aboutCopy: AboutCopy;
  capabilities: CapabilitiesContent;
  projects: Project[];
  projectsCopy: ProjectsCopy;
  projectDetail: ProjectDetailCopy;
  techStack: TechStackContent;
  techStackCopy: TechStackCopy;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  timelineCopy: TimelineCopy;
  contact: ContactContent;
  contactCopy: ContactCopy;
  stack: StackStripContent;
  notFound: NotFoundCopy;
  ui: UiCopy;
};
