"use client";

import { useActionState } from "react";
import { saveSettings, type ActionState } from "@/app/admin/actions";
import type { SiteSettings } from "@/lib/types";
import { Card } from "./ui";
import { Field, FormMessage, SubmitButton, inputCls } from "./fields";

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
        <Field label="About us" hint="Leave a blank line between paragraphs.">
          <textarea name="about" rows={10} defaultValue={settings.about} className={`${inputCls} leading-relaxed`} />
        </Field>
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
