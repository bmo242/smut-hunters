/**
 * Supabase connection details.
 *
 * Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in Vercel
 * (Settings → Environment Variables) to point the site at your own Supabase project.
 * The fallbacks below are the preview project. The publishable key is designed to be
 * public (it's sent to every browser); data is protected by the rules in supabase/schema.sql.
 */
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://eevifqutdxkqgjtccwor.supabase.co";

export const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "sb_publishable_-KFjL3KhLTxX-31x9xcRoA_P2bHgFym";

export const MEDIA_BUCKET = "media";

export function publicMediaUrl(path: string) {
  return `${SUPABASE_URL}/storage/v1/object/public/${MEDIA_BUCKET}/${path}`;
}
