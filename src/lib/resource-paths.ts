/**
 * Paths the product expects under `resources/` before interview/generation phases.
 * Generation must load skeleton templates only — never `examples/`.
 */

export const GENERATION_TEMPLATE_FILES = [
  "brand-foundation.md",
  "brand-voice-tone.md",
  "brand-assets.md",
  "platform-strategy.md",
  "content-pillars.md",
  "content-production-capacity.md",
  "workflow-and-tools.md",
  "feedback-and-improvement.md",
  "brand-system-summary.md",
] as const;

export const PROMPT_FILES = [
  "interview-strategist.md",
  "voice-detection.md",
  "document-generation.md",
  "brand-boundaries.md",
] as const;

/** Relative to repository root. */
export const REQUIRED_RESOURCE_PATHS = [
  "resources/templates/README.md",
  ...GENERATION_TEMPLATE_FILES.map((f) => `resources/templates/${f}`),
  "resources/templates/examples/README.md",
  "resources/prompts/README.md",
  ...PROMPT_FILES.map((f) => `resources/prompts/${f}`),
  "resources/email/README.md",
  "resources/copy/voice.md",
  "resources/design/brand-system-builder.md",
] as const;
