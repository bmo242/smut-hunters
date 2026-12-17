# Smut Hunters

Book reviews, spicy reads and romance obsession: a Next.js website for two romance authors.

- **Framework:** Next.js 16 (App Router, TypeScript) + Tailwind CSS 4
- **Content:** JSON files in `src/content/` (no database needed)
- **Hosting:** Vercel
- **Fonts:** self-hosted via `@fontsource` (Cinzel Decorative, Lora)

---

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (run before pushing to catch errors)
```

## Project layout

```
src/
  app/                    Pages (one folder per URL)
    page.tsx              Home
    reviews/page.tsx      Reviews list with filters
    reviews/[slug]/       Single review page
    our-books/            The authors' own books
    about/  contact/
    login/  signup/  forgot-password/   Account pages (design only, see "Logins")
  components/             Header, footer, cards, spice rating, etc.
  content/                ← ALL SITE CONTENT LIVES HERE
    reviews.json          Book reviews
    our-books.json        The authors' own books
    settings.json         Site name, intro, email, social links
  lib/
    data.ts               The only file that reads content (swap this for Supabase later)
    types.ts              Shape of a review / book
  app/globals.css         Colours, fonts, background images (design tokens)
public/
  images/                 Banners, hero, textures, logo (see below)
  covers/                 Book cover images
  icons/                  Spice flames, divider
supabase/schema.sql       Optional database schema for later
```

## Editing content

### Add a review
Add an entry to `src/content/reviews.json`:

```json
{
  "slug": "book-title-in-lowercase-with-dashes",
  "title": "Book Title",
  "author": "Author Name",
  "series": "Series Name #1",
  "genres": ["Fantasy", "Romantasy"],
  "tropes": ["Enemies to Lovers", "Slow Burn"],
  "spice": 4,
  "coverImage": "/covers/book-title.jpg",
  "teaser": "One line shown on cards.",
  "summary": "Spoiler-free summary of the book.",
  "review": "Our review. Separate paragraphs with a blank line (\\n\\n).",
  "spiceNote": "Steamy, detailed and frequent.",
  "publishedAt": "2026-12-17",
  "featured": true
}
```

- `spice` is 0–5 and can use halves (`3.5`).
- `featured: true` puts it in "Latest Reviews" on the home page (newest 3 featured).
- Put the cover image in `public/covers/`. Without one, a styled title card shows instead.
- Genre and trope filters on the Reviews page build themselves from what's in the file.

### Add one of your own books
Add an entry to `src/content/our-books.json` (same idea, see existing entries).

### Site name, intro, email, socials
Edit `src/content/settings.json`.

## Images

All site images live in `public/images/` (WebP). To replace one, save the new file with the same name.

| File | Used for | Size |
|---|---|---|
| `logo.webp` | Logo (nav, home hero, footer), transparent | 1400×811 |
| `hero-desktop.webp` | Home hero background | 2560×1097 |
| `hero-mobile.webp` | Home hero on phones | 1080×1910 |
| `our-books-banner.webp` | "Our Books" banner on home | 2560×1097 |
| `page-header.webp` | Header behind page titles | 2560×1097 |
| `velvet.webp` | Repeating background texture | 512×512 tile |
| `rose-corner.webp` | Decorative roses (home, large screens), transparent | 900×900 |

Also in `src/app/`: `icon.svg` (favicon, the SH monogram), `apple-icon.png` (iPhone home screen)
and `opengraph-image.jpg` (preview image when the site is shared on social media or in messages).

If the logo's proportions change, update `RATIO` in `src/components/Logo.tsx`.

## Design tokens

Colours and fonts live in `src/app/globals.css` under `@theme`:

| Token | Hex | Use |
|---|---|---|
| `ink` | `#0B0B0F` | Page background |
| `plum` | `#2A0F24` | Sections |
| `burgundy` | `#6B1E3F` | Buttons |
| `rose` | `#A83D6B` | Accents, links |
| `champagne` | `#D8BFAE` | Secondary text, borders |
| `cream` | `#F5EDE6` | Main text |

Use them in Tailwind classes, e.g. `bg-plum text-cream border-rose`.

---

## Handoff: moving the site to your own accounts

The site was built and previewed on the developer's GitHub and Vercel. To take it over:

1. **GitHub:** the developer transfers this repository to your GitHub account
   (Settings → General → Danger Zone → Transfer ownership), or adds you as a collaborator so you can clone it.
2. **Vercel:** in your Vercel account, click **Add New → Project**, import this repository from GitHub,
   and click **Deploy**. No settings or environment variables are needed.
3. **Domain:** in your Vercel project, go to **Settings → Domains**, add your domain, and follow the
   DNS instructions Vercel shows (usually an `A` record and a `CNAME` at your domain registrar).
4. The developer then deletes the preview project from their Vercel account.

> Vercel's free Hobby plan is for personal, non-commercial sites. A site that sells or promotes books
> may need the Pro plan; check Vercel's pricing page.

From then on, every push to the `main` branch redeploys the site automatically.

---

## Switching to Supabase (optional, later)

Do this when you want to manage reviews from a dashboard instead of editing JSON files.

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste in `supabase/schema.sql`, and run it. That creates the `reviews` and
   `own_books` tables and a public `covers` storage bucket.
3. Import the existing content: in **Table Editor**, import from `src/content/*.json`, or ask a developer
   to write a one-off script. Note the database uses `snake_case` column names
   (`cover_image`, `published_at`, `spice_note`, `buy_links`, `release_date`).
4. `npm install @supabase/supabase-js`
5. Rewrite the functions in `src/lib/data.ts` to query Supabase instead of importing JSON, mapping
   `snake_case` columns back to the `camelCase` fields in `src/lib/types.ts`. Every page uses these functions,
   so nothing else changes. Example:

   ```ts
   import { createClient } from "@supabase/supabase-js";
   const supabase = createClient(
     process.env.NEXT_PUBLIC_SUPABASE_URL!,
     process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
   );

   export async function getReviews() {
     const { data, error } = await supabase
       .from("reviews")
       .select("*")
       .order("published_at", { ascending: false });
     if (error) throw error;
     return data.map(fromRow); // map snake_case → camelCase
   }
   ```
6. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel →
   **Settings → Environment Variables**, then redeploy. (See `.env.example`.)
7. Cover images can then go in the `covers` bucket; set `cover_image` to the file's public URL.
   Add the Supabase storage hostname to `images.remotePatterns` in `next.config.ts` so `next/image` can load them.

New reviews will then appear after the next deploy. For instant updates, see the Next.js docs on
revalidation (`revalidateTag` / `cacheLife`).

## Logins

`/login`, `/signup` and `/forgot-password` are **design only** for now. The forms validate and then show
"Accounts are coming soon". The "Log In" button in the header links to `/login`.

To make them work with Supabase Auth:

1. Set up Supabase as in "Switching to Supabase" (steps 1, 4 and 6 are enough for logins alone).
2. `npm install @supabase/ssr` and follow Supabase's Next.js Auth guide to add the browser/server clients
   and session refresh.
3. In `src/components/AuthForm.tsx`, replace the `// TODO` in `onSubmit` with:
   - login: `supabase.auth.signInWithPassword({ email, password })`
   - signup: `supabase.auth.signUp({ email, password, options: { data: { name } } })`
   - forgot: `supabase.auth.resetPasswordForEmail(email, { redirectTo: "<site>/reset-password" })`
   and show the real error or success message in place of "coming soon".
4. Add a `/reset-password` page for choosing the new password (`supabase.auth.updateUser({ password })`).
5. Swap the header's "Log In" button for the user's name and a "Log out" link when signed in.
6. In Supabase → Authentication → URL Configuration, add the live domain as the Site URL.

## Contact form

The contact form currently opens the visitor's email app with the message filled in
(to the address in `settings.json`). To send messages straight from the site, connect a form
service such as Formspree or Resend, or save submissions to a Supabase table.
