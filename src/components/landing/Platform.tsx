"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./motion";
import { Pill, HeartHandshake, CalendarDays, ClipboardList, ShieldCheck, UserCheck, Plus, Minus, ArrowRight } from "lucide-react";

type Status = "done" | "pending" | "upcoming";
type Row = { primary: string; meta?: string; detail: string; status: Status };

const modules: {
  key: string;
  icon: typeof Pill;
  title: string;
  body: string;
  screen: { nav: string; title: string; subtitle: string; rows: Row[] };
}[] = [
  {
    key: "meds",
    icon: Pill,
    title: "Medication & eMAR",
    body: "Prompts each dose as its window opens, checks it against recorded allergies, doses already given and PRN limits, and flags missed or late doses while there's still time to act. Stock alerts and pharmacy audit trails are built in.",
    screen: {
      nav: "Medication",
      title: "Today's medication round",
      subtitle: "Wing B · 4 of 6 complete",
      rows: [
        { primary: "Agnes T.", meta: "08:00", detail: "Metformin 500mg", status: "done" },
        { primary: "Robert K.", meta: "09:00", detail: "Amlodipine 5mg", status: "done" },
        { primary: "Mary S.", meta: "10:00", detail: "Warfarin 3mg", status: "pending" },
        { primary: "John B.", meta: "12:00", detail: "Lisinopril 10mg", status: "upcoming" },
      ],
    },
  },
  {
    key: "care",
    icon: HeartHandshake,
    title: "Care plans",
    body: "Plans that change when the resident does. Cura prompts reviews at the right time, writes a plain-English summary for staff to check, and uses CQC-aligned templates.",
    screen: {
      nav: "Residents",
      title: "Edith K. · Care plan",
      subtitle: "Next review in 6 days",
      rows: [
        { primary: "Mobility", detail: "High support, bed-to-chair", status: "done" },
        { primary: "Nutrition", detail: "Pureed diet, 1800 kcal", status: "done" },
        { primary: "Cognition", detail: "Mild decline, monitor weekly", status: "pending" },
        { primary: "Social", detail: "Group activity 3× a week", status: "upcoming" },
      ],
    },
  },
  {
    key: "rota",
    icon: CalendarDays,
    title: "Rotas & shifts",
    body: "Build skill-matched rotas in minutes. Cura spots gaps, offers shifts to qualified staff within working time rules, and gives your team their schedule on their phone.",
    screen: {
      nav: "Rota",
      title: "This week's rota",
      subtitle: "1 gap to fill",
      rows: [
        { primary: "Mon–Wed", meta: "Day", detail: "6 staff assigned", status: "done" },
        { primary: "Mon–Wed", meta: "Night", detail: "3 staff assigned", status: "done" },
        { primary: "Thu–Fri", meta: "Day", detail: "5 staff, 1 gap", status: "pending" },
        { primary: "Weekend", meta: "All", detail: "Cover confirmed", status: "done" },
      ],
    },
  },
  {
    key: "tasks",
    icon: ClipboardList,
    title: "Tasks & handover",
    body: "Recurring routines, assigned to people or teams, with alerts when anything is missed. Night staff log once; the day team sees what needs attention first.",
    screen: {
      nav: "Tasks",
      title: "Today's task board",
      subtitle: "Updated 2 minutes ago",
      rows: [
        { primary: "Morning round", meta: "07:30", detail: "All residents checked", status: "done" },
        { primary: "Pressure relief", meta: "10:00", detail: "14 of 14 complete", status: "done" },
        { primary: "Hydration check", meta: "13:00", detail: "In progress", status: "pending" },
        { primary: "Evening meds", meta: "18:00", detail: "Scheduled", status: "upcoming" },
      ],
    },
  },
  {
    key: "compliance",
    icon: ShieldCheck,
    title: "Compliance & CQC",
    body: "Audit trails are written as you work and mapped to the CQC key questions, so you always know where you stand and can find the evidence fast.",
    screen: {
      nav: "Compliance",
      title: "Compliance overview",
      subtitle: "Mapped to CQC key questions",
      rows: [
        { primary: "Safe", detail: "Evidence up to date", status: "done" },
        { primary: "Effective", detail: "Evidence up to date", status: "done" },
        { primary: "Responsive", detail: "Evidence up to date", status: "done" },
        { primary: "Well-led", detail: "2 policies due for review", status: "pending" },
      ],
    },
  },
  {
    key: "hr",
    icon: UserCheck,
    title: "Staff & HR",
    body: "Recruitment, digital onboarding, leave, training records and DBS checks in one place, without the spreadsheets.",
    screen: {
      nav: "Staff",
      title: "Staff overview",
      subtitle: "48 on shift today",
      rows: [
        { primary: "Sarah M.", meta: "Senior Carer", detail: "On shift", status: "done" },
        { primary: "James O.", meta: "Nurse", detail: "Annual leave", status: "upcoming" },
        { primary: "Priya K.", meta: "Coordinator", detail: "On shift", status: "done" },
        { primary: "Tom H.", meta: "Support Worker", detail: "DBS renewal due", status: "pending" },
      ],
    },
  },
];

const statusStyle: Record<Status, { label: string; bg: string; fg: string }> = {
  done: { label: "Done", bg: "var(--mint)", fg: "var(--teal)" },
  pending: { label: "Needs attention", bg: "#fde6df", fg: "#c2410c" },
  upcoming: { label: "Upcoming", bg: "#eceaf3", fg: "var(--ink-3)" },
};

const navItems = ["Home", "Residents", "Medication", "Rota", "Tasks", "Compliance", "Staff"];

function Screen({ screen }: { screen: (typeof modules)[number]["screen"] }) {
  return (
    <div className="rounded-2xl overflow-hidden bg-white" style={{ boxShadow: "0 30px 60px -30px rgba(21,25,63,.35), 0 0 0 1px rgba(21,25,63,.06)" }}>
      <div className="flex items-center justify-between px-4 h-11" style={{ background: "var(--navy)" }}>
        <span className="lx-serif text-white text-[17px]">Cura</span>
        <span className="text-[11px] text-white/60">Elmbridge Care Home</span>
      </div>
      <div className="grid grid-cols-[150px_1fr] min-h-[360px]">
        <aside className="hidden sm:block border-r py-4 px-3" style={{ borderColor: "var(--line)", background: "#fbf9f5" }}>
          {navItems.map((n) => (
            <div
              key={n}
              className="text-[12.5px] px-2.5 py-1.5 rounded-lg mb-0.5"
              style={n === screen.nav ? { background: "var(--mint)", color: "var(--teal)", fontWeight: 600 } : { color: "var(--ink-2)" }}
            >
              {n}
            </div>
          ))}
        </aside>
        <div className="p-5 col-span-2 sm:col-span-1">
          <p className="text-[16px] font-semibold" style={{ color: "var(--navy)" }}>{screen.title}</p>
          <p className="text-[12.5px] mb-4" style={{ color: "var(--ink-3)" }}>{screen.subtitle}</p>
          <div className="space-y-2">
            {screen.rows.map((r, i) => {
              const s = statusStyle[r.status];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.1 + i * 0.07 }}
                  className="flex items-center justify-between gap-3 rounded-xl px-3.5 py-3"
                  style={{ border: "1px solid var(--line)" }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {r.meta && (
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md shrink-0" style={{ background: "var(--cream-2)", color: "var(--ink-2)" }}>
                        {r.meta}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-semibold truncate" style={{ color: "var(--navy)" }}>{r.primary}</p>
                      <p className="text-[12px] truncate" style={{ color: "var(--ink-3)" }}>{r.detail}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0" style={{ background: s.bg, color: s.fg }}>
                    {s.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

const STEP_MS = 7000;

export default function Platform() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manual, setManual] = useState(false);
  const reduce = useReducedMotion();
  const auto = !reduce && !paused && !manual;

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % modules.length), STEP_MS);
    return () => clearTimeout(t);
  }, [auto, active]);

  const choose = (i: number) => {
    setActive(i);
    setManual(true); // stop auto-advance once the visitor takes over
  };

  return (
    <section id="platform" className="py-20 md:py-28">
      <div className="lx-wrap">
        <div className="rounded-[32px] px-5 py-12 md:p-16" style={{ background: "#eaf5f1" }}>
          <Reveal className="text-center max-w-[620px] mx-auto mb-12 md:mb-16">
            <span className="lx-pill mb-5" style={{ color: "var(--teal)" }}>The platform</span>
            <h2 className="lx-serif text-[38px] md:text-[52px] leading-[1.05]" style={{ color: "var(--navy)" }}>
              Six modules. One system. No double entry.
            </h2>
            <p className="text-[17px] mt-5" style={{ color: "var(--ink-2)" }}>
              Everything links up: a dose given updates the care record, a rota change reaches the right phones,
              and every action lands in the audit trail.
            </p>
          </Reveal>

          <div
            className="grid lg:grid-cols-[minmax(0,420px)_1fr] gap-10 lg:gap-14 items-start"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div>
              {modules.map((m, i) => {
                const open = i === active;
                return (
                  <div key={m.key} className="relative border-b" style={{ borderColor: "rgba(21,25,63,.12)" }}>
                    {open && auto && (
                      <span
                        key={`p-${active}`}
                        className="lx-progress absolute left-0 -bottom-px h-[2px] w-full"
                        style={{ background: "var(--teal)", animationDuration: `${STEP_MS}ms` }}
                        aria-hidden="true"
                      />
                    )}
                    <button
                      onClick={() => choose(i)}
                      aria-expanded={open}
                      className="w-full flex items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="flex items-center gap-3">
                        <m.icon size={20} style={{ color: open ? "var(--teal)" : "var(--ink-3)" }} />
                        <span className="text-[19px] font-semibold" style={{ color: "var(--navy)" }}>{m.title}</span>
                      </span>
                      <span
                        className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                        style={{ border: "1px solid rgba(21,25,63,.25)", color: "var(--navy)" }}
                      >
                        {open ? <Minus size={14} /> : <Plus size={14} />}
                      </span>
                    </button>
                    {open && (
                      <motion.div
                        className="pb-6 pl-8"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="text-[15px] leading-[1.65]" style={{ color: "var(--ink-2)" }}>{m.body}</p>
                        <a href="/features" className="inline-flex items-center gap-1.5 mt-4 text-[14px] font-semibold" style={{ color: "var(--teal)" }}>
                          Learn more <ArrowRight size={14} />
                        </a>
                        <div className="lg:hidden mt-6"><Screen screen={m.screen} /></div>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="hidden lg:block sticky top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={modules[active].key}
                  initial={{ opacity: 0, y: 16, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.985 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Screen screen={modules[active].screen} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
