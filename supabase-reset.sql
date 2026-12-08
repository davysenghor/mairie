-- ============================================
-- NETTOYAGE COMPLET - À EXÉCUTER EN PREMIER
-- ============================================

-- Supprimer les policies existantes
DROP POLICY IF EXISTS "Public read access for visible actualites" ON public.actualites;
DROP POLICY IF EXISTS "Public read access for visible agenda" ON public.agenda;
DROP POLICY IF EXISTS "Public read access for visible documents" ON public.documents;
DROP POLICY IF EXISTS "Public insert access for demandes" ON public.demandes;
DROP POLICY IF EXISTS "Public read access for own demandes" ON public.demandes;
DROP POLICY IF EXISTS "Full access for authenticated users - actualites" ON public.actualites;
DROP POLICY IF EXISTS "Full access for authenticated users - agenda" ON public.agenda;
DROP POLICY IF EXISTS "Full access for authenticated users - documents" ON public.documents;
DROP POLICY IF EXISTS "Full access for authenticated users - demandes" ON public.demandes;
DROP POLICY IF EXISTS "Read access for authenticated users - agents" ON public.agents;
DROP POLICY IF EXISTS "Lecture publique actualites visibles" ON public.actualites;
DROP POLICY IF EXISTS "Lecture publique agenda visibles" ON public.agenda;
DROP POLICY IF EXISTS "Lecture publique documents visibles" ON public.documents;

-- Supprimer les tables existantes
DROP TABLE IF EXISTS public.actualites CASCADE;
DROP TABLE IF EXISTS public.agenda CASCADE;
DROP TABLE IF EXISTS public.documents CASCADE;
DROP TABLE IF EXISTS public.demandes CASCADE;
DROP TABLE IF EXISTS public.agents CASCADE;

-- ============================================
-- CRÉATION DES TABLES
-- ============================================

-- Table: actualites
CREATE TABLE public.actualites (
    id BIGSERIAL PRIMARY KEY,
    titre TEXT NOT NULL,
    extrait TEXT NOT NULL,
    contenu TEXT NOT NULL,
    categorie TEXT NOT NULL,
    image TEXT,
    date TEXT NOT NULL,
    visible BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Table: agenda
CREATE TABLE public.agenda (
    id BIGSERIAL PRIMARY KEY,
    titre TEXT NOT NULL,
    description TEXT,
    date TEXT NOT NULL,
    heure TEXT,
    lieu TEXT NOT NULL,
    type TEXT NOT NULL,
    image TEXT,
    visible BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Table: documents
CREATE TABLE public.documents (
    id BIGSERIAL PRIMARY KEY,
    titre TEXT NOT NULL,
    description TEXT,
    categorie TEXT NOT NULL,
    fichier TEXT NOT NULL,
    fichierNom TEXT NOT NULL,
    dateAjout TEXT NOT NULL,
    visible BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Table: demandes
CREATE TABLE public.demandes (
    id BIGSERIAL PRIMARY KEY,
    numero_suivi TEXT UNIQUE NOT NULL,
    type_document TEXT NOT NULL,
    nom_complet TEXT NOT NULL,
    telephone TEXT NOT NULL,
    email TEXT,
    adresse TEXT,
    quartier TEXT NOT NULL,
    motif TEXT,
    type_demandeur TEXT,
    numero_registre TEXT,
    annee_registre TEXT,
    pieces_jointes JSONB,
    statut TEXT DEFAULT 'en_attente',
    paiement_statut TEXT DEFAULT 'en_attente',
    montant INTEGER DEFAULT 0,
    date_demande TIMESTAMPTZ DEFAULT now(),
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Table: agents
CREATE TABLE public.agents (
    id BIGSERIAL PRIMARY KEY,
    nom_complet TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT DEFAULT 'agent',
    telephone TEXT,
    departement TEXT,
    actif BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Activer RLS
ALTER TABLE public.actualites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agenda ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.demandes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agents ENABLE ROW LEVEL SECURITY;

-- Policies: Lecture publique pour les éléments visibles
CREATE POLICY "public_read_actualites"
ON public.actualites
FOR SELECT
USING (visible = true);

CREATE POLICY "public_read_agenda"
ON public.agenda
FOR SELECT
USING (visible = true);

CREATE POLICY "public_read_documents"
ON public.documents
FOR SELECT
USING (visible = true);

-- Policies: Insertion publique des demandes
CREATE POLICY "public_insert_demandes"
ON public.demandes
FOR INSERT
WITH CHECK (true);

CREATE POLICY "public_read_demandes"
ON public.demandes
FOR SELECT
USING (true);

-- Policies: Accès complet pour authentifiés
CREATE POLICY "auth_full_actualites"
ON public.actualites
FOR ALL
USING (auth.role() = 'authenticated');

CREATE POLICY "auth_full_agenda"
ON public.agenda
FOR ALL
USING (auth.role() = 'authenticated');

CREATE POLICY "auth_full_documents"
ON public.documents
FOR ALL
USING (auth.role() = 'authenticated');

CREATE POLICY "auth_full_demandes"
ON public.demandes
FOR ALL
USING (auth.role() = 'authenticated');

CREATE POLICY "auth_read_agents"
ON public.agents
FOR SELECT
USING (auth.role() = 'authenticated');

-- ============================================
-- INDEX POUR PERFORMANCE
-- ============================================

CREATE INDEX idx_actualites_visible ON public.actualites(visible);
CREATE INDEX idx_actualites_date ON public.actualites(date);
CREATE INDEX idx_agenda_visible ON public.agenda(visible);
CREATE INDEX idx_agenda_date ON public.agenda(date);
CREATE INDEX idx_documents_visible ON public.documents(visible);
CREATE INDEX idx_demandes_numero_suivi ON public.demandes(numero_suivi);
CREATE INDEX idx_demandes_statut ON public.demandes(statut);
CREATE INDEX idx_agents_email ON public.agents(email);

-- ============================================
-- DONNÉES DE DÉMO
-- ============================================

-- Agent admin de test (mot de passe à configurer dans votre app)
INSERT INTO public.agents (nom_complet, email, password_hash, role, departement)
VALUES ('Administrateur', 'admin@tanaff.sn', 'hash_temporaire', 'administrateur', 'Direction');

-- Actualités de démo
INSERT INTO public.actualites (titre, extrait, contenu, categorie, date, visible)
VALUES 
('Bienvenue sur le nouveau site', 'Le site de la commune de Tanaff fait peau neuve avec une interface moderne', 'Nous sommes heureux de vous présenter notre nouveau site internet moderne, intuitif et facile à utiliser. Vous y trouverez toutes les informations sur la vie de la commune.', 'Actualité', '15 janvier 2025', true),
('Conseil municipal - Janvier 2025', 'Session du conseil municipal', 'La prochaine session du conseil municipal se tiendra le 25 janvier 2025 à 15h00 à la mairie. Ordre du jour disponible en mairie.', 'Gouvernance', '10 janvier 2025', true);

-- Événements de démo
INSERT INTO public.agenda (titre, description, date, heure, lieu, type, visible)
VALUES 
('Conseil Municipal', 'Session ordinaire du conseil municipal', '2025-01-25', '15:00', 'Mairie de Tanaff', 'Réunion', true),
('Fête nationale', 'Célébration de la fête nationale du Sénégal', '2025-04-04', '10:00', 'Place publique', 'Fête', true);
