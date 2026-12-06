# Frostwald-Rangliste mit Supabase einrichten (kostenlos)

1. Auf https://supabase.com mit GitHub anmelden, "New project" anlegen (Free Plan, Region z. B. Frankfurt). Das Datenbank-Passwort brauchst du für Frostwald nicht.
2. Links "SQL Editor" öffnen, den Block unten einfügen und "Run" drücken.
3. Links "Project Settings" → "API" (bzw. "API Keys"): die **Project URL** und den **anon public key** (oder "publishable key", beginnt mit sb_publishable_) kopieren.
   Nicht den service_role- bzw. secret-Key nehmen, der bleibt geheim.
4. (Bereits erledigt für dein Projekt.) In `js/lb.js`, Zeile 3, eintragen: `let LB_URL='https://DEINPROJEKT.supabase.co',LB_KEY='DEIN_KEY';`
   Oder die beiden Werte Claude schicken. Der anon-/publishable-Key darf öffentlich auf GitHub stehen.

Im Free Plan pausiert Supabase ein Projekt nach 7 Tagen ohne Zugriffe. Dann im Dashboard auf "Restore" drücken. Das Spiel läuft in der Zwischenzeit normal weiter.

```sql
create table if not exists public.fw_players (
  id uuid primary key,
  secret text not null,
  name text not null,
  pop integer not null default 0,
  villages integer not null default 1,
  vnames text,
  save text,
  ver text,
  updated_at timestamptz not null default now()
);
alter table public.fw_players enable row level security;

create or replace function public.fw_submit(p_id uuid, p_secret text, p_name text, p_pop integer, p_villages integer, p_vnames text, p_save text, p_ver text)
returns boolean language plpgsql security definer set search_path = public as $$
declare s text;
begin
  if p_name is null or char_length(p_name) < 2 or char_length(p_name) > 24 or char_length(coalesce(p_secret,'')) < 16 then return false; end if;
  if p_save is not null and (char_length(p_save) > 3000000 or left(p_save, 3) not in ('gz:', 'js:')) then p_save := null; end if;
  select secret into s from fw_players where id = p_id;
  if not found then
    insert into fw_players(id, secret, name, pop, villages, vnames, save, ver)
    values (p_id, p_secret, p_name, greatest(0, least(p_pop, 100000)), greatest(1, least(p_villages, 50)), left(p_vnames, 300), p_save, left(p_ver, 40));
  elsif s = p_secret then
    update fw_players set name = p_name, pop = greatest(0, least(p_pop, 100000)), villages = greatest(1, least(p_villages, 50)),
      vnames = left(p_vnames, 300), save = coalesce(p_save, save), ver = left(p_ver, 40), updated_at = now()
    where id = p_id;
  else
    return false;
  end if;
  return true;
end $$;

create or replace function public.fw_leave(p_id uuid, p_secret text)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  delete from fw_players where id = p_id and secret = p_secret;
  return found;
end $$;

create or replace function public.fw_board()
returns table(id uuid, name text, pop integer, villages integer, vnames text, has_save boolean, updated_at timestamptz)
language sql stable security definer set search_path = public as $$
  select p.id, p.name, p.pop, p.villages, p.vnames, p.save is not null, p.updated_at
  from fw_players p order by p.pop desc, p.updated_at asc limit 200
$$;

create or replace function public.fw_save(p_id uuid)
returns text language sql stable security definer set search_path = public as $$
  select save from fw_players where id = p_id
$$;

grant execute on function public.fw_submit(uuid, text, text, integer, integer, text, text, text) to anon, authenticated;
grant execute on function public.fw_leave(uuid, text) to anon, authenticated;
grant execute on function public.fw_board() to anon, authenticated;
grant execute on function public.fw_save(uuid) to anon, authenticated;
```
