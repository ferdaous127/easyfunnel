// Test de l'intégration Stripe
require('dotenv').config({ path: '.env.local' });

console.log('🧪 Test de l\'intégration Stripe');
console.log('================================');

// 1. Vérifier les variables d'environnement
console.log('\n1️⃣ Variables d\'environnement:');
console.log('STRIPE_SECRET_KEY:', process.env.STRIPE_SECRET_KEY ? '✅ Présente' : '❌ Manquante');
console.log('NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY:', process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ? '✅ Présente' : '❌ Manquante');

// 2. Tester la connexion Stripe
if (process.env.STRIPE_SECRET_KEY) {
  console.log('\n2️⃣ Test de connexion Stripe:');
  
  try {
    const Stripe = require('stripe');
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2024-12-18.acacia',
    });
    
    console.log('✅ Instance Stripe créée');
    
    // Test simple
    stripe.customers.list({ limit: 1 })
      .then(() => {
        console.log('✅ Connexion Stripe réussie!');
        
        // Test création de session
        return stripe.checkout.sessions.create({
          payment_method_types: ['card'],
          mode: 'payment',
          line_items: [{
            price_data: {
              currency: 'eur',
              product_data: { name: 'Test Product' },
              unit_amount: 1000,
            },
            quantity: 1,
          }],
          success_url: 'http://localhost:3000/success',
          cancel_url: 'http://localhost:3000/cancel',
        });
      })
      .then((session) => {
        console.log('✅ Session de test créée:', session.id);
        console.log('✅ Stripe fonctionne parfaitement!');
      })
      .catch((error) => {
        console.log('❌ Erreur Stripe:', error.message);
      });
      
  } catch (error) {
    console.log('❌ Erreur lors de l\'initialisation:', error.message);
  }
} else {
  console.log('\n❌ Impossible de tester - clé secrète manquante');
}

// 3. Test des APIs locales
console.log('\n3️⃣ Test des APIs (après démarrage du serveur):');
console.log('- GET http://localhost:3000/api/products');
console.log('- POST http://localhost:3000/api/checkout');