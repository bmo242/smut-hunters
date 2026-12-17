/**
 * The ONLY place the site reads content from.
 *
 * Today it reads the JSON files in /src/content.
 * To move to Supabase, rewrite these functions to query the tables in
 * supabase/schema.sql (see README → "Switching to Supabase").
 * Every page calls these functions, so nothing else needs to change.
 */
import reviewsJson from "@/content/reviews.json";
import booksJson from "@/content/our-books.json";
import settingsJson from "@/content/settings.json";
import type { OwnBook, ReviewedBook, SiteSettings } from "./types";

const reviews = reviewsJson as ReviewedBook[];
const ownBooks = booksJson as OwnBook[];
const settings = settingsJson as SiteSettings;

export async function getSettings(): Promise<SiteSettings> {
  return settings;
}

export async function getReviews(): Promise<ReviewedBook[]> {
  return [...reviews].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getLatestReviews(count = 3): Promise<ReviewedBook[]> {
  const all = await getReviews();
  const featured = all.filter((r) => r.featured);
  return (featured.length >= count ? featured : all).slice(0, count);
}

export async function getReview(slug: string): Promise<ReviewedBook | undefined> {
  return reviews.find((r) => r.slug === slug);
}

export async function getOwnBooks(): Promise<OwnBook[]> {
  return ownBooks;
}

/** Unique genres and tropes across all reviews, for the filters. */
export async function getFilterOptions() {
  const genres = new Set<string>();
  const tropes = new Set<string>();
  for (const r of reviews) {
    r.genres.forEach((g) => genres.add(g));
    r.tropes.forEach((t) => tropes.add(t));
  }
  return {
    genres: [...genres].sort(),
    tropes: [...tropes].sort(),
  };
}
