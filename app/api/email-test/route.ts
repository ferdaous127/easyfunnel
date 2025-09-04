import { NextRequest, NextResponse } from 'next/server';
import { testEmailConfiguration, sendEmail } from '@/lib/email-service';

// GET - Tester la configuration email
export async function GET() {
  try {
    console.log('🧪 Test de configuration email...');
    
    // Vérifier les variables d'environnement
    const emailConfig = {
      EMAIL_USER: process.env.EMAIL_USER ? '✅ Configuré' : '❌ Manquant',
      EMAIL_PASSWORD: process.env.EMAIL_PASSWORD ? '✅ Configuré' : '❌ Manquant',
      EMAIL_FROM_NAME: process.env.EMAIL_FROM_NAME || 'EasyFunnel (par défaut)'
    };
    
    console.log('📧 Configuration email:', emailConfig);
    
    // Tester la connexion SMTP
    const testResult = await testEmailConfiguration();
    
    return NextResponse.json({
      success: testResult.success,
      message: testResult.success ? 'Configuration email valide' : 'Configuration email invalide',
      configuration: emailConfig,
      details: testResult.error || 'Connexion SMTP OK',
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('❌ Erreur test configuration:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur lors du test de configuration',
      error: error instanceof Error ? error.message : 'Erreur inconnue'
    }, { status: 500 });
  }
}

// POST - Envoyer un email de test
export async function POST(req: NextRequest) {
  try {
    console.log('📧 Test d\'envoi d\'email...');
    
    const { email, subject, content } = await req.json();
    
    // Validation des champs
    if (!email || !subject || !content) {
      return NextResponse.json({
        success: false,
        message: 'Email, sujet et contenu requis',
        required: ['email', 'subject', 'content']
      }, { status: 400 });
    }

    // Validation format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({
        success: false,
        message: 'Format d\'email invalide'
      }, { status: 400 });
    }

    console.log(`📤 Envoi test vers: ${email}`);
    
    // Envoyer l'email de test
    const result = await sendEmail(
      email, 
      subject, 
      content,
      process.env.EMAIL_FROM_NAME || 'EasyFunnel Test'
    );
    
    if (result.success) {
      console.log('✅ Email de test envoyé:', result.messageId);
      return NextResponse.json({
        success: true,
        message: 'Email de test envoyé avec succès',
        details: {
          recipient: result.recipient,
          messageId: result.messageId,
          timestamp: new Date().toISOString()
        }
      });
    } else {
      console.error('❌ Échec envoi test:', result.error);
      return NextResponse.json({
        success: false,
        message: 'Échec de l\'envoi de l\'email de test',
        error: result.error,
        recipient: result.recipient
      }, { status: 500 });
    }
    
  } catch (error) {
    console.error('❌ Erreur test email:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur lors du test d\'envoi',
      error: error instanceof Error ? error.message : 'Erreur inconnue'
    }, { status: 500 });
  }
}