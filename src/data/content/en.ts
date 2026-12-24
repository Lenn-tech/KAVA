import type { SiteContent } from "@/lib/content";

/**
 * English content — the default locale.
 *
 * Only supplied facts belong here. Missing destinations stay `null`; do not add
 * invented dates, metrics, employers, or URLs.
 */
export const enContent: SiteContent = {
  meta: {
    description:
      "KAVA is the portfolio of Valent, a full-stack developer building healthcare-focused digital products — from the interface to the backend logic and data behind it.",
    keywords: [
      "KAVA",
      "Valent",
      "Full-Stack Developer",
      "Flutter",
      "Firebase",
      "Next.js",
      "TypeScript",
      "Health Information Management",
      "Portfolio",
    ],
  },

  hero: {
    role: "Full-Stack Developer",
    portfolioLabel: "Portfolio / 2026",
    title: {
      lead: "Complex systems.",
      accent: "Effortless",
      accentAlt: "experiences.",
    },
    description:
      "I build end-to-end digital products, with a focus on healthcare workflows — clear interfaces backed by dependable data and application logic.",
    primaryCta: "Explore capabilities",
    secondaryCta: "See the stack",
    focusLabel: "Areas of focus",
    layers: ["Interface", "Systems", "Data", "Delivery"],
    scroll: "Scroll to explore",
    footnote: "Full-stack / end to end",
    headerTagline:
      "Fast, considered digital products — from the first interface to the systems behind it.",
  },

  systemCanvas: {
    systemMap: "System map",
    layersCore: "04 layers / 01 core",
    profileMeta: "typed / full-stack",
    chipTitle: "End-to-end",
    chipSubtitle: "by design",
    codeLabel: "KAVA profile code snippet",
    nodes: {
      interface: "Interface",
      systems: "Systems",
      data: "Data",
      delivery: "Delivery",
    },
  },

  sections: {
    top: { label: "Overview", navLabel: "Overview" },
    about: { label: "About Me", navLabel: "About" },
    capabilities: { label: "Capabilities", navLabel: "Capabilities" },
    projects: { label: "Projects", navLabel: "Projects" },
    "tech-stack": { label: "Tech Stack", navLabel: "Stack" },
    experience: { label: "Experience", navLabel: "Experience" },
    contact: { label: "Contact", navLabel: "Contact" },
    stack: { label: "Site Stack", navLabel: "Site Stack" },
  },

  about: {
    heading: {
      lead: "Building with",
      accent: "intent and care.",
    },
    intro: [
      "I'm Valent, a full-stack developer and sixth-semester Health Information Management student at Politeknik Negeri Jember. I build products end to end — the interface people use, the data model underneath, and the application logic that connects them.",
      "My work sits where healthcare operations and software meet. I care about clear systems, reliable records, and interfaces that make everyday work easier to carry out.",
    ],
    principles: [
      {
        title: "Clarity first",
        description:
          "I simplify complex workflows before writing code, so the product stays understandable for the people who use it and the people who maintain it.",
      },
      {
        title: "Data that holds up",
        description:
          "I model data and access rules carefully, especially where records, roles, and permissions have to stay consistent.",
      },
      {
        title: "Finish the last mile",
        description:
          "I care about the details that make a build feel complete: responsive layouts, accessible interactions, and predictable behavior.",
      },
    ],
    facts: [
      { label: "Studying", value: "Health Information Management" },
      { label: "Semester", value: "6th semester" },
      { label: "Focus", value: "Full-stack development" },
    ],
    portrait: null,
    resume: null,
  },

  aboutCopy: {
    eyebrow: "About me",
    title: "Building with",
    accent: "intent and care.",
    description:
      "A short introduction to the developer behind KAVA — the perspective, principles, and priorities that shape the work.",
    profileLabel: "Profile",
    profileMeta: "Full-stack / end to end",
    glanceLabel: "At a glance",
  },

  capabilities: {
    eyebrow: "Capabilities",
    title: "One developer.",
    accent: "Every layer.",
    description:
      "A full-stack practice built around the whole product: the interface people touch, the systems that carry it, and the details that keep it dependable.",
    tagsLabel: "focus areas",
    items: [
      {
        id: "interface",
        title: "Interface",
        description:
          "Responsive interfaces built with Flutter and Next.js, where layout, typography, and interaction stay clear on every screen.",
        tags: ["Flutter", "Next.js", "Accessibility"],
      },
      {
        id: "systems",
        title: "Systems",
        description:
          "Backend logic and data flows built on Firebase — authentication, role-based access, Firestore rules, and Cloud Functions.",
        tags: ["Firebase", "Firestore", "Cloud Functions"],
      },
      {
        id: "delivery",
        title: "Delivery",
        description:
          "The last mile of a build: wiring features together, checking the flow end to end, and keeping the codebase understandable.",
        tags: ["Git", "GitHub", "End to end"],
      },
    ],
  },

  projects: [
    {
      slug: "heartcare",
      status: "published",
      featured: true,
      order: 1,
      title: "HeartCare",
      tagline:
        "Cardiovascular risk screening, patient records, and doctor consultations in one healthcare app.",
      summary:
        "An academic team project that brings cardiovascular screening, patient records, and doctor consultations into a single Flutter application. I built the Firebase backend and the core application logic behind it.",
      role: "Backend Developer & Core Application Developer",
      tech: [
        "Flutter",
        "Dart",
        "Firebase Authentication",
        "Cloud Firestore",
        "Firebase Cloud Functions",
        "Python",
        "Logistic Regression",
        "CNN",
      ],
      highlights: [
        "Built the Firebase backend logic, including authentication and role-based access.",
        "Designed Firestore data and security rules and implemented Cloud Functions.",
        "Implemented doctor booking and scheduling, plus the consultation chat lifecycle and access restrictions.",
        "Integrated existing AI/ML models for cardiovascular screening into the application.",
      ],
      cover: null,
      links: { live: null, repo: null },
      sections: [
        {
          id: "context",
          heading: "Context",
          paragraphs: [
            "HeartCare was an academic team project for a healthcare application. The product brought three workflows together: cardiovascular risk screening, patient records, and consultations with a doctor.",
            "The goal was a single Flutter app where a patient could check their risk, keep their records in one place, and book and manage a consultation.",
          ],
        },
        {
          id: "approach",
          heading: "Approach",
          paragraphs: [
            "I worked as the backend developer and core application developer. My focus was the Firebase layer and the application logic that connected the screens to it.",
            "Authentication and role-based access defined what patients and doctors could see and do. Firestore data and security rules kept records and conversations scoped to the right users, and Cloud Functions handled server-side work.",
          ],
          bullets: [
            "Firebase Authentication with role-based access for patients and doctors.",
            "Firestore data model and security rules for records, bookings, and consultations.",
            "Cloud Functions for server-side application logic.",
            "Doctor booking and scheduling, including the consultation chat lifecycle and access restrictions.",
            "Integration of existing logistic regression and CNN models into the cardiovascular screening flow.",
          ],
        },
        {
          id: "outcome",
          heading: "Outcome",
          paragraphs: [
            "The project covered screening, patient records, and doctor consultations end to end. My contribution was the backend and the core application flow that held those pieces together.",
            "The AI/ML models were existing assets integrated into the app; this project did not develop them from scratch.",
          ],
        },
      ],
      gallery: [],
    },
  ],

  projectsCopy: {
    eyebrow: "Featured projects",
    title: "Selected work.",
    accent: "Built end to end.",
    description:
      "A closer look at a project — the problem, the decisions behind it, and what was actually built.",
    empty:
      "Add at least one project to src/data/content/en.ts to populate this section.",
    card: {
      caseStudy: "Case study",
      project: "Project",
      view: "View case study",
      technologies: "technologies",
    },
  },

  projectDetail: {
    breadcrumbHome: "Home",
    breadcrumbProjects: "Projects",
    caseStudy: "Case study",
    overview: "Project overview",
    placeholder: "Placeholder content",
    role: "Role",
    year: "Year",
    timeline: "Timeline",
    stack: "Stack",
    highlights: "Highlights",
    snapshot: "Snapshot",
    allProjects: "All projects",
    gallery: "Gallery",
    previous: "Previous project",
    next: "Next project",
    viewLive: "View live",
    repository: "Repository",
    opensInNewTab: "opens in a new tab",
    technologies: "technologies",
    preview: "Project preview",
    placeholderPreview: "Placeholder preview",
    blueprintPreview: "Blueprint preview",
    breadcrumbLabel: "Breadcrumb",
    caseLabel: "KAVA / Case",
    emptyHighlights:
      "Add highlights for this project in src/data/content/en.ts.",
    emptyNarrative:
      "Add narrative sections to this project in src/data/content/en.ts.",
    projectNav: "Project navigation",
  },

  techStack: {
    intro:
      "The tools I use to build, connect, and ship full-stack products — chosen for clarity, reliability, and a short path from idea to working software.",
    groups: [
      {
        id: "interface",
        label: "Frontend & mobile",
        summary:
          "Interfaces and cross-platform apps built with Flutter and Next.js.",
        tools: [
          { name: "Flutter" },
          { name: "Next.js", note: "Used in KAVA" },
          { name: "Tailwind CSS" },
        ],
      },
      {
        id: "systems",
        label: "Languages",
        summary:
          "The languages I use across application logic, interfaces, and data work.",
        tools: [
          { name: "Dart" },
          { name: "Java" },
          { name: "Python" },
          { name: "TypeScript" },
          { name: "HTML" },
          { name: "CSS" },
        ],
      },
      {
        id: "data",
        label: "Backend & data",
        summary:
          "Firebase services for authentication, records, access rules, and server-side logic.",
        tools: [
          { name: "Firebase Authentication" },
          { name: "Cloud Firestore" },
          { name: "Firebase Cloud Functions" },
        ],
      },
      {
        id: "delivery",
        label: "Tools",
        summary:
          "Version control and collaboration for keeping work reviewable and recoverable.",
        tools: [{ name: "Git" }, { name: "GitHub" }],
      },
    ],
  },

  techStackCopy: {
    eyebrow: "Tech stack",
    title: "A deliberate toolkit.",
    accent: "For real products.",
    layerLabel: "Layer",
  },

  experience: [
    {
      id: "experience-citra-husada",
      role: "Medical Records Staff Intern",
      organization: "Rumah Sakit Citra Husada Jember",
      location: "Jember, Indonesia",
      type: "Internship",
      start: "1 month",
      summary:
        "Supported the medical records workflow at a hospital in Jember during a one-month internship.",
      highlights: [
        "Registered patients and entered patient data.",
        "Assembled medical records and checked their completeness.",
        "Assisted with diagnosis coding.",
        "Handled filing and retrieval of medical records.",
        "Managed patient data.",
      ],
      tech: [],
      link: null,
    },
  ],

  education: [
    {
      id: "education-politeknik-negeri-jember",
      credential: "Health Information Management",
      institution: "Politeknik Negeri Jember",
      location: "Jember, Indonesia",
      start: "6th semester",
      end: "In progress",
      details: [
        "Currently in the sixth semester.",
        "Focus on health information management and medical records.",
      ],
    },
  ],

  timelineCopy: {
    eyebrow: "Experience & education",
    title: "A path shaped by",
    accent: "shipping and learning.",
    description:
      "The roles, collaborations, and formal learning that sit behind the work.",
    experienceLabel: "Experience",
    educationLabel: "Education",
    visit: "Visit organization",
    technologies: "technologies",
    counts: {
      role: ["role", "roles"],
      entry: ["entry", "entries"],
    },
    emptyExperience:
      "Add experience entries in src/data/content/en.ts.",
    emptyEducation: "Add education entries in src/data/content/en.ts.",
  },

  contact: {
    heading: {
      lead: "Let's build",
      accent: "something considered.",
    },
    intro:
      "For questions, collaboration, or a closer look at the code, reach out on GitHub.",
    email: null,
    socials: [
      {
        label: "GitHub",
        href: "https://github.com/Lenn-tech",
        handle: "Lenn-tech",
      },
      { label: "LinkedIn", href: null },
    ],
  },

  contactCopy: {
    eyebrow: "Contact",
    emailLabel: "Email",
    emailMissing: "Not published",
    emailMissingNote:
      "Email is not published. Use GitHub to get in touch.",
    elsewhereLabel: "Elsewhere",
    sendEmail: "Send an email",
    copyEmail: {
      idle: "Copy email",
      copied: "Copied",
      error: "Copy failed",
      announcementCopied: "Email address copied to clipboard.",
      announcementError: "Could not copy the email address.",
    },
  },

  stack: {
    eyebrow: "Stack",
    title: "A modern foundation.",
    description:
      "This site is engineered with a focused toolkit chosen for speed, type safety, and motion that feels natural.",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "Lucide React",
    ],
  },

  notFound: {
    metadataTitle: "Page not found",
    metadataDescription:
      "The page you are looking for does not exist or has moved.",
    eyebrow: "Page not found",
    titleLead: "This page slipped",
    titleAccent: "off the map.",
    description:
      "The address may be mistyped, or the page may have moved. Head back to the homepage, or jump straight to the selected work.",
    home: "Back to home",
    projects: "View projects",
  },

  ui: {
    skipToContent: "Skip to content",
    primaryNav: "Primary",
    mobileNav: "Mobile",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    languageNav: "Language",
    switchToEnglish: "Switch to English",
    switchToIndonesian: "Switch to Bahasa Indonesia",
    logoLabel: "KAVA — back to top",
    backToTop: "Back to top",
    opensInNewTab: "opens in a new tab",
    rights: "All rights reserved.",
  },
};
