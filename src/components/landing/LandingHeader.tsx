"use client";

import { useState } from "react";
import BookButton from "./BookButton";
import Logo from "./Logo";

const nav = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#plans", label: "Plans" },
  { href: "#team", label: "Team" },
  { href: "#insights", label: "Insights" },
  { href: "#faq", label: "FAQ" },
  { href: "#early-access", label: "Early access" },
];

export default function LandingHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-30 bg-cream/85 text-navy backdrop-blur-md border-b border-navy/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        <a href="#top" aria-label="Wealthzy, back to top" className="shrink-0">
          <Logo priority />
        </a>
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8 text-sm font-semibold text-navy">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="transition-colors hover:text-terra-deep">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <BookButton className="!py-2.5 !px-4 sm:!px-5 whitespace-nowrap">
            Book a call
          </BookButton>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 -mr-2"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="md:hidden border-t border-navy/10 px-4 py-2 flex flex-col">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="py-3 font-semibold text-navy border-b border-navy/10 last:border-0"
            >
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
