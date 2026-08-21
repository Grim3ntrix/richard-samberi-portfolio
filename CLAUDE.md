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

Phase 1 — Application Scaffold: **complete and verified** (lint, type check, and production
build all pass; both routes prerender as static).

The application shell exists. There is no portfolio content, design system, or deployment
configuration yet. Phase 2 — Content Architecture is next, and must not be started
automatically.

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

At the end of a phase: verify the work, summarize the changes, list remaining work, recommend
a conventional commit message, then stop. Commit only when explicitly asked.
