-- Run against Supabase local after the migration. The transaction is rolled back.
begin;

insert into auth.users (id, email, raw_user_meta_data)
values
  ('00000000-0000-0000-0000-000000000001', 'owner@example.com', '{"display_name":"Owner"}'),
  ('00000000-0000-0000-0000-000000000002', 'stranger@example.com', '{"display_name":"Stranger"}');

set local role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000001', true);

insert into public.birth_profiles (
  owner_id, chart_name, birth_date, birth_time, birth_place, timezone
) values (
  '00000000-0000-0000-0000-000000000001', 'Lá số của tôi', '1990-01-01', '08:30', 'Hà Nội', 'Asia/Ho_Chi_Minh'
);

do $$
begin
  if (select count(*) from public.birth_profiles) <> 1 then
    raise exception 'owner must read their own birth profile';
  end if;
end $$;

select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000002', true);

do $$
begin
  if (select count(*) from public.birth_profiles) <> 0 then
    raise exception 'RLS leaked another user birth profile';
  end if;
end $$;

do $$
begin
  begin
    insert into public.birth_profiles (
      owner_id, chart_name, birth_date, birth_time, birth_place, timezone
    ) values (
      '00000000-0000-0000-0000-000000000001', 'Không thuộc quyền', '1990-01-01', '08:30', 'Hà Nội', 'Asia/Ho_Chi_Minh'
    );
    raise exception 'cross-owner insert unexpectedly succeeded';
  exception when insufficient_privilege then
    null;
  end;
end $$;

rollback;
