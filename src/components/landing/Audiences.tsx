import { LayoutDashboard, Smartphone, Heart, Check, AlertTriangle } from "lucide-react";
import { Reveal } from "./motion";

function ManagerScene() {
  const stats = [
    ["Residents", "42"],
    ["Rounds done", "3 of 4"],
    ["On shift", "11"],
    ["Reviews due", "2"],
  ];
  return (
    <div className="w-full max-w-[230px] rounded-2xl bg-white p-3" style={{ boxShadow: "0 20px 40px -24px rgba(21,25,63,.4)" }}>
      <p className="text-[11px] font-semibold mb-2" style={{ color: "var(--ink-3)" }}>Today · Elmbridge</p>
      <div className="grid grid-cols-2 gap-1.5">
        {stats.map(([k, v]) => (
          <div key={k} className="rounded-lg px-2.5 py-2" style={{ background: "var(--cream)" }}>
            <p className="text-[10px]" style={{ color: "var(--ink-3)" }}>{k}</p>
            <p className="text-[14px] font-semibold" style={{ color: "var(--navy)" }}>{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-2 rounded-lg px-2.5 py-2 flex items-center gap-2" style={{ background: "#fff4ef" }}>
        <AlertTriangle size={12} style={{ color: "var(--coral)" }} />
        <p className="text-[11px] font-medium" style={{ color: "var(--navy)" }}>Margaret H. care plan overdue</p>
      </div>
    </div>
  );
}

function CarerScene() {
  const tasks: [string, string, boolean][] = [
    ["07:30", "Morning round", true],
    ["10:00", "Pressure relief", true],
    ["13:00", "Hydration check", false],
  ];
  return (
    <div className="w-[170px] rounded-[26px] p-2" style={{ background: "var(--navy)", boxShadow: "0 20px 40px -20px rgba(21,25,63,.5)" }}>
      <div className="rounded-[20px] bg-white px-3 pt-4 pb-3">
        <div className="mx-auto w-10 h-1 rounded-full mb-3" style={{ background: "var(--line)" }} />
        <p className="text-[10px] font-semibold" style={{ color: "var(--ink-3)" }}>My shift · Wing B</p>
        <p className="text-[13px] font-semibold mb-2" style={{ color: "var(--navy)" }}>Next: Hydration</p>
        <div className="space-y-1.5">
          {tasks.map(([t, n, done]) => (
            <div key={n} className="flex items-center gap-2 rounded-lg px-2 py-1.5" style={{ background: done ? "var(--cream)" : "#fdf0d3" }}>
              <span className="w-3.5 h-3.5 rounded-full flex items-center justify-center" style={{ background: done ? "var(--teal)" : "#fff", border: done ? "none" : "1.5px solid #c9a14a" }}>
                {done && <Check size={9} color="#fff" strokeWidth={3} />}
              </span>
              <div>
                <p className="text-[10px] font-semibold leading-tight" style={{ color: "var(--navy)" }}>{n}</p>
                <p className="text-[9px] leading-tight" style={{ color: "var(--ink-3)" }}>{t}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FamilyScene() {
  return (
    <div className="w-full max-w-[240px] space-y-2">
      <div className="rounded-2xl rounded-bl-md bg-white p-3.5" style={{ boxShadow: "0 20px 40px -24px rgba(21,25,63,.4)" }}>
        <p className="text-[11px] font-semibold mb-1" style={{ color: "var(--teal)" }}>Update about Mum · 4:12pm</p>
        <p className="text-[13px] leading-snug" style={{ color: "var(--navy)" }}>
          Joined the afternoon music group and ate well at tea. She asked about your visit on Sunday.
        </p>
      </div>
      <div className="flex justify-end">
        <span className="rounded-full bg-white px-3 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5" style={{ color: "var(--navy)" }}>
          <Heart size={12} fill="var(--coral)" stroke="var(--coral)" /> Thank you!
        </span>
      </div>
    </div>
  );
}

const audiences = [
  {
    icon: LayoutDashboard,
    title: "For managers",
    lead: "The whole home on one screen",
    body: "Live medication, care plan, staffing and compliance status, with the things that need you sorted to the top.",
    Scene: ManagerScene,
    bg: "#fbf3e2",
    arch: "#f6dfae",
  },
  {
    icon: Smartphone,
    title: "For carers",
    lead: "What they need, where they are",
    body: "Rounds, tasks and notes on a phone or tablet at the point of care, plus their own schedule and shift offers.",
    Scene: CarerScene,
    bg: "#eaf5f1",
    arch: "#c4e8dd",
  },
  {
    icon: Heart,
    title: "For families",
    lead: "Peace of mind, without the phone calls",
    body: "A family portal that shares the updates you choose, so relatives feel involved and your office gets fewer calls.",
    Scene: FamilyScene,
    bg: "#f3eefc",
    arch: "#ddd1f7",
  },
];

export default function Audiences() {
  return (
    <section className="py-20 md:py-28">
      <div className="lx-wrap">
        <Reveal className="grid md:grid-cols-[1.3fr_1fr] gap-6 md:gap-16 items-end mb-12">
          <h2 className="lx-serif text-[38px] md:text-[54px] leading-[1.04]" style={{ color: "var(--navy)" }}>
            Everyone sees what they need, and <em className="italic" style={{ color: "var(--teal)" }}>nothing</em> they don&rsquo;t.
          </h2>
          <p className="text-[17px] leading-[1.6] md:pb-2" style={{ color: "var(--ink-2)" }}>
            One system with three views: the office, the floor and the family, each shaped around the job in hand.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5">
          {audiences.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.08}>
              <div className="rounded-3xl p-4 pb-7 h-full flex flex-col" style={{ background: a.bg }}>
                <div className="flex items-center gap-2.5 px-2 pt-1 pb-4">
                  <a.icon size={18} style={{ color: "var(--teal)" }} />
                  <span className="text-[18px] font-semibold" style={{ color: "var(--navy)" }}>{a.title}</span>
                </div>
                <div className="lx-arch-soft h-[260px] flex items-end justify-center px-9 pb-6" style={{ background: a.arch }}>
                  <a.Scene />
                </div>
                <div className="px-2 pt-6">
                  <p className="text-[15px] font-semibold" style={{ color: "var(--navy)" }}>{a.lead}</p>
                  <p className="text-[15px] leading-[1.6] mt-2" style={{ color: "var(--ink-2)" }}>{a.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
