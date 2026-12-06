const nodemailer = require('nodemailer');
const { query } = require('../config/database');

/**
 * Configuration du transporteur d'email
 */
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: process.env.EMAIL_PORT || 587,
  secure: false, // true pour 465, false pour les autres ports
  connectionTimeout: 5000,
  greetingTimeout: 5000,
  socketTimeout: 10000,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

/**
 * Envoyer un email
 */
exports.envoyerEmail = async ({ to, subject, text, html }) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
    console.log(`📧 Email non configuré (ignoré) vers ${to}: ${subject}`);
    return { success: false, skipped: true };
  }
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'Mairie de Tanaff <noreply@mairie-tanaff.sn>',
      to,
      subject,
      text,
      html
    });

    // Enregistrer dans la table notifications
    await query(`
      INSERT INTO notifications (type, destinataire, sujet, message, statut, date_envoi)
      VALUES (?, ?, ?, ?, ?, NOW())
    `, ['email', to, subject, html || text, 'envoye']);

    console.log('✅ Email envoyé:', info.messageId);
    return { success: true, messageId: info.messageId };

  } catch (error) {
    console.error('❌ Erreur envoi email:', error);
    
    // Enregistrer l'échec
    await query(`
      INSERT INTO notifications (type, destinataire, sujet, message, statut, erreur)
      VALUES (?, ?, ?, ?, ?, ?)
    `, ['email', to, subject, html || text, 'echec', error.message]);

    throw error;
  }
};

/**
 * Envoyer un SMS
 * Note: À adapter selon le fournisseur SMS (Twilio, InfoBip, etc.)
 */
exports.envoyerSMS = async ({ to, message }) => {
  try {
    // Pour le développement, on simule l'envoi
    if (process.env.NODE_ENV === 'development') {
      console.log(`📱 SMS simulé vers ${to}: ${message}`);
      
      await query(`
        INSERT INTO notifications (type, destinataire, message, statut, date_envoi)
        VALUES (?, ?, ?, ?, NOW())
      `, ['sms', to, message, 'envoye']);
      
      return { success: true, simulated: true };
    }

    // En production, utiliser un service SMS réel
    // Exemple avec Twilio:
    /*
    const accountSid = process.env.SMS_ACCOUNT_SID;
    const authToken = process.env.SMS_AUTH_TOKEN;
    const client = require('twilio')(accountSid, authToken);

    const sms = await client.messages.create({
      body: message,
      from: process.env.SMS_FROM,
      to: to
    });

    await query(`
      INSERT INTO notifications (type, destinataire, message, statut, date_envoi)
      VALUES (?, ?, ?, ?, NOW())
    `, ['sms', to, message, 'envoye']);

    return { success: true, sid: sms.sid };
    */

    // Pour l'instant, retourner succès simulé
    return { success: true, simulated: true };

  } catch (error) {
    console.error('❌ Erreur envoi SMS:', error);
    
    await query(`
      INSERT INTO notifications (type, destinataire, message, statut, erreur)
      VALUES (?, ?, ?, ?, ?)
    `, ['sms', to, message, 'echec', error.message]);

    throw error;
  }
};

/**
 * Envoyer une notification de demande prête
 */
exports.notifierDocumentPret = async (demande) => {
  try {
    // Email
    await exports.envoyerEmail({
      to: demande.email,
      subject: `Document prêt - ${demande.numero_suivi}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #00853D; padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0;">Mairie de Tanaff</h1>
          </div>
          <div style="padding: 30px; background: #f9f9f9;">
            <h2 style="color: #333;">Bonjour ${demande.nom_complet},</h2>
            <p style="font-size: 16px; line-height: 1.6;">
              Nous sommes heureux de vous informer que votre <strong>${demande.type_document}</strong> 
              est maintenant prêt et disponible au retrait.
            </p>
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Numéro de suivi :</strong></p>
              <p style="font-size: 28px; color: #00853D; font-weight: bold; margin: 10px 0;">${demande.numero_suivi}</p>
            </div>
            <div style="background: #fff3cd; padding: 15px; border-radius: 8px; border-left: 4px solid #ffc107;">
              <h3 style="margin-top: 0; color: #856404;">Informations de retrait</h3>
              <p><strong>Adresse :</strong> Hôtel de Ville, Quartier Mansacounda, Tanaff</p>
              <p><strong>Horaires :</strong></p>
              <ul style="margin: 5px 0;">
                <li>Lundi - Vendredi : 08h00 - 13h00 / 15h00 - 17h00</li>
                <li>Samedi : Fermé (jour non ouvrable)</li>
                <li>Dimanche : Fermé</li>
              </ul>
              <p><strong>Documents à apporter :</strong></p>
              <ul style="margin: 5px 0;">
                <li>Votre numéro de suivi</li>
                <li>Une pièce d'identité valide</li>
              </ul>
            </div>
            <p style="margin-top: 30px; font-size: 14px; color: #666;">
              Si vous avez des questions, n'hésitez pas à nous contacter au +221 33 994 10 15.
            </p>
          </div>
          <div style="background: #333; padding: 20px; text-align: center; color: white; font-size: 12px;">
            <p>Mairie de Tanaff - Région de Sédhiou, Sénégal</p>
            <p>© ${new Date().getFullYear()} Tous droits réservés</p>
          </div>
        </div>
      `
    });

    // SMS
    await exports.envoyerSMS({
      to: demande.telephone,
      message: `Mairie Tanaff: Votre ${demande.type_document} (${demande.numero_suivi}) est PRÊT. Venez le retirer à la mairie. Horaires: Lun-Ven 08h00-13h00 / 15h00-17h00, Sam fermé. Info: +221 33 994 10 15`
    });

    return { success: true };
  } catch (error) {
    console.error('Erreur notification:', error);
    throw error;
  }
};
