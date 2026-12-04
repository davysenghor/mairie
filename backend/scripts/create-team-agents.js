require('dotenv').config();
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

const TEAM_AGENTS = [
  {
    nom_complet: 'Product Manager PRD',
    email: 'prd@mairie-tanaff.sn',
    telephone: '+221771111111',
    role: 'PRD',
    password: 'prd2024',
    description: 'Product Requirements Document - Spécifications produit'
  },
  {
    nom_complet: 'App Flow Designer',
    email: 'appflow@mairie-tanaff.sn',
    telephone: '+221772222222',
    role: 'APP_FLOW',
    password: 'appflow2024',
    description: 'Application Flow - Architecture et flux applicatifs'
  },
  {
    nom_complet: 'UX/UI Designer',
    email: 'uxui@mairie-tanaff.sn',
    telephone: '+221773333333',
    role: 'UX_UI_DESIGN',
    password: 'uxui2024',
    description: 'UX/UI Design - Expérience et interface utilisateur'
  },
  {
    nom_complet: 'Backend Architect',
    email: 'backend@mairie-tanaff.sn',
    telephone: '+221774444444',
    role: 'BACKEND_SCHEMA_TRD',
    password: 'backend2024',
    description: 'Backend Schema + TRD - Architecture backend et documents techniques'
  },
  {
    nom_complet: 'Implementation Planner',
    email: 'implementation@mairie-tanaff.sn',
    telephone: '+221775555555',
    role: 'IMPLEMENTATION_PLAN',
    password: 'implementation2024',
    description: 'Implementation Plan - Planification de la mise en œuvre'
  },
  {
    nom_complet: 'Dev & Testing Lead',
    email: 'devtest@mairie-tanaff.sn',
    telephone: '+221776666666',
    role: 'DEVELOPMENT_TESTING',
    password: 'devtest2024',
    description: 'Development & Testing - Développement et tests'
  }
];

async function createTeamAgents() {
  let connection;
  
  try {
    console.log('\n🚀 Création de l\'équipe de développement\n');

    // Connexion à la base de données
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      port: process.env.DB_PORT || 3306,
      database: process.env.DB_NAME || 'mairie_tanaff'
    });

    console.log('✅ Connecté à la base de données\n');

    // Modifier la colonne role pour accepter les nouveaux rôles
    await connection.query(`
      ALTER TABLE agents MODIFY role VARCHAR(100) NOT NULL
    `);
    console.log('✅ Table agents mise à jour\n');

    let created = 0;
    let skipped = 0;

    for (const agent of TEAM_AGENTS) {
      // Vérifier si l'email existe déjà
      const [existing] = await connection.query(
        'SELECT id FROM agents WHERE email = ?',
        [agent.email]
      );

      if (existing.length > 0) {
        console.log(`⏭️  ${agent.nom_complet} (${agent.email}) - Existe déjà`);
        skipped++;
        continue;
      }

      // Hasher le mot de passe
      const password_hash = await bcrypt.hash(agent.password, 10);

      // Insérer l'agent
      await connection.query(
        `INSERT INTO agents (nom_complet, email, telephone, role, password_hash, actif)
         VALUES (?, ?, ?, ?, ?, TRUE)`,
        [agent.nom_complet, agent.email, agent.telephone, agent.role, password_hash]
      );

      console.log(`✅ ${agent.nom_complet}`);
      console.log(`   Email: ${agent.email}`);
      console.log(`   Password: ${agent.password}`);
      console.log(`   Rôle: ${agent.role}`);
      console.log(`   Description: ${agent.description}`);
      console.log('');
      
      created++;
    }

    console.log('─'.repeat(80));
    console.log(`\n🎉 Résumé :`);
    console.log(`   ✅ ${created} agent(s) créé(s)`);
    console.log(`   ⏭️  ${skipped} agent(s) existant(s)`);
    console.log(`\n🔗 URL de connexion : http://localhost:5173/agent/login\n`);

  } catch (error) {
    console.error('\n❌ Erreur :', error.message);
    if (error.code === 'ER_BAD_FIELD_ERROR') {
      console.log('\n💡 Conseil : La colonne "role" doit être modifiée pour accepter des valeurs personnalisées.');
    }
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Exécuter
createTeamAgents();
