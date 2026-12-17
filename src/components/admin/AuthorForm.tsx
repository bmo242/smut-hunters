"use client";

import { useActionState } from "react";
import { saveAuthor, type ActionState } from "@/app/admin/actions";
import type { Author } from "@/lib/types";
import { Field, FormMessage, ImageField, SubmitButton, TagInput, hintCls, inputCls } from "./fields";

export default function AuthorForm({ author, tropes }: { author?: Author; tropes: string[] }) {
  const [state, action] = useActionState<ActionState, FormData>(saveAuthor, undefined);
  return (
    <form action={action} className="space-y-8">
      {author && <input type="hidden" name="id" value={author.id} />}
      <FormMessage state={state} />

      <div className="grid gap-8 xl:grid-cols-[1fr_220px]">
        <div className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Name *" hint="Real name or pen name, whatever you want readers to see.">
              <input name="name" required defaultValue={author?.name} className={inputCls} />
            </Field>
            <Field label="Role / tagline" hint="e.g. Co-founder · Dark romance devotee">
              <input name="role" defaultValue={author?.role} className={inputCls} />
            </Field>
          </div>

          <Field label="Bio" hint="Leave a blank line between paragraphs. 2–3 short paragraphs reads best.">
            <textarea name="bio" rows={8} defaultValue={author?.bio} className={`${inputCls} leading-relaxed`} />
          </Field>

          <TagInput
            name="favourite_tropes"
            label="Favourite tropes"
            initial={author?.favouriteTropes ?? []}
            suggestions={tropes}
          />

          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Currently reading" hint="Book title. Update it whenever you like.">
              <input name="current_read" defaultValue={author?.currentRead} className={inputCls} />
            </Field>
            <Field label="Instagram" hint="Profile link or @handle (optional).">
              <input name="instagram" defaultValue={author?.instagram} placeholder="@yourhandle" className={inputCls} />
            </Field>
          </div>
        </div>

        <div className="space-y-6">
          <ImageField name="photo" label="Photo" initial={author?.photo} aspect="aspect-square" hint="Shown in a circle. A square photo works best." />
          <Field label="Display order" hint="Lower numbers show first.">
            <input type="number" name="sort_order" defaultValue={author?.sortOrder ?? 0} className={inputCls} />
          </Field>
          <label className="flex items-start gap-3 text-sm text-champagne">
            <input type="checkbox" name="visible" defaultChecked={author?.visible ?? true} className="mt-0.5 h-4 w-4 accent-rose" />
            <span>
              Show on About page
              <span className={`block ${hintCls}`}>Untick to hide without deleting.</span>
            </span>
          </label>
        </div>
      </div>

      <div className="sticky bottom-0 -mx-5 flex flex-wrap items-center gap-3 border-t border-champagne/10 bg-[#140a12]/95 px-5 py-4 backdrop-blur lg:-mx-10 lg:px-10">
        <SubmitButton>{author ? "Save changes" : "Add author"}</SubmitButton>
        <a href="/about" target="_blank" className="ml-auto text-sm text-champagne/80 hover:text-cream">View About page ↗</a>
      </div>
    </form>
  );
}
