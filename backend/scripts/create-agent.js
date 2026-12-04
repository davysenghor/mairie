require('dotenv').config();
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function createAgent() {
  let connection;
  
  try {
    console.log('\n🔧 Création d\'un nouvel agent\n');

    // Connexion à la base de données
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      port: process.env.DB_PORT || 3306,
      database: process.env.DB_NAME || 'mairie_tanaff'
    });

    console.log('✅ Connecté à la base de données\n');

    // Demander les informations de l'agent
    const nom_complet = await question('Nom complet de l\'agent : ');
    const email = await question('Email : ');
    const telephone = await question('Téléphone (optionnel) : ');
    const password = await question('Mot de passe : ');
    
    console.log('\nRôles disponibles :');
    console.log('1. admin - Administrateur (accès complet)');
    console.log('2. agent_etat_civil - Agent d\'état civil');
    console.log('3. agent_urbanisme - Agent urbanisme');
    console.log('4. agent_comptable - Agent comptable');
    
    const roleChoice = await question('\nChoisissez le rôle (1-4) : ');
    
    const roles = {
      '1': 'admin',
      '2': 'agent_etat_civil',
      '3': 'agent_urbanisme',
      '4': 'agent_comptable'
    };
    
    const role = roles[roleChoice] || 'agent_etat_civil';

    // Vérifier si l'email existe déjà
    const [existing] = await connection.query(
      'SELECT id FROM agents WHERE email = ?',
      [email]
    );

    if (existing.length > 0) {
      console.log('\n❌ Erreur : Un agent avec cet email existe déjà !');
      process.exit(1);
    }

    // Hasher le mot de passe
    const password_hash = await bcrypt.hash(password, 10);

    // Insérer l'agent
    await connection.query(
      `INSERT INTO agents (nom_complet, email, telephone, role, password_hash, actif)
       VALUES (?, ?, ?, ?, ?, TRUE)`,
      [nom_complet, email, telephone || null, role, password_hash]
    );

    console.log('\n✅ Agent créé avec succès !');
    console.log('\n📋 Informations de connexion :');
    console.log(`   Email : ${email}`);
    console.log(`   Mot de passe : ${password}`);
    console.log(`   Rôle : ${role}`);
    console.log('\n🔗 URL de connexion : http://localhost:5173/agent/login\n');

  } catch (error) {
    console.error('\n❌ Erreur :', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
    rl.close();
  }
}

// Exécuter
createAgent();
