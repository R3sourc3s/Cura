import { NextResponse } from "next/server";
import { API_URL } from "@/lib/config";

// Live status for the public /status page: relays the backend's own health
// check (database + Redis). Runs on every request, so the page never shows
// a figure that wasn't just measured.
export async function GET() {
  const started = Date.now();
  try {
    const res = await fetch(`${API_URL}/api/health/`, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    const body = (await res.json().catch(() => ({}))) as { checks?: Record<string, boolean> };
    return NextResponse.json({
      api: res.ok,
      database: body.checks?.database ?? false,
      cache: body.checks?.redis ?? false,
      responseMs: Date.now() - started,
      checkedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({
      api: false,
      database: false,
      cache: false,
      responseMs: null,
      checkedAt: new Date().toISOString(),
    });
  }
}
