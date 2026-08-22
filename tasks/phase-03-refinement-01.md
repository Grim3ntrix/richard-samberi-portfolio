# Phase 3 Refinement 01 — Portfolio Visual Direction

## Status

Phase 3 was implemented and has passed its technical verification checks.

However, the visual direction requires refinement before Phase 3 can be accepted.

This is a Phase 3 refinement.

Do NOT proceed to Phase 4.

---

## Problem

The current design foundation is technically strong but visually feels too much like a developer-tooling, coding-agent, or Claude Code landing page.

The implementation is not literally bad. The concern is that it is overly stylized and technically expressive for a personal developer portfolio.

The design system currently places too much emphasis on:

- editorial typography
- serif headings
- monospace metadata
- design-system terminology
- technical visual treatment
- dark-mode presentation
- decorative hairlines
- highly explicit tokenization
- developer-tool aesthetics

These decisions make the site feel more like a sophisticated design-system or developer-product landing page than a personal portfolio.

The goal is to retain the engineering quality while making the visual language feel more natural, personal, professional, and recruiter-friendly.

---

# Design Goal

The portfolio should feel like:

> A professional software engineer built this site to present real work.

It should NOT feel like:

> A UI designer created a developer portfolio template.

And it should NOT feel like:

> An AI-generated "modern developer portfolio" template.

---

# Desired Visual Character

Target the following qualities:

- modern
- clean
- professional
- technically credible
- understated
- personal
- confident without being flashy
- recruiter-friendly
- readable
- visually distinctive through composition rather than decoration

The design should have personality, but that personality should come from the content, project presentation, typography hierarchy, and layout rather than excessive visual effects.

---

# Typography

Re-evaluate the current three-font system.

Do not keep Newsreader + Inter + JetBrains Mono merely because it is technically interesting.

Prefer a simpler typography system.

A maximum of two primary typefaces is preferred.

Consider whether a modern sans-serif should be used for both headings and body, with a monospace face used only where genuinely useful.

The typography should feel like a professional software engineer's website rather than an editorial magazine or developer-tool landing page.

Do not use serif typography merely to make the portfolio appear sophisticated.

---

# Monospace Usage

Reduce monospace usage.

Monospace should be reserved for genuinely technical content such as:

- code
- commands
- technical identifiers
- repository metadata where appropriate

Do not use monospace extensively for:

- dates
- ordinary section labels
- every technical fact
- decorative metadata

The portfolio should remain human-readable rather than visually resembling an IDE.

---

# Color

Re-evaluate the current accent color.

The accent should support the portfolio rather than define it.

Avoid:

- excessive blue branding
- neon accents
- gradients
- glowing effects
- highly saturated colors

A restrained accent is preferred.

Do not add additional accent colors simply for visual variety.

---

# Dark Mode

Do not treat dark mode as a required portfolio feature.

Evaluate whether it genuinely improves the portfolio.

If the dark scheme makes the site feel more like a developer-tool product, prefer a strong light-first design.

If dark mode is retained, it should remain extremely restrained and must not introduce a separate visual identity.

Do not add a theme toggle.

---

# Layout Direction

The layout should be the primary source of visual personality.

Prefer:

- strong content hierarchy
- intentional whitespace
- asymmetric composition where useful
- clear project storytelling
- strong alignment
- restrained cards
- sections that feel connected
- clear transitions between content areas

Avoid turning every piece of information into a card.

Avoid excessive rounded containers.

Avoid excessive borders.

Avoid dashboard-like layouts.

---

# Animation

Keep animation extremely subtle.

No:

- animated hero backgrounds
- scroll-triggered spectacle
- floating objects
- particle systems
- constant motion
- unnecessary hover animations

Motion should communicate interaction or state.

---

# Portfolio Identity

The design should leave room for the following to become the visual focus later:

- ItrackRepair
- project screenshots
- technical case studies
- engineering decisions
- experience
- real professional history
- AI experiments

The design system should support these things rather than compete with them.

---

# Design-System Restraint

Do not optimize the design system for theoretical completeness.

The goal is not to demonstrate how sophisticated the CSS architecture can be.

The goal is to create a small set of reliable design primitives that make the actual portfolio better.

Keep only tokens/components that have a practical purpose.

Do not create abstractions merely because they are possible.

---

# Important Principle

The portfolio should not look like it was generated from a prompt describing:

> "Create a modern futuristic developer portfolio."

Avoid recognizable AI-portfolio patterns.

Specifically avoid:

- giant gradient hero text
- glowing borders
- excessive glassmorphism
- random geometric decorations
- excessive pill-shaped tags
- floating cards
- meaningless statistics
- "AI-powered" badges
- generic terminal graphics
- fake activity charts
- excessive code snippets
- oversized technical labels

---

# What Must Remain

Do not remove the engineering quality already established in Phase 3.

Preserve where useful:

- Tailwind CSS 4
- centralized design tokens
- accessible focus states
- responsive typography
- reduced-motion support
- contrast verification
- semantic foundations
- minimal dependencies
- static-first architecture

The refinement is primarily about visual direction and appropriate restraint, not abandoning good engineering practices.

---

# Do Not

Do not:

- build the homepage
- build the hero
- create project cards
- implement Phase 4
- add new UI libraries
- add animation libraries
- add new dependencies merely for styling
- create a styleguide route
- redesign the entire application architecture
- change the content architecture
- fabricate personal information

---

# Acceptance Criteria

Phase 3 should be considered visually ready only when:

- the design no longer resembles a Claude Code/developer-tool landing page
- typography feels natural for a personal developer portfolio
- monospace is used sparingly
- visual hierarchy comes primarily from layout and typography
- the design is modern without being trendy for its own sake
- the design feels professional without being corporate
- the design has personality without becoming theatrical
- project content will be able to become the visual focus
- the system remains technically accessible and maintainable
- no unnecessary dependencies were introduced

---

# Review Gate

STOP after this refinement.

Do not proceed to Phase 4.

Report:

1. What visual decisions were changed.
2. Which existing design decisions were intentionally retained.
3. Which decisions were removed and why.
4. How the revised direction differs from the previous developer-tool aesthetic.
5. Any remaining subjective design decisions requiring approval.
6. Verification results.

The developer will manually review the result.

Do not commit automatically.

---

## Recommended Commit

If approved:

`refactor: refine portfolio visual direction`