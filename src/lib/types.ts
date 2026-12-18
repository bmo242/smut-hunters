// App-side shapes. Database columns are snake_case; see src/lib/mappers.ts.

export type Status = "draft" | "published";

/** A book the site reviews (written by someone else). */
export interface ReviewedBook {
  id: string;
  slug: string;
  title: string;
  author: string;
  series?: string;
  genres: string[];
  tropes: string[];
  /** 0–5 in halves */
  spice: number;
  /** Full URL of the cover (usually in Supabase Storage). */
  coverImage?: string;
  teaser: string;
  /** Plain text; paragraphs separated by blank lines. */
  review: string;
  summary: string;
  spiceNote?: string;
  /** "Read if you love: …" line */
  readIf?: string;
  publishedAt: string; // YYYY-MM-DD
  featured: boolean;
  status: Status;
  updatedAt?: string;
}

export interface BuyLink {
  label: string;
  url: string;
}

/** A book written by the site owners. */
export interface OwnBook {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  tropes: string[];
  spice: number;
  coverImage?: string;
  buyLinks: BuyLink[];
  releaseDate?: string;
  sortOrder: number;
  status: Status;
  updatedAt?: string;
}

export interface SpiceLevelInfo {
  level: number;
  label: string;
  text: string;
}

export interface Author {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo?: string;
  favouriteTropes: string[];
  currentRead?: string;
  instagram?: string;
  sortOrder: number;
  visible: boolean;
  updatedAt?: string;
}

export interface SiteSettings {
  name: string;
  aboutHeading: string;
  aboutImage?: string;
  spiceGuide: SpiceLevelInfo[];
  tagline: string;
  intro: string;
  about: string;
  email: string;
  socials: { instagram?: string; tiktok?: string; goodreads?: string };
  updatedAt?: string;
}
