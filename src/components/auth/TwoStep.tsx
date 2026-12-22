"use client";

import { useState } from "react";
import { Copy, Download, Check } from "lucide-react";
import type { MfaSetup } from "@/lib/auth";

const inputStyle = { background: "var(--bg-secondary)", border: "1px solid var(--border)", color: "var(--text-primary)" };

/** A one-time code field: digits from an authenticator app, or a recovery code when allowed. */
export function CodeInput({
  value, onChange, allowRecovery = false, autoFocus = true,
}: { value: string; onChange: (v: string) => void; allowRecovery?: boolean; autoFocus?: boolean }) {
  return (
    <input
      type="text"
      inputMode={allowRecovery ? "text" : "numeric"}
      autoComplete="one-time-code"
      autoFocus={autoFocus}
      maxLength={allowRecovery ? 11 : 6}
      value={value}
      onChange={(e) => onChange(allowRecovery ? e.target.value : e.target.value.replace(/\D/g, ""))}
      placeholder={allowRecovery ? "abcde-23456" : "123456"}
      aria-label={allowRecovery ? "Recovery code" : "6-digit code"}
      className="w-full px-4 py-3 rounded-xl text-lg tracking-[0.3em] text-center outline-none font-mono"
      style={inputStyle}
      required
    />
  );
}

/** Step 1 of setup: scan the QR code (or type the key) into an authenticator app. */
export function QrSetup({ setup }: { setup: MfaSetup }) {
  const [copied, setCopied] = useState(false);
  const grouped = setup.secret.replace(/(.{4})/g, "$1 ").trim();
  return (
    <div className="space-y-4">
      <ol className="text-sm space-y-1.5 list-decimal pl-5" style={{ color: "var(--text-secondary)" }}>
        <li>Open an authenticator app on your phone, such as Google Authenticator, Microsoft Authenticator or 1Password.</li>
        <li>Scan this code, or type in the key below.</li>
        <li>Enter the 6-digit code the app shows.</li>
      </ol>
      <div className="flex justify-center">
        {/* Rendered as an image so the SVG can never run script. White background keeps it scannable in dark mode. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/svg+xml;utf8,${encodeURIComponent(setup.qr_svg)}`}
          alt="QR code for your authenticator app"
          width={176}
          height={176}
          className="rounded-xl p-2"
          style={{ background: "#fff" }}
        />
      </div>
      <div className="flex items-center justify-between gap-2 rounded-xl px-3 py-2" style={inputStyle}>
        <code className="text-xs break-all" style={{ color: "var(--text-primary)" }}>{grouped}</code>
        <button type="button" className="shrink-0 p-1" aria-label="Copy key"
          onClick={() => { navigator.clipboard.writeText(setup.secret); setCopied(true); }}
          style={{ color: "var(--text-muted)" }}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
        </button>
      </div>
    </div>
  );
}

/** Shows new recovery codes once, and makes the person confirm they've kept them. */
export function RecoveryCodes({ codes, onDone, doneLabel = "Continue" }: { codes: string[]; onDone: () => void; doneLabel?: string }) {
  const [saved, setSaved] = useState(false);
  const text = `Cura recovery codes\nEach code works once. Keep them somewhere safe.\n\n${codes.join("\n")}\n`;
  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "cura-recovery-codes.txt" });
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className="space-y-4">
      <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
        If you lose your phone, each of these codes lets you sign in once. Save them somewhere safe now: you
        won&apos;t see them again.
      </p>
      <div className="grid grid-cols-2 gap-2 rounded-xl p-4 font-mono text-sm" style={inputStyle}>
        {codes.map((c) => <span key={c}>{c}</span>)}
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={() => navigator.clipboard.writeText(codes.join("\n"))}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full text-sm"
          style={{ border: "1px solid var(--border)", color: "var(--text-primary)" }}>
          <Copy size={14} /> Copy
        </button>
        <button type="button" onClick={download}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full text-sm"
          style={{ border: "1px solid var(--border)", color: "var(--text-primary)" }}>
          <Download size={14} /> Download
        </button>
      </div>
      <label className="flex items-center gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
        <input type="checkbox" checked={saved} onChange={(e) => setSaved(e.target.checked)} />
        I&apos;ve saved my recovery codes
      </label>
      <button type="button" disabled={!saved} onClick={onDone}
        className="w-full py-3 px-4 rounded-full font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ background: "var(--btn-primary-bg)", color: "var(--btn-primary-fg)" }}>
        {doneLabel}
      </button>
    </div>
  );
}
