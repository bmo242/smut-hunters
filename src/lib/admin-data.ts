/**
 * Reads for the admin area: includes drafts, never cached, run as the signed-in admin.
 */
import { rowToAuthor, rowToOwnBook, rowToReview, rowToSettings } from "./mappers";
import { serverSupabase } from "./supabase/server";

export async function adminReviews() {
  const supabase = await serverSupabase();
  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .order("updated_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []).map(rowToReview);
}

export async function adminReview(id: string) {
  const supabase = await serverSupabase();
  const { data, error } = await supabase.from("reviews").select("*").eq("id", id).maybeSingle();
  if (error && !error.message.includes("invalid input syntax")) throw new Error(error.message);
  return data ? rowToReview(data) : undefined;
}

export async function adminBooks() {
  const supabase = await serverSupabase();
  const { data, error } = await supabase
    .from("own_books")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []).map(rowToOwnBook);
}

export async function adminBook(id: string) {
  const supabase = await serverSupabase();
  const { data, error } = await supabase.from("own_books").select("*").eq("id", id).maybeSingle();
  if (error && !error.message.includes("invalid input syntax")) throw new Error(error.message);
  return data ? rowToOwnBook(data) : undefined;
}

export async function adminSettings() {
  const supabase = await serverSupabase();
  const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
  if (error) throw new Error(error.message);
  return rowToSettings(data);
}

/** Every trope/genre in use, with how many entries use it. */
export async function termCounts() {
  const supabase = await serverSupabase();
  const [reviews, books, { data: terms }] = await Promise.all([
    adminReviews(),
    adminBooks(),
    supabase.from("terms").select("kind, name"),
  ]);
  const genres = new Map<string, number>();
  const tropes = new Map<string, number>();
  // Terms on the master list show even before any review uses them.
  for (const t of (terms ?? []) as { kind: string; name: string }[]) {
    (t.kind === "genre" ? genres : tropes).set(t.name, 0);
  }
  for (const r of reviews) {
    r.genres.forEach((g) => genres.set(g, (genres.get(g) ?? 0) + 1));
    r.tropes.forEach((t) => tropes.set(t, (tropes.get(t) ?? 0) + 1));
  }
  for (const b of books) b.tropes.forEach((t) => tropes.set(t, (tropes.get(t) ?? 0) + 1));
  const sort = (m: Map<string, number>) =>
    [...m.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([name, count]) => ({ name, count }));
  return { genres: sort(genres), tropes: sort(tropes) };
}

export async function adminTeam() {
  const supabase = await serverSupabase();
  // team_status() joins the allowed list with sign-up info (admins only).
  const { data, error } = await supabase.rpc("team_status");
  if (error) throw new Error(error.message);
  return (data ?? []) as {
    email: string;
    added_at: string;
    invited_at: string | null;
    joined: boolean;
    last_sign_in_at: string | null;
  }[];
}

export async function adminAuthors() {
  const supabase = await serverSupabase();
  const { data, error } = await supabase
    .from("authors")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []).map(rowToAuthor);
}

export async function adminAuthor(id: string) {
  const supabase = await serverSupabase();
  const { data, error } = await supabase.from("authors").select("*").eq("id", id).maybeSingle();
  if (error && !error.message.includes("invalid input syntax")) throw new Error(error.message);
  return data ? rowToAuthor(data) : undefined;
}
