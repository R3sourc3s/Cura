/* eslint-disable @next/next/no-img-element */
import { AlertTriangle, FileCheck2 } from "lucide-react";
import { photos } from "./photos";
import { Reveal, CountUp } from "./motion";

const tile = "rounded-3xl p-7 md:p-8 flex flex-col aspect-[5/4] sm:aspect-square";

function InteractionChip() {
  return (
    <div className="rounded-2xl bg-white/80 p-3.5 flex gap-3 items-start" style={{ color: "var(--navy)" }}>
      <span className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={{ background: "var(--coral)" }}>
        <AlertTriangle size={14} color="#fff" />
      </span>
      <div>
        <p className="text-[13px] font-semibold">Possible interaction</p>
        <p className="text-[12px] opacity-70">Aspirin 75mg + Warfarin 3mg</p>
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
        <p className="text-[13px] font-semibold">Inspection pack ready</p>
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
            What changes when the records look after themselves, in the words of the people doing the work.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <Reveal delay={0}>
            <div className={`${tile} justify-end`} style={{ background: "var(--teal)", color: "#fff" }}>
              <p className="lx-serif text-[80px] md:text-[96px] leading-[0.85]"><CountUp to={4} /> hrs</p>
              <p className="text-[15px] leading-snug mt-4 max-w-[30ch] opacity-90">
                back every day for care managers, spent on the floor instead of on paperwork
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className={`${tile} justify-between`} style={{ background: "var(--lilac)", color: "var(--navy)" }}>
              <p className="lx-serif text-[30px] md:text-[34px] leading-[1.05]">&ldquo;A safety net&rdquo;</p>
              <InteractionChip />
              <div>
                <p className="text-[15px] leading-[1.5]">&ldquo;It flagged an interaction I&rsquo;d missed during a busy shift.&rdquo;</p>
                <p className="text-[13px] mt-3 opacity-75">Priya Mehta · Lead Nurse, Maple Gardens</p>
              </div>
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
            <div className={`${tile} justify-end`} style={{ background: "var(--coral)", color: "#fff" }}>
              <p className="lx-serif text-[64px] md:text-[80px] leading-[0.85]"><CountUp to={1} /> click</p>
              <p className="text-[15px] leading-snug mt-4 max-w-[30ch] opacity-90">
                to build a CQC inspection pack: audit trails, care plans, incidents and staff records
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className={`${tile} justify-between`} style={{ background: "var(--sun)", color: "var(--navy)" }}>
              <p className="lx-serif text-[30px] md:text-[34px] leading-[1.05]">&ldquo;Our best inspection yet&rdquo;</p>
              <PackChip />
              <div>
                <p className="text-[15px] leading-[1.5]">&ldquo;The inspector commented on how well-organised our records were.&rdquo;</p>
                <p className="text-[13px] mt-3 opacity-75">David Hargreaves · Registered Manager, Thornbury House</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
