require('dotenv').config();
const mysql = require('mysql2/promise');

async function listAgents() {
  let connection;
  
  try {
    // Connexion à la base de données
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      port: process.env.DB_PORT || 3306,
      database: process.env.DB_NAME || 'mairie_tanaff'
    });

    console.log('✅ Connecté à la base de données\n');

    // Récupérer tous les agents
    const [agents] = await connection.query(`
      SELECT 
        id, nom_complet, email, telephone, role, actif, 
        DATE_FORMAT(date_creation, '%d/%m/%Y %H:%i') as date_creation,
        DATE_FORMAT(derniere_connexion, '%d/%m/%Y %H:%i') as derniere_connexion
      FROM agents
      ORDER BY date_creation DESC
    `);

    console.log('👥 LISTE DES AGENTS\n');
    console.log('─'.repeat(100));

    if (agents.length === 0) {
      console.log('Aucun agent trouvé.');
    } else {
      agents.forEach((agent, index) => {
        console.log(`\n${index + 1}. ${agent.nom_complet}`);
        console.log(`   ID: ${agent.id}`);
        console.log(`   Email: ${agent.email}`);
        console.log(`   Téléphone: ${agent.telephone || 'Non renseigné'}`);
        console.log(`   Rôle: ${agent.role}`);
        console.log(`   Statut: ${agent.actif ? '✅ Actif' : '❌ Désactivé'}`);
        console.log(`   Créé le: ${agent.date_creation}`);
        console.log(`   Dernière connexion: ${agent.derniere_connexion || 'Jamais'}`);
      });
      
      console.log('\n' + '─'.repeat(100));
      console.log(`\nTotal : ${agents.length} agent(s)\n`);
    }

  } catch (error) {
    console.error('❌ Erreur :', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Exécuter
listAgents();
