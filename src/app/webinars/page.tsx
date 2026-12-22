import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";

const planned = [
  "CQC inspection readiness: what inspectors look for in your records",
  "Medication rounds on a tablet: a walkthrough of eMAR in Cura",
  "Moving a home from paper to digital records without disrupting care",
];

export default function WebinarsPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Webinars"
        title={<>Short, live sessions for <em className="italic" style={{ color: "var(--teal)" }}>care home teams</em></>}
        lead={<>We haven&apos;t run our first session yet. These are the ones we&apos;re planning. Tell us which you&apos;d join, and we&apos;ll invite you when dates are set.</>}
      />

      <section className="pb-28">
        <div className="max-w-3xl mx-auto px-6">
          <div className="lp-card rounded-3xl p-8 md:p-10">
            <h2 className="text-xl font-bold mb-5" style={{ color: "var(--text-primary)" }}>Planned sessions</h2>
            <ul className="space-y-3">
              {planned.map((title) => (
                <li key={title} className="flex items-start gap-3 text-[15px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  <span className="w-1.5 h-1.5 rounded-full mt-2.5 shrink-0" style={{ background: "#0f766e" }} />
                  {title}
                </li>
              ))}
            </ul>
            <a
              href="mailto:hello@curacareplatform.co.uk?subject=Cura%20webinars"
              className="inline-flex mt-8 px-6 py-3 rounded-full text-sm font-semibold text-white"
              style={{ background: "#0f766e" }}
            >
              Invite me when dates are set
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
