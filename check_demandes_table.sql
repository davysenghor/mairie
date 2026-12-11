-- ============================================
-- VÉRIFIER SI LA TABLE DEMANDES EXISTE
-- ============================================

-- 1. Vérifier si la table existe
SELECT 
  table_name,
  CASE 
    WHEN EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'demandes')
    THEN '✅ Table existe'
    ELSE '❌ Table n''existe pas'
  END as status
FROM information_schema.tables 
WHERE table_name = 'demandes'
LIMIT 1;

-- 2. Voir la structure si elle existe
SELECT 
  column_name,
  data_type,
  is_nullable
FROM information_schema.columns
WHERE table_name = 'demandes'
ORDER BY ordinal_position;

-- 3. Compter les demandes
SELECT COUNT(*) as total_demandes FROM demandes;

-- 4. Voir quelques exemples
SELECT * FROM demandes LIMIT 5;

-- ============================================
-- SI LA TABLE N'EXISTE PAS, LA CRÉER
-- ============================================

CREATE TABLE IF NOT EXISTS demandes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  numero_suivi TEXT UNIQUE NOT NULL,
  type_document TEXT NOT NULL,
  nom_complet TEXT NOT NULL,
  date_naissance DATE,
  lieu_naissance TEXT,
  nom_pere TEXT,
  nom_mere TEXT,
  adresse TEXT,
  telephone TEXT NOT NULL,
  email TEXT,
  statut TEXT DEFAULT 'en_attente',
  motif TEXT,
  piece_identite TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index pour performances
CREATE INDEX IF NOT EXISTS idx_demandes_telephone ON demandes(telephone);
CREATE INDEX IF NOT EXISTS idx_demandes_numero_suivi ON demandes(numero_suivi);
CREATE INDEX IF NOT EXISTS idx_demandes_statut ON demandes(statut);
CREATE INDEX IF NOT EXISTS idx_demandes_created_at ON demandes(created_at DESC);

-- Désactiver RLS
ALTER TABLE demandes DISABLE ROW LEVEL SECURITY;

-- Permissions
GRANT ALL ON demandes TO anon, authenticated;

-- Fonction pour updated_at automatique
CREATE OR REPLACE FUNCTION update_demandes_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_demandes_updated_at ON demandes;
CREATE TRIGGER trigger_demandes_updated_at
  BEFORE UPDATE ON demandes
  FOR EACH ROW
  EXECUTE FUNCTION update_demandes_updated_at();
