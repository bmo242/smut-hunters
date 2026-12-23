"use client";

import { useActionState } from "react";
import { addAdmin, resendInvite, type ActionState } from "@/app/admin/actions";
import { FormMessage, SubmitButton, inputCls } from "./fields";

export default function AddAdminForm() {
  const [state, action] = useActionState<ActionState, FormData>(addAdmin, undefined);
  return (
    <form action={action} className="space-y-3">
      <input type="email" name="email" required placeholder="name@example.com" className={inputCls} />
      <label className="flex items-center gap-2 text-sm text-champagne/85">
        <input type="checkbox" name="invite" defaultChecked className="h-4 w-4 accent-rose" />
        Email them an invite
      </label>
      <SubmitButton>Add to team</SubmitButton>
      <FormMessage state={state} />
      <p className="text-xs text-champagne/60">
        The invite has a link that signs them in and asks them to choose a password. Without an invite, they can
        sign up themselves at <span className="text-cream">/signup</span> with that email.
      </p>
    </form>
  );
}

/** Small "Send invite" / "Resend invite" button for someone on the team who hasn't joined yet. */
export function InviteButton({ email, resend }: { email: string; resend: boolean }) {
  const [state, action] = useActionState<ActionState, FormData>(resendInvite, undefined);
  return (
    <form action={action} className="flex flex-col items-end gap-1">
      <input type="hidden" name="email" value={email} />
      {state?.ok ? (
        <span className="text-xs text-emerald-300/90">Invite sent</span>
      ) : (
        <button
          type="submit"
          className="rounded-sm border border-champagne/30 px-3 py-1.5 text-xs text-champagne transition hover:border-rose hover:text-cream"
        >
          {resend ? "Resend invite" : "Send invite"}
        </button>
      )}
      {state?.error && <span className="max-w-56 text-right text-xs text-rose">{state.error}</span>}
    </form>
  );
}
