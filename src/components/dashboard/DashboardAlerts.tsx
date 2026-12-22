"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, X, ChevronRight, Clock, Pill, Shield, Star } from "lucide-react";
import Link from "next/link";

interface Alert {
  id: string;
  type: "critical" | "warning" | "info";
  message: string;
  href: string;
  icon: React.ElementType;
}

export default function DashboardAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  useEffect(() => {
    const fetchAlerts = async () => {
      const results = await Promise.allSettled([
        fetch("/api/v1/incidents/?status=open&page_size=1", { credentials: "include" }).then(r => r.json()),
        fetch("/api/v1/safeguarding/?status=open&page_size=1", { credentials: "include" }).then(r => r.json()),
        fetch("/api/v1/medications/mar/?status=pending&page_size=1", { credentials: "include" }).then(r => r.json()),
        fetch("/api/v1/training/records/?status=expired&page_size=1", { credentials: "include" }).then(r => r.json()),
        fetch("/api/v1/messages/?channel=urgent&page_size=3", { credentials: "include" }).then(r => r.json()),
      ]);

      const newAlerts: Alert[] = [];

      const [incidents, safeguarding, pendingMeds, expiredTraining, urgentMsgs] = results;

      if (incidents.status === "fulfilled" && incidents.value?.count > 0) {
        newAlerts.push({
          id: "incidents",
          type: "critical",
          message: `${incidents.value.count} open incident${incidents.value.count > 1 ? "s" : ""} require${incidents.value.count === 1 ? "s" : ""} attention`,
          href: "/dashboard/incidents",
          icon: Shield,
        });
      }

      if (safeguarding.status === "fulfilled" && safeguarding.value?.count > 0) {
        newAlerts.push({
          id: "safeguarding",
          type: "critical",
          message: `${safeguarding.value.count} open safeguarding case${safeguarding.value.count > 1 ? "s" : ""}`,
          href: "/dashboard/safeguarding",
          icon: AlertTriangle,
        });
      }

      if (pendingMeds.status === "fulfilled" && pendingMeds.value?.count > 0) {
        newAlerts.push({
          id: "pending-meds",
          type: "warning",
          message: `${pendingMeds.value.count} medication${pendingMeds.value.count > 1 ? "s" : ""} pending administration`,
          href: "/dashboard/mar",
          icon: Pill,
        });
      }

      if (expiredTraining.status === "fulfilled" && expiredTraining.value?.count > 0) {
        newAlerts.push({
          id: "expired-training",
          type: "warning",
          message: `${expiredTraining.value.count} staff training record${expiredTraining.value.count > 1 ? "s" : ""} expired`,
          href: "/dashboard/training",
          icon: Star,
        });
      }

      if (urgentMsgs.status === "fulfilled") {
        const msgs = urgentMsgs.value?.results ?? urgentMsgs.value ?? [];
        if (msgs.length > 0) {
          newAlerts.push({
            id: "urgent-msgs",
            type: "info",
            message: `${msgs.length} urgent message${msgs.length > 1 ? "s" : ""} in the urgent channel`,
            href: "/dashboard/messages",
            icon: Clock,
          });
        }
      }

      setAlerts(newAlerts);
    };

    fetchAlerts();
    const interval = setInterval(fetchAlerts, 60_000);
    return () => clearInterval(interval);
  }, []);

  const visible = alerts.filter(a => !dismissed.has(a.id));
  if (visible.length === 0) return null;

  const typeStyle = {
    critical: { bg: "rgba(197, 48, 48, 0.08)", border: "rgba(197, 48, 48, 0.24)", color: "var(--c-red)", dot: "#ef4444", iconBg: "rgba(197, 48, 48, 0.12)" },
    warning:  { bg: "rgba(183, 121, 31, 0.08)", border: "rgba(183, 121, 31, 0.26)", color: "var(--c-amber)", dot: "#f59e0b", iconBg: "rgba(183, 121, 31, 0.12)" },
    info:     { bg: "rgba(15, 118, 110, 0.07)", border: "rgba(15, 118, 110, 0.22)", color: "var(--c-teal)", dot: "#0d9488", iconBg: "rgba(15, 118, 110, 0.12)" },
  };

  return (
    <div className="mb-6 rounded-2xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
      {visible.slice(0, 4).map((alert, i) => {
        const s = typeStyle[alert.type];
        const Icon = alert.icon;
        return (
          <div key={alert.id} className="flex items-center gap-3 px-4 py-3"
            style={{ borderTop: i === 0 ? "none" : "1px solid var(--border)" }}>
            <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: s.iconBg }}>
              <Icon size={12} style={{ color: s.color }} />
            </div>
            <span className="text-sm flex-1" style={{ color: "var(--text-primary)" }}>{alert.message}</span>
            <Link href={alert.href} className="text-xs font-semibold flex items-center gap-1 flex-shrink-0 hover:underline"
              style={{ color: "var(--c-teal)" }}>
              View <ChevronRight size={11} />
            </Link>
            <button onClick={() => setDismissed(d => new Set([...d, alert.id]))} aria-label="Dismiss alert" className="flex-shrink-0 opacity-40 hover:opacity-80 transition-opacity ml-1">
              <X size={12} style={{ color: "var(--text-muted)" }} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
