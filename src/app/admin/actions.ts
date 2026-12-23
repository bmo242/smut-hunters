"use server";

import { revalidatePath, updateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { TAGS } from "@/lib/data";
import { serverSupabase } from "@/lib/supabase/server";

export type ActionState = { error?: string; ok?: string } | undefined;

/* ----------------------------- helpers ----------------------------- */

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const optStr = (fd: FormData, k: string) => str(fd, k) || null;

function list(fd: FormData, k: string): string[] {
  const raw = str(fd, k);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return [...new Set(parsed.map((s) => String(s).trim()).filter(Boolean))];
  } catch {
    /* fall through to comma list */
  }
  return [...new Set(raw.split(",").map((s) => s.trim()).filter(Boolean))];
}

export async function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function spice(fd: FormData) {
  const n = Number(fd.get("spice") ?? 0);
  if (Number.isNaN(n)) return 0;
  return Math.min(5, Math.max(0, Math.round(n * 2) / 2));
}

function dbError(message: string) {
  if (message.includes("duplicate key") && message.includes("slug"))
    return "That web address (slug) is already used by another entry. Pick a different one.";
  if (message.includes("slug_check") || message.includes("reviews_slug_check") || message.includes("own_books_slug_check"))
    return "The web address can only use lowercase letters, numbers and dashes.";
  return `Couldn't save: ${message}`;
}

/* ----------------------------- reviews ----------------------------- */

export async function saveReview(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const id = str(fd, "id");
  const intent = str(fd, "intent"); // "draft" | "publish" | "save"
  const title = str(fd, "title");
  const author = str(fd, "author");
  if (!title || !author) return { error: "Title and author are required." };

  const slug = (await slugify(str(fd, "slug") || title)) || "untitled";
  const prevSlug = str(fd, "prev_slug");

  const row = {
    slug,
    title,
    author,
    series: optStr(fd, "series"),
    genres: list(fd, "genres"),
    tropes: list(fd, "tropes"),
    spice: spice(fd),
    cover_image: optStr(fd, "cover_image"),
    teaser: str(fd, "teaser"),
    summary: str(fd, "summary"),
    review: str(fd, "review"),
    spice_note: optStr(fd, "spice_note"),
    read_if: optStr(fd, "read_if"),
    published_at: str(fd, "published_at") || new Date().toISOString().slice(0, 10),
    featured: fd.get("featured") === "on",
    status: intent === "publish" ? "published" : intent === "draft" ? "draft" : str(fd, "status") || "draft",
  };

  const query = id
    ? supabase.from("reviews").update(row).eq("id", id).select("id").single()
    : supabase.from("reviews").insert(row).select("id").single();
  const { data, error } = await query;
  if (error) return { error: dbError(error.message) };
  await rememberTerms(supabase, "genre", row.genres);
  await rememberTerms(supabase, "trope", row.tropes);

  updateTag(TAGS.reviews);
  updateTag(TAGS.review(slug));
  if (prevSlug && prevSlug !== slug) updateTag(TAGS.review(prevSlug));

  redirect(`/admin/reviews/${data.id}?saved=${row.status === "published" ? "published" : "draft"}`);
}

export async function deleteReview(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = str(fd, "id");
  const slug = str(fd, "slug");
  const { error } = await supabase.from("reviews").delete().eq("id", id);
  if (error) throw new Error(error.message);
  updateTag(TAGS.reviews);
  if (slug) updateTag(TAGS.review(slug));
  redirect("/admin/reviews?deleted=1");
}

/* ----------------------------- own books ----------------------------- */

export async function saveBook(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const id = str(fd, "id");
  const intent = str(fd, "intent");
  const title = str(fd, "title");
  if (!title) return { error: "Title is required." };
  const slug = (await slugify(str(fd, "slug") || title)) || "untitled";

  let buyLinks: { label: string; url: string }[] = [];
  try {
    buyLinks = (JSON.parse(str(fd, "buy_links") || "[]") as { label: string; url: string }[])
      .map((l) => ({ label: String(l.label ?? "").trim(), url: String(l.url ?? "").trim() }))
      .filter((l) => l.label && l.url);
  } catch {
    return { error: "Buy links couldn't be read. Please check them and try again." };
  }
  const badUrl = buyLinks.find((l) => !/^https?:\/\//i.test(l.url));
  if (badUrl) return { error: `The link for "${badUrl.label}" must start with https://` };

  const row = {
    slug,
    title,
    tagline: str(fd, "tagline"),
    description: str(fd, "description"),
    tropes: list(fd, "tropes"),
    spice: spice(fd),
    cover_image: optStr(fd, "cover_image"),
    buy_links: buyLinks,
    release_date: optStr(fd, "release_date"),
    sort_order: Number(fd.get("sort_order") ?? 0) || 0,
    status: intent === "publish" ? "published" : intent === "draft" ? "draft" : str(fd, "status") || "draft",
  };

  const query = id
    ? supabase.from("own_books").update(row).eq("id", id).select("id").single()
    : supabase.from("own_books").insert(row).select("id").single();
  const { data, error } = await query;
  if (error) return { error: dbError(error.message) };
  await rememberTerms(supabase, "trope", row.tropes);

  updateTag(TAGS.books);
  redirect(`/admin/books/${data.id}?saved=${row.status === "published" ? "published" : "draft"}`);
}

export async function deleteBook(fd: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("own_books").delete().eq("id", str(fd, "id"));
  if (error) throw new Error(error.message);
  updateTag(TAGS.books);
  redirect("/admin/books?deleted=1");
}

/* ----------------------------- tropes & genres ----------------------------- */

type Admin = Awaited<ReturnType<typeof requireAdmin>>["supabase"];

/** Adds any new genres/tropes to the master list (ignores ones already there, in any capitalisation). */
async function rememberTerms(supabase: Admin, kind: "genre" | "trope", names: string[]) {
  if (!names.length) return;
  const { data } = await supabase.from("terms").select("name").eq("kind", kind);
  const known = new Set((data ?? []).map((r: { name: string }) => r.name.toLowerCase()));
  const fresh = [...new Set(names.map((n) => n.trim()).filter((n) => n && !known.has(n.toLowerCase())))];
  if (fresh.length) await supabase.from("terms").insert(fresh.map((name) => ({ kind, name })));
}

/** "Add a genre / trope" on the Tropes & Genres page. Accepts one or several, comma-separated. */
export async function addTerms(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const kind = str(fd, "kind");
  if (kind !== "trope" && kind !== "genre") return { error: "Unknown type." };
  const names = [...new Set(str(fd, "names").split(",").map((n) => n.trim().replace(/\s+/g, " ")).filter(Boolean))];
  if (!names.length) return { error: `Type a ${kind} to add.` };
  const { data } = await supabase.from("terms").select("name").eq("kind", kind);
  const known = new Set((data ?? []).map((r: { name: string }) => r.name.toLowerCase()));
  const fresh = names.filter((n) => !known.has(n.toLowerCase()));
  if (!fresh.length) return { error: names.length === 1 ? "That one's already on the list." : "Those are already on the list." };
  const { error } = await supabase.from("terms").insert(fresh.map((name) => ({ kind, name })));
  if (error) return { error: error.message };
  revalidatePath("/admin/tropes");
  const skipped = names.length - fresh.length;
  return { ok: `Added ${fresh.map((n) => `“${n}”`).join(", ")}.${skipped ? ` (${skipped} already on the list.)` : ""}` };
}

export async function renameTerm(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const kind = str(fd, "kind");
  const oldName = str(fd, "old_name");
  const newName = fd.get("remove") ? "" : str(fd, "new_name");
  if (kind !== "trope" && kind !== "genre") return { error: "Unknown type." };
  if (!oldName) return { error: "Nothing to rename." };
  if (!fd.get("remove") && !newName) return { error: "Enter a new name." };
  const { error } = await supabase.rpc("rename_term", { kind, old_name: oldName, new_name: newName });
  if (error) return { error: error.message };
  updateTag(TAGS.reviews);
  updateTag(TAGS.books);
  revalidatePath("/admin/tropes");
  return { ok: newName ? `“${oldName}” is now “${newName}” everywhere.` : `“${oldName}” was removed everywhere.` };
}

/* ----------------------------- authors ----------------------------- */

export async function saveAuthor(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const id = str(fd, "id");
  const name = str(fd, "name");
  if (!name) return { error: "Name is required." };
  const ig = str(fd, "instagram");
  const row = {
    name,
    role: str(fd, "role"),
    bio: str(fd, "bio"),
    photo: optStr(fd, "photo"),
    favourite_tropes: list(fd, "favourite_tropes"),
    current_read: optStr(fd, "current_read"),
    instagram: ig ? (/^https?:\/\//i.test(ig) ? ig : `https://instagram.com/${ig.replace(/^@/, "")}`) : null,
    sort_order: Number(fd.get("sort_order") ?? 0) || 0,
    visible: fd.get("visible") === "on",
  };
  const query = id
    ? supabase.from("authors").update(row).eq("id", id).select("id").single()
    : supabase.from("authors").insert(row).select("id").single();
  const { data, error } = await query;
  if (error) return { error: `Couldn't save: ${error.message}` };
  updateTag(TAGS.authors);
  redirect(`/admin/authors/${data.id}?saved=1`);
}

export async function deleteAuthor(fd: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("authors").delete().eq("id", str(fd, "id"));
  if (error) throw new Error(error.message);
  updateTag(TAGS.authors);
  redirect("/admin/authors?deleted=1");
}

/* ----------------------------- settings ----------------------------- */

export async function saveSettings(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const urlOrNull = (k: string) => {
    const v = str(fd, k);
    if (!v) return null;
    return /^https?:\/\//i.test(v) ? v : `https://${v}`;
  };
  const spiceGuide = [1, 2, 3, 4, 5].map((level) => ({
    level,
    label: str(fd, `spice_label_${level}`),
    text: str(fd, `spice_text_${level}`),
  }));
  const row = {
    about_heading: str(fd, "about_heading"),
    about_image: optStr(fd, "about_image"),
    spice_guide: spiceGuide,
    name: str(fd, "name") || "Smut Hunters",
    tagline: str(fd, "tagline"),
    intro: str(fd, "intro"),
    about: str(fd, "about"),
    email: str(fd, "email"),
    instagram: urlOrNull("instagram"),
    tiktok: urlOrNull("tiktok"),
    goodreads: urlOrNull("goodreads"),
  };
  const { error } = await supabase.from("site_settings").update(row).eq("id", 1);
  if (error) return { error: `Couldn't save: ${error.message}` };
  updateTag(TAGS.settings);
  return { ok: "Settings saved. The live site is updated." };
}

/* ----------------------------- team ----------------------------- */

export async function addAdmin(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const email = str(fd, "email").toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "Enter a valid email address." };
  const { error } = await supabase.from("admin_emails").insert({ email });
  if (error) return { error: error.message.includes("duplicate") ? "That email is already on the team." : error.message };
  revalidatePath("/admin/team");
  if (fd.get("invite") !== "on") return { ok: `${email} can now create an account at /signup.` };
  const sent = await sendInvite(supabase, email);
  return sent.error ? { error: `Added to the team, but the invite didn't send: ${sent.error}` } : { ok: sent.ok };
}

/** Sends (or re-sends) the invite email for someone already on the team. */
export async function resendInvite(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const result = await sendInvite(supabase, str(fd, "email").toLowerCase());
  revalidatePath("/admin/team");
  return result;
}

/**
 * The invite itself is sent by the "invite-admin" Supabase Edge Function, which holds the
 * private service key, so no secret key is needed in this app or in Vercel.
 */
async function sendInvite(
  supabase: Awaited<ReturnType<typeof requireAdmin>>["supabase"],
  email: string,
): Promise<{ error?: string; ok?: string }> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) return { error: "Your session has expired. Sign in again." };
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "https";
  const { data, error } = await supabase.functions.invoke("invite-admin", {
    body: { email, redirectTo: `${proto}://${host}/welcome` },
    headers: { Authorization: `Bearer ${session.access_token}` },
  });
  if (error) {
    let code = "";
    try {
      code = (await (error as { context?: Response }).context?.json())?.error ?? "";
    } catch {}
    if (code === "rate_limited") return { error: "Too many emails sent recently. Try again in an hour." };
    if (code === "not_admin") return { error: "Only team members can send invites." };
    return { error: "The invite email couldn't be sent. Try again in a minute." };
  }
  if (data?.status === "already_joined") return { ok: `${email} already has an account. They can sign in at /login.` };
  return { ok: `Invite sent to ${email}.` };
}

export async function removeAdmin(fd: FormData) {
  const { supabase, user } = await requireAdmin();
  const email = str(fd, "email").toLowerCase();
  if (email === user.email?.toLowerCase()) throw new Error("You can't remove yourself.");
  const { error } = await supabase.from("admin_emails").delete().eq("email", email);
  if (error) throw new Error(error.message);
  redirect("/admin/team");
}

/* ----------------------------- session ----------------------------- */

export async function signOut() {
  const supabase = await serverSupabase();
  await supabase.auth.signOut();
  redirect("/login");
}
