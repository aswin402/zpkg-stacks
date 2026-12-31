import { NextResponse } from "next/server";
import { logger } from "@/lib/logger";

export async function GET() {
  logger.debug("health check requested");
  return NextResponse.json({
    status: "ok",
    service: "{{ project_name | kebab }}",
    timestamp: new Date().toISOString(),
  });
}
