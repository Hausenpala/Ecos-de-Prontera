-- Una sola publicación. Una segunda ejecución se detiene al existir el respaldo.
lock table ecos_private.profiles in share row exclusive mode;
create table ecos_private.season_one_backup(
  player uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null,
  snapshot jsonb,
  saved_at timestamptz,
  applied_at timestamptz not null default now()
);
alter table ecos_private.season_one_backup enable row level security;
revoke all on ecos_private.season_one_backup from public, anon, authenticated;

insert into ecos_private.season_one_backup(player,revision,snapshot,saved_at)
select u.id,coalesce(p.revision,0),p.data,p.saved_at
from auth.users u left join ecos_private.profiles p on p.player=u.id
where not coalesce(u.is_anonymous,false) and u.deleted_at is null;

-- Los usuarios registrados sin partida reciben el perfil inicial con su compensación.
with previous as (
  select player,revision,coalesce(snapshot,'{"version":2,"selected":"sword","unlocked":["sword","knight"],
    "initialStats":{},"gear":{},"loadouts":{},"starters":{},"transfers":[],"storage":{},"cards":{},"cardSets":{},
    "zeny":0,"iron":0,"characters":{"sword":{},"thief":{},"novice":{},"archer":{},"mage":{},"merchant":{},"acolyte":{}}}'::jsonb) as p
  from ecos_private.season_one_backup
)
insert into ecos_private.profiles(player,revision,data)
select player,revision+1,(p - 'talents' - 'resetDay' - 'syncRelease') || jsonb_build_object(
  'seasonReset',1,'talentVersion',2,'pointsPerCL',2,'clRanks','{}'::jsonb,
  'characters',(select jsonb_object_agg(k,v||'{"xp":0,"talents":{}}'::jsonb) from jsonb_each(p->'characters') c(k,v)),
  'records','{}'::jsonb,
  'passport',coalesce(p->'passport','{}'::jsonb)||'{"wins":0,"notice":false,"news":null,"archive":{"state":0,"leaders":0,"stamps":[]},"choice":[]}'::jsonb,
  'soul',coalesce((p->>'soul')::bigint,0)+2000,
  'ore',coalesce((p->>'ore')::bigint,0)+30,
  'elunium',coalesce((p->>'elunium')::bigint,0)+30)
from previous
on conflict(player) do update set revision=excluded.revision,data=excluded.data,saved_at=now();

do $$
begin
  if exists(
    select 1 from ecos_private.season_one_backup b left join ecos_private.profiles p using(player)
    where p.revision is distinct from b.revision+1 or p.data->>'seasonReset' is distinct from '1'
       or p.data->'records'<>'{}'::jsonb or p.data#>>'{passport,wins}'<>'0'
       or exists(select 1 from jsonb_each(p.data->'characters') c where c.value->>'xp' is distinct from '0')
       or exists(select 1 from (values ('soul',2000),('ore',30),('elunium',30)) x(k,n)
         where (p.data->>k)::bigint is distinct from coalesce((b.snapshot->>k)::bigint,0)+n)
       or exists(select 1 from unnest(array['gear','cards','unlocked','storage','zeny','initialStats','publicName','loadouts','cardSets']) k
         where b.revision>0 and p.data->k is distinct from b.snapshot->k)
  ) then raise exception 'Season reconciliation failed'; end if;
end $$;

-- La marca de cliente solo viaja en la petición. Un cliente antiguo no puede heredársela a sí mismo.
create or replace function public.ecos_write(expected bigint,snapshot jsonb) returns bigint
language plpgsql security definer set search_path='' as $$
declare
  who uuid := auth.uid();
  result bigint;
begin
  if who is null then raise exception 'Login required' using errcode='42501'; end if;
  if expected=0 then
    insert into ecos_private.profiles(player,revision,data) values(who,1,snapshot - 'syncRelease' - 'seasonReset')
      on conflict do nothing returning revision into result;
  else
    update ecos_private.profiles set revision=revision+1,data=snapshot - 'syncRelease',saved_at=now()
    where player=who and revision=expected
      and (data->'seasonReset') is not distinct from (snapshot->'seasonReset')
      and (not(data ? 'seasonReset') or snapshot->>'syncRelease'='1')
    returning revision into result;
  end if;
  return coalesce(result,0);
end;
$$;
revoke execute on function public.ecos_write(bigint,jsonb) from public,anon;
grant execute on function public.ecos_write(bigint,jsonb) to authenticated;
