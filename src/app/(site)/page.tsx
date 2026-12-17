import Image from "next/image";
import HeroVideo from "@/components/HeroVideo";
import Logo from "@/components/Logo";
import ButtonLink from "@/components/ButtonLink";
import SectionHeading from "@/components/SectionHeading";
import { ReviewCardWide } from "@/components/ReviewCard";
import ReviewsBrowser from "@/components/ReviewsBrowser";
import { getFilterOptions, getLatestReviews, getReviews, getSettings } from "@/lib/data";

export default async function HomePage() {
  const [latest, settings, reviews, { genres, tropes }] = await Promise.all([
    getLatestReviews(3),
    getSettings(),
    getReviews(),
    getFilterOptions(),
  ]);

  return (
    <>
      {/* Hero: header floats over this; video sits over the still image */}
      <section className="bg-hero relative flex min-h-svh items-center justify-center overflow-hidden px-5 pt-24 pb-16 text-center">
        <HeroVideo />
        {/* Darkening so the logo and text stay readable over the moving image */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,11,15,0.15)_0%,rgba(11,11,15,0.55)_70%),linear-gradient(180deg,rgba(11,11,15,0.55)_0%,rgba(11,11,15,0)_25%,rgba(11,11,15,0)_60%,#0b0b0f_100%)]"
        />
        <div className="relative flex max-w-3xl flex-col items-center gap-6">
          <h1 className="sr-only">Smut Hunters</h1>
          <Logo size="hero" />
          <p className="font-display text-xs tracking-[0.25em] text-champagne/90 uppercase sm:text-sm">
            {settings.tagline}
          </p>
          <p className="max-w-lg text-lg text-cream/95 sm:text-xl">{settings.intro}</p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:gap-5">
            <ButtonLink href="#reviews">Read Our Reviews</ButtonLink>
            <ButtonLink href="/our-books" variant="outline">Discover Our Books</ButtonLink>
          </div>
        </div>
        <a
          href="#latest"
          aria-label="Scroll down"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-champagne/70 motion-reduce:animate-none hover:text-cream"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 9l6 6 6-6" /></svg>
        </a>
      </section>

      {/* Latest reviews */}
      <section id="latest" className="bg-velvet relative scroll-mt-16 overflow-hidden px-5 py-20">
        <Image
          src="/images/rose-corner.webp"
          alt=""
          width={420}
          height={420}
          aria-hidden
          className="pointer-events-none absolute -top-28 -right-28 hidden w-[260px] rotate-[200deg] opacity-70 xl:block 2xl:w-[320px]"
        />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading title="Latest Reviews" />
          <div className="grid gap-12 md:grid-cols-3 md:gap-8">
            {latest.map((r) => (
              <ReviewCardWide key={r.slug} review={r} />
            ))}
          </div>
        </div>
      </section>

      {/* All reviews: filters, search and the full list */}
      <section id="reviews" className="scroll-mt-20 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Book Reviews"
            intro="Honest reviews, spice ratings and trope breakdowns for all our favourite (and not-so-favourite) reads."
          />
          <ReviewsBrowser reviews={reviews} genres={genres} tropes={tropes} />
        </div>
      </section>

      {/* Our books banner */}
      <section className="bg-books-banner px-5 py-24 text-center">
        <div className="mx-auto max-w-xl">
          <h2 className="font-display text-4xl text-cream md:text-5xl">Our Books</h2>
          <p className="mt-4 text-lg text-champagne/90">
            Explore the novels we&apos;ve written: spicy, emotional and full of the tropes we love most.
          </p>
          <div className="mt-8">
            <ButtonLink href="/our-books" variant="outline">View Our Books</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
