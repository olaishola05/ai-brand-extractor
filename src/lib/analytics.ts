/**
 * Consent-gated analytics stub (PostHog).
 * Real PostHog SDK wiring can replace `defaultPostHogInit` later; funnel events in Phase 10.
 */

export const CONSENT_STORAGE_KEY = "bsb_analytics_consent";

export type AnalyticsConsent = "accepted" | "declined";

export function getAnalyticsConsent(): AnalyticsConsent | null {
  if (typeof window === "undefined") return null;
  const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  if (value === "accepted" || value === "declined") return value;
  return null;
}

export function setAnalyticsConsent(value: AnalyticsConsent): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
}

type InitOptions = {
  /** Injected for tests; defaults to env-gated PostHog stub. */
  init?: () => void;
};

let analyticsInitialized = false;

/**
 * Call only after explicit accept (or on load when consent already accepted).
 * @returns true if init ran
 */
export function initAnalyticsIfAllowed(options: InitOptions = {}): boolean {
  if (getAnalyticsConsent() !== "accepted") {
    return false;
  }
  if (analyticsInitialized) {
    return true;
  }

  const init = options.init ?? defaultPostHogInit;
  init();
  analyticsInitialized = true;
  return true;
}

/** Reset init flag (tests only). */
export function __resetAnalyticsForTests(): void {
  analyticsInitialized = false;
}

/**
 * Stub: logs in development when keys exist. Swap for posthog-js when ready.
 */
function defaultPostHogInit(): void {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

  if (!key) {
    if (process.env.NODE_ENV === "development") {
      // eslint-disable-next-line no-console
      console.info(
        "[analytics] Consent granted; PostHog key not set — skip load.",
      );
    }
    return;
  }

  if (process.env.NODE_ENV === "development") {
    // eslint-disable-next-line no-console
    console.info("[analytics] Would init PostHog", { host: host ?? "(default)" });
  }

  // Future: posthog.init(key, { api_host: host, ... })
  void key;
  void host;
}
