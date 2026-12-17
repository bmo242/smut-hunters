import Image from "next/image";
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
      {/* Hero */}
      <section className="bg-hero relative flex min-h-[78vh] items-center justify-center px-5 py-24 text-center">
        <div className="flex max-w-3xl flex-col items-center gap-6">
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
      </section>

      {/* Latest reviews */}
      <section className="bg-velvet relative overflow-hidden px-5 py-20">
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
