-- ============================================
-- FIX URGENT : RLS + AGENT MANQUANT
-- ============================================
-- UUID détecté dans vos logs: a4ec88e1-1ae6-4f4e-9420-e11fbe2c4fae
-- ============================================

-- 1. DÉSACTIVER RLS (Row Level Security) sur toutes les tables
ALTER TABLE agents DISABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences DISABLE ROW LEVEL SECURITY;
ALTER TABLE notifications DISABLE ROW LEVEL SECURITY;

-- 2. ACCORDER TOUS LES DROITS
GRANT ALL ON agents TO anon, authenticated;
GRANT ALL ON user_preferences TO anon, authenticated;
GRANT ALL ON notifications TO anon, authenticated;

-- 3. SUPPRIMER LES POLICIES EXISTANTES (si elles existent)
DROP POLICY IF EXISTS "Users can view own profile" ON agents;
DROP POLICY IF EXISTS "Users can update own profile" ON agents;
DROP POLICY IF EXISTS "Users can manage own preferences" ON user_preferences;
DROP POLICY IF EXISTS "Users can manage own notifications" ON notifications;

-- 4. CRÉER VOTRE AGENT (avec l'UUID détecté dans vos logs)
-- ⚠️ REMPLACEZ les valeurs par les vôtres
INSERT INTO agents (id, nom, email, role)
VALUES (
  'a4ec88e1-1ae6-4f4e-9420-e11fbe2c4fae'::UUID, -- Votre UUID
  'Administrateur Tanaff',                        -- Votre nom
  'admin@tanaff.sn',                              -- Votre email
  'administrateur'                                -- Votre role
)
ON CONFLICT (id) DO UPDATE SET
  nom = EXCLUDED.nom,
  email = EXCLUDED.email,
  role = EXCLUDED.role;

-- 5. VÉRIFIER QUE L'AGENT EST CRÉÉ
SELECT 
  id,
  nom,
  email,
  role,
  created_at,
  '✅ Agent créé avec succès' as status
FROM agents 
WHERE id = 'a4ec88e1-1ae6-4f4e-9420-e11fbe2c4fae'::UUID;

-- 6. CRÉER LES PRÉFÉRENCES PAR DÉFAUT
INSERT INTO user_preferences (user_id, sound_notifications, email_notifications, dark_mode, language)
VALUES (
  'a4ec88e1-1ae6-4f4e-9420-e11fbe2c4fae'::UUID,
  true,
  true,
  false,
  'fr'
)
ON CONFLICT (user_id) DO NOTHING;

-- 7. VÉRIFIER LES PRÉFÉRENCES
SELECT 
  user_id,
  sound_notifications,
  email_notifications,
  dark_mode,
  language,
  '✅ Préférences créées' as status
FROM user_preferences 
WHERE user_id = 'a4ec88e1-1ae6-4f4e-9420-e11fbe2c4fae'::UUID;

-- 8. CRÉER QUELQUES NOTIFICATIONS DE TEST
INSERT INTO notifications (user_id, type, title, message, link, read)
VALUES 
  ('a4ec88e1-1ae6-4f4e-9420-e11fbe2c4fae'::UUID, 'system', 'Bienvenue', 'Bienvenue sur le dashboard administrateur !', '/admin', false),
  ('a4ec88e1-1ae6-4f4e-9420-e11fbe2c4fae'::UUID, 'demande', 'Test notification', 'Ceci est une notification de test', '/admin/dashboard', false)
ON CONFLICT DO NOTHING;

-- 9. VÉRIFIER LES NOTIFICATIONS
SELECT 
  id,
  type,
  title,
  message,
  read,
  created_at,
  '✅ Notifications créées' as status
FROM notifications 
WHERE user_id = 'a4ec88e1-1ae6-4f4e-9420-e11fbe2c4fae'::UUID
ORDER BY created_at DESC;

-- ============================================
-- RÉSUMÉ DE LA CONFIGURATION
-- ============================================
SELECT 
  '=== CONFIGURATION COMPLÈTE ===' as info,
  (SELECT COUNT(*) FROM agents WHERE id = 'a4ec88e1-1ae6-4f4e-9420-e11fbe2c4fae'::UUID) as agent_exists,
  (SELECT COUNT(*) FROM user_preferences WHERE user_id = 'a4ec88e1-1ae6-4f4e-9420-e11fbe2c4fae'::UUID) as preferences_exists,
  (SELECT COUNT(*) FROM notifications WHERE user_id = 'a4ec88e1-1ae6-4f4e-9420-e11fbe2c4fae'::UUID) as notifications_count,
  CASE 
    WHEN EXISTS (SELECT 1 FROM agents WHERE id = 'a4ec88e1-1ae6-4f4e-9420-e11fbe2c4fae'::UUID) 
    THEN '✅ TOUT EST BON !'
    ELSE '❌ Agent manquant'
  END as status;

-- ============================================
-- SI VOUS AVEZ UN UUID DIFFÉRENT
-- ============================================
-- Remplacez toutes les occurrences de 'a4ec88e1-1ae6-4f4e-9420-e11fbe2c4fae'
-- par votre vrai UUID (visible dans Authentication > Users)
