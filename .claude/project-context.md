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
- `experience.ts`, `education.ts`, `certifications.ts`, and `experiments.ts` are empty, not
  placeholder-filled. A fake email is a harmless stand-in that never ships; a fake
  employer, school, certification, or "AI experiment" is a false employment, credential, or
  capability claim on a document used for job applications. These need real values or
  nothing.

Presentation renders each section only when it has real content, so nothing appears as an
empty heading or a "coming soon" placeholder. In production the page currently renders
identity, about, technologies, and currently learning; everything else is awaiting real
content.

Deliberately not built: a per-project case-study route. No project is published, so the
route would generate no pages. It belongs to the design phase, and `findPublishedProject()`
and `hasCaseStudy()` are already there for it.

## Missing information

Required before the corresponding content can be written. Do not invent values — ask.

Placeholder-filled for now (developer's explicit choice; swap in real values before
deployment, and delete the `placeholder` flag in `profile.ts`):

- [ ] Professional email address
- [ ] LinkedIn URL
- [ ] Public GitHub profile URL to display (the git remote uses the account `Grim3ntrix` —
      confirm whether that is the profile to showcase)
- [ ] Resume / CV (hosted URL or file)

Still empty, because a placeholder would be a false claim rather than a stand-in:

- [ ] Certifications actually held — name, issuer, and a real verification URL
- [ ] Work experience — employer, job title, and real date ranges
- [ ] Education — institution, credential, and real date range
- [ ] Engineering journey — the dated milestones that show how the developer got here
- [ ] AI / engineering experiments — nothing has been built yet; the AI work is currently
      learning, which `learning.ts` already records
- [ ] Per-project case-study details: role, scope, timeline, stack, verifiable outcomes,
      repository or demo links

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

Both hero actions ("View projects", "Get in touch") are dropped in production today,
because no project is published and no contact link is real. Each appears automatically
once its target has content.

All four candidate projects are `draft` entries in `src/content/projects.ts`, each listing
its own outstanding fields in `missing`. Nothing about them is rendered until the developer
supplies that content. `POS-related work` and
`Memorial Management / inventory-related work` also need confirmed real names.
