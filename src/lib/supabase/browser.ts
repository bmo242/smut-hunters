import { createBrowserClient } from "@supabase/ssr";
import { SUPABASE_KEY, SUPABASE_URL } from "./config";

/** Client for Client Components (login forms, uploads, account changes). */
export function browserSupabase() {
  return createBrowserClient(SUPABASE_URL, SUPABASE_KEY);
}
