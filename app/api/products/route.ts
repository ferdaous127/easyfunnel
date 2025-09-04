import { NextRequest, NextResponse } from 'next/server';
import { getAllProducts, addProduct, type Product } from '@/lib/products-storage';

// GET - Récupérer TOUS les produits
export async function GET(req: NextRequest) {
  try {
    console.log('📦 API Route - GET /api/products');

    const products = getAllProducts();
    
    console.log('✅ Produits récupérés:', products.length);
    
    return NextResponse.json({ 
      success: true,
      data: products,
      total: products.length,
      message: 'Produits récupérés avec succès'
    });

  } catch (error) {
    console.error('❌ Erreur lors de la récupération des produits:', error);
    return NextResponse.json({ 
      success: false,
      message: 'Erreur lors de la récupération des produits'
    }, { status: 500 });
  }
}

// POST - Créer un NOUVEAU produit
export async function POST(req: NextRequest) {
  try {
    console.log('📦 API Route - POST /api/products');

    const body = await req.json();
    console.log('📝 Données reçues:', body);

    // Validation des données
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

    if (!body.type) {
      errors.type = 'Le type de produit est requis';
    }

    if (body.type === 'ebook' && !body.fileUrl) {
      errors.fileUrl = 'Un fichier PDF est requis pour les ebooks';
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ 
        success: false,
        message: 'Erreurs de validation',
        errors
      }, { status: 400 });
    }

    // Générer un ID unique
    const productId = `prod_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;

    // Créer le nouveau produit
    const newProduct: Product = {
      id: productId,
      name: body.name.trim(),
      description: body.description.trim(),
      price: typeof body.price === 'number' ? body.price : Math.round(body.price * 100),
      currency: body.currency || 'eur',
      type: body.type,
      fileUrl: body.fileUrl || undefined,
      downloadable: body.type === 'ebook',
      active: body.active !== undefined ? Boolean(body.active) : true,
      features: Array.isArray(body.features) ? body.features.filter((f: string) => f.trim() !== '') : [],
      recurring: body.recurring || (body.type === 'subscription' ? {
        interval: 'month',
        interval_count: 1
      } : undefined),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      sales: 0,
      revenue: 0
    };

    // Ajouter le produit au stockage
    addProduct(newProduct);

    console.log('✅ Produit créé avec ID:', newProduct.id, '- Nom:', newProduct.name);
    
    return NextResponse.json({ 
      success: true,
      data: newProduct,
      message: 'Produit créé avec succès'
    });

  } catch (error) {
    console.error('❌ Erreur lors de la création du produit:', error);
    return NextResponse.json({ 
      success: false,
      message: 'Erreur lors de la création du produit'
    }, { status: 500 });
  }
}