// These shapes mirror the tables in supabase/schema.sql,
// so switching from JSON files to Supabase later needs no page changes.

export type SpiceLevel = 0 | 0.5 | 1 | 1.5 | 2 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5;

/** A book the site reviews (written by someone else). */
export interface ReviewedBook {
  slug: string;
  title: string;
  author: string;
  series?: string;
  genres: string[];
  tropes: string[];
  spice: SpiceLevel;
  /** Optional path in /public (e.g. "/covers/fourth-wing.jpg") or a full URL. */
  coverImage?: string;
  /** Short one-liner shown on cards. */
  teaser: string;
  /** Our review, plain text paragraphs separated by blank lines. */
  review: string;
  /** Book summary, no spoilers. */
  summary: string;
  spiceNote?: string;
  publishedAt: string; // ISO date the review went live
  featured?: boolean;
}

/** A book written by the site owners. */
export interface OwnBook {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  tropes: string[];
  spice: SpiceLevel;
  coverImage?: string;
  buyLinks: { label: string; url: string }[];
  releaseDate?: string;
}

export interface SiteSettings {
  name: string;
  tagline: string;
  intro: string;
  email: string;
  socials: { instagram?: string; tiktok?: string; goodreads?: string };
}
