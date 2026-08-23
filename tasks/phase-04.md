# Phase 4 — Core Portfolio Composition

## Objective

Build the first complete portfolio experience using the approved Phase 2 content architecture and Phase 3 design system.

The goal is to make the portfolio fully visible and realistically evaluable before all final content, screenshots, credentials, repositories, and project case studies are available.

Phase 4 is the **composition and skeleton-content phase**. The portfolio should look and behave like a real professional developer portfolio while using clearly identified development/sample content where real information is not yet available.

The developer must be able to visually evaluate hierarchy, section order, content density, project presentation, experience presentation, certification presentation, recruiter discoverability, responsive behavior, spacing, typography, visual balance, and overall professional impression.

Do not wait for all final personal content before rendering the complete structure.

---

## Prerequisites

Before implementation:

1. Phase 2 has been manually reviewed and accepted.
2. Any Phase 2 refinement has been manually reviewed and accepted.
3. Phase 3 has been manually reviewed and accepted.
4. Any Phase 3 refinement has been manually reviewed and accepted.
5. Read `CLAUDE.md`.
6. Read `.claude/project-context.md`.
7. Read `tasks/phase-02.md` and any completed Phase 2 refinement task.
8. Read `tasks/phase-03.md` and any completed Phase 3 refinement task.
9. Inspect the current application structure and existing components.
10. Do not read or implement Phase 5 or later phases.

Preserve existing architectural decisions unless a concrete issue requires a change.

---

# Core Principle

The portfolio must not become a web version of the resume.

A resume primarily answers who the developer is and what experience they have. The portfolio should additionally answer what they have built, how they approach engineering problems, what technologies they have actually used, what decisions they have made, what evidence can be inspected, and how they can be contacted.

Phase 4 establishes the visual and structural foundation for those answers.

---

# Required Portfolio Structure

Build a complete responsive portfolio experience containing:

1. Navigation
2. Hero
3. About
4. Featured / Selected Projects
5. Technical Skills
6. Engineering Journey / Experience
7. Education
8. Certifications & Professional Credentials
9. Resume / Recruiter Access
10. Contact
11. Footer

Prioritize:

1. Professional identity
2. Projects
3. Engineering experience
4. Technical capabilities
5. Contact / recruiter access

The page should feel intentional rather than like a collection of resume sections.

---

# 1. Navigation

Create a simple, responsive navigation system with access to the most important areas, such as Work / Projects, About, Experience, Skills, and Contact.

Resume access should remain prominent where appropriate.

Do not overcrowd the navigation, create a complex mega-menu, or add unnecessary client-side navigation behavior.

---

# 2. Hero

The first viewport should quickly communicate:

- who the developer is
- professional positioning
- what the developer builds
- strongest relevant technologies or domain
- primary action

Provide obvious access to appropriate recruiter actions such as:

- View Projects
- Resume
- GitHub
- LinkedIn
- Email

Use specific and credible language. Avoid generic phrases such as "Passionate developer transforming ideas into digital experiences."

Do not claim seniority, expertise, impact, scale, revenue, or achievements that are not supported.

The hero should feel confident without being promotional.

---

# 3. About

Create a concise professional introduction communicating professional background, development focus, engineering interests, current direction, and relevant technical context.

Do not simply duplicate the resume summary.

Use supported personal information from the project context and current content architecture.

---

# 4. Featured / Selected Projects

Projects should be one of the strongest visual and informational areas of the portfolio.

Render representative project entries even when final project media or detailed case-study information is unavailable.

## ItrackRepair

Represent this as an ongoing personal SaaS / software development project.

Supported technologies:

- Laravel
- PHP
- React
- Inertia.js
- Tailwind CSS
- MySQL

Supported areas include repair workflow, inventory, customers, payments, refunds, reporting, testing, RESTful/backend engineering, database design, debugging, refactoring, and performance optimization.

Do not invent customers, revenue, users, business clients, production scale, performance percentages, or commercial success.

## RFID School Attendance

Represent this as a Laravel-based RFID attendance system.

Supported concepts include RFID hardware integration, geolocation verification, authentication, role-based access control, reporting, MySQL, backend logic, and third-party integrations.

Do not invent unsupported metrics or production usage.

## Memorial Management & Inventory System

Represent the internship project accurately.

The developer contributed to enhancement and maintenance of an existing Laravel-based Memorial Management & Inventory System through assigned enhancements, defect fixes, business logic updates, inventory workflow improvements, and testing before deployment.

Do not imply independent ownership of the entire system.

## POS-related Work

If sufficient evidence is not available for a detailed project description, create a minimal development/sample entry. Do not invent customers, sales figures, production deployment, business results, or unsupported features.

The project architecture should allow detailed information to be added later.

---

# Project Card Requirements

Project cards should communicate engineering value rather than simply listing technologies.

Where supported, cards may contain:

- project title
- short description
- project type
- status
- technologies
- role
- year/date
- project image
- case-study link
- repository link
- demo link

Do not force every field to appear visually. The card should remain readable and should not become a miniature case study.

Detailed technical storytelling belongs to Phase 5.

---

# Project Placeholder Media

Final screenshots and project media may not yet be available. The portfolio must still render the intended project composition.

Use clearly temporary development placeholder images where necessary. During development, `https://placehold.co/` may be used to evaluate image proportions, card composition, responsive behavior, spacing, and visual hierarchy.

However:

- do not depend on placeholder services for the final production portfolio
- do not create fake screenshots that could be mistaken for actual application screenshots
- do not invent project UI
- make placeholder media easy to replace through the content layer
- use meaningful alt text that identifies temporary media appropriately

Before production deployment, placeholders must be replaced or intentionally removed.

---

# 5. Technical Skills

Present technical capabilities in a way that supports the projects.

Use sensible categories such as:

### Backend

- PHP
- Laravel

### Frontend

- React
- Inertia.js
- Tailwind CSS
- Vite
- Alpine.js

### Database

- MySQL

### Engineering

- REST APIs
- OOP
- MVC
- Git / GitHub
- Testing

Additional categories may be added when supported by the content architecture.

Do not use artificial proficiency percentages or displays such as `Laravel — 95%`.

Projects and experience should demonstrate skills rather than arbitrary numerical ratings. Skills should support the portfolio rather than dominate it.

---

# 6. Engineering Journey / Experience

Create a professional experience section that clearly distinguishes different types of experience.

## Junior Website Developer (Intern)

**FIRST LE MARKE, RESOURCES, INC.**  
Sogod, Southern Leyte  
January 2024 – May 2024

Contributed to the enhancement and maintenance of an existing Laravel-based Memorial Management & Inventory System by implementing assigned enhancements, fixing application defects, updating business logic, improving inventory workflows, and testing changes before deployment.

Present this clearly as an internship. Do not represent it as independent ownership of the system.

## Junior Website Developer (Contract)

**SLSU-Student**  
Sogod, Southern Leyte  
September 2024 – November 2024

Developed a Laravel-based RFID Attendance System integrating RFID hardware, geolocation verification, authentication, role-based access control, reporting, and MySQL-backed application logic.

Do not invent unsupported client information or project metrics.

## Independent PHP Developer

**iRichSam Software Development Services**  
June 2026 – Present

Ongoing development of a full-stack Repair & Inventory Management System / SaaS project using Laravel, PHP, React, Inertia.js, Tailwind CSS, and MySQL.

Supported implementation areas include repair workflows, inventory, customer management, payments, refunds, reporting, RESTful API design, database normalization, testing, debugging, refactoring, and performance optimization.

Present this as an ongoing personal/software development project. Do not invent external clients or commercial metrics.

---

# 7. Education

Create a dedicated education structure.

The current portfolio should be able to display:

**Bachelor of Science in Information Technology**  
Major in Programming  
Graduated 2024

Use the actual institution name only when it is available in the content source.

Do not invent honors, awards, GPA, academic rankings, organizations, or achievements.

The visual structure should support adding additional educational details later.

---

# 8. Certifications & Professional Credentials

Create a dedicated credential section capable of displaying multiple entries. The content architecture must support an arbitrary number of credentials rather than being limited to two or three.

The current portfolio is expected to support:

1. OJT / Internship Certificate — 600-hour OJT
2. MIC-P
3. Scrum Fundamentals Certified — upcoming

## Credential Types

Support at least:

- earned certification
- internship/OJT certificate
- professional credential
- upcoming/in-progress certification

Each credential should support:

- title
- issuing organization
- credential type
- issue date
- expiration date when applicable
- credential ID when applicable
- credential URL when applicable
- certificate image
- description
- status

Possible statuses:

- earned
- in-progress
- upcoming

## Current Credential Data

### OJT / Internship Certificate

Represent the 600-hour OJT certificate as an earned professional/experience credential.

The exact certificate title, issuing organization, date, credential ID, and other metadata must come from information supplied by the developer. Do not invent missing values.

### MIC-P

Represent MIC-P as an earned credential only using information supplied by the developer.

Do not expand or reinterpret the acronym without confirmation. Do not invent the issuing organization, credential ID, date, or credential URL.

### Scrum Fundamentals Certified

This certification is planned/upcoming. It must NOT be presented as already earned.

If displayed during development, clearly identify it as Upcoming, In Progress, or Planned. Use placeholder/sample metadata only where necessary to evaluate the visual layout.

When actually obtained, its status and metadata can be updated through the content layer.

## Credential Media

The UI should support certificate images.

When real certificate images are unavailable, use clearly identified development placeholders solely to evaluate image dimensions, card proportions, responsive behavior, and visual hierarchy.

Do not create fake certificate artwork that could be mistaken for a real credential.

Real certificate images should be replaceable through the content layer without changing the component implementation.

## Presentation

Certifications should support portfolio credibility without becoming more visually prominent than actual engineering projects.

Projects and professional experience remain the primary evidence of engineering capability.

Avoid certification walls, excessive badges, fake verification icons, arbitrary certification scores, inflated credential counts, and decorative credential statistics.

---

# 9. Resume / Recruiter Access

Make recruiter-oriented resources easy to find.

Support:

- Resume
- GitHub
- LinkedIn
- Email

Where available, provide clear actions such as View Resume, Download Resume, GitHub, LinkedIn, and Email.

Do not invent URLs.

If a real URL is unavailable, omit the production link or use clearly development-only placeholder content that cannot be mistaken for a real destination.

Do not ship `example.invalid` or similar placeholder URLs in production.

---

# 10. Contact

Create a proper contact section.

The content architecture must support:

- email
- phone/contact number
- location
- GitHub
- LinkedIn
- resume

The phone number does not need to be displayed in the hero.

The contact section should make professional communication straightforward.

A backend contact form is NOT required. Prefer simple static contact methods at this stage.

Do not add an email service, database, contact API, authentication, or server actions unless specifically required by the existing architecture.

---

# 11. Footer

Create a concise professional footer.

It may contain:

- name
- professional title
- GitHub
- LinkedIn
- email
- resume
- copyright/year

Do not duplicate every navigation item unnecessarily. Keep the footer visually restrained.

---

# Placeholder Content Policy

Representative development/sample content is explicitly allowed during Phase 4 so the developer can evaluate the complete layout before all final content is available.

Allowed:

- temporary project descriptions
- clearly marked sample certification entries
- temporary project images
- temporary resume metadata
- temporary UI copy used to evaluate layout

Not allowed:

- fake employers
- fake clients
- fake certifications presented as real
- fake credentials
- fake GitHub repositories
- fake LinkedIn profiles
- fake testimonials
- fake revenue
- fake user counts
- fake performance metrics
- fake business results
- fake awards
- fake achievements

Do not make sample data visually indistinguishable from verified personal information where that could cause accidental publication.

The content architecture should make replacement of sample data straightforward.

---

# Content / Presentation Separation

Do not hardcode portfolio content throughout components when the existing architecture already provides structured content data.

Prefer:

```text
content data
    ↓
typed model
    ↓
presentation components
```

rather than:

```text
component
    ↓
hardcoded personal content
```

The Phase 2 content architecture remains the source of truth.

Replacing personal information later should primarily require content-layer changes rather than rewriting presentation components.

---

# Responsive UX

Treat mobile as a first-class experience.

Verify the portfolio at mobile, tablet, and desktop sizes.

Pay particular attention to navigation, hero layout, CTA placement, project cards, project images, experience layout, certification cards, skill groups, contact section, and footer.

Do not simply shrink the desktop layout. Content order and hierarchy should remain sensible on smaller screens.

---

# Accessibility

Verify:

- semantic HTML
- correct heading hierarchy
- keyboard navigation
- visible focus states
- accessible links/buttons
- meaningful image alt text
- sufficient color contrast
- reduced-motion behavior
- appropriate landmark structure
- logical reading order

Do not sacrifice accessibility for visual effects.

---

# Visual Direction

Use the approved Phase 3 design system. Do not introduce a new design language during Phase 4.

The portfolio should feel modern, professional, clean, personal, technically credible, understated, confident, and recruiter-friendly.

Avoid making the site resemble:

- a Claude Code landing page
- an AI coding-agent website
- an IDE
- a developer dashboard
- a generic AI-generated developer portfolio
- a design-system showcase

Avoid excessive gradients, glowing effects, glassmorphism, terminal decoration, fake statistics, excessive pills, excessive rounded cards, unnecessary animation, decorative code blocks, and meaningless technical labels.

The content should be the visual focus.

---

# Animation

Keep animation restrained.

Use motion only when it communicates interaction, state, navigation, or feedback.

Do not add animated hero backgrounds, particle effects, scroll-triggered spectacle, floating decorative objects, or excessive hover animations.

Respect the reduced-motion foundation from Phase 3.

---

# Scope

This phase includes:

- navigation
- hero
- about
- selected/featured projects
- project cards
- technical skills
- engineering experience
- education
- certifications
- resume access
- recruiter links
- contact
- footer
- responsive composition
- representative placeholder/sample content
- temporary placeholder project media where required

This phase does NOT include:

- detailed project case-study pages
- deep project narratives
- AI functionality
- AI API integration
- AI experiment implementation
- CMS
- database
- authentication
- backend APIs
- analytics
- advanced SEO
- deployment

Those belong to later phases.

---

# Do Not

Do not:

- implement Phase 5
- implement AI features
- create detailed case studies
- add a CMS
- add a database
- add authentication
- invent personal information
- invent achievements
- invent project metrics
- invent employers
- invent certifications
- invent project repositories
- invent demo URLs
- add unnecessary dependencies
- add unnecessary animation
- rewrite unrelated architecture
- replace the approved Phase 3 design system without justification

---

# Acceptance Criteria

Phase 4 is complete when the portfolio is visually inspectable as a complete product.

A recruiter should be able to quickly determine:

- who the developer is
- what the developer does
- what they have built
- what technologies they use
- where they gained experience
- where to find their resume
- how to contact them
- where to find GitHub and LinkedIn

The developer should be able to visually evaluate:

- hero hierarchy
- section order
- project presentation
- project image proportions
- experience layout
- certification layout
- skills presentation
- CTA placement
- content density
- responsive behavior
- overall visual balance

The portfolio should not require final content to judge the overall layout.

Replacing placeholder content with real information should primarily require content-layer changes rather than rewriting components.

No fabricated personal claims should be present.

---

# Verification

Before stopping, run the project's appropriate verification commands.

At minimum, where available:

```text
npm run lint
npm run typecheck
npm run build
```

Also verify:

- responsive layout
- keyboard navigation
- visible focus states
- placeholder rendering
- missing-link behavior
- production behavior

Pay particular attention to ensuring development/sample content cannot accidentally appear as real production personal information.

---

# Review Gate

STOP.

Do not proceed to Phase 5.

Perform a self-review and provide an implementation report containing:

1. Final section order.
2. Components created or modified.
3. Content sources used.
4. Real personal information used.
5. Development/sample content added.
6. Placeholder images used.
7. Placeholder links or omitted links.
8. Responsive behavior verified.
9. Accessibility verification.
10. Lint/typecheck/build results.
11. Any known issues.
12. Design decisions requiring developer approval.
13. Any content that should be replaced before production.
14. Confirmation that Phase 5 was not started.

The developer will manually review the implementation and visually inspect the portfolio.

Do not commit automatically.

The developer decides whether Phase 4 is accepted.

---

# Recommended Commit

If the developer approves the phase:

`feat: build core portfolio experience`
