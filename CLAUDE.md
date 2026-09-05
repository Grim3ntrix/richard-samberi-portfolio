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

Phase 5 — Project Case Studies: **complete and approved, then its detail pages were removed
at the developer's request on 2026-09-05.** Phase 6 has not been started.

Phase 5 originally added a per-project route, `src/app/projects/[slug]/page.tsx`, plus a
showcase / case-study content model, for one project: ItrackRepair. The developer then
removed all of it, because the system is still in development and they want to show it only
once it is done. Removed with it: the route, the ItrackRepair entry in
`src/content/projects.ts`, the `ProjectShowcase` / `EngineeringHighlight` / `CaseStudy` /
`EngineeringChallenge` / `TechnicalDecision` types and the `showcase` / `caseStudy` fields,
the case-study selectors in `src/content/index.ts` (`findPublishedProject`,
`getCaseStudyNarrative`, `hasCaseStudy`, `hasProjectDetail`), the "View project" link in
`ProjectCard`, and the `case-study` kind of `ProjectLinkKind`. The written content and the
route are preserved in git history, at the commits preceding the removal — restore from
there when the project returns. Do not rewrite the case study from memory; the standing
content decisions for it are recorded in `.claude/project-context.md`.

Two projects are published today: RFID School Attendance and Memorial Management, both
developer-confirmed in scope. No project carries a detail page, a `links` array, or a
`caseStudy`, because nothing has been confirmed for them at that depth. The point-of-sale
sample entry was removed on 2026-09-05 when the developer cut the list to two projects;
it returns as a real entry once its scope is confirmed.

Phase 4 — Core Portfolio: complete. `src/app/page.tsx` composes the whole portfolio from
the content layer, in the order a recruiter asks: hero, about, selected projects,
technologies, experience, education, credentials, current learning, recruiter resources,
contact. `src/app/layout.tsx` owns the shell — skip link, `SiteHeader`, `<main>`,
`SiteFooter`. Phase 4 added three components (`site-header.tsx`, `site-footer.tsx`,
`project-card.tsx`) and one helper module (`src/lib/format.ts`) for dates, periods, and
enum labels. Everything is a server component; navigation is plain anchors, so it needs no
client bundle.

The content written this phase is real, from facts the developer supplied: three roles in
`experience.ts` (two remain; the independent role was removed with ItrackRepair and the
RFID role was restated as freelance), one degree in `education.ts`, three credentials in
`certifications.ts`, and two projects in `projects.ts`. What is still unconfirmed is
**flagged, not invented** — `placeholder: true` on all three credentials and every
stand-in screenshot; `null` on the education institution and enrolment year. `getEducation()`
substitutes a visibly bracketed `Institution [pending confirmation]` in development only, so
the layout is evaluable without a plausible-looking school name ever existing in the data.

There is deliberately **no phone channel**. The developer decided against publishing a number:
email carries any genuine approach, and a number in the page source invites cold calls and SMS
spam. `LinkId` no longer contains `phone`, so re-adding the channel is a type change, not an
oversight. Note that a publicly hosted resume PDF exposes whatever number is printed on it
regardless — that is a separate decision, recorded in `.claude/project-context.md`.

`journey.ts` and `experiments.ts` are still empty on purpose. The engineering-journey facts
are the same two roles the experience section already states, and printing them twice is the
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
