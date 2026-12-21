import { placeholder, type TechStackContent } from "@/lib/content";

/**
 * Professional tech stack content.
 *
 * Tool names are intentionally placeholders — the site's own build stack lives
 * in `StackStrip` and does not imply personal proficiency. Replace each
 * placeholder with the tools you actually use.
 */
export const techStackContent: TechStackContent = {
  intro: placeholder(
    "Summarize how you choose tools and what you like to build with them.",
  ),
  groups: [
    {
      id: "interface",
      label: "Interface",
      summary: placeholder("Describe your approach to the interface layer."),
      tools: [
        { name: placeholder("Primary UI framework") },
        { name: placeholder("Styling system") },
        { name: placeholder("State & data fetching") },
      ],
    },
    {
      id: "systems",
      label: "Systems",
      summary: placeholder(
        "Describe how you design and ship dependable application logic.",
      ),
      tools: [
        { name: placeholder("Server runtime or framework") },
        { name: placeholder("API style") },
        { name: placeholder("Testing approach") },
      ],
    },
    {
      id: "data",
      label: "Data",
      summary: placeholder("Describe how you model, store, and move data."),
      tools: [
        { name: placeholder("Primary database") },
        { name: placeholder("ORM or query layer") },
        { name: placeholder("Caching / background jobs") },
      ],
    },
    {
      id: "delivery",
      label: "Delivery",
      summary: placeholder(
        "Describe how you test, deploy, and operate what you build.",
      ),
      tools: [
        { name: placeholder("Cloud or hosting platform") },
        { name: placeholder("CI / CD pipeline") },
        { name: placeholder("Monitoring & observability") },
      ],
    },
  ],
};
