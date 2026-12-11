-- ============================================
-- FIX DES PERMISSIONS RLS
-- ============================================
-- Ce script corrige uniquement les policies sans
-- toucher aux données existantes
-- ============================================

-- ============================================
-- 1. SUPPRIMER LES POLICIES EXISTANTES
-- ============================================

DROP POLICY IF EXISTS "Public read realisations" ON realisations;
DROP POLICY IF EXISTS "Authenticated agents full access realisations" ON realisations;
DROP POLICY IF EXISTS "Public read albums" ON galerie_albums;
DROP POLICY IF EXISTS "Authenticated agents full access albums" ON galerie_albums;
DROP POLICY IF EXISTS "Public read photos" ON galerie_photos;
DROP POLICY IF EXISTS "Authenticated agents full access photos" ON galerie_photos;

-- ============================================
-- 2. RECRÉER LES POLICIES SANS RESTRICTION
-- ============================================

-- TABLE: realisations
-- Lecture publique
CREATE POLICY "Public read realisations"
ON realisations FOR SELECT
USING (true);

-- Insertion sans restriction (agents connectés)
CREATE POLICY "Allow insert realisations"
ON realisations FOR INSERT
WITH CHECK (true);

-- Mise à jour sans restriction (agents connectés)
CREATE POLICY "Allow update realisations"
ON realisations FOR UPDATE
USING (true)
WITH CHECK (true);

-- Suppression sans restriction (agents connectés)
CREATE POLICY "Allow delete realisations"
ON realisations FOR DELETE
USING (true);

-- TABLE: galerie_albums
-- Lecture publique
CREATE POLICY "Public read albums"
ON galerie_albums FOR SELECT
USING (true);

-- Insertion sans restriction
CREATE POLICY "Allow insert albums"
ON galerie_albums FOR INSERT
WITH CHECK (true);

-- Mise à jour sans restriction
CREATE POLICY "Allow update albums"
ON galerie_albums FOR UPDATE
USING (true)
WITH CHECK (true);

-- Suppression sans restriction
CREATE POLICY "Allow delete albums"
ON galerie_albums FOR DELETE
USING (true);

-- TABLE: galerie_photos
-- Lecture publique
CREATE POLICY "Public read photos"
ON galerie_photos FOR SELECT
USING (true);

-- Insertion sans restriction
CREATE POLICY "Allow insert photos"
ON galerie_photos FOR INSERT
WITH CHECK (true);

-- Mise à jour sans restriction
CREATE POLICY "Allow update photos"
ON galerie_photos FOR UPDATE
USING (true)
WITH CHECK (true);

-- Suppression sans restriction
CREATE POLICY "Allow delete photos"
ON galerie_photos FOR DELETE
USING (true);

-- ============================================
-- 3. VÉRIFICATION
-- ============================================

-- Afficher toutes les policies actives
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies
WHERE tablename IN ('realisations', 'galerie_albums', 'galerie_photos')
ORDER BY tablename, policyname;

