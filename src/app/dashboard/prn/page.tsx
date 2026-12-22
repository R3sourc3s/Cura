"use client";

import { useEffect, useState, useCallback } from "react";
import { Pill, Plus, X, Clock, CheckCircle, ChevronDown } from "lucide-react";
import { useToast } from "@/components/Toast";
import VoiceInputButton from "@/components/ui/VoiceInputButton";
import { throwIfNotOk, useSafetyCheck } from "@/components/medications/SafetyCheck";
import { AllergyBanner } from "@/components/residents/Allergies";
import type { Allergy } from "@/types";
import Modal from "@/components/ui/Modal";

interface Resident { id: number; full_name: string; room_number?: string; allergies?: Allergy[]; }

interface PRNProtocol {
  id: number;
  medication: number;
  drug_name?: string;
  indication: string;
  max_dose_per_24h: string;
  min_interval_hours: number;
  effectiveness_criteria: string;
}

interface PRNAdmin {
  id: number;
  medication: number;
  drug_name?: string;
  administered_at: string;
  administered_by_name?: string;
  reason: string;
  dose_given: string;
  effectiveness: "effective" | "partial" | "no_effect" | "not_assessed";
  effectiveness_notes: string;
}

interface Medication { id: number; drug_name: string; frequency: string; prn_protocol: PRNProtocol | null; resident: number; }

const EFFECT_CFG = {
  not_assessed: { label: "Not yet assessed", color: "var(--text-muted)", bg: "rgba(110, 113, 137,0.15)" },
  effective:    { label: "Effective",        color: "var(--c-green)", bg: "rgba(92, 201, 181,0.15)" },
  partial:      { label: "Partial",          color: "var(--c-amber)", bg: "rgba(251,191,36,0.15)" },
  no_effect:    { label: "No effect",        color: "var(--c-red)", bg: "rgba(239,68,68,0.15)" },
};

function timeAgo(iso: string) {
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (d < 2) return "just now";
  if (d < 60) return `${d}m ago`;
  if (d < 1440) return `${Math.floor(d/60)}h ago`;
  return `${Math.floor(d/1440)}d ago`;
}

export default function PRNPage() {
  const [residents, setResidents] = useState<Resident[]>([]);
  const [residentId, setResidentId] = useState<number | null>(null);
  const [medications, setMedications] = useState<Medication[]>([]);
  const [administrations, setAdministrations] = useState<PRNAdmin[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();
  const { guard, dialog } = useSafetyCheck();

  const [form, setForm] = useState({
    medication: "",
    reason: "",
    dose_given: "",
    effectiveness: "not_assessed" as PRNAdmin["effectiveness"],
    effectiveness_notes: "",
  });

  useEffect(() => {
    fetch("/api/v1/residents/?is_active=true&page_size=50&ordering=full_name", { credentials: "include" })
      .then(r => r.ok ? r.json() : { results: [] })
      .then(d => setResidents(d.results ?? d));
  }, []);

  const load = useCallback(() => {
    if (!residentId) return;
    setLoading(true);
    Promise.all([
      fetch(`/api/v1/medications/?resident=${residentId}&is_active=true&page_size=50`, { credentials: "include" }).then(r => r.json()),
      fetch(`/api/v1/medications/prn-administrations/?resident=${residentId}&ordering=-administered_at&page_size=50`, { credentials: "include" }).then(r => r.json()),
    ]).then(([meds, admins]) => {
      const medList: Medication[] = meds.results ?? meds;
      setMedications(medList.filter((m: Medication) => m.prn_protocol !== null));
      setAdministrations(admins.results ?? admins);
    }).finally(() => setLoading(false));
  }, [residentId]);

  useEffect(() => { load(); }, [load]);

  const prnMeds = medications;
  const selectedMed = prnMeds.find(m => m.id === parseInt(form.medication));

  async function submit() {
    if (!form.medication || !form.reason || !form.dose_given) return;
    setSaving(true);
    try {
      const saved = await guard((safety_override_reason) =>
        fetch("/api/v1/medications/prn-administrations/", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            medication: parseInt(form.medication),
            reason: form.reason,
            dose_given: form.dose_given,
            effectiveness: form.effectiveness,
            effectiveness_notes: form.effectiveness_notes,
            safety_override_reason,
          }),
        }).then(throwIfNotOk));
      if (!saved) return;
      setShowForm(false);
      setForm({ medication: "", reason: "", dose_given: "", effectiveness: "not_assessed", effectiveness_notes: "" });
      load();
      toast("PRN administration recorded.", "success");
    } catch (e) {
      toast(e instanceof Error && e.message !== "Failed to fetch" ? e.message : "Network error — please try again.", "error");
    }
    finally { setSaving(false); }
  }

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(92, 201, 181,0.12)", border: "1px solid rgba(92, 201, 181,0.2)" }}>
            <Pill size={18} style={{ color: "var(--c-green)" }} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">PRN Medications</h1>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>As-needed medication administration log</p>
          </div>
        </div>
        {residentId && (
          <button onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all hover:opacity-80"
            style={{ background: "rgba(92, 201, 181,0.15)", color: "var(--c-green)", border: "1px solid rgba(92, 201, 181,0.25)" }}>
            <Plus size={14} /> Log Administration
          </button>
        )}
      </div>

      {/* Resident selector */}
      <div className="rounded-2xl p-4" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
        <label className="text-xs mb-2 block" style={{ color: "var(--text-muted)" }}>Select Resident</label>
        <div className="relative">
          <select aria-label="Select Resident" value={residentId ?? ""} onChange={e => setResidentId(e.target.value ? parseInt(e.target.value) : null)}
            className="w-full text-sm px-3 py-2.5 rounded-xl appearance-none outline-none pr-8"
            style={{ background: "var(--input-bg)", border: "1px solid var(--border-strong)", color: "var(--text-primary)" }}>
            <option value="">Choose a resident…</option>
            {residents.map(r => <option key={r.id} value={r.id} style={{ background: "var(--bg-elevated)" }}>{r.full_name}{r.room_number ? ` · Room ${r.room_number}` : ""}</option>)}
          </select>
          <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-muted)" }} />
        </div>
      </div>

      {residentId && (
        <>
          <AllergyBanner allergies={residents.find(r => r.id === residentId)?.allergies} />

          {/* PRN Protocols */}
          {prnMeds.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>Available PRN Medications</div>
              <div className="grid sm:grid-cols-2 gap-3">
                {prnMeds.map(m => {
                  const p = m.prn_protocol!;
                  const recentAdmins = administrations.filter(a => a.medication === m.id);
                  const lastAdmin = recentAdmins[0];
                  // administrations starts empty and is only populated client-side after the
                  // fetch effect resolves, so this has no server-rendered output to mismatch
                  // against — and the interval check needs the real current time regardless.
                  const hoursSinceLast = lastAdmin
                    // eslint-disable-next-line react-hooks/purity
                    ? (Date.now() - new Date(lastAdmin.administered_at).getTime()) / 3600000
                    : Infinity;
                  const canGive = hoursSinceLast >= p.min_interval_hours;
                  return (
                    <div key={m.id} className="rounded-2xl p-4" style={{ background: "rgba(var(--fg-rgb),0.02)", border: `1px solid ${canGive ? "rgba(92, 201, 181,0.15)" : "rgba(251,191,36,0.15)"}` }}>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-sm font-semibold text-white">{m.drug_name}</div>
                          <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{p.indication}</div>
                        </div>
                        <span className="text-xs px-2 py-0.5 rounded-full flex-shrink-0 flex items-center gap-1"
                          style={{ background: canGive ? "rgba(92, 201, 181,0.15)" : "rgba(251,191,36,0.15)", color: canGive ? "var(--c-green)" : "var(--c-amber)" }}>
                          {canGive ? <CheckCircle size={10} /> : <Clock size={10} />}
                          {canGive ? "Can give" : `Wait ${Math.ceil(p.min_interval_hours - hoursSinceLast)}h`}
                        </span>
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                        <div className="rounded-lg px-2 py-1.5" style={{ background: "rgba(var(--fg-rgb),0.04)" }}>
                          <div style={{ color: "var(--text-muted)" }}>Max dose / 24h</div>
                          <div className="font-medium text-white mt-0.5">{p.max_dose_per_24h}</div>
                        </div>
                        <div className="rounded-lg px-2 py-1.5" style={{ background: "rgba(var(--fg-rgb),0.04)" }}>
                          <div style={{ color: "var(--text-muted)" }}>Min interval</div>
                          <div className="font-medium text-white mt-0.5">{p.min_interval_hours}h</div>
                        </div>
                      </div>
                      {lastAdmin && (
                        <div className="mt-2 text-xs" style={{ color: "var(--text-muted)" }}>
                          Last given {timeAgo(lastAdmin.administered_at)} · {recentAdmins.length} times today
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Administration log */}
          {loading ? (
            <div className="flex justify-center py-12"><div className="w-6 h-6 rounded-full border-2 border-[#0d9488] border-t-transparent animate-spin" /></div>
          ) : (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>Administration History</div>
              {administrations.length === 0 ? (
                <div className="text-center py-10 rounded-2xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
                  <Pill size={24} className="mx-auto mb-2" style={{ color: "var(--text-muted)" }} />
                  <p className="text-sm" style={{ color: "var(--text-muted)" }}>No PRN administrations recorded.</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {administrations.map(a => {
                    const eff = EFFECT_CFG[a.effectiveness] ?? EFFECT_CFG.not_assessed;
                    return (
                      <div key={a.id} className="rounded-2xl px-4 py-3 flex items-start gap-3" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(92, 201, 181,0.12)" }}>
                          <Pill size={13} style={{ color: "var(--c-green)" }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-semibold text-white">{a.drug_name ?? "Medication"}</span>
                            <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: eff.bg, color: eff.color }}>{eff.label}</span>
                          </div>
                          <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{a.reason} · {a.dose_given}</div>
                          {a.effectiveness_notes && <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{a.effectiveness_notes}</div>}
                          <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                            {a.administered_by_name} · {timeAgo(a.administered_at)}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Log form modal */}
      {showForm && (
        <Modal onClose={() => setShowForm(false)} className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)" }} onClick={() => setShowForm(false)}>
          <div className="w-full max-w-md rounded-2xl p-5 space-y-4" style={{ background: "var(--bg-elevated)", border: "1px solid rgba(var(--fg-rgb),0.1)" }} onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-white">Log PRN Administration</span>
              <button aria-label="Close" onClick={() => setShowForm(false)}><X size={14} style={{ color: "var(--text-muted)" }} /></button>
            </div>

            <div>
              <label className="text-xs mb-1.5 block" style={{ color: "var(--text-muted)" }}>Medication *</label>
              <div className="relative">
                <select aria-label="Medication" value={form.medication} onChange={e => setForm(f => ({ ...f, medication: e.target.value }))}
                  className="w-full text-sm px-3 py-2.5 rounded-xl appearance-none outline-none pr-8"
                  style={{ background: "rgba(var(--fg-rgb),0.06)", border: "1px solid rgba(var(--fg-rgb),0.1)", color: "var(--text-primary)" }}>
                  <option value="">Select PRN medication…</option>
                  {prnMeds.map(m => <option key={m.id} value={m.id} style={{ background: "var(--bg-elevated)" }}>{m.drug_name}</option>)}
                </select>
                <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-muted)" }} />
              </div>
            </div>

            {selectedMed?.prn_protocol && (
              <div className="rounded-xl p-3 text-xs" style={{ background: "rgba(92, 201, 181,0.08)", border: "1px solid rgba(92, 201, 181,0.15)" }}>
                <div style={{ color: "var(--c-green)" }}>Protocol: {selectedMed.prn_protocol.indication}</div>
                <div className="mt-1" style={{ color: "var(--text-muted)" }}>Max: {selectedMed.prn_protocol.max_dose_per_24h} · Interval: {selectedMed.prn_protocol.min_interval_hours}h</div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs mb-1.5 block" style={{ color: "var(--text-muted)" }}>Dose given *</label>
                <input aria-label="Dose given" value={form.dose_given} onChange={e => setForm(f => ({ ...f, dose_given: e.target.value }))}
                  placeholder="e.g. 500mg"
                  className="w-full text-sm px-3 py-2 rounded-xl outline-none"
                  style={{ background: "rgba(var(--fg-rgb),0.06)", border: "1px solid rgba(var(--fg-rgb),0.1)", color: "var(--text-primary)" }} />
              </div>
              <div>
                <label className="text-xs mb-1.5 block" style={{ color: "var(--text-muted)" }}>Effectiveness</label>
                <div className="relative">
                  <select aria-label="Effectiveness" value={form.effectiveness} onChange={e => setForm(f => ({ ...f, effectiveness: e.target.value as PRNAdmin["effectiveness"] }))}
                    className="w-full text-sm px-3 py-2 rounded-xl appearance-none outline-none pr-8"
                    style={{ background: "rgba(var(--fg-rgb),0.06)", border: "1px solid rgba(var(--fg-rgb),0.1)", color: "var(--text-primary)" }}>
                    {Object.entries(EFFECT_CFG).map(([v, c]) => <option key={v} value={v} style={{ background: "var(--bg-elevated)" }}>{c.label}</option>)}
                  </select>
                  <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-muted)" }} />
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs block" style={{ color: "var(--text-muted)" }}>Reason *</label>
                <VoiceInputButton onTranscript={t => setForm(f => ({ ...f, reason: (f.reason ? f.reason + " " : "") + t }))} title="Dictate reason" />
              </div>
              <textarea aria-label="Reason" value={form.reason} onChange={e => setForm(f => ({ ...f, reason: e.target.value }))}
                placeholder="Why was the PRN given? (or use the mic to dictate)"
                rows={2}
                className="w-full text-sm px-3 py-2 rounded-xl outline-none resize-none"
                style={{ background: "rgba(var(--fg-rgb),0.06)", border: "1px solid rgba(var(--fg-rgb),0.1)", color: "var(--text-primary)" }} />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs block" style={{ color: "var(--text-muted)" }}>Effectiveness notes</label>
                <VoiceInputButton onTranscript={t => setForm(f => ({ ...f, effectiveness_notes: (f.effectiveness_notes ? f.effectiveness_notes + " " : "") + t }))} title="Dictate notes" />
              </div>
              <input aria-label="Effectiveness notes" value={form.effectiveness_notes} onChange={e => setForm(f => ({ ...f, effectiveness_notes: e.target.value }))}
                placeholder="How did the resident respond?"
                className="w-full text-sm px-3 py-2 rounded-xl outline-none"
                style={{ background: "rgba(var(--fg-rgb),0.06)", border: "1px solid rgba(var(--fg-rgb),0.1)", color: "var(--text-primary)" }} />
            </div>

            <div className="flex gap-2">
              <button onClick={() => setShowForm(false)} className="flex-1 py-2.5 rounded-xl text-sm" style={{ background: "rgba(var(--fg-rgb),0.05)", color: "var(--text-muted)" }}>Cancel</button>
              <button onClick={submit} disabled={saving || !form.medication || !form.reason || !form.dose_given}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-40"
                style={{ background: "linear-gradient(135deg, #0f766e, #0f766e)", color: "#fff" }}>
                {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : "Save"}
              </button>
            </div>
          </div>
        </Modal>
      )}
      {dialog}
    </div>
  );
}
