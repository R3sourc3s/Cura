/* eslint-disable @next/next/no-img-element */
import { AlertTriangle, FileCheck2 } from "lucide-react";
import { photos } from "./photos";
import { Reveal, CountUp } from "./motion";

const tile = "rounded-3xl p-7 md:p-8 flex flex-col aspect-[5/4] sm:aspect-square";

function AllergyChip() {
  return (
    <div className="rounded-2xl bg-white/80 p-3.5 flex gap-3 items-start" style={{ color: "var(--navy)" }}>
      <span className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={{ background: "var(--coral)" }}>
        <AlertTriangle size={14} color="#fff" />
      </span>
      <div>
        <p className="text-[13px] font-semibold">Allergy recorded: penicillin</p>
        <p className="text-[12px] opacity-70">Amoxicillin 500mg stopped</p>
      </div>
    </div>
  );
}

function PackChip() {
  const sections = ["Care plans", "Medication", "Incidents", "Staff records"];
  return (
    <div className="rounded-2xl bg-white/80 p-3.5" style={{ color: "var(--navy)" }}>
      <div className="flex items-center gap-2 mb-2.5">
        <FileCheck2 size={15} style={{ color: "var(--teal)" }} />
        <p className="text-[13px] font-semibold">Evidence in one place</p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {sections.map((s) => (
          <span key={s} className="text-[11px] font-medium px-2 py-0.5 rounded-md" style={{ background: "var(--mint)", color: "var(--teal)" }}>✓ {s}</span>
        ))}
      </div>
    </div>
  );
}

export default function Impact() {
  return (
    <section className="py-20 md:py-28">
      <div className="lx-wrap">
        <Reveal className="grid md:grid-cols-[1.3fr_1fr] gap-6 md:gap-16 items-end mb-12 md:mb-14">
          <h2 className="lx-serif text-[38px] md:text-[54px] leading-[1.04]" style={{ color: "var(--navy)" }}>
            Less time on paperwork. More time with the <em className="italic" style={{ color: "var(--teal)" }}>people</em> who matter.
          </h2>
          <p className="text-[17px] leading-[1.6] md:pb-2" style={{ color: "var(--ink-2)" }}>
            What changes when the records look after themselves.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <Reveal delay={0}>
            <div className={`${tile} justify-end`} style={{ background: "var(--teal)", color: "#fff" }}>
              <p className="lx-serif text-[80px] md:text-[96px] leading-[0.85]"><CountUp to={1} /> place</p>
              <p className="text-[15px] leading-snug mt-4 max-w-[30ch] opacity-90">
                for care plans, medication records, incidents and rotas, instead of paper files and spreadsheets
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className={`${tile} justify-between`} style={{ background: "var(--lilac)", color: "var(--navy)" }}>
              <p className="lx-serif text-[30px] md:text-[34px] leading-[1.05]">A safety net on every round</p>
              <AllergyChip />
              <p className="text-[15px] leading-[1.5]">
                Doses that clash with a recorded allergy, or that were already given, are stopped before anyone gives them.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="rounded-3xl overflow-hidden aspect-[5/4] sm:aspect-square">
              <img src={photos.crafts.src(700, 700)} alt={photos.crafts.alt} className="lx-photo" />
            </div>
          </Reveal>

          <Reveal delay={0}>
            <div className="lx-arch-soft aspect-[5/4] sm:aspect-square">
              <img src={photos.laughing.src(700, 700)} alt={photos.laughing.alt} className="lx-photo" />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className={`${tile} justify-end`} style={{ background: "var(--coral)", color: "var(--navy)" }}>
              <p className="lx-serif text-[52px] md:text-[60px] leading-[0.9]"><CountUp to={5} /> questions</p>
              <p className="text-[15px] leading-snug mt-4 max-w-[30ch] opacity-90">
                CQC asks of every home, each with a readiness score built from the evidence already in Cura
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className={`${tile} justify-between`} style={{ background: "var(--sun)", color: "var(--navy)" }}>
              <p className="lx-serif text-[30px] md:text-[34px] leading-[1.05]">Ready when the inspector is</p>
              <PackChip />
              <p className="text-[15px] leading-[1.5]">
                Care plans, medication records, incidents and staff training sit together, so answers take minutes, not days.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
