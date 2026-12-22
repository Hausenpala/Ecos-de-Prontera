-- Ejecutar una vez en el proyecto de pruebas. El navegador solo llama a las tres RPC.
begin;
create schema if not exists ecos_private;
revoke all on schema ecos_private from public, anon, authenticated;

create table ecos_private.profiles (
  player uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null check (revision > 0),
  data jsonb not null check (jsonb_typeof(data) = 'object' and data @> '{"version":2}' and octet_length(data::text) <= 1048576),
  saved_at timestamptz not null default now()
);
create table ecos_private.presence (
  player uuid not null references auth.users(id) on delete cascade,
  connection uuid not null,
  playing boolean not null,
  nickname text,
  seen_at timestamptz not null default now(),
  primary key (player, connection)
);
create index presence_seen_at on ecos_private.presence (seen_at);
alter table ecos_private.profiles enable row level security;
alter table ecos_private.presence enable row level security;
revoke all on all tables in schema ecos_private from public, anon, authenticated;

create function public.ecos_read() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('revision',revision,'profile',data,'saved',saved_at)
    from ecos_private.profiles where player = auth.uid();
$$;

-- 0 solo crea. Una revisión obsoleta devuelve 0 y obliga a comparar las dos copias.
create function public.ecos_write(expected bigint, snapshot jsonb) returns bigint
language plpgsql security definer set search_path = '' as $$
declare
  who uuid := auth.uid();
  result bigint;
begin
  if who is null then raise exception 'Login required' using errcode='42501'; end if;
  if expected = 0 then
    insert into ecos_private.profiles(player,revision,data) values (who,1,snapshot)
      on conflict do nothing returning revision into result;
  else
    update ecos_private.profiles set revision=revision+1,data=snapshot,saved_at=now()
      where player=who and revision=expected returning revision into result;
  end if;
  return coalesce(result,0);
end;
$$;

-- El identificador de sesión procede del JWT verificado por Supabase.
create function public.ecos_online(activity text, alias_name text default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  who uuid := auth.uid();
  sid uuid := (auth.jwt()->>'session_id')::uuid;
  result jsonb;
begin
  if who is null or sid is null then raise exception 'Login required' using errcode='42501'; end if;
  if activity='leave' then
    delete from ecos_private.presence where player=who and connection=sid;
  elsif activity in ('town','field') then
    if alias_name is not null and alias_name !~ '^[A-Za-z0-9ÁÉÍÓÚÜÑáéíóúüñ_-]{3,20}$' then
      raise exception 'Invalid nickname' using errcode='22023';
    end if;
    insert into ecos_private.presence(player,connection,playing,nickname)
      values(who,sid,activity='field',alias_name)
      on conflict(player,connection) do update set
        seen_at=now(),playing=excluded.playing,nickname=excluded.nickname;
  else
    raise exception 'Invalid activity' using errcode='22023';
  end if;
  delete from ecos_private.presence where seen_at <= now()-interval '90 seconds';
  with active as (
    select player,bool_or(playing) as adventuring,
      (array_agg(nickname order by seen_at desc))[1] as alias
      from ecos_private.presence
      where seen_at > now()-interval '90 seconds' group by player
  )
  select jsonb_build_object(
    'online',count(*),'playing',count(*) filter (where adventuring),
    'names',coalesce((select jsonb_agg(label) from (
      select alias as label from active where alias is not null order by alias limit 50
    ) visible),'[]'::jsonb)
  ) into result from active;
  return result;
end;
$$;
revoke execute on function public.ecos_read(), public.ecos_write(bigint,jsonb), public.ecos_online(text,text) from public, anon;
grant execute on function public.ecos_read(), public.ecos_write(bigint,jsonb), public.ecos_online(text,text) to authenticated;
commit;
