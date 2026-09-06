# Richard Samberi — Developer Portfolio

Source code for my personal developer portfolio.

**Status: Phase 5 — Project Case Studies** (complete)

## Overview

This repository contains my personal developer portfolio. The site is intended to present:

- software engineering projects
- technical case studies
- professional background
- skills
- AI engineering experimentation

The site now renders as a complete single-page portfolio: a sticky section navigation, a hero,
about, selected projects, technologies, experience, education, credentials, current learning,
recruiter resources, and contact, closed by a footer. Every section is composed from the typed
content layer through the design system, server-rendered, with no client-side JavaScript for
navigation.

Some values are still awaiting confirmation, and the content layer refuses to publish them.
Personal links (email, GitHub, LinkedIn, resume), credential metadata (issuer, dates,
verification URLs), project screenshots, and the education institution are development-only
stand-ins: visible under `npm run dev` — each marked by a visible development notice — and
stripped from production builds, so nothing unverifiable reaches a recruiter. Supplying the
real values is what brings those parts of the page to life; the rules below are enforced by the
type system and the content selectors rather than by convention.

No phone number is listed, by choice rather than omission: email carries any genuine approach,
and a number published in the page source attracts cold calls and SMS spam.

The engineering journey and experiments sections hold no entries and so do not render at all.

Phase 5 first published a per-project case-study route for an in-development system (a
repair-shop management application). The developer removed it on 2026-09-05 because the
system is still in development: the entry, the route, and the showcase / case-study content
model are all gone, and the removed content is preserved in git history. They return, with
the project, once the work is complete.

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

The model covers professional identity, about, skills, projects, experience, education,
engineering journey, experiments, certifications, current learning, and contact.

Three rules are enforced by the types and selectors rather than by convention:

- **Nothing unverified renders.** A project is a `draft | published` union, and promoting
  one requires a summary, role, and stack — so a partially evidenced case study fails type
  checking instead of shipping.
- **Placeholder content never ships.** Placeholder links use the reserved `.invalid` TLD
  (RFC 2606), and unverifiable credentials, stand-in screenshots, and the unconfirmed
  education institution each carry an explicit flag. All of them render only when
  `NEXT_PUBLIC_SHOW_PLACEHOLDERS` is set, which `.env.development` does for `next dev`. The
  flag is opt-in so that an unset or misread environment hides a real section rather than
  publishing a fake email address or an unverifiable credential.
- **No dead links or empty sections.** One selector answers "does this section have
  content?", and the page, the hero actions, and the navigation all read it — so a link can
  never point at a section that was not rendered.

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
- **Components.** Four layout primitives — `Container`, `Section`, `ActionLink`, `TagList` —
  plus the three pieces Phase 4 needed: `SiteHeader`, `SiteFooter`, and `ProjectCard`. Each
  earns its place by removing repetition that already exists. Everything else is utility
  classes on semantic markup, and every component is a server component.

Accessibility is built into the foundation rather than retrofitted: a skip link, a `<main>`
landmark that receives focus, banner / main / contentinfo landmark order, one
`:focus-visible` treatment for the whole application, `44px` minimum action and navigation
targets, accessible names on tag lists, and section anchors that clear the sticky header.
Navigation is plain anchors, so it works with JavaScript disabled.

## Requirements

- Node.js >= 20.9.0
- npm

## Personal documents

The resume PDF (`public/resume/richard-samberi-resume.pdf`) and the certificate scans
(`public/certificates/*.jpg`) are **real personal documents and are not committed**.
They are gitignored, so the remote repository carries only source code.

That means:

- **This working copy** holds the files in `public/`, so the site renders and builds
  exactly as deployed. Nothing else on the page depends on them being in git.
- **A fresh clone will not contain them.** The credentials section and resume link
  will reference files that do not exist in the clone. To restore them, copy the PDF
  and the scans into `public/` from the working copy (filenames must match the entry
  ids in `src/content/certifications.ts`), then hard-refresh if a browser has cached
  an older copy under the same name.
- **A deploy-from-git build will not contain them either.** The deployment phase must
  upload the files to the host separately (direct upload or a CI step), or the
  deployed credentials section will show broken images. This is a deliberate
  decision, revisited in the deployment phase.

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
public/
  certificates/        real certificate scans (gitignored — supplied locally, see
                       "Personal documents" below)
  placeholders/
    project.svg        stand-in project screenshot (development only)
    certificate.svg    stand-in certificate scan (development only)
scripts/
  check-contrast.mjs   WCAG contrast check, reads the palette from globals.css
src/
  app/
    globals.css        design system: palette, theme tokens, base, utilities
    fonts.ts           self-hosted typeface exposed as a CSS variable
    layout.tsx         app shell; skip link, header, main landmark, footer
    page.tsx           the portfolio page; composes every section
  components/
    index.ts           barrel for the components
    container.tsx      page width and gutters
    section.tsx        titled section with a typed anchor id
    action-link.tsx    primary / secondary call-to-action link
    tag-list.tsx       technology tags
    site-header.tsx    sticky section navigation
    site-footer.tsx    closing identity and recruiter links
    project-card.tsx   a project's scannable summary
  lib/
    cx.ts              conditional class-name joiner
    format.ts          date, period, and enum-label formatting
  content/
    types.ts           the content model
    index.ts           public API (@/content) and selectors
    site.ts            site metadata
    profile.ts         professional identity
    about.ts           about narrative
    skills.ts          technology groups
    projects.ts        projects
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
Phase 4 — Core portfolio           done
Phase 5 — Project case studies     done (detail pages later removed; see above)
Phase 6 — AI experiment            ← next
Phase 7 — UX / recruiter review
Phase 8 — SEO / accessibility / performance
Phase 9 — Deployment
```

Each phase is specified in `tasks/` and reviewed before the next one starts.

## License

[MIT](LICENSE)
