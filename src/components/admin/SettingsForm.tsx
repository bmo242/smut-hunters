"use client";

import { useActionState } from "react";
import { saveSettings, type ActionState } from "@/app/admin/actions";
import type { SiteSettings } from "@/lib/types";
import SpiceRating from "@/components/SpiceRating";
import { Card } from "./ui";
import { Field, FormMessage, ImageField, SubmitButton, inputCls } from "./fields";

export default function SettingsForm({ settings }: { settings: SiteSettings }) {
  const [state, action] = useActionState<ActionState, FormData>(saveSettings, undefined);
  return (
    <form action={action} className="max-w-3xl space-y-6">
      <FormMessage state={state} />
      <Card className="space-y-5">
        <h2 className="font-display text-lg text-cream">Home page</h2>
        <Field label="Site name">
          <input name="name" defaultValue={settings.name} className={inputCls} />
        </Field>
        <Field label="Tagline" hint="Small capitals under the logo, e.g. Book Reviews · Spicy Reads · Romance Obsession">
          <input name="tagline" defaultValue={settings.tagline} className={inputCls} />
        </Field>
        <Field label="Intro" hint="The sentence under the tagline. Also used at the top of the About page.">
          <textarea name="intro" rows={2} defaultValue={settings.intro} className={inputCls} />
        </Field>
      </Card>

      <Card className="space-y-5">
        <h2 className="font-display text-lg text-cream">About page</h2>
        <ImageField name="about_image" label="Story photo" initial={settings.aboutImage} aspect="aspect-[4/5]" hint="Shown beside your story on the About page." />
        <Field label="Story heading" hint="e.g. Two readers. One obsession.">
          <input name="about_heading" defaultValue={settings.aboutHeading} className={inputCls} />
        </Field>
        <Field label="Our story" hint="Leave a blank line between paragraphs. The first letter becomes a large decorative capital.">
          <textarea name="about" rows={10} defaultValue={settings.about} className={`${inputCls} leading-relaxed`} />
        </Field>
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="font-display text-lg text-cream">Spice rating guide</h2>
          <p className="mt-1 text-sm text-champagne/70">Explains each flame level on the About page.</p>
        </div>
        {[1, 2, 3, 4, 5].map((level) => {
          const entry = settings.spiceGuide.find((s) => s.level === level);
          return (
            <div key={level} className="grid items-start gap-3 md:grid-cols-[140px_160px_1fr]">
              <div className="pt-2"><SpiceRating value={level} size={16} /></div>
              <input name={`spice_label_${level}`} defaultValue={entry?.label} placeholder="Label" aria-label={`Level ${level} label`} className={inputCls} />
              <input name={`spice_text_${level}`} defaultValue={entry?.text} placeholder="What this level means" aria-label={`Level ${level} description`} className={inputCls} />
            </div>
          );
        })}
      </Card>

      <Card className="space-y-5">
        <h2 className="font-display text-lg text-cream">Contact &amp; social</h2>
        <Field label="Contact email" hint="Where the contact form sends messages.">
          <input type="email" name="email" defaultValue={settings.email} className={inputCls} />
        </Field>
        <div className="grid gap-5 md:grid-cols-3">
          <Field label="Instagram">
            <input name="instagram" defaultValue={settings.socials.instagram} placeholder="https://instagram.com/…" className={inputCls} />
          </Field>
          <Field label="TikTok">
            <input name="tiktok" defaultValue={settings.socials.tiktok} placeholder="https://tiktok.com/@…" className={inputCls} />
          </Field>
          <Field label="Goodreads">
            <input name="goodreads" defaultValue={settings.socials.goodreads} placeholder="https://goodreads.com/…" className={inputCls} />
          </Field>
        </div>
        <p className="text-xs text-champagne/60">Leave a link empty to hide that icon.</p>
      </Card>

      <SubmitButton>Save settings</SubmitButton>
    </form>
  );
}
