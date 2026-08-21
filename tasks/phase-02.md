# Phase 2 — Content Architecture

## Objective

Design the portfolio's content model and information architecture before implementing the visual design.

## Prerequisites

- Phase 1 has been manually reviewed and committed.
- Read `CLAUDE.md`.
- Read `.claude/project-context.md`.
- Inspect the current application structure.
- Do not read future phase files.

## Tasks

Create a maintainable content architecture for:

- professional identity
- about information
- skills
- engineering journey
- selected projects
- project case studies
- contact information
- social links
- resume metadata
- AI experimentation

Prefer local typed data/content over a database or CMS.

Evaluate whether structured TypeScript data, Markdown, or MDX is most appropriate. Choose the simplest option that supports the portfolio well.

Create placeholders for missing personal information rather than inventing it.

Important project candidates include:

- ItrackRepair
- RFID School Attendance
- POS-related work
- Memorial Management / Inventory-related work

Only include claims supported by available evidence.

## Recruiter Information

Ensure the eventual content model supports easy access to:

- resume
- GitHub
- LinkedIn
- email
- project demo
- project repository

Do not fabricate URLs.

## Project Content Model

Project data should be capable of representing:

- title
- short description
- problem/context
- role
- technologies
- engineering challenges
- key decisions
- notable functionality
- testing/reliability
- lessons learned
- repository/demo links
- screenshots/media where available

Do not force every project to contain every field.

## Do Not

- build the final visual design
- create elaborate components
- write exaggerated marketing copy
- invent metrics
- invent employers/clients
- add a CMS
- add a database
- add AI functionality

## Acceptance Criteria

- Content structure is clear and typed where appropriate.
- Personal information has explicit placeholders where missing.
- Project information can support serious technical case studies.
- Content is separated from presentation where practical.
- The structure can scale to several projects without becoming complicated.

## Review Gate

STOP.

Present the proposed content architecture and important decisions.

Do not proceed to Phase 3.

The developer will review and commit manually.

Recommended commit message:

`feat: establish portfolio content architecture`
