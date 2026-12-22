const items = ["CQC-aligned", "GDPR compliant", "Cyber Essentials Plus", "ISO 27001", "NHS compatible", "Hosted in the UK"];

export default function TrustBand() {
  return (
    <section style={{ background: "var(--cream-2)" }} className="py-10">
      <div className="lx-wrap flex flex-col items-center gap-4 text-center">
        <p className="lx-serif text-[20px] shrink-0" style={{ color: "var(--navy)" }}>
          Built to the standards you&rsquo;re inspected on
        </p>
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {items.map((i) => (
            <li key={i} className="flex items-center gap-2 text-[13.5px] font-semibold whitespace-nowrap" style={{ color: "var(--ink-2)" }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--teal)" }} />
              {i}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
