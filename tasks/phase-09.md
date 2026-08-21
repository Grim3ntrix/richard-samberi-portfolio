# Phase 9 — Deployment

## Objective

Deploy the portfolio publicly using a free, maintainable hosting setup.

## Prerequisites

- Phase 8 has been manually reviewed and committed.
- Production build works locally.
- No known critical issues remain.
- Read `CLAUDE.md`.
- Inspect the deployment configuration.

## Preferred Hosting

Use Cloudflare Pages or the currently appropriate Cloudflare static/edge hosting workflow for the selected application architecture.

Before making provider-specific changes, verify the current official deployment documentation.

Do not assume old configuration is still correct.

## Deployment Requirements

Configure:

- GitHub integration
- build command
- output/deployment configuration appropriate to the chosen Next.js architecture
- environment variables where needed
- production domain if available

Never commit secrets.

## AI Feature

If the AI experiment requires a server/edge function, ensure:

- API keys are server-side
- environment variables are configured correctly
- public abuse considerations are addressed
- failure behavior works in production

If the chosen AI feature cannot be safely hosted on the free deployment plan, do not force it into an insecure architecture. Document the limitation and recommend the simplest safe alternative.

## Final Verification

Verify:

- production URL works
- HTTPS works
- navigation works
- resume link works
- GitHub link works
- LinkedIn link works
- email link works
- project links work
- AI experiment works or is clearly disabled/documented
- mobile experience works
- metadata is present

## Acceptance Criteria

The portfolio is publicly accessible and usable as a real job-application portfolio.

## Final Review Gate

STOP.

Provide a final deployment report containing:

1. Production URL
2. Hosting architecture
3. Build/deployment configuration
4. Environment variables used, without exposing secrets
5. Final verification results
6. Known limitations
7. Recommended maintenance practices

The developer will perform the final manual review.

Recommended commit message:

`chore: configure portfolio deployment`
