"use client";

import { useEffect, useState, useCallback } from "react";
import { BarChart2, RefreshCw, AlertTriangle, Pill, UserCheck, ClipboardList, TrendingUp } from "lucide-react";

interface KPI {
  residents: {
    total: number; active: number; occupancy_pct: number;
    admitted_last_30: number; discharged_last_30: number;
    risk_breakdown: { critical: number; high: number; medium: number; low: number };
    avg_ai_risk_score: number;
  };
  incidents: {
    last_30_days: number; last_90_days: number; open: number;
    critical_last_30: number;
    by_type: { incident_type: string; count: number }[];
  };
  medications: { low_stock_count: number };
  staff: { total: number; by_role: { role: string; count: number }[]; pending_leave: number };
  care: { overdue_reviews: number; critical_handovers_last_30: number };
}

function OccupancyRing({ pct }: { pct: number }) {
  const r = 36; const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  const color = pct >= 90 ? "var(--c-green)" : pct >= 70 ? "var(--c-amber)" : "var(--c-red)";
  return (
    <svg width="96" height="96" className="mx-auto">
      <circle cx="48" cy="48" r={r} fill="none" stroke="var(--border)" strokeWidth="8" />
      <circle cx="48" cy="48" r={r} fill="none" stroke={color} strokeWidth="8"
        strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
        transform="rotate(-90 48 48)" style={{ transition: "stroke-dasharray 0.6s ease" }} />
      <text x="48" y="53" textAnchor="middle" fill={color} fontSize="16" fontWeight="bold">{pct}%</text>
    </svg>
  );
}

function MiniBar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
      </div>
      <span className="text-xs w-6 text-right font-mono" style={{ color: "var(--text-secondary)" }}>{value}</span>
    </div>
  );
}

const ROLE_LABELS: Record<string, string> = {
  admin: "Admin", manager: "Manager", nurse: "Nurse", carer: "Carer", hr: "HR",
};

const INCIDENT_TYPE_LABELS: Record<string, string> = {
  fall: "Falls", medication_error: "Med Errors", near_miss: "Near Misses",
  behaviour: "Behaviour", injury: "Injuries", other: "Other",
};

export default function KPIPage() {
  const [data, setData] = useState<KPI | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/v1/residents/analytics/kpi/", { credentials: "include" })
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (d) { setData(d); setLastUpdated(new Date()); } })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
    const t = setInterval(load, 300_000);
    return () => clearInterval(t);
  }, [load]);

  if (loading && !data) return (
    <div className="flex justify-center items-center h-64">
      <div className="w-8 h-8 rounded-full border-2 border-[#0d9488] border-t-transparent animate-spin" />
    </div>
  );

  if (!data) return null;

  const { residents, incidents, medications, staff, care } = data;
  const riskTotal = residents.risk_breakdown.critical + residents.risk_breakdown.high +
    residents.risk_breakdown.medium + residents.risk_breakdown.low || 1;

  return (
    <div className="space-y-5 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(13, 148, 136,0.12)", border: "1px solid rgba(13, 148, 136,0.2)" }}>
            <BarChart2 size={16} style={{ color: "var(--c-teal)" }} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">Analytics & KPIs</h1>
            {lastUpdated && <p className="text-xs" style={{ color: "var(--text-muted)" }}>Updated {lastUpdated.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</p>}
          </div>
        </div>
        <button onClick={load} disabled={loading}
          className="flex items-center gap-2 px-3 py-1.5 text-sm rounded-xl disabled:opacity-50"
          style={{ background: "var(--input-bg)", color: "var(--text-secondary)", border: "1px solid var(--border-strong)" }}>
          <RefreshCw size={13} className={loading ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      {/* Top metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Occupancy */}
        <div className="rounded-2xl p-5 text-center" style={{ background: "var(--bg-card)", border: "1px solid var(--border-strong)" }}>
          <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-muted)" }}>Occupancy</p>
          <OccupancyRing pct={residents.occupancy_pct} />
          <p className="text-xs mt-2" style={{ color: "var(--text-muted)" }}>{residents.active} of {residents.total} beds</p>
        </div>

        {[
          { icon: AlertTriangle, label: "Open Incidents", value: incidents.open, sub: `${incidents.last_30_days} this month`, color: incidents.open > 5 ? "var(--c-red)" : "var(--c-amber)" },
          { icon: Pill, label: "Low Stock Meds", value: medications.low_stock_count, sub: "need reordering", color: medications.low_stock_count > 0 ? "var(--c-red)" : "var(--c-green)" },
          { icon: ClipboardList, label: "Overdue Reviews", value: care.overdue_reviews, sub: "care plans", color: care.overdue_reviews > 0 ? "var(--c-orange)" : "var(--c-green)" },
        ].map(({ icon: Icon, label, value, sub, color }) => (
          <div key={label} className="rounded-2xl p-5" style={{ background: "var(--bg-card)", border: "1px solid var(--border-strong)" }}>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>{label}</p>
              <Icon size={14} style={{ color }} />
            </div>
            <p className="text-4xl font-bold" style={{ color }}>{value}</p>
            <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{sub}</p>
          </div>
        ))}
      </div>

      {/* Risk Breakdown */}
      <div className="rounded-2xl p-5" style={{ background: "var(--bg-card)", border: "1px solid var(--border-strong)" }}>
        <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--text-muted)" }}>Resident Risk Breakdown</p>
        <div className="flex h-8 rounded-xl overflow-hidden gap-0.5">
          {[
            { key: "critical" as const, color: "var(--c-red)", label: "Critical" },
            { key: "high" as const, color: "var(--c-orange)", label: "High" },
            { key: "medium" as const, color: "var(--c-amber)", label: "Medium" },
            { key: "low" as const, color: "var(--c-teal)", label: "Low" },
          ].map(({ key, color, label }) => {
            const count = residents.risk_breakdown[key];
            const pct = (count / riskTotal) * 100;
            return pct > 0 ? (
              <div key={key} style={{ width: `${pct}%`, background: color, minWidth: count > 0 ? 8 : 0 }}
                className="flex items-center justify-center text-xs font-bold text-white transition-all"
                title={`${label}: ${count}`}>
                {pct > 8 ? count : ""}
              </div>
            ) : null;
          })}
        </div>
        <div className="flex gap-6 mt-3">
          {[
            { key: "critical" as const, color: "var(--c-red)", label: "Critical" },
            { key: "high" as const, color: "var(--c-orange)", label: "High" },
            { key: "medium" as const, color: "var(--c-amber)", label: "Medium" },
            { key: "low" as const, color: "var(--c-teal)", label: "Low" },
          ].map(({ key, color, label }) => (
            <div key={key} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
              <span className="text-xs" style={{ color: "var(--text-secondary)" }}>{label}: <strong style={{ color: "var(--text-primary)" }}>{residents.risk_breakdown[key]}</strong></span>
            </div>
          ))}
          <div className="ml-auto text-xs" style={{ color: "var(--text-muted)" }}>Avg AI risk: <strong style={{ color: "var(--c-teal)" }}>{residents.avg_ai_risk_score}/100</strong></div>
        </div>
      </div>

      {/* Bottom 3 columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Staff */}
        <div className="rounded-2xl p-5" style={{ background: "var(--bg-card)", border: "1px solid var(--border-strong)" }}>
          <div className="flex items-center gap-2 mb-4">
            <UserCheck size={14} style={{ color: "var(--c-teal)" }} />
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>Staff Overview</p>
          </div>
          <p className="text-3xl font-bold text-white mb-1">{staff.total}</p>
          <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>active staff members</p>
          <div className="space-y-2.5">
            {staff.by_role.map(({ role, count }) => (
              <div key={role}>
                <div className="flex justify-between text-xs mb-1">
                  <span style={{ color: "var(--text-secondary)" }}>{ROLE_LABELS[role] ?? role}</span>
                  <span style={{ color: "var(--text-secondary)" }}>{count}</span>
                </div>
                <MiniBar value={count} max={staff.total} color="var(--c-teal)" />
              </div>
            ))}
          </div>
          {staff.pending_leave > 0 && (
            <div className="mt-3 px-3 py-2 rounded-xl text-xs" style={{ background: "rgba(251,146,60,0.1)", color: "var(--c-orange)" }}>
              {staff.pending_leave} pending leave request{staff.pending_leave > 1 ? "s" : ""}
            </div>
          )}
        </div>

        {/* Care Quality */}
        <div className="rounded-2xl p-5" style={{ background: "var(--bg-card)", border: "1px solid var(--border-strong)" }}>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={14} style={{ color: "var(--c-teal)" }} />
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>Care Quality</p>
          </div>
          <div className="space-y-4">
            {[
              { label: "Overdue Care Plan Reviews", value: care.overdue_reviews, color: care.overdue_reviews > 0 ? "var(--c-red)" : "var(--c-green)", good: care.overdue_reviews === 0 },
              { label: "Critical Handovers (30d)", value: care.critical_handovers_last_30, color: care.critical_handovers_last_30 > 3 ? "var(--c-red)" : "var(--c-amber)", good: false },
              { label: "Residents Admitted (30d)", value: residents.admitted_last_30, color: "var(--c-teal2)", good: false },
              { label: "Residents Discharged (30d)", value: residents.discharged_last_30, color: "var(--c-teal)", good: false },
            ].map(({ label, value, color, good }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-xs" style={{ color: "var(--text-secondary)" }}>{label}</span>
                <span className="text-sm font-bold" style={{ color: good ? "var(--c-green)" : color }}>{value}</span>
              </div>
            ))}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span style={{ color: "var(--text-secondary)" }}>Avg AI Risk Score</span>
                <span style={{ color: "var(--c-teal)" }}>{residents.avg_ai_risk_score}/100</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
                <div className="h-full rounded-full" style={{ width: `${residents.avg_ai_risk_score}%`, background: "linear-gradient(90deg, #0d9488, #0d9488)" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Incidents */}
        <div className="rounded-2xl p-5" style={{ background: "var(--bg-card)", border: "1px solid var(--border-strong)" }}>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={14} style={{ color: "var(--c-teal)" }} />
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>Incidents</p>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {[
              { label: "Last 30 days", value: incidents.last_30_days, color: "var(--c-amber)" },
              { label: "Last 90 days", value: incidents.last_90_days, color: "var(--c-teal)" },
              { label: "Currently Open", value: incidents.open, color: "var(--c-red)" },
              { label: "Critical (30d)", value: incidents.critical_last_30, color: "var(--c-red)" },
            ].map(({ label, value, color }) => (
              <div key={label} className="rounded-xl px-3 py-2" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
                <p className="text-lg font-bold" style={{ color }}>{value}</p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>{label}</p>
              </div>
            ))}
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>By Type (90d)</p>
          <div className="space-y-2">
            {incidents.by_type.slice(0, 5).map(({ incident_type, count }) => (
              <div key={incident_type}>
                <div className="flex justify-between text-xs mb-0.5">
                  <span style={{ color: "var(--text-secondary)" }}>{INCIDENT_TYPE_LABELS[incident_type] ?? incident_type}</span>
                  <span style={{ color: "var(--text-secondary)" }}>{count}</span>
                </div>
                <MiniBar value={count} max={incidents.last_90_days || 1} color="var(--c-orange)" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
