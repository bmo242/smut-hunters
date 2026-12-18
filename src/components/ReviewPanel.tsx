"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { ReviewedBook } from "@/lib/types";
import BookCover from "./BookCover";
import SpiceRating from "./SpiceRating";
import TropeTag, { filterHref } from "./TropeTag";

/**
 * An opened review, shown in place in a grid: the cover stays on the left and
 * the details slide out beside it (below it on phones). Spans the whole grid row.
 */
export default function ReviewPanel({
  review,
  onClose,
  coverClassName = "w-44 sm:w-56 lg:w-64",
}: {
  review: ReviewedBook;
  onClose: () => void;
  coverClassName?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  // Bring the opened book into view and let Escape close it.
  useEffect(() => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const offscreen = rect.top < 80 || rect.bottom > window.innerHeight;
      if (offscreen) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [review.slug]);

  const paragraphs = review.review.split(/\n\s*\n/).filter(Boolean);

  return (
    <article
      ref={ref}
      id={`review-${review.slug}`}
      aria-label={`${review.title} review`}
      className="review-panel col-span-full scroll-mt-24 overflow-hidden rounded-sm border border-rose/30 bg-ink/85 shadow-[0_25px_60px_rgba(0,0,0,0.55)]"
    >
      <div className="flex flex-col gap-6 p-5 sm:flex-row sm:gap-8 sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${review.title}`}
          className={`mx-auto shrink-0 self-start sm:mx-0 ${coverClassName}`}
        >
          <BookCover src={review.coverImage} title={review.title} author={review.author} />
        </button>

        <div className="panel-slide min-w-0 flex-1">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl leading-tight text-cream md:text-3xl">{review.title}</h3>
              <p className="mt-1 text-champagne/85">
                by {review.author}
                {review.series && <span className="text-champagne/60"> · {review.series}</span>}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="-mt-1 -mr-1 shrink-0 rounded-sm p-1.5 text-champagne/70 transition-colors hover:bg-plum hover:text-cream"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <SpiceRating value={review.spice} size={20} showLabel />
          </div>
          {review.spiceNote && <p className="mt-1 text-sm text-champagne/70 italic">{review.spiceNote}</p>}

          <div className="mt-4 flex flex-wrap gap-1.5">
            {review.genres.map((g) => (
              <TropeTag key={g} filter={{ kind: "genre", value: g }}>{g}</TropeTag>
            ))}
          </div>

          {review.teaser && <p className="mt-5 font-display text-lg text-rose">“{review.teaser}”</p>}

          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_220px]">
            <div className="space-y-6">
              {review.summary && (
                <div>
                  <h4 className="mb-2 text-xs tracking-[0.2em] text-champagne/60 uppercase">Summary</h4>
                  <p className="leading-relaxed text-cream/85">{review.summary}</p>
                </div>
              )}
              {paragraphs.length > 0 && (
                <div>
                  <h4 className="mb-2 text-xs tracking-[0.2em] text-champagne/60 uppercase">Our Review</h4>
                  <div className="space-y-3 leading-relaxed text-cream/90">
                    {paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>
              )}
              {review.readIf && (
                <p className="rounded-sm border-l-2 border-rose bg-plum/40 px-4 py-3 text-cream/90">
                  <span className="font-display text-sm tracking-wide text-rose">Read if you love: </span>
                  {review.readIf}
                </p>
              )}
            </div>
            {review.tropes.length > 0 && (
              <div>
                <h4 className="mb-2 text-xs tracking-[0.2em] text-champagne/60 uppercase">Tropes</h4>
                <ul className="space-y-1.5 text-sm text-cream/90">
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
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-champagne/10 pt-5 text-sm">
            <Link href={`/reviews/${review.slug}`} className="text-cream underline decoration-rose underline-offset-4 hover:text-rose">
              Open full page →
            </Link>
            <button type="button" onClick={onClose} className="text-champagne/70 hover:text-cream">
              Close
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
