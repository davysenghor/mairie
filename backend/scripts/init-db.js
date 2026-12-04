require('dotenv').config();
const mysql = require('mysql2/promise');

async function initDatabase() {
  let connection;
  
  try {
    // Connexion sans spécifier de base de données
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      port: process.env.DB_PORT || 3306
    });

    console.log('✅ Connecté à MySQL');

    // Créer la base de données si elle n'existe pas
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'mairie_tanaff'} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    console.log(`✅ Base de données '${process.env.DB_NAME}' créée ou déjà existante`);

    // Utiliser la base de données
    await connection.query(`USE ${process.env.DB_NAME || 'mairie_tanaff'}`);

    // Table: users (utilisateurs citoyens)
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nom_complet VARCHAR(255) NOT NULL,
        telephone VARCHAR(20) NOT NULL UNIQUE,
        email VARCHAR(255) NOT NULL UNIQUE,
        numero_cni VARCHAR(50),
        date_naissance DATE,
        lieu_naissance VARCHAR(255),
        adresse TEXT,
        quartier VARCHAR(100),
        password_hash VARCHAR(255),
        email_verifie BOOLEAN DEFAULT FALSE,
        telephone_verifie BOOLEAN DEFAULT FALSE,
        date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        derniere_connexion TIMESTAMP NULL,
        INDEX idx_telephone (telephone),
        INDEX idx_email (email)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('✅ Table users créée');

    // Table: demandes (demandes de documents)
    await connection.query(`
      CREATE TABLE IF NOT EXISTS demandes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        numero_suivi VARCHAR(20) NOT NULL UNIQUE,
        user_id INT,
        nom_complet VARCHAR(255) NOT NULL,
        telephone VARCHAR(20) NOT NULL,
        email VARCHAR(255) NOT NULL,
        type_document VARCHAR(50) NOT NULL,
        quartier VARCHAR(100),
        adresse TEXT,
        motif TEXT,
        statut ENUM('en_attente', 'en_traitement', 'pret', 'livre', 'annule') DEFAULT 'en_attente',
        date_demande TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        date_traitement TIMESTAMP NULL,
        date_livraison TIMESTAMP NULL,
        montant DECIMAL(10, 2) DEFAULT 0,
        paiement_statut ENUM('en_attente', 'paye', 'rembourse', 'gratuit') DEFAULT 'en_attente',
        mode_paiement ENUM('orange_money', 'wave', 'especes', 'gratuit') DEFAULT 'especes',
        transaction_id VARCHAR(255),
        mode_retrait ENUM('mairie', 'livraison') DEFAULT 'mairie',
        agent_id INT,
        notes_agent TEXT,
        pieces_jointes JSON,
        document_genere_path VARCHAR(255),
        qr_code VARCHAR(255),
        INDEX idx_numero_suivi (numero_suivi),
        INDEX idx_user_id (user_id),
        INDEX idx_statut (statut),
        INDEX idx_date_demande (date_demande),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('✅ Table demandes créée');

    // Table: agents (personnel de la mairie)
    await connection.query(`
      CREATE TABLE IF NOT EXISTS agents (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nom_complet VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        telephone VARCHAR(20),
        role ENUM('admin', 'agent_etat_civil', 'agent_urbanisme', 'agent_comptable') DEFAULT 'agent_etat_civil',
        password_hash VARCHAR(255) NOT NULL,
        actif BOOLEAN DEFAULT TRUE,
        date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        derniere_connexion TIMESTAMP NULL,
        INDEX idx_email (email),
        INDEX idx_role (role)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('✅ Table agents créée');

    // Table: paiements (historique des paiements)
    await connection.query(`
      CREATE TABLE IF NOT EXISTS paiements (
        id INT AUTO_INCREMENT PRIMARY KEY,
        demande_id INT NOT NULL,
        montant DECIMAL(10, 2) NOT NULL,
        mode_paiement VARCHAR(50) NOT NULL,
        transaction_id VARCHAR(255),
        statut ENUM('en_attente', 'succes', 'echec', 'rembourse') DEFAULT 'en_attente',
        reponse_api JSON,
        date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        date_confirmation TIMESTAMP NULL,
        INDEX idx_demande_id (demande_id),
        INDEX idx_transaction_id (transaction_id),
        FOREIGN KEY (demande_id) REFERENCES demandes(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('✅ Table paiements créée');

    // Table: notifications (SMS et emails envoyés)
    await connection.query(`
      CREATE TABLE IF NOT EXISTS notifications (
        id INT AUTO_INCREMENT PRIMARY KEY,
        demande_id INT,
        user_id INT,
        type ENUM('email', 'sms') NOT NULL,
        destinataire VARCHAR(255) NOT NULL,
        sujet VARCHAR(255),
        message TEXT NOT NULL,
        statut ENUM('en_attente', 'envoye', 'echec') DEFAULT 'en_attente',
        date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        date_envoi TIMESTAMP NULL,
        erreur TEXT,
        INDEX idx_demande_id (demande_id),
        INDEX idx_statut (statut),
        FOREIGN KEY (demande_id) REFERENCES demandes(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('✅ Table notifications créée');

    // Table: logs (historique des actions)
    await connection.query(`
      CREATE TABLE IF NOT EXISTS logs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT,
        agent_id INT,
        action VARCHAR(255) NOT NULL,
        entite VARCHAR(50),
        entite_id INT,
        details JSON,
        ip_address VARCHAR(45),
        user_agent TEXT,
        date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_user_id (user_id),
        INDEX idx_agent_id (agent_id),
        INDEX idx_date_creation (date_creation)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('✅ Table logs créée');

    // Créer un agent admin par défaut
    const bcrypt = require('bcryptjs');
    const adminPassword = await bcrypt.hash('admin123', 10);
    
    await connection.query(`
      INSERT IGNORE INTO agents (nom_complet, email, role, password_hash, telephone)
      VALUES ('Administrateur', 'admin@mairie-tanaff.sn', 'admin', ?, '+221339941015')
    `, [adminPassword]);
    console.log('✅ Agent administrateur créé (email: admin@mairie-tanaff.sn, mot de passe: admin123)');

    console.log('\n🎉 Base de données initialisée avec succès!');
    console.log('\n📝 Prochaines étapes:');
    console.log('1. Copiez .env.example vers .env');
    console.log('2. Configurez vos identifiants dans .env');
    console.log('3. Lancez le serveur: npm run dev');

  } catch (error) {
    console.error('❌ Erreur lors de l\'initialisation:', error);
    throw error;
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Exécuter l'initialisation
initDatabase()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
