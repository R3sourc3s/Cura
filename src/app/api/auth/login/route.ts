import { API_URL } from "@/lib/config";
import { setSessionCookies } from "@/lib/session-cookies";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  let upstream: Response;
  try {
    upstream = await fetch(`${API_URL}/api/v1/auth/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    return NextResponse.json({ detail: "Unable to reach the server. Please try again or contact support." }, { status: 502 });
  }

  const data = await upstream.json().catch(() => ({ detail: "Login failed" }));
  if (!upstream.ok) return NextResponse.json(data, { status: upstream.status });

  // Password accepted but a second step is needed: no session yet.
  if (data.mfa_required || data.mfa_setup_required) {
    return NextResponse.json({
      mfa_required: Boolean(data.mfa_required),
      mfa_setup_required: Boolean(data.mfa_setup_required),
      mfa_token: data.mfa_token,
    });
  }

  const response = NextResponse.json({ ok: true });
  setSessionCookies(response, data);
  return response;
}
