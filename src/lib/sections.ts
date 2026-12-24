/**
 * Single source of truth for the homepage section order and numbering.
 *
 * Labels live in the locale content (`content.sections`) so the same registry
 * drives English and Indonesian navigation without duplicating IDs. `sections`
 * follows the DOM order so indices stay in sync with the rendered page.
 */

export const sections = [
  { id: "top", primaryNav: true },
  { id: "about", primaryNav: true },
  { id: "capabilities", primaryNav: false },
  { id: "projects", primaryNav: true },
  { id: "tech-stack", primaryNav: true },
  { id: "experience", primaryNav: true },
  { id: "contact", primaryNav: true },
  { id: "stack", primaryNav: false },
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
