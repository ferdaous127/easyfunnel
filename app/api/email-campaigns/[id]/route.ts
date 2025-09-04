import { NextRequest, NextResponse } from 'next/server';
import { getCampaignById, deleteCampaign, updateCampaign, getAllCampaigns } from '@/lib/campaign-storage';

// GET - Récupérer une campagne spécifique
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const campaignId = params.id;
    console.log('📧 API Route - GET /api/email-campaigns/' + campaignId);

    const campaign = getCampaignById(campaignId);

    if (!campaign) {
      return NextResponse.json({
        success: false,
        message: 'Campagne non trouvée'
      }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: campaign
    });

  } catch (error) {
    console.error('❌ Erreur lors de la récupération de la campagne:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur lors de la récupération de la campagne'
    }, { status: 500 });
  }
}

// DELETE - Supprimer une campagne
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const campaignId = params.id;
    console.log('🗑️ API Route - DELETE /api/email-campaigns/' + campaignId);

    // Récupérer les infos avant suppression pour le log
    const campaignToDelete = getCampaignById(campaignId);
    
    if (!campaignToDelete) {
      console.log('❌ Campagne non trouvée:', campaignId);
      return NextResponse.json({
        success: false,
        message: 'Campagne non trouvée'
      }, { status: 404 });
    }

    console.log('📝 Campagne à supprimer:', campaignToDelete.name);

    // Supprimer la campagne du stockage partagé
    const deleted = deleteCampaign(campaignId);

    if (!deleted) {
      return NextResponse.json({
        success: false,
        message: 'Erreur lors de la suppression'
      }, { status: 500 });
    }

    console.log('✅ Campagne supprimée avec succès');
    console.log('📊 Campagnes restantes:', getAllCampaigns().length);

    return NextResponse.json({
      success: true,
      message: 'Campagne supprimée avec succès',
      data: { deletedId: campaignId }
    });

  } catch (error) {
    console.error('❌ Erreur lors de la suppression de la campagne:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur lors de la suppression de la campagne'
    }, { status: 500 });
  }
}

// PUT - Modifier une campagne
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const campaignId = params.id;
    const body = await req.json();
    
    console.log('📧 API Route - PUT /api/email-campaigns/' + campaignId);

    const updated = updateCampaign(campaignId, {
      ...body,
      updatedAt: new Date().toISOString()
    });

    if (!updated) {
      return NextResponse.json({
        success: false,
        message: 'Campagne non trouvée'
      }, { status: 404 });
    }

    const updatedCampaign = getCampaignById(campaignId);
    console.log('✅ Campagne mise à jour:', campaignId);

    return NextResponse.json({
      success: true,
      data: updatedCampaign,
      message: 'Campagne mise à jour avec succès'
    });

  } catch (error) {
    console.error('❌ Erreur lors de la mise à jour de la campagne:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur lors de la mise à jour de la campagne'
    }, { status: 500 });
  }
}