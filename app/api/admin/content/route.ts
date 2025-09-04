import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    // Vérifier l'authentification admin
    const adminAuth = req.cookies.get('admin-auth');
    if (!adminAuth) {
      return NextResponse.json({ success: false, message: 'Non autorisé' }, { status: 401 });
    }

    // Données d'exemple de contenu signalé
    const flaggedContent = [
      {
        id: 'flag_1',
        type: 'page' as const,
        title: 'Page promotionnelle suspecte',
        userId: 'user_123',
        username: 'suspect_user',
        reason: 'Contenu potentiellement trompeur avec promesses irréalistes',
        reportedAt: '2024-01-20T10:30:00Z',
        status: 'pending' as const
      },
      {
        id: 'flag_2',
        type: 'campaign' as const,
        title: 'Campagne email spammy',
        userId: 'user_456',
        username: 'another_user',
        reason: 'Contenu publicitaire agressif et répétitif',
        reportedAt: '2024-01-19T15:45:00Z',
        status: 'pending' as const
      }
    ];

    return NextResponse.json({
      success: true,
      data: flaggedContent
    });

  } catch (error) {
    console.error('❌ Erreur contenu admin:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur serveur'
    }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    // Vérifier l'authentification admin
    const adminAuth = req.cookies.get('admin-auth');
    if (!adminAuth) {
      return NextResponse.json({ success: false, message: 'Non autorisé' }, { status: 401 });
    }

    const body = await req.json();
    const { contentId } = body;

    console.log(`🗑️ Suppression du contenu signalé: ${contentId}`);

    // Ici vous implémenterez la logique pour supprimer le contenu
    // Par exemple, supprimer de la base de données et marquer comme traité

    return NextResponse.json({
      success: true,
      message: 'Contenu supprimé avec succès'
    });

  } catch (error) {
    console.error('❌ Erreur suppression contenu:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur serveur'
    }, { status: 500 });
  }
}