# Project Context

Durable facts about this portfolio project. Working instructions live in
[CLAUDE.md](../CLAUDE.md).

## Purpose

A professional personal portfolio intended for real job applications and recruiter review.
It should communicate:

- who the developer is
- what they build
- technologies they genuinely use
- meaningful projects
- engineering depth
- current learning direction
- how to contact / find them

## Developer

Richard Samberi — Associate Software Engineer / Web Developer.

Background technologies from prior work. These describe experience; they are **not** a
mandate for this portfolio's own stack.

- **Backend:** PHP, Laravel
- **Frontend:** React, Inertia.js, Tailwind CSS, Vite, Alpine.js
- **Database:** MySQL
- **Engineering:** REST APIs, OOP, MVC, Git/GitHub, testing

## Candidate projects

Possible case-study subjects, pending evidence and developer confirmation:

- ItrackRepair
- RFID School Attendance
- POS-related work
- Memorial Management / inventory-related work
- other legitimate projects surfaced during later content review

Present only claims supported by actual project evidence or explicit developer input.

## AI direction

Current learning interest: AI-assisted development, AI coding agents, practical AI
application development, AI API integration, AI workflow design.

The portfolio may eventually include one small genuine AI experiment. Do not describe any
existing project as AI-powered unless it actually is.

## Technology direction — confirmed in Phase 1

A modern, static-first web application:

- **Next.js 16** — App Router, Turbopack, static-first rendering
- **React 19**
- **TypeScript 5** — strict mode
- **Tailwind CSS 4** — via `@tailwindcss/postcss`
- **ESLint 9** — `eslint-config-next` flat config

No UI component library, animation library, or state-management library is installed. Add
dependencies only when a phase genuinely requires them.

Typography, colour, and design tokens are deliberately undecided — they belong to the design
system phase, not the scaffold.

## Deployment direction — not yet decided

Free static / edge hosting, likely Cloudflare Pages. To be validated in the deployment phase.

## Content architecture — confirmed in Phase 2, extended in refinement 01

Content is plain typed TypeScript under `src/content/`. No MDX, CMS, database, or content
dependency was added.

- `types.ts` — the content model
- `site.ts`, `profile.ts`, `about.ts`, `skills.ts`, `projects.ts`, `experience.ts`,
  `education.ts`, `journey.ts`, `experiments.ts`, `certifications.ts`, `learning.ts`,
  `contact.ts` — the data, one domain per file
- `index.ts` — the only entry point the app imports from (`@/content`), plus selectors

Sections modelled: identity, about, tech stack, experience, education, engineering journey,
projects (with case studies), experiments, certifications, currently learning, contact.

One home per fact: `profile.ts` holds identity only, `about.ts` the longer narrative, and
`contact.ts` owns the link registry every URL is resolved from — hero actions, contact
section, and recruiter links all read that one list.

Five content rules are enforced by the types and selectors rather than by convention:

- Contact links carry a `placeholder: true` flag. Placeholders use the reserved `.invalid`
  TLD (RFC 2606) so they can never resolve, they render in development so the section can
  be designed, and `getVisibleLinks()` strips them from production builds. Verified over
  HTTP: the production server emits no `example.invalid`, no `PLACEHOLDER`, and no contact
  section at all. `site.url` stays `null`, so no canonical URL is emitted.
- `Project` is a `draft | published` union. Draft entries carry no summary, stack, or
  outcomes, and `getPublishedProjects()` excludes them. Promoting a project to
  `published` requires summary, role, and stack, so a partially evidenced case study
  fails type checking instead of shipping.
- `CaseStudy` is an all-optional record (context, problem, approach, architecture,
  implementation, challenges, decisions, testing, outcome, lessons), so a project states
  only the sections it can evidence and stays concise otherwise. `getCaseStudyNarrative()`
  returns the prose sections in one canonical order, so authoring order cannot change how a
  case study reads. Challenges and decisions are structured records — a decision always
  carries its rationale — because demonstrating engineering judgement is a stated goal.
- `isSectionAvailable()` is the single source of truth for "does this section exist?". The
  page, the hero actions, and any future navigation all read it, so a call to action can
  never point at an anchor that was not rendered. Verified in development: with no
  published project, the "View projects" action is dropped and only "Get in touch" renders.
- A fake email is a harmless stand-in that never ships; a fake employer, school,
  certification, or "AI experiment" would be a false employment, credential, or capability
  claim on a document used for job applications. Phase 2 therefore left `experience.ts`,
  `education.ts`, `certifications.ts`, and `experiments.ts` empty rather than
  placeholder-filled. Phase 4 filled the first three from facts the developer supplied, and
  flagged the metadata still missing instead of inventing it; `experiments.ts` and
  `journey.ts` are still empty. The rule is unchanged: real values or nothing.

Presentation renders each section only when it has real content, so nothing appears as an
empty heading or a "coming soon" placeholder. See the Phase 4 section below for what
production renders today.

Deliberately not built in Phase 2: a per-project case-study route. `findPublishedProject()`
and `hasCaseStudy()` are already there for it; it belongs to Phase 5.

## Design system — confirmed in Phase 3, visual direction revised in refinement 01

Everything visual is Tailwind CSS 4 theme tokens in one file, `src/app/globals.css`, plus one
typeface in `src/app/fonts.ts`. No `tailwind.config.js`, no CSS-in-JS, no component library,
no new npm dependency.

Refinement 01 was a **visual-direction** change, not an engineering one. The first cut passed
its technical review but read as a developer-tool or design-system landing page rather than as
a personal portfolio. Every accessibility, token, and verification mechanism below survived it
unchanged; the aesthetic decisions did not. Approved at the Phase 3 Review Gate.

- **Tailwind's default colour palette is removed** (`--color-*: initial`). `text-gray-600`
  therefore produces no style at all, so colour can only come from a semantic token. This is
  the mechanism that keeps off-system greys out of the codebase — not a lint rule or a code
  review habit. Note the failure mode it introduces: Tailwind 4 emits nothing for an unknown
  utility rather than erroring, so a mistyped token name renders unstyled and the build still
  passes. Cross-check new utility names against the `@theme` blocks.
- **Colours are OKLCH**, so lightness is perceptually even across hues and a token can be
  retuned without the rest of the scale shifting. Near-neutral greys carry a trace of blue
  (chroma 0.002–0.015, hue held at 264 for every neutral) so large surfaces read as
  considered rather than flat grey. One accent, three text levels, no more.
- **The accent is deliberately quiet** — `oklch(0.44 0.075 250)`, half the chroma of the
  original `oklch(0.48 0.15 258)`. It reads as considered ink rather than as branding, which
  leaves project screenshots as the most colourful thing on the page. `--focus` is its own
  token so the focus ring stays legible if the accent is ever retuned for brand reasons.
- **`scripts/check-contrast.mjs` reads the palette straight out of the stylesheet** and
  asserts WCAG 2.2 AA text contrast (4.5:1), 1.4.11 non-text contrast (3:1) for the focus
  ring and control borders, and sRGB-gamut safety. Reading the CSS rather than duplicating
  the values means the check cannot validate a stale copy. It parses comment-stripped CSS, so
  a commented-out declaration is not gamut-checked as though it shipped. Run by
  `npm run check:contrast`.
- **`--line`/`--line-strong` and `--border-control` are separate tokens** because decorative
  hairlines have no contrast minimum while a border that is the only thing delimiting an
  interactive control must clear 3:1. Splitting them means that requirement cannot be lost
  by reusing the wrong colour.
- **Light-first, and light only.** The dark scheme was removed rather than retuned: a dark
  scheme is not a portfolio requirement, and the one this system first shipped was part of
  what made it read as a developer-tool product. Committing to a single well-tuned scheme also
  halves the surface every later phase has to keep in step. `color-scheme: light` is stated
  explicitly so form controls and scrollbars match the page. `check-contrast.mjs` fails if a
  real `@media (prefers-color-scheme)` block reappears, so the scheme cannot come back while
  leaving half the palette unverified. There is deliberately **no theme toggle**.
- **One typeface, self-hosted at build time by `next/font/google`** (`src/app/fonts.ts`):
  Source Sans 3, a humanist sans setting headings and body alike. It replaced a
  Newsreader / Inter / JetBrains Mono triad — the serif display face was the strongest single
  signal of an editorial template, and Inter + JetBrains Mono is the developer-tool house
  style. Hierarchy comes from size, weight (600 for headings), and spacing rather than from a
  change of voice. `--font-mono` deliberately loads **no webfont** and maps to the reader's
  system stack: monospace is reserved for real code and technical identifiers, styled on
  `code`/`kbd`/`samp`/`pre` in the base layer rather than applied per call site. Nothing on
  the page currently uses it, so shipping a file for it would be wasted bytes.
- **Type sizes are named for their role**, not their size (`text-title`, `text-meta`,
  `text-lede`), so changing the scale is a change in one file rather than a sweep through
  the app. Display sizes are fluid `clamp(rem + vw)`; a pure-`vw` clamp would ignore the
  reader's browser font-size preference.
- **Two radii only** — `--radius-control` (6px) and `--radius-panel` (8px). Heavily rounded
  cards are the visual signature of a template.
- **Decoration is subtractive.** Where a boundary does no work it is a faint `--surface` fill
  rather than a border, so the page does not accumulate boxes; `panel` and the technology tags
  are both unbordered. Structural section rules stay. There are no uppercase wide-tracked
  labels — weight carries a field name instead.
- **Motion is two durations and one easing curve**, used only to confirm an interaction.
  Nothing animates on load or on scroll. `prefers-reduced-motion` is honoured globally in
  the base layer rather than per component, so a future animation cannot forget it.
- **Four components exist**: `Container`, `Section`, `ActionLink`, `TagList` — each removing
  repetition that already existed in `page.tsx`. `Section` takes a typed `SectionId` from the
  content layer, so an anchor cannot drift from the selector that decides whether the
  section renders. Refinement 01 pruned what had no caller: `Container`'s `width` prop and
  `ContainerWidth` type, and `Section`'s `eyebrow` and `lede`. Anything expressible as two or
  three utility classes stays inline.
- **Accessibility is in the foundation**: a skip link that stays in the tab order, a `<main>`
  landmark, one `:focus-visible` outline for the whole application with a 2px offset so it
  stays visible on an accent-filled button, 44px minimum action targets (WCAG 2.5.5), and
  accessible names on tag lists.

Deliberately not built: a `/styleguide` route. It would be a page to maintain that no
recruiter reads, and the tokens are already documented where they are defined.

**Do not reintroduce the developer-tool aesthetic in later phases:** no serif display type, no
monospace for dates or section labels, no uppercase wide-tracked eyebrow labels, no dark
scheme without an explicit decision, and no accent more saturated than the current one.

### `NODE_ENV` is not a reliable production signal

Found while verifying Phase 3 over HTTP, and fixed in Phase 3: the production build was
shipping placeholder contact links — 8 occurrences of `example.invalid` plus a rendered
`#contact` section — contradicting the Phase 2 guarantee.

Established by experiment, not inference. On Next.js 16.3.2 with Turbopack, a probe route
logging `process.env.NODE_ENV` printed `production` in the build log, while the static HTML
that same build wrote to disk said `development`. So `process.env.NODE_ENV !== "production"`
evaluated true during prerender and the placeholder filter never engaged.

`src/content/index.ts` now gates on `process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "true"`,
which `.env.development` sets and which `next dev` alone loads. The flag is opt-in on
purpose: the failure mode of a missing or misread environment is a hidden real section, not
a published fake email address. Verified in both directions — production HTML contains zero
placeholders and no contact section; the dev server still renders the section with its
development-only notice.

**Do not reintroduce a `NODE_ENV` test anywhere content visibility depends on it.**

## Core portfolio — confirmed in Phase 4

The page is composed in `src/app/page.tsx` from `@/content`, wrapped by a shell in
`src/app/layout.tsx` (skip link, `SiteHeader`, `<main>`, `SiteFooter`). No new npm dependency,
no client component, no route beyond `/`.

Section order, and why: hero, about, selected projects, technologies, experience, education,
credentials, current learning, engineering journey, experiments, recruiter resources, contact.
Projects sit directly after the introduction because they are the strongest evidence the page
has, and technologies follow them rather than leading, so capabilities are read against work
that demonstrates them. Order lives in one place — the declaration order of
`SECTION_HAS_CONTENT` in `src/content/index.ts` is page order, and `getAvailableSections()`
returns those keys in sequence, so the page and the navigation cannot drift apart.

Three components and one helper module were added:

- `site-header.tsx` — sticky section navigation. A server component: the links are anchors, so
  navigation works with JavaScript disabled and ships no client bundle. **No hamburger menu** —
  a disclosure widget needs client state, focus management, and an escape hatch, and five links
  wrap onto a second row for free. Sticky from the `sm` breakpoint only: on a phone the bar
  wraps to three rows, and pinning that much of a short viewport costs more reading space than
  the convenience is worth. The nav lists a curated five (projects, about, experience, skills,
  contact) rather than all eleven available sections, because listing eleven makes a bar into a
  table of contents.
- `site-footer.tsx` — closing identity and recruiter links.
- `project-card.tsx` — the one component that exists for visual weight rather than to remove
  duplication. Projects are the primary evidence, so they get a `panel` surface while every
  other section sits directly on the canvas.
- `src/lib/format.ts` — date, period, and enum-label formatting. Dates are stored as `YYYY-MM`
  and formatted at the edge, so no content file contains a pre-formatted string.

Content decisions worth knowing later:

- **Credentials render as a plain list, not as cards.** Giving them the project cards'
  surface would let three unverified credentials outrank four real projects visually.
- **`journey.ts` and `experiments.ts` were left empty deliberately.** The engineering-journey
  facts available are the same three roles the experience section already states, and the phase
  spec explicitly warns against duplicating the resume; nothing has been built for experiments.
  Both sections have renderers ready and appear the moment either file has entries.
- **`SectionId` gained `resume`**, for the recruiter-resources requirement. `resume` is
  distinct from `contact`: one is the document and profile links a recruiter goes looking for,
  the other is how to start a conversation.
- **Placeholder screenshots are stripped separately from placeholder projects.** A project can
  be real while its screenshot is not — all three confirmed projects are described from
  evidence but none has a captured screen. `getPublishedProjects()` removes stand-in media in
  production, and `ProjectCard` renders text-only without it. This was found by grepping the
  built HTML, not by reasoning: the first build shipped six references to
  `/placeholders/project.svg`. **Grep the built HTML for every placeholder token at the end of
  any phase that adds content** — the type system cannot catch a real entry pointing at a fake
  asset.
- **The education institution is `null` in the data**, and `getEducation()` substitutes
  `Institution [pending confirmation]` in development only. Storing a plausible school name —
  even as sample data — would put a false credential claim in a file that ships. The bracketed
  form is unmistakable if it ever escapes.
- **No phone channel exists, by the developer's explicit decision.** A `phone` link was
  scaffolded in Phase 4 against a structural reading of "contact details" — the developer had
  never asked for one — and carried Ofcom's fiction-reserved `+44 1632 960000` as its
  placeholder. On review the developer dropped the channel outright: a published number invites
  cold calls and SMS spam, and email carries any genuine approach. `phone` was removed from
  `LinkId`, not merely left unused, so restoring it requires a type change and therefore a
  fresh decision. **Do not add a phone channel back without asking.**

  One consequence is still open and belongs to the resume, not to the site: a publicly hosted
  CV exposes whatever number is printed on it, and a linked PDF is indexable. The options are a
  hosted copy with the number removed, a gated document, or accepting the exposure. Recorded
  under "Missing information" so it is decided when the real resume is supplied.

## Project case studies — confirmed in Phase 5, showcase remediation applied

The route is `src/app/projects/[slug]/page.tsx`, fully static: `generateStaticParams()`
emits pages only for published projects that pass `hasProjectDetail()` — a `showcase`, a
`caseStudy`, or both — an unlisted slug answers `notFound()`, and `ProjectCard` links
through the same selector ("View project"), so a card can never link to a page that does
not exist. No new dependency, no client component, no new component file.

A remediation pass (tasks/phase-05-showcase-remediation.md, applied after the Phase 5
commit) reframed the page from a long technical case study into a recruiter-first
**project showcase**:

- The content model gained `ProjectShowcase` (problem, highlights, outcome) and
  `EngineeringHighlight` (title, summary, optional `detail`). A highlight carries its
  depth in `detail` set smaller and muted under the summary, which is progressive
  disclosure through typography — no interactive widget, no client JavaScript.
- Page order answers a recruiter's questions in sequence: identity (name, period,
  lifecycle), summary, the role on its own line at reading size (it was previously buried
  in the metadata line), visual output, the problem, what was built, engineering
  highlights, where it stands, technologies. The remaining case-study narrative closes the
  page under a "Technical detail" heading behind a rule, so depth is disclosed by
  position rather than dominating the first screen.
- Media got a real slot hierarchy: a primary screenshot at the column width plus a two-up
  gallery grid (`sm` and up). Two additional stand-in media entries exercise the gallery
  in development; production strips all three, and the page is composed to stand without
  media until real captures exist.
- The case study's problem, challenges, and outcome moved into the showcase rather than
  being duplicated. The former three challenges became three of the five engineering
  highlights; the other two compress the modular-monolith architecture and the
  MySQL-backed testing story. Context, approach, architecture, implementation, decisions,
  testing, and lessons remain in `caseStudy` as the depth layer.
- The "RESTful API design" card highlight was reworded to "A normalised MySQL schema
  behind a modular Laravel backend": the case study's own Inertia-over-SPA decision says
  controllers return pages, not JSON, so the old wording overstated the system.

One project carries a detail page: ItrackRepair. It was written from the actual repository
at `C:\laragon\www\itrack-repair` — its `.claude/` documentation, its 51 PHPUnit test
classes, and its git history — not from the developer's recollection. Decisions recorded
for it:

- **The repository is private** (verified: an unauthenticated fetch returns 404), so no
  repository link is published. Re-check visibility before ever adding one.
- **The public period is June 2026 – Present**, the developer's explicit decision. The
  repository's own history starts 2025-12; that is development history and is deliberately
  not exposed as a professional start date.
- **The system is ongoing development, not deployed.** The case study claims no users,
  shops, adoption, uptime, or performance figures — none exist to claim.
- **Positioning is universal**: a repair-shop management system for any serious repair
  shop, not cellphone-only. The repository's configurable repair-shop types support this.
- **"Defect" is the canonical domain term**, glossed exactly once as "one line of repair
  work". Never renamed to "fault".
- **The only statistics are ten modules and 51 test classes**, both verifiable. Raw file
  and commit counts were deliberately left out.
- Excluded by the developer's ruling: an accessor-shadowing lesson (implementation-specific
  distraction). Included in condensed form: the real-MySQL test-database trade-off.
- Decision rationales are presented as observed trade-offs from the implementation, never
  as claimed original motivations.

The content was refined twice on the developer's instruction after the first draft: first
for scannability (short challenge headings, an outcome on each challenge, implementation
condensed), then to remove em dashes and simplify vocabulary, cutting the case study to
roughly 1,000 words. Em dashes read as AI-generated to the developer, and so does hard
vocabulary; the ItrackRepair `role` line lost its em dash with the developer's knowledge.
Em dashes remain in older approved content — the hero copy, the other two projects' role
lines, and the `<title>` separators — and removing them is a separate decision.

Phase 5 verified over the built HTML: the route generates exactly one page
(`/projects/itrack-repair`), the card link renders once, zero placeholder tokens reach
production, and lint, typecheck, build, and the contrast check all pass. The showcase
remediation re-verified the same list: one page generated, zero occurrences of
`placeholder`, `project.svg`, `example.invalid`, or any external URL in the built project
HTML, the card link reads "View project" once on the home page, and all four checks pass.

## Missing information

Required before the corresponding content can be written. Do not invent values — ask.

Placeholder-filled for now (developer's explicit choice; swap in real values before
deployment, and delete the `placeholder` flag on each entry in `contact.ts`):

- [ ] Professional email address
- [ ] LinkedIn URL
- [ ] Public GitHub profile URL to display (the git remote uses the account `Grim3ntrix` —
      confirm whether that is the profile to showcase)
- [ ] Resume / CV (hosted URL or file). Decide at the same time whether the hosted copy should
      carry the phone number printed on the private version: the site lists no number, but a
      linked PDF is public and indexable.

Supplied in Phase 4, but incomplete. Each entry is real; the missing metadata is flagged in
the data rather than invented, and keeps the entry out of production until it lands:

- [ ] Credential issuers, dates, credential IDs, and verification URLs, for all three of
      `Internship / OJT Certificate — 600 hours`, `MIC-P`, and `Scrum Fundamentals Certified`.
      All three carry `placeholder: true`, so **production renders no credentials section at
      all** today. Also confirm what `MIC-P` stands for — it is recorded exactly as written and
      the acronym was deliberately not expanded.
- [ ] Education: the institution name, and the enrolment year if the study period should show
      as a range rather than "Graduated 2024". `education.ts` holds `null` for both.
- [ ] Project screenshots. All three confirmed projects use a stand-in SVG that is stripped in
      production, so those cards ship as text.
- [ ] The real name of the point-of-sale work, plus a summary, role, stack, and period. It is
      the one project entry still carrying `placeholder: true` and is dev-only.
- [ ] Repository or live-demo links for any project. ItrackRepair now carries a case study
      but no repository link, because the repository is private (see the Phase 5 section);
      the other projects have neither a `links` array nor a `caseStudy`, because nothing
      was confirmed for them.

Still empty, because a placeholder would be a false claim rather than a stand-in:

- [ ] Engineering journey — the dated milestones that show how the developer got here, beyond
      the three roles the experience section already states
- [ ] AI / engineering experiments — nothing has been built yet; the AI work is currently
      learning, which `learning.ts` already records

Still empty, pending a decision:

- [ ] Preferred portfolio domain (`site.url` stays `null`; a placeholder canonical URL
      would tell search engines to index a host that does not exist)
- [ ] Profile photo, if one should be shown
- [ ] Location, if it should be shown
- [ ] Availability / job-seeking status, if it should be shown (`profile.availability` is
      `null` — an incorrect "open to work" badge is a real-world problem, not a styling gap)
- [ ] Confirm the preferred contact channel. `contact.preferredChannel` is set to `email`
      as a structural default, not a stated preference.
- [ ] Confirm the about-section wording. Every line traces to a fact the developer supplied
      — their stack, the practices it implies, and their stated AI learning direction — but
      the phrasing is Claude's and should read as the developer's own voice.

Design-system decisions made on the developer's behalf and **approved at the Phase 3 Review
Gate**. Recorded because each is a taste call rather than a technical one, so later phases
should know they were chosen rather than defaulted into:

- [x] One typeface — Source Sans 3, headings and body alike. Replaced the original
      Newsreader / Inter / JetBrains Mono triad.
- [x] The accent — OKLCH hue 250 at chroma 0.075, quietened from hue 258 at chroma 0.15. Blue
      remains the safe professional default rather than a stated preference; this is still the
      token to change if the developer wants a distinguishing colour.
- [x] Light-only, with the dark scheme removed rather than retuned.
- [x] Removing Tailwind's default palette. A deliberate constraint that will reject
      `text-gray-600` and similar in every later phase.

Open visual questions from the developer's first look at the rendered page. Raised after Phase
3 was approved, so they belong to Phase 4 rather than to another Phase 3 pass:

- [ ] Whether the accent at chroma 0.075 is too quiet to register as a brand colour at all.
      Raising it toward 0.10–0.12 stays restrained while giving the page something to hold on
      to. One token.
- [ ] Whether a second, more characterful sans for headings is worth reintroducing. Two
      families is the conventional answer and sits between "editorial template" and "no voice
      at all". Must not be a serif — see the guard in the design-system section.

Both remain **open**. Phase 4 changed neither token. Real content now exists, but project
screenshots still do not, so the page still contains no imagery at all — which was half the
reason to defer the judgement. Re-judge them against a page with screenshots in it.

Of the four hero actions, only "View projects" resolves in production. Every contact link is
still a placeholder, so in a production build `contact` has no content: "Get in touch", the
contact section, the recruiter-resources section, and the header's Resume link are all dropped.
Each appears automatically once its target has real content — which is the
`isSectionAvailable()` rule doing its job, not a bug.

Four projects are `published` in `src/content/projects.ts`; the point-of-sale entry carries
`placeholder: true` and is dev-only, so production renders three. `ItrackRepair` and
`RFID School Attendance` are featured and lead the grid. ItrackRepair carries the one case
study, so its card is the only one that links to a detail page. The memorial-management work
is described as maintenance and enhancement of an **existing** system, never as ownership.
The point-of-sale entry still needs its confirmed real name.
