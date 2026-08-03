/**
 * @vitest-environment jsdom
 */
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PricingSection } from "@/components/landing/pricing-section";
import { WhatYouGetSection } from "@/components/landing/what-you-get-section";
import { WhoForSection } from "@/components/landing/who-for-section";
import {
  FREE_CTA,
  LANDING_WHAT_YOU_GET,
  LANDING_WHO_FOR,
  PAID_CTA,
  PRICING,
} from "@/content/landing";

describe("mid landing sections", () => {
  it("shows free 3 docs vs paid 8 docs", () => {
    render(<WhatYouGetSection />);

    const region = screen.getByRole("region", { name: /what you get/i });
    expect(
      within(region).getByRole("heading", { name: LANDING_WHAT_YOU_GET.title }),
    ).toBeTruthy();
    expect(within(region).getByText(/3 documents/i)).toBeTruthy();
    expect(within(region).getByText(/8 documents/i)).toBeTruthy();
    expect(LANDING_WHAT_YOU_GET.free.documents).toHaveLength(3);
    expect(LANDING_WHAT_YOU_GET.paid.documents).toHaveLength(8);
  });

  it("lists three audience types", () => {
    render(<WhoForSection />);

    const region = screen.getByRole("region", { name: /who it is for/i });
    for (const audience of LANDING_WHO_FOR.audiences) {
      expect(within(region).getByText(audience.title)).toBeTruthy();
    }
  });

  it("links refund trust note to the refund route", () => {
    render(<PricingSection />);
    expect(
      screen.getByRole("link", { name: PRICING.refundNote.label }),
    ).toHaveAttribute("href", PRICING.refundNote.href);
  });

  it("shows free vs $49 side by side with paid CTA to signup", () => {
    render(<PricingSection />);

    const region = screen.getByRole("region", { name: /pricing/i });
    // name + priceLabel both say "Free"
    expect(
      within(region).getAllByText(PRICING.free.priceLabel).length,
    ).toBeGreaterThanOrEqual(1);
    expect(within(region).getByText(PRICING.paid.priceLabel)).toBeTruthy();
    expect(within(region).getByText(/one-time/i)).toBeTruthy();

    const freeLink = within(region).getByRole("link", { name: FREE_CTA.label });
    const paidLink = within(region).getByRole("link", { name: PAID_CTA.label });
    expect(freeLink).toHaveAttribute("href", "/free/start");
    expect(paidLink).toHaveAttribute("href", "/signup");
  });
});
