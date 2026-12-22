import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import "./changelog.css";

/*
 * Written from the merged pull requests and commit history on main.
 * Add an entry when a change reaches main; never add one ahead of it.
 */
type Tag = "New" | "Improved" | "Fixed" | "Security";
type Month = { month: string; iso: string; items: { tag: Tag; text: string }[] };

const months: Month[] = [
  {
    month: "December 2026",
    iso: "2026-12",
    items: [
      { tag: "Security", text: "Two-step login for managers, admins and HR, using an authenticator app, with one-time recovery codes. Managers can reset a colleague's two-step login." },
      { tag: "New", text: "Nightly backups of the database and uploaded files to separate storage, kept for 35 days, with a tested way to restore them." },
      { tag: "Improved", text: "A new look for the website, and a calmer theme in the app with easier-to-read text in light mode." },
      { tag: "Security", text: "Updated the software Cura is built on, front end and back end." },
    ],
  },
  {
    month: "October 2026",
    iso: "2026-10",
    items: [
      { tag: "New", text: "Allergy records for each resident, shown as a warning on their pages." },
      { tag: "New", text: "Checks when prescribing and recording doses: allergy matches (including common drug classes), double doses, and PRN minimum gaps and 24-hour limits. Unsafe doses are stopped; other warnings need a reason to override." },
      { tag: "New", text: "Nurses and managers get an alert when a scheduled dose is overdue." },
      { tag: "New", text: "Draft a care plan with AI from the resident's record, saved as a draft for staff to review." },
      { tag: "Improved", text: "The dashboard menu is grouped into sections you can collapse, with a search button." },
      { tag: "Fixed", text: "PRN doses now save the time given and how well the dose worked, and each dose records who gave it." },
    ],
  },
  {
    month: "August 2026",
    iso: "2026-08",
    items: [
      { tag: "Security", text: "Limits on how often each account can make requests, to protect against misuse." },
      { tag: "Improved", text: "Clear on-screen messages when something saves or goes wrong." },
      { tag: "New", text: "A health check so we know straight away if the service stops responding." },
    ],
  },
  {
    month: "June 2026",
    iso: "2026-06",
    items: [
      { tag: "Improved", text: "New colours and a new look for the website, and a privacy page." },
      { tag: "Security", text: "Security improvements across the app." },
    ],
  },
  {
    month: "May 2026",
    iso: "2026-05",
    items: [
      { tag: "New", text: "The first AI features." },
      { tag: "Improved", text: "A clearer body map for recording wounds and skin checks." },
      { tag: "New", text: "Password reset by email." },
    ],
  },
  {
    month: "April 2026",
    iso: "2026-04",
    items: [{ tag: "New", text: "Work on Cura began." }],
  },
];

const tagStyle: Record<Tag, { bg: string; fg: string }> = {
  New: { bg: "var(--mint)", fg: "var(--teal)" },
  Improved: { bg: "var(--paper)", fg: "var(--navy)" },
  Fixed: { bg: "var(--paper)", fg: "var(--ink-2)" },
  Security: { bg: "var(--navy)", fg: "#fff" },
};

export default function ChangelogPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Changelog"
        align="center"
        title={<>What&apos;s changed in <em className="italic" style={{ color: "var(--teal)" }}>Cura</em></>}
        lead={<>Every change that has reached the product, month by month, newest first.</>}
      />

      <section className="pb-20">
        <div className="lx-wrap max-w-[920px]">
          <ol className="cl-list">
            {months.map((m) => (
              <li key={m.iso} className="cl-month grid md:grid-cols-[180px_1fr] gap-3 md:gap-10 py-10">
                <h2 className="md:sticky md:top-28 self-start text-[22px] leading-tight" style={{ color: "var(--navy)" }}>
                  <time dateTime={m.iso}>{m.month}</time>
                </h2>
                <ul className="space-y-4">
                  {m.items.map((it) => (
                    <li key={it.text} className="grid grid-cols-[84px_1fr] gap-4 items-baseline">
                      <span className="cl-tag justify-self-start rounded-full px-2.5 py-[3px] text-[12px] font-semibold"
                        style={{ background: tagStyle[it.tag].bg, color: tagStyle[it.tag].fg, border: "1px solid var(--line)" }}>
                        {it.tag}
                      </span>
                      <p className="text-[16px] leading-relaxed" style={{ color: "var(--ink-2)" }}>{it.text}</p>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <p className="text-[15px] text-center mt-6" style={{ color: "var(--ink-2)" }}>
            Want to know when something changes?{" "}
            <a className="cl-link font-semibold" href={`mailto:hello@curacareplatform.co.uk?subject=${encodeURIComponent("Send me Cura updates")}`}>
              Email us
            </a>{" "}
            and we&apos;ll add you to the update list.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
