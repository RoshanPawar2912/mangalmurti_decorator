"use client";

import { useState } from "react";
import { site, telLink, waLink, defaultWaMessage } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./icons";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Our Work" },
  { href: "#how", label: "How It Works" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5" aria-label={site.name}>
          <Logo />
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold text-foreground">
              Mangalmurti
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
              Decorators
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-foreground/75 transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={telLink}
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <PhoneIcon width={16} height={16} />
            Call
          </a>
          <a
            href={waLink(defaultWaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-on-primary shadow-sm transition-colors hover:bg-primary-hover"
          >
            <WhatsAppIcon width={16} height={16} />
            WhatsApp
          </a>
        </div>

        {/* Mobile: quick call + menu toggle */}
        <div className="flex items-center gap-1.5 md:hidden">
          <a
            href={waLink(defaultWaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire on WhatsApp"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[color:var(--whatsapp)] text-white"
          >
            <WhatsAppIcon width={20} height={20} />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground"
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 h-0.5 w-5 bg-current transition-all ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-5 bg-current transition-opacity ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-5 bg-current transition-all ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-border bg-background px-4 pb-5 pt-2 md:hidden">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-base font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-primary"
            >
              {l.label}
            </a>
          ))}
          <a
            href={telLink}
            className="mt-2 flex items-center justify-center gap-2 rounded-full border border-border px-4 py-3 text-base font-semibold text-foreground"
          >
            <PhoneIcon width={18} height={18} />
            {site.phone.display}
          </a>
        </nav>
      )}
    </header>
  );
}

function Logo() {
  return (
    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-sm">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3c3 0 5 2.4 5 5.5S14.5 15 12 15s-5-3-5-6.5S9 3 12 3z"
          fill="currentColor"
        />
        <path
          d="M12 15c-.4.6-1 1-1 1.6 0 .7.6 1 1 1.4"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
