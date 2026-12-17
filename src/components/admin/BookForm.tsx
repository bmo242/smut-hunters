"use client";

import { useActionState, useState } from "react";
import { saveBook, type ActionState } from "@/app/admin/actions";
import type { OwnBook } from "@/lib/types";
import {
  BuyLinksInput,
  Field,
  FormMessage,
  ImageField,
  SpiceInput,
  SubmitButton,
  TagInput,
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

export default function BookForm({ book, tropes }: { book?: OwnBook; tropes: string[] }) {
  const [state, action] = useActionState<ActionState, FormData>(saveBook, undefined);
  const [slug, setSlug] = useState(book?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(book));

  return (
    <form action={action} className="space-y-8">
      {book && <input type="hidden" name="id" value={book.id} />}
      {book && <input type="hidden" name="status" value={book.status} />}
      <FormMessage state={state} />

      <div className="grid gap-8 xl:grid-cols-[1fr_220px]">
        <div className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Title *">
              <input
                name="title"
                required
                defaultValue={book?.title}
                onChange={(e) => !slugTouched && setSlug(toSlug(e.target.value))}
                className={inputCls}
              />
            </Field>
            <Field label="Web address" hint={`Used as #${slug || "book-title"} on the Our Books page`}>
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

          <Field label="Tagline" hint="The one-line hook in italics.">
            <input name="tagline" defaultValue={book?.tagline} className={inputCls} />
          </Field>

          <Field label="Description / blurb" hint="Leave a blank line between paragraphs.">
            <textarea name="description" rows={8} defaultValue={book?.description} className={`${inputCls} leading-relaxed`} />
          </Field>

          <TagInput name="tropes" label="Tropes" initial={book?.tropes ?? []} suggestions={tropes} />
          <SpiceInput initial={book?.spice ?? 3} />
          <BuyLinksInput initial={book?.buyLinks ?? []} />
        </div>

        <div className="space-y-6">
          <ImageField name="cover_image" label="Cover" initial={book?.coverImage} />
          <Field label="Release date">
            <input type="date" name="release_date" defaultValue={book?.releaseDate} className={inputCls} />
          </Field>
          <Field label="Display order" hint="Lower numbers show first.">
            <input type="number" name="sort_order" defaultValue={book?.sortOrder ?? 0} className={inputCls} />
          </Field>
        </div>
      </div>

      <div className="sticky bottom-0 -mx-5 flex flex-wrap items-center gap-3 border-t border-champagne/10 bg-[#140a12]/95 px-5 py-4 backdrop-blur lg:-mx-10 lg:px-10">
        <SubmitButton intent="publish">{book?.status === "published" ? "Update" : "Publish"}</SubmitButton>
        <SubmitButton intent="draft" variant="outline">
          {book?.status === "published" ? "Unpublish (save as draft)" : "Save draft"}
        </SubmitButton>
        {book?.status === "published" && (
          <a href={`/our-books#${book.slug}`} target="_blank" className="ml-auto text-sm text-champagne/80 hover:text-cream">
            View on site ↗
          </a>
        )}
      </div>
    </form>
  );
}
