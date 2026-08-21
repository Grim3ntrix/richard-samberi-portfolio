# Phase 3 — Design System

## Objective

Create the visual foundation for a modern, human-designed developer portfolio.

## Prerequisites

- Phase 2 has been manually reviewed and committed.
- Read `CLAUDE.md`.
- Read `.claude/project-context.md`.
- Inspect the existing content architecture.
- Do not read future phase files.

## Design Direction

The portfolio must feel like a real software engineer's professional site, not an AI-generated template.

Prefer:

- strong typography
- editorial/product-design influence
- generous whitespace
- restrained color
- subtle borders
- intentional spacing
- clear hierarchy
- responsive layouts
- subtle motion only where useful

Avoid:

- excessive gradients
- glowing text
- excessive glassmorphism
- random blobs
- particle backgrounds
- generic AI imagery
- excessive rounded cards
- meaningless statistics
- fake dashboards
- excessive shadows
- over-animation
- huge empty hero typography without information

## Tasks

Establish:

- typography scale
- spacing scale
- layout primitives
- color tokens
- border/radius conventions
- focus states
- responsive breakpoints
- motion conventions
- reusable UI primitives where justified

Ensure the system supports light/dark behavior only if there is a genuine design reason. Do not add dark mode merely because portfolios commonly have it.

Use accessible contrast and visible focus states.

## Component Strategy

Create only foundational components that will actually be reused.

Do not create dozens of abstractions before they are needed.

## Acceptance Criteria

- Visual system is coherent.
- Typography hierarchy is established.
- Responsive behavior is planned.
- Accessibility fundamentals are included.
- Design avoids generic AI-generated aesthetics.
- Components remain simple and maintainable.

## Review Gate

STOP.

Provide a design-system summary and identify any decisions that need developer approval.

Do not proceed to Phase 4.

Recommended commit message:

`feat: establish portfolio design system`
