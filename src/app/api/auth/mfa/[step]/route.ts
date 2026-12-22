import { API_URL } from "@/lib/config";
import { setSessionCookies } from "@/lib/session-cookies";
import { NextResponse } from "next/server";

// Second sign-in step, used before the person has a session. Deliberately sends no
// session cookie upstream, so the backend acts only on the mfa_token in the body.
const STEPS = new Set(["verify", "setup", "confirm"]);

export async function POST(request: Request, { params }: { params: Promise<{ step: string }> }) {
  const { step } = await params;
  if (!STEPS.has(step)) return NextResponse.json({ detail: "Not found" }, { status: 404 });

  const body = await request.json().catch(() => ({}));
  let upstream: Response;
  try {
    upstream = await fetch(`${API_URL}/api/v1/auth/mfa/${step}/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mfa_token: body.mfa_token, code: body.code }),
    });
  } catch {
    return NextResponse.json({ detail: "Unable to reach the server. Please try again." }, { status: 502 });
  }

  const data = await upstream.json().catch(() => ({ detail: "Something went wrong" }));
  if (!upstream.ok) return NextResponse.json(data, { status: upstream.status });

  const { access, refresh, ...rest } = data;
  const response = NextResponse.json({ ok: true, ...rest });
  if (access && refresh) setSessionCookies(response, { access, refresh });
  return response;
}
