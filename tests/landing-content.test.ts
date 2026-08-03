import { describe, expect, it } from "vitest";
import {
  CONTACT_EMAIL,
  FREE_CTA,
  FREE_DOCUMENTS,
  LANDING_CLOSING_CTA,
  LANDING_FAQ,
  LANDING_HERO,
  LANDING_HOW_IT_WORKS,
  LANDING_PROBLEM,
  LANDING_SEO,
  LANDING_SOCIAL_PROOF,
  LANDING_WHO_FOR,
  PAID_CTA,
  PAID_DOCUMENTS,
  PRICING,
  ROUTES,
  SOCIAL_LINKS,
} from "@/content/landing";
import { SITE_NAME, SITE_SIGNATURE } from "@/lib/site";

describe("landing content module", () => {
  it("exposes product signature and primary CTAs", () => {
    expect(LANDING_HERO.productName).toBe(SITE_NAME);
    expect(LANDING_HERO.signature).toBe(SITE_SIGNATURE);
    expect(FREE_CTA.label).toMatch(/try it free/i);
    expect(PAID_CTA.label).toMatch(/\$49/);
    expect(PAID_CTA.label.toLowerCase()).toContain("full system");
  });

  it("routes free and paid CTAs to the correct entry paths", () => {
    expect(FREE_CTA.href).toBe("/free/start");
    expect(PAID_CTA.href).toBe("/signup");
    expect(ROUTES.freeStart).toBe("/free/start");
    expect(ROUTES.signup).toBe("/signup");
    expect(ROUTES.privacy).toBe("/privacy");
    expect(ROUTES.terms).toBe("/terms");
    expect(ROUTES.refund).toBe("/refund");
  });

  it("describes free (3) vs paid (8) document counts and $49 USD list price", () => {
    expect(FREE_DOCUMENTS).toHaveLength(3);
    expect(PAID_DOCUMENTS).toHaveLength(8);
    expect(PRICING.paid.listPriceUsd).toBe(49);
    expect(PRICING.paid.priceLabel).toMatch(/\$49/);
    expect(PRICING.paid.cadence).toMatch(/one-time/i);
    expect(PRICING.free.priceLabel.toLowerCase()).toContain("free");
  });

  it("includes problem points, how-it-works steps, audiences, and FAQ", () => {
    expect(LANDING_PROBLEM.points).toHaveLength(3);
    expect(LANDING_HOW_IT_WORKS.steps).toHaveLength(4);
    expect(LANDING_WHO_FOR.audiences).toHaveLength(3);
    expect(LANDING_FAQ.length).toBeGreaterThanOrEqual(6);
    expect(LANDING_FAQ.length).toBeLessThanOrEqual(8);
  });

  it("provides a contact mailto for the footer", () => {
    expect(CONTACT_EMAIL).toMatch(/@/);
    expect(ROUTES.contactMailto).toMatch(/^mailto:/);
  });

  it("includes founder social proof and testimonial slots", () => {
    expect(LANDING_SOCIAL_PROOF.founder.name.length).toBeGreaterThan(0);
    expect(LANDING_SOCIAL_PROOF.founder.body.length).toBeGreaterThan(40);
    expect(LANDING_SOCIAL_PROOF.testimonials.length).toBeGreaterThanOrEqual(1);
    expect(
      LANDING_SOCIAL_PROOF.testimonials.every((t) => t.quote.length > 0),
    ).toBe(true);
  });

  it("includes closing CTA copy with free and paid entry routes", () => {
    expect(LANDING_CLOSING_CTA.title.length).toBeGreaterThan(0);
    expect(LANDING_CLOSING_CTA.freeCta.href).toBe(ROUTES.freeStart);
    expect(LANDING_CLOSING_CTA.paidCta.href).toBe(ROUTES.signup);
  });

  it("exposes SEO strings and social link templates", () => {
    expect(LANDING_SEO.title).toContain(SITE_NAME);
    expect(LANDING_SEO.description.length).toBeGreaterThan(40);
    expect(LANDING_SEO.openGraph.title.length).toBeGreaterThan(0);
    expect(SOCIAL_LINKS.length).toBeGreaterThanOrEqual(1);
    expect(SOCIAL_LINKS.every((l) => l.label.length > 0)).toBe(true);
  });

  it("includes a refund trust note linked to the refund route", () => {
    expect(PRICING.refundNote.href).toBe(ROUTES.refund);
    expect(PRICING.refundNote.label.toLowerCase()).toContain("refund");
  });
});
