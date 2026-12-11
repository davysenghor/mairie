-- ============================================
-- SCRIPT DE DIAGNOSTIC SUPABASE
-- ============================================
-- Exécutez ce script pour vérifier l'état actuel
-- ============================================

-- 1. Vérifier si les tables existent
SELECT 
  table_name,
  table_type
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name IN ('realisations', 'galerie_albums', 'galerie_photos');

-- 2. Vérifier l'état RLS des tables
SELECT 
  schemaname,
  tablename,
  rowsecurity AS rls_actif
FROM pg_tables
WHERE tablename IN ('realisations', 'galerie_albums', 'galerie_photos');

-- 3. Lister toutes les policies actives
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  cmd AS operation,
  qual AS using_expression,
  with_check AS check_expression
FROM pg_policies
WHERE tablename IN ('realisations', 'galerie_albums', 'galerie_photos')
ORDER BY tablename, policyname;

-- 4. Compter les données dans chaque table
SELECT 
  'realisations' AS table_name,
  COUNT(*) AS nb_lignes
FROM realisations
UNION ALL
SELECT 
  'galerie_albums',
  COUNT(*)
FROM galerie_albums
UNION ALL
SELECT 
  'galerie_photos',
  COUNT(*)
FROM galerie_photos;
