/**
 * @vitest-environment jsdom
 */
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroSection } from "@/components/landing/hero-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { ProblemSection } from "@/components/landing/problem-section";
import {
  FREE_CTA,
  LANDING_HOW_IT_WORKS,
  LANDING_PROBLEM,
  PAID_CTA,
} from "@/content/landing";
import { SITE_SIGNATURE } from "@/lib/site";

describe("early landing sections", () => {
  it("renders hero with signature and dual CTAs to free and paid entry", () => {
    render(<HeroSection />);

    const region = screen.getByRole("region", { name: /hero/i });
    expect(within(region).getByRole("heading", { level: 1 })).toHaveTextContent(
      SITE_SIGNATURE,
    );

    const free = within(region).getByRole("link", { name: FREE_CTA.label });
    const paid = within(region).getByRole("link", { name: PAID_CTA.label });
    expect(free).toHaveAttribute("href", "/free/start");
    expect(paid).toHaveAttribute("href", "/signup");
    expect(within(region).getByText(/product preview/i)).toBeTruthy();
  });

  it("renders three problem points", () => {
    render(<ProblemSection />);

    const region = screen.getByRole("region", { name: /problem/i });
    expect(
      within(region).getByRole("heading", { name: LANDING_PROBLEM.title }),
    ).toBeTruthy();

    for (const point of LANDING_PROBLEM.points) {
      expect(within(region).getByText(point.title)).toBeTruthy();
    }
  });

  it("renders four how-it-works steps", () => {
    render(<HowItWorksSection />);

    const region = screen.getByRole("region", { name: /how it works/i });
    expect(
      within(region).getByRole("heading", {
        name: LANDING_HOW_IT_WORKS.title,
      }),
    ).toBeTruthy();

    for (const step of LANDING_HOW_IT_WORKS.steps) {
      expect(within(region).getByText(step.title)).toBeTruthy();
    }
  });
});
