import { type EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { serverSupabase } from "@/lib/supabase/server";

/**
 * Landing point for links in Supabase emails (confirm sign-up, reset password, change email, invite).
 * The invite email links here with token_hash + type=invite + next=/welcome.
 * Signs the user in, then sends them on to `next`.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const nextParam = searchParams.get("next") ?? "/admin";
  const next = nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/admin";

  // Errors sent back by Supabase/Google (e.g. a Google account whose email isn't invited).
  const oauthError = `${searchParams.get("error") ?? ""} ${searchParams.get("error_description") ?? ""}`.toLowerCase();
  if (oauthError.trim()) {
    const reason =
      oauthError.includes("database error saving new user") || oauthError.includes("signup_not_allowed")
        ? "not_invited"
        : "oauth";
    return NextResponse.redirect(new URL(`/login?error=${reason}`, origin));
  }

  const supabase = await serverSupabase();
  let ok = false;

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    ok = !error;
  } else if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
    ok = !error;
  }

  return NextResponse.redirect(new URL(ok ? next : "/login?error=link", origin));
}
