"use client";

import { useCallback, useEffect, useState } from "react";
import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import { Mail } from "lucide-react";

type Status = {
  api: boolean;
  database: boolean;
  cache: boolean;
  responseMs: number | null;
  checkedAt: string;
};

const services: { key: keyof Pick<Status, "api" | "database" | "cache">; name: string }[] = [
  { key: "api", name: "Cura API" },
  { key: "database", name: "Database" },
  { key: "cache", name: "Background jobs and cache" },
];

const OK = "#0d9488";
const DOWN = "#c2410c";

export default function StatusPage() {
  const [status, setStatus] = useState<Status | null>(null);
  const [failed, setFailed] = useState(false);

  const check = useCallback(async () => {
    try {
      const res = await fetch("/api/status", { cache: "no-store" });
      setStatus(await res.json());
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    // Poll the live health check; the first run is deferred so the effect
    // never sets state synchronously during render.
    const first = setTimeout(check, 0);
    const t = setInterval(check, 30000);
    return () => {
      clearTimeout(first);
      clearInterval(t);
    };
  }, [check]);

  const allUp = !!status && status.api && status.database && status.cache;
  const headline = !status && !failed ? "Checking…" : allUp ? "operational" : "degraded";
  const checkedTime = status
    ? new Date(status.checkedAt).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
    : null;

  return (
    <SiteShell>
      <PageHero
        eyebrow="System status"
        title={
          headline === "Checking…" ? (
            <>Checking systems…</>
          ) : (
            <>
              Systems <em className="italic" style={{ color: allUp ? "var(--teal)" : DOWN }}>{headline}</em>
            </>
          )
        }
        meta={checkedTime ? <>Checked live at {checkedTime}</> : undefined}
        align="center"
      />

      <section className="pt-2 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="lp-card rounded-2xl overflow-hidden mb-10">
            <div className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: "1px solid var(--border)" }}>
              <h2 className="font-semibold" style={{ color: "var(--text-primary)" }}>Service status</h2>
              {status?.responseMs != null && (
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>Response {status.responseMs} ms</span>
              )}
            </div>
            <div>
              {services.map(({ key, name }, i) => {
                const up = status ? status[key] : null;
                const colour = up === null ? "var(--text-muted)" : up ? OK : DOWN;
                return (
                  <div
                    key={key}
                    className="flex items-center justify-between px-6 py-4"
                    style={{ borderBottom: i < services.length - 1 ? "1px solid var(--border)" : "none" }}
                  >
                    <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{name}</span>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full" style={{ background: colour }} />
                      <span className="text-xs font-medium" style={{ color: colour }}>
                        {up === null ? "Checking" : up ? "Operational" : "Not responding"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-sm text-center mb-10" style={{ color: "var(--text-muted)" }}>
            This page checks Cura&apos;s systems live every 30 seconds. We will add uptime history once Cura is in
            daily use at our first homes.
          </p>

          <div className="lp-card rounded-2xl p-8 text-center">
            <Mail size={24} className="mx-auto mb-3" style={{ color: OK }} />
            <h3 className="font-semibold mb-2" style={{ color: "var(--text-primary)" }}>Report a problem</h3>
            <p className="text-sm mb-5" style={{ color: "var(--text-muted)" }}>
              If something isn&apos;t working for your home, tell us straight away.
            </p>
            <a
              href="mailto:hello@curacareplatform.co.uk?subject=Cura%20problem"
              className="inline-flex px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
              style={{ background: OK }}
            >
              Email support
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
