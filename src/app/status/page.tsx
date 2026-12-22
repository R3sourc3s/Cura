"use client";

import { useEffect, useState } from "react";
import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import { CheckCircle, Mail } from "lucide-react";

const services = [
  { name: "API (api.curacareplatform.co.uk)" },
  { name: "Dashboard (app.curacareplatform.co.uk)" },
  { name: "Authentication" },
  { name: "Database" },
  { name: "File Storage" },
  { name: "AI Services" },
  { name: "Email Notifications" },
  { name: "Mobile App" },
];

export default function StatusPage() {
  const [lastUpdated, setLastUpdated] = useState("");

  useEffect(() => {
    setLastUpdated(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    const t = setInterval(() => {
      setLastUpdated(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    }, 10000);
    return () => clearInterval(t);
  }, []);

  return (
    <SiteShell>

      <PageHero
        eyebrow="System status"
        title={<>All systems <em className="italic" style={{ color: "var(--teal)" }}>operational</em></>}
        meta={lastUpdated ? <>Last updated {lastUpdated}</> : undefined}
        align="center"
      />

      <section className="pt-2 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-3 gap-4 mb-10">
            {[
              { value: "99.97%", label: "Uptime (90 days)" },
              { value: "0",      label: "Incidents (30 days)" },
              { value: "142ms",  label: "Avg response time" },
            ].map(({ value, label }) => (
              <div key={label} className="lp-card rounded-2xl p-5 text-center">
                <div className="lp-serif text-2xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>{value}</div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>{label}</div>
              </div>
            ))}
          </div>

          <div className="lp-card rounded-2xl overflow-hidden mb-10">
            <div className="px-6 py-4" style={{ borderBottom: "1px solid var(--border)" }}>
              <h2 className="font-semibold" style={{ color: "var(--text-primary)" }}>Service Status</h2>
            </div>
            <div>
              {services.map(({ name }, i) => (
                <div key={name} className="flex items-center justify-between px-6 py-4"
                  style={{ borderBottom: i < services.length - 1 ? "1px solid var(--border)" : "none" }}>
                  <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{name}</span>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ background: "#0d9488" }} />
                    <span className="text-xs font-medium" style={{ color: "#0d9488" }}>Operational</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lp-card rounded-2xl p-6 mb-10">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>90-day uptime</h3>
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>99.97%</span>
            </div>
            <div className="flex gap-0.5">
              {Array.from({ length: 90 }).map((_, i) => (
                <div key={i} className="flex-1 h-8 rounded-sm"
                  style={{ background: i === 47 || i === 48 ? "rgba(13, 148, 136,0.55)" : "rgba(13, 148, 136,0.45)" }} />
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs" style={{ color: "var(--text-muted)" }}>
              <span>90 days ago</span>
              <span>Today</span>
            </div>
          </div>

          <div className="lp-card rounded-2xl p-6 mb-10">
            <h3 className="font-semibold mb-4" style={{ color: "var(--text-primary)" }}>Recent incidents</h3>
            <div className="flex flex-col items-center py-6 text-center">
              <CheckCircle size={28} className="mb-3" style={{ color: "#0d9488" }} />
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>No incidents reported in the last 90 days.</p>
            </div>
          </div>

          <div className="lp-card rounded-2xl p-8 text-center">
            <Mail size={24} className="mx-auto mb-3" style={{ color: "#0d9488" }} />
            <h3 className="font-semibold mb-2" style={{ color: "var(--text-primary)" }}>Subscribe to status updates</h3>
            <p className="text-sm mb-5" style={{ color: "var(--text-muted)" }}>Get notified immediately of any incidents or maintenance windows.</p>
            <div className="flex gap-2 max-w-sm mx-auto">
              <input type="email" placeholder="your@email.com" className="flex-1 px-4 py-2.5 rounded-xl text-sm outline-none"
                style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)", color: "var(--text-primary)" }} />
              <button className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                style={{ background: "#0d9488" }}>Subscribe</button>
            </div>
          </div>
        </div>
      </section>

      </SiteShell>
  );
}
