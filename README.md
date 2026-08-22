# Richard Samberi — Developer Portfolio

Source code for my personal developer portfolio.

**Status: Phase 3 — Design System** (complete, refinement 01 applied, reviewed and approved)

## Overview

This repository contains my personal developer portfolio. The site is intended to present:

- software engineering projects
- technical case studies
- professional background
- skills
- AI engineering experimentation

The typed content layer and the design system now exist, and the application renders through
both. What renders today is a proof of that foundation rather than the finished page:
composition — navigation, a hero with real hierarchy, project presentation, a footer —
arrives in Phase 4.

Much of the content model is still empty by design. Experience, education, engineering
journey, experiments, and certifications hold no entries, and every candidate project is
still a draft, so those sections do not render at all. That is the content layer declining to
publish claims it cannot evidence — the rules below are enforced by the type system, not by
convention — so filling them in is what brings those sections to life. Personal links are
placeholders today and are excluded from production builds until real values land.

## Stack

```text
Next.js 16        App Router, Turbopack, static-first
React 19
TypeScript 5      strict mode
Tailwind CSS 4    via @tailwindcss/postcss
ESLint 9          eslint-config-next flat config
```

No UI component library, animation library, state-management library, database, CMS, or
authentication is installed. Dependencies are added only when a phase genuinely needs them.

## Content architecture

Content is plain typed TypeScript under `src/content/`, read through a single entry point
(`@/content`). No MDX, CMS, or database: the site is static-first and the content is small
enough that types and selectors do the work a CMS would.

The model covers professional identity, about, skills, projects with optional case studies,
experience, education, engineering journey, experiments, certifications, current learning,
and contact. A case study is all-optional — context, problem, approach, architecture,
implementation, challenges, decisions, testing, outcome, lessons — so a project states only
what it can evidence and stays concise otherwise.

Three rules are enforced by the types and selectors rather than by convention:

- **Nothing unverified renders.** A project is a `draft | published` union, and promoting
  one requires a summary, role, and stack — so a partially evidenced case study fails type
  checking instead of shipping.
- **Placeholder links never ship.** Placeholders use the reserved `.invalid` TLD (RFC 2606)
  and render only when `NEXT_PUBLIC_SHOW_PLACEHOLDERS` is explicitly set, which
  `.env.development` does for `next dev`. The flag is opt-in so that an unset or misread
  environment hides a real section rather than publishing a fake email address.
- **No dead links or empty sections.** One selector answers "does this section have
  content?", and the page, the hero actions, and any future navigation all read it — so a
  link can never point at a section that was not rendered.

## Design system

The visual foundation lives in one file, `src/app/globals.css`, as Tailwind CSS 4 theme
tokens — no `tailwind.config.js`, no CSS-in-JS, no component library.

- **Typography.** One self-hosted typeface, Source Sans 3, for headings and body alike.
  Hierarchy comes from size, weight, and spacing rather than from a change of voice, because
  a display serif is the fastest way to make a page look like an editorial template rather
  than an engineer's own site. Sizes are named for their role (`text-title`, `text-meta`)
  rather than their size, and the display sizes are fluid `clamp(rem + vw)` so raising the
  browser font size still scales them. Monospace is reserved for genuine code and technical
  identifiers and maps to the reader's system stack, so it costs no download.
- **Colour.** OKLCH tokens, one deliberately quiet accent, three text levels. Tailwind's
  default palette is removed, so `text-gray-600` produces no style and colour can only come
  from a semantic token. `npm run check:contrast` reads the palette out of the stylesheet and
  asserts WCAG 2.2 AA text contrast, 3:1 non-text contrast, and sRGB-gamut safety.
- **Light-first, and light only.** A dark scheme is not a portfolio requirement, and the one
  this system first shipped read as a developer-tool product rather than a personal site.
  Committing to a single well-tuned scheme also halves the surface later phases keep in step.
- **Restraint over decoration.** Small radii, faint fills instead of borders where a boundary
  is not doing work, and no uppercase wide-tracked labels. Whitespace and typographic
  hierarchy carry the structure, which leaves project screenshots as the most visually
  prominent thing on the page.
- **Motion.** Two durations and one easing curve, used only to confirm an interaction.
  Nothing animates on load or on scroll, and `prefers-reduced-motion` is honoured globally.
- **Components.** Four primitives — `Container`, `Section`, `ActionLink`, `TagList` — each
  earning its place by removing repetition that already exists. Everything else is utility
  classes on semantic markup.

Accessibility is built into the foundation rather than retrofitted: a skip link, a `<main>`
landmark, one `:focus-visible` treatment for the whole application, `44px` minimum action
targets, and accessible names on tag lists.

## Requirements

- Node.js >= 20.9.0
- npm

## Development

```bash
npm install            # install dependencies
npm run dev            # start the development server on http://localhost:3000
npm run lint           # run ESLint
npm run typecheck      # generate route types, then check types with tsc
npm run check:contrast # verify design-system colour contrast against WCAG 2.2 AA
npm run build          # production build
npm start              # serve the production build
```

## Project structure

```text
.claude/
  project-context.md   durable project context for Claude Code
scripts/
  check-contrast.mjs   WCAG contrast check, reads the palette from globals.css
src/
  app/
    globals.css        design system: palette, theme tokens, base, utilities
    fonts.ts           self-hosted typeface exposed as a CSS variable
    layout.tsx         root layout; skip link, main landmark, font variables
    page.tsx           home route; renders the content layer
  components/
    index.ts           barrel for the layout primitives
    container.tsx      page width and gutters
    section.tsx        titled section with a typed anchor id
    action-link.tsx    primary / secondary call-to-action link
    tag-list.tsx       technology tags
  lib/
    cx.ts              conditional class-name joiner
  content/
    types.ts           the content model
    index.ts           public API (@/content) and selectors
    site.ts            site metadata
    profile.ts         professional identity
    about.ts           about narrative
    skills.ts          technology groups
    projects.ts        projects and case studies
    experience.ts      roles held
    education.ts       qualifications
    journey.ts         engineering journey
    experiments.ts     self-directed experiments
    certifications.ts  credentials
    learning.ts        current learning direction
    contact.ts         contact channels and link registry
tasks/
  phase-00.md          phase specifications
  ...
  phase-09.md
  phase-0N-refinement-01.md  follow-up specs where a phase needed a second pass
AGENTS.md              Next.js framework agent rules (generated by next dev)
CLAUDE.md              repository instructions for Claude Code
.env.development       development-only flags (no secrets); loaded by next dev
eslint.config.mjs
next.config.ts
postcss.config.mjs
tsconfig.json
package.json
README.md
LICENSE
.gitignore
```

## Development phases

```text
Phase 0 — Repository foundation    done
Phase 1 — Application scaffold     done
Phase 2 — Content architecture     done (refinement 01 applied)
Phase 3 — Design system            done (refinement 01 applied)
Phase 4 — Core portfolio           ← next
Phase 5 — Project case studies
Phase 6 — AI experiment
Phase 7 — UX / recruiter review
Phase 8 — SEO / accessibility / performance
Phase 9 — Deployment
```

Each phase is specified in `tasks/` and reviewed before the next one starts.

## License

[MIT](LICENSE)
