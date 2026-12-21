import { placeholder, type EducationEntry } from "@/lib/content";

/**
 * Education and formal learning entries.
 *
 * Replace every bracketed field with real credentials, institutions, and dates.
 */
export const education: EducationEntry[] = [
  {
    id: "education-01",
    credential: placeholder("Degree or certification"),
    institution: placeholder("Institution"),
    location: placeholder("Location"),
    start: placeholder("Start"),
    end: placeholder("End"),
    details: [
      placeholder("Relevant focus, coursework, or honours"),
      placeholder("A project, thesis, or achievement worth noting"),
    ],
  },
];
