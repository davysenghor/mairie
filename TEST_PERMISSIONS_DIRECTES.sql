-- ============================================
-- TEST : Vérifier les permissions réelles
-- ============================================

-- 1. Vérifier que RLS est bien désactivé
SELECT 
  tablename,
  rowsecurity AS rls_actif
FROM pg_tables
WHERE tablename IN ('realisations', 'galerie_albums', 'galerie_photos');

-- 2. Essayer de lire les données directement
SELECT COUNT(*) AS nb_realisations FROM realisations;
SELECT COUNT(*) AS nb_albums FROM galerie_albums;
SELECT COUNT(*) AS nb_photos FROM galerie_photos;

-- 3. Vérifier les permissions de la table
SELECT 
  grantee,
  privilege_type
FROM information_schema.table_privileges
WHERE table_name IN ('realisations', 'galerie_albums', 'galerie_photos')
  AND grantee IN ('anon', 'authenticated', 'service_role', 'postgres');

-- 4. Si besoin, donner TOUTES les permissions à anon
GRANT ALL ON realisations TO anon;
GRANT ALL ON galerie_albums TO anon;
GRANT ALL ON galerie_photos TO anon;

GRANT ALL ON realisations TO authenticated;
GRANT ALL ON galerie_albums TO authenticated;
GRANT ALL ON galerie_photos TO authenticated;

-- 5. Vérifier que les permissions sont bien accordées
SELECT 
  tablename,
  grantee,
  privilege_type
FROM information_schema.table_privileges
WHERE table_name IN ('realisations', 'galerie_albums', 'galerie_photos')
  AND grantee IN ('anon', 'authenticated')
ORDER BY tablename, grantee;
