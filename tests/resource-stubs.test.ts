import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  GENERATION_TEMPLATE_FILES,
  PROMPT_FILES,
  REQUIRED_RESOURCE_PATHS,
} from "@/lib/resource-paths";

const root = resolve(__dirname, "..");

describe("resource stubs", () => {
  it("has every required resource path on disk", () => {
    for (const relative of REQUIRED_RESOURCE_PATHS) {
      const absolute = resolve(root, relative);
      expect(existsSync(absolute), `Missing: ${relative}`).toBe(true);
    }
  });

  it("keeps generation templates at resources/templates root (not only examples)", () => {
    for (const file of GENERATION_TEMPLATE_FILES) {
      expect(existsSync(resolve(root, "resources/templates", file))).toBe(true);
    }
  });

  it("documents examples quarantine and never treats founder fill as a generation source", () => {
    const templatesReadme = readFileSync(
      resolve(root, "resources/templates/README.md"),
      "utf8",
    );
    const examplesReadme = readFileSync(
      resolve(root, "resources/templates/examples/README.md"),
      "utf8",
    );

    expect(templatesReadme).toMatch(/examples\/founder-brand-system/i);
    expect(templatesReadme.toLowerCase()).toMatch(
      /never load|anti-leak|not.*generation/i,
    );
    expect(examplesReadme.toLowerCase()).toMatch(/gitignor|local only|never load/);

    // Prompt placeholders must not hardcode founder example paths
    for (const file of PROMPT_FILES) {
      const contents = readFileSync(
        resolve(root, "resources/prompts", file),
        "utf8",
      );
      expect(contents).not.toMatch(/examples\/founder-brand-system/);
    }
  });
});
