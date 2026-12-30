-- Save every early-access submission, even if the email or phone was used before.
-- (The first version rejected repeats, which silently dropped real signups, e.g. a new
-- email with a phone number already on the list.) Repeats are flagged in /admin instead.
-- Run once in Supabase: Dashboard → SQL Editor → New query → paste → Run.

drop index if exists public.early_access_email_key;
drop index if exists public.early_access_phone_key;

-- Plain (non-unique) indexes keep lookups by email/phone fast.
create index if not exists early_access_email_idx on public.early_access (lower(email)) where email is not null;
create index if not exists early_access_phone_idx on public.early_access (phone) where phone is not null;
