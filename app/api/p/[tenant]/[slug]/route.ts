import { NextRequest, NextResponse } from 'next/server';
import { getCreatedPages } from '@/lib/pages-storage';

export async function GET(
  req: NextRequest,
  { params }: { params: { tenant: string; slug: string } }
) {
  try {
    const { tenant, slug } = params;
    console.log('🔍 Recherche page publique:', { tenant, slug });

    // Récupérer toutes les pages créées
    const createdPages = getCreatedPages();
    console.log('📁 Pages disponibles:', createdPages.map(p => ({ id: p.id, slug: p.slug, title: p.title })));

    // Chercher la page par slug
    let foundPage = createdPages.find(page => 
      page.slug === slug && 
      (page.tenant === tenant || !page.tenant)
    );

    if (foundPage) {
      console.log('✅ Page trouvée:', foundPage.title);
      return NextResponse.json({
        success: true,
        data: foundPage
      });
    }

    // Pages de démo si rien trouvé
    const demoPages = [
      {
        id: 'demo-1',
        title: 'Page de démonstration',
        content: `<div style="text-align: center; padding: 60px 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 15px;">
          <h1 style="font-size: 48px; margin-bottom: 20px;">Page de Démonstration</h1>
          <p style="font-size: 20px; margin-bottom: 30px;">Cette page est accessible publiquement</p>
          <button style="background: #ff6b6b; color: white; padding: 15px 40px; border: none; border-radius: 50px; font-size: 18px; cursor: pointer;">Découvrir</button>
        </div>`,
        slug: 'strategies',
        published: true,
        tenant: tenant,
        views: 0,
        conversions: 0,
        conversionRate: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];

    foundPage = demoPages.find(page => page.slug === slug);

    if (foundPage) {
      console.log('✅ Page de démo trouvée:', foundPage.title);
      return NextResponse.json({
        success: true,
        data: foundPage
      });
    }

    console.log('❌ Aucune page trouvée pour slug:', slug);
    return NextResponse.json({
      success: false,
      message: 'Page non trouvée',
      debug: {
        tenant,
        slug,
        availablePages: createdPages.map(p => p.slug),
        demoSlugs: demoPages.map(p => p.slug)
      }
    }, { status: 404 });

  } catch (error) {
    console.error('❌ Erreur API publique:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur serveur'
    }, { status: 500 });
  }
}