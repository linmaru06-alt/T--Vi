-- SPEC-001/002: identity, roles and private birth data.
create extension if not exists pgcrypto with schema extensions;

create type public.app_role as enum ('user', 'expert', 'moderator', 'admin');
create type public.birth_relation as enum ('self', 'family', 'friend');
create type public.birth_time_accuracy as enum ('exact', 'approximate', 'unknown');
create type public.gender_identity as enum ('male', 'female', 'other', 'undisclosed');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 80),
  avatar_path text,
  privacy_preferences jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null default 'user',
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

create table public.birth_profiles (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  chart_name text not null check (char_length(chart_name) between 1 and 100),
  relation public.birth_relation not null default 'self',
  birth_date date not null,
  birth_time time,
  birth_time_accuracy public.birth_time_accuracy not null default 'exact',
  gender public.gender_identity not null default 'undisclosed',
  birth_place text not null check (char_length(birth_place) between 1 and 160),
  timezone text not null check (char_length(timezone) between 1 and 64),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint birth_time_consistency check (
    (birth_time_accuracy = 'unknown' and birth_time is null)
    or (birth_time_accuracy <> 'unknown' and birth_time is not null)
  )
);

create index birth_profiles_owner_id_idx on public.birth_profiles(owner_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at before update on public.profiles
for each row execute function public.set_updated_at();
create trigger birth_profiles_set_updated_at before update on public.birth_profiles
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''), split_part(new.email, '@', 1))
  );
  insert into public.user_roles (user_id, role) values (new.id, 'user');
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.birth_profiles enable row level security;

create policy "profiles_select_own" on public.profiles
for select to authenticated using ((select auth.uid()) = id);
create policy "profiles_update_own" on public.profiles
for update to authenticated using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

create policy "roles_select_own" on public.user_roles
for select to authenticated using ((select auth.uid()) = user_id);

create policy "birth_profiles_select_own" on public.birth_profiles
for select to authenticated using ((select auth.uid()) = owner_id);
create policy "birth_profiles_insert_own" on public.birth_profiles
for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy "birth_profiles_update_own" on public.birth_profiles
for update to authenticated using ((select auth.uid()) = owner_id)
with check ((select auth.uid()) = owner_id);
create policy "birth_profiles_delete_own" on public.birth_profiles
for delete to authenticated using ((select auth.uid()) = owner_id);

revoke all on public.profiles, public.user_roles, public.birth_profiles from anon;
grant select, update on public.profiles to authenticated;
grant select on public.user_roles to authenticated;
grant select, insert, update, delete on public.birth_profiles to authenticated;

revoke all on function public.set_updated_at() from public;
revoke all on function public.handle_new_user() from public;
