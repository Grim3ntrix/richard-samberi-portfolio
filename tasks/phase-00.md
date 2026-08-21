# Portfolio — Phase 0

## Repository Foundation, Documentation & Claude Code Memory

You are initializing an existing GitHub repository for a personal developer portfolio.

The repository has already been:

* created on GitHub
* cloned locally
* opened in the development environment

This phase is ONLY for establishing the repository foundation, project documentation, and efficient Claude Code memory.

**Do not build the portfolio application yet.**

---

# 1. Current Repository State

Assume the repository is currently an intentionally minimal/empty project.

Before making changes:

1. Inspect the current directory.
2. Check `git status`.
3. Check whether any files already exist.
4. Do not delete or overwrite existing user files without understanding them.
5. Do not initialize another Git repository.
6. Do not create a second project inside this repository.

The GitHub repository is already the source-control origin.

---

# 2. Phase 0 Scope

This phase should create ONLY the following foundation:

```text
portfolio/
├── .claude/
│   └── project-context.md
├── .gitignore
├── CLAUDE.md
└── README.md
```

Do not create:

* Next.js application files
* React components
* pages
* layouts
* Tailwind configuration
* API routes
* AI functionality
* database
* authentication
* deployment configuration
* unnecessary configuration files

Do not install npm packages during this phase.

---

# 3. Create CLAUDE.md

Create a concise root-level `CLAUDE.md`.

Its purpose is to provide durable instructions for Claude Code working in this repository.

Include:

## Project

This repository will contain a personal developer portfolio.

## Current Phase

```text
Phase 0 — Repository Foundation
```

## Primary Goal

Build a modern, professional, recruiter-friendly portfolio that demonstrates:

* real software engineering experience
* practical web development
* technical depth
* project case studies
* engineering decision-making
* continuous learning
* early AI engineering experimentation

## Positioning

The portfolio should represent me honestly as an:

**Associate Software Engineer / Web Developer**

Do not exaggerate seniority or experience.

## Development Principles

* Prefer simple architecture.
* Avoid unnecessary dependencies.
* Avoid premature abstraction.
* Prefer maintainability over cleverness.
* Use evidence from the repository before making claims.
* Do not fabricate personal or professional information.
* Do not implement features merely because they are trendy.
* Follow accessibility, performance, SEO, and responsive-design best practices.

## Agent Efficiency

Claude Code should:

* inspect only relevant files
* avoid unnecessary recursive repository scans
* avoid repeatedly reading unchanged files
* use project documentation as durable context
* make focused changes
* avoid unnecessary dependencies
* avoid generated/dependency directories

Generated directories that should normally be ignored include:

```text
node_modules/
.next/
dist/
build/
coverage/
```

Do not inspect these unless explicitly required.

## Phase Discipline

Only implement the current phase.

Do not automatically continue to Phase 1 after completing Phase 0.

At the end of a phase:

1. verify the work
2. summarize changes
3. identify remaining work
4. recommend a conventional commit message
5. stop

---

# 4. Create .claude/project-context.md

Create:

```text
.claude/project-context.md
```

This is the durable project context file.

Keep it concise.

Include:

## Portfolio Purpose

A professional personal portfolio intended for real job applications and recruiter review.

The site should communicate:

* who I am
* what I build
* technologies I genuinely use
* meaningful projects
* engineering depth
* current learning direction
* how to contact/find me

## Developer Background

Known technical background includes:

### Backend

* PHP
* Laravel

### Frontend

* React
* Inertia.js
* Tailwind CSS
* Vite
* Alpine.js where relevant

### Database

* MySQL

### Engineering

* REST APIs
* OOP
* MVC
* Git/GitHub
* testing
* software engineering practices

These are background technologies.

Do not assume all of them must be used to build the portfolio.

## Important Projects

Potential portfolio projects include:

* ItrackRepair
* RFID School Attendance
* POS-related work
* Memorial Management / Inventory-related work
* other legitimate projects discovered during later repository/content review

Only present claims that can be supported by actual project evidence or information explicitly provided by the developer.

## AI Direction

The developer is beginning to explore:

* AI-assisted software development
* AI coding agents
* practical AI application development
* AI API integration
* AI workflow design

The portfolio may eventually include a small genuine AI experiment.

Do not claim existing projects are AI-powered unless they actually are.

## Portfolio Technology Direction

The portfolio is expected to be a modern static-first web application.

The likely stack will be evaluated during Phase 1 rather than assumed blindly.

Potential direction:

* Next.js
* React
* TypeScript
* Tailwind CSS

Do not install or configure this during Phase 0.

## Deployment Direction

The intended production hosting direction is a free static/edge hosting platform such as Cloudflare Pages.

This should be validated during the deployment phase.

Do not configure deployment during Phase 0.

---

# 5. Personal Information Rules

The portfolio must never fabricate personal information.

Do not invent:

* email address
* GitHub URL
* LinkedIn URL
* resume URL
* personal domain
* profile image
* employer
* client
* job title
* salary
* project metrics
* user counts
* revenue
* awards
* certifications
* testimonials
* production claims
* business outcomes

If required information is unavailable:

1. use a clearly identifiable placeholder where appropriate
2. record it as missing information
3. ask for the information when it becomes necessary

Do not silently guess.

---

# 6. Create README.md

Create a professional but concise `README.md`.

The README is for developers visiting the GitHub repository, not the portfolio's recruiter-facing website.

It should contain:

## Title

The portfolio project name.

Use a clean repository title such as:

**Richard Samberi — Developer Portfolio**

## Overview

Explain that this repository contains my personal developer portfolio.

Mention that it will showcase:

* software engineering projects
* technical case studies
* professional background
* skills
* AI engineering experimentation

Do not make exaggerated claims.

## Planned Stack

At this stage, clearly mark the frontend stack as planned rather than already implemented.

For example:

```text
Planned:
- Next.js
- React
- TypeScript
- Tailwind CSS
```

Do not claim these technologies are currently implemented until they actually are.

## Project Structure

Document only the structure that actually exists.

For the current phase:

```text
.claude/
CLAUDE.md
README.md
.gitignore
```

Do not document future directories as though they already exist.

## Development

State that the application setup will be introduced in Phase 1.

Do not provide commands that do not work yet.

## Development Phases

Briefly document the planned progression:

```text
Phase 0 — Repository foundation
Phase 1 — Application scaffold
Phase 2 — Content architecture
Phase 3 — Design system
Phase 4 — Core portfolio
Phase 5 — Project case studies
Phase 6 — AI experiment
Phase 7 — UX/recruiter review
Phase 8 — SEO/accessibility/performance
Phase 9 — Deployment
```

Mark Phase 0 as the current phase.

## Status

Use:

```text
Status: Phase 0 — Repository Foundation
```

---

# 7. Create .gitignore

Create a minimal `.gitignore` appropriate for the planned Next.js/Node.js application.

Include appropriate entries for:

```text
node_modules/
.next/
out/
dist/
build/
coverage/
.env
.env.local
.env.*.local
```

Also include common OS/editor artifacts where appropriate.

Do not create an excessively broad `.gitignore`.

---

# 8. Repository Safety

Do not:

* change Git remotes
* create another `.git` directory
* modify GitHub settings
* create branches unless explicitly requested
* install dependencies
* run a framework generator
* create application code

The only purpose of this phase is repository foundation.

---

# 9. Documentation Quality Review

Before finishing, review all created documentation.

Check for:

* contradictions
* fabricated information
* stale assumptions
* unnecessary instructions
* duplicated information
* excessive verbosity
* instructions that could increase Claude Code token consumption
* future implementation details incorrectly presented as current facts

Keep the documentation compact.

The documentation exists to reduce future reasoning/context cost, not to become a second specification system.

---

# 10. Final Verification

Run appropriate lightweight checks such as:

```bash
git status
```

Verify that:

```text
CLAUDE.md
README.md
.gitignore
.claude/project-context.md
```

exist and contain the intended information.

There should be no application dependencies installed.

There should be no Next.js application code yet.

---

# 11. Git Commit

Do NOT commit automatically unless explicitly requested.

After verification, report:

### Files created

List each file.

### Important decisions

Briefly explain the purpose of the documentation structure.

### Missing information

List personal information that will eventually be needed, such as:

* professional email
* LinkedIn URL
* GitHub URL
* resume
* preferred portfolio domain

Do not invent any of these.

### Next phase

Recommend:

**Phase 1 — Minimal Next.js Application Scaffold**

### Recommended conventional commit

```text
chore: initialize portfolio repository
```

Stop after Phase 0.

Do not proceed to Phase 1 automatically.
