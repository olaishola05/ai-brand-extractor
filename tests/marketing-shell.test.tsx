/**
 * @vitest-environment jsdom
 */
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MarketingShell } from "@/components/layout/marketing-shell";
import { SITE_NAME } from "@/lib/site";

describe("MarketingShell", () => {
  it("renders header branding, main content, and legal footer links", () => {
    render(
      <MarketingShell>
        <p>Shell child content</p>
      </MarketingShell>,
    );

    const header = screen.getByRole("banner");
    expect(within(header).getByText(SITE_NAME)).toBeTruthy();

    const main = screen.getByRole("main");
    expect(within(main).getByText("Shell child content")).toBeTruthy();

    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByRole("link", { name: /privacy/i })).toHaveAttribute(
      "href",
      "/privacy",
    );
    expect(within(footer).getByRole("link", { name: /terms/i })).toHaveAttribute(
      "href",
      "/terms",
    );
    expect(within(footer).getByRole("link", { name: /refund/i })).toHaveAttribute(
      "href",
      "/refund",
    );
  });
});
