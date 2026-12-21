import { placeholder, type ExperienceEntry } from "@/lib/content";

/**
 * Work experience entries, newest first.
 *
 * Replace every bracketed field with real roles only. Use display strings for
 * dates (for example "2024" or "Mar 2024") so no date is assumed or generated.
 * Set `link` to a real URL to activate the external link.
 */
export const experience: ExperienceEntry[] = [
  {
    id: "experience-01",
    role: placeholder("Role title"),
    organization: placeholder("Company or client"),
    location: placeholder("Location or Remote"),
    type: placeholder("Full-time / Freelance / Internship"),
    start: placeholder("Start"),
    end: placeholder("End"),
    summary: placeholder(
      "Describe your scope, the product or team, and what you owned.",
    ),
    highlights: [
      placeholder("Key responsibility or shipped outcome"),
      placeholder("A measurable result, if you have one"),
      placeholder("A technical or product decision you led"),
    ],
    tech: [
      placeholder("Core technology"),
      placeholder("Data layer"),
      placeholder("Tooling"),
    ],
    link: null,
  },
  {
    id: "experience-02",
    role: placeholder("Role title"),
    organization: placeholder("Company or client"),
    location: placeholder("Location or Remote"),
    type: placeholder("Full-time / Freelance / Internship"),
    start: placeholder("Start"),
    end: placeholder("End"),
    summary: placeholder(
      "Describe your scope, the product or team, and what you owned.",
    ),
    highlights: [
      placeholder("Key responsibility or shipped outcome"),
      placeholder("A measurable result, if you have one"),
      placeholder("A technical or product decision you led"),
    ],
    tech: [
      placeholder("Core technology"),
      placeholder("Data layer"),
      placeholder("Tooling"),
    ],
    link: null,
  },
];
