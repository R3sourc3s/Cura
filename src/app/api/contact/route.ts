import { API_URL } from "@/lib/config";
import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";

// Public contact form. The per-visitor limit lives here because the backend only
// sees this server's address; Django keeps an overall cap as a backstop.
export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const rl = checkRateLimit(`contact:${ip}`, 5);
  if (!rl.ok) {
    return NextResponse.json(
      { detail: "You've sent several messages already. Please try again later, or email hello@curacareplatform.co.uk." },
      { status: 429, headers: { "Retry-After": String(Math.ceil((rl.resetAt - Date.now()) / 1000)) } },
    );
  }

  const body = await req.text();
  let upstream: Response;
  try {
    upstream = await fetch(`${API_URL}/api/v1/contact/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });
  } catch {
    return NextResponse.json({ detail: "We couldn't send your message. Please email hello@curacareplatform.co.uk." }, { status: 502 });
  }
  const data = await upstream.json().catch(() => ({}));
  return NextResponse.json(data, { status: upstream.status });
}
