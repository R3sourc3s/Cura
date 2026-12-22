/**
 * Editorial page header used across the marketing site.
 * `title` may include an <em> for the teal italic accent.
 */
export default function PageHero({
  eyebrow,
  title,
  lead,
  meta,
  children,
  align = "left",
  tint = "var(--mint)",
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  meta?: React.ReactNode;
  children?: React.ReactNode;
  align?: "left" | "center";
  tint?: string;
}) {
  const center = align === "center";
  return (
    <section className="relative overflow-x-clip pt-14 md:pt-20 pb-14 md:pb-20">
      {/* signature arch, softly in the background */}
      <div
        aria-hidden="true"
        className={`absolute top-6 w-[480px] h-[460px] lx-arch opacity-70 hidden md:block ${center ? "left-1/2 -translate-x-1/2" : "right-[-120px]"}`}
        style={{ background: tint, maskImage: "linear-gradient(to bottom, #000 20%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, #000 20%, transparent 100%)" }}
      />
      <div className="lx-wrap relative">
        <div className={`lx-rise ${center ? "text-center max-w-[780px] mx-auto" : "max-w-[820px]"}`}>
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] mb-5" style={{ color: "var(--teal)" }}>{eyebrow}</p>
          <h1 className="lx-serif text-[42px] md:text-[64px] leading-[1.03]" style={{ color: "var(--navy)" }}>
            {title}
          </h1>
          {lead && (
            <p className={`text-[17px] md:text-[19px] leading-[1.6] mt-6 max-w-[56ch] ${center ? "mx-auto" : ""}`} style={{ color: "var(--ink-2)" }}>
              {lead}
            </p>
          )}
          {meta && <p className="text-[13px] mt-5" style={{ color: "var(--ink-3)" }}>{meta}</p>}
          {children && <div className={`mt-8 ${center ? "flex justify-center" : ""}`}>{children}</div>}
        </div>
      </div>
    </section>
  );
}
