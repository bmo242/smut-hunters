// Sends a Supabase invite email to a new team member.
// Only signed-in site admins can call it: the caller's own session is checked with is_admin().
// The private service key never leaves Supabase (it is provided to Edge Functions automatically).
// Deployed with verify_jwt = false because it does its own check (is_admin) below.
import { createClient } from "npm:@supabase/supabase-js@2";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  const url = Deno.env.get("SUPABASE_URL")!;
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const authHeader = req.headers.get("Authorization") ?? "";
  if (!authHeader.startsWith("Bearer ")) return json({ error: "not_signed_in" }, 401);

  // 1. Is the caller an admin? (checked as the caller, through their own session)
  const asCaller = createClient(url, anonKey, {
    global: { headers: { Authorization: authHeader } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: isAdmin, error: adminErr } = await asCaller.rpc("is_admin");
  if (adminErr || isAdmin !== true) return json({ error: "not_admin" }, 403);

  // 2. Validate input
  let body: { email?: string; redirectTo?: string };
  try {
    body = await req.json();
  } catch {
    return json({ error: "bad_request" }, 400);
  }
  const email = String(body.email ?? "").trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ error: "invalid_email" }, 400);
  const redirectTo = typeof body.redirectTo === "string" ? body.redirectTo : undefined;

  const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

  // 3. Make sure they are on the allowed list (sign-ups are blocked for anyone else)
  const { error: listErr } = await admin
    .from("admin_emails")
    .upsert({ email }, { onConflict: "email", ignoreDuplicates: true });
  if (listErr) return json({ error: "list_failed", detail: listErr.message }, 500);

  // 4. Send the invite email
  const { error: inviteErr } = await admin.auth.admin.inviteUserByEmail(email, { redirectTo });
  if (inviteErr) {
    const msg = inviteErr.message.toLowerCase();
    if (msg.includes("already") && (msg.includes("registered") || msg.includes("exists"))) {
      return json({ ok: true, status: "already_joined" });
    }
    if (msg.includes("rate limit")) return json({ error: "rate_limited" }, 429);
    return json({ error: "invite_failed", detail: inviteErr.message }, 500);
  }
  return json({ ok: true, status: "invited" });
});
