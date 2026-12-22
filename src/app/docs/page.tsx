import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import {
  Search,
  Code2,
  Plug,
  Database,
  LayoutDashboard,
  Users,
  Shield,
  Bell,
  UserCircle,
  ClipboardList,
  Pill,
  Map,
  Activity,
  UserCheck,
  Calendar,
  GraduationCap,
  ShieldCheck,
  FileSearch,
  AlertTriangle,
  Heart,
  CreditCard,
  Landmark,
  Package,
  Terminal,
  Webhook,
  Download,
  Lock,
  Smartphone,
  ArrowRight,
  Clock,
  ChevronRight,
} from "lucide-react";

const quickStart = [
  {
    icon: Clock,
    label: "Getting Started",
    desc: "Up and running in 5 minutes",
    badge: "5 min",
    color: "#6d4fd1",
  },
  {
    icon: Code2,
    label: "API Reference",
    desc: "Full REST & GraphQL API docs",
    badge: "Reference",
    color: "#0f766e",
  },
  {
    icon: Plug,
    label: "Integrations Guide",
    desc: "Connect your existing tools",
    badge: "Guide",
    color: "#0f766e",
  },
  {
    icon: Database,
    label: "Data Import",
    desc: "Migrate from your current system",
    badge: "Migration",
    color: "#8f5c10",
  },
];

const categories = [
  {
    title: "Core Platform",
    color: "#6d4fd1",
    items: [
      { icon: LayoutDashboard, label: "Dashboard Overview" },
      { icon: Users,           label: "User Management" },
      { icon: Shield,          label: "Roles & Permissions" },
      { icon: Bell,            label: "Notifications" },
    ],
  },
  {
    title: "Resident Management",
    color: "#0f766e",
    items: [
      { icon: UserCircle,    label: "Resident Profiles" },
      { icon: ClipboardList, label: "Care Plans" },
      { icon: Pill,          label: "Medication (eMAR)" },
      { icon: Map,           label: "Body Map" },
      { icon: Activity,      label: "Vitals" },
    ],
  },
  {
    title: "Staff & HR",
    color: "#0f766e",
    items: [
      { icon: UserCheck,     label: "Staff Profiles" },
      { icon: Calendar,      label: "Rota Management" },
      { icon: Clock,         label: "Leave Management" },
      { icon: GraduationCap, label: "Training Records" },
    ],
  },
  {
    title: "Compliance",
    color: "#8f5c10",
    items: [
      { icon: ShieldCheck,    label: "CQC Readiness" },
      { icon: FileSearch,     label: "Audit Trail" },
      { icon: AlertTriangle,  label: "Incident Reporting" },
      { icon: Heart,          label: "Safeguarding" },
    ],
  },
  {
    title: "Finance",
    color: "#f2694b",
    items: [
      { icon: CreditCard, label: "Billing & Invoicing" },
      { icon: Landmark,   label: "Funding Sources" },
      { icon: Package,    label: "Pharmacy Stock" },
    ],
  },
  {
    title: "Technical",
    color: "#0f766e",
    items: [
      { icon: Terminal,    label: "API Reference" },
      { icon: Webhook,     label: "Webhooks" },
      { icon: Download,    label: "Data Export" },
      { icon: Lock,        label: "SSO Setup" },
      { icon: Smartphone,  label: "Mobile App" },
    ],
  },
];

export default function DocsPage() {
  return (
    <SiteShell>

      {/* Hero */}
      <PageHero
        eyebrow="Documentation"
        title={<>Cura{" "}<em className="italic" style={{ color: "var(--teal)" }}>Documentation</em></>}
        lead={<>Everything you need to get the most out of Cura. Guides, API references, and in-depth articles for every feature.</>}
        align="center"
      />

      <section className="pt-2 pb-20 relative overflow-hidden">

        <div className="max-w-4xl mx-auto px-6 text-center relative">
          

          {/* Search bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--ink-2)] pointer-events-none"
            />
            <input aria-label="Search documentation"
              type="text"
              placeholder="Search documentation…"
              className="w-full pl-14 pr-6 py-4 rounded-2xl text-[var(--navy)] placeholder:text-[var(--ink-3)] text-lg outline-none focus:ring-2 focus:ring-[var(--teal)]/30 transition-all"
              style={{
                background: "#ffffff",
                border: "1px solid var(--line)",
              }}
            />
            <kbd
              className="absolute right-5 top-1/2 -translate-y-1/2 text-xs text-[var(--ink-3)] px-2 py-1 rounded"
              style={{ border: "1px solid var(--line)" }}
            >
              ⌘K
            </kbd>
          </div>
        </div>
      </section>

      {/* Quick start */}
      <section className="pb-20 max-w-7xl mx-auto px-6">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--ink-2)] mb-6">
          Quick Start
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickStart.map(({ icon: Icon, label, desc, badge, color }) => (
            <a
              key={label}
              href={label === "API Reference" ? "/docs/api" : "/help"}
              className="glass glass-hover rounded-2xl p-6 group cursor-pointer"
              style={{ border: "1px solid var(--line)" }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${color}22`, border: `1px solid ${color}44` }}
              >
                <Icon size={20} style={{ color }} />
              </div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[var(--navy)] font-semibold text-sm">{label}</span>
                <span
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{ background: `${color}22`, color }}
                >
                  {badge}
                </span>
              </div>
              <p className="text-[var(--ink-2)] text-xs leading-relaxed">{desc}</p>
              <div className="mt-4 flex items-center gap-1 text-xs" style={{ color }}>
                Read guide <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="pb-24 max-w-7xl mx-auto px-6">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--ink-2)] mb-6">
          Browse by Category
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map(({ title, color, items }) => (
            <div
              key={title}
              className="glass rounded-2xl p-6"
              style={{ border: "1px solid var(--line)" }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: color, boxShadow: `0 0 8px ${color}` }}
                />
                <h3 className="text-[var(--navy)] font-semibold">{title}</h3>
              </div>
              <ul className="space-y-1">
                {items.map(({ icon: Icon, label }) => (
                  <li key={label}>
                    <a
                      href={label === "API Reference" || label === "Webhooks" ? "/docs/api" : "/help"}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[var(--ink-2)] hover:text-[var(--teal)] hover:bg-white/5 transition-all group"
                    >
                      <Icon size={15} style={{ color }} className="shrink-0" />
                      <span className="text-sm">{label}</span>
                      <ChevronRight
                        size={13}
                        className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ color }}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Support CTA */}
      <section className="pb-24 max-w-7xl mx-auto px-6">
        <div
          className="glass rounded-3xl p-10 text-center relative overflow-hidden"
          style={{ border: "1px solid rgba(109, 79, 209,0.25)" }}
        >
          <div className="relative">
            <h3 className="text-2xl font-bold text-[var(--navy)] mb-3">
              Can&apos;t find what you&apos;re looking for?
            </h3>
            <p className="text-[var(--ink-2)] mb-6 max-w-md mx-auto">
              Our support team is on hand to help with any questions not covered in the docs.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-white font-semibold glow-button"
              style={{ background: "var(--navy)" }}
            >
              Contact Support
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      </SiteShell>
  );
}
