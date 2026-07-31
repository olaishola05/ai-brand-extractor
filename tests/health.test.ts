import { describe, expect, it, vi } from "vitest";
import { getHealthStatus } from "@/lib/health";
import { GET } from "@/app/api/health/route";

describe("getHealthStatus", () => {
  it("reports ok with database skipped when no DATABASE_URL", async () => {
    const result = await getHealthStatus({
      hasDatabaseUrl: false,
    });

    expect(result.status).toBe("ok");
    expect(result.database).toBe("skipped");
    expect(result.service).toBe("brand-system-builder");
    expect(result.timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });

  it("reports ok when database ping succeeds", async () => {
    const result = await getHealthStatus({
      hasDatabaseUrl: true,
      checkDatabase: async () => true,
    });

    expect(result.status).toBe("ok");
    expect(result.database).toBe("up");
  });

  it("reports degraded when database ping fails", async () => {
    const result = await getHealthStatus({
      hasDatabaseUrl: true,
      checkDatabase: async () => {
        throw new Error("connection refused");
      },
    });

    expect(result.status).toBe("degraded");
    expect(result.database).toBe("down");
  });
});

describe("GET /api/health", () => {
  it("returns JSON with 200 when healthy", async () => {
    vi.stubEnv("DATABASE_URL", "");

    const response = await GET();
    const body = (await response.json()) as {
      status: string;
      database: string;
    };

    expect(response.status).toBe(200);
    expect(body.status).toBe("ok");
    expect(body.database).toBe("skipped");

    vi.unstubAllEnvs();
  });
});
