import { NextRequest, NextResponse } from 'next/server';
import { getAllCampaigns, addCampaign, EmailCampaign } from '@/lib/campaign-storage';
import { sendBulkEmails } from '@/lib/email-service';

// GET - Récupérer toutes les campagnes
export async function GET() {
  try {
    console.log('📧 API Route - GET /api/email-campaigns');
    
    const campaigns = getAllCampaigns();
    console.log('📊 Nombre de campagnes:', campaigns.length);

    return NextResponse.json({
      success: true,
      data: campaigns,
      message: `${campaigns.length} campagne(s) trouvée(s)`
    });
  } catch (error) {
    console.error('❌ Erreur lors de la récupération des campagnes:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur lors de la récupération des campagnes'
    }, { status: 500 });
  }
}

// POST - Créer et potentiellement envoyer une nouvelle campagne
export async function POST(req: NextRequest) {
  try {
    console.log('📧 API Route - POST /api/email-campaigns');
    
    const body = await req.json();
    console.log('📝 Données reçues:', body);

    // Validation des données
    if (!body.name || !body.subject || !body.content) {
      return NextResponse.json({
        success: false,
        message: 'Nom, objet et contenu requis'
      }, { status: 400 });
    }

    if (!body.recipients || body.recipients.length === 0) {
      return NextResponse.json({
        success: false,
        message: 'Au moins un destinataire requis'
      }, { status: 400 });
    }

    // Créer la nouvelle campagne
    const newCampaign: EmailCampaign = {
      id: Date.now().toString(),
      name: body.name,
      subject: body.subject,
      content: body.content,
      status: body.sendNow ? 'sending' : (body.scheduledDate ? 'scheduled' : 'draft'),
      recipients: body.recipients,
      createdAt: new Date().toISOString(),
      sentAt: undefined,
      scheduledDate: body.scheduledDate || undefined,
      openRate: undefined,
      clickRate: undefined
    };

    // Ajouter au stockage
    addCampaign(newCampaign);

    // ✅ NOUVEAU : Envoi réel des emails si envoi immédiat
// ✅ AMÉLIORATION : Envoi réel des emails si envoi immédiat
if (body.sendNow) {
  console.log('📤 Envoi immédiat des emails...');
  console.log('📧 Destinataires:', body.recipients);
  console.log('🔧 Configuration email:', {
    emailUser: process.env.EMAIL_USER ? '✅ Configuré' : '❌ Manquant',
    emailPassword: process.env.EMAIL_PASSWORD ? '✅ Configuré' : '❌ Manquant',
    fromName: process.env.EMAIL_FROM_NAME || 'EasyFunnel (par défaut)'
  });
  
  try {
    // Envoyer les emails
    const emailResults = await sendBulkEmails(
      body.recipients,
      body.subject,
      body.content,
      process.env.EMAIL_FROM_NAME || 'EasyFunnel'
    );
    
    console.log(`✅ Envoi terminé:`, emailResults.summary);
    console.log('📊 Détails des résultats:', emailResults.results);
    
    // Mettre à jour la campagne avec les résultats
    newCampaign.status = emailResults.summary.success > 0 ? 'sent' : 'draft';
    newCampaign.sentAt = new Date().toISOString();
    
    console.log(`📌 Statut final de la campagne: ${newCampaign.status}`);
    console.log(`📈 Emails envoyés avec succès: ${emailResults.summary.success}/${emailResults.summary.total}`);
    
    // Stats simulées si envoi réussi
    if (emailResults.summary.success > 0) {
      newCampaign.openRate = Math.floor(Math.random() * 30) + 15;
      newCampaign.clickRate = Math.floor(Math.random() * 8) + 2;
    }
    
    return NextResponse.json({
      success: true,
      data: newCampaign,
      message: `Campagne créée et envoyée ! ${emailResults.summary.success}/${emailResults.summary.total} emails envoyés avec succès`,
      emailResults: {
        summary: emailResults.summary,
        details: emailResults.results
      }
    });
    
  } catch (emailError) {
    console.error('❌ Erreur lors de l\'envoi des emails:', emailError);
    console.error('❌ Stack trace:', emailError instanceof Error ? emailError.stack : 'Pas de stack trace');
    
    // Marquer la campagne comme échouée
    newCampaign.status = 'draft';
    
    return NextResponse.json({
      success: false,
      message: 'Campagne créée mais erreur lors de l\'envoi des emails',
      error: emailError instanceof Error ? emailError.message : 'Erreur d\'envoi',
      data: newCampaign
    }, { status: 500 });
  }
}

    console.log('✅ Campagne créée:', newCampaign.id);
    
    return NextResponse.json({
      success: true,
      data: newCampaign,
      message: 'Campagne créée avec succès'
    });

  } catch (error) {
    console.error('❌ Erreur lors de la création de la campagne:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur lors de la création de la campagne'
    }, { status: 500 });
  }
}