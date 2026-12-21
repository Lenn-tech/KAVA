import { placeholder, type AboutContent } from "@/lib/content";

/**
 * About section content.
 *
 * Replace every bracketed value with real copy. Set `portrait` once an image
 * exists in `public/` and add a real `resume.href` to activate the link.
 */
export const aboutContent: AboutContent = {
  heading: {
    lead: "Engineering with",
    accent: "intent and craft.",
  },
  intro: [
    placeholder(
      "Write a short introduction — who you are, what you build, and the perspective you bring to full-stack work.",
    ),
    placeholder(
      "Add a second paragraph — the kinds of problems you enjoy, how you collaborate, and what you care about shipping.",
    ),
  ],
  principles: [
    {
      title: "Clarity first",
      description: placeholder(
        "Explain how you simplify complex problems and communicate decisions.",
      ),
    },
    {
      title: "Built to last",
      description: placeholder(
        "Describe how you think about maintainability, performance, and reliability.",
      ),
    },
    {
      title: "Details matter",
      description: placeholder(
        "Describe the craft you bring to interfaces, interactions, and the last mile.",
      ),
    },
  ],
  facts: [
    { label: "Based in", value: placeholder("City, Country") },
    { label: "Focus", value: placeholder("Your core focus") },
    {
      label: "Currently",
      value: placeholder("What you are working on or open to"),
    },
  ],
  portrait: null,
  resume: { label: "Download résumé", href: null },
};
