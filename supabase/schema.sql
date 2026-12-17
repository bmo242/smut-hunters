-- Smut Hunters: Supabase schema (OPTIONAL, for "part 3")
-- The site currently runs on the JSON files in /src/content.
-- Run this in Supabase → SQL Editor when you're ready to move content into a database.
-- Columns match /src/lib/types.ts, so the pages don't need to change.

-- Reviews of other authors' books ------------------------------------------
create table if not exists public.reviews (
  slug          text primary key,
  title         text not null,
  author        text not null,
  series        text,
  genres        text[] not null default '{}',
  tropes        text[] not null default '{}',
  spice         numeric(2,1) not null check (spice between 0 and 5),
  cover_image   text,            -- path in the "covers" storage bucket, or a full URL
  teaser        text not null,
  review        text not null,
  summary       text not null,
  spice_note    text,
  published_at  date not null default current_date,
  featured      boolean not null default false,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists reviews_published_at_idx on public.reviews (published_at desc);

-- The site owners' own books ----------------------------------------------
create table if not exists public.own_books (
  slug          text primary key,
  title         text not null,
  tagline       text not null,
  description   text not null,
  tropes        text[] not null default '{}',
  spice         numeric(2,1) not null check (spice between 0 and 5),
  cover_image   text,
  buy_links     jsonb not null default '[]',   -- [{ "label": "Amazon", "url": "https://..." }]
  release_date  date,
  sort_order    int not null default 0,
  created_at    timestamptz not null default now()
);

-- Public read, no public write ---------------------------------------------
alter table public.reviews   enable row level security;
alter table public.own_books enable row level security;

create policy "Public can read reviews"   on public.reviews   for select using (true);
create policy "Public can read own books" on public.own_books for select using (true);
-- Writes happen from the Supabase dashboard (or an admin area added later)
-- using the service role, which bypasses RLS.

-- Keep updated_at fresh -----------------------------------------------------
create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists reviews_touch on public.reviews;
create trigger reviews_touch before update on public.reviews
  for each row execute function public.touch_updated_at();

-- Storage bucket for cover images (public read) ----------------------------
insert into storage.buckets (id, name, public)
values ('covers', 'covers', true)
on conflict (id) do nothing;
