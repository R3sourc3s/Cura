import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";

const upcoming = [
  "Preparing for a CQC inspection: what inspectors ask about medication records",
  "Moving from paper MAR charts to digital: a step-by-step plan for one unit",
  "UK GDPR for care homes: consent, family access and sharing with GPs",
  "Writing person-centred care plans with AI help, and where to stop",
];

export default function BlogPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Blog"
        title={<>Practical guides for <em className="italic" style={{ color: "var(--teal)" }}>care home teams</em></>}
        lead={<>We&apos;re writing our first guides now. Each one will be short, practical and checked against current CQC and UK GDPR guidance.</>}
      />

      <section className="pb-28">
        <div className="max-w-3xl mx-auto px-6">
          <div className="lp-card rounded-3xl p-8 md:p-10">
            <h2 className="text-xl font-bold mb-5" style={{ color: "var(--text-primary)" }}>Coming first</h2>
            <ul className="space-y-3">
              {upcoming.map((title) => (
                <li key={title} className="flex items-start gap-3 text-[15px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  <span className="w-1.5 h-1.5 rounded-full mt-2.5 shrink-0" style={{ background: "#0f766e" }} />
                  {title}
                </li>
              ))}
            </ul>
            <p className="text-sm mt-8" style={{ color: "var(--text-muted)" }}>
              Want one of these when it&apos;s ready, or have a topic you&apos;d like covered?{" "}
              <a href="mailto:hello@curacareplatform.co.uk?subject=Cura%20guides" style={{ color: "var(--c-teal)" }}>
                Email us
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
