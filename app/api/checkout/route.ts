import { NextRequest, NextResponse } from 'next/server';
import { createCheckoutSession } from '@/lib/stripe';
import { 
  getProductById, 
  addPurchase, 
  generatePurchaseId, 
  generateDownloadToken, 
  type Purchase 
} from '@/lib/products-storage';

export async function POST(req: NextRequest) {
  try {
    console.log('💳 === API CHECKOUT APPELÉE ===');
    
    const body = await req.json();
    console.log('📝 Données reçues:', JSON.stringify(body, null, 2));

    // ✅ Validation stricte
    const errors: any = {};
    
    if (!body.productId) {
      errors.productId = 'ID du produit requis';
    }
    
    if (!body.customerEmail || !body.customerEmail.includes('@')) {
      errors.customerEmail = 'Email valide requis';
    }
    
    if (!body.customerName || !body.customerName.trim()) {
      errors.customerName = 'Nom du client requis';
    }

    if (Object.keys(errors).length > 0) {
      console.log('❌ ERREURS DE VALIDATION:', errors);
      return NextResponse.json({
        success: false,
        message: 'Erreurs de validation',
        errors
      }, { status: 400 });
    }

    // ✅ Récupérer le produit avec vérification
    console.log('🔍 Recherche du produit:', body.productId);
    const product = getProductById(body.productId);
    
    if (!product) {
      console.log('❌ PRODUIT NON TROUVÉ:', body.productId);
      return NextResponse.json({
        success: false,
        message: `Produit non trouvé (ID: ${body.productId})`,
        debug: {
          requestedProductId: body.productId,
          availableProducts: [] // On peut ajouter une liste des produits disponibles pour debug
        }
      }, { status: 404 });
    }

    console.log('✅ PRODUIT TROUVÉ:', {
      id: product.id,
      name: product.name,
      type: product.type,
      price: product.price,
      active: product.active
    });

    // ✅ Vérifier que le produit est actif
    if (!product.active) {
      console.log('❌ PRODUIT INACTIF:', product.id);
      return NextResponse.json({
        success: false,
        message: 'Ce produit n\'est plus disponible'
      }, { status: 400 });
    }

    // URLs de redirection
    const baseUrl = process.env.NODE_ENV === 'production' 
      ? process.env.NEXT_PUBLIC_BASE_URL || 'https://votre-domain.com'
      : 'http://localhost:3000';
    
    const successUrl = `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = `${baseUrl}/checkout/cancel?product_id=${product.id}`;

    console.log('🔗 CONFIGURATION URLS:', { baseUrl, successUrl, cancelUrl });

    // ✅ Vérifier la configuration Stripe
    if (!process.env.STRIPE_SECRET_KEY) {
      console.log('❌ CLÉ STRIPE MANQUANTE');
      return NextResponse.json({
        success: false,
        message: 'Configuration Stripe manquante'
      }, { status: 500 });
    }

    console.log('🔑 CLÉ STRIPE:', process.env.STRIPE_SECRET_KEY.substring(0, 20) + '...');

    // ✅ Paramètres pour la session Stripe
    const sessionParams: any = {
      productId: product.id,
      productName: product.name,
      productDescription: product.description,
      price: product.price,
      currency: product.currency,
      customerEmail: body.customerEmail,
      successUrl,
      cancelUrl,
      metadata: {
        productId: product.id,
        customerName: body.customerName,
        productType: product.type,
        pageId: body.pageId || '',
        tenant: body.tenant || 'default'
      }
    };

    // ✅ Configuration pour abonnements vs paiements uniques
    if (product.type === 'subscription' && product.recurring) {
      sessionParams.mode = 'subscription';
      sessionParams.recurring = product.recurring;
      console.log('🔄 MODE ABONNEMENT activé:', product.recurring);
    } else {
      sessionParams.mode = 'payment';
      console.log('💰 MODE PAIEMENT UNIQUE activé');
    }

    // ✅ Créer la session Stripe
    console.log('🚀 CRÉATION SESSION STRIPE...');
    const result = await createCheckoutSession(sessionParams);

    console.log('📊 RÉSULTAT STRIPE:', {
      success: result.success,
      sessionId: result.session?.id,
      url: result.session?.url,
      error: result.error
    });

    if (!result.success || !result.session) {
      console.error('❌ ERREUR STRIPE DÉTAILLÉE:', result.error);
      return NextResponse.json({
        success: false,
        message: 'Erreur lors de la création de la session de paiement',
        error: result.error,
        debug: {
          productId: product.id,
          productName: product.name,
          productPrice: product.price,
          currency: product.currency,
          productType: product.type,
          stripeConfigured: !!process.env.STRIPE_SECRET_KEY
        }
      }, { status: 500 });
    }

    console.log('✅ SESSION STRIPE CRÉÉE:', result.session.id);
    console.log('🔗 URL CHECKOUT:', result.session.url);

    // ✅ Enregistrer l'achat en attente
    const purchase: Purchase = {
      id: generatePurchaseId(),
      productId: product.id,
      customerEmail: body.customerEmail.trim().toLowerCase(),
      customerName: body.customerName.trim(),
      stripeSessionId: result.session.id,
      amount: product.price,
      currency: product.currency,
      status: 'pending',
      downloadToken: product.downloadable ? generateDownloadToken() : undefined,
      downloadCount: 0,
      maxDownloads: product.downloadable ? 3 : 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      productName: ''
    };

    addPurchase(purchase);
    console.log('💾 ACHAT ENREGISTRÉ:', purchase.id);

    // ✅ Retourner la réponse finale
    const response = {
      success: true,
      sessionId: result.session.id,
      checkoutUrl: result.session.url,
      purchaseId: purchase.id,
      productName: product.name,
      productType: product.type,
      amount: product.price / 100,
      currency: product.currency.toUpperCase(),
      debug: {
        productFound: true,
        productActive: product.active,
        stripeSessionCreated: true,
        purchaseRecorded: true,
        mode: product.type === 'subscription' ? 'subscription' : 'payment'
      }
    };

    console.log('✅ === RÉPONSE FINALE ===:', JSON.stringify(response, null, 2));
    return NextResponse.json(response);

  } catch (error) {
    console.error('❌ === ERREUR GLOBALE CHECKOUT ===');
    console.error('Type:', error instanceof Error ? error.constructor.name : typeof error);
    console.error('Message:', error instanceof Error ? error.message : String(error));
    console.error('Stack:', error instanceof Error ? error.stack : 'Pas de stack trace');
    
    return NextResponse.json({
      success: false,
      message: 'Erreur serveur lors de la création du paiement',
      error: error instanceof Error ? error.message : 'Erreur inconnue',
      debug: {
        timestamp: new Date().toISOString(),
        errorType: error instanceof Error ? error.constructor.name : typeof error
      }
    }, { status: 500 });
  }
}