create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'editor' check (role in ('super_admin', 'publisher', 'editor')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.has_role(allowed_roles text[])
returns boolean language sql stable security definer set search_path = public, auth
as $$ select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = any(allowed_roles)); $$;

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  type text not null check (type in ('place','experience','accommodation','restaurant','provider','guide','circuit','event','article')),
  name_fr text not null,
  name_en text not null default '',
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.tourist_contents (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  type text not null check (type in ('place','experience','accommodation','restaurant','provider','guide','circuit','event','article')),
  category_slug text,
  status text not null default 'draft' check (status in ('draft','in_review','approved','scheduled','published','archived')),
  featured boolean not null default false,
  zone text,
  address text,
  latitude double precision,
  longitude double precision,
  contact jsonb not null default '{}'::jsonb,
  details jsonb not null default '{}'::jsonb,
  publish_at timestamptz,
  published_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((latitude is null) = (longitude is null))
);

create table if not exists public.content_translations (
  id uuid primary key default gen_random_uuid(),
  content_id uuid not null references public.tourist_contents(id) on delete cascade,
  locale text not null check (locale in ('fr','en')),
  name text not null,
  summary text not null default '',
  description_html text not null default '',
  seo_title text,
  seo_description text,
  translation_status text not null default 'draft' check (translation_status in ('draft','in_review','approved')),
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now(),
  unique(content_id, locale)
);

create table if not exists public.content_sources (
  id uuid primary key default gen_random_uuid(),
  content_id uuid not null references public.tourist_contents(id) on delete cascade,
  source_url text not null,
  collected_at date,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null unique,
  file_name text not null,
  mime_type text not null,
  file_size bigint not null check (file_size > 0),
  alt_fr text not null default '',
  alt_en text not null default '',
  credit text,
  source_url text,
  rights_status text not null default 'unknown' check (rights_status in ('unknown','authorized','rejected')),
  status text not null default 'draft' check (status in ('draft','published','archived')),
  uploaded_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.content_media (
  content_id uuid not null references public.tourist_contents(id) on delete cascade,
  media_id uuid not null references public.media_assets(id) on delete restrict,
  role text not null default 'gallery' check (role in ('cover','gallery','mobile_hero','desktop_hero')),
  sort_order integer not null default 0,
  primary key(content_id, media_id, role)
);

create table if not exists public.homepage_sections (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  enabled boolean not null default true,
  sort_order integer not null default 0,
  settings jsonb not null default '{}'::jsonb,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

create table if not exists public.navigation_items (
  id uuid primary key default gen_random_uuid(),
  locale text not null check (locale in ('fr','en')),
  label text not null,
  href text not null,
  sort_order integer not null default 0,
  enabled boolean not null default true
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

create table if not exists public.content_revisions (
  id bigint generated always as identity primary key,
  content_id uuid not null references public.tourist_contents(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  snapshot jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.activity_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  object_type text not null,
  object_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists tourist_contents_public_idx on public.tourist_contents(status, type, updated_at desc);
create index if not exists tourist_contents_zone_idx on public.tourist_contents(zone);
create index if not exists translations_search_idx on public.content_translations using gin (to_tsvector('simple', name || ' ' || summary));
create index if not exists content_sources_content_idx on public.content_sources(content_id);
create index if not exists content_media_content_idx on public.content_media(content_id, role, sort_order);
create index if not exists revisions_content_idx on public.content_revisions(content_id, created_at desc);

create or replace function public.capture_content_revision()
returns trigger language plpgsql security definer set search_path = public, auth
as $$
begin
  insert into public.content_revisions(content_id, actor_id, snapshot)
  values (new.id, auth.uid(), to_jsonb(new));
  return new;
end;
$$;
drop trigger if exists tourist_contents_revision on public.tourist_contents;
create trigger tourist_contents_revision after insert or update on public.tourist_contents
for each row execute function public.capture_content_revision();

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.tourist_contents enable row level security;
alter table public.content_translations enable row level security;
alter table public.content_sources enable row level security;
alter table public.media_assets enable row level security;
alter table public.content_media enable row level security;
alter table public.homepage_sections enable row level security;
alter table public.navigation_items enable row level security;
alter table public.site_settings enable row level security;
alter table public.content_revisions enable row level security;
alter table public.activity_logs enable row level security;

create policy "profiles self or admin read" on public.profiles for select using (id = auth.uid() or public.has_role(array['super_admin']));
create policy "profiles admin manage" on public.profiles for all using (public.has_role(array['super_admin'])) with check (public.has_role(array['super_admin']));
create policy "categories public read" on public.categories for select using (active or public.has_role(array['editor','publisher','super_admin']));
create policy "categories admins manage" on public.categories for all using (public.has_role(array['publisher','super_admin'])) with check (public.has_role(array['publisher','super_admin']));

create policy "public published contents read" on public.tourist_contents for select using (status = 'published' or public.has_role(array['editor','publisher','super_admin']));
create policy "editors create contents" on public.tourist_contents for insert with check (public.has_role(array['editor','publisher','super_admin']) and created_by = auth.uid() and status in ('draft','in_review'));
create policy "publishers update contents" on public.tourist_contents for update using (public.has_role(array['publisher','super_admin'])) with check (public.has_role(array['publisher','super_admin']));
create policy "editors update review items" on public.tourist_contents for update using (public.has_role(array['editor']) and status in ('draft','in_review')) with check (public.has_role(array['editor']) and status in ('draft','in_review'));
create policy "admins delete contents" on public.tourist_contents for delete using (public.has_role(array['super_admin']));

create policy "translations public if content published" on public.content_translations for select using (
  translation_status = 'approved' and exists (select 1 from public.tourist_contents c where c.id = content_id and c.status = 'published')
  or public.has_role(array['editor','publisher','super_admin'])
);
create policy "publishers manage translations" on public.content_translations for all using (public.has_role(array['publisher','super_admin'])) with check (public.has_role(array['publisher','super_admin']));
create policy "editors manage draft translations" on public.content_translations for all using (
  public.has_role(array['editor']) and exists (select 1 from public.tourist_contents c where c.id = content_id and c.status in ('draft','in_review'))
) with check (
  public.has_role(array['editor']) and translation_status in ('draft','in_review') and exists (select 1 from public.tourist_contents c where c.id = content_id and c.status in ('draft','in_review'))
);
create policy "sources public for published content" on public.content_sources for select using (
  exists (select 1 from public.tourist_contents c where c.id = content_id and c.status = 'published')
  or public.has_role(array['editor','publisher','super_admin'])
);
create policy "publishers manage sources" on public.content_sources for all using (public.has_role(array['publisher','super_admin'])) with check (public.has_role(array['publisher','super_admin']));
create policy "editors manage draft sources" on public.content_sources for all using (
  public.has_role(array['editor']) and exists (select 1 from public.tourist_contents c where c.id = content_id and c.status in ('draft','in_review'))
) with check (
  public.has_role(array['editor']) and exists (select 1 from public.tourist_contents c where c.id = content_id and c.status in ('draft','in_review'))
);

create policy "approved media public read" on public.media_assets for select using (status = 'published' and rights_status = 'authorized' or public.has_role(array['editor','publisher','super_admin']));
create policy "editors add unreviewed media" on public.media_assets for insert with check (public.has_role(array['editor','publisher','super_admin']) and status = 'draft' and rights_status = 'unknown');
create policy "editors update unreviewed media" on public.media_assets for update using (public.has_role(array['editor','publisher','super_admin'])) with check (
  public.has_role(array['publisher','super_admin']) or (public.has_role(array['editor']) and status = 'draft' and rights_status = 'unknown')
);
create policy "super admins delete media" on public.media_assets for delete using (public.has_role(array['super_admin']));
create policy "public content media read" on public.content_media for select using (
  exists (select 1 from public.tourist_contents c where c.id = content_id and c.status = 'published')
  or public.has_role(array['editor','publisher','super_admin'])
);
create policy "media relations editors manage" on public.content_media for all using (public.has_role(array['editor','publisher','super_admin'])) with check (public.has_role(array['editor','publisher','super_admin']));

create policy "homepage sections public read" on public.homepage_sections for select using (true);
create policy "homepage publishers manage" on public.homepage_sections for all using (public.has_role(array['publisher','super_admin'])) with check (public.has_role(array['publisher','super_admin']));
create policy "navigation public enabled read" on public.navigation_items for select using (enabled or public.has_role(array['editor','publisher','super_admin']));
create policy "navigation publishers manage" on public.navigation_items for all using (public.has_role(array['publisher','super_admin'])) with check (public.has_role(array['publisher','super_admin']));
create policy "settings public read" on public.site_settings for select using (key in ('public_site','homepage_copy') or public.has_role(array['editor','publisher','super_admin']));
create policy "settings super admin manage" on public.site_settings for all using (public.has_role(array['super_admin'])) with check (public.has_role(array['super_admin']));
create policy "revisions editors read" on public.content_revisions for select using (public.has_role(array['editor','publisher','super_admin']));
create policy "logs admins read" on public.activity_logs for select using (public.has_role(array['publisher','super_admin']));
create policy "actors write own logs" on public.activity_logs for insert with check (actor_id = auth.uid() and public.has_role(array['editor','publisher','super_admin']));

insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
values ('visitor-media', 'visitor-media', false, 12582912, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
create policy "published visitor media read" on storage.objects for select using (
  bucket_id = 'visitor-media' and (
    public.has_role(array['editor','publisher','super_admin'])
    or exists (select 1 from public.media_assets m where m.storage_path = name and m.status = 'published' and m.rights_status = 'authorized')
  )
);
create policy "editors upload visitor media" on storage.objects for insert to authenticated
with check (bucket_id = 'visitor-media' and (storage.foldername(name))[1] = auth.uid()::text and public.has_role(array['editor','publisher','super_admin']));
create policy "editors update own uploads" on storage.objects for update to authenticated
using (bucket_id = 'visitor-media' and owner_id = auth.uid()::text and public.has_role(array['editor','publisher','super_admin']))
with check (bucket_id = 'visitor-media' and owner_id = auth.uid()::text and public.has_role(array['editor','publisher','super_admin']));
create policy "editors delete own uploads" on storage.objects for delete to authenticated
using (bucket_id = 'visitor-media' and owner_id = auth.uid()::text and public.has_role(array['editor','publisher','super_admin']));
