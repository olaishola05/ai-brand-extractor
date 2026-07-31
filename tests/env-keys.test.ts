import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { REQUIRED_ENV_KEYS } from "@/lib/env-keys";

const root = resolve(__dirname, "..");
const envExamplePath = resolve(root, ".env.example");

describe(".env.example matrix", () => {
  it("exists at the repository root", () => {
    expect(existsSync(envExamplePath)).toBe(true);
  });

  it("documents every required env key name (no secret values asserted)", () => {
    const contents = readFileSync(envExamplePath, "utf8");

    for (const key of REQUIRED_ENV_KEYS) {
      expect(
        contents.includes(key),
        `Expected .env.example to document ${key}`,
      ).toBe(true);
    }
  });

  it("includes Lemon + Paystack dual-provider and NGN price keys", () => {
    const contents = readFileSync(envExamplePath, "utf8");

    expect(contents).toContain("LEMON_SQUEEZY_WEBHOOK_SECRET");
    expect(contents).toContain("PAYSTACK_WEBHOOK_SECRET");
    expect(contents).toContain("PAYSTACK_PRICE_FULL_NGN");
    expect(contents).toContain("PAYSTACK_PRICE_REFRESH_NGN");
    expect(contents).toContain("DATABASE_URL");
    expect(contents).toContain("FREE_TOKEN_SECRET");
  });

  it("does not ship a docker-compose requirement for local Postgres", () => {
    expect(existsSync(resolve(root, "docker-compose.yml"))).toBe(false);
  });
});
