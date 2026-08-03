/**
 * @vitest-environment jsdom
 */
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ClosingCtaSection } from "@/components/landing/closing-cta-section";
import { FREE_CTA, LANDING_CLOSING_CTA, PAID_CTA, ROUTES } from "@/content/landing";

describe("ClosingCtaSection", () => {
  it("renders dual CTAs with correct entry routes", () => {
    render(<ClosingCtaSection />);

    expect(
      screen.getByRole("region", { name: /get started/i }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: LANDING_CLOSING_CTA.title,
      }),
    ).toBeTruthy();

    expect(screen.getByRole("link", { name: FREE_CTA.label })).toHaveAttribute(
      "href",
      ROUTES.freeStart,
    );
    expect(screen.getByRole("link", { name: PAID_CTA.label })).toHaveAttribute(
      "href",
      ROUTES.signup,
    );
  });
});
