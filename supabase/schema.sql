-- Taça de Ouro ISPTEC: esquema do Supabase. Cole no SQL Editor e execute uma vez.
-- (Se criou a versão anterior com a tabela "estado", apague-a: drop table if exists estado;)

create table teams   (id text primary key, name text not null, course text default '', ord int default 0);
create table players (id text primary key, team_id text not null references teams(id) on delete cascade, name text not null, gk boolean default false, ord int default 0);
-- Número de matrícula fica numa tabela à parte, só visível para administradores
create table player_private (player_id text primary key references players(id) on delete cascade, matricula text not null default '');
create table matches (id text primary key, round int not null, a text references teams(id) on delete set null, b text references teams(id) on delete set null,
  sa int not null default 0, sb int not null default 0, st text not null default 'todo', pen_a int, pen_b int, t0 bigint);
create table events  (id text primary key, match_id text not null references matches(id) on delete cascade, player_id text not null references players(id) on delete cascade,
  side text not null, minute int not null default 1, ord int default 0);
create table admins  (user_id uuid primary key references auth.users(id) on delete cascade);

create or replace function public.is_admin() returns boolean language sql security definer set search_path = public stable
as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

alter table teams enable row level security;   alter table players enable row level security;
alter table player_private enable row level security; alter table matches enable row level security;
alter table events enable row level security;  alter table admins enable row level security;

-- Público: só leitura (sem matrículas)
create policy "ler" on teams   for select using (true);
create policy "ler" on players for select using (true);
create policy "ler" on matches for select using (true);
create policy "ler" on events  for select using (true);
-- Administradores: tudo
create policy "admin" on teams          for all to authenticated using (is_admin()) with check (is_admin());
create policy "admin" on players        for all to authenticated using (is_admin()) with check (is_admin());
create policy "admin" on player_private for all to authenticated using (is_admin()) with check (is_admin());
create policy "admin" on matches        for all to authenticated using (is_admin()) with check (is_admin());
create policy "admin" on events         for all to authenticated using (is_admin()) with check (is_admin());
create policy "ver o proprio" on admins for select to authenticated using (user_id = auth.uid());

alter publication supabase_realtime add table teams, players, matches, events;

-- Depois de criar os utilizadores em Authentication > Users, autorize-os (troque os emails):
-- insert into admins (user_id) select id from auth.users where email in ('admin1@exemplo.com','admin2@exemplo.com');
