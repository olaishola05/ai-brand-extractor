import { NextResponse } from "next/server";
import { getHealthStatus } from "@/lib/health";

/**
 * GET /api/health — foundation smoke endpoint.
 * 200 when app is up (DB up or intentionally skipped); 503 if DB configured but unreachable.
 */
export async function GET() {
  const health = await getHealthStatus();
  const httpStatus = health.status === "ok" ? 200 : 503;

  return NextResponse.json(health, {
    status: httpStatus,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
