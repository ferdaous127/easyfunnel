'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function CheckoutCancelPage() {
  const searchParams = useSearchParams();
  const productId = searchParams.get('product_id');

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        {/* Icône d'annulation */}
        <div className="mb-6">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Paiement annulé
          </h1>
          <p className="text-gray-600">
            Vous avez annulé votre commande. Aucun montant n'a été débité.
          </p>
        </div>

        {/* Message d'encouragement */}
        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-blue-800 mb-2">💡 Changé d'avis ?</h3>
          <p className="text-sm text-blue-700">
            Pas de problème ! Vous pouvez reprendre votre commande à tout moment. 
            Votre panier vous attend.
          </p>
        </div>

        {/* Offre spéciale */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 mb-6 border border-purple-200">
          <h3 className="font-semibold text-purple-800 mb-2">🎁 Offre spéciale !</h3>
          <p className="text-sm text-purple-700 mb-3">
            Profitez de <strong>10% de réduction</strong> supplémentaire avec le code :
          </p>
          <div className="bg-white px-3 py-2 rounded border-2 border-dashed border-purple-300 inline-block">
            <code className="font-bold text-purple-800">RETOUR10</code>
          </div>
        </div>

        {/* Boutons d'action */}
        <div className="space-y-3">
          <Link 
            href="/p/malak00/vente-principale"
            className="block w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition"
          >
            🛒 Reprendre ma commande
          </Link>
          
          <Link 
            href="/p/malak00/vente-principale"
            className="block w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition"
          >
            📄 Retour à la page de vente
          </Link>
          
          <Link 
            href="/"
            className="block w-full text-gray-500 hover:text-gray-700 font-medium py-2 transition"
          >
            ← Retour à l'accueil
          </Link>
        </div>

        {/* FAQ rapide */}
        <div className="mt-6 pt-6 border-t border-gray-200 text-left">
          <h4 className="font-semibold text-gray-800 mb-3">❓ Questions fréquentes :</h4>
          <div className="space-y-2 text-sm text-gray-600">
            <details className="cursor-pointer">
              <summary className="hover:text-gray-800">Le paiement est-il sécurisé ?</summary>
              <p className="mt-1 pl-4">Oui, nous utilisons Stripe, leader mondial du paiement sécurisé.</p>
            </details>
            <details className="cursor-pointer">
              <summary className="hover:text-gray-800">Puis-je payer en plusieurs fois ?</summary>
              <p className="mt-1 pl-4">Contactez-nous pour des options de paiement personnalisées.</p>
            </details>
          </div>
        </div>

        {/* Contact */}
        <div className="mt-4">
          <p className="text-xs text-gray-500">
            Questions ? Contactez-nous à{' '}
            <a href="mailto:support@easyfunnel.com" className="text-blue-600 hover:underline">
              support@easyfunnel.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}