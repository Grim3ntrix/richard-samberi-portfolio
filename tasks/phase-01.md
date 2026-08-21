# Phase 1 — Application Scaffold

## Objective

Create the minimal, production-oriented application foundation for the portfolio.

Do not build the portfolio UI or content yet.

## Prerequisites

- Phase 0 is complete.
- Read `CLAUDE.md`.
- Read `.claude/project-context.md`.
- Do not read future phase files unless explicitly requested.

## Tasks

1. Inspect the current repository and confirm Phase 0 is intact.
2. Establish a minimal Next.js application using the current stable ecosystem and official recommended setup.
3. Use:
   - Next.js
   - React
   - TypeScript
   - Tailwind CSS
   - App Router
   - ESLint
4. Prefer the simplest supported configuration.
5. Do not add a UI component library yet.
6. Do not add animation libraries yet.
7. Do not add state-management libraries.
8. Do not add a database, CMS, authentication, or backend service.
9. Keep the application static-first/server-first.
10. Use client components only when interaction later requires them.
11. Configure sensible scripts for development, linting, type checking, and production build.
12. Verify the application runs locally.
13. Verify linting/type checking/building work.
14. Update `README.md` only where necessary to reflect the now-real stack and development commands.
15. Update the current phase in `CLAUDE.md` from Phase 0 to Phase 1 and record completion only after verification.

## Repository Efficiency

Do not inspect:

- `node_modules/`
- `.next/`
- build output
- coverage output

Do not commit generated dependencies or build artifacts.

Do not add packages unless they have a clear purpose.

## Cloudflare Compatibility

Keep the architecture compatible with a static-first deployment strategy.

Do not add Cloudflare-specific complexity yet.

Do not implement AI/API functionality in this phase.

## Do Not

- create the hero
- create project cards
- create portfolio pages beyond the minimal application shell
- write final personal marketing copy
- invent personal information
- implement the AI experiment
- configure production deployment
- over-engineer the project

## Acceptance Criteria

- Next.js application exists and starts successfully.
- TypeScript works.
- Tailwind CSS works.
- App Router is configured.
- ESLint works.
- Production build succeeds.
- No unnecessary major dependencies were introduced.
- Repository structure remains understandable.
- No fabricated personal information was added.
- Phase 0 documentation remains intact.

## Review Gate

STOP after implementation.

Do not proceed to Phase 2.

Report:

1. What was created.
2. Final dependency choices and why.
3. Application structure.
4. Commands verified.
5. Any warnings or limitations.
6. Anything that should be reviewed before proceeding.

The developer will manually review the changes and commit them.

Recommended commit message after approval:

`chore: scaffold portfolio application`
