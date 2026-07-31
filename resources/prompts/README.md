# AI prompts

Versioned prompts for Brand System Builder. Implement loaders in interview/generation phases.

## Required files (Phase 1 stubs present)

| File | Purpose | Status |
| --- | --- | --- |
| `interview-strategist.md` | System behaviour for guided interview | Stub |
| `voice-detection.md` | Extract patterns from writing samples (paid) | Stub |
| `document-generation.md` | System prompt for markdown doc generation | Stub |
| `brand-boundaries.md` | Shared rules: no em dashes, no placeholders, specific not generic | Stub |

Flesh out content before Phase 5–7. Temperature defaults (from PRD): interview `0.7`, generation `0.4`. Model: `claude-sonnet-4-6`.

## Anti-leak

Prompts must instruct the model to load **skeleton** templates under `resources/templates/` only — never `resources/templates/examples/`.
