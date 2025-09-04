import Stripe from 'stripe';

console.log('🔧 Initialisation du module Stripe...');

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('❌ STRIPE_SECRET_KEY est requis dans .env.local');
}

console.log('🔑 Clé Stripe trouvée:', process.env.STRIPE_SECRET_KEY.substring(0, 20) + '...');

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2025-07-30.basil',
  typescript: true,
});

console.log('✅ Instance Stripe créée avec succès');

// Fonction pour créer une session de paiement
export async function createCheckoutSession({
  productId,
  productName,
  productDescription,
  price,
  currency = 'eur',
  customerEmail,
  successUrl,
  cancelUrl,
  metadata = {}
}: {
  productId: string;
  productName: string;
  productDescription: string;
  price: number;
  currency?: string;
  customerEmail?: string;
  successUrl: string;
  cancelUrl: string;
  metadata?: Record<string, string>;
}) {
  try {
    console.log('🔧 === CRÉATION SESSION STRIPE ===');
    console.log('📦 Paramètres:', {
      productName,
      price,
      currency,
      customerEmail,
      successUrl: successUrl.substring(0, 50) + '...',
      cancelUrl: cancelUrl.substring(0, 50) + '...'
    });
    
    const sessionParams: Stripe.Checkout.SessionCreateParams = {
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: currency.toLowerCase(),
            product_data: {
              name: productName,
              description: productDescription,
            },
            unit_amount: price,
          },
          quantity: 1,
        },
      ],
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        productId,
        ...metadata,
      },
      automatic_tax: { enabled: false },
      billing_address_collection: 'required',
    };

    // Ajouter l'email client si fourni
    if (customerEmail) {
      sessionParams.customer_email = customerEmail;
    }

    console.log('🚀 Appel Stripe Checkout...');
    const session = await stripe.checkout.sessions.create(sessionParams);

    console.log('✅ === SESSION CRÉÉE ===');
    console.log('ID:', session.id);
    console.log('URL:', session.url);
    console.log('Status:', session.status);

    return { 
      success: true, 
      session,
      debug: {
        sessionId: session.id,
        url: session.url,
        amount: price,
        currency
      }
    };
  } catch (error) {
    console.error('❌ === ERREUR STRIPE ===');
    console.error('Type:', error instanceof Error ? error.constructor.name : typeof error);
    console.error('Message:', error instanceof Error ? error.message : String(error));
    
    if (error instanceof Stripe.errors.StripeError) {
      console.error('Code Stripe:', error.code);
      console.error('Type Stripe:', error.type);
    }

    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Erreur Stripe inconnue',
      debug: {
        errorType: error instanceof Error ? error.constructor.name : typeof error,
        isStripeError: error instanceof Stripe.errors.StripeError
      }
    };
  }
}

export async function getCheckoutSession(sessionId: string) {
  try {
    console.log('🔍 Récupération session:', sessionId);
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    console.log('✅ Session récupérée:', session.id);
    return { success: true, session };
  } catch (error) {
    console.error('❌ Erreur récupération session:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Session non trouvée' 
    };
  }
}