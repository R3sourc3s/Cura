"use client";

import { useId, useState } from "react";
import { Check, ChevronDown, Minus, ArrowRight } from "lucide-react";
import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import {
  plans, comparison, monthlyCost, formatPounds, ANNUAL_DISCOUNT, FREE_RESIDENT_LIMIT, SALES_EMAIL,
  type Cell, type Plan,
} from "@/lib/pricing";

const AVERAGE_HOME = 47; // average UK care home size (carehome.co.uk, 2026)

const faqs = [
  {
    q: "How is the price worked out?",
    a: "You pay per resident, per month. A 30-resident home on Professional pays £210 a month before VAT. If your numbers change, your bill changes with them. Staff accounts are not charged.",
  },
  {
    q: "Is the Free plan really free?",
    a: `Yes. Up to ${FREE_RESIDENT_LIMIT} residents and one admin user, with no time limit and no card details. It suits very small homes, and anyone who wants to try Cura with real records before paying.`,
  },
  {
    q: "Do I need a card to start a trial?",
    a: "No. Essentials and Professional both come with a 30-day free trial and no card. We'll check in before it ends so you can decide whether to carry on.",
  },
  {
    q: "Am I tied into a contract?",
    a: `No. Essentials and Professional are monthly rolling: cancel any time. Paying a year up front is optional and saves ${ANNUAL_DISCOUNT * 100}%.`,
  },
  {
    q: "What does setting up involve?",
    a: "We help move your existing records across, run a live walkthrough with your team, and stay on hand for the first weeks. Most of the work is ours, not yours.",
  },
  {
    q: "What is a Founding Home?",
    a: "Cura is new, and we're working closely with our first ten care homes. Founding Homes get three months of Professional free, then half price for a year, in return for honest feedback and, if you're happy, a short case study.",
  },
  {
    q: "Are prices shown with VAT?",
    a: "No. Prices exclude VAT, which is added at the standard UK rate on your invoice.",
  },
];

function Mark({ value, highlighted }: { value: Cell; highlighted?: boolean }) {
  if (typeof value === "string") {
    return <span className="text-[14px]" style={{ color: "var(--ink-2)" }}>{value}</span>;
  }
  return value ? (
    <Check size={18} className="mx-auto" style={{ color: highlighted ? "var(--teal)" : "var(--teal-2)" }} aria-label="Included" />
  ) : (
    <Minus size={16} className="mx-auto" style={{ color: "var(--line)" }} aria-label="Not included" />
  );
}

function PlanCard({ plan, annual, residents }: { plan: Plan; annual: boolean; residents: number }) {
  const hi = plan.highlight;
  const rate = plan.perResident ? plan.perResident * (annual ? 1 - ANNUAL_DISCOUNT : 1) : plan.perResident;
  const cost = monthlyCost(plan, residents, annual);
  const muted = hi ? "rgba(255,255,255,.68)" : "var(--ink-3)";

  let headline: string;
  let sub: string;
  if (plan.perResident === null) { headline = "Quoted"; sub = "for your group of homes"; }
  else if (cost === null) { headline = "Not available"; sub = `Free covers up to ${FREE_RESIDENT_LIMIT} residents`; }
  else { headline = cost === 0 ? "Free" : `${formatPounds(cost)} a month`; sub = `for ${residents} resident${residents === 1 ? "" : "s"}`; }

  return (
    <article
      className="pr-card relative rounded-3xl p-7 flex flex-col"
      style={{
        background: hi ? "var(--navy)" : "var(--paper)",
        color: hi ? "#fff" : "var(--navy)",
        boxShadow: hi ? "0 30px 60px -30px rgba(21,25,63,.5)" : "0 1px 0 var(--line)",
        border: hi ? "none" : "1px solid var(--line)",
      }}
    >
      <div className="flex items-center justify-between gap-2 mb-2 h-7">
        <h3 className="text-[18px] font-semibold">{plan.name}</h3>
        {hi && (
          <span className="text-[10.5px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full whitespace-nowrap" style={{ background: "var(--sun)", color: "var(--navy)" }}>
            Recommended
          </span>
        )}
      </div>
      <p className="text-[14px] leading-snug min-h-[40px]" style={{ color: muted }}>{plan.desc}</p>

      <div className="mt-6 h-[52px] flex items-end">
        {rate === null ? (
          <p className="lx-serif text-[36px] leading-none">Let&apos;s talk</p>
        ) : (
          <p key={`${plan.id}-${annual}`} className="pr-price lx-serif text-[48px] leading-none">
            {formatPounds(rate)}
          </p>
        )}
      </div>
      <p className="text-[13px] mt-2" style={{ color: muted }}>
        {plan.priceNote}{annual && plan.perResident ? ", billed yearly" : ""}
      </p>

      <div
        className="pr-num mt-5 rounded-xl px-3 py-2.5"
        style={{ background: hi ? "rgba(255,255,255,.08)" : "var(--cream)" }}
        aria-live="polite"
      >
        <p className="text-[15px] font-semibold whitespace-nowrap"
          style={{ color: cost === null && plan.perResident === 0 ? "var(--coral-ink)" : hi ? "#fff" : "var(--navy)" }}>
          {headline}
        </p>
        <p className="text-[12.5px] whitespace-nowrap" style={{ color: muted }}>{sub}</p>
      </div>

      <div className="h-px my-6" style={{ background: hi ? "rgba(255,255,255,.12)" : "var(--line)" }} />

      {plan.includesFrom && (
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] mb-3" style={{ color: muted }}>{plan.includesFrom}</p>
      )}
      <ul className="space-y-2.5 mb-8 flex-1">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-2.5 text-[14px]" style={{ color: hi ? "rgba(255,255,255,.88)" : "var(--ink-2)" }}>
            <Check size={15} className="shrink-0 mt-0.5" style={{ color: hi ? "var(--sun)" : "var(--teal)" }} aria-hidden />
            {f}
          </li>
        ))}
      </ul>
      <a href={plan.href} className={`lx-btn ${hi ? "lx-btn-white" : "lx-btn-ghost"}`}>
        {plan.cta}
      </a>
    </article>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="pr-faq" data-open={open} style={{ borderTop: "1px solid var(--line)" }}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="w-full flex items-center justify-between gap-6 py-5 text-left text-[17px] font-medium"
          style={{ color: "var(--navy)" }}
        >
          {q}
          <ChevronDown size={18} className="pr-faq-chevron shrink-0" style={{ color: "var(--ink-3)" }} aria-hidden />
        </button>
      </h3>
      <div id={id} className="pr-faq-body" role="region" aria-hidden={!open}>
        <div>
          <p className="pb-6 pr-10 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);
  const [residents, setResidents] = useState(30);
  const fill = `${((residents - 1) / (150 - 1)) * 100}%`;

  return (
    <SiteShell>
      <PageHero
        eyebrow="Pricing"
        align="center"
        title={<>Pay for the residents you care for. <em className="italic" style={{ color: "var(--teal)" }}>Nothing else.</em></>}
        lead={<>A simple price per resident, a free plan for small homes, and monthly rolling contracts. Staff accounts are never charged.</>}
      />

      {/* Controls */}
      <section className="pb-10">
        <div className="lx-wrap">
          <div className="mx-auto max-w-[880px] rounded-3xl p-6 md:p-7 grid md:grid-cols-[1fr_auto] gap-6 md:gap-10 items-center"
            style={{ background: "var(--paper)", border: "1px solid var(--line)" }}>
            <div>
              <div className="flex items-baseline justify-between mb-3">
                <label htmlFor="residents" className="text-[14px] font-semibold" style={{ color: "var(--navy)" }}>
                  How many residents?
                </label>
                <span className="pr-num lx-serif text-[28px] leading-none" style={{ color: "var(--navy)" }}>{residents}</span>
              </div>
              <input
                id="residents"
                type="range"
                min={1}
                max={150}
                value={residents}
                onChange={(e) => setResidents(Number(e.target.value))}
                className="pr-range"
                style={{ "--fill": fill } as React.CSSProperties}
                aria-valuetext={`${residents} residents`}
              />
              <div className="flex justify-between mt-2 text-[12px]" style={{ color: "var(--ink-3)" }}>
                <span>1</span>
                <button type="button" onClick={() => setResidents(AVERAGE_HOME)} className="underline underline-offset-2 hover:text-[var(--teal)]">
                  Average UK home: {AVERAGE_HOME}
                </button>
                <span>150</span>
              </div>
            </div>

            <div className="flex flex-col items-start md:items-end gap-2">
              <div className="pr-seg" data-annual={annual} role="group" aria-label="Billing period">
                <span className="pr-seg-indicator" aria-hidden />
                <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)}>Monthly</button>
                <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)}>Yearly</button>
              </div>
              <p className="text-[12.5px]" style={{ color: annual ? "var(--teal)" : "var(--ink-3)" }}>
                Save {ANNUAL_DISCOUNT * 100}% by paying yearly
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-8">
        <div className="lx-wrap">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {plans.map((p) => <PlanCard key={p.id} plan={p} annual={annual} residents={residents} />)}
          </div>
          <p className="text-center text-[13px] mt-8" style={{ color: "var(--ink-3)" }}>
            All prices exclude VAT. 30-day free trial on Essentials and Professional, no card needed.
          </p>
        </div>
      </section>

      {/* Founding Homes */}
      <section className="py-14">
        <div className="lx-wrap">
          <div className="rounded-[28px] px-7 py-9 md:px-12 md:py-11 grid md:grid-cols-[1.4fr_1fr] gap-8 items-center"
            style={{ background: "var(--mint)" }}>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] mb-3" style={{ color: "var(--teal)" }}>Founding Homes · 10 places</p>
              <h2 className="text-[30px] md:text-[38px] leading-[1.1]" style={{ color: "var(--navy)" }}>
                Three months free, then half price for a year.
              </h2>
              <p className="text-[16px] mt-4 max-w-[52ch]" style={{ color: "var(--ink-2)" }}>
                For our first ten care homes, on Professional. We move your records across and train your team. In return, we ask for honest feedback.
              </p>
            </div>
            <div className="flex md:justify-end">
              <a href={`mailto:${SALES_EMAIL}?subject=Founding Homes place`} className="lx-btn lx-btn-navy">
                Ask about a place <ArrowRight size={16} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-16">
        <div className="lx-wrap">
          <div className="text-center max-w-[640px] mx-auto mb-10">
            <h2 className="text-[34px] md:text-[44px] leading-[1.08]" style={{ color: "var(--navy)" }}>Compare plans</h2>
            <p className="text-[16px] mt-3" style={{ color: "var(--ink-2)" }}>Everything listed is in Cura today.</p>
          </div>

          <div className="overflow-x-auto rounded-3xl" style={{ border: "1px solid var(--line)", background: "var(--paper)" }}>
            <table className="pr-table w-full min-w-[720px] text-left">
              <caption className="sr-only">Features included in each Cura plan</caption>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--line)" }}>
                  <th scope="col" className="pr-sticky text-[13px] font-semibold" style={{ color: "var(--ink-3)" }}>Feature</th>
                  {plans.map((p) => (
                    <th key={p.id} scope="col" className={`text-center text-[14px] font-semibold ${p.highlight ? "pr-hi" : ""}`} style={{ color: "var(--navy)" }}>
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              {comparison.map((group) => (
                <tbody key={group.title}>
                  <tr>
                    <th scope="colgroup" colSpan={plans.length + 1} className="text-[12px] font-semibold uppercase tracking-[0.1em]"
                      style={{ color: "var(--teal)", background: "var(--cream)", borderTop: "1px solid var(--line)" }}>
                      {group.title}
                    </th>
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row" className="pr-sticky text-[14px] font-normal" style={{ color: "var(--ink-2)" }}>{row.label}</th>
                      {plans.map((p) => (
                        <td key={p.id} className={`text-center ${p.highlight ? "pr-hi" : ""}`}>
                          <Mark value={row.values[p.id]} highlighted={p.highlight} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20">
        <div className="lx-wrap grid md:grid-cols-[1fr_1.6fr] gap-10 md:gap-16">
          <div>
            <h2 className="text-[34px] md:text-[44px] leading-[1.08]" style={{ color: "var(--navy)" }}>Questions</h2>
            <p className="text-[16px] mt-4" style={{ color: "var(--ink-2)" }}>
              Something else on your mind?{" "}
              <a href={`mailto:${SALES_EMAIL}`} className="underline underline-offset-2" style={{ color: "var(--teal)" }}>Email us</a>
              {" "}and a person will reply.
            </p>
          </div>
          <div style={{ borderBottom: "1px solid var(--line)" }}>
            {faqs.map((f) => <Faq key={f.q} {...f} />)}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
