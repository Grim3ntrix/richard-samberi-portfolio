# CLAUDE.md

Durable instructions for Claude Code working in this repository.

## Project

Personal developer portfolio for Richard Samberi. Project facts — background, candidate
projects, technology direction, and missing information — live in
[.claude/project-context.md](.claude/project-context.md). Read that file instead of
re-deriving context from the repository.

Next.js ships its own agent rules in [AGENTS.md](AGENTS.md). That file is generated and
re-added by `next dev` — never hand-edit it, and keep it committed so the tree stays clean.

@AGENTS.md

## Current phase

Phase 5 — Project Case Studies: **complete and approved.** Phase 6 has not been started.

Phase 5 added the case-study route, `src/app/projects/[slug]/page.tsx`. It is fully static:
`generateStaticParams()` emits a page only for published projects that pass
`hasProjectDetail()` (a recruiter-first showcase, a deep case study, or both), an unlisted
slug answers `notFound()`, and the project card links to the page through the same
selector, so a card can never advertise a page that does not exist. No new dependency,
no client component, no new component file — the page composes from the existing
components and the content layer.

The showcase remediation (tasks/phase-05-showcase-remediation.md) rebuilt that page from a
long case study into a recruiter-first **project showcase**. The content layer gained two
types, `ProjectShowcase` (problem, engineering highlights, outcome) and `EngineeringHighlight`
(title, summary, optional detail — progressive disclosure by typography, not by widgets),
attached to a project as `showcase` alongside `caseStudy`. The page answers a recruiter's
questions in order: identity, role on its own line at reading size, visual output (primary
screenshot plus a two-up gallery), the problem, what was built, engineering highlights,
where it stands, technologies — then the remaining case-study narrative closes the page
under a "Technical detail" heading behind a rule. The case study's problem, challenges, and
outcome moved into the showcase rather than duplicating; its context, approach,
architecture, implementation, decisions, testing, and lessons remain as the depth layer.
Still no client component, no new dependency, no new component file.

One project carries a detail page, ItrackRepair, written strictly from that repository's own
documentation, tests, and git history — not from recollection. Standing decisions for it:
the repository is private, so no link is published; the public period is
June 2026 – Present by the developer's decision, and the older repository history is never
exposed as a professional start date; the system is described as ongoing development, never
deployed; it is positioned as a repair-shop management system for repair shops generally,
not one device category; "defect" is the canonical domain term, glossed once as "one line
of repair work" and never renamed to "fault"; and the only numbers claimed are ten modules
and 51 test classes. No users, adoption, performance, or deployment figures exist to claim,
and none are invented. The other projects carry no detail page, because nothing was
confirmed for them.

The case study was refined twice on the developer's instruction after the first draft:
once for scannability (short challenge headings, an outcome on each challenge, condensed
implementation), then to remove em dashes and simplify vocabulary — em dashes read as
AI-generated to the developer, and so does hard vocabulary. The ItrackRepair `role` line
lost its em dash with the developer's knowledge; em dashes still exist in older approved
content (hero copy, the other two role lines, `<title>` separators, the placeholder-media
caption) and removing them is a separate decision, not an oversight. The showcase
remediation carried the same rules forward: no em dashes and no hard vocabulary in any
new copy, and the showcase's five engineering highlights compress the three former
challenges plus the modular-monolith and testing themes.

Phase 4 — Core Portfolio: complete. `src/app/page.tsx` composes the whole portfolio from
the content layer, in the order a recruiter asks: hero, about, selected projects,
technologies, experience, education, credentials, current learning, recruiter resources,
contact. `src/app/layout.tsx` owns the shell — skip link, `SiteHeader`, `<main>`,
`SiteFooter`. Phase 4 added three components (`site-header.tsx`, `site-footer.tsx`,
`project-card.tsx`) and one helper module (`src/lib/format.ts`) for dates, periods, and
enum labels. Everything is a server component; navigation is plain anchors, so it needs no
client bundle.

The content written this phase is real, from facts the developer supplied: three roles in
`experience.ts`, one degree in `education.ts`, three credentials in `certifications.ts`, four
projects in `projects.ts`. What is still unconfirmed is **flagged, not invented** —
`placeholder: true` on the sample project, all three credentials, and every stand-in
screenshot; `null` on the education institution and enrolment year. `getEducation()`
substitutes a visibly bracketed `Institution [pending confirmation]` in development only, so
the layout is evaluable without a plausible-looking school name ever existing in the data.

There is deliberately **no phone channel**. The developer decided against publishing a number:
email carries any genuine approach, and a number in the page source invites cold calls and SMS
spam. `LinkId` no longer contains `phone`, so re-adding the channel is a type change, not an
oversight. Note that a publicly hosted resume PDF exposes whatever number is printed on it
regardless — that is a separate decision, recorded in `.claude/project-context.md`.

`journey.ts` and `experiments.ts` are still empty on purpose. The engineering-journey facts
are the same three roles the experience section already states, and printing them twice is the
resume duplication the phase spec warns against; no experiment has been built yet.

The visual foundation lives in `src/app/globals.css` as Tailwind 4 theme tokens — palette,
type scale, widths, spacing rhythms, radii, easing — plus `src/app/fonts.ts` (one
self-hosted typeface), seven components in `src/components/`, `src/lib/` (`cx.ts`,
`format.ts`), and `scripts/check-contrast.mjs`.

Refinement 01 was a **visual-direction** change, not an engineering one: the first cut was
technically sound but read as a developer-tool or design-system landing page rather than a
personal portfolio. What changed — the serif display face and the third typeface are gone
(one family, Source Sans 3, sets everything), monospace no longer marks dates or labels and
now loads no webfont at all, the accent dropped from chroma 0.15 to 0.075, the dark scheme
was removed in favour of a committed light-first design, and decorative borders gave way to
faint fills. What stayed: every accessibility, token, and verification mechanism.

**Do not reintroduce the developer-tool aesthetic in later phases:** no serif display type,
no monospace for dates or section labels, no uppercase wide-tracked eyebrow labels, no dark
scheme without an explicit decision, and no accent more saturated than the current one.

Phase 3 also fixed a defect inherited from Phase 2 — see "`NODE_ENV` is not a reliable
production signal" in `.claude/project-context.md`. Placeholder contact links were reaching
the production HTML. The guard in `src/content/index.ts` is now an explicit opt-in
(`NEXT_PUBLIC_SHOW_PLACEHOLDERS`, set by `.env.development`), verified in both directions.
Phase 4 extended the same guard to sample projects, unverifiable credentials, stand-in
screenshots, and the unconfirmed education institution.

Still not built: any AI experiment (Phase 6) and deployment configuration (Phase 9).

## Local toolchain

Node.js comes from **Laragon's bundled copy**, which is not on the system PATH — only inside
Laragon's own terminal. That is why `npm` is "not recognized" in a plain PowerShell window.

Use Laragon's Terminal, or prepend the path in any other shell:

```powershell
$env:PATH = "C:\laragon\bin\nodejs\node-v22.13.0-win-x64;" + $env:PATH
npm run dev
```

Node v22.13.0, npm 10.9.2. (`C:\laragon\bin\nodejs\node-v18` also exists — do not use it.)
Running natively on Windows is the supported workflow: `next dev` is ready in ~2s and hot
reload works.

WSL Ubuntu also has Node v22.13.1 via nvm, but do not use it for this project. `node_modules/`
holds win32 binaries, and file watching does not cross `/mnt/d`, so hot reload silently never
fires — verified, not assumed.

## Primary goal

A modern, professional, recruiter-friendly portfolio that demonstrates:

- real software engineering experience
- practical web development
- technical depth
- project case studies
- engineering decision-making
- continuous learning
- early AI engineering experimentation

## Positioning

Represent the developer honestly as an **Associate Software Engineer / Web Developer**.
Never inflate seniority, scope, or experience.

## Development principles

- Prefer simple architecture; avoid premature abstraction.
- Avoid unnecessary dependencies. Never add a library or feature because it is trendy.
- Prefer maintainability over cleverness.
- Ground every claim in repository evidence or information the developer explicitly provided.
- Follow accessibility, performance, SEO, and responsive-design best practices.

## Personal information rules

Never fabricate personal or professional information — including email, GitHub / LinkedIn /
resume URLs, domain, profile image, employers, clients, job titles, salary, project metrics,
user counts, revenue, awards, certifications, testimonials, production claims, or business
outcomes.

When such information is missing:

1. use an obviously identifiable placeholder if a value is structurally required
2. record it under "Missing information" in `.claude/project-context.md`
3. ask for it when it actually becomes necessary

Never silently guess.

## Agent efficiency

- Read only the files relevant to the current change.
- Treat the documentation above as durable context rather than rescanning the repository.
- Do not re-read unchanged files, and do not run broad recursive scans.
- Never inspect generated or dependency directories: `node_modules/`, `.next/`, `out/`,
  `dist/`, `build/`, `coverage/`.
  - Single exception: Next.js ships version-accurate documentation at
    `node_modules/next/dist/docs/`. Read a specific file there when you need to confirm
    Next.js 16 API behaviour. Never scan the directory broadly.

## Phase discipline

Implement only the current phase; never start the next one automatically.

At the end of a phase: verify the work, update the documentation, summarize the changes, list
remaining work, recommend a conventional commit message, then stop. Commit only when
explicitly asked.

Updating the documentation is part of finishing a phase, not an afterthought — it went stale
through Phases 1 and 2 and had to be repaired later. Three files must match reality before a
phase is reported complete:

- `README.md` — the status line, the overview, the project structure, and the `← current`
  marker in the phase list. This one is public and is read as part of the portfolio.
- `CLAUDE.md` — the "Current phase" section above.
- `.claude/project-context.md` — decisions made and "Missing information".
