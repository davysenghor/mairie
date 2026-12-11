-- ============================================
-- CRÉER LA TABLE DEMANDES
-- ============================================

-- 1. Créer la table demandes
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

-- 2. Créer les index pour performances
CREATE INDEX IF NOT EXISTS idx_demandes_telephone ON demandes(telephone);
CREATE INDEX IF NOT EXISTS idx_demandes_numero_suivi ON demandes(numero_suivi);
CREATE INDEX IF NOT EXISTS idx_demandes_statut ON demandes(statut);
CREATE INDEX IF NOT EXISTS idx_demandes_created_at ON demandes(created_at DESC);

-- 3. Désactiver RLS (Row Level Security)
ALTER TABLE demandes DISABLE ROW LEVEL SECURITY;

-- 4. Accorder toutes les permissions
GRANT ALL ON demandes TO anon, authenticated;

-- 5. Fonction pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION update_demandes_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 6. Créer le trigger pour updated_at
DROP TRIGGER IF EXISTS trigger_demandes_updated_at ON demandes;
CREATE TRIGGER trigger_demandes_updated_at
  BEFORE UPDATE ON demandes
  FOR EACH ROW
  EXECUTE FUNCTION update_demandes_updated_at();

-- 7. Vérifier que la table est créée
SELECT 
  '✅ Table demandes créée avec succès' as status,
  COUNT(*) as nombre_colonnes
FROM information_schema.columns
WHERE table_name = 'demandes';

-- 8. Afficher la structure de la table
SELECT 
  column_name as colonne,
  data_type as type,
  is_nullable as nullable
FROM information_schema.columns
WHERE table_name = 'demandes'
ORDER BY ordinal_position;

-- 9. Créer quelques demandes de test (optionnel)
INSERT INTO demandes (numero_suivi, type_document, nom_complet, telephone, statut)
VALUES 
  ('TAN-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-001', 'Acte de naissance', 'Amadou Diallo', '+221771234567', 'en_attente'),
  ('TAN-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-002', 'Certificat de résidence', 'Fatou Sall', '+221779876543', 'en_traitement'),
  ('TAN-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-003', 'Certificat de mariage', 'Ousmane Ba', '+221765432109', 'pret')
ON CONFLICT (numero_suivi) DO NOTHING;

-- 10. Vérifier les demandes créées
SELECT 
  '✅ Demandes de test créées' as status,
  COUNT(*) as total_demandes
FROM demandes;

-- 11. Afficher les demandes
SELECT 
  id,
  numero_suivi,
  type_document,
  nom_complet,
  telephone,
  statut,
  created_at
FROM demandes
ORDER BY created_at DESC;

-- ============================================
-- RÉSUMÉ
-- ============================================
SELECT 
  '=== TABLE DEMANDES CONFIGURÉE ===' as info,
  (SELECT COUNT(*) FROM demandes) as total_demandes,
  (SELECT COUNT(*) FROM information_schema.columns WHERE table_name = 'demandes') as nombre_colonnes,
  '✅ Prêt à utiliser' as status;
