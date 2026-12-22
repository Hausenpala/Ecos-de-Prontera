-- Solo el servicio de altas consume el cupo. Ninguna fila contiene datos del jugador.
create table ecos_private.registration_limit (
  seconds integer primary key check (seconds in (60,3600)),
  bucket bigint not null,
  attempts integer not null
);
alter table ecos_private.registration_limit enable row level security;
revoke all on ecos_private.registration_limit from public, anon, authenticated;
grant usage on schema ecos_private to service_role;
grant select, insert, update on ecos_private.registration_limit to service_role;

create function public.ecos_allow_registration() returns boolean
language sql volatile security invoker set search_path = '' as $$
  with limits as (
    insert into ecos_private.registration_limit as old (seconds,bucket,attempts)
      select period, floor(extract(epoch from now()) / period)::bigint, 1
      from (values (60),(3600)) as periods(period) order by period
    on conflict (seconds) do update set
      bucket=excluded.bucket,
      attempts=case when old.bucket=excluded.bucket then least(old.attempts+1,301) else 1 end
    returning seconds,attempts
  )
  select bool_and(attempts <= case seconds when 60 then 30 else 300 end) from limits;
$$;
revoke execute on function public.ecos_allow_registration() from public, anon, authenticated;
grant execute on function public.ecos_allow_registration() to service_role;
