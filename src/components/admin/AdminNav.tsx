"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const items = [
  { href: "/admin", label: "Dashboard", icon: "M4 13h6V4H4v9zm0 7h6v-5H4v5zm10 0h6V11h-6v9zm0-16v5h6V4h-6z" },
  { href: "/admin/reviews", label: "Reviews", icon: "M4 5a2 2 0 012-2h9l5 5v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm10-2v5h5M8 12h8M8 16h6" },
  { href: "/admin/books", label: "Our Books", icon: "M4 5.5C6.5 4 9.5 4 12 5.5 14.5 4 17.5 4 20 5.5v13c-2.5-1.5-5.5-1.5-8 0-2.5-1.5-5.5-1.5-8 0v-13zM12 5.5v13" },
  { href: "/admin/authors", label: "Authors", icon: "M12 12a4 4 0 100-8 4 4 0 000 8zm-7 9c0-3.9 3.1-6 7-6s7 2.1 7 6M19 4l.7 1.5L21 6l-1.3.5L19 8l-.7-1.5L17 6l1.3-.5L19 4z" },
  { href: "/admin/tropes", label: "Tropes & Genres", icon: "M3 7l9-4 9 4-9 4-9-4zm0 5l9 4 9-4M3 17l9 4 9-4" },
  { href: "/admin/media", label: "Media", icon: "M4 5h16v14H4V5zm0 10l4-4 4 4 3-3 5 5M15 9h.01" },
  { href: "/admin/settings", label: "Site Settings", icon: "M12 15a3 3 0 100-6 3 3 0 000 6zm7.4-3a7.4 7.4 0 00-.1-1.2l2-1.6-2-3.4-2.4 1a7.5 7.5 0 00-2-1.2L14.5 3h-5l-.4 2.6a7.5 7.5 0 00-2 1.2l-2.4-1-2 3.4 2 1.6a7.4 7.4 0 000 2.4l-2 1.6 2 3.4 2.4-1a7.5 7.5 0 002 1.2l.4 2.6h5l.4-2.6a7.5 7.5 0 002-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z" },
  { href: "/admin/team", label: "Team", icon: "M16 11a3 3 0 100-6 3 3 0 000 6zM8 11a3 3 0 100-6 3 3 0 000 6zm0 2c-3 0-6 1.5-6 4v2h12v-2c0-2.5-3-4-6-4zm8 0c-.5 0-1 0-1.5.1 1.5.9 2.5 2.2 2.5 3.9v2h5v-2c0-2.5-3-4-6-4z" },
  { href: "/admin/account", label: "My Account", icon: "M12 12a4 4 0 100-8 4 4 0 000 8zm-8 9c0-4 4-6 8-6s8 2 8 6" },
];

export default function AdminNav({ userLabel, signOut }: { userLabel: string; signOut: () => Promise<void> }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  const nav = (
    <nav className="flex flex-col gap-0.5" aria-label="Admin">
      {items.map((it) => (
        <Link
          key={it.href}
          href={it.href}
          onClick={() => setOpen(false)}
          className={`flex items-center gap-3 rounded-sm px-3 py-2 text-[15px] transition-colors ${
            active(it.href) ? "bg-burgundy/60 text-cream" : "text-champagne/80 hover:bg-plum-light hover:text-cream"
          }`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d={it.icon} />
          </svg>
          {it.label}
        </Link>
      ))}
    </nav>
  );

  const footer = (
    <div className="space-y-2 border-t border-champagne/10 pt-4 text-sm">
      <p className="truncate px-3 text-champagne/60" title={userLabel}>{userLabel}</p>
      <a href="/" target="_blank" className="block rounded-sm px-3 py-2 text-champagne/80 hover:bg-plum-light hover:text-cream">
        View live site ↗
      </a>
      <form action={signOut}>
        <button type="submit" className="w-full rounded-sm px-3 py-2 text-left text-champagne/80 hover:bg-plum-light hover:text-cream">
          Log out
        </button>
      </form>
    </div>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="flex items-center justify-between border-b border-champagne/10 bg-ink px-4 py-3 lg:hidden">
        <span className="font-display text-lg text-cream">Smut Hunters Admin</span>
        <button type="button" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="p-1 text-cream">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <div className="space-y-4 border-b border-champagne/10 bg-ink p-4 lg:hidden">
          {nav}
          {footer}
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col justify-between border-r border-champagne/10 bg-ink p-4 lg:flex">
        <div className="space-y-6">
          <div className="px-3 pt-2">
            <p className="font-display text-xl text-cream">Smut Hunters</p>
            <p className="text-xs tracking-widest text-champagne/60 uppercase">Admin</p>
          </div>
          {nav}
        </div>
        {footer}
      </aside>
    </>
  );
}
