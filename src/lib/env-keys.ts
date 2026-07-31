/**
 * Canonical list of environment variable names the app expects.
 * Used by foundation tests against `.env.example` (no secret values).
 * Wire validation/runtime loading in later phases as features land.
 */
export const REQUIRED_ENV_KEYS = [
  // App
  "NEXT_PUBLIC_APP_URL",

  // Database (local Postgres or any standard host e.g. Neon)
  "DATABASE_URL",

  // BetterAuth (paid accounts)
  "BETTER_AUTH_SECRET",
  "BETTER_AUTH_URL",

  // Free-tier signed resume/download tokens (HMAC/JWT secret)
  "FREE_TOKEN_SECRET",

  // AI
  "ANTHROPIC_API_KEY",

  // Lemon Squeezy (USD MoR)
  "LEMON_SQUEEZY_API_KEY",
  "LEMON_SQUEEZY_WEBHOOK_SECRET",
  "LEMON_SQUEEZY_STORE_ID",
  "LEMON_SQUEEZY_VARIANT_FULL_ID",
  "LEMON_SQUEEZY_VARIANT_REFRESH_ID",

  // Paystack (NGN fixed amounts; dual webhook path)
  "PAYSTACK_SECRET_KEY",
  "PAYSTACK_PUBLIC_KEY",
  "PAYSTACK_WEBHOOK_SECRET",
  "PAYSTACK_PRICE_FULL_NGN",
  "PAYSTACK_PRICE_REFRESH_NGN",

  // Email
  "RESEND_API_KEY",
  "EMAIL_FROM",

  // Storage (Vercel Blob)
  "BLOB_READ_WRITE_TOKEN",

  // Analytics (PostHog)
  "NEXT_PUBLIC_POSTHOG_KEY",
  "NEXT_PUBLIC_POSTHOG_HOST",

  // Errors (Sentry)
  "SENTRY_DSN",
  "NEXT_PUBLIC_SENTRY_DSN",

  // Jobs / support (cron route + minimal admin actions)
  "CRON_SECRET",
  "SUPPORT_ADMIN_SECRET",
] as const;

export type RequiredEnvKey = (typeof REQUIRED_ENV_KEYS)[number];
