/**
 * Public content reads (what visitors see). Only published rows are returned.
 *
 * Each function is cached and tagged. When an author saves something in /admin,
 * the matching tag is refreshed (see src/app/admin/actions.ts), so the live site
 * updates straight away without a redeploy.
 */
import { cacheTag } from "next/cache";
import { rowToAuthor, rowToOwnBook, rowToReview, rowToSettings } from "./mappers";
import { publicSupabase } from "./supabase/public";
import type { Author, OwnBook, ReviewedBook, SiteSettings } from "./types";

export const TAGS = {
  reviews: "reviews",
  books: "own-books",
  settings: "settings",
  authors: "authors",
  review: (slug: string) => `review:${slug}`,
} as const;

export async function getSettings(): Promise<SiteSettings> {
  "use cache";
  cacheTag(TAGS.settings);
  const { data, error } = await publicSupabase().from("site_settings").select("*").eq("id", 1).maybeSingle();
  if (error) throw new Error(`Couldn't load site settings: ${error.message}`);
  return rowToSettings(data);
}

export async function getReviews(): Promise<ReviewedBook[]> {
  "use cache";
  cacheTag(TAGS.reviews);
  const { data, error } = await publicSupabase()
    .from("reviews")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Couldn't load reviews: ${error.message}`);
  return (data ?? []).map(rowToReview);
}

export async function getLatestReviews(count = 3): Promise<ReviewedBook[]> {
  const all = await getReviews();
  const featured = all.filter((r) => r.featured);
  return (featured.length >= count ? featured : [...featured, ...all.filter((r) => !r.featured)]).slice(0, count);
}

export async function getReview(slug: string): Promise<ReviewedBook | undefined> {
  "use cache";
  cacheTag(TAGS.reviews, TAGS.review(slug));
  const { data, error } = await publicSupabase()
    .from("reviews")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error) throw new Error(`Couldn't load review: ${error.message}`);
  return data ? rowToReview(data) : undefined;
}

export async function getOwnBooks(): Promise<OwnBook[]> {
  "use cache";
  cacheTag(TAGS.books);
  const { data, error } = await publicSupabase()
    .from("own_books")
    .select("*")
    .eq("status", "published")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) throw new Error(`Couldn't load books: ${error.message}`);
  return (data ?? []).map(rowToOwnBook);
}

export async function getAuthors(): Promise<Author[]> {
  "use cache";
  cacheTag(TAGS.authors);
  const { data, error } = await publicSupabase()
    .from("authors")
    .select("*")
    .eq("visible", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) throw new Error(`Couldn't load authors: ${error.message}`);
  return (data ?? []).map(rowToAuthor);
}

/** Unique genres and tropes across published reviews, for the filters. */
export async function getFilterOptions() {
  const reviews = await getReviews();
  const genres = new Set<string>();
  const tropes = new Set<string>();
  for (const r of reviews) {
    r.genres.forEach((g) => genres.add(g));
    r.tropes.forEach((t) => tropes.add(t));
  }
  return { genres: [...genres].sort(), tropes: [...tropes].sort() };
}
