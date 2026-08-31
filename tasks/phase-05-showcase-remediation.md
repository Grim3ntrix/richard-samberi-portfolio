# Phase 5 Remediation — Project Showcase Refinement

## Objective

Refine the Phase 5 project case-study presentation into a concise, recruiter-oriented **project showcase**.

The existing Phase 5 implementation has already been completed, reviewed, and committed. Do not treat this remediation as a replacement for Phase 5 or as a new portfolio phase.

The purpose of this task is to improve the presentation and information hierarchy so the portfolio communicates project value quickly without requiring recruiters to read a long technical case study.

The existing technical depth should remain available in the repository and content architecture where appropriate, but the public-facing portfolio should prioritize:

1. Role
2. Problem
3. Output
4. Engineering highlights
5. Outcome / current status
6. Strong visuals

The portfolio should function as a **first impression**, not as a technical dissertation.

---

## Prerequisites

Before making changes:

1. Read `CLAUDE.md`.
2. Read `.claude/project-context.md`.
3. Read `tasks/phase-05.md`.
4. Inspect the current Phase 5 implementation.
5. Inspect the current `src/content/projects.ts`.
6. Inspect the existing project route and project-card implementation.
7. Inspect the Phase 3 design system and Phase 4 portfolio composition.
8. Review the current ItrackRepair showcase/case-study implementation.
9. Do not read or implement Phase 6 or any later phase.
10. Do not undo the completed Phase 5 commit.

---

# Core Direction

The current ItrackRepair presentation is technically strong but too long for the primary portfolio experience.

Refine it from:

> **Case Study**

toward:

> **Project Showcase**

The showcase should communicate the project's value within approximately 20–60 seconds of scanning while still rewarding deeper reading.

Do not simply delete technical content.

Instead:

* compress repetitive prose
* strengthen visual hierarchy
* surface important information earlier
* prioritize the user's role
* prioritize what was actually built
* surface engineering challenges selectively
* communicate the current outcome honestly
* make the page visually driven
* preserve technically meaningful details where they add credibility

The final result should feel like a professional software-engineering portfolio project page, not a blog article.

---

# Recruiter-First Information Hierarchy

The project page should allow a recruiter to answer these questions quickly:

### 1. What is this?

What does the project do?

### 2. What was your role?

What did you personally design, build, influence, or maintain?

### 3. What problem does it address?

What real operational or product problem motivated the work?

### 4. What did you actually build?

Show the product through screenshots, interface sections, workflows, or other appropriate visual material.

### 5. What makes the work technically meaningful?

Surface only the strongest engineering highlights.

### 6. What was the outcome?

State what is actually true today.

Do not invent users, revenue, adoption, performance percentages, customer counts, uptime, or business metrics.

---

# Showcase Structure

Prefer a structure approximately like:

```text
Project identity
    ↓
Short summary
    ↓
Role / contribution
    ↓
Visual output
    ↓
Problem
    ↓
What I built
    ↓
Key engineering highlights
    ↓
Outcome / current status
    ↓
Technology stack
```

The exact implementation may differ if the existing design system provides a better composition.

Do not force every section to exist if it does not contribute meaningful information.

---

# ItrackRepair Showcase

ItrackRepair is the primary showcase and should receive the deepest visual treatment.

The current repository-supported facts may be used.

Important verified themes include:

* repair-shop management
* general repair-shop positioning rather than a phone-only system
* repair lifecycle
* inventory management
* payment and refund workflows
* warranty handling
* cost resolution
* inventory recovery and loss
* technician liability
* financial calculations
* modular monolith architecture
* service-owned business rules
* derived financial state
* transaction safety
* row locking
* idempotent payment handling
* PHPUnit testing
* MySQL
* Laravel
* React
* Inertia
* Tailwind
* solo development
* ongoing development

Do not expose repository-private URLs.

Do not claim production deployment.

Do not claim users, shops served, revenue, uptime, or business impact metrics that are not verified.

---

# Role

Make the developer's contribution immediately visible.

The showcase should clearly communicate that the project was developed as a solo effort, including areas such as:

* architecture
* backend development
* frontend development
* database design
* domain modeling
* testing
* debugging
* refactoring
* performance work

Do not make this sound inflated or corporate.

Use direct, credible language.

---

# Problem

Reduce the existing Problem section to approximately 1–2 concise paragraphs.

Focus on the strongest problem:

Repair operations can create financial discrepancies when inventory consumption, refunds, losses, recovery, and actual job profitability are disconnected.

Use the existing repository-supported facts.

Avoid lengthy explanations of every possible failure mode.

Do not use generic startup language.

---

# Output

The output should become one of the strongest parts of the showcase.

Prioritize actual visual evidence over prose.

The page should provide a clear place for:

* primary project screenshot
* additional screenshots where available
* workflow views
* before/after comparisons where real material exists
* relevant interface states

Continue using the existing development placeholder mechanism where real screenshots are not yet available.

Placeholder media must remain clearly identifiable during development and must not leak into production.

Do not fabricate screenshots of features that do not exist.

Do not use generated UI mockups as if they were actual application screenshots.

---

# Engineering Highlights

Instead of reproducing the entire existing case study, select approximately 3–5 of the strongest engineering stories.

Prioritize areas such as:

### Financial domain

Money calculations and derived financial state have defined ownership rather than being independently calculated across controllers/components.

### Inventory integrity

Consumed inventory is explicitly resolved through recovery, loss, or manual resolution rather than silently disappearing after a refund.

### Transaction safety

Technician liability payments use row locking, validation, overpayment protection, and idempotency handling.

### Domain architecture

The application uses a modular monolith with explicit module boundaries and service-owned business rules.

### Testing

The financial domain and related workflows are covered by dedicated PHPUnit tests against MySQL.

Do not turn these into lengthy essays.

Each highlight should be understandable in a few seconds.

---

# Technical Depth

Technical depth should remain available but should no longer dominate the initial reading experience.

Use progressive disclosure where practical.

For example:

```text
Engineering highlight
Short explanation

[Optional deeper detail]
```

or an equivalent visual pattern supported by the existing design system.

Do not introduce complicated interactive components merely to hide text.

Do not add unnecessary JavaScript.

Do not add a new UI framework or component library.

---

# Outcome

The project is currently:

* actively developed
* not deployed in production
* without publicly claimed users or shops served

Therefore the showcase must not manufacture business metrics.

Use an honest outcome such as:

> An actively developed repair-management system connecting repair operations, inventory, payments, refunds, recovery, warranty, and financial workflows in one application.

The wording may be refined for the design, but the underlying claim must remain truthful.

Engineering outcomes are acceptable where supported, such as:

* centralized financial calculations
* explicit inventory recovery workflow
* protected payment transactions
* derived payment status
* modular domain boundaries
* dedicated automated test coverage

---

# Case Study Content

The existing long-form content is not automatically useless.

Treat it as source material.

Preserve technically valuable information in the content architecture where it is useful for:

* future expansion
* technical review
* documentation
* potential deeper project views

However, do not force all existing paragraphs onto the primary showcase page.

If the existing route architecture supports a deeper technical section without harming the main showcase experience, it may remain available.

Do not create unnecessary routes solely to preserve text.

---

# Visual Direction

The showcase should be:

* professional
* restrained
* visually clear
* typography-led
* screenshot-focused
* easy to scan
* responsive
* consistent with the approved Phase 3 design system

Avoid:

* AI-generated portfolio aesthetics
* Claude Code / IDE visual language
* developer dashboards
* generic SaaS landing-page patterns
* excessive gradients
* excessive animations
* oversized decorative statistics
* fake metrics
* artificial skill percentages
* walls of text
* unnecessary cards for every paragraph
* excessive pills/badges
* visual effects that compete with the project itself

The project interface should be the visual subject.

---

# Content Rules

Do not fabricate:

* metrics
* users
* customers
* employers
* clients
* revenue
* business results
* deployment status
* public repositories
* URLs
* screenshots
* certifications
* achievements

Do not alter verified technical facts merely to make the project sound more impressive.

If a fact is uncertain, omit it or leave it as an explicit placeholder.

---

# Placeholder Rules

Development placeholders are allowed where real portfolio material is not yet available.

Examples include:

* project screenshots
* repository URL
* demo URL
* contact information where still unavailable

Placeholders must:

1. Be clearly identifiable as development-only.
2. Be easy to replace through the content architecture.
3. Never appear as fabricated production information.
4. Never leak into production builds.

Continue using the existing placeholder safety mechanism rather than creating another one.

---

# Responsive UX

The showcase must work well at:

* mobile
* tablet
* desktop

Do not simply stack the desktop page vertically.

Review:

* screenshot proportions
* typography
* section spacing
* navigation
* long headings
* metadata
* links
* touch targets
* content order

Mobile should preserve the intended information hierarchy.

---

# Accessibility

Verify:

* semantic HTML
* correct heading hierarchy
* keyboard navigation
* visible focus states
* accessible links/buttons
* meaningful image alt text
* reduced-motion behavior
* sufficient contrast

Do not sacrifice accessibility for visual presentation.

---

# Scope

This remediation is limited to the project showcase presentation.

Allowed:

* refining project content presentation
* shortening/restructuring project prose
* modifying project page composition
* improving project visual hierarchy
* improving screenshot/media presentation
* refining project cards where necessary to support the showcase
* preserving or simplifying existing case-study infrastructure
* improving content fields if required by the showcase model

Not allowed:

* Phase 6 AI functionality
* AI experiments
* CMS
* database
* authentication changes
* new product functionality
* unrelated portfolio redesign
* rewriting the Phase 3 design system
* unnecessary dependencies
* fabricated content

---

# Acceptance Criteria

The remediation is complete when:

* The ItrackRepair page can be understood quickly by a recruiter.
* The first portion of the page communicates what the project is and the developer's role.
* Visual output receives stronger emphasis than long-form prose.
* The problem is understandable within a few sentences.
* The strongest engineering work is visible without requiring the entire page to be read.
* The page communicates honest project status.
* No fabricated metrics or achievements exist.
* Existing technical facts remain accurate.
* Development placeholders cannot leak into production.
* The page remains responsive.
* Accessibility remains intact.
* The showcase is consistent with the approved Phase 3 design system.
* No unnecessary dependencies are introduced.
* Existing Phase 5 functionality is not unnecessarily destroyed.

---

# Verification

Run the appropriate project checks, including where applicable:

```text
npm run lint
npm run typecheck
npm run build
npm run check:contrast
```

Also verify:

* project route generation
* ItrackRepair showcase rendering
* production placeholder stripping
* no private repository URL leakage
* no fabricated production claims
* keyboard navigation
* responsive layout
* image accessibility
* no broken project links

Inspect the generated production output where appropriate.

---

# Review Gate

STOP after implementation and verification.

Do not begin Phase 6.

Do not commit.

Present:

1. What changed.
2. How the showcase differs from the previous case-study presentation.
3. What content was retained.
4. What content was compressed or removed from the primary presentation.
5. What visual/media improvements were made.
6. What placeholders remain.
7. Verification results.
8. Known issues.
9. Decisions requiring manual approval.
10. Confirmation that Phase 6 was not started.

The developer will perform the final visual review and commit manually.

## Recommended commit message

```text
refactor: refine project case study into recruiter showcase
```
