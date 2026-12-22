import type { NextResponse } from "next/server";

const secure = process.env.NODE_ENV === "production";

/** Store the JWT pair in HTTP-only cookies; the tokens never reach browser JavaScript. */
export function setSessionCookies(response: NextResponse, tokens: { access: string; refresh: string }) {
  response.cookies.set("emp_access", tokens.access, {
    httpOnly: true, secure, sameSite: "strict", maxAge: 60 * 60, path: "/",
  });
  response.cookies.set("emp_refresh", tokens.refresh, {
    httpOnly: true, secure, sameSite: "strict", maxAge: 60 * 60 * 24 * 7, path: "/",
  });
}
