/**
 * @vitest-environment jsdom
 */
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MarketingShell } from "@/components/layout/marketing-shell";
import { LANDING_NAV, ROUTES } from "@/content/landing";
import { SITE_NAME } from "@/lib/site";

describe("MarketingShell", () => {
  it("renders header branding, primary CTAs, and footer legal + contact", () => {
    render(
      <MarketingShell>
        <p>Shell child content</p>
      </MarketingShell>,
    );

    const header = screen.getByRole("banner");
    expect(within(header).getByText(SITE_NAME)).toBeTruthy();
    expect(
      within(header).getByRole("link", { name: LANDING_NAV.pricing.label }),
    ).toHaveAttribute("href", ROUTES.pricingHash);
    expect(
      within(header).getByRole("link", { name: LANDING_NAV.login.label }),
    ).toHaveAttribute("href", ROUTES.login);
    expect(
      within(header).getByRole("link", {
        name: LANDING_NAV.primaryCta.label,
      }),
    ).toHaveAttribute("href", ROUTES.signup);

    const main = screen.getByRole("main");
    expect(within(main).getByText("Shell child content")).toBeTruthy();

    const footer = screen.getByRole("contentinfo");
    expect(
      within(footer).getByRole("link", { name: /privacy/i }),
    ).toHaveAttribute("href", ROUTES.privacy);
    expect(within(footer).getByRole("link", { name: /terms/i })).toHaveAttribute(
      "href",
      ROUTES.terms,
    );
    expect(
      within(footer).getByRole("link", { name: /refund/i }),
    ).toHaveAttribute("href", ROUTES.refund);
    expect(
      within(footer).getByRole("link", { name: /contact/i }),
    ).toHaveAttribute("href", ROUTES.contactMailto);
  });
});
