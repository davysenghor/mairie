-- ============================================
-- SCRIPT DE NETTOYAGE ET RECRÉATION
-- ============================================
-- Exécutez ce script pour repartir de zéro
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
-- 2. SUPPRIMER LES TABLES (CASCADE pour les FK)
-- ============================================

DROP TABLE IF EXISTS galerie_photos CASCADE;
DROP TABLE IF EXISTS galerie_albums CASCADE;
DROP TABLE IF EXISTS realisations CASCADE;

-- ============================================
-- 3. CRÉER LES TABLES
-- ============================================

CREATE TABLE realisations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  titre TEXT NOT NULL,
  description TEXT NOT NULL,
  categorie TEXT NOT NULL,
  date TEXT,
  lieu TEXT,
  budget NUMERIC,
  beneficiaires TEXT,
  statut TEXT NOT NULL DEFAULT 'planifie',
  image TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE galerie_albums (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  titre TEXT NOT NULL,
  description TEXT,
  date TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE galerie_photos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  album_id UUID REFERENCES galerie_albums(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  legende TEXT,
  ordre INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 4. INDEX
-- ============================================

CREATE INDEX idx_realisations_categorie ON realisations(categorie);
CREATE INDEX idx_realisations_statut ON realisations(statut);
CREATE INDEX idx_realisations_created_at ON realisations(created_at DESC);
CREATE INDEX idx_galerie_photos_album ON galerie_photos(album_id);
CREATE INDEX idx_galerie_photos_ordre ON galerie_photos(ordre);

-- ============================================
-- 5. ACTIVER RLS
-- ============================================

ALTER TABLE realisations ENABLE ROW LEVEL SECURITY;
ALTER TABLE galerie_albums ENABLE ROW LEVEL SECURITY;
ALTER TABLE galerie_photos ENABLE ROW LEVEL SECURITY;

-- ============================================
-- 6. CRÉER LES POLICIES
-- ============================================

-- RÉALISATIONS
CREATE POLICY "Public read realisations"
ON realisations FOR SELECT
USING (true);

CREATE POLICY "Authenticated agents full access realisations"
ON realisations FOR ALL
USING (true)
WITH CHECK (true);

-- GALERIE ALBUMS
CREATE POLICY "Public read albums"
ON galerie_albums FOR SELECT
USING (true);

CREATE POLICY "Authenticated agents full access albums"
ON galerie_albums FOR ALL
USING (true)
WITH CHECK (true);

-- GALERIE PHOTOS
CREATE POLICY "Public read photos"
ON galerie_photos FOR SELECT
USING (true);

CREATE POLICY "Authenticated agents full access photos"
ON galerie_photos FOR ALL
USING (true)
WITH CHECK (true);

-- ============================================
-- 7. FONCTION updated_at
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_realisations_updated_at ON realisations;
CREATE TRIGGER update_realisations_updated_at
    BEFORE UPDATE ON realisations
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_albums_updated_at ON galerie_albums;
CREATE TRIGGER update_albums_updated_at
    BEFORE UPDATE ON galerie_albums
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- 8. DONNÉES DE TEST
-- ============================================

INSERT INTO realisations (titre, description, categorie, date, lieu, budget, beneficiaires, statut, image)
VALUES 
  (
    'Construction du marché municipal',
    'Construction d''un nouveau marché moderne avec 50 étals pour dynamiser l''économie locale et améliorer les conditions de vente des commerçants.',
    'infrastructure',
    '2024',
    'Centre-ville',
    50000000,
    '5000 habitants',
    'termine',
    'https://images.unsplash.com/photo-1601933973783-43cf8a7d4c5f?w=800'
  ),
  (
    'Réhabilitation de l''école primaire',
    'Rénovation complète de l''école primaire avec construction de nouvelles salles de classe, installation de l''électricité et fourniture de mobilier scolaire.',
    'education',
    '2023',
    'Quartier Résidentiel',
    25000000,
    '800 élèves',
    'termine',
    'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800'
  ),
  (
    'Forage d''eau potable',
    'Installation d''un nouveau forage avec château d''eau pour améliorer l''accès à l''eau potable dans les quartiers périphériques.',
    'eau',
    '2024',
    'Quartier Nord',
    15000000,
    '3000 habitants',
    'en_cours',
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800'
  );

INSERT INTO galerie_albums (titre, description, date)
VALUES 
  ('Événements 2024', 'Photos des principaux événements et cérémonies de l''année 2024', '2024'),
  ('Infrastructure', 'Projets de construction et réhabilitation', '2023-2024'),
  ('Cérémonies officielles', 'Visites officielles et cérémonies protocolaires', '2024');

-- Insérer photos
DO $$
DECLARE
  album_evenements UUID;
  album_infrastructure UUID;
BEGIN
  SELECT id INTO album_evenements FROM galerie_albums WHERE titre = 'Événements 2024' LIMIT 1;
  SELECT id INTO album_infrastructure FROM galerie_albums WHERE titre = 'Infrastructure' LIMIT 1;
  
  INSERT INTO galerie_photos (album_id, url, legende, ordre)
  VALUES 
    (album_evenements, 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800', 'Inauguration du marché municipal', 1),
    (album_evenements, 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800', 'Fête de l''indépendance', 2),
    (album_evenements, 'https://images.unsplash.com/photo-1464047736614-af63643285bf?w=800', 'Journée de la jeunesse', 3),
    (album_infrastructure, 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800', 'Construction routes bitumées', 1),
    (album_infrastructure, 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800', 'Forage eau potable', 2);
END $$;

-- ============================================
-- 9. VÉRIFICATION FINALE
-- ============================================

SELECT 
  (SELECT COUNT(*) FROM realisations) as nb_realisations,
  (SELECT COUNT(*) FROM galerie_albums) as nb_albums,
  (SELECT COUNT(*) FROM galerie_photos) as nb_photos;
