import { NextRequest, NextResponse } from 'next/server';
import { getAllProducts } from '@/lib/products-storage';
import { getCreatedPages } from '@/lib/pages-storage';

export async function GET(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    console.log('🔍 API - Recherche produits pour page slug:', params.slug);
    
    // 1. Trouver la page par son slug
    const pages = getCreatedPages();
    const page = pages.find(p => p.slug === params.slug);
    
    if (!page) {
      return NextResponse.json({
        success: false,
        message: 'Page non trouvée'
      }, { status: 404 });
    }
    
    // 2. Récupérer les produits liés à cette page
    const allProducts = getAllProducts();
    const linkedProducts = allProducts.filter(product => 
      product.linkedPageId === page.id && product.active
    );
    
    console.log('✅ Produits trouvés pour le slug:', linkedProducts.length);
    
    return NextResponse.json({
      success: true,
      data: linkedProducts,
      total: linkedProducts.length,
      page: {
        id: page.id,
        title: page.title,
        slug: page.slug
      },
      message: `${linkedProducts.length} produit(s) trouvé(s) pour la page "${page.title}"`
    });

  } catch (error) {
    console.error('❌ Erreur recherche produits par slug:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur lors de la recherche des produits'
    }, { status: 500 });
  }
}