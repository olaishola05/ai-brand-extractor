/**
 * Locked product design tokens (Brand System Builder UI — not user brand systems).
 * Source of truth: `resources/design/brand-system-builder.md`
 */

export const COLOR_TOKENS = {
  primary: "#392467",
  navy: "#0F172A",
  white: "#FFFFFF",
  surface: "#F7F7F9",
  muted: "#64748B",
  border: "#E2E8F0",
  success: "#16A34A",
  danger: "#DC2626",
} as const;

export type ColorToken = keyof typeof COLOR_TOKENS;

export const FONT_TOKENS = {
  /** Display / landing headlines */
  display: "Fraunces",
  /** UI, body, interview, review */
  sans: "Plus Jakarta Sans",
} as const;

/** Recommended type scale starting points (CSS size strings). */
export const TYPE_SCALE = {
  display: "3.5rem", // ~56px — hero
  h1: "2.25rem", // 36px
  h2: "1.625rem", // 26px
  h3: "1.1875rem", // 19px
  body: "16px",
  small: "14px",
  caption: "12px",
} as const;
