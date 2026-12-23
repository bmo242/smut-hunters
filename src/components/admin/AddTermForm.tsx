"use client";

import { useActionState, useEffect, useRef } from "react";
import { addTerms, type ActionState } from "@/app/admin/actions";
import { FormMessage, inputCls } from "./fields";

/** "Add a genre" / "Add a trope" box on the Tropes & Genres page. */
export default function AddTermForm({ kind }: { kind: "genre" | "trope" }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(addTerms, undefined);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (state?.ok && inputRef.current) inputRef.current.value = "";
  }, [state]);
  return (
    <form action={action} className="mb-4 space-y-2">
      <input type="hidden" name="kind" value={kind} />
      <div className="flex gap-2">
        <input
          ref={inputRef}
          name="names"
          placeholder={kind === "genre" ? "e.g. Dark Romance, Paranormal" : "e.g. Fake Dating, Touch Her and Die"}
          className={`${inputCls} py-2`}
          aria-label={`New ${kind}s`}
        />
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 rounded-sm border border-rose/70 bg-burgundy/80 px-4 py-2 text-sm text-cream hover:bg-burgundy disabled:opacity-60"
        >
          {pending ? "Adding…" : "Add"}
        </button>
      </div>
      <p className="text-xs text-champagne/60">Add one, or several separated by commas. They&apos;ll show as picks when you edit a review.</p>
      <FormMessage state={state} />
    </form>
  );
}
