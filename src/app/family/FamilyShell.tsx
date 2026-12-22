"use client";

import { useRouter } from "next/navigation";
import { Heart, LogOut } from "lucide-react";
import type { User } from "@/types";

export default function FamilyShell({ user, children }: { user: User; children: React.ReactNode }) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    router.push("/login");
  }

  return (
    <div className="family-scope min-h-screen" style={{ background: "var(--bg-primary)" }}>
      {/* Top nav */}
      <header className="sticky top-0 z-20 px-4 sm:px-6 py-4 flex items-center justify-between"
        style={{ background: "var(--header-bg)", borderBottom: "1px solid var(--border)" }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: "#f2694b" }}>
            <Heart size={14} className="text-white" />
          </div>
          <div>
            <span className="lp-serif text-[20px] text-[var(--text-primary)]">Cura</span>
            <span className="text-xs ml-2" style={{ color: "var(--text-muted)" }}>Family Portal</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm hidden sm:block" style={{ color: "var(--text-secondary)" }}>
            {user.first_name} {user.last_name}
          </span>
          <button onClick={handleLogout}
            className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl"
            style={{ background: "var(--bg-card)", color: "var(--text-secondary)", border: "1px solid var(--border)" }}>
            <LogOut size={12} /> Sign out
          </button>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {children}
      </main>
    </div>
  );
}
