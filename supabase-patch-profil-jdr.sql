-- HeroCorp - patch rapide Profil + JDR
-- A utiliser si tes tables existent deja et que tu veux seulement ajouter les dernieres options.

alter table public.profiles add column if not exists jdr_interest jsonb not null default '{}'::jsonb;
alter table public.profiles add column if not exists is_premium boolean not null default false;
alter table public.profiles add column if not exists is_admin boolean not null default false;
alter table public.profiles add column if not exists bio text not null default '';

revoke all on public.profiles from anon, authenticated;

grant select (id, display_name, email, jdr_interest, is_premium, is_admin, bio, created_at) on public.profiles to anon, authenticated;
grant insert (id, display_name, email, jdr_interest, bio) on public.profiles to authenticated;
grant update (display_name, email, jdr_interest, bio) on public.profiles to authenticated;
grant delete on public.profiles to authenticated;

drop policy if exists "profiles_select_public" on public.profiles;
drop policy if exists "profiles_select_own" on public.profiles;
drop policy if exists "profiles_select_login" on public.profiles;
drop policy if exists "profiles_insert_own" on public.profiles;
drop policy if exists "profiles_update_own" on public.profiles;
drop policy if exists "profiles_delete_own" on public.profiles;

alter table public.profiles enable row level security;

create policy "profiles_select_public"
on public.profiles
for select
to anon, authenticated
using (true);

create policy "profiles_insert_own"
on public.profiles
for insert
to authenticated
with check ((select auth.uid()) = id);

create policy "profiles_update_own"
on public.profiles
for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

create policy "profiles_delete_own"
on public.profiles
for delete
to authenticated
using ((select auth.uid()) = id);

create table if not exists public.jdr_comments (
  id uuid primary key default gen_random_uuid(),
  jdr_id text not null,
  user_id uuid not null references public.profiles(id) on delete cascade,
  parent_id uuid references public.jdr_comments(id) on delete cascade,
  body text not null,
  rating integer not null default 0 check (rating between 0 and 5),
  created_at timestamptz not null default now()
);

create index if not exists jdr_comments_jdr_lookup on public.jdr_comments (jdr_id, created_at);
create index if not exists jdr_comments_parent_lookup on public.jdr_comments (parent_id);

alter table public.jdr_comments enable row level security;

revoke all on public.jdr_comments from anon, authenticated;
grant select, insert, delete on public.jdr_comments to authenticated;

drop policy if exists "jdr_comments_select_authenticated" on public.jdr_comments;
drop policy if exists "jdr_comments_insert_own" on public.jdr_comments;
drop policy if exists "jdr_comments_delete_own_or_admin" on public.jdr_comments;

create policy "jdr_comments_select_authenticated"
on public.jdr_comments
for select
to authenticated
using (true);

create policy "jdr_comments_insert_own"
on public.jdr_comments
for insert
to authenticated
with check (
  (select auth.uid()) = user_id
  and length(trim(body)) between 1 and 900
  and rating between 0 and 5
);

create policy "jdr_comments_delete_own_or_admin"
on public.jdr_comments
for delete
to authenticated
using (
  (select auth.uid()) = user_id
  or exists (
    select 1
    from public.profiles
    where profiles.id = (select auth.uid())
      and profiles.is_admin = true
  )
);

update public.profiles
set is_admin = true
where lower(display_name) = 'herocorp';
