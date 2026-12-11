-- ============================================
-- DÉSACTIVER RLS TEMPORAIREMENT (POUR TEST)
-- ============================================
-- Ce script désactive complètement RLS pour
-- permettre toutes les opérations sans restriction
-- ⚠️ À utiliser uniquement pour diagnostiquer
-- ============================================

-- Désactiver RLS sur toutes les tables
ALTER TABLE realisations DISABLE ROW LEVEL SECURITY;
ALTER TABLE galerie_albums DISABLE ROW LEVEL SECURITY;
ALTER TABLE galerie_photos DISABLE ROW LEVEL SECURITY;

-- Vérifier l'état RLS
SELECT 
  schemaname,
  tablename,
  rowsecurity
FROM pg_tables
WHERE tablename IN ('realisations', 'galerie_albums', 'galerie_photos');

-- Si vous voyez rowsecurity = false, c'est bon !
