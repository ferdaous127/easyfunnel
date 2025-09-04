// lib/email-service.ts
import nodemailer from 'nodemailer';

// Configuration du transporteur email
const createTransporter = () => {
  return nodemailer.createTransport({
    // Option 1: Gmail (recommandé pour débuter)
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER, // votre email Gmail
      pass: process.env.EMAIL_PASSWORD // mot de passe d'application Gmail
    }
    
    // Option 2: SMTP personnalisé (pour autres fournisseurs)
    // host: process.env.SMTP_HOST,
    // port: parseInt(process.env.SMTP_PORT || '587'),
    // secure: false, // true pour port 465, false pour autres ports
    // auth: {
    //   user: process.env.SMTP_USER,
    //   pass: process.env.SMTP_PASSWORD
    // }
  });
};

// Fonction pour envoyer un email individuel
export const sendEmail = async (
  to: string,
  subject: string,
  htmlContent: string,
  fromName: string = 'EasyFunnel'
) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: `"${fromName}" <${process.env.EMAIL_USER}>`,
      to: to,
      subject: subject,
      html: htmlContent,
      // Optionnel: version texte
      text: htmlContent.replace(/<[^>]*>/g, '') // Supprime les balises HTML
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('✅ Email envoyé avec succès à:', to, '- Message ID:', result.messageId);
    
    return { 
      success: true, 
      messageId: result.messageId,
      recipient: to
    };
    
  } catch (error) {
    console.error('❌ Erreur envoi email à', to, ':', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Erreur inconnue',
      recipient: to
    };
  }
};

// Fonction pour envoyer en masse avec délai
export const sendBulkEmails = async (
  recipients: string[],
  subject: string,
  htmlContent: string,
  fromName: string = 'EasyFunnel'
) => {
  const results = [];
  
  console.log(`📧 Début de l'envoi en masse vers ${recipients.length} destinataires`);
  
  for (let i = 0; i < recipients.length; i++) {
    const email = recipients[i];
    
    console.log(`📤 Envoi ${i + 1}/${recipients.length} vers: ${email}`);
    
    const result = await sendEmail(email, subject, htmlContent, fromName);
    results.push(result);
    
    // Délai entre les envois pour éviter les limites (1 seconde)
    if (i < recipients.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
  
  const successCount = results.filter(r => r.success).length;
  const failureCount = results.filter(r => !r.success).length;
  
  console.log(`✅ Envoi terminé: ${successCount} succès, ${failureCount} échecs`);
  
  return {
    results,
    summary: {
      total: recipients.length,
      success: successCount,
      failures: failureCount,
      successRate: Math.round((successCount / recipients.length) * 100)
    }
  };
};

// Fonction pour tester la configuration email
export const testEmailConfiguration = async () => {
  try {
    const transporter = createTransporter();
    await transporter.verify();
    console.log('✅ Configuration email valide');
    return { success: true, message: 'Configuration email valide' };
  } catch (error) {
    console.error('❌ Configuration email invalide:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Erreur de configuration' 
    };
  }
};