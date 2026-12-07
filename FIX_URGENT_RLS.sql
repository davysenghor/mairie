-- ============================================
-- FIX URGENT - ERREUR 403 MÊME POUR UTILISATEURS ANONYMES
-- ============================================
-- Ce script désactive temporairement RLS, nettoie tout,
-- puis recrée les politiques correctement
-- ============================================

-- DÉSACTIVER TEMPORAIREMENT RLS (pour diagnostiquer)
ALTER TABLE public.actualites DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.agenda DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents DISABLE ROW LEVEL SECURITY;

-- SUPPRIMER TOUTES LES POLITIQUES EXISTANTES
DO $$ 
DECLARE
    r RECORD;
BEGIN
    FOR r IN (
        SELECT schemaname, tablename, policyname 
        FROM pg_policies 
        WHERE tablename IN ('actualites', 'agenda', 'documents')
    ) LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON %I.%I', 
            r.policyname, r.schemaname, r.tablename);
    END LOOP;
END $$;

-- RÉACTIVER RLS
ALTER TABLE public.actualites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agenda ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;

-- ============================================
-- CRÉER LES POLITIQUES ULTRA-PERMISSIVES
-- ============================================

-- ACTUALITES : Lecture publique pour TOUS (même anon)
CREATE POLICY "public_read_actualites"
ON public.actualites
FOR SELECT
TO public
USING (true);

-- ACTUALITES : Écriture pour authenticated
CREATE POLICY "auth_write_actualites"
ON public.actualites
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- AGENDA : Lecture publique pour TOUS
CREATE POLICY "public_read_agenda"
ON public.agenda
FOR SELECT
TO public
USING (true);

-- AGENDA : Écriture pour authenticated
CREATE POLICY "auth_write_agenda"
ON public.agenda
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- DOCUMENTS : Lecture publique pour TOUS
CREATE POLICY "public_read_documents"
ON public.documents
FOR SELECT
TO public
USING (true);

-- DOCUMENTS : Écriture pour authenticated
CREATE POLICY "auth_write_documents"
ON public.documents
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- ============================================
-- VÉRIFICATION
-- ============================================
SELECT 
  tablename,
  policyname,
  roles,
  cmd,
  CASE 
    WHEN qual IS NOT NULL THEN 'USING: ' || qual
    ELSE 'USING: (aucun)'
  END as using_clause
FROM pg_policies
WHERE tablename IN ('actualites', 'agenda', 'documents')
ORDER BY tablename, policyname;

-- ============================================
-- TEST RAPIDE
-- ============================================
-- Essayez cette requête pour vérifier que ça marche :
-- SELECT * FROM public.actualites LIMIT 5;

-- Si cette requête fonctionne, les politiques sont OK !
-- ============================================
