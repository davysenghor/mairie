-- ============================================
-- DONNÉES DE DÉMONSTRATION
-- ============================================
-- Exécutez ce fichier APRÈS avoir exécuté supabase_admin_complete.sql
-- et APRÈS avoir créé votre agent admin
--
-- ⚠️ IMPORTANT : Remplacez 'VOTRE_UUID_ICI' par votre vrai UUID d'utilisateur
-- ============================================

-- 1. Créer quelques notifications de test
-- Remplacez VOTRE_UUID_ICI par votre ID utilisateur (voir Authentication > Users dans Supabase)

INSERT INTO notifications (user_id, type, title, message, link, read)
VALUES 
  -- Notifications non lues
  ('VOTRE_UUID_ICI'::UUID, 'demande', 'Nouvelle demande', 'Une nouvelle demande d''acte de naissance a été soumise par Amadou Diallo', '/admin/dashboard', false),
  ('VOTRE_UUID_ICI'::UUID, 'demande', 'Demande en attente', 'La demande de certificat de résidence de Fatou Sall nécessite votre attention', '/admin/dashboard', false),
  ('VOTRE_UUID_ICI'::UUID, 'actualite', 'Actualité publiée', 'L''actualité "Journée de salubrité communale" a été publiée avec succès', '/admin/actualites', false),
  
  -- Notifications lues
  ('VOTRE_UUID_ICI'::UUID, 'document', 'Document ajouté', 'Un nouveau document "Rapport annuel 2024" a été ajouté à la bibliothèque', '/admin/documents', true),
  ('VOTRE_UUID_ICI'::UUID, 'agenda', 'Événement créé', 'L''événement "Conseil municipal" a été ajouté au calendrier', '/admin/agenda', true),
  ('VOTRE_UUID_ICI'::UUID, 'system', 'Bienvenue', 'Bienvenue sur le nouveau dashboard administrateur de la Commune de Tanaff !', '/admin', true);

-- 2. Créer des préférences par défaut (si elles n'existent pas déjà)
-- Le trigger devrait normalement créer automatiquement les préférences,
-- mais au cas où :

INSERT INTO user_preferences (user_id, sound_notifications, email_notifications, dark_mode, language)
VALUES ('VOTRE_UUID_ICI'::UUID, true, true, false, 'fr')
ON CONFLICT (user_id) DO UPDATE 
SET 
  sound_notifications = EXCLUDED.sound_notifications,
  email_notifications = EXCLUDED.email_notifications,
  dark_mode = EXCLUDED.dark_mode,
  language = EXCLUDED.language;

-- ============================================
-- VÉRIFICATION
-- ============================================

-- Afficher toutes vos notifications
SELECT * FROM notifications WHERE user_id = 'VOTRE_UUID_ICI'::UUID ORDER BY created_at DESC;

-- Afficher vos préférences
SELECT * FROM user_preferences WHERE user_id = 'VOTRE_UUID_ICI'::UUID;

-- Afficher votre profil
SELECT * FROM agents WHERE id = 'VOTRE_UUID_ICI'::UUID;

-- ============================================
-- BONUS : TRIGGERS POUR NOTIFICATIONS AUTO
-- ============================================

-- Notification automatique lors d'une nouvelle demande
CREATE OR REPLACE FUNCTION notify_new_demande()
RETURNS TRIGGER AS $$
BEGIN
  -- Envoyer une notification à tous les administrateurs
  INSERT INTO notifications (user_id, type, title, message, link)
  SELECT 
    id,
    'demande',
    'Nouvelle demande',
    'Une nouvelle demande de ' || NEW.type_document || ' a été soumise par ' || NEW.nom_complet,
    '/admin/dashboard'
  FROM agents
  WHERE role = 'administrateur' OR role = 'admin';
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_notify_new_demande ON demandes;
CREATE TRIGGER trigger_notify_new_demande
  AFTER INSERT ON demandes
  FOR EACH ROW
  EXECUTE FUNCTION notify_new_demande();

-- Notification automatique lors d'une nouvelle actualité
CREATE OR REPLACE FUNCTION notify_new_actualite()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO notifications (user_id, type, title, message, link)
  SELECT 
    id,
    'actualite',
    'Actualité publiée',
    'L''actualité "' || NEW.titre || '" a été publiée',
    '/admin/actualites'
  FROM agents
  WHERE role = 'administrateur' OR role = 'admin';
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_notify_new_actualite ON actualites;
CREATE TRIGGER trigger_notify_new_actualite
  AFTER INSERT ON actualites
  FOR EACH ROW
  EXECUTE FUNCTION notify_new_actualite();

-- Notification automatique lors d'un nouveau document
CREATE OR REPLACE FUNCTION notify_new_document()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO notifications (user_id, type, title, message, link)
  SELECT 
    id,
    'document',
    'Document ajouté',
    'Le document "' || NEW.titre || '" a été ajouté',
    '/admin/documents'
  FROM agents
  WHERE role = 'administrateur' OR role = 'admin';
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_notify_new_document ON documents;
CREATE TRIGGER trigger_notify_new_document
  AFTER INSERT ON documents
  FOR EACH ROW
  EXECUTE FUNCTION notify_new_document();

-- Notification automatique lors d'un nouvel événement
CREATE OR REPLACE FUNCTION notify_new_event()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO notifications (user_id, type, title, message, link)
  SELECT 
    id,
    'agenda',
    'Événement créé',
    'L''événement "' || NEW.titre || '" a été ajouté au calendrier',
    '/admin/agenda'
  FROM agents
  WHERE role = 'administrateur' OR role = 'admin';
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_notify_new_event ON agenda;
CREATE TRIGGER trigger_notify_new_event
  AFTER INSERT ON agenda
  FOR EACH ROW
  EXECUTE FUNCTION notify_new_event();

-- ============================================
-- FONCTION UTILE : Supprimer les vieilles notifications
-- ============================================

-- Supprimer les notifications lues de plus de 30 jours
CREATE OR REPLACE FUNCTION cleanup_old_notifications()
RETURNS void AS $$
BEGIN
  DELETE FROM notifications
  WHERE read = true 
  AND created_at < NOW() - INTERVAL '30 days';
END;
$$ LANGUAGE plpgsql;

-- Pour exécuter le nettoyage :
-- SELECT cleanup_old_notifications();

-- ============================================
-- FONCTION UTILE : Marquer toutes les notifications comme lues
-- ============================================

CREATE OR REPLACE FUNCTION mark_all_read(p_user_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE notifications
  SET read = true
  WHERE user_id = p_user_id AND read = false;
END;
$$ LANGUAGE plpgsql;

-- Pour marquer toutes vos notifications comme lues :
-- SELECT mark_all_read('VOTRE_UUID_ICI'::UUID);
