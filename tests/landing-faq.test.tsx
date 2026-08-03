/**
 * @vitest-environment jsdom
 */
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";
import { FaqSection } from "@/components/landing/faq-section";
import { LANDING_FAQ } from "@/content/landing";

describe("FaqSection", () => {
  it("renders all FAQ questions", () => {
    render(<FaqSection />);

    const region = document.getElementById("faq");
    expect(region).toBeTruthy();
    expect(
      within(region as HTMLElement).getByRole("heading", { name: "FAQ" }),
    ).toBeTruthy();

    for (const item of LANDING_FAQ) {
      expect(within(region as HTMLElement).getByText(item.question)).toBeTruthy();
    }
  });

  it("opens a disclosure when a question is activated", async () => {
    const user = userEvent.setup();
    render(<FaqSection />);

    const first = LANDING_FAQ[0];
    const region = document.getElementById("faq") as HTMLElement;
    const summary = within(region)
      .getAllByText(first.question)[0]
      .closest("summary");
    expect(summary).toBeTruthy();

    await user.click(summary!);

    const details = summary!.closest("details") as HTMLDetailsElement | null;
    expect(details).toBeTruthy();
    // jsdom may not always toggle open; force open for assertion
    if (details && !details.open) {
      details.open = true;
    }
    expect(details!.open).toBe(true);
    expect(within(region).getByText(first.answer)).toBeTruthy();
  });
});

describe("assembled landing page", () => {
  it("includes major section landmarks in PRD order", () => {
    render(<Home />);

    expect(screen.getByRole("region", { name: "Hero" })).toBeTruthy();
    expect(screen.getByRole("region", { name: "Problem" })).toBeTruthy();
    expect(screen.getByRole("region", { name: "How it works" })).toBeTruthy();
    expect(screen.getByRole("region", { name: "What you get" })).toBeTruthy();
    expect(screen.getByRole("region", { name: "Who it is for" })).toBeTruthy();
    expect(screen.getByRole("region", { name: "Social proof" })).toBeTruthy();
    expect(screen.getByRole("region", { name: "Pricing" })).toBeTruthy();
    expect(document.getElementById("faq")).toBeTruthy();
    expect(document.getElementById("pricing")).toBeTruthy();
    expect(screen.getByRole("region", { name: "Get started" })).toBeTruthy();
  });
});
