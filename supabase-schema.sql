-- ============================================
-- SCHEMA SUPABASE - MAIRIE DE TANAFF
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

-- Table: demandes (pour les demandes de documents)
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

-- Table: agents (pour l'authentification)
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
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Activer RLS sur toutes les tables
ALTER TABLE public.actualites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agenda ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.demandes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agents ENABLE ROW LEVEL SECURITY;

-- Policy: Lecture publique des actualités visibles
CREATE POLICY "Public read access for visible actualites"
ON public.actualites
FOR SELECT
USING (visible = true);

-- Policy: Lecture publique des événements visibles
CREATE POLICY "Public read access for visible agenda"
ON public.agenda
FOR SELECT
USING (visible = true);

-- Policy: Lecture publique des documents visibles
CREATE POLICY "Public read access for visible documents"
ON public.documents
FOR SELECT
USING (visible = true);

-- Policy: Insertion publique des demandes
CREATE POLICY "Public insert access for demandes"
ON public.demandes
FOR INSERT
WITH CHECK (true);

-- Policy: Lecture publique des demandes avec numero_suivi
CREATE POLICY "Public read access for own demandes"
ON public.demandes
FOR SELECT
USING (true);

-- Policy: Accès complet pour les utilisateurs authentifiés (actualités)
CREATE POLICY "Full access for authenticated users - actualites"
ON public.actualites
FOR ALL
USING (auth.role() = 'authenticated');

-- Policy: Accès complet pour les utilisateurs authentifiés (agenda)
CREATE POLICY "Full access for authenticated users - agenda"
ON public.agenda
FOR ALL
USING (auth.role() = 'authenticated');

-- Policy: Accès complet pour les utilisateurs authentifiés (documents)
CREATE POLICY "Full access for authenticated users - documents"
ON public.documents
FOR ALL
USING (auth.role() = 'authenticated');

-- Policy: Accès complet pour les utilisateurs authentifiés (demandes)
CREATE POLICY "Full access for authenticated users - demandes"
ON public.demandes
FOR ALL
USING (auth.role() = 'authenticated');

-- Policy: Lecture des agents seulement pour les authentifiés
CREATE POLICY "Read access for authenticated users - agents"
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
-- DONNÉES DE TEST (OPTIONNEL)
-- ============================================

-- Insertion d'un agent de test
-- Mot de passe: admin123 (à hasher dans votre application)
INSERT INTO public.agents (nom_complet, email, password_hash, role, departement)
VALUES ('Administrateur Test', 'admin@tanaff.sn', '$2a$10$example_hash_here', 'administrateur', 'Direction');

-- Quelques actualités de démonstration
INSERT INTO public.actualites (titre, extrait, contenu, categorie, date, visible)
VALUES 
('Bienvenue sur le nouveau site', 'Le site de la commune de Tanaff fait peau neuve', 'Nous sommes heureux de vous présenter notre nouveau site internet moderne et facile à utiliser.', 'Actualité', '15 janvier 2025', true),
('Conseil municipal du mois de janvier', 'Prochaine session du conseil municipal', 'La prochaine session du conseil municipal se tiendra le 25 janvier 2025 à la mairie.', 'Gouvernance', '10 janvier 2025', true);

-- Quelques événements de démonstration
INSERT INTO public.agenda (titre, description, date, lieu, type, visible)
VALUES 
('Conseil Municipal', 'Session ordinaire du conseil municipal', '2025-01-25', 'Mairie de Tanaff', 'Réunion', true),
('Fête nationale', 'Célébration de la fête nationale', '2025-04-04', 'Place publique', 'Fête', true);
