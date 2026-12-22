"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pill, ClipboardCheck, CalendarCheck, ShieldCheck } from "lucide-react";
import { photos } from "./photos";

const ease = [0.22, 1, 0.36, 1] as const;

/** Pops in after `delay`, then drifts gently (CSS, disabled for reduced motion). */
function Floating({ children, delay, drift = "a", className = "" }: { children: React.ReactNode; delay: number; drift?: "a" | "b"; className?: string }) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay, ease }}
    >
      <div className={drift === "a" ? "lx-drift-a" : "lx-drift-b"}>{children}</div>
    </motion.div>
  );
}

function DoseChip() {
  const reduce = useReducedMotion();
  const [given, setGiven] = useState(!!reduce);

  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setGiven(true), 2600);
    return () => clearTimeout(t);
  }, [reduce]);

  return (
    <div className="lx-chip p-3.5 w-[220px]">
      <div className="flex items-center gap-2 mb-2">
        <span className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: "var(--mint)" }}>
          <Pill size={13} style={{ color: "var(--teal)" }} />
        </span>
        <span className="text-[12px] font-semibold" style={{ color: "var(--ink-2)" }}>Morning round · 08:00</span>
      </div>
      <p className="text-[14px] font-semibold" style={{ color: "var(--navy)" }}>Metformin 500mg</p>
      <div className="flex items-center justify-between mt-0.5">
        <p className="text-[12px]" style={{ color: "var(--ink-3)" }}>Agnes T. · Room 4</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={given ? "given" : "due"}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="text-[11px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-md"
            style={given ? { background: "var(--mint)", color: "var(--teal)" } : { background: "#fdf0d3", color: "#9a6412" }}
          >
            {given ? "✓ Given" : "Due"}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

function SmallChip({ icon: Icon, tint, color, title, sub }: { icon: typeof Pill; tint: string; color: string; title: string; sub: string }) {
  return (
    <div className="lx-chip px-3.5 py-3 flex items-center gap-2.5">
      <span className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: tint }}>
        <Icon size={14} style={{ color }} />
      </span>
      <div>
        <p className="text-[13px] font-semibold" style={{ color: "var(--navy)" }}>{title}</p>
        <p className="text-[12px]" style={{ color: "var(--ink-3)" }}>{sub}</p>
      </div>
    </div>
  );
}

function ReviewChip() {
  return (
    <div className="lx-chip p-3.5 w-[230px]">
      <div className="flex items-center gap-2">
        <span className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: "#fde6df" }}>
          <ClipboardCheck size={13} style={{ color: "var(--coral)" }} />
        </span>
        <span className="text-[13px] font-semibold" style={{ color: "var(--navy)" }}>Care plan review due</span>
      </div>
      <p className="text-[12px] mt-1.5 leading-snug" style={{ color: "var(--ink-3)" }}>
        Margaret H. is 14 days overdue. Draft update ready to check.
      </p>
    </div>
  );
}

function Arch({ src, alt, bg, className = "", delay = 0 }: { src: string; alt: string; bg: string; className?: string; delay?: number }) {
  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease }}
    >
      <div className="absolute -inset-3 lx-arch" style={{ background: bg }} aria-hidden="true" />
      <div className="relative lx-arch h-full">
        <img src={src} alt={alt} className="lx-photo" />
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative pt-12 md:pt-20 pb-20 md:pb-28 overflow-hidden">
      <div className="lx-wrap">
        <div className="grid lg:grid-cols-[1fr_minmax(0,560px)_1fr] gap-10 lg:gap-8 items-center">
          {/* Left photo: chips sit clear of the resident's face */}
          <div className="hidden lg:block relative h-[470px]">
            <Arch src={photos.holdingHands.src(500, 700)} alt={photos.holdingHands.alt} bg="var(--mint)" className="h-[400px] w-[260px] mt-6" delay={0.1} />
            <Floating delay={0.7} className="top-[230px] -right-8" drift="a"><DoseChip /></Floating>
            <Floating delay={1.1} className="-top-2 left-[-8px]" drift="b">
              <SmallChip icon={CalendarCheck} tint="#fdf0d3" color="#b7791f" title="Thursday day shift" sub="Gap filled by Sarah M." />
            </Floating>
          </div>

          {/* Copy */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <span className="lx-pill mb-6" style={{ color: "var(--teal)" }}>Made for UK care homes</span>
            <h1 className="lx-serif text-[44px] leading-[1.05] md:text-[64px] md:leading-[1.02]" style={{ color: "var(--navy)" }}>
              Your care home, running <em className="italic" style={{ color: "var(--teal)" }}>exactly</em> as it should.
            </h1>
            <p className="text-[17px] md:text-[18px] leading-[1.6] mt-6 mx-auto max-w-[46ch]" style={{ color: "var(--ink-2)" }}>
              Cura connects medication records, care plans, staff rotas and compliance in one place,
              so your team spends more time with residents and less time on admin.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mt-9">
              <a href="#demo" className="lx-btn lx-btn-navy">Book a free demo</a>
              <a href="#safety" className="lx-btn lx-btn-ghost">Try the safety check</a>
            </div>
            <p className="text-[13px] mt-5" style={{ color: "var(--ink-3)" }}>
              Free for homes with up to 8 residents · 30-day trial on every plan
            </p>
          </motion.div>

          {/* Right photo */}
          <div className="hidden lg:block relative h-[470px]">
            <Arch src={photos.nurse.src(500, 700)} alt={photos.nurse.alt} bg="#fde3c4" className="h-[400px] w-[260px] ml-auto" delay={0.25} />
            <Floating delay={0.9} className="top-[190px] -left-10" drift="b"><ReviewChip /></Floating>
            <Floating delay={1.3} className="bottom-2 right-4" drift="a">
              <SmallChip icon={ShieldCheck} tint="#ece6fd" color="#6d4fd1" title="CQC readiness" sub="Updated as you record" />
            </Floating>
          </div>
        </div>

        {/* Mobile photos */}
        <div className="lg:hidden grid grid-cols-2 gap-6 mt-14 px-3">
          <Arch src={photos.holdingHands.src(400, 560)} alt={photos.holdingHands.alt} bg="var(--mint)" className="h-[240px]" />
          <Arch src={photos.nurse.src(400, 560)} alt={photos.nurse.alt} bg="#fde3c4" className="h-[240px] mt-10" delay={0.15} />
        </div>
      </div>
    </section>
  );
}
