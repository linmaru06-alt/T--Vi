-- Align persistence with the versioned BirthInput v1 contract.
create type public.calendar_type as enum ('solar', 'lunar');

alter type public.birth_relation add value if not exists 'other';

alter table public.birth_profiles
  add column calendar_type public.calendar_type not null default 'solar';

comment on column public.birth_profiles.calendar_type is
  'Calendar supplied by the user. Conversion belongs to HoroscopeEngine, never AI.';
