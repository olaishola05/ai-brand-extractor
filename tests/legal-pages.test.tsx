/**
 * @vitest-environment jsdom
 */
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LegalPage } from "@/components/legal/legal-page";
import { getLegalDoc, LEGAL_DOCS } from "@/content/legal";
import { ROUTES } from "@/content/landing";

describe("legal content", () => {
  it("defines privacy, terms, and refund draft docs", () => {
    expect(LEGAL_DOCS.privacy.status).toBe("draft");
    expect(LEGAL_DOCS.terms.status).toBe("draft");
    expect(LEGAL_DOCS.refund.status).toBe("draft");
    expect(getLegalDoc("privacy").title).toMatch(/privacy/i);
    expect(getLegalDoc("terms").title).toMatch(/terms/i);
    expect(getLegalDoc("refund").title).toMatch(/refund/i);
  });
});

describe("LegalPage shell", () => {
  it.each([
    ["privacy", "Privacy policy"],
    ["terms", "Terms of service"],
    ["refund", "Refund policy"],
  ] as const)("renders %s title and draft notice", (slug, title) => {
    const doc = getLegalDoc(slug);
    const { unmount } = render(<LegalPage doc={doc} />);

    expect(
      screen.getByRole("heading", { level: 1, name: title }),
    ).toBeTruthy();
    expect(screen.getByText(/working draft/i)).toBeTruthy();
    expect(screen.getByRole("link", { name: /home/i })).toHaveAttribute(
      "href",
      ROUTES.home,
    );
    expect(screen.getByText("Draft")).toBeTruthy();
    unmount();
  });
});
