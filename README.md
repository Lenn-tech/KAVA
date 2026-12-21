# KAVA — Personal Developer Portfolio

A premium dark personal portfolio for a **Full-Stack Developer**. The site pairs
an editorial visual system with a typed, data-driven content layer and
extensible project case-study pages.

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

Open [http://localhost:3000](http://localhost:3000).

| Command               | Purpose                              |
| --------------------- | ------------------------------------ |
| `npm run dev`         | Start the development server         |
| `npm run build`       | Create a production build            |
| `npm run start`       | Serve the production build           |
| `npm run lint`        | Run ESLint                           |
| `npx tsc --noEmit`    | Type-check without emitting files    |

## Structure

```
src/
├── app/
│   ├── globals.css             # Design tokens, base styles, component utilities
│   ├── icon.svg                # KAVA app icon
│   ├── layout.tsx              # Fonts, metadata, shared shell
│   ├── not-found.tsx           # Styled 404 page
│   ├── page.tsx                # Homepage composition
│   └── projects/[slug]/page.tsx # Project detail route
├── components/
│   ├── layout/                 # Header, footer, decorative backdrop
│   ├── motion/                 # Shared reveal / hero title animations
│   ├── projects/               # Project card, media, header, narrative, nav
│   ├── sections/               # Homepage sections
│   └── ui/                     # Heading, tags, links, copy-email, logo, buttons
├── data/                       # Typed portfolio content
│   ├── about.ts
│   ├── contact.ts
│   ├── education.ts
│   ├── experience.ts
│   ├── projects.ts
│   └── tech-stack.ts
├── lib/
│   ├── content.ts              # Content types, placeholder helpers, href/email guards
│   ├── projects.ts             # Project ordering, lookup, adjacency selectors
│   ├── sections.ts             # Single source for section order, numbering, primary nav
│   ├── site.ts                 # Brand config and metadata copy
│   └── utils.ts                # Class name helper
└── proxy.ts                    # Pre-render slug check for real 404 status
```

## Content & placeholders

All portfolio copy lives in `src/data/*` and is typed in `src/lib/content.ts`.
No personal details, achievements, employers, dates, or links are invented.

- **Bracketed values are intentional placeholders.** `placeholder()` wraps copy
  as `[ ... ]` so missing content stays visible in the UI. Replace bracketed
  text with real information before publishing.
- **Missing links stay inert.** URLs are `null` until a real destination exists.
  External links activate only for real `http(s)` URLs; mailto and copy-email
  controls activate only for a real email address. There is no contact form or
  backend.
- **Tech Stack vs. Site Stack.** The professional Tech Stack section
  (`#tech-stack`) uses placeholder tool names until replaced. The Site Stack
  colophon (`#stack`) describes this website's own build stack.
- **Navigation comes from `src/lib/sections.ts`.** The desktop navigation lists
  the six primary sections at `lg+`; the mobile menu lists all eight numbered
  sections.

### Project case studies

`src/data/projects.ts` contains two placeholder projects. Each generates a
statically prerendered route under `/projects/[slug]` with a breadcrumb,
metadata panel, cover/fallback visual, highlights, narrative sections, optional
gallery, and previous/next navigation.

To replace a placeholder project:

1. Edit its entry in `src/data/projects.ts` (slug, title, summary, role, dates,
   tech, highlights, narrative sections, links, optional gallery).
2. Add cover/gallery images under `public/projects/` and reference them with
   `{ src: "/projects/...", alt, width, height }`.
3. Set `status: "published"` once the content is real.

Placeholder project pages are emitted with `robots: noindex, nofollow`;
published pages opt into `index, follow`. Unknown project slugs return a real
`404` status through `src/proxy.ts` (a pre-render slug check) instead of a
streamed `200` soft-404. `generateStaticParams()` and the proxy both read from
`getProjectSlugs()`, so new entries are picked up automatically.

## Design system

| Token            | Value     | Role                          |
| ---------------- | --------- | ----------------------------- |
| `background`     | `#090B10` | Page canvas                   |
| `surface`        | `#151923` | Raised panels                 |
| `accent`         | `#2563EB` | Primary electric blue         |
| `accent-bright`  | `#60A5FA` | Highlights, icons, focus      |
| `ink`            | `#F5F7FB` | Primary text                  |
| `muted`          | `#9AA5B8` | Supporting copy               |
| `faint`          | `#768197` | Labels and metadata           |

Typography pairs **Geist** (UI), **Geist Mono** (labels and code), and
**Instrument Serif** italic (editorial accents), all loaded through `next/font`.

## Accessibility & motion

- Semantic landmarks, one visible `h1` per page, ordered headings, breadcrumb
  and project navigation landmarks, and a skip link.
- Keyboard-accessible navigation with visible focus rings; the mobile menu
  supports Escape, restores focus to its trigger, and locks background scroll.
- Scroll-spy navigation ignores hidden route trees after client-side
  navigation.
- `prefers-reduced-motion` is honored in CSS and in Motion-driven components:
  reveals appear immediately, looping signals are removed, and smooth scrolling
  is disabled.

## Current placeholders

Nothing in `src/data/*` contains real personal content yet. Replace the
bracketed values in:

- `about.ts` — intro, principles, location/focus/current facts; add portrait and
  résumé URL when available.
- `projects.ts` — both project entries, cover art, links, highlights, and
  narrative.
- `tech-stack.ts` — intro, group summaries, and tool names.
- `experience.ts` — roles, organizations, dates, summaries, outcomes, and links.
- `education.ts` — credential, institution, location, dates, and details.
- `contact.ts` — email, availability, and social URLs/handles.
