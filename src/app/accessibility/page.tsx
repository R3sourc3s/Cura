import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import "./accessibility.css";

/*
 * Keep this statement true. Re-run the checks in "How we tested" before changing the
 * status, and move a problem out of the list only once the fix is on main.
 */
const CONTACT = "hello@curacareplatform.co.uk";
const TESTED_ON = "22 December 2026";

const works = [
  "A visible outline shows which control has keyboard focus",
  "A “Skip to main content” link on every page",
  "Saved and error messages are announced to screen readers",
  "Confirmation prompts and medication safety warnings are proper dialogs: they take focus and close with Escape",
];

const problems = [
  {
    title: "Most pop-up forms in the dashboard",
    text: "Forms such as Report incident open over the page without moving keyboard focus into them, aren't announced as dialogs, and don't close with Escape. Keyboard users have to tab past the page behind to reach the form.",
    wcag: "2.4.3 Focus order; 4.1.2 Name, role, value",
  },
  {
    title: "Unlabelled filters and buttons",
    text: "Some filter menus and date fields (for example on Residents, MAR and Incidents) and some icon-only buttons (the previous and next day buttons on MAR, and the show-password button at login) have no name a screen reader can read out.",
    wcag: "1.3.1 Info and relationships; 4.1.2 Name, role, value",
  },
  {
    title: "Low-contrast text",
    text: "Some small labels on the homepage, the keyboard shortcut hint in the dashboard search, and some text on the login page don't have enough contrast with their background.",
    wcag: "1.4.3 Contrast (minimum)",
  },
  {
    title: "Links shown only by colour",
    text: "A few links inside paragraphs are told apart from the text around them by colour alone.",
    wcag: "1.4.1 Use of colour",
  },
];

const notTested = [
  "Screen readers (VoiceOver, NVDA, JAWS)",
  "Phones and tablets",
  "The dark theme",
  "The family portal",
  "Charts and reports",
  "Dashboard screens other than the four listed",
];

export default function AccessibilityPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Accessibility"
        title={<>Accessibility statement</>}
        meta={<>Last updated {TESTED_ON} · Covers the Cura website, the staff dashboard and the family portal</>}
      />

      <section className="pb-20">
        <div className="lx-wrap max-w-[820px] a11y-prose">
          <div className="relative z-[1] rounded-3xl p-7 md:p-9" style={{ background: "var(--navy)", color: "#fff" }}>
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em]" style={{ color: "rgba(255,255,255,.65)" }}>Where we are</p>
            <p className="text-[22px] md:text-[26px] leading-snug mt-3">
              Cura partly meets the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. Some parts of the staff dashboard are hard to use with a keyboard or a screen reader.
            </p>
            <p className="text-[16px] mt-4" style={{ color: "rgba(255,255,255,.78)" }}>
              Care staff, residents and families use Cura, often in a hurry and on shared devices. Everyone who needs it should be able to use it, so we list every problem we know about below.
            </p>
          </div>

          <h2>What works today</h2>
          <ul className="a11y-ticks">
            {works.map((w) => <li key={w}>{w}</li>)}
          </ul>

          <h2>Known problems</h2>
          <p>These parts of Cura don&apos;t yet meet WCAG 2.2 AA:</p>
          <ol className="a11y-problems">
            {problems.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <p className="a11y-wcag">WCAG {p.wcag}</p>
              </li>
            ))}
          </ol>

          <h2>How we tested</h2>
          <p>
            On {TESTED_ON} we ran automated checks with axe-core 4.13 (WCAG 2.0 and 2.1, levels A and AA) on the homepage, about, accessibility and login pages, and on four dashboard screens: Home, Residents, MAR and Incidents. We also tried the Report incident form with a keyboard only.
          </p>
          <p>
            Automated tools find only some problems, and nobody independent has audited Cura yet. We haven&apos;t yet tested:
          </p>
          <ul className="a11y-dashes">
            {notTested.map((n) => <li key={n}>{n}</li>)}
          </ul>

          <h2>What we&apos;re doing about it</h2>
          <p>
            We&apos;re fixing the pop-up forms and the missing labels first, because they affect everyday care tasks. Contrast comes next, then testing with screen readers. We&apos;ll update this page as each fix goes live.
          </p>

          <h2>Tell us about a problem</h2>
          <p>
            If you can&apos;t use part of Cura, or you need information in another format, email{" "}
            <a href={`mailto:${CONTACT}?subject=${encodeURIComponent("Accessibility problem")}`}>{CONTACT}</a>.
            Tell us the page you were on and what happened. We treat accessibility problems as bugs.
          </p>

          <h2>What this statement covers</h2>
          <p>
            The Cura website, the staff dashboard and the family portal. It doesn&apos;t cover documents and photos that care homes upload themselves.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
