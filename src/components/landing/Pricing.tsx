import Link from "next/link";
import { Check } from "lucide-react";
import { plans, formatPounds, ANNUAL_DISCOUNT } from "@/lib/pricing";

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-28" style={{ background: "var(--cream-2)" }}>
      <div className="lx-wrap">
        <div className="text-center max-w-[640px] mx-auto mb-14">
          <h2 className="lx-serif text-[38px] md:text-[52px] leading-[1.05]" style={{ color: "var(--navy)" }}>
            Simple pricing, no surprises
          </h2>
          <p className="text-[17px] mt-5" style={{ color: "var(--ink-2)" }}>
            A genuinely free tier for small homes, a 30-day free trial on everything else, and 1-month rolling contracts.
            No credit card, no lock-in.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {plans.map((p) => {
            const hi = p.highlight;
            return (
              <div
                key={p.id}
                className="rounded-3xl p-7 flex flex-col"
                style={{ background: hi ? "var(--navy)" : "#fff", color: hi ? "#fff" : "var(--navy)" }}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-[18px] font-semibold">{p.name}</h3>
                  {hi && (
                    <span className="text-[10.5px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full whitespace-nowrap" style={{ background: "var(--sun)", color: "var(--navy)" }}>
                      Recommended
                    </span>
                  )}
                </div>
                <p className="text-[14px] mb-6" style={{ color: hi ? "rgba(255,255,255,.7)" : "var(--ink-3)" }}>{p.desc}</p>
                <p className="lx-serif text-[44px] leading-none">{p.perResident === null ? "Let's talk" : formatPounds(p.perResident)}</p>
                <p className="text-[13px] mt-2 mb-7" style={{ color: hi ? "rgba(255,255,255,.6)" : "var(--ink-3)" }}>{p.priceNote}</p>
                {p.includesFrom && (
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] mb-3" style={{ color: hi ? "rgba(255,255,255,.6)" : "var(--ink-3)" }}>{p.includesFrom}</p>
                )}
                <ul className="space-y-2.5 mb-8 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-[14px]" style={{ color: hi ? "rgba(255,255,255,.85)" : "var(--ink-2)" }}>
                      <Check size={15} className="shrink-0 mt-0.5" style={{ color: hi ? "var(--sun)" : "var(--teal)" }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a href={p.href} className={`lx-btn ${hi ? "lx-btn-white" : "lx-btn-ghost"}`}>{p.cta}</a>
              </div>
            );
          })}
        </div>

        <p className="text-center text-[13px] mt-8" style={{ color: "var(--ink-3)" }}>
          All prices exclude VAT. Pay yearly and save {ANNUAL_DISCOUNT * 100}%. Monthly rolling contracts, cancel any time.{" "}
          <Link href="/pricing" className="underline underline-offset-2" style={{ color: "var(--teal)" }}>Compare plans and work out your cost</Link>
        </p>
      </div>
    </section>
  );
}
