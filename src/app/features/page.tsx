import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import "./features.css";

/*
 * Every line here was checked against the backend models and dashboard pages.
 * Don't add a capability unless it exists in the product.
 */
type Module = { title: string; desc: string; href?: string };
type Group = { id: string; name: string; lead: string; modules: Module[] };

const groups: Group[] = [
  {
    id: "care",
    name: "Daily care",
    lead: "The records care staff fill in on every shift.",
    modules: [
      { title: "Care plans", desc: "Person-centred plans in sections, each with its own risk level, versioned and given a review date. AI can draft a first version for staff to check." },
      { title: "Care notes", desc: "Notes by shift and category, with how the resident seemed." },
      { title: "Handover", desc: "Handover notes with a priority, the residents mentioned, and who has read them." },
      { title: "Vitals", desc: "Blood pressure, pulse, temperature, oxygen, weight and blood glucose, entered by staff or sent by a connected device." },
      { title: "Body map", desc: "Wounds and pressure areas marked on a body map, graded, with measured assessments and review dates." },
      { title: "Falls risk", desc: "Scored falls assessments with a risk level, action plan and next review date." },
      { title: "Food and fluids", desc: "Meals with how much was eaten, fluid intake, and PEG feeding charts." },
      { title: "Night checks", desc: "Overnight checks recorded resident by resident." },
      { title: "Activities", desc: "Plan activities and record who took part and how they enjoyed it." },
      { title: "Appointments", desc: "GP, hospital and other appointments, with escort and transport, outcomes and follow-ups." },
    ],
  },
  {
    id: "medication",
    name: "Medication",
    lead: "From the prescription to the last dose of the round.",
    modules: [
      { title: "eMAR", desc: "Every scheduled dose recorded as given, refused or omitted. Controlled and psychotropic medicines are flagged." },
      { title: "PRN", desc: "Protocols with the minimum time between doses, and a record of whether each dose worked." },
      { title: "Prescription reading", desc: "Take a photo of a prescription and AI drafts the medication entry. Staff check it before it's saved." },
      { title: "Stock and ordering", desc: "Stock levels with reorder points, suppliers, purchase orders and deliveries." },
      { title: "Controlled drugs register", desc: "Each controlled drug entry recorded in the register." },
    ],
  },
  {
    id: "staff",
    name: "Staff",
    lead: "Who's on, what they're trained for, and what needs doing.",
    modules: [
      { title: "Team and access", desc: "Staff records, with roles that decide what each person can see and change." },
      { title: "Rota", desc: "Shifts by day and type, with agency shifts marked." },
      { title: "Leave", desc: "Leave types, yearly balances and approvals." },
      { title: "Training", desc: "Mandatory courses, how often they renew, and when each person's training expires." },
      { title: "Skills matrix", desc: "Each person's skills, proficiency and certificates, with expiry dates." },
      { title: "Recruitment", desc: "Job posts and applicants, interviews, and right-to-work and DBS check status." },
      { title: "Tasks", desc: "Tasks with a priority and due date, linked to a resident when needed." },
      { title: "Messages", desc: "A staff message board with channels and pinned posts." },
    ],
  },
  {
    id: "safety",
    name: "Safety and compliance",
    lead: "Evidence that's already there when the inspector asks.",
    modules: [
      { title: "Incidents", desc: "Incidents by type and severity, with follow-ups and a record of whether the GP, family and CQC were told." },
      { title: "Safeguarding", desc: "Concerns by Care Act category, with the referral to the local authority, its reference and the outcome." },
      { title: "Audits", desc: "Audits scored against the five CQC key questions, with actions, owners and due dates." },
      { title: "Policies and accreditations", desc: "Policies with versions and review dates; accreditations with expiry dates." },
      { title: "Audit trail", desc: "Who changed what, and when, across the system." },
      { title: "Visitors", desc: "Visitor sign-in and sign-out, with a health screening question." },
      { title: "Maintenance", desc: "Repairs by priority and location, assigned and tracked until fixed." },
      { title: "Documents", desc: "Files for the home, residents and staff, with versions and expiry dates." },
    ],
  },
  {
    id: "home",
    name: "Families and the business",
    lead: "The parts of running a home that happen off the floor.",
    modules: [
      { title: "Enquiries", desc: "Bed enquiries with funding type and status, and pre-admission assessments." },
      { title: "Billing", desc: "Funding sources (self-funded, local authority, NHS CHC), invoices and payments." },
      { title: "GP and hospital", desc: "GP and hospital contacts, referrals and discharge summaries in one place." },
      { title: "Family portal", desc: "Families sign in to see a care overview, current medicines, active care plans and key contacts." },
      { title: "AI assistant", desc: "Ask about the home in plain English, and get draft care plans, summaries and compliance reports. Staff check everything it writes.", href: "/ai" },
      { title: "Wearables and sensors", desc: "A fall alert becomes an incident and vitals go on the resident's record.", href: "/integrations" },
    ],
  },
];

const notYet = [
  "Barcode checks at the medicine round",
  "Links to GP records (EMIS, SystmOne)",
  "Electronic MAR sheets from pharmacies",
  "Voice notes",
  "E-signatures",
  "Automatic reminders for expiring training",
];

const total = groups.reduce((n, g) => n + g.modules.length, 0);

export default function FeaturesPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Features"
        align="center"
        title={<>Everything here is <em className="italic" style={{ color: "var(--teal)" }}>in Cura today.</em></>}
        lead={<>{total} parts of running a care home, in one place. If something isn&apos;t built yet, it&apos;s in the list at the bottom, not dressed up as a feature.</>}
      />

      {/* Jump links to each group */}
      <nav aria-label="Feature groups" className="pb-6">
        <div className="lx-wrap">
          <ul className="flex flex-wrap gap-2 justify-center">
            {groups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="ft-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px]">
                  {g.name}
                  <span className="ft-count text-[12px]">{g.modules.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {groups.map((g) => (
        <section key={g.id} id={g.id} className="ft-section py-12" aria-labelledby={`${g.id}-h`}>
          <div className="lx-wrap grid lg:grid-cols-[260px_1fr] gap-6 lg:gap-14">
            <header className="lg:sticky lg:top-28 self-start">
              <h2 id={`${g.id}-h`} className="text-[32px] md:text-[38px] leading-[1.08]" style={{ color: "var(--navy)" }}>{g.name}</h2>
              <p className="text-[15px] mt-3 max-w-[32ch]" style={{ color: "var(--ink-2)" }}>{g.lead}</p>
            </header>
            <ul className="grid sm:grid-cols-2 gap-px rounded-3xl overflow-hidden" style={{ background: "var(--line)", border: "1px solid var(--line)" }}>
              {g.modules.map((m) => (
                <li key={m.title} className="p-6 md:p-7" style={{ background: "var(--paper)" }}>
                  <h3 className="text-[17px] font-semibold" style={{ color: "var(--navy)" }}>
                    {m.href ? (
                      <Link href={m.href} className="ft-link inline-flex items-center gap-1.5">
                        {m.title} <ArrowRight size={15} aria-hidden />
                      </Link>
                    ) : m.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed mt-2" style={{ color: "var(--ink-2)" }}>{m.desc}</p>
                </li>
              ))}
              {g.modules.length % 2 === 1 && <li aria-hidden className="hidden sm:block" style={{ background: "var(--paper)" }} />}
            </ul>
          </div>
        </section>
      ))}

      {/* Not built yet */}
      <section className="pt-12 pb-20" aria-labelledby="not-yet-h">
        <div className="lx-wrap">
          <div className="rounded-[28px] px-7 py-9 md:px-12 md:py-11 grid md:grid-cols-[1fr_1.4fr] gap-8 items-start" style={{ background: "var(--mint)" }}>
            <div>
              <h2 id="not-yet-h" className="text-[28px] md:text-[34px] leading-[1.12]" style={{ color: "var(--navy)" }}>Not built yet</h2>
              <p className="text-[15px] mt-3" style={{ color: "var(--navy)" }}>
                Things care homes often ask about that Cura doesn&apos;t do today. Tell us which matter to you and we&apos;ll build those first.
              </p>
            </div>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
              {notYet.map((s) => (
                <li key={s} className="flex gap-3 text-[15px]" style={{ color: "var(--navy)" }}>
                  <span className="mt-[10px] w-2.5 h-[2px] shrink-0" style={{ background: "var(--teal)" }} aria-hidden />{s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

    </SiteShell>
  );
}
