import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { SessionData, sessionOptions } from '@/lib/session';
import { 
  findCreatedPage, 
  updateCreatedPage, 
  deleteCreatedPage,
  PageData, 
  addCreatedPage
} from '@/lib/pages-storage';

// GET - Récupérer une page spécifique
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const pageId = params.id;
    console.log('🔍 API Route - GET /api/pages/' + pageId);

    // Chercher dans les pages créées
    const createdPage = findCreatedPage(pageId);
    
    if (createdPage) {
      console.log('✅ Page trouvée dans les créées:', createdPage.title);
      return NextResponse.json({
        success: true,
        data: createdPage
      });
    }

    // Pages de démo
    const demoPages: { [key: string]: PageData } = {
      '1': {
        id: '1',
        title: 'Page de Vente Principale',
        content: '<div style="text-align: center; padding: 60px 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 15px;"><h1 style="font-size: 48px; margin-bottom: 20px;">Offre Exceptionnelle !</h1><p style="font-size: 20px; margin-bottom: 30px;">Découvrez notre produit révolutionnaire</p><button style="background: #ff6b6b; color: white; padding: 15px 40px; border: none; border-radius: 50px; font-size: 18px; cursor: pointer;">Acheter Maintenant</button></div>',
        slug: 'vente-principale',
        published: true,
        views: 1247,
        conversions: 89,
        conversionRate: 7.1,
        tenant: 'demo',
        created_at: '2024-01-10T09:30:00Z',
        updated_at: '2024-01-15T16:45:00Z'
      },
      '2': {
        id: '2',
        title: 'Promotion Spéciale',
        content: '<div style="text-align: center; padding: 60px 20px; background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%); color: white; border-radius: 15px;"><h1 style="font-size: 48px; margin-bottom: 20px;">-50% Aujourd\'hui</h1><p style="font-size: 20px; margin-bottom: 30px;">Offre limitée dans le temps</p><button style="background: white; color: #ff6b6b; padding: 15px 40px; border: none; border-radius: 50px; font-size: 18px; cursor: pointer;">Profiter de l\'offre</button></div>',
        slug: 'promo-speciale',
        published: true,
        views: 892,
        conversions: 45,
        conversionRate: 5.0,
        tenant: 'demo',
        created_at: '2024-01-12T14:20:00Z',
        updated_at: '2024-01-16T11:30:00Z'
      },
      '3': {
        id: '3',
        title: 'Page Contact',
        content: '<div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;"><h1 style="text-align: center; margin-bottom: 30px;">Contactez-nous</h1><form style="background: #f8f9fa; padding: 30px; border-radius: 10px;"><input type="text" placeholder="Votre nom" style="width: 100%; padding: 15px; margin-bottom: 15px; border: 1px solid #ddd; border-radius: 5px;"><input type="email" placeholder="Votre email" style="width: 100%; padding: 15px; margin-bottom: 15px; border: 1px solid #ddd; border-radius: 5px;"><textarea placeholder="Votre message" rows="5" style="width: 100%; padding: 15px; margin-bottom: 15px; border: 1px solid #ddd; border-radius: 5px;"></textarea><button type="submit" style="background: #667eea; color: white; padding: 15px 30px; border: none; border-radius: 5px; cursor: pointer;">Envoyer</button></form></div>',
        slug: 'contact',
        published: true,
        views: 324,
        conversions: 12,
        conversionRate: 3.7,
        tenant: 'demo',
        created_at: '2024-01-08T10:30:00Z',
        updated_at: '2024-01-16T14:22:00Z'
      }
    };

    if (demoPages[pageId]) {
      console.log('✅ Page de démo trouvée:', demoPages[pageId].title);
      return NextResponse.json({
        success: true,
        data: demoPages[pageId]
      });
    }

    return NextResponse.json({
      success: false,
      message: 'Page non trouvée'
    }, { status: 404 });

  } catch (error) {
    console.error('❌ Erreur lors de la récupération de la page:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur serveur'
    }, { status: 500 });
  }
}

// ✅ CORRIGÉ : Méthode PUT pour sauvegarder les modifications avec gestion complète
// ✅ CORRIGÉ : Permettre la modification des pages de démo pour les tests
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const pageId = params.id;
    const body = await req.json();
    
    console.log('💾 Sauvegarde de la page:', pageId, body);

    // ✅ Session handling (optionnel pour l'instant)
    let hasValidSession = false;
    try {
      const session = await getIronSession<SessionData>(
        req,
        new Response(),
        sessionOptions
      );
      hasValidSession = !!session.token;
    } catch (sessionError) {
      console.log('⚠️ Session non disponible pour la sauvegarde, mais on continue');
    }

    // ✅ Validation des données
    const errors: any = {};
    
    if (!body.title || !body.title.trim()) {
      errors.title = 'Le titre est requis';
    }

    if (!body.slug || !body.slug.trim()) {
      errors.slug = 'Le slug est requis';
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ 
        success: false,
        message: 'Erreurs de validation',
        errors
      }, { status: 400 });
    }

    // ✅ MODIFIÉ : Gérer les pages de démo ET les pages créées
    let existingPage = findCreatedPage(pageId);
    
    // Si ce n'est pas une page créée, vérifier si c'est une page de démo
    if (!existingPage) {
      const demoPages: { [key: string]: any } = {
        '1': {
          id: '1',
          title: 'Page de Vente Principale',
          content: '',
          slug: 'vente-principale',
          published: true,
          views: 1247,
          conversions: 89,
          conversionRate: 7.1,
          created_at: '2025-08-10T09:30:00Z',
          updated_at: '2025-08-15T16:45:00Z'
        },
        '2': {
          id: '2',
          title: 'Promotion Spéciale',
          content: '',
          slug: 'promo-speciale',
          published: true,
          views: 892,
          conversions: 45,
          conversionRate: 5.0,
          created_at: '2025-08-12T14:20:00Z',
          updated_at: '2025-08-16T11:30:00Z'
        },
        '3': {
          id: '3',
          title: 'Page Contact',
          content: '',
          slug: 'contact',
          published: true,
          views: 324,
          conversions: 12,
          conversionRate: 3.7,
          created_at: '2025-08-08T10:30:00Z',
          updated_at: '2025-08-16T14:22:00Z'
        }
      };

      if (demoPages[pageId]) {
        existingPage = demoPages[pageId];
        console.log('📝 Modification d\'une page de démo autorisée:', pageId);
      }
    }
    
    if (!existingPage) {
      return NextResponse.json({
        success: false,
        message: 'Page non trouvée'
      }, { status: 404 });
    }

    // ✅ NOUVEAU : Préparer les données de mise à jour avec gestion complète
    const updateData: any = {
      id: pageId,
      title: body.title.trim(),
      slug: body.slug.trim(),
      content: body.content || existingPage.content || '',
      published: body.published !== undefined ? Boolean(body.published) : existingPage.published,
      views: existingPage.views || 0,
      conversions: existingPage.conversions || 0,
      conversionRate: existingPage.conversionRate || 0,
      created_at: existingPage.created_at || new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    // ✅ NOUVEAU : Gérer les sections de manière sécurisée
    if (body.sections !== undefined) {
      if (Array.isArray(body.sections)) {
        const validSections = body.sections.filter((section: any) => {
          return section && 
                 typeof section.id === 'string' && 
                 typeof section.type === 'string' && 
                 typeof section.title === 'string' && 
                 typeof section.text === 'string';
        });
        updateData.sections = validSections;
        console.log('📋 Sections validées:', validSections.length, '/', body.sections.length);
      } else {
        updateData.sections = [];
      }
    } else {
      updateData.sections = existingPage.sections || [];
    }

    // ✅ NOUVEAU : Gérer le mode d'édition
    if (body.editorMode !== undefined) {
      if (['wysiwyg', 'sections', 'html'].includes(body.editorMode)) {
        updateData.editorMode = body.editorMode;
      } else {
        updateData.editorMode = existingPage.editorMode || 'sections';
      }
    } else {
      updateData.editorMode = existingPage.editorMode || 'sections';
    }

    console.log('📊 Données de mise à jour validées:', {
      sectionsCount: updateData.sections?.length,
      editorMode: updateData.editorMode,
      contentLength: updateData.content?.length,
      published: updateData.published
    });

    // ✅ MODIFIÉ : Sauvegarder selon le type de page
    let updatedPage;
    
    if (findCreatedPage(pageId)) {
      // Page créée - utiliser updateCreatedPage
      updatedPage = updateCreatedPage(pageId, updateData);
    } else {
      // Page de démo - la convertir en page créée
      addCreatedPage(updateData);
      updatedPage = updateData;
      console.log('📄 Page de démo convertie en page créée:', pageId);
    }

    if (updatedPage) {
      console.log('✅ Page mise à jour avec succès:', pageId);
      
      return NextResponse.json({
        success: true,
        data: updatedPage,
        message: 'Page sauvegardée avec succès'
      });
    } else {
      throw new Error('Échec de la mise à jour');
    }

  } catch (error) {
    console.error('❌ Erreur lors de la sauvegarde de la page:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur lors de la sauvegarde',
      error: error instanceof Error ? error.message : 'Erreur inconnue'
    }, { status: 500 });
  }
}

// DELETE - Supprimer une page
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const pageId = params.id;
    console.log('🗑️ Suppression de la page:', pageId);

    // Vérifier si c'est une page de démo (non supprimable)
    const demoPages = ['1', '2', '3'];
    if (demoPages.includes(pageId)) {
      return NextResponse.json({
        success: false,
        message: 'Les pages de démo ne peuvent pas être supprimées'
      }, { status: 403 });
    }

    const wasDeleted = deleteCreatedPage(pageId);
    
    if (wasDeleted) {
      console.log('✅ Page supprimée:', pageId);
      return NextResponse.json({
        success: true,
        message: 'Page supprimée avec succès'
      });
    } else {
      return NextResponse.json({
        success: false,
        message: 'Page non trouvée ou non supprimable'
      }, { status: 404 });
    }

  } catch (error) {
    console.error('❌ Erreur lors de la suppression:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur lors de la suppression de la page'
    }, { status: 500 });
  }
}