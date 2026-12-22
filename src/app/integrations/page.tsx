"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, KeyRound, Webhook, Watch, ShieldCheck } from "lucide-react";
import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import "./integrations.css";

const CONTACT_EMAIL = "hello@curacareplatform.co.uk";

/* Everything in this list exists in the backend today (apps/partner_api, apps/integrations, apps/devices). */
const available = [
  {
    icon: KeyRound,
    title: "Partner API",
    text: "A REST API for the systems around your home. Each key belongs to one care home, is read-only unless you choose otherwise, and is shown once then stored only as a hash.",
    points: ["Residents and medications", "Incidents", "Pharmacy purchase orders", "Published API reference"],
  },
  {
    icon: Webhook,
    title: "Webhooks",
    text: "Cura tells your other systems when something happens, the moment it happens. Every message is signed so the receiver can check it came from Cura.",
    points: ["8 event types", "HMAC SHA-256 signatures", "Every delivery logged", "Private network addresses refused"],
  },
  {
    icon: Watch,
    title: "Wearables and sensors",
    text: "Devices send readings straight into Cura. A fall alert becomes a high-priority incident for staff, and vital signs land on the resident's record.",
    points: ["Watches and pendants", "Fall and bed sensors", "Motion and door sensors", "Battery reports"],
  },
];

const events = [
  "Incident created",
  "Resident admitted",
  "PRN medication given",
  "Controlled drug recorded",
  "Medication low on stock",
  "Pharmacy order delivered",
  "Fall detected by a device",
  "Vital signs from a device",
];

const safeguards = [
  "Keys scoped to a single care home",
  "Read-only by default",
  "Keys can be revoked at any time",
  "Rate limits on every key",
  "Signed webhook payloads",
  "Webhooks to private addresses blocked",
];

/* Not connected. Listed so care homes can tell us what matters; no partnership is implied. */
const wishlist = [
  { group: "GP records", systems: ["EMIS Web", "SystmOne", "GP Connect"] },
  { group: "Pharmacy", systems: ["Electronic MAR from your pharmacy", "Repeat ordering"] },
  { group: "Finance", systems: ["Xero", "Sage", "QuickBooks"] },
  { group: "HR and payroll", systems: ["BrightHR", "Sage HR", "Payroll export"] },
  { group: "Messaging", systems: ["Microsoft Teams", "SMS to families"] },
  { group: "Hospitals", systems: ["Discharge summaries", "Transfer of care"] },
];

const sample = `POST https://your-system.example/cura-events
X-Cura-Event: incident.created
X-Cura-Signature: sha256=9f2c…e71a

{
  "event": "incident.created",
  "data": {
    "id": 412,
    "incident_type": "fall",
    "severity": "high",
    "resident_id": 27,
    "incident_date": "2026-12-22T07:41:00+00:00"
  }
}`;

function Wishlist() {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));
  const body = encodeURIComponent(
    `Hello Cura,\n\nWe'd use Cura more if it connected to:\n${picked.map((p) => `- ${p}`).join("\n")}\n\nOur care home:\n`,
  );
  const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Integrations we'd like")}&body=${body}`;

  return (
    <div className="rounded-[28px] p-7 md:p-10" style={{ background: "var(--paper)", border: "1px solid var(--line)" }}>
      <div className="grid md:grid-cols-3 gap-x-8 gap-y-7">
        {wishlist.map(({ group, systems }) => (
          <fieldset key={group}>
            <legend className="text-[12px] font-semibold uppercase tracking-[0.1em] mb-3" style={{ color: "var(--ink-3)" }}>{group}</legend>
            <div className="flex flex-wrap gap-2">
              {systems.map((s) => {
                const on = picked.includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(s)}
                    className="in-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px]"
                    style={{
                      background: on ? "var(--navy)" : "var(--cream)",
                      color: on ? "#fff" : "var(--ink-2)",
                      border: `1px solid ${on ? "var(--navy)" : "var(--line)"}`,
                    }}
                  >
                    {on && <Check size={14} aria-hidden />}
                    {s}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="mt-9 pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4" style={{ borderTop: "1px solid var(--line)" }}>
        <p className="text-[14px] in-num" style={{ color: "var(--ink-2)" }} aria-live="polite">
          {picked.length === 0
            ? "Pick the systems your home uses. None of these are connected yet."
            : `${picked.length} picked. We'll read every reply and build the most-asked-for first.`}
        </p>
        <a
          href={picked.length ? href : undefined}
          aria-disabled={picked.length === 0}
          className={`lx-btn lx-btn-navy shrink-0 ${picked.length ? "" : "pointer-events-none opacity-40"}`}
        >
          Send us your list <ArrowRight size={16} aria-hidden />
        </a>
      </div>
    </div>
  );
}

export default function IntegrationsPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Integrations"
        align="center"
        title={<>Open by design. <em className="italic" style={{ color: "var(--teal)" }}>Honest about the rest.</em></>}
        lead={<>Cura has an open API, signed webhooks and a feed for wearables and sensors today. Direct links to GP, pharmacy and finance systems come next, and the care homes we work with decide the order.</>}
      />

      {/* Available today */}
      <section className="pb-16">
        <div className="lx-wrap">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] mb-5" style={{ color: "var(--teal)" }}>Available today</p>
          <div className="grid md:grid-cols-3 gap-5">
            {available.map(({ icon: Icon, title, text, points }) => (
              <article key={title} className="in-card rounded-3xl p-7 flex flex-col" style={{ background: "var(--paper)", border: "1px solid var(--line)" }}>
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center mb-5" style={{ background: "var(--mint)" }}>
                  <Icon size={20} style={{ color: "var(--teal)" }} aria-hidden />
                </div>
                <h2 className="text-[26px] leading-tight" style={{ color: "var(--navy)" }}>{title}</h2>
                <p className="text-[15px] leading-relaxed mt-3 mb-6" style={{ color: "var(--ink-2)" }}>{text}</p>
                <ul className="space-y-2 mt-auto">
                  {points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-[14px]" style={{ color: "var(--ink-2)" }}>
                      <Check size={15} className="shrink-0 mt-0.5" style={{ color: "var(--teal)" }} aria-hidden />{p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How a webhook looks */}
      <section className="py-14">
        <div className="lx-wrap grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-16 items-center">
          <div>
            <h2 className="text-[34px] md:text-[44px] leading-[1.08]" style={{ color: "var(--navy)" }}>
              When something happens, your systems know.
            </h2>
            <p className="text-[16px] mt-5 max-w-[48ch]" style={{ color: "var(--ink-2)" }}>
              Choose the events you care about and where to send them. Cura posts a small, signed message for each one.
            </p>
            <ul className="mt-7 grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {events.map((e) => (
                <li key={e} className="flex gap-2.5 text-[14px]" style={{ color: "var(--ink-2)" }}>
                  <span className="mt-[7px] w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "var(--teal)" }} aria-hidden />{e}
                </li>
              ))}
            </ul>
          </div>
          <figure className="rounded-3xl overflow-hidden" style={{ background: "var(--navy)" }}>
            <div className="flex items-center gap-1.5 px-5 py-3.5" style={{ borderBottom: "1px solid rgba(255,255,255,.08)" }} aria-hidden>
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(255,255,255,.18)" }} />
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(255,255,255,.18)" }} />
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(255,255,255,.18)" }} />
              <span className="ml-3 text-[12px]" style={{ color: "rgba(255,255,255,.5)" }}>Example webhook</span>
            </div>
            <pre className="px-6 py-5 text-[13px] leading-[1.7] overflow-x-auto" style={{ color: "#e6e9ff" }}>
              <code>{sample}</code>
            </pre>
            <figcaption className="sr-only">Example of the message Cura sends when an incident is recorded.</figcaption>
          </figure>
        </div>
      </section>

      {/* Safeguards */}
      <section className="py-14">
        <div className="lx-wrap">
          <div className="rounded-[28px] px-7 py-9 md:px-12 md:py-11 grid md:grid-cols-[1fr_1.4fr] gap-8 items-center" style={{ background: "var(--mint)" }}>
            <div className="flex gap-4 items-start">
              <ShieldCheck size={28} className="shrink-0 mt-1" style={{ color: "var(--teal)" }} aria-hidden />
              <h2 className="text-[28px] md:text-[34px] leading-[1.12]" style={{ color: "var(--navy)" }}>
                Integrations share only what you switch on.
              </h2>
            </div>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
              {safeguards.map((s) => (
                <li key={s} className="flex gap-2.5 text-[15px]" style={{ color: "var(--navy)" }}>
                  <Check size={16} className="shrink-0 mt-0.5" style={{ color: "var(--teal)" }} aria-hidden />{s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What's next */}
      <section className="py-16">
        <div className="lx-wrap">
          <div className="max-w-[680px] mb-10">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] mb-4" style={{ color: "var(--teal)" }}>What we build next</p>
            <h2 className="text-[34px] md:text-[44px] leading-[1.08]" style={{ color: "var(--navy)" }}>Tell us what your home uses.</h2>
            <p className="text-[16px] mt-4" style={{ color: "var(--ink-2)" }}>
              These systems aren&apos;t connected yet. Links to GP records also need NHS approval, which follows the data security and clinical safety work we&apos;re doing now. Pick the ones that would save your team time.
            </p>
          </div>
          <Wishlist />
        </div>
      </section>

      {/* Developers */}
      <section className="pt-6 pb-20">
        <div className="lx-wrap">
          <div className="rounded-[28px] px-7 py-9 md:px-12 md:py-11 flex flex-col md:flex-row md:items-center justify-between gap-6"
            style={{ background: "var(--paper)", border: "1px solid var(--line)", color: "var(--navy)" }}>
            <div>
              <h2 className="text-[28px] md:text-[34px] leading-tight">Building for care homes?</h2>
              <p className="text-[16px] mt-3 max-w-[52ch]" style={{ color: "var(--ink-2)" }}>
                Read the API reference, then ask us for a test key. We&apos;ll set you up against a demo care home with example data.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link href="/docs/api" className="lx-btn lx-btn-navy">API reference <ArrowRight size={16} aria-hidden /></Link>
              <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("API test key")}`} className="lx-btn lx-btn-ghost">
                Ask for a test key
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
