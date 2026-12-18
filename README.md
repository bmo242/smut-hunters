# Smut Hunters

Book reviews, spicy reads and romance obsession: a Next.js website for two romance authors,
with a private admin area where they manage everything themselves.

- **Framework:** Next.js 16 (App Router, TypeScript) + Tailwind CSS 4
- **Database, logins and image storage:** Supabase
- **Hosting:** Vercel
- **Fonts:** self-hosted via `@fontsource` (Cinzel Decorative, Lora)

---

## How it works

- Visitors see the public site: Home (latest reviews, then every review with genre/trope/spice filters and search), a page per review (clicking a book on the home page opens its review in place, in a slide-out panel; `?book=<slug>` links straight to an open one), Our Books, and About (which includes the contact form). The old `/reviews` and `/contact` addresses redirect to those sections.
- The authors log in at `/login` and manage everything at **`/admin`**:
  - **Reviews**: write, edit, draft/publish, feature on the home page, upload covers
  - **Our Books**: their own novels, with covers, blurbs and buy links
  - **Tropes & Genres**: rename or merge them across every review (keeps the filters tidy)
  - **Media**: all uploaded images
  - **Site Settings**: tagline, home intro, About text, contact email, social links
  - **Team**: who's allowed to log in
  - **My Account**: name, email, password
- When something is saved, the matching pages refresh instantly (cache tags in `src/lib/data.ts`,
  refreshed in `src/app/admin/actions.ts`). No redeploy needed.
- **Only invited emails can create an account.** The `admin_emails` table is the guest list;
  a database trigger blocks any other sign-up. Add people from **/admin/team**.

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in your Supabase URL and key
npm run dev                  # http://localhost:3000
npm run build                # production build (run before pushing to catch errors)
```

## Project layout

```
src/
  app/
    (site)/               Public pages (Home incl. all reviews, review pages, Our Books, About incl. contact form, login pages)
    admin/                Admin area (protected)
      actions.ts          Every save/delete (Server Actions)
    auth/confirm/         Landing page for links in emails (confirm account, reset password)
    globals.css           Colours, fonts, background images (design tokens)
  components/             Site components
  components/admin/       Admin forms and widgets
  lib/
    data.ts               Public reads (published content only, cached)
    admin-data.ts         Admin reads (includes drafts)
    supabase/             Supabase clients + connection settings (config.ts)
  proxy.ts                Keeps logins fresh; sends signed-out users away from /admin
public/images/            Site artwork (logo, banners, textures)
supabase/
  schema.sql              Database tables, security rules, storage bucket
  seed.sql                Starter content
```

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

Everything was built on the developer's accounts for preview. To take it over:

### 1. Supabase (database, logins, images)
The preview database is in its own Supabase organisation, **SmutHunters**, so the simplest route is:
- **Transfer the organisation:** the developer invites you as an Owner of the SmutHunters org in Supabase
  (Organization → Team), then you take over billing and remove the developer. All content, accounts and images come with it.

Or start fresh in your own Supabase account:
1. Create a project.
2. **SQL Editor:** run `supabase/schema.sql`, then `supabase/seed.sql` (starter content).
3. Add yourself as the first admin (last line of `schema.sql`, with your email).
4. Copy the project URL and **publishable key** from **Project Settings → API Keys**.

### 2. Supabase sign-in settings (needed either way)
In **Authentication → URL Configuration**:
- **Site URL:** your live address, e.g. `https://smuthunters.com`
- **Redirect URLs:** add `https://smuthunters.com/**` (and your `*.vercel.app` address if you use it)

These make the links in confirmation and password-reset emails come back to your site.
For reliable email delivery, set up a custom SMTP sender under **Authentication → Emails → SMTP Settings**
(Supabase's built-in sender is rate-limited and meant for testing).

### 3. GitHub
The developer transfers this repository to your GitHub account
(Settings → General → Danger Zone → Transfer ownership), or adds you as a collaborator.

### 4. Vercel
1. **Add New → Project**, import this repository, click **Deploy**.
2. If you created a fresh Supabase project, add these in **Settings → Environment Variables** and redeploy:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

   (Without them the site uses the preview project in `src/lib/supabase/config.ts`.)
3. **Settings → Domains:** add your domain and follow the DNS instructions.

> Vercel's free Hobby plan is for personal, non-commercial sites. A site that sells or promotes books
> may need the Pro plan; check Vercel's pricing page.

From then on, every push to `main` redeploys automatically. Content changes made in `/admin` don't need a redeploy.

---

## Google sign-in

The login and sign-up pages have a **Continue with Google** button. Invited emails are still the only ones
that get in: a Google account whose email isn't on the Team list is turned away with a friendly message.

To switch it on (one time, per Supabase project):

1. **Google Cloud Console** ([console.cloud.google.com](https://console.cloud.google.com)):
   - Create a project (or use an existing one).
   - **APIs & Services → OAuth consent screen**: app name "Smut Hunters", support email, your domain.
     Publish it (set it to *In production*) so any Google account can sign in.
   - **APIs & Services → Credentials → Create credentials → OAuth client ID** → *Web application*.
     - **Authorised JavaScript origins:** your site, e.g. `https://smuthunters.com`
     - **Authorised redirect URIs:** `https://<your-project-ref>.supabase.co/auth/v1/callback`
       (shown in Supabase on the Google provider page)
   - Copy the **Client ID** and **Client secret**.
2. **Supabase → Authentication → Sign In / Providers → Google**: turn it on, paste the Client ID and secret, save.
3. Make sure **Authentication → URL Configuration** has your site in Site URL / Redirect URLs (see Handoff above).

An admin who signs up with Google can still add a password later from **My Account**, or keep using Google.

## Adding an admin

1. An existing admin adds the person's email at **/admin/team**.
2. The person goes to **/signup** and either clicks **Sign up with Google** (with a Google account on that email)
   or creates a password with that same email and confirms via the email link.
3. They log in at **/login** and land on the dashboard.

To add the very first admin, run this in Supabase's SQL Editor:

```sql
insert into public.admin_emails (email) values ('you@example.com');
```

## Security notes

- The publishable key in `src/lib/supabase/config.ts` is meant to be public. What anyone can read or write
  is enforced by Row Level Security in `supabase/schema.sql`:
  visitors can only read **published** reviews/books and the site settings; only admins can change anything or upload images.
- Never put the Supabase **secret / service_role** key in this code or in a `NEXT_PUBLIC_` variable.

## Contact form

The contact form opens the visitor's email app with the message filled in (to the address in Site Settings).
To send messages straight from the site, connect a form service such as Formspree or Resend,
or save submissions to a Supabase table.
