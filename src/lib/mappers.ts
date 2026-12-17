import type { BuyLink, OwnBook, ReviewedBook, SiteSettings, Status } from "./types";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Row = Record<string, any>;

const opt = (v: unknown) => (v === null || v === undefined || v === "" ? undefined : String(v));

export function rowToReview(r: Row): ReviewedBook {
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    author: r.author,
    series: opt(r.series),
    genres: r.genres ?? [],
    tropes: r.tropes ?? [],
    spice: Number(r.spice ?? 0),
    coverImage: opt(r.cover_image),
    teaser: r.teaser ?? "",
    review: r.review ?? "",
    summary: r.summary ?? "",
    spiceNote: opt(r.spice_note),
    publishedAt: r.published_at,
    featured: Boolean(r.featured),
    status: (r.status ?? "draft") as Status,
    updatedAt: r.updated_at,
  };
}

export function rowToOwnBook(r: Row): OwnBook {
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    tagline: r.tagline ?? "",
    description: r.description ?? "",
    tropes: r.tropes ?? [],
    spice: Number(r.spice ?? 0),
    coverImage: opt(r.cover_image),
    buyLinks: (Array.isArray(r.buy_links) ? r.buy_links : []) as BuyLink[],
    releaseDate: opt(r.release_date),
    sortOrder: Number(r.sort_order ?? 0),
    status: (r.status ?? "draft") as Status,
    updatedAt: r.updated_at,
  };
}

export function rowToSettings(r: Row | null): SiteSettings {
  return {
    name: r?.name ?? "Smut Hunters",
    tagline: r?.tagline ?? "",
    intro: r?.intro ?? "",
    about: r?.about ?? "",
    email: r?.email ?? "",
    socials: {
      instagram: opt(r?.instagram),
      tiktok: opt(r?.tiktok),
      goodreads: opt(r?.goodreads),
    },
    updatedAt: r?.updated_at,
  };
}
