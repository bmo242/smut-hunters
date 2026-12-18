import type { Author, BuyLink, OwnBook, ReviewedBook, SiteSettings, SpiceLevelInfo, Status } from "./types";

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
    readIf: opt(r.read_if),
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
    aboutHeading: r?.about_heading ?? "",
    aboutImage: opt(r?.about_image),
    spiceGuide: (Array.isArray(r?.spice_guide) ? r.spice_guide : []) as SpiceLevelInfo[],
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

export function rowToAuthor(r: Row): Author {
  return {
    id: r.id,
    name: r.name,
    role: r.role ?? "",
    bio: r.bio ?? "",
    photo: opt(r.photo),
    favouriteTropes: r.favourite_tropes ?? [],
    currentRead: opt(r.current_read),
    instagram: opt(r.instagram),
    sortOrder: Number(r.sort_order ?? 0),
    visible: r.visible !== false,
    updatedAt: r.updated_at,
  };
}
