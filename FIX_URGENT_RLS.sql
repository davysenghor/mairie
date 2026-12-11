-- ============================================
-- FIX URGENT : Désactiver complètement RLS
-- ============================================
-- Ce script désactive RLS pour permettre
-- toutes les opérations SANS restriction
-- ============================================

-- Supprimer TOUTES les policies existantes
DROP POLICY IF EXISTS "Public read realisations" ON realisations;
DROP POLICY IF EXISTS "Authenticated agents full access realisations" ON realisations;
DROP POLICY IF EXISTS "Allow insert realisations" ON realisations;
DROP POLICY IF EXISTS "Allow update realisations" ON realisations;
DROP POLICY IF EXISTS "Allow delete realisations" ON realisations;

DROP POLICY IF EXISTS "Public read albums" ON galerie_albums;
DROP POLICY IF EXISTS "Authenticated agents full access albums" ON galerie_albums;
DROP POLICY IF EXISTS "Allow insert albums" ON galerie_albums;
DROP POLICY IF EXISTS "Allow update albums" ON galerie_albums;
DROP POLICY IF EXISTS "Allow delete albums" ON galerie_albums;

DROP POLICY IF EXISTS "Public read photos" ON galerie_photos;
DROP POLICY IF EXISTS "Authenticated agents full access photos" ON galerie_photos;
DROP POLICY IF EXISTS "Allow insert photos" ON galerie_photos;
DROP POLICY IF EXISTS "Allow update photos" ON galerie_photos;
DROP POLICY IF EXISTS "Allow delete photos" ON galerie_photos;

-- DÉSACTIVER complètement RLS (accès total à tous)
ALTER TABLE realisations DISABLE ROW LEVEL SECURITY;
ALTER TABLE galerie_albums DISABLE ROW LEVEL SECURITY;
ALTER TABLE galerie_photos DISABLE ROW LEVEL SECURITY;

-- Vérification finale
SELECT 
  schemaname,
  tablename,
  rowsecurity AS rls_actif
FROM pg_tables
WHERE tablename IN ('realisations', 'galerie_albums', 'galerie_photos');

-- Si vous voyez "rls_actif = false" pour les 3 tables, c'est parfait !
