"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { browserSupabase } from "@/lib/supabase/browser";
import type { SiteSettings } from "@/lib/types";
import Logo from "./Logo";
import { SocialIcons } from "./SocialIcons";

const nav = [
  { href: "/", label: "Home" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/our-books", label: "Our Books" },
  { href: "/about", label: "About" },
  { href: "/about#contact", label: "Contact" },
];

export default function Header({ socials }: { socials: SiteSettings["socials"] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  // Show "Dashboard" in place of "Log In" when an author is signed in.
  useEffect(() => {
    const supabase = browserSupabase();
    supabase.auth.getSession().then(({ data }) => setSignedIn(Boolean(data.session)));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => setSignedIn(Boolean(session)));
    return () => sub.subscription.unsubscribe();
  }, []);
  // On the home page the header floats over the banner until you scroll.
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);
  const floating = isHome && !scrolled && !open;

  const accountHref = signedIn ? "/admin" : "/login";
  const accountLabel = signedIn ? "Dashboard" : "Log In";

  const isAuth = ["/login", "/signup", "/forgot-password"].some((p) => pathname.startsWith(p));

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : href === "/#reviews"
        ? pathname.startsWith("/reviews/")
        : href.includes("#")
          ? false
          : pathname.startsWith(href);

  return (
    <header
      className={`top-0 z-40 w-full transition-[background-color,border-color,backdrop-filter,padding] duration-500 ${
        isHome ? "fixed" : "sticky"
      } ${
        floating
          ? "border-b border-transparent bg-transparent [text-shadow:0_1px_12px_rgba(0,0,0,0.85)]"
          : "border-b border-champagne/10 bg-ink/85 backdrop-blur"
      }`}
    >
      <div className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 transition-[padding] duration-500 ${floating ? "py-5" : "py-3"}`}>
        {/* On the home page the big logo is in the banner, so the small one fades in on scroll */}
        <div className={`transition-opacity duration-500 ${floating ? "pointer-events-none opacity-0" : "opacity-100"}`} aria-hidden={floating}>
          <Logo />
        </div>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`border-b pb-1 text-[13px] tracking-[0.18em] uppercase transition-colors ${
                isActive(item.href)
                  ? "border-champagne text-cream"
                  : "border-transparent text-champagne/80 hover:text-cream"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <SocialIcons socials={socials} />
          <Link
            href={accountHref}
            className={`rounded-sm border px-4 py-1.5 text-[12px] tracking-[0.18em] uppercase transition-colors ${
              isAuth ? "border-rose bg-burgundy/70 text-cream" : "border-champagne/50 text-cream hover:border-rose hover:bg-burgundy/50"
            }`}
          >
            {accountLabel}
          </Link>
        </div>

        <button
          type="button"
          className="p-2 text-cream md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-champagne/10 bg-ink px-5 pb-6 md:hidden" aria-label="Mobile">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block border-b border-champagne/10 py-3 text-sm tracking-[0.18em] uppercase ${
                isActive(item.href) ? "text-cream" : "text-champagne/80"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={accountHref}
            onClick={() => setOpen(false)}
            className="mt-5 block rounded-sm border border-champagne/50 py-3 text-center text-sm tracking-[0.18em] text-cream uppercase"
          >
            {accountLabel}
          </Link>
          <div className="pt-5">
            <SocialIcons socials={socials} />
          </div>
        </nav>
      )}
    </header>
  );
}
