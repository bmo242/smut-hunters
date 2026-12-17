"use client";

import { useActionState } from "react";
import { addAdmin, type ActionState } from "@/app/admin/actions";
import { FormMessage, SubmitButton, inputCls } from "./fields";

export default function AddAdminForm() {
  const [state, action] = useActionState<ActionState, FormData>(addAdmin, undefined);
  return (
    <form action={action} className="space-y-3">
      <input type="email" name="email" required placeholder="name@example.com" className={inputCls} />
      <SubmitButton>Add to team</SubmitButton>
      <FormMessage state={state} />
      <p className="text-xs text-champagne/60">
        Then send them to <span className="text-cream">/signup</span> to create their account with that email.
      </p>
    </form>
  );
}
