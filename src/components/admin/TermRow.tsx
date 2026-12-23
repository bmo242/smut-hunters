"use client";

import { useActionState, useState } from "react";
import { renameTerm, type ActionState } from "@/app/admin/actions";
import { FormMessage, inputCls } from "./fields";

export default function TermRow({
  kind,
  name,
  count,
  others,
}: {
  kind: "trope" | "genre";
  name: string;
  count: number;
  others: string[];
}) {
  const [state, action, pending] = useActionState<ActionState, FormData>(renameTerm, undefined);
  const [editing, setEditing] = useState(false);

  if (state?.ok) {
    return (
      <li className="py-2.5">
        <FormMessage state={state} />
      </li>
    );
  }

  return (
    <li className="py-2.5">
      {!editing ? (
        <div className="flex items-center justify-between gap-3">
          <span className="text-cream">
            {name}{" "}
            <span className="text-xs text-champagne/60">· {count ? `used ${count}×` : "not used yet"}</span>
          </span>
          <button type="button" onClick={() => setEditing(true)} className="text-sm text-champagne/70 hover:text-rose">
            Rename / merge
          </button>
        </div>
      ) : (
        <form action={action} className="space-y-2">
          <input type="hidden" name="kind" value={kind} />
          <input type="hidden" name="old_name" value={name} />
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-champagne/70">“{name}” →</span>
            <input
              name="new_name"
              defaultValue={name}
              list={`merge-${kind}`}
              className={`${inputCls} max-w-xs py-1.5`}
              autoFocus
            />
            <datalist id={`merge-${kind}`}>
              {others.map((o) => (
                <option key={o} value={o} />
              ))}
            </datalist>
            <button type="submit" disabled={pending} className="rounded-sm border border-rose/70 bg-burgundy/80 px-3 py-1.5 text-sm text-cream disabled:opacity-60">
              {pending ? "Saving…" : "Save"}
            </button>
            <button
              type="submit"
              name="remove"
              value="1"
              disabled={pending}
              onClick={(e) => {
                if (!window.confirm(count ? `Remove “${name}” from all ${count} entries?` : `Remove “${name}” from the list?`)) e.preventDefault();
              }}
              className="px-2 text-sm text-champagne/70 hover:text-rose"
            >
              Remove everywhere
            </button>
            <button type="button" onClick={() => setEditing(false)} className="px-2 text-sm text-champagne/60 hover:text-cream">
              Cancel
            </button>
          </div>
          <p className="text-xs text-champagne/60">Pick an existing name to merge the two.</p>
          <FormMessage state={state} />
        </form>
      )}
    </li>
  );
}
