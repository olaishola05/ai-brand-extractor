<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:workflow-rules -->
# Strict Workflow Enforcement (Token-Optimised Edition)

Any AI agent operating in this repository MUST follow the procedures defined in `WORKFLOW.md` with strict boundaries between code generation (AI) and task execution (User).

1. **No Cowboy Coding:** Never write code directly from a PRD or phase document.
2. **Planning Phase:** You MUST use the process in `agents/agent-plan.md` to break a phase plan into concrete, ordered atomic tasks BEFORE starting implementation.
3. **Execution Phase (TDD - Target-Isolated):**
   - Write the failing test file first (Red).
   - Implement the feature file to pass the test (Green).
   - **DO NOT run global test suites or execute `./hooks/pre-commit` inside the agent environment.**
   - Run ONLY the specific test file: `npx vitest run path/to/file.test.ts`
   - Tell the user to run `./hooks/pre-commit` locally before committing.
4. **Quality Gate (Phase 4 - AI Assist Only):**
   - **DO NOT execute `./hooks/phase4` inside the agent environment.**
   - Perform your single-pass review textually: code smells (Clean Code + GoF), senior engineer review, JSDoc for new functions.
   - Once the textual review passes, declare the task complete and stop.
   - **The user will manually handle local linting, local git commits, and the local `./hooks/phase4 --sign-off` on their machine.**
<!-- END:workflow-rules -->

<!-- BEGIN:integration-test-rules -->
# Strict Integration & Routing Rules

1. **Verify Connections, Not Just Units:** If a task implements middleware, layouts, or custom route-gating, you MUST write an integration test that asserts the page-level navigation/redirect behaviour.
2. **No Dead Ends:** Ensure buttons, links, and forms added in new layouts are actually wired to their respective destination routes.
<!-- END:integration-test-rules -->

<!-- BEGIN:context-curation-rules -->
# Context Curation & Token Optimisation

1. **Active State Tracker:** Use the `task.md` file at the root of the project as the single source of truth for the current phase's tasks and progress. Do not scan git history, PR logs, or large markdown plans unless specifically directed.
2. **Curated Reading:** Do not read entire PRD or plan files at the start of a session. Read files lazily on a task-by-task basis.
3. **Proactive Compacting:** Remind the user to run `/compact` immediately after every successful "Green" task transition.
<!-- END:context-curation-rules -->

<!-- BEGIN:design-system-rules -->
# Design System
- For all frontend styling, component sizing, colours, typography, and layouts, consult: `resources/design/brand-system-builder.md`
- Do not use a generic third-party DESIGN.md (e.g. Vercel-only) unless the project design file explicitly extends it.
- Do not invent alternate palettes or fonts; design is locked (purple `#392467`, navy, Fraunces + Plus Jakarta Sans).
<!-- END:design-system-rules -->

<!-- BEGIN:project-context -->
# Project Context (Brand System Builder)

1. **Read first:** `CONTEXT.md` for product snapshot, decisions, and phase status; `task.md` for the active next action.
2. **PRD:** `brand-system-builder-prd-v2.md` — read lazily per task, not the entire file every session.
3. **Current stage:** Plan exists (incl. P0/P1 amendments) at `plans/brand-system-builder.md`. Next: `/agent-plan` for Phase 1 into `task.md`, then implementation.
4. **No cowboy coding:** Never implement features directly from the PRD without a phase plan and atomic tasks.
5. **Content assets:** Generation/interview must use `resources/templates/` and `resources/prompts/` when those phases run. Product UI copy follows `resources/copy/voice.md`.
<!-- END:project-context -->
