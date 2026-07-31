import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(__dirname, "..");
const schemaPath = resolve(root, "prisma/schema.prisma");

describe("Prisma core schema", () => {
  it("has schema.prisma and a thin Prisma client module", () => {
    expect(existsSync(schemaPath)).toBe(true);
    expect(existsSync(resolve(root, "src/lib/db.ts"))).toBe(true);
  });

  it("defines FreeLead, User, AuthSession, Purchase, and Session models", () => {
    const schema = readFileSync(schemaPath, "utf8");

    for (const model of [
      "FreeLead",
      "User",
      "AuthSession",
      "Purchase",
      "Session",
    ]) {
      expect(schema).toMatch(new RegExp(`model\\s+${model}\\s*\\{`));
    }
  });

  it("keeps Purchase provider-agnostic (not Lemon-only)", () => {
    const schema = readFileSync(schemaPath, "utf8");

    expect(schema).toContain("provider");
    expect(schema).toContain("providerOrderId");
    expect(schema).toContain("currency");
    expect(schema).toMatch(/@@unique\(\[provider,\s*providerOrderId\]\)/);
    expect(schema).not.toContain("lemonSqueezyOrderId");
  });

  it("includes User.country for payment routing and FreeLead conversion", () => {
    const schema = readFileSync(schemaPath, "utf8");

    expect(schema).toMatch(/model User[\s\S]*?country\s+String\?/);
    expect(schema).toContain("convertedToUserId");
  });

  it(
    "passes prisma validate",
    () => {
      const prismaBin = resolve(root, "node_modules/.bin/prisma");
      const output = execFileSync(
        prismaBin,
        ["validate", "--schema", "prisma/schema.prisma"],
        {
          cwd: root,
          encoding: "utf8",
          env: {
            ...process.env,
            DATABASE_URL:
              process.env.DATABASE_URL ??
              "postgresql://postgres:postgres@localhost:5432/brand_system_builder",
          },
        },
      );

      expect(output.toLowerCase()).toMatch(/valid/);
    },
    30_000,
  );

  it("ships an initial migration with SQL", () => {
    const migrationsDir = resolve(root, "prisma/migrations");
    expect(existsSync(migrationsDir)).toBe(true);

    const hasSql = readdirSync(migrationsDir).some((name) => {
      const dir = resolve(migrationsDir, name);
      return (
        statSync(dir).isDirectory() &&
        existsSync(resolve(dir, "migration.sql"))
      );
    });

    expect(hasSql).toBe(true);
  });
});
