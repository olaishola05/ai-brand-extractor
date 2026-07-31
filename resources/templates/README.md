# Brand document templates

**Generation uses the skeleton files in this folder only.**  
They define section structure and fill instructions. They must not contain any real person's brand story.

## Anti-leak rule

| Location | Role | Safe for multi-user generation? |
| --- | --- | --- |
| `*.md` in this folder (root) | Structure-only templates | **Yes** — use these in production |
| `examples/founder-brand-system/` | Private filled reference (founder's own system) | **No** — never load into user generation prompts |

Generation prompts must load **root templates + this user's interview**, never the examples folder.

## Template inventory

| File | Tier | Type |
| --- | --- | --- |
| `brand-foundation.md` | Free + Paid | Skeleton |
| `brand-voice-tone.md` | Free + Paid | Skeleton |
| `brand-assets.md` | Paid | Skeleton |
| `platform-strategy.md` | Paid | Skeleton |
| `content-pillars.md` | Paid | Skeleton |
| `content-production-capacity.md` | Paid | Skeleton |
| `workflow-and-tools.md` | Paid | Skeleton |
| `feedback-and-improvement.md` | Paid | Skeleton (generic structure; refine later if needed) |
| `brand-system-summary.md` | Free + Paid (PDF) | Skeleton / outline |

## Notes

- Each skeleton includes a **GENERATION RULES** block for the AI; that block should be stripped from the final user-facing file.
- Free tier generates foundation + voice-tone + shortened summary.
- Paid tier generates all eight long-form docs + full summary PDF.
