import Link from "next/link";
import type { ReviewedBook } from "@/lib/types";
import BookCover from "./BookCover";
import SpiceRating from "./SpiceRating";
import TropeTag from "./TropeTag";

/** Opens the review in place (button) or links to its page. */
function OpenTrigger({
  slug,
  onOpen,
  className,
  children,
}: {
  slug: string;
  onOpen?: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return onOpen ? (
    <button type="button" onClick={onOpen} aria-expanded={false} className={`text-left ${className ?? ""}`}>
      {children}
    </button>
  ) : (
    <Link href={`/reviews/${slug}`} className={className}>
      {children}
    </Link>
  );
}

/**
 * Horizontal card used in "Latest Reviews".
 * With onOpen, clicking opens the review in place; without it, it links to the review page.
 */
export function ReviewCardWide({ review, onOpen }: { review: ReviewedBook; onOpen?: () => void }) {
  return (
    <article className="flex gap-5">
      <OpenTrigger slug={review.slug} onOpen={onOpen} className="group w-32 shrink-0 sm:w-36">
        <BookCover
          src={review.coverImage}
          title={review.title}
          author={review.author}
          className="transition-transform duration-300 group-hover:-translate-y-1"
        />
      </OpenTrigger>
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-xl leading-tight text-cream">
          <OpenTrigger slug={review.slug} onOpen={onOpen} className="hover:text-rose">{review.title}</OpenTrigger>
        </h3>
        <p className="text-sm text-champagne/80">by {review.author}</p>
        <SpiceRating value={review.spice} />
        <div className="flex flex-wrap gap-1.5">
          {review.genres.slice(0, 2).map((g) => (
            <TropeTag key={g} filter={{ kind: "genre", value: g }}>{g}</TropeTag>
          ))}
        </div>
        <p className="text-sm text-champagne/90">{review.teaser}</p>
        <OpenTrigger slug={review.slug} onOpen={onOpen} className="mt-auto text-sm text-cream underline decoration-rose underline-offset-4 hover:text-rose">
          Read Review →
        </OpenTrigger>
      </div>
    </article>
  );
}

/**
 * Cover card used in the reviews grid.
 * With onOpen, clicking opens the review in place; without it, it links to the review page.
 */
export function ReviewCardGrid({ review, onOpen }: { review: ReviewedBook; onOpen?: () => void }) {
  const inner = (
    <>
      <BookCover
        src={review.coverImage}
        title={review.title}
        author={review.author}
        className="transition-transform duration-300 group-hover:-translate-y-1"
      />
      <h3 className="mt-3 font-display text-base leading-tight text-cream group-hover:text-rose">{review.title}</h3>
    </>
  );
  return (
    <article>
      {onOpen ? (
        <button type="button" onClick={onOpen} aria-expanded={false} className="group block w-full text-left">
          {inner}
        </button>
      ) : (
        <Link href={`/reviews/${review.slug}`} className="group block">
          {inner}
        </Link>
      )}
      <p className="mt-1 text-xs text-champagne/70">by {review.author}</p>
      <div className="mt-2">
        <SpiceRating value={review.spice} size={16} />
      </div>
    </article>
  );
}
