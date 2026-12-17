"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from "react";
import { browserSupabase } from "@/lib/supabase/browser";
import { MEDIA_BUCKET, publicMediaUrl } from "@/lib/supabase/config";
import { uploadImage } from "./fields";

type Item = { name: string; path: string; url: string; size: number; created: string };

export default function MediaLibrary() {
  const [items, setItems] = useState<Item[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    const { data, error } = await browserSupabase()
      .storage.from(MEDIA_BUCKET)
      .list("uploads", { limit: 500, sortBy: { column: "created_at", order: "desc" } });
    if (error) {
      setMsg(error.message);
      setItems([]);
      return;
    }
    setItems(
      (data ?? [])
        .filter((f) => f.id && f.name !== ".emptyFolderPlaceholder")
        .map((f) => ({
          name: f.name,
          path: `uploads/${f.name}`,
          url: publicMediaUrl(`uploads/${f.name}`),
          size: Number(f.metadata?.size ?? 0),
          created: f.created_at ?? "",
        })),
    );
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setMsg(null);
    try {
      for (const f of Array.from(files)) await uploadImage(f);
      setMsg(`${files.length} image${files.length > 1 ? "s" : ""} uploaded.`);
      await load();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function remove(item: Item) {
    if (!window.confirm(`Delete ${item.name}? Anything still using it will show no image.`)) return;
    const { error } = await browserSupabase().storage.from(MEDIA_BUCKET).remove([item.path]);
    if (error) setMsg(error.message);
    else setItems((items ?? []).filter((i) => i.path !== item.path));
  }

  async function copy(item: Item) {
    await navigator.clipboard.writeText(item.url);
    setCopied(item.path);
    setTimeout(() => setCopied(null), 1500);
  }

  return (
    <div>
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          onFiles(e.dataTransfer.files);
        }}
        className="mb-6 flex flex-col items-center justify-center gap-3 rounded-sm border border-dashed border-champagne/35 bg-ink/50 px-6 py-10 text-center"
      >
        <p className="text-champagne/80">Drag images here, or</p>
        <button
          type="button"
          disabled={busy}
          onClick={() => fileRef.current?.click()}
          className="rounded-sm border border-rose/70 bg-burgundy/80 px-5 py-2 text-sm text-cream disabled:opacity-60"
        >
          {busy ? "Uploading…" : "Choose files"}
        </button>
        <p className="text-xs text-champagne/60">JPG, PNG, WebP, AVIF or GIF, up to 10MB each.</p>
        <input
          ref={fileRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
          className="hidden"
          onChange={(e) => onFiles(e.target.files)}
        />
      </div>

      {msg && <p className="mb-4 text-sm text-champagne">{msg}</p>}

      {items === null ? (
        <p className="text-champagne/70">Loading…</p>
      ) : items.length === 0 ? (
        <p className="text-champagne/70">No images yet. Covers you upload while editing appear here too.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {items.map((it) => (
            <li key={it.path} className="overflow-hidden rounded-sm border border-champagne/15 bg-ink/60">
              <a href={it.url} target="_blank" className="block aspect-square bg-plum">
                <img src={it.url} alt="" loading="lazy" className="h-full w-full object-cover" />
              </a>
              <div className="space-y-1 p-2 text-xs">
                <p className="truncate text-champagne/80" title={it.name}>{it.name}</p>
                <div className="flex justify-between">
                  <button type="button" onClick={() => copy(it)} className="text-cream hover:text-rose">
                    {copied === it.path ? "Copied!" : "Copy link"}
                  </button>
                  <button type="button" onClick={() => remove(it)} className="text-champagne/60 hover:text-rose">
                    Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
