"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Check, RotateCcw, Pill } from "lucide-react";
import { Reveal } from "./motion";

type Step = "idle" | "warning" | "held" | "overridden";

const ease = [0.22, 1, 0.36, 1] as const;

function DoseRow({ name, dose, time, state }: { name: string; dose: string; time: string; state: "given" | "due" | "held" | "override" }) {
  const badge = {
    given: { label: "Given", bg: "var(--mint)", fg: "var(--teal)" },
    due: { label: "Due now", bg: "#fdf0d3", fg: "#956111" },
    held: { label: "Held", bg: "#fde6df", fg: "#b83d0b" },
    override: { label: "Given · reason logged", bg: "#eceaf3", fg: "var(--ink-2)" },
  }[state];

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl px-4 py-3" style={{ border: "1px solid var(--line)" }}>
      <div className="flex items-center gap-3">
        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md" style={{ background: "var(--cream-2)", color: "var(--ink-2)" }}>{time}</span>
        <div>
          <p className="text-[14px] font-semibold" style={{ color: "var(--navy)" }}>{name}</p>
          <p className="text-[12px]" style={{ color: "var(--ink-3)" }}>{dose}</p>
        </div>
      </div>
      <motion.span
        key={badge.label}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-[11px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap"
        style={{ background: badge.bg, color: badge.fg }}
      >
        {badge.label}
      </motion.span>
    </div>
  );
}

export default function SafetyDemo() {
  const [step, setStep] = useState<Step>("idle");

  const doseState = step === "held" ? "held" : step === "overridden" ? "override" : "due";

  return (
    <section id="safety" className="py-20 md:py-28">
      <div className="lx-wrap grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <Reveal>
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] mb-5" style={{ color: "var(--coral-ink)" }}>
            Medication safety · try it
          </p>
          <h2 className="lx-serif text-[38px] md:text-[54px] leading-[1.04]" style={{ color: "var(--navy)" }}>
            It speaks up <em className="italic" style={{ color: "var(--teal)" }}>before</em> the dose, not after.
          </h2>
          <p className="text-[17px] leading-[1.65] mt-6 max-w-[46ch]" style={{ color: "var(--ink-2)" }}>
            Every dose is checked against the resident&rsquo;s recorded allergies and the doses already given, at the moment a carer goes to give it.
            Busy shifts are when mistakes happen, so that&rsquo;s when Cura is most careful.
          </p>
          <ol className="mt-8 space-y-3 text-[15px]" style={{ color: "var(--ink-2)" }}>
            {["Press “Give” on Mary’s amoxicillin", "See the allergy warning", "Choose what happens next"].map((t, i) => (
              <li key={t} className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full flex items-center justify-center text-[13px] font-semibold" style={{ background: "var(--navy)", color: "#fff" }}>{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.1} className="relative">
          {/* arch backdrop */}
          <div className="absolute inset-x-6 -top-8 bottom-10 lx-arch-soft" style={{ background: "var(--mint)" }} aria-hidden="true" />

          <div className="relative mx-auto max-w-[460px] pt-10">
            <div className="lx-card p-5 md:p-6" style={{ boxShadow: "0 30px 60px -30px rgba(21,25,63,.35), 0 0 0 1px rgba(21,25,63,.05)" }}>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-bold" style={{ background: "#ece6fd", color: "#6d4fd1" }}>MS</span>
                  <div>
                    <p className="text-[15px] font-semibold" style={{ color: "var(--navy)" }}>Mary Shaw</p>
                    <p className="text-[12px]" style={{ color: "var(--ink-3)" }}>Room 7 · Allergy: penicillin (rash)</p>
                  </div>
                </div>
                <Pill size={18} style={{ color: "var(--teal)" }} />
              </div>

              <div className="space-y-2">
                <DoseRow name="Paracetamol" dose="500mg tablet" time="08:00" state="given" />
                <DoseRow name="Amoxicillin" dose="500mg capsule" time="08:15" state={doseState} />
              </div>

              <div className="mt-4 min-h-[156px]">
                <AnimatePresence mode="wait">
                  {step === "idle" && (
                    <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <button
                        onClick={() => setStep("warning")}
                        className="w-full lx-btn lx-btn-teal !rounded-xl !py-4"
                      >
                        Give Amoxicillin 500mg
                      </button>
                      <p className="text-[12px] text-center mt-3" style={{ color: "var(--ink-3)" }}>
                        Go on, press it.
                      </p>
                    </motion.div>
                  )}

                  {step === "warning" && (
                    <motion.div
                      key="warning"
                      role="alert"
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.4, ease }}
                      className="rounded-2xl p-4"
                      style={{ background: "#fff4ef", boxShadow: "inset 0 0 0 1.5px var(--coral)" }}
                    >
                      <div className="flex gap-3">
                        <motion.span
                          initial={{ rotate: -12 }}
                          animate={{ rotate: [-12, 10, -6, 0] }}
                          transition={{ duration: 0.6 }}
                          className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                          style={{ background: "var(--coral)" }}
                        >
                          <AlertTriangle size={16} color="#fff" />
                        </motion.span>
                        <div>
                          <p className="text-[14px] font-semibold" style={{ color: "var(--navy)" }}>Stop: allergy recorded</p>
                          <p className="text-[13px] leading-snug mt-1" style={{ color: "var(--ink-2)" }}>
                            Mary is allergic to penicillin, and amoxicillin is a penicillin. Hold this dose and check with the prescriber.
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-4">
                        <button onClick={() => setStep("held")} className="lx-btn lx-btn-navy !rounded-xl !py-3 !text-[14px]">Hold dose</button>
                        <button onClick={() => setStep("overridden")} className="lx-btn lx-btn-ghost !rounded-xl !py-3 !text-[14px]">Give with reason</button>
                      </div>
                    </motion.div>
                  )}

                  {(step === "held" || step === "overridden") && (
                    <motion.div
                      key="done"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease }}
                      className="rounded-2xl p-4"
                      style={{ background: "#eef8f5" }}
                    >
                      <div className="flex gap-3">
                        <span className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: "var(--teal)" }}>
                          <Check size={16} color="#fff" />
                        </span>
                        <div>
                          <p className="text-[14px] font-semibold" style={{ color: "var(--navy)" }}>
                            {step === "held" ? "Dose held" : "Given, with a reason recorded"}
                          </p>
                          <p className="text-[13px] leading-snug mt-1" style={{ color: "var(--ink-2)" }}>
                            {step === "held"
                              ? "Logged to Mary’s record with your name and the time, ready for the prescriber to review."
                              : "Your reason is saved to Mary’s record with your name and the time, so the decision is on file."}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setStep("idle")}
                        className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold"
                        style={{ color: "var(--teal)" }}
                      >
                        <RotateCcw size={13} /> Try it again
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
            <p className="text-[12px] text-center mt-4" style={{ color: "var(--ink-3)" }}>
              Demo with example data. No real resident information.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
