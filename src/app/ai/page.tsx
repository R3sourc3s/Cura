import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import "./ai.css";

/*
 * Each entry matches a route under src/app/api/ai/. Keep this page in step with them,
 * and with docs/compliance/subprocessors.md for where the data goes.
 */
const jobs = [
  {
    title: "Draft a care plan",
    reads: "The resident's record, medicines, falls assessment, recent care notes, incidents and vitals",
    gives: "A care plan in sections with risk levels, saved as a draft and marked as written by AI",
  },
  {
    title: "Summarise a care plan",
    reads: "The care plan, the resident's details and current medicines",
    gives: "A short plain-English summary for the start of a shift",
  },
  {
    title: "Read a prescription",
    reads: "A photo of the prescription",
    gives: "The medicine, dose, route and frequency filled in, for staff to check before saving",
  },
  {
    title: "Risk score",
    reads: "The resident's details, current medicines and medication records",
    gives: "A score from 0 to 100 with a one-sentence reason, when a member of staff asks for it",
  },
  {
    title: "Compliance gap report",
    reads: "Your audit scores and open actions",
    gives: "A report across the five CQC key questions, with up to five suggested actions",
  },
  {
    title: "Ask Cura",
    reads: "Today's picture: residents at high falls risk, doses given and pending, care plans due for review, audit scores",
    gives: "Answers to questions about the home in plain English",
  },
];

const does = [
  "Saves typing and reading",
  "Shows its output as a draft",
  "Works only when someone asks it to",
  "Only for signed-in staff, with usage limits",
];

const doesNot = [
  "Make clinical decisions",
  "Check for drug interactions",
  "Watch residents in the background",
  "Replace a nurse's or GP's judgement",
];

export default function AIPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="AI in Cura"
        align="center"
        title={<>AI drafts. <em className="italic" style={{ color: "var(--teal)" }}>Your staff decide.</em></>}
        lead={<>Cura uses AI for six jobs that take time away from residents: writing, reading and summarising. Everything it produces is a draft a person checks.</>}
      />

      {/* The six jobs */}
      <section className="pb-16" aria-labelledby="jobs-h">
        <div className="lx-wrap">
          <h2 id="jobs-h" className="sr-only">What the AI does</h2>
          <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {jobs.map((j, i) => (
              <li key={j.title} className="ai-card rounded-3xl p-7 flex flex-col" style={{ background: "var(--paper)", border: "1px solid var(--line)" }}>
                <span className="text-[13px] font-semibold ai-num" style={{ color: "var(--teal)" }}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-[24px] leading-tight mt-2" style={{ color: "var(--navy)" }}>{j.title}</h3>
                <dl className="mt-5 space-y-4 text-[15px] leading-relaxed">
                  <div>
                    <dt className="text-[12px] font-semibold uppercase tracking-[0.1em] mb-1" style={{ color: "var(--ink-3)" }}>Reads</dt>
                    <dd style={{ color: "var(--ink-2)" }}>{j.reads}</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] font-semibold uppercase tracking-[0.1em] mb-1" style={{ color: "var(--ink-3)" }}>Gives you</dt>
                    <dd style={{ color: "var(--ink-2)" }}>{j.gives}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Does / doesn't */}
      <section className="py-14" aria-labelledby="limits-h">
        <div className="lx-wrap">
          <h2 id="limits-h" className="text-[34px] md:text-[44px] leading-[1.08] max-w-[22ch]" style={{ color: "var(--navy)" }}>
            Clear about what it&apos;s for.
          </h2>
          <div className="grid md:grid-cols-2 gap-5 mt-9">
            <div className="rounded-3xl p-7 md:p-9" style={{ background: "var(--mint)" }}>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.1em] mb-5" style={{ color: "var(--teal)" }}>Cura&apos;s AI</h3>
              <ul className="space-y-3">
                {does.map((d) => (
                  <li key={d} className="flex gap-3 text-[16px]" style={{ color: "var(--navy)" }}>
                    <Check size={18} className="shrink-0 mt-0.5" style={{ color: "var(--teal)" }} aria-hidden />{d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl p-7 md:p-9" style={{ background: "var(--paper)", border: "1px solid var(--line)" }}>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.1em] mb-5" style={{ color: "var(--coral-ink)" }}>It doesn&apos;t</h3>
              <ul className="space-y-3">
                {doesNot.map((d) => (
                  <li key={d} className="flex gap-3 text-[16px]" style={{ color: "var(--navy)" }}>
                    <X size={18} className="shrink-0 mt-0.5" style={{ color: "var(--coral)" }} aria-hidden />{d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Where the data goes */}
      <section className="py-14" aria-labelledby="data-h">
        <div className="lx-wrap">
          <div className="rounded-[28px] px-7 py-9 md:px-12 md:py-12 grid lg:grid-cols-[1fr_1.3fr] gap-8 lg:gap-14" style={{ background: "var(--navy)", color: "#fff" }}>
            <h2 id="data-h" className="text-[30px] md:text-[38px] leading-[1.1]">Where the data goes</h2>
            <div className="space-y-4 text-[16px] leading-relaxed" style={{ color: "rgba(255,255,255,.8)" }}>
              <p>
                These features use AI models from OpenAI. When someone uses one, the details that job needs are sent to OpenAI to write the response. That can include a resident&apos;s name, conditions and medicines, or a photo of a prescription.
              </p>
              <p>OpenAI processes the data in the United States. Nothing is sent until a member of staff uses a feature.</p>
              <p>
                Cura hasn&apos;t trained its own AI model. Ask us for the full list of companies that process data for Cura and the safeguards for each.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-2 pb-20">
        <div className="lx-wrap flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/features" className="lx-btn lx-btn-ghost">All features <ArrowRight size={16} aria-hidden /></Link>
        </div>
      </section>
    </SiteShell>
  );
}
