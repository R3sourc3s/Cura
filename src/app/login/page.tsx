"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";
import {
  login, verifyMfa, startMfaSetupDuringLogin, confirmMfaSetupDuringLogin, type MfaSetup,
} from "@/lib/auth";
import ThemeToggle from "@/components/ThemeToggle";
import { CodeInput, QrSetup, RecoveryCodes } from "@/components/auth/TwoStep";

type Step = "password" | "code" | "setup" | "recovery-codes";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<Step>("password");
  const [mfaToken, setMfaToken] = useState("");
  const [code, setCode] = useState("");
  const [useRecovery, setUseRecovery] = useState(false);
  const [setup, setSetup] = useState<MfaSetup | null>(null);
  const [recoveryCodes, setRecoveryCodes] = useState<string[]>([]);

  const run = async (fn: () => Promise<void>) => {
    setError("");
    setLoading(true);
    try {
      await fn();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const restart = () => {
    setStep("password"); setMfaToken(""); setCode(""); setSetup(null); setUseRecovery(false);
    setForm((f) => ({ ...f, password: "" }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    run(async () => {
      const result = await login(form.username, form.password);
      if (result.status === "ok") { router.push("/dashboard"); return; }
      setMfaToken(result.mfaToken);
      setCode("");
      if (result.status === "mfa") { setStep("code"); return; }
      setSetup(await startMfaSetupDuringLogin(result.mfaToken));
      setStep("setup");
    });
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    run(async () => {
      try {
        await verifyMfa(mfaToken, code);
      } catch (err) {
        setCode("");
        if (err instanceof Error && err.message.includes("expired")) restart();
        throw err;
      }
      router.push("/dashboard");
    });
  };

  const handleConfirmSetup = (e: React.FormEvent) => {
    e.preventDefault();
    run(async () => {
      try {
        setRecoveryCodes(await confirmMfaSetupDuringLogin(mfaToken, code));
      } catch (err) {
        setCode("");
        if (err instanceof Error && err.message.includes("expired")) restart();
        throw err;
      }
      setStep("recovery-codes");
    });
  };

  const errorBox = error && (
    <div role="alert" className="text-sm rounded-lg p-3" style={{ color: "#b91c1c", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)" }}>
      {error}
    </div>
  );

  const primaryButton = (label: string, busyLabel: string) => (
    <button type="submit" disabled={loading}
      className="w-full py-3 px-4 rounded-full font-semibold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      style={{ background: "var(--btn-primary-bg)", color: "var(--btn-primary-fg)" }}>
      {loading ? busyLabel : label}
    </button>
  );

  const backLink = (
    <button type="button" onClick={() => { restart(); setError(""); }}
      className="text-sm w-full text-center" style={{ color: "var(--text-muted)" }}>
      Use a different account
    </button>
  );

  return (
    <main id="main-content" tabIndex={-1} className="outline-none min-h-screen flex items-center justify-center p-6" style={{ background: "var(--bg-secondary)" }}>
      <div className="w-full max-w-md">
        {/* Logo + back home */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "#0f766e" }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 2C4.686 2 2 4.686 2 8s2.686 6 6 6 6-2.686 6-6-2.686-6-6-6zm0 2.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm0 7.75A4.5 4.5 0 013.75 10c0-1.5 2.25-2.325 4.25-2.325S12.25 8.5 12.25 10A4.5 4.5 0 018 12.25z" fill="white"/>
              </svg>
            </div>
            <span className="lp-serif text-xl font-bold" style={{ color: "var(--text-primary)" }}>Cura</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-1.5 text-sm transition-colors" style={{ color: "var(--text-muted)" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#0d9488")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}>
              <ArrowLeft size={14} /> Home
            </Link>
            <ThemeToggle />
          </div>
        </div>

        {/* Card */}
        <div className="rounded-2xl p-10" style={{ background: "var(--bg-card)", border: "1px solid var(--border)", boxShadow: "0 4px 24px rgba(15,23,42,0.08)" }}>
          {step === "code" && (
            <form onSubmit={handleVerify} className="space-y-5">
              <TwoStepHeading title="Enter your code"
                text={useRecovery
                  ? "Type one of the recovery codes you saved when you set up two-step login."
                  : "Open your authenticator app and enter the 6-digit code for Cura."} />
              <CodeInput key={String(useRecovery)} value={code} onChange={setCode} allowRecovery={useRecovery} />
              {errorBox}
              {primaryButton("Verify", "Checking…")}
              <button type="button" onClick={() => { setUseRecovery(!useRecovery); setCode(""); setError(""); }}
                className="text-sm w-full text-center" style={{ color: "var(--c-teal)" }}>
                {useRecovery ? "Use my authenticator app instead" : "Lost your phone? Use a recovery code"}
              </button>
              {backLink}
            </form>
          )}

          {step === "setup" && setup && (
            <form onSubmit={handleConfirmSetup} className="space-y-5">
              <TwoStepHeading title="Set up two-step login"
                text="Your role needs a second step when you sign in, to keep residents' records safe. It takes about a minute." />
              <QrSetup setup={setup} />
              <CodeInput value={code} onChange={setCode} autoFocus={false} />
              {errorBox}
              {primaryButton("Turn on two-step login", "Checking…")}
              {backLink}
            </form>
          )}

          {step === "recovery-codes" && (
            <div className="space-y-5">
              <TwoStepHeading title="Save your recovery codes" text="Two-step login is on." />
              <RecoveryCodes codes={recoveryCodes} onDone={() => router.push("/dashboard")} doneLabel="Go to Cura" />
            </div>
          )}

          {step === "password" && (<>
          <h1 className="lp-serif text-2xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>Welcome back</h1>
          <p className="text-sm mb-8" style={{ color: "var(--text-muted)" }}>Sign in to your Cura account</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-secondary)" }}>Username</label>
              <input aria-label="Username"
                type="text"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                placeholder="Enter your username"
                required
                onFocus={e => (e.target.style.borderColor = "rgba(13, 148, 136,0.5)")}
                onBlur={e => (e.target.style.borderColor = "var(--border)")}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium" style={{ color: "var(--text-secondary)" }}>Password</label>
                <Link href="/forgot-password" className="text-xs transition-colors" style={{ color: "var(--c-teal)" }}>
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input aria-label="Password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full px-4 py-3 pr-12 rounded-xl text-sm outline-none transition-all"
                  style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                  placeholder="Enter your password"
                  required
                  onFocus={e => (e.target.style.borderColor = "rgba(13, 148, 136,0.5)")}
                  onBlur={e => (e.target.style.borderColor = "var(--border)")}
                />
                <button aria-label={showPassword ? "Hide password" : "Show password"} type="button" onClick={() => setShowPassword(!showPassword)}
                  className="pw-toggle absolute right-[3px] top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-lg"
                  style={{ color: "var(--text-muted)" }}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {errorBox}

            <button type="submit" disabled={loading}
              className="w-full py-3 px-4 rounded-full font-semibold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: "var(--btn-primary-bg)", color: "var(--btn-primary-fg)" }}
              onMouseEnter={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.background = "var(--btn-primary-hover)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "var(--btn-primary-bg)"; }}>
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="text-center text-sm mt-8" style={{ color: "var(--text-muted)" }}>
            No account?{" "}
            <a href="mailto:hello@curacareplatform.co.uk" style={{ color: "var(--c-teal)" }}>
              Contact your administrator
            </a>
          </p>
          </>)}
        </div>
      </div>
    </main>
  );
}

function TwoStepHeading({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <div className="w-10 h-10 rounded-full flex items-center justify-center mb-4" style={{ background: "rgba(13,148,136,0.12)" }}>
        <ShieldCheck size={20} style={{ color: "var(--c-teal)" }} />
      </div>
      <h1 className="lp-serif text-2xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>{title}</h1>
      <p className="text-sm" style={{ color: "var(--text-muted)" }}>{text}</p>
    </div>
  );
}
