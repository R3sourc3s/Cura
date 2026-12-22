"use client";

import { useEffect, useState, useCallback } from "react";
import { Users, Plus, X, Search, CheckCircle, XCircle, LogOut } from "lucide-react";
import { useToast } from "@/components/Toast";
import Modal from "@/components/ui/Modal";

interface VisitorLog {
  id: number; resident: number; resident_name?: string;
  visitor_name: string; relationship: string; phone: string;
  signed_in: string; signed_out: string | null;
  purpose: string; health_screening_passed: boolean;
  screening_notes: string; logged_by: number | null; logged_by_name?: string;
  is_signed_out: boolean;
}
interface Resident { id: number; full_name: string; }

export default function VisitorsPage() {
  const [logs, setLogs] = useState<VisitorLog[]>([]);
  const [residents, setResidents] = useState<Resident[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [filterResident, setFilterResident] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();
  const [signingOut, setSigningOut] = useState<number | null>(null);
  const [form, setForm] = useState({
    resident: "", visitor_name: "", relationship: "", phone: "",
    purpose: "", health_screening_passed: true, screening_notes: "",
    signed_in: new Date().toISOString().slice(0, 16),
  });

  const load = useCallback(() => {
    setLoading(true);
    const qs = new URLSearchParams({ ordering: "-signed_in", page_size: "100" });
    if (filterResident) qs.set("resident", filterResident);
    fetch(`/api/v1/visitors/?${qs}`, { credentials: "include" })
      .then(r => r.ok ? r.json() : { results: [] })
      .then(d => setLogs(d.results ?? d))
      .catch(console.error).finally(() => setLoading(false));
  }, [filterResident]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    fetch("/api/v1/residents/?is_active=true&page_size=100", { credentials: "include" })
      .then(r => r.ok ? r.json() : { results: [] })
      .then(d => setResidents(d.results ?? []));
  }, []);

  async function handleSignOut(id: number) {
    setSigningOut(id);
    try {
      const res = await fetch(`/api/v1/visitors/${id}/sign-out/`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({}) });
      if (res.ok) { const updated = await res.json(); setLogs(p => p.map(l => l.id === id ? updated : l)); toast("Visitor signed out.", "success"); }
      else { toast("Could not sign out visitor.", "error"); }
    } catch { toast("Network error — please try again.", "error"); }
    finally { setSigningOut(null); }
  }

  async function handleSave() {
    if (!form.resident || !form.visitor_name) return;
    setSaving(true);
    try {
      const res = await fetch("/api/v1/visitors/", {
        method: "POST", credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, resident: Number(form.resident) }),
      });
      if (res.ok) { const n = await res.json(); setLogs(p => [n, ...p]); setShowModal(false); setForm({ resident: "", visitor_name: "", relationship: "", phone: "", purpose: "", health_screening_passed: true, screening_notes: "", signed_in: new Date().toISOString().slice(0, 16) }); toast("Visitor logged.", "success"); }
      else { toast("Could not log visitor.", "error"); }
    } catch { toast("Network error — please try again.", "error"); }
    finally { setSaving(false); }
  }

  const filtered = logs.filter(l => {
    if (filterDate && !l.signed_in.startsWith(filterDate)) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return l.visitor_name.toLowerCase().includes(q) || (l.resident_name ?? "").toLowerCase().includes(q);
  });

  const today = new Date().toISOString().slice(0, 10);
  const currentlyIn = logs.filter(l => !l.is_signed_out);
  const todayVisits = logs.filter(l => l.signed_in.startsWith(today)).length;
  // logs starts empty and is only populated client-side after the fetch effect resolves,
  // so this "last 7 days" cutoff has no server-rendered output to mismatch against.
  // eslint-disable-next-line react-hooks/purity
  const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString();
  const weekVisits = logs.filter(l => l.signed_in >= weekAgo).length;

  const inputStyle = { background: "var(--input-bg)", border: "1px solid var(--border-strong)", color: "var(--text-primary)" };

  return (
    <div className="space-y-5 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(92, 201, 181,0.12)", border: "1px solid rgba(92, 201, 181,0.2)" }}>
            <Users size={16} style={{ color: "var(--c-green)" }} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">Visitor Log</h1>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Sign in / sign out tracking</p>
          </div>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl text-white" style={{ background: "#0d9488" }}>
          <Plus size={14} /> Log Visitor
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Currently Inside", value: currentlyIn.length, color: "var(--c-green)" },
          { label: "Visits Today", value: todayVisits, color: "var(--c-teal2)" },
          { label: "This Week", value: weekVisits, color: "var(--c-teal)" },
        ].map(({ label, value, color }) => (
          <div key={label} className="rounded-2xl p-4 text-center" style={{ background: "var(--bg-card)", border: "1px solid var(--bg-card-hover)" }}>
            <div className="text-2xl font-bold" style={{ color }}>{value}</div>
            <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Currently in */}
      {currentlyIn.length > 0 && (
        <div className="rounded-2xl p-4" style={{ background: "rgba(92, 201, 181,0.05)", border: "1px solid rgba(92, 201, 181,0.15)" }}>
          <p className="text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: "var(--c-green)" }}>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> Currently Signed In
          </p>
          <div className="space-y-2">
            {currentlyIn.map(v => (
              <div key={v.id} className="flex items-center justify-between px-3 py-2.5 rounded-xl" style={{ background: "var(--bg-card)" }}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white" style={{ background: "#0d9488" }}>{v.visitor_name[0]}</div>
                  <div>
                    <div className="text-sm font-medium text-white">{v.visitor_name}</div>
                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>{v.relationship} of {v.resident_name} · in since {new Date(v.signed_in).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</div>
                  </div>
                </div>
                <button onClick={() => handleSignOut(v.id)} disabled={signingOut === v.id}
                  className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg disabled:opacity-50"
                  style={{ background: "rgba(239,68,68,0.12)", color: "var(--c-red)", border: "1px solid rgba(239,68,68,0.2)" }}>
                  <LogOut size={12} />{signingOut === v.id ? "…" : "Sign Out"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
          <input aria-label="Search visitor or resident" type="text" placeholder="Search visitor or resident…" value={search} onChange={e => setSearch(e.target.value)}
            className="w-full text-sm pl-9 pr-4 py-2 rounded-xl outline-none" style={{ ...inputStyle, border: "1px solid var(--bg-card-hover)" }} />
        </div>
        <input aria-label="Filter by date" type="date" value={filterDate} onChange={e => setFilterDate(e.target.value)} className="text-sm px-3 py-2 rounded-xl outline-none" style={{ background: "var(--input-bg)", border: "1px solid var(--bg-card-hover)", color: "var(--text-secondary)" }} />
        <select aria-label="Filter by resident" value={filterResident} onChange={e => setFilterResident(e.target.value)} className="text-sm px-3 py-2 rounded-xl outline-none appearance-none" style={{ background: "var(--input-bg)", border: "1px solid var(--bg-card-hover)", color: "var(--text-secondary)" }}>
          <option value="">All Residents</option>
          {residents.map(r => <option key={r.id} value={r.id}>{r.full_name}</option>)}
        </select>
      </div>

      {/* Log table */}
      <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid var(--border)" }}>
        <table className="w-full min-w-[640px]">
          <thead>
            <tr style={{ background: "var(--bg-card)", borderBottom: "1px solid var(--border)" }}>
              {["Visitor","Resident","Signed In","Signed Out","Purpose","Health Screen"].map(h => (
                <th key={h} className="text-left text-xs font-semibold uppercase tracking-wider px-4 py-3" style={{ color: "var(--text-muted)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody style={{ background: "var(--bg-card)" }}>
            {loading ? (
              <tr><td colSpan={6} className="py-12 text-center"><div className="w-6 h-6 rounded-full border-2 border-teal-500 border-t-transparent animate-spin mx-auto" /></td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={6} className="py-12 text-center text-sm" style={{ color: "var(--text-muted)" }}>No visitor records found</td></tr>
            ) : filtered.map(v => (
              <tr key={v.id} style={{ borderBottom: "1px solid var(--border)" }}>
                <td className="px-4 py-3">
                  <div className="text-sm font-medium text-white">{v.visitor_name}</div>
                  {v.relationship && <div className="text-xs" style={{ color: "var(--text-muted)" }}>{v.relationship}</div>}
                </td>
                <td className="px-4 py-3 text-sm" style={{ color: "var(--text-secondary)" }}>{v.resident_name ?? `#${v.resident}`}</td>
                <td className="px-4 py-3 text-xs" style={{ color: "var(--text-secondary)" }}>
                  {new Date(v.signed_in).toLocaleDateString("en-GB")} {new Date(v.signed_in).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
                </td>
                <td className="px-4 py-3 text-xs">
                  {v.signed_out
                    ? <span style={{ color: "var(--text-secondary)" }}>{new Date(v.signed_out).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</span>
                    : <span className="px-2 py-0.5 rounded-full text-xs font-medium" style={{ background: "rgba(92, 201, 181,0.12)", color: "var(--c-green)" }}>Still in</span>}
                </td>
                <td className="px-4 py-3 text-xs" style={{ color: "var(--text-secondary)" }}>{v.purpose || "—"}</td>
                <td className="px-4 py-3">
                  {v.health_screening_passed
                    ? <CheckCircle size={16} style={{ color: "var(--c-green)" }} />
                    : <XCircle size={16} style={{ color: "var(--c-red)" }} />}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <Modal onClose={() => setShowModal(false)} className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }}>
          <div className="rounded-2xl p-6 w-full max-w-md" style={{ background: "var(--bg-elevated)", border: "1px solid rgba(13, 148, 136,0.25)" }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-bold text-white">Log Visitor</h3>
              <button aria-label="Close" onClick={() => setShowModal(false)} style={{ color: "var(--text-muted)" }}><X size={18} /></button>
            </div>
            <div className="space-y-3">
              {[
                { label: "Resident *", el: <select aria-label="Resident" value={form.resident} onChange={e => setForm(f => ({ ...f, resident: e.target.value }))} className="w-full text-sm px-3 py-2 rounded-xl outline-none" style={inputStyle}><option value="">Select…</option>{residents.map(r => <option key={r.id} value={r.id}>{r.full_name}</option>)}</select> },
                { label: "Visitor Name *", el: <input aria-label="Visitor Name" value={form.visitor_name} onChange={e => setForm(f => ({ ...f, visitor_name: e.target.value }))} className="w-full text-sm px-3 py-2 rounded-xl outline-none" style={inputStyle} placeholder="Full name" /> },
                { label: "Relationship", el: <input aria-label="Relationship" value={form.relationship} onChange={e => setForm(f => ({ ...f, relationship: e.target.value }))} className="w-full text-sm px-3 py-2 rounded-xl outline-none" style={inputStyle} placeholder="e.g. Daughter" /> },
                { label: "Phone", el: <input aria-label="Phone" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="w-full text-sm px-3 py-2 rounded-xl outline-none" style={inputStyle} placeholder="Optional" /> },
                { label: "Purpose", el: <input aria-label="Purpose" value={form.purpose} onChange={e => setForm(f => ({ ...f, purpose: e.target.value }))} className="w-full text-sm px-3 py-2 rounded-xl outline-none" style={inputStyle} placeholder="Social visit, medical…" /> },
                { label: "Signed In *", el: <input aria-label="Signed In" type="datetime-local" value={form.signed_in} onChange={e => setForm(f => ({ ...f, signed_in: e.target.value }))} className="w-full text-sm px-3 py-2 rounded-xl outline-none" style={inputStyle} /> },
              ].map(({ label, el }) => (
                <div key={label}><label className="block text-xs mb-1" style={{ color: "var(--text-secondary)" }}>{label}</label>{el}</div>
              ))}
              <div className="flex items-center gap-3">
                <input type="checkbox" id="health" checked={form.health_screening_passed} onChange={e => setForm(f => ({ ...f, health_screening_passed: e.target.checked }))} className="w-4 h-4 rounded" />
                <label htmlFor="health" className="text-sm" style={{ color: "var(--text-secondary)" }}>Health screening passed</label>
              </div>
              {!form.health_screening_passed && (
                <div><label className="block text-xs mb-1" style={{ color: "var(--text-secondary)" }}>Screening Notes</label>
                <textarea aria-label="Screening Notes" rows={2} value={form.screening_notes} onChange={e => setForm(f => ({ ...f, screening_notes: e.target.value }))} className="w-full text-sm px-3 py-2 rounded-xl outline-none resize-none" style={inputStyle} /></div>
              )}
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 text-sm font-semibold rounded-xl" style={{ background: "var(--bg-card-hover)", color: "var(--text-secondary)", border: "1px solid var(--bg-card-hover)" }}>Cancel</button>
              <button onClick={handleSave} disabled={saving || !form.resident || !form.visitor_name} className="flex-1 py-2.5 text-sm font-semibold rounded-xl text-white disabled:opacity-50" style={{ background: "#0d9488" }}>{saving ? "Saving…" : "Log Visitor"}</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
