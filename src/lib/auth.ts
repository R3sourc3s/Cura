export type LoginResult =
  | { status: "ok" }
  | { status: "mfa"; mfaToken: string }
  | { status: "mfa-setup"; mfaToken: string };

export interface MfaSetup {
  secret: string;
  otpauth_url: string;
  qr_svg: string;
}

async function post<T>(url: string, body: unknown, fallback: string): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({ detail: fallback }));
  if (!res.ok) throw new Error(data.detail ?? fallback);
  return data as T;
}

export async function login(username: string, password: string): Promise<LoginResult> {
  const data = await post<{ mfa_required?: boolean; mfa_setup_required?: boolean; mfa_token?: string }>(
    "/api/auth/login", { username, password }, "Login failed",
  );
  if (data.mfa_required && data.mfa_token) return { status: "mfa", mfaToken: data.mfa_token };
  if (data.mfa_setup_required && data.mfa_token) return { status: "mfa-setup", mfaToken: data.mfa_token };
  return { status: "ok" };
}

/** Second sign-in step: an authenticator code or a recovery code. Sets the session on success. */
export async function verifyMfa(mfaToken: string, code: string): Promise<void> {
  await post("/api/auth/mfa/verify", { mfa_token: mfaToken, code }, "That code didn't work");
}

/** Mid-sign-in enrolment for roles that must use two-step login. */
export function startMfaSetupDuringLogin(mfaToken: string): Promise<MfaSetup> {
  return post<MfaSetup>("/api/auth/mfa/setup", { mfa_token: mfaToken }, "Couldn't start setup");
}

export async function confirmMfaSetupDuringLogin(mfaToken: string, code: string): Promise<string[]> {
  const data = await post<{ recovery_codes: string[] }>(
    "/api/auth/mfa/confirm", { mfa_token: mfaToken, code }, "That code didn't work",
  );
  return data.recovery_codes;
}

export async function logout(): Promise<void> {
  await fetch("/api/auth/logout", { method: "POST" });
  window.location.href = "/login";
}
