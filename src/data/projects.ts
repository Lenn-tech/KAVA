import { placeholder, type Project } from "@/lib/content";

/**
 * Featured projects and case-study content.
 *
 * Each entry generates `/projects/[slug]` at build time. Replace every
 * placeholder, set `status: "published"` once the content is real (placeholder
 * pages are emitted with `noindex`), and add cover art under `public/projects/`
 * with `cover: { src: "/projects/...", alt, width, height }`.
 */
export const projects: Project[] = [
  {
    slug: "placeholder-project-01",
    status: "placeholder",
    featured: true,
    order: 1,
    title: placeholder("Project name"),
    tagline: placeholder(
      "A one-line pitch describing the product and who it serves.",
    ),
    summary: placeholder(
      "Two sentences on the problem, what you built, and why it matters. Used on the project card.",
    ),
    year: placeholder("Year"),
    role: placeholder("Your role"),
    timeline: placeholder("Timeline"),
    tech: [
      placeholder("Core technology"),
      placeholder("Data layer"),
      placeholder("Tooling"),
    ],
    highlights: [
      placeholder("Key outcome or measurable result"),
      placeholder("Notable technical decision or trade-off"),
      placeholder("What shipped: scope, users, or scale"),
    ],
    cover: null,
    links: { live: null, repo: null },
    sections: [
      {
        id: "context",
        heading: "Context",
        paragraphs: [
          placeholder(
            "What problem or opportunity prompted this project, and who was it for?",
          ),
        ],
        bullets: [
          placeholder("The brief or constraint"),
          placeholder("Who the product needed to serve"),
          placeholder("What success looked like"),
        ],
      },
      {
        id: "approach",
        heading: "Approach",
        paragraphs: [
          placeholder(
            "How did you scope and build it? Outline the architecture, the key decisions, and your role.",
          ),
        ],
        bullets: [
          placeholder("Architecture or system design choice"),
          placeholder("A trade-off you made and why"),
          placeholder("How you validated or tested it"),
        ],
      },
      {
        id: "outcome",
        heading: "Outcome",
        paragraphs: [
          placeholder(
            "What shipped, what changed, and what did you learn? Include only real results.",
          ),
        ],
      },
    ],
    gallery: [],
  },
  {
    slug: "placeholder-project-02",
    status: "placeholder",
    featured: true,
    order: 2,
    title: placeholder("Project name"),
    tagline: placeholder(
      "A one-line pitch describing the product and who it serves.",
    ),
    summary: placeholder(
      "Two sentences on the problem, what you built, and why it matters. Used on the project card.",
    ),
    year: placeholder("Year"),
    role: placeholder("Your role"),
    timeline: placeholder("Timeline"),
    tech: [
      placeholder("Core technology"),
      placeholder("Data layer"),
      placeholder("Tooling"),
    ],
    highlights: [
      placeholder("Key outcome or measurable result"),
      placeholder("Notable technical decision or trade-off"),
      placeholder("What shipped: scope, users, or scale"),
    ],
    cover: null,
    links: { live: null, repo: null },
    sections: [
      {
        id: "context",
        heading: "Context",
        paragraphs: [
          placeholder(
            "What problem or opportunity prompted this project, and who was it for?",
          ),
        ],
        bullets: [
          placeholder("The brief or constraint"),
          placeholder("Who the product needed to serve"),
          placeholder("What success looked like"),
        ],
      },
      {
        id: "approach",
        heading: "Approach",
        paragraphs: [
          placeholder(
            "How did you scope and build it? Outline the architecture, the key decisions, and your role.",
          ),
        ],
        bullets: [
          placeholder("Architecture or system design choice"),
          placeholder("A trade-off you made and why"),
          placeholder("How you validated or tested it"),
        ],
      },
      {
        id: "outcome",
        heading: "Outcome",
        paragraphs: [
          placeholder(
            "What shipped, what changed, and what did you learn? Include only real results.",
          ),
        ],
      },
    ],
    gallery: [],
  },
];
