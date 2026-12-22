"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Platform", href: "/features" },
  { label: "AI", href: "/ai" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Cura home">
      <span
        className="w-8 h-8 rounded-full flex items-center justify-center"
        style={{ background: light ? "#fff" : "var(--teal)" }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M8 2C4.686 2 2 4.686 2 8s2.686 6 6 6 6-2.686 6-6-2.686-6-6-6zm0 2.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm0 7.75A4.5 4.5 0 013.75 10c0-1.5 2.25-2.325 4.25-2.325S12.25 8.5 12.25 10A4.5 4.5 0 018 12.25z"
            fill={light ? "var(--navy)" : "#fff"}
          />
        </svg>
      </span>
      <span className="lx-serif text-[24px] leading-none" style={{ color: light ? "#fff" : "var(--navy)" }}>
        Cura
      </span>
    </Link>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 pt-4 px-4">
      <div
        className="max-w-[1160px] mx-auto rounded-full bg-white/90 backdrop-blur px-5 md:px-6 h-16 flex items-center justify-between"
        style={{ boxShadow: "0 1px 2px rgba(21,25,63,.05), 0 8px 24px -12px rgba(21,25,63,.18)" }}
      >
        <Logo />

        <nav className="hidden md:flex items-center gap-8" aria-label="Main">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="lx-link font-medium">{l.label}</a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <Link href="/login" className="lx-link font-medium">Log in</Link>
          <a href="#demo" className="lx-btn lx-btn-navy !py-2.5 !px-5 !text-[14px]">Book a demo</a>
        </div>

        <button
          className="md:hidden p-2"
          style={{ color: "var(--navy)" }}
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="lx-mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div id="lx-mobile-nav" className="md:hidden max-w-[1160px] mx-auto mt-2 rounded-3xl bg-white p-5 flex flex-col gap-1">
          {links.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="py-3 text-[17px] font-medium" style={{ color: "var(--navy)" }}>
              {l.label}
            </a>
          ))}
          <Link href="/login" className="py-3 text-[17px] font-medium" style={{ color: "var(--navy)" }}>Log in</Link>
          <a href="#demo" onClick={() => setOpen(false)} className="lx-btn lx-btn-navy mt-2">Book a demo</a>
        </div>
      )}
    </header>
  );
}
