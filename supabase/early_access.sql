-- Wealthzy early-access list.
-- Run once in Supabase: Dashboard → SQL Editor → New query → paste → Run.

create table if not exists public.early_access (
  id          bigint generated always as identity primary key,
  name        text not null check (char_length(name) between 2 and 100),
  email       text check (email is null or (char_length(email) <= 254 and email ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$')),
  phone       text check (phone is null or phone ~ '^\+91[6-9][0-9]{9}$'),
  source      text not null default 'landing',
  created_at  timestamptz not null default now(),
  constraint early_access_contact_required check (email is not null or phone is not null)
);

-- Every submission is kept; repeats are flagged in /admin. Plain indexes for fast lookups.
create index if not exists early_access_email_idx on public.early_access (lower(email)) where email is not null;
create index if not exists early_access_phone_idx on public.early_access (phone) where phone is not null;

-- Row Level Security: the website (publishable key) may only ADD rows.
-- Nobody can read, change or delete the list with that key. You see it in Table Editor.
alter table public.early_access enable row level security;

drop policy if exists "Website can add signups" on public.early_access;
create policy "Website can add signups"
  on public.early_access
  for insert
  to anon
  with check (true);

grant insert on public.early_access to anon;
