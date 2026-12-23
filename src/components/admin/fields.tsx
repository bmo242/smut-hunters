"use client";

/* eslint-disable @next/next/no-img-element */
import { useId, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { browserSupabase } from "@/lib/supabase/browser";
import { MEDIA_BUCKET, publicMediaUrl } from "@/lib/supabase/config";
import SpiceRating from "@/components/SpiceRating";

export const inputCls =
  "w-full rounded-sm border border-champagne/25 bg-ink/70 px-3 py-2 text-cream placeholder:text-champagne/40 focus:border-rose focus:outline-none";
export const labelCls = "mb-1.5 block text-sm font-medium text-champagne";
export const hintCls = "mt-1 text-xs text-champagne/60";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      {children}
      {hint && <span className={`block ${hintCls}`}>{hint}</span>}
    </label>
  );
}

/* ------------------------------ Tags ------------------------------ */

export function TagInput({
  name,
  label,
  initial,
  suggestions,
  hint,
}: {
  name: string;
  label: string;
  initial: string[];
  suggestions: string[];
  hint?: string;
}) {
  const [tags, setTags] = useState<string[]>(initial);
  const [draft, setDraft] = useState("");
  const listId = useId();

  function add(value: string) {
    const v = value.trim().replace(/,$/, "").trim();
    if (!v) return;
    const existing = suggestions.find((s) => s.toLowerCase() === v.toLowerCase()) ?? v;
    if (!tags.some((t) => t.toLowerCase() === existing.toLowerCase())) setTags([...tags, existing]);
    setDraft("");
  }

  return (
    <div>
      <span className={labelCls}>{label}</span>
      <input type="hidden" name={name} value={JSON.stringify(tags)} />
      <div className="flex flex-wrap items-center gap-1.5 rounded-sm border border-champagne/25 bg-ink/70 p-2 focus-within:border-rose">
        {tags.map((t) => (
          <span key={t} className="inline-flex items-center gap-1 rounded-sm border border-rose/50 bg-burgundy/40 px-2 py-0.5 text-sm text-cream">
            {t}
            <button
              type="button"
              aria-label={`Remove ${t}`}
              className="px-0.5 text-champagne/70 hover:text-cream"
              onClick={() => setTags(tags.filter((x) => x !== t))}
            >
              ×
            </button>
          </span>
        ))}
        <input
          list={listId}
          value={draft}
          onChange={(e) => {
            const v = e.target.value;
            if (v.endsWith(",")) add(v);
            else setDraft(v);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add(draft);
            } else if (e.key === "Backspace" && !draft && tags.length) {
              setTags(tags.slice(0, -1));
            }
          }}
          onBlur={() => add(draft)}
          placeholder={tags.length ? "Add another…" : "Type and press Enter"}
          className="min-w-[10rem] flex-1 bg-transparent px-1 py-1 text-cream placeholder:text-champagne/40 focus:outline-none"
        />
        <datalist id={listId}>
          {suggestions.filter((s) => !tags.includes(s)).map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>
      </div>
      {suggestions.some((s) => !tags.includes(s)) && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {suggestions
            .filter((s) => !tags.includes(s))
            .map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => add(s)}
                className="rounded-sm border border-champagne/20 px-2 py-0.5 text-xs text-champagne/80 transition hover:border-rose hover:text-cream"
              >
                + {s}
              </button>
            ))}
        </div>
      )}
      <span className={`block ${hintCls}`}>
        {hint ?? "Tap one above to add it, or type a new one and press Enter. New ones are saved to your list."}
      </span>
    </div>
  );
}

/* ------------------------------ Spice ------------------------------ */

export function SpiceInput({ initial }: { initial: number }) {
  const [value, setValue] = useState(initial);
  return (
    <div>
      <span className={labelCls}>Spice level</span>
      <div className="flex flex-wrap items-center gap-4 rounded-sm border border-champagne/25 bg-ink/70 px-3 py-2.5">
        <input
          type="range"
          name="spice"
          min={0}
          max={5}
          step={0.5}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="w-40 accent-rose"
          aria-label="Spice level"
        />
        <SpiceRating value={value} size={20} />
        <span className="text-sm text-champagne">{value} / 5</span>
      </div>
    </div>
  );
}

/* ------------------------------ Image ------------------------------ */

export async function uploadImage(file: File, folder = "uploads") {
  const supabase = browserSupabase();
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const base = file.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 50) || "image";
  const path = `${folder}/${base}-${Date.now().toString(36)}.${ext}`;
  const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, file, {
    cacheControl: "31536000",
    upsert: false,
    contentType: file.type,
  });
  if (error) throw error;
  return publicMediaUrl(path);
}

export function ImageField({
  name,
  label,
  initial,
  aspect = "aspect-[2/3]",
  hint,
}: {
  name: string;
  label: string;
  initial?: string;
  aspect?: string;
  hint?: string;
}) {
  const [url, setUrl] = useState(initial ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function onFile(file?: File) {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setError("That image is over 10MB. Please use a smaller file.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      setUrl(await uploadImage(file));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <span className={labelCls}>{label}</span>
      <input type="hidden" name={name} value={url} />
      <div
        className={`relative w-44 overflow-hidden rounded-sm border border-dashed border-champagne/35 bg-ink/70 ${aspect}`}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          onFile(e.dataTransfer.files?.[0]);
        }}
      >
        {url ? (
          <img src={url} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center p-3 text-center text-xs text-champagne/60">
            Drop an image here or click Upload
          </div>
        )}
        {busy && <div className="absolute inset-0 flex items-center justify-center bg-ink/70 text-sm text-cream">Uploading…</div>}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" onClick={() => fileRef.current?.click()} className="rounded-sm border border-champagne/40 px-3 py-1 text-sm text-cream hover:border-rose">
          {url ? "Replace" : "Upload"}
        </button>
        {url && (
          <button type="button" onClick={() => setUrl("")} className="rounded-sm px-3 py-1 text-sm text-champagne/70 hover:text-cream">
            Remove
          </button>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
          className="hidden"
          onChange={(e) => onFile(e.target.files?.[0])}
        />
      </div>
      {error && <p className="mt-1 text-xs text-rose">{error}</p>}
      {hint && <p className={hintCls}>{hint}</p>}
    </div>
  );
}

/* ------------------------------ Buy links ------------------------------ */

export function BuyLinksInput({ initial }: { initial: { label: string; url: string }[] }) {
  const [links, setLinks] = useState(initial.length ? initial : [{ label: "Amazon", url: "" }]);
  const update = (i: number, key: "label" | "url", v: string) =>
    setLinks(links.map((l, j) => (j === i ? { ...l, [key]: v } : l)));
  return (
    <div>
      <span className={labelCls}>Where to buy</span>
      <input type="hidden" name="buy_links" value={JSON.stringify(links)} />
      <div className="space-y-2">
        {links.map((l, i) => (
          <div key={i} className="flex gap-2">
            <input value={l.label} onChange={(e) => update(i, "label", e.target.value)} placeholder="Store (e.g. Amazon)" className={`${inputCls} max-w-[11rem]`} />
            <input value={l.url} onChange={(e) => update(i, "url", e.target.value)} placeholder="https://…" type="url" className={inputCls} />
            <button type="button" aria-label="Remove link" onClick={() => setLinks(links.filter((_, j) => j !== i))} className="px-2 text-champagne/70 hover:text-cream">
              ×
            </button>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setLinks([...links, { label: "", url: "" }])} className="mt-2 text-sm text-rose hover:text-cream">
        + Add another store
      </button>
    </div>
  );
}

/* ------------------------------ Buttons ------------------------------ */

export function SubmitButton({
  children,
  intent,
  variant = "solid",
}: {
  children: React.ReactNode;
  intent?: string;
  variant?: "solid" | "outline";
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      name={intent ? "intent" : undefined}
      value={intent}
      disabled={pending}
      className={`rounded-sm border px-5 py-2 text-sm tracking-wide text-cream transition-colors disabled:opacity-60 ${
        variant === "solid" ? "border-rose/70 bg-burgundy/80 hover:bg-burgundy" : "border-champagne/40 hover:border-rose"
      }`}
    >
      {pending ? "Saving…" : children}
    </button>
  );
}

export function ConfirmButton({
  message,
  children,
  className = "",
}: {
  message: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="submit"
      className={className || "rounded-sm px-4 py-2 text-sm text-champagne/70 hover:text-rose"}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}

export function FormMessage({ state }: { state?: { error?: string; ok?: string } }) {
  if (!state?.error && !state?.ok) return null;
  return (
    <p
      role={state.error ? "alert" : "status"}
      className={`rounded-sm border px-4 py-2.5 text-sm ${
        state.error ? "border-rose/60 bg-burgundy/30 text-cream" : "border-emerald-400/40 bg-emerald-900/20 text-emerald-100"
      }`}
    >
      {state.error ?? state.ok}
    </p>
  );
}
