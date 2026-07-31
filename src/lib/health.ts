export type DatabaseHealth = "up" | "down" | "skipped";

export type HealthStatus = {
  status: "ok" | "degraded";
  service: "brand-system-builder";
  timestamp: string;
  database: DatabaseHealth;
};

export type HealthCheckOptions = {
  /** When false, skip DB ping (local/unit without Postgres). */
  hasDatabaseUrl?: boolean;
  /** Injected for tests; defaults to Prisma `SELECT 1` when URL is set. */
  checkDatabase?: () => Promise<boolean>;
  now?: () => Date;
};

/**
 * Foundation health probe for load balancers and local smoke checks.
 */
export async function getHealthStatus(
  options: HealthCheckOptions = {},
): Promise<HealthStatus> {
  const {
    hasDatabaseUrl = Boolean(process.env.DATABASE_URL),
    checkDatabase,
    now = () => new Date(),
  } = options;

  const base: Omit<HealthStatus, "status" | "database"> = {
    service: "brand-system-builder",
    timestamp: now().toISOString(),
  };

  if (!hasDatabaseUrl) {
    return { ...base, status: "ok", database: "skipped" };
  }

  try {
    if (checkDatabase) {
      await checkDatabase();
    } else {
      const { prisma } = await import("@/lib/db");
      await prisma.$queryRaw`SELECT 1`;
    }
    return { ...base, status: "ok", database: "up" };
  } catch {
    return { ...base, status: "degraded", database: "down" };
  }
}
