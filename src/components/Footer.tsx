import Link from "next/link";
import Logo from "./Logo";
import { SocialIcons } from "./SocialIcons";
import type { SiteSettings } from "@/lib/types";

export default function Footer({ socials }: { socials: SiteSettings["socials"] }) {
  return (
    <footer className="border-t border-champagne/10 bg-ink">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-5 py-12 text-center">
        <Logo size="footer" />
        <p className="max-w-md text-sm text-champagne/70">
          Honest reviews, spice ratings and trope breakdowns for all our favourite (and
          not-so-favourite) reads.
        </p>
        <nav className="flex flex-wrap justify-center gap-6 text-sm text-champagne/80">
          <Link href="/#reviews" className="hover:text-cream">Reviews</Link>
          <Link href="/our-books" className="hover:text-cream">Our Books</Link>
          <Link href="/about" className="hover:text-cream">About</Link>
          <Link href="/about#contact" className="hover:text-cream">Contact</Link>
        </nav>
        <SocialIcons socials={socials} />
        <p className="text-xs text-champagne/50">
          © Smut Hunters. Book covers belong to their publishers. 18+ content.
        </p>
      </div>
    </footer>
  );
}
