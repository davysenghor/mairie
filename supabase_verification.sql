-- ============================================
-- SCRIPT DE VÉRIFICATION SUPABASE
-- ============================================
-- Exécutez ce script pour vérifier que tout est bien configuré
-- ============================================

-- 1. Vérifier que les tables existent
SELECT 
  'Tables créées' as check_name,
  CASE 
    WHEN EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'agents')
     AND EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'user_preferences')
     AND EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'notifications')
    THEN '✅ OK'
    ELSE '❌ ERREUR - Tables manquantes'
  END as status;

-- 2. Vérifier que les index existent
SELECT 
  'Index créés' as check_name,
  CASE 
    WHEN EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_notifications_user_id')
     AND EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_notifications_read')
     AND EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_notifications_created_at')
    THEN '✅ OK'
    ELSE '❌ ERREUR - Index manquants'
  END as status;

-- 3. Vérifier que les triggers existent
SELECT 
  'Triggers créés' as check_name,
  CASE 
    WHEN EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'trigger_create_preferences')
     AND EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'trigger_agents_updated_at')
     AND EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'trigger_preferences_updated_at')
    THEN '✅ OK'
    ELSE '❌ WARNING - Certains triggers manquent (optionnels)'
  END as status;

-- 4. Compter les agents
SELECT 
  'Agents' as table_name,
  COUNT(*) as count,
  CASE 
    WHEN COUNT(*) > 0 THEN '✅ OK'
    ELSE '⚠️ Aucun agent - Créez votre agent admin'
  END as status
FROM agents;

-- 5. Compter les préférences
SELECT 
  'Préférences' as table_name,
  COUNT(*) as count,
  CASE 
    WHEN COUNT(*) > 0 THEN '✅ OK'
    ELSE '⚠️ Aucune préférence - Se créera automatiquement'
  END as status
FROM user_preferences;

-- 6. Compter les notifications
SELECT 
  'Notifications' as table_name,
  COUNT(*) as count,
  CASE 
    WHEN COUNT(*) > 0 THEN '✅ OK'
    ELSE '💡 Aucune notification - Ajoutez des données de test'
  END as status
FROM notifications;

-- 7. Vérifier RLS (Row Level Security)
SELECT 
  'RLS Status' as check_name,
  tablename,
  CASE 
    WHEN rowsecurity = false THEN '✅ Désactivé (mode développement)'
    ELSE '⚠️ Activé (mode production)'
  END as status
FROM pg_tables 
WHERE schemaname = 'public' 
  AND tablename IN ('agents', 'user_preferences', 'notifications');

-- 8. Liste des agents existants
SELECT 
  id,
  nom,
  email,
  role,
  CASE 
    WHEN photo_url IS NOT NULL THEN '✅ Avec photo'
    ELSE '⚠️ Sans photo'
  END as photo_status,
  created_at
FROM agents
ORDER BY created_at DESC;

-- 9. Notifications récentes
SELECT 
  n.id,
  n.type,
  n.title,
  n.message,
  CASE 
    WHEN n.read THEN '✅ Lu'
    ELSE '🔵 Non lu'
  END as read_status,
  a.nom as agent_name,
  n.created_at
FROM notifications n
JOIN agents a ON a.id = n.user_id
ORDER BY n.created_at DESC
LIMIT 10;

-- 10. Préférences des utilisateurs
SELECT 
  a.nom as agent_name,
  p.sound_notifications,
  p.email_notifications,
  p.dark_mode,
  p.language,
  p.updated_at
FROM user_preferences p
JOIN agents a ON a.id = p.user_id;

-- ============================================
-- RÉSUMÉ
-- ============================================
SELECT 
  '=== RÉSUMÉ CONFIGURATION ===' as info,
  (SELECT COUNT(*) FROM agents) as total_agents,
  (SELECT COUNT(*) FROM user_preferences) as total_preferences,
  (SELECT COUNT(*) FROM notifications) as total_notifications,
  (SELECT COUNT(*) FROM notifications WHERE read = false) as notifications_non_lues,
  CASE 
    WHEN EXISTS (SELECT 1 FROM agents) THEN '✅ Configuration OK'
    ELSE '❌ Créez votre agent admin'
  END as status_global;

-- ============================================
-- COMMANDES UTILES
-- ============================================
-- Pour créer votre agent admin :
-- INSERT INTO agents (id, nom, email, role)
-- VALUES ('VOTRE_UUID'::UUID, 'Votre Nom', 'admin@tanaff.sn', 'administrateur');

-- Pour créer une notification de test :
-- INSERT INTO notifications (user_id, type, title, message, link)
-- VALUES ('VOTRE_UUID'::UUID, 'system', 'Test', 'Notification de test', '/admin');

-- Pour supprimer toutes les notifications :
-- DELETE FROM notifications;

-- Pour réinitialiser les préférences :
-- DELETE FROM user_preferences;

-- Pour voir les permissions :
-- SELECT grantee, privilege_type FROM information_schema.role_table_grants 
-- WHERE table_name IN ('agents', 'user_preferences', 'notifications');
