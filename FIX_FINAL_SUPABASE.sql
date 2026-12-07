-- ============================================
-- CORRECTION FINALE - PERMISSION DENIED
-- Copiez TOUT ce script et exécutez-le dans Supabase SQL Editor
-- ============================================

-- ============================================
-- ÉTAPE 1 : NETTOYER TOUTES LES ANCIENNES POLITIQUES
-- ============================================

-- Actualités
DROP POLICY IF EXISTS "anon_read_visible_actualites" ON public.actualites;
DROP POLICY IF EXISTS "auth_read_all_actualites" ON public.actualites;
DROP POLICY IF EXISTS "auth_insert_actualites" ON public.actualites;
DROP POLICY IF EXISTS "auth_update_actualites" ON public.actualites;
DROP POLICY IF EXISTS "auth_delete_actualites" ON public.actualites;
DROP POLICY IF EXISTS "Lecture publique actualites visibles" ON public.actualites;
DROP POLICY IF EXISTS "Admin acces complet actualites" ON public.actualites;
DROP POLICY IF EXISTS "Public read access for visible actualites" ON public.actualites;
DROP POLICY IF EXISTS "Full access for authenticated users - actualites" ON public.actualites;
DROP POLICY IF EXISTS "enable_all_for_authenticated_users" ON public.actualites;
DROP POLICY IF EXISTS "enable_read_for_anon_visible" ON public.actualites;
DROP POLICY IF EXISTS "authenticated_all_access" ON public.actualites;
DROP POLICY IF EXISTS "anon_read_visible" ON public.actualites;

-- Agenda
DROP POLICY IF EXISTS "anon_read_visible_agenda" ON public.agenda;
DROP POLICY IF EXISTS "auth_read_all_agenda" ON public.agenda;
DROP POLICY IF EXISTS "auth_insert_agenda" ON public.agenda;
DROP POLICY IF EXISTS "auth_update_agenda" ON public.agenda;
DROP POLICY IF EXISTS "auth_delete_agenda" ON public.agenda;
DROP POLICY IF EXISTS "Lecture publique agenda visibles" ON public.agenda;
DROP POLICY IF EXISTS "Admin acces complet agenda" ON public.agenda;
DROP POLICY IF EXISTS "Public read access for visible agenda" ON public.agenda;
DROP POLICY IF EXISTS "Full access for authenticated users - agenda" ON public.agenda;
DROP POLICY IF EXISTS "enable_all_for_authenticated_users" ON public.agenda;
DROP POLICY IF EXISTS "enable_read_for_anon_visible" ON public.agenda;
DROP POLICY IF EXISTS "authenticated_all_access" ON public.agenda;
DROP POLICY IF EXISTS "anon_read_visible" ON public.agenda;

-- Documents
DROP POLICY IF EXISTS "anon_read_visible_documents" ON public.documents;
DROP POLICY IF EXISTS "auth_read_all_documents" ON public.documents;
DROP POLICY IF EXISTS "auth_insert_documents" ON public.documents;
DROP POLICY IF EXISTS "auth_update_documents" ON public.documents;
DROP POLICY IF EXISTS "auth_delete_documents" ON public.documents;
DROP POLICY IF EXISTS "Lecture publique documents visibles" ON public.documents;
DROP POLICY IF EXISTS "Admin acces complet documents" ON public.documents;
DROP POLICY IF EXISTS "Public read access for visible documents" ON public.documents;
DROP POLICY IF EXISTS "Full access for authenticated users - documents" ON public.documents;
DROP POLICY IF EXISTS "enable_all_for_authenticated_users" ON public.documents;
DROP POLICY IF EXISTS "enable_read_for_anon_visible" ON public.documents;
DROP POLICY IF EXISTS "authenticated_all_access" ON public.documents;
DROP POLICY IF EXISTS "anon_read_visible" ON public.documents;

-- ============================================
-- ÉTAPE 2 : CRÉER LES NOUVELLES POLITIQUES SIMPLES
-- ============================================

-- ==================
-- TABLE: ACTUALITES
-- ==================

-- Utilisateurs authentifiés : ACCÈS TOTAL
CREATE POLICY "authenticated_full_access_actualites"
ON public.actualites
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Utilisateurs anonymes : LECTURE SEULE des éléments visibles
CREATE POLICY "anon_read_visible_actualites"
ON public.actualites
FOR SELECT
TO anon
USING (visible = true);

-- ==================
-- TABLE: AGENDA
-- ==================

-- Utilisateurs authentifiés : ACCÈS TOTAL
CREATE POLICY "authenticated_full_access_agenda"
ON public.agenda
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Utilisateurs anonymes : LECTURE SEULE des éléments visibles
CREATE POLICY "anon_read_visible_agenda"
ON public.agenda
FOR SELECT
TO anon
USING (visible = true);

-- ==================
-- TABLE: DOCUMENTS
-- ==================

-- Utilisateurs authentifiés : ACCÈS TOTAL
CREATE POLICY "authenticated_full_access_documents"
ON public.documents
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Utilisateurs anonymes : LECTURE SEULE des éléments visibles
CREATE POLICY "anon_read_visible_documents"
ON public.documents
FOR SELECT
TO anon
USING (visible = true);

-- ============================================
-- ÉTAPE 3 : ACTIVER RLS (ROW LEVEL SECURITY)
-- ============================================

ALTER TABLE public.actualites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agenda ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;

-- ============================================
-- ÉTAPE 4 : VÉRIFICATION
-- ============================================

-- Vérifier que les politiques sont créées
SELECT 
  tablename,
  policyname,
  roles,
  cmd
FROM pg_policies
WHERE tablename IN ('actualites', 'agenda', 'documents')
ORDER BY tablename, policyname;

-- Vous devriez voir 6 lignes au total (2 par table) :
-- actualites | anon_read_visible_actualites | {anon} | SELECT
-- actualites | authenticated_full_access_actualites | {authenticated} | ALL
-- agenda | anon_read_visible_agenda | {anon} | SELECT
-- agenda | authenticated_full_access_agenda | {authenticated} | ALL
-- documents | anon_read_visible_documents | {anon} | SELECT
-- documents | authenticated_full_access_documents | {authenticated} | ALL

-- ============================================
-- SUCCESS !
-- ============================================
-- Si vous voyez 6 lignes comme ci-dessus, les politiques sont correctement configurées.
-- Maintenant :
-- 1. Reconnectez-vous sur votre site admin
-- 2. L'erreur "permission denied" devrait disparaître
-- ============================================
