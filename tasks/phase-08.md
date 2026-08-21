# Phase 8 — SEO / Accessibility / Performance

## Objective

Perform the production-readiness pass for discoverability, accessibility, and performance.

## Prerequisites

- Phase 7 has been manually reviewed and committed.
- Read `CLAUDE.md`.
- Inspect the complete application.
- Do not read future phase files.

## SEO

Implement and verify appropriate:

- page title
- meta description
- canonical URL strategy
- Open Graph metadata
- favicon
- sitemap
- robots configuration
- structured metadata where useful

Do not keyword-stuff.

## Accessibility

Verify:

- semantic landmarks
- heading hierarchy
- keyboard navigation
- visible focus
- contrast
- form labels
- accessible interactive controls
- alt text
- reduced-motion behavior

Use automated checks where practical, but also manually inspect important flows.

## Performance

Optimize:

- images
- font loading
- JavaScript
- server/client boundaries
- unnecessary dependencies
- rendering strategy

Avoid turning static content into client-rendered content without a reason.

## Verification

Run:

- production build
- lint
- type checking
- appropriate accessibility checks
- appropriate performance audit

Record important findings.

## Acceptance Criteria

- No critical accessibility issue remains.
- Metadata is coherent.
- Production build succeeds.
- Obvious performance problems are addressed.
- No unnecessary client-side code was introduced.

## Review Gate

STOP.

Present the audit results and remaining limitations.

Developer reviews before deployment.

Recommended commit message:

`perf: optimize portfolio for production`
