import { NextRequest, NextResponse } from 'next/server';
import { 
  getProductById, 
  updateProduct, 
  deleteProduct,
  type Product 
} from '@/lib/products-storage';

// GET - Récupérer UN produit spécifique
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    console.log('🔍 API Route - GET /api/products/' + params.id);

    const product = getProductById(params.id);

    if (!product) {
      return NextResponse.json({
        success: false,
        message: 'Produit non trouvé'
      }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: product,
      message: 'Produit récupéré avec succès'
    });

  } catch (error) {
    console.error('❌ Erreur GET produit:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur lors de la récupération du produit'
    }, { status: 500 });
  }
}

// PUT - Modifier UN produit
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    console.log('✏️ API Route - PUT /api/products/' + params.id);

    const body = await req.json();
    console.log('📝 Données de mise à jour:', body);

    // Validation
    const errors: any = {};
    
    if (!body.name || !body.name.trim()) {
      errors.name = 'Le nom du produit est requis';
    }
    
    if (!body.description || !body.description.trim()) {
      errors.description = 'La description est requise';
    }
    
    if (!body.price || body.price <= 0) {
      errors.price = 'Le prix doit être supérieur à 0';
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({
        success: false,
        message: 'Erreurs de validation',
        errors
      }, { status: 400 });
    }

    // Préparer les données de mise à jour
    const updateData: Partial<Product> = {
      name: body.name.trim(),
      description: body.description.trim(),
      price: typeof body.price === 'number' ? body.price : Math.round(body.price * 100),
      currency: body.currency || 'eur',
      type: body.type || 'ebook',
      features: Array.isArray(body.features) ? body.features.filter((f: string) => f.trim() !== '') : [],
      active: body.active !== undefined ? Boolean(body.active) : true,
      fileUrl: body.fileUrl || undefined,
      downloadable: body.type === 'ebook',
      updated_at: new Date().toISOString()
    };

    // Si c'est un abonnement, ajouter les infos de récurrence
    if (body.type === 'subscription') {
      updateData.recurring = body.recurring || {
        interval: 'month',
        interval_count: 1
      };
    }

    const updatedProduct = updateProduct(params.id, updateData);

    if (updatedProduct) {
      console.log('✅ Produit mis à jour:', params.id);
      return NextResponse.json({
        success: true,
        data: updatedProduct,
        message: 'Produit mis à jour avec succès'
      });
    } else {
      return NextResponse.json({
        success: false,
        message: 'Produit non trouvé'
      }, { status: 404 });
    }

  } catch (error) {
    console.error('❌ Erreur PUT produit:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur lors de la mise à jour du produit'
    }, { status: 500 });
  }
}

// DELETE - Supprimer UN produit
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    console.log('🗑️ API Route - DELETE /api/products/' + params.id);

    const wasDeleted = deleteProduct(params.id);

    if (wasDeleted) {
      console.log('✅ Produit supprimé:', params.id);
      return NextResponse.json({
        success: true,
        message: 'Produit supprimé avec succès'
      });
    } else {
      return NextResponse.json({
        success: false,
        message: 'Produit non trouvé'
      }, { status: 404 });
    }

  } catch (error) {
    console.error('❌ Erreur DELETE produit:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur lors de la suppression du produit'
    }, { status: 500 });
  }
}