/**
 * @vitest-environment jsdom
 */
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";
import { LegalPage } from "@/components/legal/legal-page";
import { MarketingShell } from "@/components/layout/marketing-shell";
import {
  FREE_CTA,
  PAID_CTA,
  ROUTES,
} from "@/content/landing";
import { getLegalDoc } from "@/content/legal";

/**
 * Phase 2 integration contracts: CTA destinations + legal footer + pages.
 * Entry routes (/free/start, /signup) may 404 until later phases — hrefs must still be correct.
 */
describe("landing integration", () => {
  it("wires free and paid CTAs on the landing page to entry routes", () => {
    render(<Home />);

    const freeLinks = screen.getAllByRole("link", { name: FREE_CTA.label });
    const paidLinks = screen.getAllByRole("link", { name: PAID_CTA.label });

    expect(freeLinks.length).toBeGreaterThanOrEqual(1);
    expect(paidLinks.length).toBeGreaterThanOrEqual(1);

    for (const link of freeLinks) {
      expect(link).toHaveAttribute("href", ROUTES.freeStart);
    }
    for (const link of paidLinks) {
      expect(link).toHaveAttribute("href", ROUTES.signup);
    }
  });

  it("exposes pricing anchor target for header nav", () => {
    render(<Home />);
    expect(document.getElementById("pricing")).toBeTruthy();
  });

  it("includes social proof and closing CTA bands", () => {
    render(<Home />);
    expect(screen.getByRole("region", { name: /social proof/i })).toBeTruthy();
    expect(screen.getByRole("region", { name: /get started/i })).toBeTruthy();
    expect(document.getElementById("social-proof")).toBeTruthy();
    expect(document.getElementById("get-started")).toBeTruthy();
  });

  it("footer legal links match privacy, terms, refund, and contact", () => {
    render(
      <MarketingShell>
        <Home />
      </MarketingShell>,
    );

    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByRole("link", { name: /privacy/i })).toHaveAttribute(
      "href",
      ROUTES.privacy,
    );
    expect(within(footer).getByRole("link", { name: /terms/i })).toHaveAttribute(
      "href",
      ROUTES.terms,
    );
    expect(within(footer).getByRole("link", { name: /refund/i })).toHaveAttribute(
      "href",
      ROUTES.refund,
    );
    expect(within(footer).getByRole("link", { name: /contact/i })).toHaveAttribute(
      "href",
      ROUTES.contactMailto,
    );
  });

  it("legal page components cover all three draft policies", () => {
    for (const slug of ["privacy", "terms", "refund"] as const) {
      const doc = getLegalDoc(slug);
      const { unmount } = render(<LegalPage doc={doc} />);
      expect(
        screen.getByRole("heading", { level: 1, name: doc.title }),
      ).toBeTruthy();
      expect(screen.getByText("Draft")).toBeTruthy();
      unmount();
    }
  });

  it("uses responsive layout utilities on key landing bands", () => {
    const { container } = render(<Home />);
    const html = container.innerHTML;
    // Smoke: mobile-first grids and breakpoints present (not a full browser suite)
    expect(html).toMatch(/sm:grid-cols|lg:grid-cols|max-w-5xl|px-6/);
  });
});
