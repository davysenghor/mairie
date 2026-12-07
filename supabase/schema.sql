-- Schema Supabase pour le site de la Commune de Tanaff
-- A exécuter dans l'éditeur SQL (SQL Editor) de votre projet Supabase

-- 1. Table des actualités
create table if not exists public.actualites (
  id bigint generated always as identity primary key,
  titre text not null,
  extrait text not null,
  contenu text not null,
  categorie text not null default 'Actualité',
  image text default '',
  date text not null,
  visible boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. Table de l'agenda des événements
create table if not exists public.agenda (
  id bigint generated always as identity primary key,
  titre text not null,
  description text default '',
  date text not null,
  heure text default '',
  lieu text not null,
  type text not null default 'Événement',
  image text default '',
  visible boolean not null default true,
  created_at timestamptz not null default now()
);

-- 3. Table des documents officiels
create table if not exists public.documents (
  id bigint generated always as identity primary key,
  titre text not null,
  description text default '',
  categorie text not null default 'Documents Officiels',
  fichier text not null,
  fichier_nom text default '',
  date_ajout text not null,
  visible boolean not null default true,
  created_at timestamptz not null default now()
);

-- 4. Activer la sécurité RLS (Row Level Security)
alter table public.actualites enable row level security;
alter table public.agenda enable row level security;
alter table public.documents enable row level security;

-- Lecture publique des éléments visibles
create policy "Lecture publique actualites visibles"
  on public.actualites for select
  to anon
  using (visible = true);

create policy "Lecture publique agenda visibles"
  on public.agenda for select
  to anon
  using (visible = true);

create policy "Lecture publique documents visibles"
  on public.documents for select
  to anon
  using (visible = true);

-- Accès complet pour les administrateurs authentifiés
create policy "Admin acces complet actualites"
  on public.actualites for all
  to authenticated
  using (true)
  with check (true);

create policy "Admin acces complet agenda"
  on public.agenda for all
  to authenticated
  using (true)
  with check (true);

create policy "Admin acces complet documents"
  on public.documents for all
  to authenticated
  using (true)
  with check (true);

-- 5. Bucket de stockage public pour images et PDF
insert into storage.buckets (id, name, public)
values ('mairie-public', 'mairie-public', true)
on conflict (id) do nothing;

create policy "Lecture publique fichiers mairie"
  on storage.objects for select
  to public
  using (bucket_id = 'mairie-public');

create policy "Upload admin fichiers mairie"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'mairie-public');

create policy "Suppression admin fichiers mairie"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'mairie-public');
