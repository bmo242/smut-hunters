"use client";

import Link from "next/link";
import { useState } from "react";

/**
 * Login / sign-up / forgot-password forms (UI only).
 *
 * Accounts aren't connected yet: submitting shows a "coming soon" note.
 * To make them work, wire `onSubmit` to Supabase Auth, see README → "Logins".
 */

type Mode = "login" | "signup" | "forgot";

const field =
  "w-full rounded-sm border border-champagne/30 bg-ink/70 px-3 py-2.5 text-cream placeholder:text-champagne/40 focus:border-rose focus:outline-none";
const label = "mb-1.5 block text-sm text-champagne";

export default function AuthForm({ mode }: { mode: Mode }) {
  const [submitted, setSubmitted] = useState(false);
  const [pwMismatch, setPwMismatch] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mode === "signup") {
      const data = new FormData(e.currentTarget);
      if (data.get("password") !== data.get("confirm")) {
        setPwMismatch(true);
        return;
      }
    }
    setPwMismatch(false);
    // TODO: connect to Supabase Auth (see README → "Logins")
    setSubmitted(true);
  }

  const button =
    mode === "login" ? "Log In" : mode === "signup" ? "Create Account" : "Send Reset Link";

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      {mode === "signup" && (
        <label className="block">
          <span className={label}>Name</span>
          <input name="name" autoComplete="name" required className={field} />
        </label>
      )}

      <label className="block">
        <span className={label}>Email</span>
        <input name="email" type="email" autoComplete="email" required className={field} placeholder="you@example.com" />
      </label>

      {mode !== "forgot" && (
        <label className="block">
          <span className="mb-1.5 flex items-center justify-between text-sm text-champagne">
            Password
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
            minLength={mode === "signup" ? 8 : undefined}
            required
            className={field}
          />
        </label>
      )}

      {mode === "signup" && (
        <>
          <label className="block">
            <span className={label}>Confirm password</span>
            <input name="confirm" type="password" autoComplete="new-password" required className={field} />
            {pwMismatch && <span className="mt-1.5 block text-sm text-rose">Passwords don&apos;t match.</span>}
          </label>
          <label className="flex items-start gap-3 text-sm text-champagne/90">
            <input type="checkbox" required className="mt-1 h-4 w-4 accent-rose" />
            <span>I confirm I am 18 or older and agree to the terms.</span>
          </label>
        </>
      )}

      {mode === "login" && (
        <label className="flex items-center gap-3 text-sm text-champagne/90">
          <input type="checkbox" name="remember" className="h-4 w-4 accent-rose" />
          Keep me logged in
        </label>
      )}

      <button
        type="submit"
        className="w-full rounded-sm border border-rose/70 bg-burgundy/80 px-6 py-3 tracking-wide text-cream transition-colors hover:bg-burgundy"
      >
        {button}
      </button>

      {submitted && (
        <p role="status" className="rounded-sm border border-champagne/25 bg-plum/70 px-4 py-3 text-center text-sm text-champagne">
          Accounts are coming soon. Thanks for your patience!
        </p>
      )}

      <p className="text-center text-sm text-champagne/80">
        {mode === "login" && (
          <>New here? <Link href="/signup" className="text-cream underline decoration-rose underline-offset-4 hover:text-rose">Create an account</Link></>
        )}
        {mode === "signup" && (
          <>Already have an account? <Link href="/login" className="text-cream underline decoration-rose underline-offset-4 hover:text-rose">Log in</Link></>
        )}
        {mode === "forgot" && (
          <>Remembered it? <Link href="/login" className="text-cream underline decoration-rose underline-offset-4 hover:text-rose">Back to log in</Link></>
        )}
      </p>
    </form>
  );
}
