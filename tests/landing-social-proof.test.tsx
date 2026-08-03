/**
 * @vitest-environment jsdom
 */
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SocialProofSection } from "@/components/landing/social-proof-section";
import { LANDING_SOCIAL_PROOF } from "@/content/landing";

describe("SocialProofSection", () => {
  it("renders founder story and social proof heading", () => {
    render(<SocialProofSection />);

    expect(
      screen.getByRole("region", { name: /social proof/i }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: LANDING_SOCIAL_PROOF.title,
      }),
    ).toBeTruthy();
    expect(
      screen.getByText(LANDING_SOCIAL_PROOF.founder.body),
    ).toBeTruthy();
    expect(screen.getByText(LANDING_SOCIAL_PROOF.founder.name)).toBeTruthy();
  });

  it("shows testimonial template slots when none are published", () => {
    render(<SocialProofSection />);

    const slots = screen.getAllByText(/template slot/i);
    expect(slots.length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByText(LANDING_SOCIAL_PROOF.logosEmptyLabel),
    ).toBeTruthy();
  });
});
