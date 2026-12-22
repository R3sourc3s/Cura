import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import {
  Play,
  Calendar,
  Clock,
  Users,
  Eye,
  Mail,
  Mic,
} from "lucide-react";

const upcoming = [
  {
    title: "CQC Inspection Readiness: Live Q&A",
    date: "June 5, 2025",
    time: "14:00 BST",
    duration: "45 min",
    speaker: "Sarah Chen",
    role: "Head of Compliance, Cura",
    tag: "Compliance",
    tagColor: "#b7791f",
    spots: 142,
  },
  {
    title: "Getting the Most from AI Care Plans",
    date: "June 19, 2025",
    time: "10:00 BST",
    duration: "30 min",
    speaker: "Dr. James Okoro",
    role: "Clinical Lead, Cura",
    tag: "AI & Innovation",
    tagColor: "#6d4fd1",
    spots: 89,
  },
  {
    title: "Medication Safety Workshop",
    date: "July 3, 2025",
    time: "14:00 BST",
    duration: "60 min",
    speaker: "Fiona Clarke",
    role: "Pharmacist Partner",
    tag: "Medications",
    tagColor: "#0d9488",
    spots: 230,
  },
];

const past = [
  {
    title: "Introduction to Cura's Compliance Engine",
    date: "Apr 10, 2025",
    views: "847",
    duration: "38 min",
    tag: "Compliance",
    tagColor: "#b7791f",
  },
  {
    title: "eMAR Best Practices for Nursing Homes",
    date: "Mar 27, 2025",
    views: "1,203",
    duration: "52 min",
    tag: "Medications",
    tagColor: "#0d9488",
  },
  {
    title: "Digital Transformation in UK Care",
    date: "Mar 13, 2025",
    views: "2,104",
    duration: "44 min",
    tag: "Strategy",
    tagColor: "#0d9488",
  },
  {
    title: "Setting Up Your First Rota",
    date: "Feb 27, 2025",
    views: "678",
    duration: "29 min",
    tag: "Staff Management",
    tagColor: "#f2694b",
  },
];

export default function WebinarsPage() {
  return (
    <SiteShell>

      {/* Hero */}
      <PageHero
        eyebrow="Live & On-Demand"
        title={<>Learn from{" "}<em className="italic" style={{ color: "var(--teal)" }}>care home experts</em></>}
        lead={<>Free live webinars and on-demand recordings covering compliance, medication safety, digital transformation, and everything Cura.</>}
        align="center"
      />

      <section className="pt-2 pb-20 relative overflow-hidden">

        <div className="max-w-4xl mx-auto px-6 text-center relative">
          

          <div className="flex items-center justify-center gap-8 text-sm text-[var(--ink-2)]">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span>3 upcoming sessions</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye size={14} />
              <span>4,000+ total views</span>
            </div>
            <div className="flex items-center gap-2">
              <Users size={14} />
              <span>Always free</span>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming webinars */}
      <section className="pb-20 max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <h2 className="text-[var(--navy)] font-semibold text-xl">Upcoming Webinars</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {upcoming.map((w) => (
            <div
              key={w.title}
              className="glass glass-hover rounded-2xl p-6 flex flex-col"
              style={{ border: "1px solid var(--line)" }}
            >
              <div className="flex items-start justify-between mb-4">
                <span
                  className="text-xs font-medium px-2.5 py-1 rounded-full"
                  style={{
                    background: `${w.tagColor}22`,
                    color: w.tagColor,
                    border: `1px solid ${w.tagColor}44`,
                  }}
                >
                  {w.tag}
                </span>
                <span className="text-xs text-green-400 flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  {w.spots} spots left
                </span>
              </div>

              <h3 className="text-[var(--navy)] font-semibold text-lg mb-4 leading-snug flex-1">
                {w.title}
              </h3>

              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-[var(--ink-2)]">
                  <Calendar size={14} className="text-[var(--ink-2)] shrink-0" />
                  {w.date} at {w.time}
                </div>
                <div className="flex items-center gap-2 text-sm text-[var(--ink-2)]">
                  <Clock size={14} className="text-[var(--ink-2)] shrink-0" />
                  {w.duration}
                </div>
                <div className="flex items-center gap-2 text-sm text-[var(--ink-2)]">
                  <Mic size={14} className="text-[var(--ink-2)] shrink-0" />
                  {w.speaker} &mdash; {w.role}
                </div>
              </div>

              <button
                className="w-full py-3 rounded-xl text-white font-semibold text-sm transition-all hover:opacity-90"
                style={{ background: "var(--navy)" }}
              >
                Register Free
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Past webinars */}
      <section className="pb-24 max-w-7xl mx-auto px-6">
        <h2 className="text-[var(--navy)] font-semibold text-xl mb-8">Past Recordings</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {past.map((w) => (
            <div
              key={w.title}
              className="glass glass-hover rounded-2xl p-6 flex items-center gap-5 group"
              style={{ border: "1px solid var(--line)" }}
            >
              {/* Thumbnail placeholder */}
              <div
                className="w-20 h-14 rounded-xl shrink-0 flex items-center justify-center relative overflow-hidden"
                style={{ background: "rgba(109, 79, 209,0.15)" }}
              >
                <Play size={22} className="text-purple-300 group-hover:scale-110 transition-transform" fill="rgba(167,139,250,0.7)" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full shrink-0"
                    style={{
                      background: `${w.tagColor}22`,
                      color: w.tagColor,
                    }}
                  >
                    {w.tag}
                  </span>
                </div>
                <h3 className="text-[var(--navy)] text-sm font-medium leading-snug mb-1 truncate">
                  {w.title}
                </h3>
                <div className="flex items-center gap-3 text-xs text-[var(--ink-2)]">
                  <span>{w.date}</span>
                  <span>·</span>
                  <span>{w.duration}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Eye size={11} />
                    {w.views}
                  </span>
                </div>
              </div>

              <button
                className="shrink-0 flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg text-purple-300 hover:text-[var(--teal)] transition-colors"
                style={{ border: "1px solid rgba(109, 79, 209,0.3)" }}
              >
                <Play size={11} fill="currentColor" />
                Watch
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter signup */}
      <section className="pb-24 max-w-7xl mx-auto px-6">
        <div
          className="glass rounded-3xl p-10 md:p-14 relative overflow-hidden text-center"
          style={{ border: "1px solid rgba(109, 79, 209,0.25)" }}
        >
          <div className="relative max-w-xl mx-auto">
            <Mail size={32} className="text-purple-400 mx-auto mb-4" />
            <h3 className="text-2xl md:text-3xl font-bold text-[var(--navy)] mb-3">
              Never miss a session
            </h3>
            <p className="text-[var(--ink-2)] mb-8">
              Get notified when new webinars are announced — plus exclusive early-access links for
              subscribers.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-5 py-3 rounded-xl text-[var(--navy)] placeholder:text-[var(--ink-3)] outline-none text-sm focus:ring-2 focus:ring-[var(--teal)]/30 transition-all"
                style={{
                  background: "#ffffff",
                  border: "1px solid var(--line)",
                }}
              />
              <button
                className="px-6 py-3 rounded-xl text-white font-semibold text-sm glow-button shrink-0"
                style={{ background: "var(--navy)" }}
              >
                Subscribe
              </button>
            </div>
            <p className="text-[var(--ink-3)] text-xs mt-4">
              No spam. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>

      </SiteShell>
  );
}
