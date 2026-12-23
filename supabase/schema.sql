-- =====================================================================
-- Smut Hunters: full Supabase setup
-- Run once in a NEW Supabase project: Dashboard → SQL Editor → paste → Run.
-- Then run supabase/seed.sql for the starter content (optional),
-- and add your own email to admin_emails (see bottom of this file).
-- =====================================================================

-- ---------------------------------------------------------------------
-- Admin allowlist: only these emails can create an account and use /admin
-- ---------------------------------------------------------------------
create table if not exists public.admin_emails (
  email     text primary key check (email = lower(email)),
  added_at  timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_emails
    where email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- Block sign-ups from emails that aren't on the allowlist.
create or replace function public.enforce_admin_signup()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (select 1 from public.admin_emails where email = lower(new.email)) then
    raise exception 'signup_not_allowed' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

revoke execute on function public.enforce_admin_signup() from public, anon, authenticated;

drop trigger if exists enforce_admin_signup on auth.users;
create trigger enforce_admin_signup
  before insert on auth.users
  for each row execute function public.enforce_admin_signup();

-- ---------------------------------------------------------------------
-- Reviews of other authors' books
-- ---------------------------------------------------------------------
create table if not exists public.reviews (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title         text not null,
  author        text not null,
  series        text,
  genres        text[] not null default '{}',
  tropes        text[] not null default '{}',
  spice         numeric(2,1) not null default 0 check (spice between 0 and 5 and spice * 2 = floor(spice * 2)),
  cover_image   text,
  teaser        text not null default '',
  review        text not null default '',
  summary       text not null default '',
  spice_note    text,
  read_if       text,
  published_at  date not null default current_date,
  featured      boolean not null default false,
  status        text not null default 'draft' check (status in ('draft', 'published')),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index if not exists reviews_status_published_idx on public.reviews (status, published_at desc);

-- ---------------------------------------------------------------------
-- The authors' own books
-- ---------------------------------------------------------------------
create table if not exists public.own_books (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title         text not null,
  tagline       text not null default '',
  description   text not null default '',
  tropes        text[] not null default '{}',
  spice         numeric(2,1) not null default 0 check (spice between 0 and 5 and spice * 2 = floor(spice * 2)),
  cover_image   text,
  buy_links     jsonb not null default '[]'::jsonb,
  release_date  date,
  sort_order    int not null default 0,
  status        text not null default 'draft' check (status in ('draft', 'published')),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Site settings (single row, id = 1)
-- ---------------------------------------------------------------------
create table if not exists public.site_settings (
  id          int primary key default 1 check (id = 1),
  name        text not null default 'Smut Hunters',
  tagline     text not null default '',
  intro       text not null default '',
  email       text not null default '',
  instagram   text,
  tiktok      text,
  goodreads   text,
  about       text not null default '',
  updated_at  timestamptz not null default now()
);
insert into public.site_settings (id) values (1) on conflict (id) do nothing;

-- ---------------------------------------------------------------------
-- updated_at
-- ---------------------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists reviews_touch on public.reviews;
create trigger reviews_touch before update on public.reviews
  for each row execute function public.touch_updated_at();
drop trigger if exists own_books_touch on public.own_books;
create trigger own_books_touch before update on public.own_books
  for each row execute function public.touch_updated_at();
drop trigger if exists site_settings_touch on public.site_settings;
create trigger site_settings_touch before update on public.site_settings
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------
-- Rename / merge a trope or genre everywhere it's used (admins only)
-- kind: 'trope' or 'genre'. Merging = renaming to a name that already exists.
-- ---------------------------------------------------------------------
-- Master list of genres and tropes, so admins can add them before any review uses them.
create table if not exists public.terms (
  kind text not null check (kind in ('genre', 'trope')),
  name text not null check (length(trim(name)) > 0),
  created_at timestamptz not null default now(),
  primary key (kind, name)
);
create unique index if not exists terms_kind_lower_name on public.terms (kind, lower(name));
alter table public.terms enable row level security;

create or replace function public.rename_term(kind text, old_name text, new_name text)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'not_admin';
  end if;
  if kind = 'genre' then
    update public.reviews r
       set genres = (
         select coalesce(array_agg(x order by o), '{}')
         from (select x, min(o) o
               from unnest(array_replace(r.genres, old_name, new_name)) with ordinality t(x, o)
               where x <> ''
               group by x) s)
     where old_name = any (r.genres);
  elsif kind = 'trope' then
    update public.reviews r
       set tropes = (
         select coalesce(array_agg(x order by o), '{}')
         from (select x, min(o) o
               from unnest(array_replace(r.tropes, old_name, new_name)) with ordinality t(x, o)
               where x <> ''
               group by x) s)
     where old_name = any (r.tropes);
    update public.own_books b
       set tropes = (
         select coalesce(array_agg(x order by o), '{}')
         from (select x, min(o) o
               from unnest(array_replace(b.tropes, old_name, new_name)) with ordinality t(x, o)
               where x <> ''
               group by x) s)
     where old_name = any (b.tropes);
  else
    raise exception 'kind must be trope or genre';
  end if;

  delete from public.terms t where t.kind = rename_term.kind and t.name = old_name;
  if coalesce(trim(new_name), '') <> '' then
    insert into public.terms (kind, name) values (rename_term.kind, trim(new_name))
    on conflict do nothing;
  end if;
end;
$$;

-- ---------------------------------------------------------------------
-- Row Level Security
-- Public: read published content + settings. Admins: everything.
-- ---------------------------------------------------------------------
alter table public.admin_emails  enable row level security;
alter table public.reviews       enable row level security;
alter table public.own_books     enable row level security;
alter table public.site_settings enable row level security;

drop policy if exists "read published reviews" on public.reviews;
create policy "read published reviews" on public.reviews
  for select using (status = 'published' or (select public.is_admin()));
drop policy if exists "admins write reviews" on public.reviews;
create policy "admins write reviews" on public.reviews
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "read published books" on public.own_books;
create policy "read published books" on public.own_books
  for select using (status = 'published' or (select public.is_admin()));
drop policy if exists "admins write books" on public.own_books;
create policy "admins write books" on public.own_books
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "read settings" on public.site_settings;
create policy "read settings" on public.site_settings for select using (true);
drop policy if exists "admins update settings" on public.site_settings;
create policy "admins update settings" on public.site_settings
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "admins manage allowlist" on public.admin_emails;
create policy "admins manage allowlist" on public.admin_emails
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- ---------------------------------------------------------------------
-- Storage: public "media" bucket for covers and images, admins upload
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 10485760, array['image/jpeg','image/png','image/webp','image/gif','image/avif'])
on conflict (id) do update set public = true,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "admins upload media" on storage.objects;
create policy "admins upload media" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and (select public.is_admin()));
drop policy if exists "admins update media" on storage.objects;
create policy "admins update media" on storage.objects
  for update to authenticated using (bucket_id = 'media' and (select public.is_admin()));
drop policy if exists "admins delete media" on storage.objects;
create policy "admins delete media" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and (select public.is_admin()));
drop policy if exists "admins list media" on storage.objects;
create policy "admins list media" on storage.objects
  for select to authenticated using (bucket_id = 'media' and (select public.is_admin()));

-- ---------------------------------------------------------------------
-- FIRST ADMIN: replace the email and run this line once.
-- After that, admins can add each other from /admin/team.
-- ---------------------------------------------------------------------
-- insert into public.admin_emails (email) values ('you@example.com');

-- ---------------------------------------------------------------------
-- About page: the authors, plus the spice rating guide
-- ---------------------------------------------------------------------
create table if not exists public.authors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null default '',
  bio text not null default '',
  photo text,
  favourite_tropes text[] not null default '{}',
  current_read text,
  instagram text,
  sort_order int not null default 0,
  visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists authors_touch on public.authors;
create trigger authors_touch before update on public.authors
  for each row execute function public.touch_updated_at();

alter table public.authors enable row level security;
drop policy if exists "read visible authors" on public.authors;
create policy "read visible authors" on public.authors
  for select using (visible or (select public.is_admin()));
drop policy if exists "admins write authors" on public.authors;
create policy "admins write authors" on public.authors
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

alter table public.site_settings
  add column if not exists about_heading text not null default 'Two readers. One obsession.',
  add column if not exists spice_guide jsonb not null default '[
    {"level": 1, "label": "Sweet", "text": "Kissing and longing looks. Doors firmly closed."},
    {"level": 2, "label": "Warm", "text": "Some heat and tension, but the details happen off the page."},
    {"level": 3, "label": "Steamy", "text": "Open-door scenes, but not too many and not too detailed."},
    {"level": 4, "label": "Spicy", "text": "Frequent, detailed open-door scenes. Keep a fan nearby."},
    {"level": 5, "label": "Scorching", "text": "Explicit and plentiful. Read the content warnings first."}
  ]'::jsonb;

-- "Read if you love" line on reviews, and a photo beside the About story
alter table public.reviews add column if not exists read_if text;
alter table public.site_settings add column if not exists about_image text;

-- Team list with sign-up status, for the admin Team page (admins only).
create or replace function public.team_status()
returns table (email text, added_at timestamptz, invited_at timestamptz, joined boolean, last_sign_in_at timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
  select a.email, a.added_at, u.invited_at,
         (u.id is not null and u.email_confirmed_at is not null) as joined,
         u.last_sign_in_at
  from public.admin_emails a
  left join auth.users u on lower(u.email) = a.email
  where public.is_admin()
  order by a.added_at;
$$;
revoke execute on function public.team_status() from public, anon;
grant execute on function public.team_status() to authenticated;

drop policy if exists "admins manage terms" on public.terms;
create policy "admins manage terms" on public.terms for all
  using ((select public.is_admin())) with check ((select public.is_admin()));
