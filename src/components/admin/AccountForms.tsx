"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { browserSupabase } from "@/lib/supabase/browser";
import { Card } from "./ui";
import { Field, FormMessage, inputCls } from "./fields";

type Msg = { error?: string; ok?: string } | undefined;

function Save({ busy, children }: { busy: boolean; children: React.ReactNode }) {
  return (
    <button type="submit" disabled={busy} className="rounded-sm border border-rose/70 bg-burgundy/80 px-5 py-2 text-sm text-cream hover:bg-burgundy disabled:opacity-60">
      {busy ? "Saving…" : children}
    </button>
  );
}

export default function AccountForms({ name, email }: { name: string; email: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [msgs, setMsgs] = useState<Record<string, Msg>>({});
  const set = (k: string, m: Msg) => setMsgs((s) => ({ ...s, [k]: m }));

  async function run(key: string, fn: () => Promise<string>) {
    setBusy(key);
    set(key, undefined);
    try {
      set(key, { ok: await fn() });
      router.refresh();
    } catch (e) {
      set(key, { error: e instanceof Error ? e.message : "Something went wrong." });
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="grid max-w-4xl gap-6 lg:grid-cols-2">
      <Card>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const v = String(new FormData(e.currentTarget).get("name") ?? "").trim();
            run("name", async () => {
              const { error } = await browserSupabase().auth.updateUser({ data: { name: v } });
              if (error) throw error;
              return "Name updated.";
            });
          }}
        >
          <h2 className="font-display text-lg text-cream">Your name</h2>
          <Field label="Display name">
            <input name="name" defaultValue={name} className={inputCls} />
          </Field>
          <FormMessage state={msgs.name} />
          <Save busy={busy === "name"}>Save name</Save>
        </form>
      </Card>

      <Card>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const v = String(new FormData(e.currentTarget).get("email") ?? "").trim().toLowerCase();
            run("email", async () => {
              const { error } = await browserSupabase().auth.updateUser(
                { email: v },
                { emailRedirectTo: `${window.location.origin}/auth/confirm?next=/admin/account` },
              );
              if (error) throw error;
              return "Check both your old and new inboxes for confirmation links. Also ask an admin to add the new email on the Team page.";
            });
          }}
        >
          <h2 className="font-display text-lg text-cream">Email</h2>
          <Field label="Email address">
            <input type="email" name="email" defaultValue={email} required className={inputCls} />
          </Field>
          <FormMessage state={msgs.email} />
          <Save busy={busy === "email"}>Change email</Save>
        </form>
      </Card>

      <Card className="lg:col-span-2">
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            const pw = String(fd.get("password") ?? "");
            const form = e.currentTarget;
            if (pw !== fd.get("confirm")) {
              set("pw", { error: "Passwords don't match." });
              return;
            }
            run("pw", async () => {
              const { error } = await browserSupabase().auth.updateUser({ password: pw });
              if (error) throw error;
              form.reset();
              return "Password changed.";
            });
          }}
        >
          <h2 className="font-display text-lg text-cream">Password</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="New password" hint="At least 8 characters.">
              <input type="password" name="password" minLength={8} required autoComplete="new-password" className={inputCls} />
            </Field>
            <Field label="Confirm new password">
              <input type="password" name="confirm" minLength={8} required autoComplete="new-password" className={inputCls} />
            </Field>
          </div>
          <FormMessage state={msgs.pw} />
          <Save busy={busy === "pw"}>Change password</Save>
        </form>
      </Card>
    </div>
  );
}
