# Phase 6 — AI Experiment

## Objective

Add one small, genuine AI integration that demonstrates understanding of modern AI application workflow without pretending that existing projects are AI products.

## Prerequisites

- Phase 5 has been manually reviewed and committed.
- Read `CLAUDE.md`.
- Read `.claude/project-context.md`.
- Inspect current architecture.
- Do not read future phase files.

## Product Direction

Prefer a small feature such as:

### Project Intelligence / Technical Q&A

Allow a visitor to ask questions about a selected portfolio project using a curated project knowledge base.

Alternative if technically simpler:

### Project Summary Assistant

Given structured project information, generate:

- concise summary
- technical highlights
- engineering challenges
- suggested explanation for a technical audience

Choose ONE feature.

Do not build a general-purpose chatbot.

## Architecture

Prefer:

UI → server/API boundary → AI service/provider → structured result → UI

Never expose model API keys to the browser.

Keep provider-specific logic isolated.

Use structured output where supported.

Implement:

- validation
- loading state
- error state
- retry where appropriate
- empty state
- graceful provider failure

Use sanitized/public portfolio information only.

## Security

- Never commit API keys.
- Never expose secrets client-side.
- Use environment variables.
- Do not send private project data to an AI provider.
- Add basic abuse/rate protection appropriate to the deployment model if publicly exposed.

## Honesty

Clearly label the feature as experimental/prototype if it is not production software.

Do not claim that ItrackRepair itself is AI-powered unless that is true.

## Acceptance Criteria

- One useful AI workflow works end-to-end.
- API credentials remain server-side.
- AI provider logic is isolated.
- Failure states are handled.
- The feature is clearly presented as experimentation.
- Architecture remains understandable.

## Review Gate

STOP.

The developer must manually test the AI feature and review security/configuration before proceeding.

Recommended commit message:

`feat: add portfolio AI experiment`
