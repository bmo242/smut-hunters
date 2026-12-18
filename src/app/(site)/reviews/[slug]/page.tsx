import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookCover from "@/components/BookCover";
import SpiceRating from "@/components/SpiceRating";
import TropeTag, { filterHref } from "@/components/TropeTag";
import { getReview, getReviews } from "@/lib/data";

export async function generateStaticParams() {
  const reviews = await getReviews();
  // New reviews published later are rendered on first visit, then cached.
  return reviews.length ? reviews.map((r) => ({ slug: r.slug })) : [{ slug: "coming-soon" }];
}

export async function generateMetadata({ params }: PageProps<"/reviews/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const review = await getReview(slug);
  if (!review) return {};
  return {
    title: `${review.title} by ${review.author}: Review`,
    description: review.teaser,
  };
}

export default async function ReviewPage({ params }: PageProps<"/reviews/[slug]">) {
  const { slug } = await params;
  const review = await getReview(slug);
  if (!review) notFound();

  return (
    <article className="bg-page-header px-5 pt-10 pb-20">
      <div className="mx-auto max-w-5xl">
        <Link href="/#reviews" className="text-sm text-champagne/80 hover:text-cream">← Back to Reviews</Link>

        <div className="mt-8 grid gap-10 md:grid-cols-[260px_1fr]">
          <BookCover src={review.coverImage} title={review.title} author={review.author} priority className="mx-auto w-56 md:w-full" />

          <div>
            <h1 className="font-display text-4xl text-cream md:text-5xl">{review.title}</h1>
            <p className="mt-2 text-champagne/85">
              by {review.author}
              {review.series && <span className="text-champagne/60"> · {review.series}</span>}
            </p>
            <div className="mt-4">
              <SpiceRating value={review.spice} size={22} showLabel />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {review.genres.map((g) => <TropeTag key={g} filter={{ kind: "genre", value: g }}>{g}</TropeTag>)}
            </div>

            <h2 className="mt-8 font-display text-xl text-cream">Our Review</h2>
            <div className="mt-3 space-y-4 leading-relaxed text-cream/90">
              {review.review.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}
            </div>
            {review.readIf && (
              <p className="mt-6 rounded-sm border-l-2 border-rose bg-plum/40 px-4 py-3 text-cream/90">
                <span className="font-display text-sm tracking-wide text-rose">Read if you love: </span>
                {review.readIf}
              </p>
            )}
          </div>
        </div>

        <div className="mt-14 grid gap-10 border-t border-champagne/15 pt-10 md:grid-cols-[1fr_260px]">
          <div>
            {review.summary && (
              <>
                <h2 className="font-display text-xl text-cream">Summary</h2>
                <p className="mt-3 leading-relaxed text-cream/85">{review.summary}</p>
              </>
            )}
          </div>
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-lg text-cream">Spice Level</h2>
              <div className="mt-2"><SpiceRating value={review.spice} /></div>
              <p className="mt-2 text-sm text-champagne/80">
                {review.spice} / 5{review.spiceNote ? `: ${review.spiceNote}` : ""}
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg text-cream">Tropes</h2>
              <ul className="mt-2 space-y-1.5 text-sm text-cream/90">
                {review.tropes.map((t) => (
                  <li key={t}>
                    <Link href={filterHref("trope", t)} className="group flex items-center gap-2 hover:text-rose">
                      <span className="text-rose" aria-hidden>✓</span>
                      <span className="underline decoration-transparent underline-offset-4 group-hover:decoration-rose">{t}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
