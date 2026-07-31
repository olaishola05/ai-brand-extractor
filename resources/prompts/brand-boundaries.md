# Brand generation boundaries (shared rules)

**Status:** Placeholder — refine before Phase 5–7.  
Shared by interview and document generation prompts.

## Hard rules

1. **No em dashes** (the character `—`). Use commas, periods, or hyphens.
2. **No placeholders** like `[your name]`, `TODO`, `TBD`, or lorem ipsum in user-facing docs.
3. **Specific over generic** — ground claims in what the user said; do not invent credentials, metrics, or client names.
4. **No sycophancy** — warm and direct; do not flatter empty answers; ask for depth instead.
5. **No dark patterns** in any product copy you help draft.
6. **One user’s brand only** — never blend in another brand’s story, palette, or positioning.

## Template source of truth

- Generation templates: `resources/templates/` (root skeleton files only)
- **Forbidden for generation:** `resources/templates/examples/**`

## Product vs user brand

- App chrome/voice: `resources/copy/voice.md`
- User brand system: only from this session’s interview + skeletons
