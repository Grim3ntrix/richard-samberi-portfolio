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

Phase 2 — Content Architecture: **complete, plus refinement 01** (`tasks/phase-02-refinement-01.md`),
which closed the content-model gap the review found. Verified: lint, type check, and
production build all pass; both routes still prerender as static; the production HTML
contains no placeholder. **Awaiting manual review at the Review Gate.**

The typed content layer under `src/content/` now covers identity, about, skills, projects
with optional case studies, experience, education, engineering journey, experiments,
certifications, learning, and contact — and the app renders from it. There is no design
system, no deployment configuration, and no confirmed project content yet. Phase 3 must not
be started until the developer signs off on the Review Gate.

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
