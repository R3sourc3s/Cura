import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import {
  ShieldCheck, Globe, Lock, Users, Target,
  FileSearch, Eye, AlertCircle, ArrowRight, CheckCircle,
} from "lucide-react";

const pillars = [
  {
    icon: Lock,
    title: "Encrypted in transit",
    color: "#0f766e",
    desc: "Every connection to Cura uses HTTPS, with HSTS so browsers refuse to connect over plain HTTP. Session and CSRF cookies are marked secure and HTTP-only.",
  },
  {
    icon: Users,
    title: "Role-based access",
    color: "#0f766e",
    desc: "Six roles (admin, care manager, nurse, carer, HR and family), each limited to what that job needs. Families see only their own relative, through a separate portal.",
  },
  {
    icon: ShieldCheck,
    title: "Protected sign-in",
    color: "#0f766e",
    desc: "Short-lived access tokens, refresh tokens that rotate and are revoked after use, rate limits on login and password reset, and checks that block common and weak passwords.",
  },
  {
    icon: FileSearch,
    title: "Change history",
    color: "#0f766e",
    desc: "Every create, edit and delete on care records, medication records, incidents and staff records is logged with who made it, when, and which fields changed.",
  },
  {
    icon: Target,
    title: "Medication safety checks",
    color: "#0f766e",
    desc: "Doses are checked against recorded allergies, doses already given and PRN limits before they are recorded. Overrides need a reason, which is saved and sent to managers.",
  },
  {
    icon: Globe,
    title: "Clear about where data goes",
    color: "#0f766e",
    desc: "Our data processing agreement lists every sub-processor, including OpenAI and Anthropic, the AI providers behind Cura’s AI features, and where each one processes data.",
  },
];

const roadmap = [
  {
    label: "Cyber Essentials",
    sublabel: "In progress",
    color: "#0f766e",
    desc: "The UK government-backed baseline for protection against common cyber attacks. We will publish our certificate number here once it is issued.",
  },
  {
    label: "NHS DSP Toolkit",
    sublabel: "In progress",
    color: "#0f766e",
    desc: "The NHS Data Security and Protection Toolkit assessment, required for connecting to NHS services such as GP Connect.",
  },
  {
    label: "Clinical safety (DCB0129)",
    sublabel: "In progress",
    color: "#0f766e",
    desc: "A clinical safety case and hazard log for the medication features, signed off by a qualified Clinical Safety Officer.",
  },
];

const auditItems = [
  "Care plans, care notes and risk assessments: who changed what, and when",
  "Medication administration records, including override reasons",
  "Incidents and safeguarding records",
  "Staff records and permission changes",
  "The before and after value of every changed field",
];

export default function SecurityPage() {
  return (
    <SiteShell>

      <PageHero
        eyebrow="Security"
        title={<>How we protect <em className="italic" style={{ color: "var(--teal)" }}>your residents&apos; data</em></>}
        lead={<>Health records and medication histories are among the most sensitive personal information there is. This page sets out what Cura does today, and which certifications we are still working towards.</>}
      />

      

      <section className="pb-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--c-teal)" }}>
              What Cura does today
            </p>
            <h2 className="lp-serif text-4xl lg:text-5xl font-bold" style={{ color: "var(--text-primary)" }}>
              Built in from the start
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map(({ icon: Icon, title, color, desc }, i) => (
              <div key={i} className="lp-card rounded-3xl p-7">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: `${color}12`, border: `1px solid ${color}25` }}>
                  <Icon size={22} style={{ color }} />
                </div>
                <h3 className="text-lg font-bold mb-3" style={{ color: "var(--text-primary)" }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20" style={{ background: "var(--bg-card)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--c-teal)" }}>
              Certifications
            </p>
            <h2 className="lp-serif text-4xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
              What we are working towards
            </h2>
            <p className="max-w-lg mx-auto" style={{ color: "var(--text-muted)" }}>
              Cura is a new company and does not yet hold these. We will say so plainly until each one is issued, and you can ask us for progress at any time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roadmap.map(({ label, sublabel, color, desc }, i) => (
              <div key={i} className="lp-card rounded-3xl p-8 text-center">
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm mb-5"
                  style={{ background: `${color}12`, border: `1px solid ${color}30`, color }}>
                  <CheckCircle size={14} /> {label}
                </div>
                <div className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color }}>
                  {sublabel}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--c-teal)" }}>
                Audit Trail
              </p>
              <h2 className="lp-serif text-4xl font-bold mb-5" style={{ color: "var(--text-primary)" }}>
                Every change,<br />on the record.
              </h2>
              <p className="leading-relaxed mb-6" style={{ color: "var(--text-muted)" }}>
                Cura keeps a history of changes to the records inspectors ask about.
                When a CQC inspector asks who changed a care plan at 2am, a manager can
                look it up in seconds.
              </p>
              <p className="leading-relaxed" style={{ color: "var(--text-muted)" }}>
                Cura does not yet log logins or record views. Both are on our roadmap,
                and we will update this page when they ship.
              </p>
            </div>
            <div className="lp-card rounded-3xl p-7">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(13, 148, 136,0.12)", border: "1px solid rgba(13, 148, 136,0.25)" }}>
                  <FileSearch size={16} style={{ color: "var(--c-teal)" }} />
                </div>
                <span className="font-semibold" style={{ color: "var(--text-primary)" }}>What gets logged</span>
              </div>
              <ul className="space-y-3">
                {auditItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm" style={{ color: "var(--text-muted)" }}>
                    <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: "#0f766e" }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ background: "var(--bg-card)" }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="lp-card rounded-3xl p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(13, 148, 136,0.1)", border: "1px solid rgba(13, 148, 136,0.25)" }}>
              <AlertCircle size={22} style={{ color: "var(--c-teal)" }} />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-3">
                <h3 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>Responsible Disclosure</h3>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{ background: "rgba(13, 148, 136,0.1)", border: "1px solid rgba(13, 148, 136,0.25)", color: "var(--c-teal)" }}>
                  Security Researchers Welcome
                </span>
              </div>
              <p className="leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
                We operate a responsible disclosure programme and work collaboratively with security
                researchers who report potential vulnerabilities. If you believe you&apos;ve found a
                security issue in Cura, please email{" "}
                <a href="mailto:security@curacareplatform.co.uk" style={{ color: "var(--c-teal)" }}>security@curacareplatform.co.uk</a>{" "}
               .
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                We aim to acknowledge reports within two working days, keep you informed of
                progress, and will not take legal action against researchers who act in good
                faith under this policy.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 pb-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="lp-card rounded-3xl p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(13, 148, 136,0.1)", border: "1px solid rgba(13, 148, 136,0.2)" }}>
              <Eye size={22} style={{ color: "var(--c-teal)" }} />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>Privacy by Design</h3>
              <p className="leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
                We collect only what care needs, and each role sees only what that job needs.
                Our team never uses real resident data for development or testing. You can ask
                us to delete your home&apos;s data when you leave.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Data minimisation","Purpose limitation","Role-based access","Right to erasure"].map((item) => (
                  <span key={item} className="text-xs px-3 py-1.5 rounded-full"
                    style={{ border: "1px solid rgba(13, 148, 136,0.25)", background: "rgba(13, 148, 136,0.07)", color: "var(--c-teal)" }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 pb-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="relative rounded-3xl overflow-hidden p-12 text-center" style={{ background: "#0f766e" }}>
            <h2 className="lp-serif text-3xl lg:text-4xl font-extrabold text-white mb-4">
              Ask for our security pack
            </h2>
            <p className="mb-8 max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.92)" }}>
              Our data processing agreement, sub-processor list and security answers for
              your due diligence. Ask and we will send them.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:security@curacareplatform.co.uk"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold transition-all"
                style={{ background: "#ffffff", color: "var(--c-teal)" }}>
                Ask for the security pack <ArrowRight size={16} />
              </a>
              <a href="/integrations"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all"
                style={{ border: "1.5px solid rgba(255,255,255,0.35)" }}>
                View Integrations
              </a>
            </div>
          </div>
        </div>
      </section>

      </SiteShell>
  );
}
