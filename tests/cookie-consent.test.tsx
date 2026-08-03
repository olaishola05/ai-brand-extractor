/**
 * @vitest-environment jsdom
 */
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CookieConsent } from "@/components/marketing/cookie-consent";
import {
  __resetAnalyticsForTests,
  CONSENT_STORAGE_KEY,
  getAnalyticsConsent,
  initAnalyticsIfAllowed,
  setAnalyticsConsent,
} from "@/lib/analytics";

describe("analytics consent helpers", () => {
  beforeEach(() => {
    window.localStorage.clear();
    __resetAnalyticsForTests();
    vi.restoreAllMocks();
  });

  it("returns null when no preference is stored", () => {
    expect(getAnalyticsConsent()).toBeNull();
  });

  it("stores accept and decline distinctly", () => {
    setAnalyticsConsent("accepted");
    expect(getAnalyticsConsent()).toBe("accepted");
    expect(window.localStorage.getItem(CONSENT_STORAGE_KEY)).toBe("accepted");

    setAnalyticsConsent("declined");
    expect(getAnalyticsConsent()).toBe("declined");
    expect(window.localStorage.getItem(CONSENT_STORAGE_KEY)).toBe("declined");
  });

  it("only initializes analytics after accept", () => {
    const init = vi.fn();
    expect(initAnalyticsIfAllowed({ init })).toBe(false);
    expect(init).not.toHaveBeenCalled();

    setAnalyticsConsent("declined");
    expect(initAnalyticsIfAllowed({ init })).toBe(false);
    expect(init).not.toHaveBeenCalled();

    setAnalyticsConsent("accepted");
    expect(initAnalyticsIfAllowed({ init })).toBe(true);
    expect(init).toHaveBeenCalledTimes(1);
  });
});

describe("CookieConsent banner", () => {
  beforeEach(() => {
    window.localStorage.clear();
    __resetAnalyticsForTests();
  });

  it("shows the banner when no preference exists", async () => {
    render(<CookieConsent />);
    expect(
      await screen.findByRole("dialog", { name: "Cookie consent" }),
    ).toBeTruthy();
  });

  it("hides after accept and stores accepted", async () => {
    const user = userEvent.setup();
    render(<CookieConsent />);

    await user.click(
      await screen.findByRole("button", { name: "Accept analytics" }),
    );

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: "Cookie consent" }),
      ).toBeNull();
    });
    expect(getAnalyticsConsent()).toBe("accepted");
  });

  it("hides after decline and does not mark accepted", async () => {
    const user = userEvent.setup();
    render(<CookieConsent />);

    await user.click(
      await screen.findByRole("button", { name: "Decline analytics" }),
    );

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: "Cookie consent" }),
      ).toBeNull();
    });
    expect(getAnalyticsConsent()).toBe("declined");
  });

  it("does not show when a preference already exists", async () => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, "declined");
    render(<CookieConsent />);

    await act(async () => {
      await Promise.resolve();
    });

    expect(
      screen.queryByRole("dialog", { name: "Cookie consent" }),
    ).toBeNull();
  });
});
