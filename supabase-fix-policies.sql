-- ============================================
-- FIX RLS POLICIES - MAIRIE DE TANAFF
-- Run this in Supabase SQL Editor to fix permission issues
-- ============================================

-- Drop existing policies
DROP POLICY IF EXISTS "Lecture publique actualites visibles" ON public.actualites;
DROP POLICY IF EXISTS "Admin acces complet actualites" ON public.actualites;
DROP POLICY IF EXISTS "Public read access for visible actualites" ON public.actualites;
DROP POLICY IF EXISTS "Full access for authenticated users - actualites" ON public.actualites;

DROP POLICY IF EXISTS "Lecture publique agenda visibles" ON public.agenda;
DROP POLICY IF EXISTS "Admin acces complet agenda" ON public.agenda;
DROP POLICY IF EXISTS "Public read access for visible agenda" ON public.agenda;
DROP POLICY IF EXISTS "Full access for authenticated users - agenda" ON public.agenda;

DROP POLICY IF EXISTS "Lecture publique documents visibles" ON public.documents;
DROP POLICY IF EXISTS "Admin acces complet documents" ON public.documents;
DROP POLICY IF EXISTS "Public read access for visible documents" ON public.documents;
DROP POLICY IF EXISTS "Full access for authenticated users - documents" ON public.documents;

-- ============================================
-- NEW POLICIES - ACTUALITES
-- ============================================

-- Allow anonymous users to read visible actualites
CREATE POLICY "anon_read_visible_actualites"
ON public.actualites
FOR SELECT
TO anon
USING (visible = true);

-- Allow authenticated users to read all actualites
CREATE POLICY "auth_read_all_actualites"
ON public.actualites
FOR SELECT
TO authenticated
USING (true);

-- Allow authenticated users to insert actualites
CREATE POLICY "auth_insert_actualites"
ON public.actualites
FOR INSERT
TO authenticated
WITH CHECK (true);

-- Allow authenticated users to update actualites
CREATE POLICY "auth_update_actualites"
ON public.actualites
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- Allow authenticated users to delete actualites
CREATE POLICY "auth_delete_actualites"
ON public.actualites
FOR DELETE
TO authenticated
USING (true);

-- ============================================
-- NEW POLICIES - AGENDA
-- ============================================

-- Allow anonymous users to read visible agenda
CREATE POLICY "anon_read_visible_agenda"
ON public.agenda
FOR SELECT
TO anon
USING (visible = true);

-- Allow authenticated users full access to agenda
CREATE POLICY "auth_read_all_agenda"
ON public.agenda
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "auth_insert_agenda"
ON public.agenda
FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY "auth_update_agenda"
ON public.agenda
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "auth_delete_agenda"
ON public.agenda
FOR DELETE
TO authenticated
USING (true);

-- ============================================
-- NEW POLICIES - DOCUMENTS
-- ============================================

-- Allow anonymous users to read visible documents
CREATE POLICY "anon_read_visible_documents"
ON public.documents
FOR SELECT
TO anon
USING (visible = true);

-- Allow authenticated users full access to documents
CREATE POLICY "auth_read_all_documents"
ON public.documents
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "auth_insert_documents"
ON public.documents
FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY "auth_update_documents"
ON public.documents
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "auth_delete_documents"
ON public.documents
FOR DELETE
TO authenticated
USING (true);

-- ============================================
-- VERIFY RLS IS ENABLED
-- ============================================

ALTER TABLE public.actualites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agenda ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
