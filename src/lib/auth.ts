import { redirect } from "next/navigation";
import { serverSupabase } from "./supabase/server";

/**
 * For admin pages and actions. Sends signed-out users to /login and
 * signed-in users who aren't on the admin allowlist to /login?error=not_admin.
 */
export async function requireAdmin() {
  const supabase = await serverSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/admin");
  const { data: isAdmin, error } = await supabase.rpc("is_admin");
  if (error || !isAdmin) redirect("/login?error=not_admin");
  return { supabase, user };
}
