// app/api/pages/[id]/stats/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { findCreatedPage } from '@/lib/pages-storage';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const pageId = params.id;
    
    // Pages de démo avec stats fixes
    const demoStats: Record<string, any> = {
      '1': { views: 1247, conversions: 89, conversionRate: 7.1 },
      '2': { views: 623, conversions: 34, conversionRate: 5.5 },
      '3': { views: 456, conversions: 23, conversionRate: 5.0 }
    };
    
    // Chercher dans les pages créées
    const createdPage = findCreatedPage(pageId);
    
    if (createdPage) {
      return NextResponse.json({
        success: true,
        data: {
          pageId: createdPage.id,
          title: createdPage.title,
          views: createdPage.views || 0,
          conversions: createdPage.conversions || 0,
          conversionRate: createdPage.conversionRate || 0,
          updated_at: createdPage.updated_at
        }
      });
    }
    
    // Vérifier les pages de démo
    if (demoStats[pageId]) {
      return NextResponse.json({
        success: true,
        data: {
          pageId: pageId,
          title: `Page de démo ${pageId}`,
          ...demoStats[pageId],
          updated_at: new Date().toISOString()
        }
      });
    }
    
    return NextResponse.json({
      success: false,
      message: 'Page non trouvée'
    }, { status: 404 });
    
  } catch (error) {
    console.error('❌ Erreur stats page:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur serveur'
    }, { status: 500 });
  }
}