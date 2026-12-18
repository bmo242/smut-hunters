"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useMemo, useState } from "react";
import type { ReviewedBook } from "@/lib/types";
import { ReviewCardGrid } from "./ReviewCard";
import ReviewPanel from "./ReviewPanel";

// All four filter fields share one height, padding and text style so they line up.
const fieldBase =
  "h-11 w-full rounded-sm border border-champagne/30 bg-ink/60 px-4 text-[15px] leading-none text-cream transition-colors hover:border-champagne/50 focus:border-rose focus:outline-none";
// Custom chevron so the arrow sits inset from the edge, in the site's champagne colour.
const selectCls = `${fieldBase} select-chevron cursor-pointer appearance-none pr-11`;
const searchCls = `${fieldBase} pl-10 placeholder:text-champagne/55`;

type Props = { reviews: ReviewedBook[]; genres: string[]; tropes: string[] };
type Filters = { genre: string; trope: string; spice: string; book: string };
const NONE: Filters = { genre: "", trope: "", spice: "", book: "" };

/**
 * Reviews grid with filters. Genre, trope and spice live in the URL
 * (e.g. /?trope=Slow%20Burn#reviews), so clickable tags anywhere on the site
 * can link to a filtered list, and filtered views can be shared.
 */
export default function ReviewsBrowser(props: Props) {
  return (
    <Suspense fallback={<Browser {...props} filters={NONE} />}>
      <UrlBrowser {...props} />
    </Suspense>
  );
}

function UrlBrowser(props: Props) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const filters: Filters = {
    genre: params.get("genre") ?? "",
    trope: params.get("trope") ?? "",
    spice: params.get("spice") ?? "",
    book: params.get("book") ?? "",
  };

  function setFilters(patch: Partial<Filters>) {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    const qs = next.toString();
    router.replace(`${pathname}${qs ? `?${qs}` : ""}#reviews`, { scroll: false });
  }

  return <Browser {...props} filters={filters} onChange={setFilters} />;
}

function Browser({
  reviews,
  genres,
  tropes,
  filters,
  onChange,
}: Props & { filters: Filters; onChange?: (patch: Partial<Filters>) => void }) {
  const [query, setQuery] = useState("");
  const { genre, trope, spice, book } = filters;
  const openBook = useCallback((slug: string) => onChange?.({ book: slug }), [onChange]);
  const closeBook = useCallback(() => onChange?.({ book: "" }), [onChange]);

  // Include a value from the URL even if no published review uses it yet.
  const genreOptions = genre && !genres.includes(genre) ? [...genres, genre].sort() : genres;
  const tropeOptions = trope && !tropes.includes(trope) ? [...tropes, trope].sort() : tropes;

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
          r.tropes.some((t) => t.toLowerCase().includes(q)) ||
          r.genres.some((g) => g.toLowerCase().includes(q))),
    );
  }, [reviews, genre, trope, spice, query]);

  const hasFilters = Boolean(genre || trope || spice || query);
  const active = [
    genre && { key: "genre" as const, label: genre },
    trope && { key: "trope" as const, label: trope },
    spice && { key: "spice" as const, label: `${spice}+ flames` },
  ].filter(Boolean) as { key: keyof Filters; label: string }[];

  return (
    <div>
      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-[1fr_1fr_1fr_2fr]">
        <label className="sr-only" htmlFor="f-genre">Genre</label>
        <select id="f-genre" className={`${selectCls} ${genre ? "border-rose/70" : ""}`} value={genre} onChange={(e) => onChange?.({ genre: e.target.value })}>
          <option value="">Genre</option>
          {genreOptions.map((g) => <option key={g}>{g}</option>)}
        </select>

        <label className="sr-only" htmlFor="f-trope">Trope</label>
        <select id="f-trope" className={`${selectCls} ${trope ? "border-rose/70" : ""}`} value={trope} onChange={(e) => onChange?.({ trope: e.target.value })}>
          <option value="">Trope</option>
          {tropeOptions.map((t) => <option key={t}>{t}</option>)}
        </select>

        <label className="sr-only" htmlFor="f-spice">Spice level</label>
        <select id="f-spice" className={`${selectCls} col-span-2 md:col-span-1 ${spice ? "border-rose/70" : ""}`} value={spice} onChange={(e) => onChange?.({ spice: e.target.value })}>
          <option value="">Spice Level</option>
          {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+ flames</option>)}
        </select>

        <label className="sr-only" htmlFor="f-search">Search reviews</label>
        <div className="relative order-first col-span-2 md:order-none md:col-span-1">
          <svg
            aria-hidden
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-champagne/60"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            id="f-search"
            type="search"
            placeholder="Search reviews…"
            className={searchCls}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="mb-8 flex min-h-8 flex-wrap items-center gap-2 text-sm">
        {active.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => onChange?.({ [f.key]: "" })}
            className="inline-flex items-center gap-1.5 rounded-sm border border-rose bg-rose/25 px-2.5 py-0.5 text-xs tracking-wide text-cream hover:bg-rose/40"
            aria-label={`Remove filter ${f.label}`}
          >
            {f.label} <span aria-hidden>×</span>
          </button>
        ))}
        {hasFilters && (
          <span className="text-champagne/70">
            {results.length} {results.length === 1 ? "review" : "reviews"}
          </span>
        )}
        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              onChange?.({ genre: "", trope: "", spice: "", book: "" });
            }}
            className="ml-auto text-champagne underline underline-offset-4 hover:text-rose"
          >
            Clear all
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <div className="grid grid-flow-row-dense grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
          {results.map((r) =>
            r.slug === book ? (
              <ReviewPanel key={r.slug} review={r} onClose={closeBook} />
            ) : (
              <ReviewCardGrid key={r.slug} review={r} onOpen={onChange ? () => openBook(r.slug) : undefined} />
            ),
          )}
        </div>
      ) : (
        <p className="py-16 text-center text-champagne/80">No reviews match those filters yet.</p>
      )}
    </div>
  );
}
