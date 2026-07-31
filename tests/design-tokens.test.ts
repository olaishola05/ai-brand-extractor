import { describe, expect, it } from "vitest";
import {
  COLOR_TOKENS,
  FONT_TOKENS,
  TYPE_SCALE,
} from "@/lib/design-tokens";

describe("design tokens", () => {
  it("matches locked brand colors from the design system", () => {
    expect(COLOR_TOKENS.primary).toBe("#392467");
    expect(COLOR_TOKENS.navy).toBe("#0F172A");
    expect(COLOR_TOKENS.white).toBe("#FFFFFF");
    expect(COLOR_TOKENS.surface).toBe("#F7F7F9");
    expect(COLOR_TOKENS.muted).toBe("#64748B");
    expect(COLOR_TOKENS.border).toBe("#E2E8F0");
    expect(COLOR_TOKENS.success).toBe("#16A34A");
    expect(COLOR_TOKENS.danger).toBe("#DC2626");
  });

  it("uses Fraunces for display and Plus Jakarta Sans for UI/body", () => {
    expect(FONT_TOKENS.display).toBe("Fraunces");
    expect(FONT_TOKENS.sans).toBe("Plus Jakarta Sans");
  });

  it("exposes the recommended type scale steps", () => {
    expect(TYPE_SCALE.display).toBeDefined();
    expect(TYPE_SCALE.h1).toBeDefined();
    expect(TYPE_SCALE.body).toBe("16px");
    expect(TYPE_SCALE.small).toBe("14px");
    expect(TYPE_SCALE.caption).toBe("12px");
  });
});
