-- HeroCorp - SQL Editor Supabase a jour
-- A copier-coller dans Supabase > SQL Editor > New query > Run.
-- Ce script est idempotent : il peut etre relance si une policy ou une colonne existe deja.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  email text,
  jdr_interest jsonb not null default '{}'::jsonb,
  is_premium boolean not null default false,
  is_admin boolean not null default false,
  bio text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.warbands (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  faction text not null,
  budget integer not null default 500,
  spent integer not null default 0,
  wins integer not null default 0,
  routs integer not null default 0,
  battle_log jsonb not null default '[]'::jsonb,
  validated boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.warband_members (
  id uuid primary key default gen_random_uuid(),
  warband_id uuid not null references public.warbands(id) on delete cascade,
  unit_id text not null,
  name text not null,
  type text not null,
  group_name text not null default '',
  cost integer not null default 0,
  stats jsonb not null default '{}'::jsonb,
  xp integer not null default 0,
  level integer not null default 1,
  skills text[] not null default '{}',
  equipment jsonb not null default '[]'::jsonb,
  spells jsonb not null default '[]'::jsonb,
  custom_skills jsonb not null default '[]'::jsonb,
  combat_status text not null default 'Disponible',
  notes text not null default ''
);

create table if not exists public.jdr_comments (
  id uuid primary key default gen_random_uuid(),
  jdr_id text not null,
  user_id uuid not null references public.profiles(id) on delete cascade,
  parent_id uuid references public.jdr_comments(id) on delete cascade,
  body text not null,
  rating integer not null default 0 check (rating between 0 and 5),
  created_at timestamptz not null default now()
);

alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists jdr_interest jsonb not null default '{}'::jsonb;
alter table public.profiles add column if not exists is_premium boolean not null default false;
alter table public.profiles add column if not exists is_admin boolean not null default false;
alter table public.profiles add column if not exists bio text not null default '';

alter table public.warbands add column if not exists wins integer not null default 0;
alter table public.warbands add column if not exists routs integer not null default 0;
alter table public.warbands add column if not exists battle_log jsonb not null default '[]'::jsonb;
alter table public.warbands add column if not exists updated_at timestamptz not null default now();

alter table public.warband_members add column if not exists group_name text not null default '';
alter table public.warband_members add column if not exists spells jsonb not null default '[]'::jsonb;
alter table public.warband_members add column if not exists custom_skills jsonb not null default '[]'::jsonb;
alter table public.warband_members add column if not exists combat_status text not null default 'Disponible';
alter table public.warband_members add column if not exists notes text not null default '';

create index if not exists profiles_display_name_lookup on public.profiles (lower(display_name));
create unique index if not exists profiles_display_name_unique on public.profiles (lower(display_name));
create unique index if not exists profiles_email_unique on public.profiles (lower(email)) where email is not null;
create index if not exists warbands_owner_lookup on public.warbands (owner_id);
create index if not exists warband_members_band_lookup on public.warband_members (warband_id);
create index if not exists jdr_comments_jdr_lookup on public.jdr_comments (jdr_id, created_at);
create index if not exists jdr_comments_parent_lookup on public.jdr_comments (parent_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_warbands_updated_at on public.warbands;
create trigger set_warbands_updated_at
before update on public.warbands
for each row
execute function public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.warbands enable row level security;
alter table public.warband_members enable row level security;
alter table public.jdr_comments enable row level security;

grant usage on schema public to anon, authenticated;

revoke all on public.profiles from anon, authenticated;
revoke all on public.warbands from anon, authenticated;
revoke all on public.warband_members from anon, authenticated;
revoke all on public.jdr_comments from anon, authenticated;

-- Profils :
-- Le site utilise display_name + email pour permettre la connexion par pseudo.
-- Les mails ne sont jamais affiches dans l'interface publique, mais restent lisibles par l'API publique pour cette fonction.
grant select (id, display_name, email, jdr_interest, is_premium, is_admin, bio, created_at) on public.profiles to anon, authenticated;
grant insert (id, display_name, email, jdr_interest, bio) on public.profiles to authenticated;
grant update (display_name, email, jdr_interest, bio) on public.profiles to authenticated;
grant delete on public.profiles to authenticated;

-- Mordheim :
grant select, insert, update, delete on public.warbands to authenticated;
grant select, insert, update, delete on public.warband_members to authenticated;
grant select, insert, delete on public.jdr_comments to authenticated;

drop policy if exists "profiles_select_public" on public.profiles;
drop policy if exists "profiles_select_own" on public.profiles;
drop policy if exists "profiles_select_login" on public.profiles;
drop policy if exists "profiles_insert_own" on public.profiles;
drop policy if exists "profiles_update_own" on public.profiles;
drop policy if exists "profiles_delete_own" on public.profiles;

drop policy if exists "warbands_owner_all" on public.warbands;
drop policy if exists "warbands_select_authenticated" on public.warbands;

drop policy if exists "members_owner_all" on public.warband_members;
drop policy if exists "members_select_authenticated" on public.warband_members;

drop policy if exists "jdr_comments_select_authenticated" on public.jdr_comments;
drop policy if exists "jdr_comments_insert_own" on public.jdr_comments;
drop policy if exists "jdr_comments_delete_own_or_admin" on public.jdr_comments;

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

create policy "warbands_owner_all"
on public.warbands
for all
to authenticated
using ((select auth.uid()) = owner_id)
with check ((select auth.uid()) = owner_id);

create policy "warbands_select_authenticated"
on public.warbands
for select
to authenticated
using (true);

create policy "members_owner_all"
on public.warband_members
for all
to authenticated
using (
  exists (
    select 1
    from public.warbands
    where warbands.id = warband_members.warband_id
      and warbands.owner_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1
    from public.warbands
    where warbands.id = warband_members.warband_id
      and warbands.owner_id = (select auth.uid())
  )
);

create policy "members_select_authenticated"
on public.warband_members
for select
to authenticated
using (
  exists (
    select 1
    from public.warbands
    where warbands.id = warband_members.warband_id
  )
);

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

-- Si le compte HeroCorp existe deja, il devient admin.
-- Sinon, relance seulement cette ligne apres avoir cree le compte avec le pseudo HeroCorp.
update public.profiles
set is_admin = true
where lower(display_name) = 'herocorp';
