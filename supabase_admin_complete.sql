-- ============================================
-- STRUCTURE COMPLÈTE POUR ADMIN DASHBOARD
-- ============================================

-- 1. Table pour les agents/utilisateurs
CREATE TABLE IF NOT EXISTS agents (
  id UUID PRIMARY KEY DEFAULT auth.uid(),
  nom TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  telephone TEXT,
  role TEXT DEFAULT 'agent',
  photo_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Table pour les préférences utilisateur
CREATE TABLE IF NOT EXISTS user_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES agents(id) ON DELETE CASCADE,
  sound_notifications BOOLEAN DEFAULT true,
  email_notifications BOOLEAN DEFAULT true,
  dark_mode BOOLEAN DEFAULT false,
  language TEXT DEFAULT 'fr',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id)
);

-- 3. Table pour les notifications
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES agents(id) ON DELETE CASCADE,
  type TEXT NOT NULL, -- 'demande', 'actualite', 'document', 'system'
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  link TEXT,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Index pour optimiser les requêtes
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_read ON notifications(read);
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON notifications(created_at DESC);

-- 5. Désactiver RLS (ou configurer selon vos besoins)
ALTER TABLE agents DISABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences DISABLE ROW LEVEL SECURITY;
ALTER TABLE notifications DISABLE ROW LEVEL SECURITY;

-- 6. Accorder les permissions
GRANT ALL ON agents TO anon, authenticated;
GRANT ALL ON user_preferences TO anon, authenticated;
GRANT ALL ON notifications TO anon, authenticated;

-- 7. Fonction pour créer automatiquement les préférences par défaut
CREATE OR REPLACE FUNCTION create_default_preferences()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO user_preferences (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 8. Trigger pour créer les préférences automatiquement
DROP TRIGGER IF EXISTS trigger_create_preferences ON agents;
CREATE TRIGGER trigger_create_preferences
  AFTER INSERT ON agents
  FOR EACH ROW
  EXECUTE FUNCTION create_default_preferences();

-- 9. Fonction pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 10. Triggers pour updated_at
DROP TRIGGER IF EXISTS trigger_agents_updated_at ON agents;
CREATE TRIGGER trigger_agents_updated_at
  BEFORE UPDATE ON agents
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

DROP TRIGGER IF EXISTS trigger_preferences_updated_at ON user_preferences;
CREATE TRIGGER trigger_preferences_updated_at
  BEFORE UPDATE ON user_preferences
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- 11. Créer l'agent admin par défaut (si vous utilisez Supabase Auth)
-- Remplacez 'VOTRE_USER_ID' par votre vrai ID d'utilisateur Supabase
-- Vous pouvez le trouver dans Supabase Dashboard > Authentication > Users
-- INSERT INTO agents (id, nom, email, role)
-- VALUES (
--   'VOTRE_USER_ID'::UUID,
--   'Administrateur',
--   'admin@tanaff.sn',
--   'administrateur'
-- )
-- ON CONFLICT (id) DO NOTHING;

-- 12. Créer quelques notifications de test (optionnel)
-- INSERT INTO notifications (user_id, type, title, message, link)
-- VALUES 
--   ('VOTRE_USER_ID'::UUID, 'demande', 'Nouvelle demande', 'Une nouvelle demande d\'acte de naissance a été soumise', '/admin/demandes'),
--   ('VOTRE_USER_ID'::UUID, 'actualite', 'Actualité publiée', 'L\'actualité "Journée de salubrité" a été publiée', '/admin/actualites'),
--   ('VOTRE_USER_ID'::UUID, 'document', 'Document ajouté', 'Un nouveau document a été ajouté à la bibliothèque', '/admin/documents');
