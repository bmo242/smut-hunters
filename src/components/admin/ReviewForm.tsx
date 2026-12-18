"use client";

import { useActionState, useState } from "react";
import { saveReview, type ActionState } from "@/app/admin/actions";
import type { ReviewedBook } from "@/lib/types";
import {
  Field,
  FormMessage,
  ImageField,
  SpiceInput,
  SubmitButton,
  TagInput,
  hintCls,
  inputCls,
} from "./fields";

const toSlug = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export default function ReviewForm({
  review,
  genres,
  tropes,
}: {
  review?: ReviewedBook;
  genres: string[];
  tropes: string[];
}) {
  const [state, action] = useActionState<ActionState, FormData>(saveReview, undefined);
  const [title, setTitle] = useState(review?.title ?? "");
  const [slug, setSlug] = useState(review?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(review));
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form action={action} className="space-y-8">
      {review && <input type="hidden" name="id" value={review.id} />}
      {review && <input type="hidden" name="prev_slug" value={review.slug} />}
      {review && <input type="hidden" name="status" value={review.status} />}

      <FormMessage state={state} />

      <div className="grid gap-8 xl:grid-cols-[1fr_220px]">
        <div className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Book title *">
              <input
                name="title"
                required
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!slugTouched) setSlug(toSlug(e.target.value));
                }}
                className={inputCls}
              />
            </Field>
            <Field label="Author *">
              <input name="author" required defaultValue={review?.author} className={inputCls} />
            </Field>
            <Field label="Series" hint="e.g. The Empyrean #1 (optional)">
              <input name="series" defaultValue={review?.series} className={inputCls} />
            </Field>
            <Field label="Web address" hint={`smuthunters…/reviews/${slug || "your-book"}`}>
              <input
                name="slug"
                value={slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(toSlug(e.target.value));
                }}
                className={inputCls}
              />
            </Field>
          </div>

          <TagInput name="genres" label="Genres" initial={review?.genres ?? []} suggestions={genres} />
          <TagInput name="tropes" label="Tropes" initial={review?.tropes ?? []} suggestions={tropes} />

          <div className="grid gap-5 md:grid-cols-2">
            <SpiceInput initial={review?.spice ?? 3} />
            <Field label="Spice note" hint="Shown under the flames, e.g. “Steamy, detailed and frequent.”">
              <input name="spice_note" defaultValue={review?.spiceNote} className={inputCls} />
            </Field>
          </div>

          <Field label="Teaser" hint="One line shown on review cards.">
            <input name="teaser" defaultValue={review?.teaser} maxLength={160} className={inputCls} />
          </Field>

          <Field label="Summary (no spoilers, optional)">
            <textarea name="summary" rows={4} defaultValue={review?.summary} className={inputCls} />
          </Field>

          <Field label="Our review" hint="Leave a blank line between paragraphs.">
            <textarea name="review" rows={12} defaultValue={review?.review} className={`${inputCls} leading-relaxed`} />
          </Field>

          <Field label="Read if you love…" hint="e.g. Enemies to lovers, slow burns and emotionally unavailable men.">
            <input name="read_if" defaultValue={review?.readIf} className={inputCls} />
          </Field>
        </div>

        <div className="space-y-6">
          <ImageField name="cover_image" label="Cover" initial={review?.coverImage} hint="JPG, PNG or WebP. Portrait works best." />
          <Field label="Review date">
            <input type="date" name="published_at" defaultValue={review?.publishedAt ?? today} className={inputCls} />
          </Field>
          <label className="flex items-start gap-3 text-sm text-champagne">
            <input type="checkbox" name="featured" defaultChecked={review?.featured} className="mt-0.5 h-4 w-4 accent-rose" />
            <span>
              Feature on home page
              <span className={`block ${hintCls}`}>Shows in “Latest Reviews” (newest 3).</span>
            </span>
          </label>
        </div>
      </div>

      <div className="sticky bottom-0 -mx-5 flex flex-wrap items-center gap-3 border-t border-champagne/10 bg-[#140a12]/95 px-5 py-4 backdrop-blur lg:-mx-10 lg:px-10">
        <SubmitButton intent="publish">{review?.status === "published" ? "Update" : "Publish"}</SubmitButton>
        <SubmitButton intent="draft" variant="outline">
          {review?.status === "published" ? "Unpublish (save as draft)" : "Save draft"}
        </SubmitButton>
        {review?.status === "published" && (
          <a href={`/reviews/${review.slug}`} target="_blank" className="ml-auto text-sm text-champagne/80 hover:text-cream">
            View on site ↗
          </a>
        )}
      </div>
    </form>
  );
}
