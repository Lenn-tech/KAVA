import { placeholder, type ContactContent } from "@/lib/content";

/**
 * Contact content.
 *
 * Direct email (mailto + copy button) only activates once `email` is a real
 * address. Social links only activate once each `href` is a real URL; missing
 * URLs stay inert. Replace every bracketed value.
 */
export const contactContent: ContactContent = {
  heading: {
    lead: "Let's build",
    accent: "something considered.",
  },
  intro: placeholder(
    "Invite visitors to get in touch — what you are open to, and the best way to reach you.",
  ),
  email: placeholder("Add your email address"),
  socials: [
    { label: "GitHub", href: null, handle: placeholder("username") },
    { label: "LinkedIn", href: null, handle: placeholder("profile") },
    { label: "X", href: null, handle: placeholder("handle") },
  ],
  availability: placeholder("Availability or response window"),
};
