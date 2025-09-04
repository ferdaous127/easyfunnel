import { NextRequest, NextResponse } from 'next/server';
import { getAllProducts } from '@/lib/products-storage';

export async function GET(
  req: NextRequest,
  { params }: { params: { pageId: string } }
) {
  try {
    console.log('🔍 API - Recherche produits pour page ID:', params.pageId);
    
    // Récupérer tous les produits
    const allProducts = getAllProducts();
    
    // Filtrer les produits liés à cette page et actifs
    const linkedProducts = allProducts.filter(product => 
      product.linkedPageId === params.pageId && product.active
    );
    
    console.log('✅ Produits trouvés pour la page:', linkedProducts.length);
    
    return NextResponse.json({
      success: true,
      data: linkedProducts,
      total: linkedProducts.length,
      pageId: params.pageId,
      message: `${linkedProducts.length} produit(s) trouvé(s) pour cette page`
    });

  } catch (error) {
    console.error('❌ Erreur recherche produits par page:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur lors de la recherche des produits',
      error: error instanceof Error ? error.message : 'Erreur inconnue'
    }, { status: 500 });
  }
}