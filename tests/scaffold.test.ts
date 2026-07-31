import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(__dirname, "..");

function readJson(path: string): Record<string, unknown> {
  return JSON.parse(readFileSync(path, "utf8")) as Record<string, unknown>;
}

describe("project scaffold", () => {
  it("exposes package scripts for dev, build, and test", () => {
    const pkgPath = resolve(root, "package.json");
    expect(existsSync(pkgPath)).toBe(true);

    const pkg = readJson(pkgPath);
    const scripts = pkg.scripts as Record<string, string> | undefined;

    expect(scripts).toBeDefined();
    expect(scripts?.dev).toMatch(/next/);
    expect(scripts?.build).toMatch(/next/);
    expect(scripts?.test).toMatch(/vitest/);
  });

  it("depends on Next.js, React, and Vitest", () => {
    const pkg = readJson(resolve(root, "package.json"));
    const deps = {
      ...(pkg.dependencies as Record<string, string> | undefined),
      ...(pkg.devDependencies as Record<string, string> | undefined),
    };

    expect(deps.next).toBeDefined();
    expect(deps.react).toBeDefined();
    expect(deps["react-dom"]).toBeDefined();
    expect(deps.vitest).toBeDefined();
    expect(deps.typescript).toBeDefined();
    expect(deps.tailwindcss).toBeDefined();
  });

  it("keeps the App Router under src/ with @ path alias", () => {
    expect(existsSync(resolve(root, "src/app/page.tsx"))).toBe(true);
    expect(existsSync(resolve(root, "app/page.tsx"))).toBe(false);
    expect(existsSync(resolve(root, "vitest.config.ts"))).toBe(true);
    expect(existsSync(resolve(root, "tsconfig.json"))).toBe(true);

    const tsconfig = readJson(resolve(root, "tsconfig.json"));
    const compilerOptions = tsconfig.compilerOptions as
      | Record<string, unknown>
      | undefined;
    const paths = compilerOptions?.paths as
      | Record<string, string[]>
      | undefined;

    expect(paths?.["@/*"]).toEqual(["./src/*"]);
  });

  it("resolves @/ imports for shared lib code", async () => {
    const { SITE_NAME, SITE_SIGNATURE } = await import("@/lib/site");
    expect(SITE_NAME).toBe("Brand System Builder");
    expect(SITE_SIGNATURE).toMatch(/blank slate/i);
  });
});
