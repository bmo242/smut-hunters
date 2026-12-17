import Link from "next/link";
import type { ReviewedBook } from "@/lib/types";
import BookCover from "./BookCover";
import SpiceRating from "./SpiceRating";
import TropeTag from "./TropeTag";

/** Horizontal card used on the home page. */
export function ReviewCardWide({ review }: { review: ReviewedBook }) {
  return (
    <article className="flex gap-5">
      <Link href={`/reviews/${review.slug}`} className="w-32 shrink-0 sm:w-36">
        <BookCover src={review.coverImage} title={review.title} author={review.author} />
      </Link>
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-xl leading-tight text-cream">
          <Link href={`/reviews/${review.slug}`} className="hover:text-rose">{review.title}</Link>
        </h3>
        <p className="text-sm text-champagne/80">by {review.author}</p>
        <SpiceRating value={review.spice} />
        <div className="flex flex-wrap gap-1.5">
          {review.genres.slice(0, 2).map((g) => (
            <TropeTag key={g} filter={{ kind: "genre", value: g }}>{g}</TropeTag>
          ))}
        </div>
        <p className="text-sm text-champagne/90">{review.teaser}</p>
        <Link href={`/reviews/${review.slug}`} className="mt-auto text-sm text-cream underline decoration-rose underline-offset-4 hover:text-rose">
          Read Review →
        </Link>
      </div>
    </article>
  );
}

/** Grid card used on the reviews page. */
export function ReviewCardGrid({ review }: { review: ReviewedBook }) {
  return (
    <article>
      <Link href={`/reviews/${review.slug}`} className="group block">
        <BookCover
          src={review.coverImage}
          title={review.title}
          author={review.author}
          className="transition-transform duration-300 group-hover:-translate-y-1"
        />
        <h3 className="mt-3 font-display text-base leading-tight text-cream group-hover:text-rose">{review.title}</h3>
      </Link>
      <p className="mt-1 text-xs text-champagne/70">by {review.author}</p>
      <div className="mt-2">
        <SpiceRating value={review.spice} size={16} />
      </div>
    </article>
  );
}
