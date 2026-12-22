import { Reveal } from "./motion";
const values = [
  {
    title: "Safety at the point of care",
    body: "Every dose is checked against recorded allergies and doses already given before it's recorded. Missed or late doses are flagged in real time, while there's still time to act.",
    bg: "var(--teal)",
    fg: "#ffffff",
  },
  {
    title: "Inspection-ready by default",
    body: "Audit trails write themselves as your team works. Evidence is organised by CQC key question, so preparing for an inspection takes minutes, not an afternoon of photocopying.",
    bg: "var(--coral)",
    fg: "var(--navy)",
  },
  {
    title: "AI that stays in the background",
    body: "Ask a question in plain English, get a draft care note to check, or a heads-up when weight, sleep or mood start to change. It never replaces clinical judgement.",
    bg: "var(--lilac)",
    fg: "var(--navy)",
  },
];

export default function Values() {
  return (
    <section className="lx-curve-top lx-curve-bottom py-24 md:py-32" style={{ background: "var(--navy)" }}>
      <div className="lx-wrap">
        <Reveal className="grid md:grid-cols-[1.3fr_1fr] gap-6 md:gap-16 items-end max-w-[1000px] mx-auto mb-14" >
          <h2 className="lx-serif text-[38px] md:text-[54px] leading-[1.04] text-white">
            Built around how care homes <em className="italic" style={{ color: "var(--mint)" }}>actually</em> work
          </h2>
          <p className="text-[17px] leading-[1.6] text-white/75 md:pb-2">
            Good care depends on good records. We build the records part so it gets out of the way of the care part.
          </p>
        </Reveal>

        <div className="relative max-w-[1000px] mx-auto">
          {/* connecting line */}
          <div className="absolute left-4 md:left-6 top-6 bottom-6 w-px hidden sm:block" style={{ background: "rgba(255,255,255,.25)" }} aria-hidden="true" />
          <div className="space-y-4 sm:pl-12 md:pl-16">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
              <div className="relative rounded-3xl p-7 md:p-9 grid md:grid-cols-2 gap-4 md:gap-10" style={{ background: v.bg, color: v.fg }}>
                <span
                  className="hidden sm:block absolute -left-[38px] md:-left-[46px] top-9 w-3 h-3 rounded-full"
                  style={{ background: v.bg, boxShadow: "0 0 0 4px var(--navy)" }}
                  aria-hidden="true"
                />
                <h3 className="lx-serif text-[28px] md:text-[32px] leading-[1.1]">{v.title}</h3>
                <p className="text-[15px] leading-[1.65] opacity-90">{v.body}</p>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
