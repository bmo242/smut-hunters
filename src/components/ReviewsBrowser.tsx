"use client";

import { useMemo, useState } from "react";
import type { ReviewedBook } from "@/lib/types";
import { ReviewCardGrid } from "./ReviewCard";

const selectCls =
  "w-full rounded-sm border border-champagne/30 bg-ink/60 px-3 py-2 text-sm text-cream focus:border-rose focus:outline-none";

export default function ReviewsBrowser({
  reviews,
  genres,
  tropes,
}: {
  reviews: ReviewedBook[];
  genres: string[];
  tropes: string[];
}) {
  const [genre, setGenre] = useState("");
  const [trope, setTrope] = useState("");
  const [spice, setSpice] = useState("");
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return reviews.filter(
      (r) =>
        (!genre || r.genres.includes(genre)) &&
        (!trope || r.tropes.includes(trope)) &&
        (!spice || r.spice >= Number(spice)) &&
        (!q ||
          r.title.toLowerCase().includes(q) ||
          r.author.toLowerCase().includes(q) ||
          r.tropes.some((t) => t.toLowerCase().includes(q))),
    );
  }, [reviews, genre, trope, spice, query]);

  const hasFilters = genre || trope || spice || query;

  return (
    <div>
      <div className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-[1fr_1fr_1fr_2fr]">
        <label className="sr-only" htmlFor="f-genre">Genre</label>
        <select id="f-genre" className={selectCls} value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="">Genre</option>
          {genres.map((g) => <option key={g}>{g}</option>)}
        </select>

        <label className="sr-only" htmlFor="f-trope">Trope</label>
        <select id="f-trope" className={selectCls} value={trope} onChange={(e) => setTrope(e.target.value)}>
          <option value="">Trope</option>
          {tropes.map((t) => <option key={t}>{t}</option>)}
        </select>

        <label className="sr-only" htmlFor="f-spice">Spice level</label>
        <select id="f-spice" className={selectCls} value={spice} onChange={(e) => setSpice(e.target.value)}>
          <option value="">Spice Level</option>
          {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+ flames</option>)}
        </select>

        <label className="sr-only" htmlFor="f-search">Search reviews</label>
        <input
          id="f-search"
          type="search"
          placeholder="Search reviews…"
          className={`${selectCls} col-span-2 md:col-span-1`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {results.map((r) => (
            <ReviewCardGrid key={r.slug} review={r} />
          ))}
        </div>
      ) : (
        <p className="py-16 text-center text-champagne/80">No reviews match those filters yet.</p>
      )}

      {hasFilters && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => { setGenre(""); setTrope(""); setSpice(""); setQuery(""); }}
            className="text-sm text-champagne underline underline-offset-4 hover:text-rose"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
