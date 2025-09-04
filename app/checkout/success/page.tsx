'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Footer from '@/components/Footer';

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [sessionData, setSessionData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (sessionId) {
      // Vérifier la session Stripe
      fetch(`/api/checkout/success?session_id=${sessionId}`)
        .then(r => r.json())
        .then(data => {
          setSessionData(data);
        })
        .catch(err => {
          console.error('Erreur vérification:', err);
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        {loading ? (
          <>
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-6"></div>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">
              Vérification du paiement...
            </h1>
          </>
        ) : (
          <>
            {/* Animation de succès */}
            <div className="mb-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                🎉 Paiement réussi !
              </h1>
              <p className="text-gray-600">
                Merci pour votre achat. Votre commande a été confirmée.
              </p>
            </div>

            {/* Détails de la commande */}
            {sessionData && sessionData.success && (
              <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
                <h3 className="font-semibold text-gray-800 mb-2">Détails de votre commande :</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p><strong>Produit :</strong> {sessionData.data?.productName || 'Ebook: Guide Marketing Digital'}</p>
                  <p><strong>Montant :</strong> {sessionData.data?.amount ? `${(sessionData.data.amount / 100).toFixed(2)} €` : '29,00 €'}</p>
                  <p><strong>ID de transaction :</strong> {sessionId?.substring(0, 20)}...</p>
                </div>
              </div>
            )}

            {/* Prochaines étapes */}
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-blue-800 mb-2">📧 Prochaines étapes :</h3>
              <p className="text-sm text-blue-700">
                Vous recevrez un email de confirmation avec le lien de téléchargement dans les prochaines minutes.
              </p>
            </div>

            {/* Boutons d'action */}
            <div className="space-y-3">
              <Link 
                href="/p/malak00/vente-principale"
                className="block w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition"
              >
                🏠 Retour à la page de vente
              </Link>
              
              <Link 
                href="/"
                className="block w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition"
              >
                ← Retour à l'accueil
              </Link>
            </div>

            {/* Support */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                Besoin d'aide ? Contactez-nous à{' '}
                <a href="mailto:support@easyfunnel.com" className="text-blue-600 hover:underline">
                  support@easyfunnel.com
                </a>
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
   return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Ton contenu existant */}
      
      {/* ✅ Ajouter le footer */}
      <Footer />
    </div>
  );
}