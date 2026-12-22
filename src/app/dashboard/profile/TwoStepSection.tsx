"use client";

import { useEffect, useState } from "react";
import { auth as authApi } from "@/lib/api";
import type { MfaSetup } from "@/lib/auth";
import { useToast } from "@/components/Toast";
import { CodeInput, QrSetup, RecoveryCodes } from "@/components/auth/TwoStep";

type Status = { enabled: boolean; required: boolean; recovery_codes_remaining: number };
type Mode = "idle" | "setup" | "codes" | "regenerate" | "disable";

const btn = "px-4 py-2.5 text-sm font-semibold rounded-xl disabled:opacity-50";
const inputCls = "w-full px-3 py-2.5 text-sm rounded-xl outline-none";
const inputStyle = { background: "var(--input-bg)", border: "1px solid var(--border-strong)", color: "var(--text-primary)" };

export default function TwoStepSection() {
  const { toast } = useToast();
  const [status, setStatus] = useState<Status | null>(null);
  const [mode, setMode] = useState<Mode>("idle");
  const [setup, setSetup] = useState<MfaSetup | null>(null);
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [codes, setCodes] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  const load = () => authApi.mfaStatus().then(setStatus).catch(() => setStatus(null));
  useEffect(() => { load(); }, []);

  const reset = () => { setMode("idle"); setCode(""); setPassword(""); setSetup(null); };

  async function act(fn: () => Promise<void>) {
    setBusy(true);
    try { await fn(); } catch (err) {
      setCode("");
      toast(err instanceof Error ? err.message : "Something went wrong.", "error");
    } finally { setBusy(false); }
  }

  if (!status) return <p className="text-sm" style={{ color: "var(--text-muted)" }}>Loading…</p>;

  if (mode === "codes") {
    return <RecoveryCodes codes={codes} doneLabel="Done" onDone={() => { reset(); load(); }} />;
  }

  if (mode === "setup" && setup) {
    return (
      <form className="space-y-4" onSubmit={(e) => {
        e.preventDefault();
        act(async () => {
          setCodes((await authApi.mfaConfirm(code)).recovery_codes);
          setMode("codes");
          toast("Two-step login is on.");
        });
      }}>
        <QrSetup setup={setup} />
        <CodeInput value={code} onChange={setCode} autoFocus={false} />
        <div className="flex gap-2">
          <button type="submit" disabled={busy} className={`${btn} text-white`} style={{ background: "#0f766e" }}>
            {busy ? "Checking…" : "Turn on"}
          </button>
          <button type="button" onClick={reset} className={btn} style={{ color: "var(--text-muted)" }}>Cancel</button>
        </div>
      </form>
    );
  }

  if (mode === "regenerate" || mode === "disable") {
    const disabling = mode === "disable";
    return (
      <form className="space-y-4" onSubmit={(e) => {
        e.preventDefault();
        act(async () => {
          if (disabling) {
            await authApi.mfaDisable(password, code);
            toast("Two-step login is off.");
            reset(); load();
          } else {
            setCodes((await authApi.mfaRegenerateCodes(code)).recovery_codes);
            setMode("codes");
          }
        });
      }}>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          {disabling
            ? "Enter your password and a code from your authenticator app to turn two-step login off."
            : "Enter a code from your authenticator app. Your old recovery codes will stop working."}
        </p>
        {disabling && (
          <input type="password" className={inputCls} style={inputStyle} value={password} required
            onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" placeholder="Password" />
        )}
        <CodeInput value={code} onChange={setCode} />
        <div className="flex gap-2">
          <button type="submit" disabled={busy} className={`${btn} text-white`}
            style={{ background: disabling ? "#b91c1c" : "#0d9488" }}>
            {busy ? "Checking…" : disabling ? "Turn off" : "Get new codes"}
          </button>
          <button type="button" onClick={reset} className={btn} style={{ color: "var(--text-muted)" }}>Cancel</button>
        </div>
      </form>
    );
  }

  if (!status.enabled) {
    return (
      <div className="space-y-4">
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Two-step login is off. Turn it on so that a stolen password alone can&apos;t open residents&apos; records:
          you&apos;ll enter a code from an app on your phone each time you sign in.
        </p>
        <button disabled={busy} className={`${btn} text-white`} style={{ background: "#0f766e" }}
          onClick={() => act(async () => { setSetup(await authApi.mfaSetup()); setMode("setup"); })}>
          {busy ? "Starting…" : "Set up two-step login"}
        </button>
      </div>
    );
  }

  const low = status.recovery_codes_remaining <= 3;
  return (
    <div className="space-y-4">
      <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
        Two-step login is <strong style={{ color: "var(--c-teal)" }}>on</strong>.{" "}
        <span style={{ color: low ? "#b91c1c" : undefined }}>
          {status.recovery_codes_remaining} recovery code{status.recovery_codes_remaining === 1 ? "" : "s"} left.
        </span>
        {status.required && " Your role requires it, so it can't be turned off."}
      </p>
      <div className="flex flex-wrap gap-2">
        <button className={btn} style={{ border: "1px solid var(--border-strong)", color: "var(--text-primary)" }}
          onClick={() => setMode("regenerate")}>
          Get new recovery codes
        </button>
        {!status.required && (
          <button className={btn} style={{ border: "1px solid var(--border-strong)", color: "#b91c1c" }}
            onClick={() => setMode("disable")}>
            Turn off
          </button>
        )}
      </div>
    </div>
  );
}
