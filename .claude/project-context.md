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
projects, experiments, certifications, currently learning, contact.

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

Deliberately not built in Phase 2: a per-project case-study route. Phase 5 built it, and it
was removed again on 2026-09-05 (see the case-studies section); when a project with
detail content returns, the route comes back with it.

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
  facts available are the same two roles the experience section already states, and the phase
  spec explicitly warns against duplicating the resume; nothing has been built for experiments.
  Both sections have renderers ready and appear the moment either file has entries.
- **`SectionId` gained `resume`**, for the recruiter-resources requirement. `resume` is
  distinct from `contact`: one is the document and profile links a recruiter goes looking for,
  the other is how to start a conversation.
- **Placeholder screenshots are stripped separately from placeholder projects.** A project can
  be real while its screenshot is not — both confirmed projects are described from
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

  One consequence was decided with the resume on 2026-09-06: the PDF is hosted in the repo
  as supplied, with the number printed on it, and the exposure was accepted as part of that
  decision. The site itself still publishes no number.

## Project case studies — Phase 5, removed 2026-09-05 at the developer's request

Phase 5 built a per-project route (`src/app/projects/[slug]/page.tsx`) with a
recruiter-first showcase and a case-study content model, and one detail page for
ItrackRepair, written from that repository's own documentation, tests, and git history.

On 2026-09-05 the developer removed all of it: the system is still in development, and they
want to show it only once it is done. Removed with it: the route, the ItrackRepair entry in
`src/content/projects.ts`, the `ProjectShowcase` / `EngineeringHighlight` / `CaseStudy` /
`EngineeringChallenge` / `TechnicalDecision` types and the `showcase` / `caseStudy` fields,
the case-study selectors in `src/content/index.ts` (`findPublishedProject`,
`getCaseStudyNarrative`, `hasCaseStudy`, `hasProjectDetail`), the "View project" link in
`ProjectCard`, and the `case-study` kind of `ProjectLinkKind`.

**When ItrackRepair returns**, restore from git history (the commits preceding the removal
hold the route and the full written content) rather than rewriting from memory. The
standing decisions that shaped the original content still apply:

- **The repository is private** (verified: an unauthenticated fetch returns 404), so no
  repository link is published. Re-check visibility before ever adding one.
- **The public period is June 2026 – Present**, the developer's explicit decision. The
  repository's own history starts 2025-12; that is development history and is deliberately
  not exposed as a professional start date.
- **The system is ongoing development, not deployed** until the developer says otherwise.
  No users, shops, adoption, uptime, or performance figures — none exist to claim.
- **Positioning is universal**: a repair-shop management system for any serious repair
  shop, not one device category. The repository's configurable repair-shop types support
  this.
- **"Defect" is the canonical domain term**, glossed exactly once as "one line of repair
  work". Never renamed to "fault".
- **The only statistics are ten modules and 51 test classes**, both verifiable.
- **No em dashes and no hard vocabulary** in new copy — the developer reads both as
  AI-generated. Em dashes still exist in older approved content (hero copy, the two
  remaining role lines, `<title>` separators, the placeholder-media caption); removing
  those is a separate decision.
- Case-study decisions are presented as observed trade-offs from the implementation,
  never as claimed original motivations. The earlier refinements — scannability pass, then
  em-dash and vocabulary pass, roughly 1,000 words — are part of the preserved content in
  git history and should be kept on restore.

## Missing information

Required before the corresponding content can be written. Do not invent values — ask.

Resolved on 2026-09-06, from the developer's resume plus their decisions that day:

- [x] Professional email address — `richardsamberi101@gmail.com`
- [x] LinkedIn URL — `linkedin.com/in/richard-samberi`
- [x] GitHub profile — `Grim3ntrix` (the git-remote account, developer-confirmed)
- [x] Resume — hosted as a PDF in the repo at `/resume/richard-samberi-resume.pdf` (moved to the
      developer on 2026-09-06), linked from the recruiter resources section. **Accepted
      trade-off:** the PDF carries the phone number printed on it, so that number is public
      and indexable through the hosted copy. The site itself still publishes no number.
- [x] Credential metadata for all three certifications — issuers and dates from the resume;
      scans supplied by the developer and hosted in `public/certificates/`, filenames
      matching the entry ids. The `mic-p` entry was renamed `micp-basic-programming` and
      expanded to "Multiple Income Creating Projects (MICP) - Basic Programming"
      (DepEd Leyte Division, April 2020). Scrum Fundamentals Certified (SCRUMstudy,
      August 2026) is `earned`, not `upcoming` — the developer completed it. Descriptions
      for all three were written by the developer, including the OJT certificate's exact
      training dates (January 25 to May 11, 2024) and the MICP certificate's school
      (Mahaplag National High School - Lower, SY 2019-2020).
- [x] Education institution and study period — Southern Leyte State University,
      2020-08 to 2024-05.
- [x] Location — Camputhaw, Cebu City, Philippines, shown in the hero and contact section.

Presentation decisions made with the developer on 2026-09-06, all verified in the built
HTML:

- **Each link and the location has one content home.** The same four links were rendering
  up to four times (hero actions, header nav, recruiter resources, contact section,
  footer). Cut: the hero holds "View projects" and "Get in touch" only; the recruiter
  section holds resume/GitHub/LinkedIn (email dropped — starting a conversation is the
  contact section's job directly below); the contact section holds the preferred channel
  only, as a plain description list; the footer keeps its small navigation row. Email now
  appears twice (contact section + hero anchor), GitHub/LinkedIn/location twice each.
  `RECRUITER_LINK_ORDER` no longer contains `email`.
- **External links open in a new tab** (`target="_blank" rel="noopener"`) via `ActionLink`,
  the header Resume link, and the footer links — references to open alongside, not
  navigations away. Same-page section anchors never do, or the scroll would break.
- **Certificate scans are clickable to full size** — the thumbnail links to the
  full-resolution file, opening in a new tab. A lightbox was considered and declined: it
  would need the site's first client component plus focus management to do what a plain
  link does for free.
- **Credential `issuedOn` goes through `formatMonthYear`** — it was passing raw `YYYY-MM`
  to the metadata line while every other date on the page was formatted.
- **No em or en dashes in any rendered string.** The developer reads both as
  AI-generated. All prose, titles, credential names, issuers, separators, and the date
  ranges in `format.ts` use plain hyphens now. Code comments keep theirs (never
  rendered). When writing new copy for this repo: **no em dashes in rendered text.**
- **`Holy Cross Gardens/First Le Marke Resources, Inc.`** — tight slash, no spaces, in
  every occurrence (experience, issuer, description, alt text, comments). The resume
  itself writes it asymmetrically (`Gardens/ First`); the site deliberately does not
  follow the source document here.
- The header nav still lists a curated five sections plus Resume, without Education or
  Credentials — reconfirmed as intentional with the developer on 2026-09-06.

Caching lesson from the same day: replacing a file under the same name (the MICP scan)
serves stale copies from the browser's and dev server's caches — the thumbnail and the
click-opened image then disagree. **Rename replaced assets rather than reusing their
filename**, and hard-refresh locally after a swap.

**The resume PDF and certificate scans are gitignored, not committed.** The developer's
decision on 2026-09-06: the remote repository carries source only, the personal
documents stay in the working copy. Entries in `.gitignore`: `public/resume`
and `public/certificates/`. Consequences future sessions must know:

- The content layer (`certifications.ts`, `contact.ts`) references these paths; the files
  exist only in this working copy, so a fresh clone renders broken images until they are
  copied back in. Filenames must match the certification entry ids.
- **The deployment phase (Phase 9) must upload them separately** — a deploy-from-git
  build will not contain them, and the deployed credentials section and resume link
  would 404. This is recorded as a Phase 9 requirement.
- `public/placeholders/` remains committed; only the real documents are ignored.

Still missing, each real but incomplete in the data:

- [ ] Project screenshots. Both confirmed projects use a stand-in SVG that is stripped in
      production, so those cards ship as text.
- [ ] The real name of the point-of-sale work, plus a summary, role, stack, and period — if
      it should be shown at all. Its dev-only sample entry was deleted on 2026-09-05 when
      the developer cut the list to two projects; it comes back as a real entry only once its
      scope is confirmed.
- [ ] Repository or live-demo links for any project. No project has a `links` array,
      because nothing was confirmed for them. (ItrackRepair's removal is separate — see
      the case-studies section; it returns once the system is complete.)

Still empty, because a placeholder would be a false claim rather than a stand-in:

- [ ] Engineering journey — the dated milestones that show how the developer got here, beyond
      the two roles the experience section already states
- [ ] AI / engineering experiments — nothing has been built yet; the AI work is currently
      learning, which `learning.ts` already records

Still empty, pending a decision:

- [ ] Preferred portfolio domain (`site.url` stays `null`; a placeholder canonical URL
      would tell search engines to index a host that does not exist)
- [ ] Profile photo, if one should be shown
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

All four hero actions resolved once the contact links went live on 2026-09-06; the hero
was then cut to two actions (View projects, Get in touch) in the same-day de-duplication
pass. The contact, recruiter-resources, and credentials sections and the header's Resume
link all render in production now, from real content — the `isSectionAvailable()` rules
doing their job.

Four projects were `published` in `src/content/projects.ts` until 2026-09-05. The developer
removed ItrackRepair (still in development, returning once complete), then the point-of-sale
sample entry, leaving exactly two, rendered in production and development alike:
`RFID School Attendance` (featured, leads the grid) and the memorial-management work, which
is described as maintenance and enhancement of an **existing** system, never as ownership.

The experience section was corrected by the developer in the same pass and now holds two
roles: the RFID work is stated as **Freelance Website Developer, Self-Employed**
(2024-09 → 2024-10; the project card's period matches), and the internship is
**Junior Website Developer at Holy Cross Gardens/First Le Marke Resources, Inc.**
(2024-01 → 2024-05, matching the memorial project card). The independent iRichSam role was removed together with ItrackRepair
and returns with it.
