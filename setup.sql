-- Orlando Coffee Guide: shared ratings and photos
-- Paste all of this into Supabase > SQL Editor > New query, then press Run.

create extension if not exists pgcrypto;

-- People who post (one row per phone). No passwords: each phone keeps a private token.
create table if not exists public.devices (
  id uuid primary key,
  token_hash text not null,
  name text not null check (char_length(name) between 1 and 24),
  emoji text unique check (char_length(emoji) <= 8),
  banned boolean not null default false,
  created_at timestamptz not null default now()
);

-- One rating/photo per person per shop.
create table if not exists public.reviews (
  device_id uuid not null references public.devices(id) on delete cascade,
  shop text not null check (char_length(shop) <= 80),
  rating int not null default 0 check (rating between 0 and 5),
  photo_path text check (char_length(photo_path) <= 200),
  hidden boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (device_id, shop)
);

create table if not exists public.write_log (
  device_id uuid not null,
  at timestamptz not null default now()
);

-- Lock the tables. The page only reads through the two views below
-- and only writes through the two functions below.
alter table public.devices enable row level security;
alter table public.reviews enable row level security;
alter table public.write_log enable row level security;

create or replace view public.public_reviews as
  select r.device_id, r.shop, r.rating, r.photo_path, r.updated_at
  from public.reviews r join public.devices d on d.id = r.device_id
  where not r.hidden and not d.banned;

create or replace view public.public_profiles as
  select id, name, emoji from public.devices where not banned;

grant select on public.public_reviews, public.public_profiles to anon;

-- Checks the phone's token and limits each phone to 40 changes an hour.
create or replace function public.check_device(p_id uuid, p_token text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from devices where id = p_id
                 and token_hash = encode(digest(p_token, 'sha256'), 'hex') and not banned) then
    raise exception 'not allowed';
  end if;
  if (select count(*) from write_log where device_id = p_id and at > now() - interval '1 hour') >= 40 then
    raise exception 'slow down';
  end if;
  insert into write_log(device_id) values (p_id);
end $$;

-- Sets a person's name and emoji. At most 50 new people a day.
create or replace function public.save_profile(p_id uuid, p_token text, p_name text, p_emoji text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from devices where id = p_id) then
    perform check_device(p_id, p_token);
    update devices set name = left(trim(p_name), 24), emoji = p_emoji where id = p_id;
  else
    if (select count(*) from devices where created_at > now() - interval '1 day') >= 50 then
      raise exception 'too many new people today';
    end if;
    insert into devices(id, token_hash, name, emoji)
      values (p_id, encode(digest(p_token, 'sha256'), 'hex'), left(trim(p_name), 24), p_emoji);
  end if;
end $$;

-- Saves or removes one rating/photo. Rating 0 and no photo removes it.
create or replace function public.save_review(p_id uuid, p_token text, p_shop text, p_rating int, p_photo text)
returns void language plpgsql security definer set search_path = public as $$
begin
  perform check_device(p_id, p_token);
  if coalesce(p_photo, '') <> '' and p_photo not like p_id::text || '/%' then
    raise exception 'not allowed';
  end if;
  if coalesce(p_rating, 0) = 0 and coalesce(p_photo, '') = '' then
    delete from reviews where device_id = p_id and shop = p_shop;
  else
    insert into reviews(device_id, shop, rating, photo_path)
      values (p_id, p_shop, coalesce(p_rating, 0), nullif(p_photo, ''))
    on conflict (device_id, shop) do update
      set rating = excluded.rating, photo_path = excluded.photo_path, updated_at = now();
  end if;
end $$;

-- Used by the photo upload rule: is this a real, not-banned person?
create or replace function public.is_device(p text)
returns boolean language sql security definer set search_path = public as $$
  select exists (select 1 from devices where id::text = p and not banned)
$$;

revoke execute on function public.check_device(uuid, text) from public, anon, authenticated;
revoke execute on function public.save_profile(uuid, text, text, text) from public;
revoke execute on function public.save_review(uuid, text, text, int, text) from public;
grant execute on function public.save_profile(uuid, text, text, text) to anon;
grant execute on function public.save_review(uuid, text, text, int, text) to anon;
grant execute on function public.is_device(text) to anon;

-- Photo storage: public to view, 3 MB max, images only,
-- and only people who picked a name and emoji can upload into their own folder.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', true, 3145728, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

drop policy if exists "people can add photos" on storage.objects;
create policy "people can add photos" on storage.objects
  for insert to anon
  with check (bucket_id = 'photos' and public.is_device((storage.foldername(name))[1]));
