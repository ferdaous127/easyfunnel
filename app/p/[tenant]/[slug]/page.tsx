'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Mail } from 'lucide-react';

interface PageData {
  id: string;
  title: string;
  content: string;
  slug: string;
  published: boolean;
  views: number;
  conversions: number;
  conversionRate: number;
  created_at: string;
  updated_at: string;
  tenant?: string;
}

export default function PublicPage() {
  const params = useParams();
  const tenant = params?.tenant as string;
  const slug = params?.slug as string;

  const [page, setPage] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ✅ États pour la gestion des leads et des paiements
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [leadData, setLeadData] = useState({ name: '', email: '' });
  const [customerData, setCustomerData] = useState({ name: '', email: '' });
  const [submitting, setSubmitting] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  // Charger la page
  useEffect(() => {
    const fetchPage = async () => {
      try {
        console.log('🔍 Chargement de la page:', { tenant, slug });
        
        const response = await fetch(`/api/p/${tenant}/${slug}`, {
          method: 'GET',
          headers: {
            'Cache-Control': 'no-cache'
          }
        });

        if (response.ok) {
          const data = await response.json();
          console.log('✅ Données reçues:', data);
          if (data.success && data.data) {
            setPage(data.data);
          } else {
            setError(data.message || 'Page non trouvée');
          }
        } else {
          const errorText = await response.text();
          console.log('❌ Erreur réponse:', errorText);
          throw new Error('Page non accessible');
        }
      } catch (err) {
        console.error('❌ Erreur lors du chargement:', err);
        setError(err instanceof Error ? err.message : 'Erreur de chargement');
      } finally {
        setLoading(false);
      }
    };

    if (tenant && slug) {
      fetchPage();
    }
  }, [tenant, slug]);

  // ✅ Fonction pour initier un paiement Stripe
  const initiatePayment = async (productData: {
    productId: string;
    customerName: string;
    customerEmail: string;
  }) => {
    try {
      console.log('💳 Initiation du paiement...', productData);
      setPaymentLoading(true);

      // Validation côté client
      if (!productData.customerEmail.includes('@')) {
        throw new Error('Email invalide');
      }
      
      if (!productData.customerName.trim()) {
        throw new Error('Nom requis');
      }

      // Appel à l'API checkout
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({
          productId: productData.productId,
          customerName: productData.customerName,
          customerEmail: productData.customerEmail,
          pageId: page?.id,
          tenant: tenant
        })
      });

      const result = await response.json();

      if (result.success && result.checkoutUrl) {
        console.log('✅ Redirection vers Stripe Checkout:', result.checkoutUrl);
        
        // Feedback utilisateur
        const successMessage = document.createElement('div');
        successMessage.style.cssText = `
          position: fixed;
          top: 20px;
          right: 20px;
          background: #10b981;
          color: white;
          padding: 15px 25px;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          z-index: 1000;
          font-weight: 500;
        `;
        successMessage.innerHTML = '🚀 Redirection vers le paiement...';
        document.body.appendChild(successMessage);
        
        setTimeout(() => {
          document.body.removeChild(successMessage);
        }, 2000);
        
        // Redirection vers Stripe
        window.location.href = result.checkoutUrl;
      } else {
        throw new Error(result.message || 'Erreur lors de la création du paiement');
      }

    } catch (error) {
      console.error('❌ Erreur de paiement:', error);
      
      // Affichage d'erreur
      const errorMessage = document.createElement('div');
      errorMessage.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ef4444;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        z-index: 1000;
        font-weight: 500;
      `;
      errorMessage.innerHTML = `❌ ${error instanceof Error ? error.message : 'Erreur inconnue'}`;
      document.body.appendChild(errorMessage);
      
      setTimeout(() => {
        document.body.removeChild(errorMessage);
      }, 5000);
    } finally {
      setPaymentLoading(false);
    }
  };

  // ✅ Fonction pour gérer les clics sur les boutons
  const handleButtonClick = (buttonElement: HTMLElement) => {
    const buttonText = buttonElement.textContent?.trim().toLowerCase() || '';
    
    // ✅ DÉTECTION SPÉCIFIQUE pour les boutons d'abonnement
    if (buttonText.includes('abonne') || 
        buttonText.includes('abonnement') ||
        buttonText.includes('souscrire') ||
        buttonText.includes('commencer maintenant') || 
        buttonText.includes('acheter') || 
        buttonText.includes('€') ||
        buttonText.includes('payer')) {
      
      console.log('💳 Bouton de paiement/abonnement détecté:', buttonText);
      setShowPaymentModal(true);
    } else {
      // Pour les autres boutons, ouvrir le formulaire de lead
      console.log('📧 Bouton de lead détecté:', buttonText);
      setShowLeadForm(true);
    }
  };

  // ✅ Fonction pour soumettre le lead
  const submitLead = async () => {
    if (!leadData.name.trim() || !leadData.email.trim()) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    try {
      setSubmitting(true);
      console.log('📧 Soumission du lead:', leadData);

      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: leadData.name,
          email: leadData.email,
          page_id: page?.id,
          page_title: page?.title,
          source: 'button_click'
        })
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          console.log('✅ Lead enregistré:', result.data);
          setLeadSubmitted(true);
          setShowLeadForm(false);
          
          // Réinitialiser le formulaire
          setLeadData({ name: '', email: '' });
        } else {
          alert(result.message || 'Erreur lors de l\'enregistrement');
        }
      } else {
        alert('Erreur lors de l\'enregistrement du lead');
      }
    } catch (error) {
      console.error('❌ Erreur:', error);
      alert('Erreur de connexion');
    } finally {
      setSubmitting(false);
    }
  };

  // ✅ Fonction pour soumettre le paiement
  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    console.log('🚀 === DÉBUT PROCESSUS PAIEMENT ===');
    console.log('📝 customerData:', customerData);
    
    // Validation
    if (!customerData.name.trim() || !customerData.email.trim()) {
      console.log('❌ Validation échoue - champs vides');
      alert('Veuillez remplir tous les champs');
      return;
    }

    if (!customerData.email.includes('@')) {
      console.log('❌ Email invalide');
      alert('Veuillez entrer un email valide');
      return;
    }

    console.log('✅ Validation réussie');
    setPaymentLoading(true);

    try {
      console.log('📤 Envoi de la requête vers /api/checkout...');
      
      const requestBody = {
        productId: 'demo_subscription_1', // ✅ ID pour abonnement
        customerName: customerData.name.trim(),
        customerEmail: customerData.email.trim(),
        pageId: page?.id,
        tenant: tenant
      };

      console.log('📦 Corps de la requête:', JSON.stringify(requestBody, null, 2));

      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(requestBody)
      });

      console.log('📡 Statut de la réponse:', response.status);
      console.log('📊 Headers de la réponse:', Object.fromEntries(response.headers));

      if (!response.ok) {
        const errorText = await response.text();
        console.log('❌ Réponse d\'erreur brute:', errorText);
        throw new Error(`Erreur HTTP ${response.status}: ${errorText}`);
      }

      const result = await response.json();
      console.log('✅ === RÉPONSE JSON COMPLÈTE ===');
      console.log(JSON.stringify(result, null, 2));

      if (result.success && result.checkoutUrl) {
        console.log('🚀 === REDIRECTION VERS STRIPE ===');
        console.log('URL:', result.checkoutUrl);
        
        // Fermer le modal d'abord
        setShowPaymentModal(false);
        setPaymentLoading(false);
        
        // Attendre un peu puis rediriger
        setTimeout(() => {
          console.log('🔗 Redirection vers Stripe...');
          window.location.href = result.checkoutUrl;
        }, 500);
        
      } else {
        console.log('❌ Pas de redirection - détails:', {
          success: result.success,
          checkoutUrl: result.checkoutUrl,
          message: result.message,
          fullResult: result
        });
        throw new Error(result.message || 'Erreur lors de la création du paiement');
      }

    } catch (error) {
      console.error('❌ === ERREUR DÉTAILLÉE ===');
      console.error('Type:', error instanceof Error ? error.constructor.name : typeof error);
      console.error('Message:', error instanceof Error ? error.message : String(error));
      console.error('Stack:', error instanceof Error ? error.stack : 'No stack trace');
      
      alert(`Erreur: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
      setPaymentLoading(false);
    }
  };

  // ✅ DÉTECTION DES BOUTONS AMÉLIORÉE
  useEffect(() => {
    if (page?.content) {
      console.log('🔧 Mise en place de la détection des boutons...');
      
      let clickCount = 0;
      const maxClicks = 1;
      
      const handleDocumentClick = (e: Event) => {
        const target = e.target as HTMLElement;
        
        // Éviter les clics multiples rapides
        clickCount++;
        if (clickCount > maxClicks) {
          console.log('🚫 Clic ignoré (trop de clics rapides)');
          setTimeout(() => { clickCount = 0; }, 1000);
          return;
        }
        
        console.log('🖱️ Clic détecté sur:', target.tagName, target.textContent?.trim());
        
        // Chercher le bouton le plus proche
        const button = target.closest('button') || 
                     (target.tagName === 'BUTTON' ? target : null);
        
        if (button) {
          e.preventDefault();
          e.stopPropagation();
          console.log('🎯 Bouton trouvé:', button.textContent?.trim());
          
          // Reset click count après action
          setTimeout(() => { clickCount = 0; }, 500);
          handleButtonClick(button);
          return;
        }
        
        // Reset click count si pas de bouton
        setTimeout(() => { clickCount = 0; }, 200);
      };
      
      // Attacher l'event listener
      const timer = setTimeout(() => {
        document.addEventListener('click', handleDocumentClick, { 
          capture: true, 
          once: false 
        });
        console.log('✅ Event listener attaché au document');
      }, 1000);
      
      return () => {
        clearTimeout(timer);
        document.removeEventListener('click', handleDocumentClick, true);
        console.log('🧹 Event listener supprimé');
      };
    }
  }, [page?.content]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de la page...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Page non trouvée</h1>
          <p className="text-gray-600 mb-6">{error}</p>
        </div>
      </div>
    );
  }

  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">📄</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Page non trouvée</h1>
          <p className="text-gray-600">Page non accessible</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Message de succès pour les leads */}
      {leadSubmitted && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 mx-4 mt-4 rounded-lg">
          <div className="flex items-center">
            <span className="text-2xl mr-3">✅</span>
            <div>
              <strong className="font-bold">Merci !</strong>
              <span className="block sm:inline"> Vous êtes maintenant inscrit à notre newsletter.</span>
            </div>
          </div>
        </div>
      )}

      {/* Contenu de la page */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div 
          className="bg-white rounded-lg shadow-sm p-8 min-h-[600px]"
          dangerouslySetInnerHTML={{ __html: page.content }}
        />
      </div>

      {/* ✅ Modal pour le paiement/abonnement */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Finaliser votre abonnement</h3>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Votre nom complet
                </label>
                <input
                  type="text"
                  value={customerData.name}
                  onChange={(e) => setCustomerData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Votre nom"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Votre email
                </label>
                <input
                  type="email"
                  value={customerData.email}
                  onChange={(e) => setCustomerData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="votre@email.com"
                  required
                />
              </div>
              
              <div className="bg-blue-50 rounded-lg p-3">
                <p className="text-sm text-blue-700">
                  🔒 Paiement sécurisé par Stripe. Vous serez redirigé vers une page de paiement sécurisée.
                </p>
              </div>
              
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                  disabled={paymentLoading}
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={paymentLoading || !customerData.name.trim() || !customerData.email.trim()}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-lg transition"
                >
                  {paymentLoading ? '🔄 Traitement...' : '💳 Payer maintenant'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ✅ Modal pour les leads */}
      {showLeadForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Restez informé</h3>
              <button
                onClick={() => setShowLeadForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Votre nom
                </label>
                <input
                  type="text"
                  value={leadData.name}
                  onChange={(e) => setLeadData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Votre nom"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Votre email
                </label>
                <input
                  type="email"
                  value={leadData.email}
                  onChange={(e) => setLeadData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="votre@email.com"
                />
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setShowLeadForm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                  disabled={submitting}
                >
                  Annuler
                </button>
                <button
                  onClick={submitLead}
                  disabled={submitting || !leadData.name.trim() || !leadData.email.trim()}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-lg transition"
                >
                  {submitting ? 'Inscription...' : "S'inscrire"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ✅ Overlay de chargement pour les paiements */}
      {paymentLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg p-6 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-700">Redirection vers le paiement...</p>
          </div>
        </div>
      )}
    </div>
  );
}