/**
 * Single source of truth for the homepage section order, numbering, and
 * navigation. `sections` follows the DOM order so indices stay in sync with
 * the rendered page; `primaryNav` selects the links shown in the desktop pill.
 */

export const sections = [
  {
    id: "top",
    label: "Overview",
    navLabel: "Overview",
    primaryNav: true,
  },
  {
    id: "about",
    label: "About Me",
    navLabel: "About",
    primaryNav: true,
  },
  {
    id: "capabilities",
    label: "Capabilities",
    navLabel: "Capabilities",
    primaryNav: false,
  },
  {
    id: "projects",
    label: "Projects",
    navLabel: "Projects",
    primaryNav: true,
  },
  {
    id: "tech-stack",
    label: "Tech Stack",
    navLabel: "Stack",
    primaryNav: true,
  },
  {
    id: "experience",
    label: "Experience",
    navLabel: "Experience",
    primaryNav: true,
  },
  {
    id: "contact",
    label: "Contact",
    navLabel: "Contact",
    primaryNav: true,
  },
  {
    id: "stack",
    label: "Site Stack",
    navLabel: "Site Stack",
    primaryNav: false,
  },
] as const;

export type Section = (typeof sections)[number];
export type SectionId = Section["id"];

export const sectionIds: readonly SectionId[] = sections.map(
  (section) => section.id,
);

export const primarySections: readonly Section[] = sections.filter(
  (section) => section.primaryNav,
);

export const sectionCount = sections.length;

/** Returns the 1-based, zero-padded index for a section ("01" … "08"). */
export function getSectionIndex(id: SectionId): string {
  const position = sections.findIndex((section) => section.id === id);

  return String(position + 1).padStart(2, "0");
}

/**
 * Maps any section to the closest primary-nav section at or before it in page
 * order. Used so sections not shown in the desktop pill (Capabilities, Site
 * Stack) keep the preceding primary link highlighted while scrolling.
 */
export function getPrimarySectionId(id: SectionId): SectionId | null {
  const position = sections.findIndex((section) => section.id === id);

  for (let index = position; index >= 0; index -= 1) {
    if (sections[index].primaryNav) {
      return sections[index].id;
    }
  }

  return null;
}
