# KAVA — Valent's Developer Portfolio

A bilingual dark personal portfolio for **Valent**, a Full-Stack Developer and
sixth-semester Health Information Management student at Politeknik Negeri
Jember. The site pairs an editorial visual system with a typed, localized
content layer and a project case-study page.

Section order on the homepage:

`Hero → About → Capabilities → Projects → Tech Stack → Experience → Contact → Site Stack`

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components, Partial Prefetching)
- [React 19](https://react.dev) + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com)
- [Motion](https://motion.dev) (`motion/react`)
- [Lucide React](https://lucide.dev)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root redirects to the
default English locale at `/en`; Indonesian lives at `/id`.

| Command            | Purpose                           |
| ------------------ | --------------------------------- |
| `npm run dev`      | Start the development server      |
| `npm run build`    | Create a production build         |
| `npm run start`    | Serve the production build        |
| `npm run lint`     | Run ESLint                        |
| `npx tsc --noEmit` | Type-check without emitting files |

## Routing & locales

- Every page is served from an explicit locale prefix: `/en` (default) and
  `/id` (Bahasa Indonesia).
- `src/proxy.ts` redirects `/` and any unprefixed path to its `/en` counterpart
  with a `307`.
- Internal links are built with `localePath` (`src/lib/i18n.ts`) so navigation
  and hash anchors keep the active locale. The header language switcher swaps
  the locale segment while preserving the rest of the route.
- Unknown paths, unknown locales after prefixing, and unknown project slugs are
  rewritten to an unmatched route with a real `404` status. The localized
  `global-not-found` page renders the same designed 404 UI, metadata, header,
  and footer as the rest of the site. This keeps a true `404` status even with
  Cache Components enabled.

## Structure

```
src/
├── app/
│   ├── globals.css                  # Design tokens, base styles, utilities
│   ├── global-not-found.tsx         # Localized designed 404 (real 404 status)
│   └── [lang]/
│       ├── icon.svg                 # KAVA app icon
│       ├── layout.tsx               # Localized document, fonts, metadata
│       ├── not-found.tsx            # Localized not-found boundary
│       ├── page.tsx                 # Homepage composition
│       └── projects/[slug]/page.tsx # Project detail route
├── components/
│   ├── layout/                      # Header, footer, document shell, backdrop, locale switch
│   ├── motion/                      # Shared reveal / hero title animations
│   ├── projects/                    # Project card, device mockup, gallery, header, narrative, nav
│   ├── sections/                    # Homepage sections + shared 404 view
│   └── ui/                          # Heading, tags, links, copy-email, logo, buttons
├── data/
│   ├── content/                     # Localized copy: en.ts, id.ts + accessor
│   └── project-slugs.ts             # Slugs shared with the proxy
├── lib/
│   ├── content.ts                   # SiteContent types and href/email guards
│   ├── i18n.ts                      # Locale registry and path helpers
│   ├── projects.ts                  # Project ordering, lookup, adjacency selectors
│   ├── request-content.ts           # Locale/content resolution for not-found.tsx
│   ├── sections.ts                  # Section order, numbering, primary nav
│   ├── site.ts                      # Brand name and copyright year
│   └── utils.ts                     # Class name helper
└── proxy.ts                         # Locale redirects + real 404 rewrites
```

## Content

All copy lives in `src/data/content/en.ts` and `src/data/content/id.ts`, typed
by `SiteContent` in `src/lib/content.ts`. Both files share the same shape, so a
missing translation fails type checking.

- **Real details only.** No proficiency levels, certifications, metrics,
  employers, or URLs are invented. Optional dates (`year`, `timeline`, `end`)
  are omitted when unknown.
- **Missing links stay inert.** URLs are `null` until a real destination exists.
  Contact renders GitHub as an active external link, while email and LinkedIn
  stay inactive with no fabricated address or URL.
- **Featured project.** HeartCare is an academic team project at Politeknik
  Negeri Jember; the copy describes the Firebase backend and core application
  work and notes that the existing AI/ML models were integrated, not developed
  from scratch. Its screenshots are presented in phone mockups and labelled as
  synthetic demo data.
- **Tech Stack vs. Site Stack.** The professional Tech Stack section
  (`#tech-stack`) lists Valent's tools. The Site Stack colophon (`#stack`)
  describes this website's own build stack.
- **Navigation comes from `src/lib/sections.ts`.** The desktop navigation lists
  the six primary sections at `lg+`; the mobile menu lists all eight numbered
  sections.

### Project case studies

`src/data/content/*.ts` currently contains one published project, HeartCare.
Its detail page is statically prerendered at `/en/projects/heartcare` and
`/id/projects/heartcare` with a breadcrumb, metadata panel (project type,
institution, role, stack), phone-framed cover, highlights, narrative sections,
a localized screenshot gallery with captions and alt text, and localized
metadata (canonical plus `hreflang` alternates). Published pages are indexable;
unknown slugs return a real `404`.

To add another project, add an entry with the same slug to both locale files and
list the slug in `src/data/project-slugs.ts`. HeartCare's portrait screenshots
live in `public/images/projects/heartcare/` and are referenced as
`{ src: "/images/projects/heartcare/<file>.png", alt, width, height }`.
Portrait covers are automatically presented inside the phone mockup; landscape
covers fill the frame. Gallery entries add `id`, `title`, and `caption`, and
every image path must exist under `public/`.

## Design system

| Token           | Value     | Role                         |
| --------------- | --------- | ---------------------------- |
| `background`    | `#090B10` | Page canvas                  |
| `surface`       | `#151923` | Raised panels                |
| `accent`        | `#2563EB` | Primary electric blue        |
| `accent-bright` | `#60A5FA` | Highlights, icons, focus     |
| `ink`           | `#F5F7FB` | Primary text                 |
| `muted`         | `#9AA5B8` | Supporting copy              |
| `faint`         | `#768197` | Labels and metadata          |

Typography pairs **Geist** (UI), **Geist Mono** (labels and code), and
**Instrument Serif** italic (editorial accents), all loaded through `next/font`.

## Accessibility & motion

- Semantic landmarks, one visible `h1` per page, ordered headings, breadcrumb
  and project navigation landmarks, and a skip link.
- Localized landmarks, labels, language switch, and 404 content in both
  locales.
- Keyboard-accessible navigation with visible focus rings; the mobile menu
  supports Escape, restores focus to its trigger, and locks background scroll.
- Scroll-spy navigation ignores hidden route trees after client-side
  navigation.
- `prefers-reduced-motion` is honored in CSS and in Motion-driven components:
  reveals appear immediately, looping signals are removed, and smooth scrolling
  is disabled.
