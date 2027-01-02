create table ecos_private.profile_repairs (
  player uuid not null references auth.users(id) on delete cascade,
  revision bigint not null,
  snapshot jsonb not null,
  saved_at timestamptz not null,
  archived_at timestamptz not null default now(),
  primary key (player,revision)
);
alter table ecos_private.profile_repairs enable row level security;
revoke all on ecos_private.profile_repairs from public, anon, authenticated;
