import { NextRequest, NextResponse } from 'next/server';
import { getCheckoutSession } from '@/lib/stripe';
import { 
  getPurchaseBySessionId, 
  updatePurchase,
  getProductById 
} from '@/lib/products-storage';

export async function GET(req: NextRequest) {
  try {
    console.log('✅ API Route - GET /api/checkout/success');
    
    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get('session_id');

    if (!sessionId) {
      return NextResponse.json({
        success: false,
        message: 'Session ID requis'
      }, { status: 400 });
    }

    console.log('🔍 Vérification de la session:', sessionId);

    // ✅ VÉRIFIER LA SESSION STRIPE : S'assurer qu'elle est payée
    const stripeResult = await getCheckoutSession(sessionId);
    
    if (!stripeResult.success || !stripeResult.session) {
      return NextResponse.json({
        success: false,
        message: 'Session Stripe non trouvée'
      }, { status: 404 });
    }

    const stripeSession = stripeResult.session;
    console.log('📊 Statut de la session Stripe:', stripeSession.payment_status);

    // ✅ VÉRIFIER LE STATUT DE PAIEMENT
    if (stripeSession.payment_status !== 'paid') {
      return NextResponse.json({
        success: false,
        message: 'Paiement non confirmé'
      }, { status: 400 });
    }

    // ✅ RÉCUPÉRER L'ACHAT : Depuis notre base de données
    const purchase = getPurchaseBySessionId(sessionId);
    
    if (!purchase) {
      return NextResponse.json({
        success: false,
        message: 'Achat non trouvé'
      }, { status: 404 });
    }

    // ✅ METTRE À JOUR L'ACHAT : Marquer comme complété
    if (purchase.status === 'pending') {
      const updatedPurchase = updatePurchase(purchase.id, {
        status: 'completed',
        stripePaymentIntentId: stripeSession.payment_intent as string,
        updated_at: new Date().toISOString()
      });

      console.log('✅ Achat marqué comme complété:', purchase.id);
    }

    // ✅ RÉCUPÉRER LES DÉTAILS DU PRODUIT
    const product = getProductById(purchase.productId);
    
    if (!product) {
      return NextResponse.json({
        success: false,
        message: 'Produit non trouvé'
      }, { status: 404 });
    }

    // ✅ PRÉPARER LES DONNÉES DE RÉPONSE
    const responseData = {
      id: purchase.id,
      productName: product.name,
      productType: product.type,
      customerEmail: purchase.customerEmail,
      customerName: purchase.customerName,
      amount: purchase.amount,
      currency: purchase.currency,
      downloadToken: purchase.downloadToken,
      downloadUrl: product.fileUrl ? `/api/download?token=${purchase.downloadToken}` : undefined,
      sessionId: sessionId,
      purchaseDate: purchase.created_at
    };

    console.log('📦 Données de succès préparées pour:', purchase.customerEmail);

    return NextResponse.json({
      success: true,
      data: responseData,
      message: 'Paiement confirmé avec succès'
    });

  } catch (error) {
    console.error('❌ Erreur lors de la vérification du succès:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur lors de la vérification du paiement'
    }, { status: 500 });
  }
}