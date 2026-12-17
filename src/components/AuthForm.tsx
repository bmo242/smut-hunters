"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { browserSupabase } from "@/lib/supabase/browser";

/**
 * Login, sign-up, forgot-password and reset-password forms, backed by Supabase Auth.
 * Sign-ups only succeed for emails on the admin allowlist (see /admin/team).
 */

type Mode = "login" | "signup" | "forgot" | "reset";

const field =
  "w-full rounded-sm border border-champagne/30 bg-ink/70 px-3 py-2.5 text-cream placeholder:text-champagne/40 focus:border-rose focus:outline-none";
const label = "mb-1.5 block text-sm text-champagne";

function friendlyError(message: string) {
  const m = message.toLowerCase();
  if (m.includes("invalid login credentials")) return "That email and password don't match.";
  if (m.includes("email not confirmed")) return "Please confirm your email first. Check your inbox for the link.";
  if (m.includes("database error saving new user") || m.includes("signup_not_allowed"))
    return "Accounts are by invitation only. Ask a Smut Hunters admin to add your email.";
  if (m.includes("user already registered")) return "There's already an account with that email. Try logging in.";
  if (m.includes("rate limit")) return "Too many attempts. Please wait a few minutes and try again.";
  if (m.includes("password should be")) return message;
  return "Something went wrong. Please try again.";
}

export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const params = useSearchParams();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(
    params.get("error") === "not_admin"
      ? "This account doesn't have admin access. Ask a Smut Hunters admin to add your email."
      : params.get("error") === "link"
        ? "That link has expired or was already used. Please request a new one."
        : null,
  );
  const [done, setDone] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim().toLowerCase();
    const password = String(data.get("password") ?? "");

    if ((mode === "signup" || mode === "reset") && password !== data.get("confirm")) {
      setError("Passwords don't match.");
      return;
    }

    setBusy(true);
    const supabase = browserSupabase();
    const origin = window.location.origin;

    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        const next = params.get("next");
        router.replace(next && next.startsWith("/") ? next : "/admin");
        router.refresh();
        return;
      }
      if (mode === "signup") {
        const { data: res, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { name: String(data.get("name") ?? "").trim() },
            emailRedirectTo: `${origin}/auth/confirm?next=/admin`,
          },
        });
        if (error) throw error;
        if (res.session) {
          router.replace("/admin");
          router.refresh();
        } else {
          setDone("Almost there! Check your email and click the link to confirm your account.");
        }
        return;
      }
      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${origin}/auth/confirm?next=/reset-password`,
        });
        if (error) throw error;
        setDone("If there's an account for that email, a reset link is on its way.");
        return;
      }
      if (mode === "reset") {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        setDone("Password updated. Taking you to your dashboard…");
        setTimeout(() => router.replace("/admin"), 1200);
        return;
      }
    } catch (err) {
      setError(friendlyError(err instanceof Error ? err.message : String(err)));
    } finally {
      setBusy(false);
    }
  }

  const button = {
    login: "Log In",
    signup: "Create Account",
    forgot: "Send Reset Link",
    reset: "Save New Password",
  }[mode];

  if (done) {
    return (
      <div className="space-y-5 text-center">
        <p role="status" className="rounded-sm border border-champagne/25 bg-plum/70 px-4 py-4 text-champagne">
          {done}
        </p>
        <Link href="/login" className="text-sm text-cream underline decoration-rose underline-offset-4 hover:text-rose">
          Back to log in
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {mode === "signup" && (
        <label className="block">
          <span className={label}>Name</span>
          <input name="name" autoComplete="name" required className={field} />
        </label>
      )}

      {mode !== "reset" && (
        <label className="block">
          <span className={label}>Email</span>
          <input name="email" type="email" autoComplete="email" required className={field} placeholder="you@example.com" />
        </label>
      )}

      {mode !== "forgot" && (
        <label className="block">
          <span className="mb-1.5 flex items-center justify-between text-sm text-champagne">
            {mode === "reset" ? "New password" : "Password"}
            {mode === "login" && (
              <Link href="/forgot-password" className="text-xs text-champagne/70 underline-offset-4 hover:text-rose hover:underline">
                Forgot password?
              </Link>
            )}
          </span>
          <input
            name="password"
            type="password"
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            minLength={mode === "login" ? undefined : 8}
            required
            className={field}
          />
        </label>
      )}

      {(mode === "signup" || mode === "reset") && (
        <label className="block">
          <span className={label}>Confirm password</span>
          <input name="confirm" type="password" autoComplete="new-password" required minLength={8} className={field} />
        </label>
      )}

      {mode === "signup" && (
        <label className="flex items-start gap-3 text-sm text-champagne/90">
          <input type="checkbox" required className="mt-1 h-4 w-4 accent-rose" />
          <span>I confirm I am 18 or older and agree to the terms.</span>
        </label>
      )}

      {error && (
        <p role="alert" className="rounded-sm border border-rose/60 bg-burgundy/30 px-4 py-3 text-center text-sm text-cream">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-sm border border-rose/70 bg-burgundy/80 px-6 py-3 tracking-wide text-cream transition-colors hover:bg-burgundy disabled:opacity-60"
      >
        {busy ? "Please wait…" : button}
      </button>

      <p className="text-center text-sm text-champagne/80">
        {mode === "login" && (
          <>Invited to join? <Link href="/signup" className="text-cream underline decoration-rose underline-offset-4 hover:text-rose">Create your account</Link></>
        )}
        {mode === "signup" && (
          <>Already have an account? <Link href="/login" className="text-cream underline decoration-rose underline-offset-4 hover:text-rose">Log in</Link></>
        )}
        {(mode === "forgot" || mode === "reset") && (
          <>Remembered it? <Link href="/login" className="text-cream underline decoration-rose underline-offset-4 hover:text-rose">Back to log in</Link></>
        )}
      </p>
    </form>
  );
}
