"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  getAnalyticsConsent,
  initAnalyticsIfAllowed,
  setAnalyticsConsent,
  type AnalyticsConsent,
} from "@/lib/analytics";
import { ROUTES } from "@/content/landing";

type Gate = "loading" | "prompt" | "done";

/**
 * Marketing cookie consent. Analytics load only after Accept.
 */
export function CookieConsent() {
  const [gate, setGate] = useState<Gate>("loading");

  useEffect(() => {
    const existing = getAnalyticsConsent();
    if (existing === "accepted") {
      initAnalyticsIfAllowed();
      setGate("done");
      return;
    }
    if (existing === "declined") {
      setGate("done");
      return;
    }
    setGate("prompt");
  }, []);

  function choose(value: AnalyticsConsent) {
    setAnalyticsConsent(value);
    if (value === "accepted") {
      initAnalyticsIfAllowed();
    }
    setGate("done");
  }

  if (gate !== "prompt") {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie consent"
      aria-describedby="cookie-consent-desc"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white p-4 shadow-lg sm:p-5"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-navy">Cookies and analytics</p>
          <p id="cookie-consent-desc" className="mt-1 text-sm text-muted">
            We use essential storage for the product to work. Optional analytics
            help us improve the session. See our{" "}
            <Link
              href={ROUTES.privacy}
              className="text-primary underline-offset-2 hover:underline"
            >
              privacy policy
            </Link>
            . You can decline analytics and still use the site.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            onClick={() => choose("declined")}
            className="inline-flex h-10 items-center rounded-md border border-border bg-white px-4 text-sm font-medium text-navy hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            Decline analytics
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-medium text-white hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Accept analytics
          </button>
        </div>
      </div>
    </div>
  );
}
