-- HeroCorp / Mordheim - structure Supabase proposée
-- À exécuter dans le SQL editor Supabase une fois le projet créé.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.warbands (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  faction text not null,
  budget integer not null default 500,
  spent integer not null default 0,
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
  combat_status text not null default 'Disponible',
  notes text not null default ''
);

alter table public.warband_members add column if not exists group_name text not null default '';

alter table public.profiles enable row level security;
alter table public.warbands enable row level security;
alter table public.warband_members enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
drop policy if exists "profiles_insert_own" on public.profiles;
drop policy if exists "profiles_update_own" on public.profiles;
drop policy if exists "warbands_owner_all" on public.warbands;
drop policy if exists "members_owner_all" on public.warband_members;

create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);

create policy "warbands_owner_all" on public.warbands for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "members_owner_all" on public.warband_members for all using (
  exists (select 1 from public.warbands where warbands.id = warband_members.warband_id and warbands.owner_id = auth.uid())
) with check (
  exists (select 1 from public.warbands where warbands.id = warband_members.warband_id and warbands.owner_id = auth.uid())
);
