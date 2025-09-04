'use client';

import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';

interface PageData {
  id: string;
  title: string;
  slug: string;
  content: string;
  published: boolean;
  views: number;
  conversions: number;
  conversionRate: number;
  created_at: string;
  updated_at: string;
}

export default function PageView() {
  const params = useParams();
  const searchParams = useSearchParams();
  const tenant = params?.tenant as string;
  const pageId = params?.id as string;
  
  // ✅ NOUVEAU : Détecter le paramètre de succès
  const isNewlyCreated = searchParams.get('success') === 'created';
  const [showSuccessMessage, setShowSuccessMessage] = useState(isNewlyCreated);
  
  // ✅ NOUVEAU : État pour le toast de copie
  const [showCopyToast, setShowCopyToast] = useState(false);
  
  // ✅ AJOUT : Logs de debug
  console.log('🔍 PageView - Params:', params);
  console.log('🔍 PageView - Tenant:', tenant);
  console.log('🔍 PageView - PageId:', pageId);
  console.log('🔍 PageView - IsNewlyCreated:', isNewlyCreated);
  
  const [pageData, setPageData] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ✅ NOUVEAU : Masquer le message de succès après 5 secondes
  useEffect(() => {
    if (showSuccessMessage) {
      const timer = setTimeout(() => {
        setShowSuccessMessage(false);
        // Nettoyer l'URL en supprimant le paramètre success
        if (typeof window !== 'undefined') {
          const newUrl = window.location.pathname;
          window.history.replaceState({}, '', newUrl);
        }
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [showSuccessMessage]);

  useEffect(() => {
    const fetchPage = async () => {
      try {
        setLoading(true);
        console.log('🔍 Chargement de la page:', pageId);
        
        const response = await fetch(`/api/pages/${pageId}`, {
          method: 'GET',
          credentials: 'include'
        });
        
        console.log('📡 Statut de la réponse:', response.status);
        
        if (response.ok) {
          const data = await response.json();
          console.log('✅ Données reçues:', data);
          
          if (data.success && data.data) {
            setPageData(data.data);
          } else {
            setError(data.message || 'Page non trouvée');
          }
        } else {
          setError(`Erreur ${response.status}: Impossible de charger la page`);
        }
      } catch (error) {
        console.error('❌ Erreur lors du chargement:', error);
        setError('Erreur de connexion au serveur');
      } finally {
        setLoading(false);
      }
    };

    if (pageId) {
      fetchPage();
    }
  }, [pageId]);

  // ✅ CORRECTION : Fonction de copie avec toast élégant
  const copyShareLink = () => {
    if (!pageData?.slug) {
      alert('Cette page n\'a pas de slug défini');
      return;
    }
    
    // Générer le lien de partage public
    const shareUrl = `${window.location.origin}/p/${tenant}/${pageData.slug}`;
    
    navigator.clipboard.writeText(shareUrl)
      .then(() => {
        // ✅ NOUVEAU : Afficher le toast au lieu de l'alerte
        setShowCopyToast(true);
        // Masquer automatiquement après 3 secondes
        setTimeout(() => setShowCopyToast(false), 3000);
      })
      .catch(() => {
        // Fallback pour les navigateurs anciens
        const textArea = document.createElement('textarea');
        textArea.value = shareUrl;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        setShowCopyToast(true);
        setTimeout(() => setShowCopyToast(false), 3000);
      });
  };

  // ✅ NOUVELLE FONCTION : Ouvrir le lien de partage public
  const openShareLink = () => {
    if (!pageData?.slug) {
      alert('Cette page n\'a pas de slug défini');
      return;
    }
    
    const shareUrl = `${window.location.origin}/p/${tenant}/${pageData.slug}`;
    window.open(shareUrl, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de la page...</p>
        </div>
      </div>
    );
  }

  if (error || !pageData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-6xl mb-4">😞</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Page non trouvée</h1>
          <p className="text-gray-600 mb-6">{error || 'Cette page n\'existe pas ou a été supprimée.'}</p>
          <div className="space-y-3">
            <Link
              href={`/s/${tenant}/dashboard/pages`}
              className="block bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-lg transition"
            >
              Retour aux pages
            </Link>
            <Link
              href={`/s/${tenant}/dashboard`}
              className="block bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition"
            >
              Retour au dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ✅ NOUVEAU : Toast de copie élégant */}
      {showCopyToast && (
        <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top-2 fade-in duration-300">
          <div className="bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="font-medium">Lien copié avec succès !</span>
            <button 
              onClick={() => setShowCopyToast(false)}
              className="ml-2 text-green-200 hover:text-white"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* ✅ NOUVEAU : Message de succès pour la création */}
      {showSuccessMessage && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-4 mx-4 mt-4 relative">
          <div className="flex items-center">
            <span className="text-2xl mr-3">🎉</span>
            <div>
              <strong className="font-bold">Félicitations !</strong>
              <span className="block sm:inline"> Votre page a été créée avec succès.</span>
            </div>
            <button
              onClick={() => setShowSuccessMessage(false)}
              className="absolute top-0 bottom-0 right-0 px-4 py-3 text-green-700 hover:text-green-900"
            >
              <span className="sr-only">Fermer</span>
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Header avec navigation */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Link
                href={`/s/${tenant}/dashboard/pages`}
                className="text-gray-600 hover:text-pink-600 transition-colors"
              >
                ← Retour aux pages
              </Link>
              <div>
                <h1 className="text-xl font-semibold text-gray-800">{pageData.title}</h1>
                <p className="text-sm text-gray-500">ID: {pageData.id} • Slug: {pageData.slug}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                pageData.published 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {pageData.published ? '✅ Publié' : '📝 Brouillon'}
              </span>
              
              <Link
                href={`/s/${tenant}/pages/${pageData.id}`}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition text-sm"
              >
                ✏️ Éditer
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ NOUVEAU : Message d'encouragement pour nouvelle page */}
      {isNewlyCreated && pageData && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
            <div className="flex items-start">
              <div className="text-3xl mr-4">🚀</div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800 mb-2">
                  Votre page "{pageData.title}" est prête !
                </h3>
                <p className="text-blue-700 mb-4">
                  Vous pouvez maintenant commencer à personnaliser le contenu de votre page.
                </p>
                <div className="flex gap-3">
                  <Link
                    href={`/s/${tenant}/pages/${pageData.id}`}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition text-sm"
                  >
                    ✏️ Personnaliser maintenant
                  </Link>
                  <Link
                    href={`/s/${tenant}/dashboard/pages`}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition text-sm"
                  >
                    📋 Retour à la liste
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Statistiques rapides */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-blue-600">{pageData.views}</div>
            <div className="text-sm text-gray-600">Vues totales</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-green-600">{pageData.conversions}</div>
            <div className="text-sm text-gray-600">Conversions</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-purple-600">{pageData.conversionRate}%</div>
            <div className="text-sm text-gray-600">Taux de conversion</div>
          </div>
        </div>

        {/* Contenu de la page */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b">
            <h2 className="text-lg font-semibold text-gray-800">Aperçu de la page</h2>
            <p className="text-sm text-gray-600">Voici comment votre page apparaît aux visiteurs</p>
          </div>
          
          {/* Rendu du contenu HTML */}
          <div className="p-6">
            <div 
              className="prose max-w-none"
              dangerouslySetInnerHTML={{ __html: pageData.content }}
            />
          </div>
        </div>

        
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Actions rapides</h3>
            <div className="space-y-3">
              <Link
                href={`/s/${tenant}/pages/${pageData.id}`}
                className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center px-4 py-3 rounded-lg transition"
              >
                ✏️ Éditer cette page
              </Link>
              
              {/* ✅ CORRECTION : Utiliser la nouvelle fonction */}
              <button 
                onClick={copyShareLink}
                disabled={!pageData?.slug}
                className="block w-full bg-gray-600 hover:bg-gray-700 disabled:bg-gray-400 text-white text-center px-4 py-3 rounded-lg transition"
              >
                🔗 Copier le lien de partage
              </button>
              
              {/* ✅ NOUVEAU : Bouton pour ouvrir la page publique */}
              <button 
                onClick={openShareLink}
                disabled={!pageData?.slug || !pageData?.published}
                className="block w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white text-center px-4 py-3 rounded-lg transition"
              >
                🌐 Voir la page publique
              </button>
              
              <Link
                href={`/s/${tenant}/dashboard/pages`}
                className="block w-full bg-gray-500 hover:bg-gray-600 text-white text-center px-4 py-3 rounded-lg transition"
              >
                📋 Retour à la liste
              </Link>
            </div>
            
            {/* ✅ NOUVEAU : Message d'information */}
            {pageData?.slug && (
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-blue-800 text-sm mb-2">
                  <strong>Lien de partage :</strong>
                </p>
                <code className="text-xs text-blue-600 break-all">
                  {typeof window !== 'undefined' ? `${window.location.origin}/p/${tenant}/${pageData.slug}` : `[URL]/p/${tenant}/${pageData.slug}`}
                </code>
                {!pageData.published && (
                  <p className="text-orange-600 text-xs mt-2">
                    ⚠️ Cette page doit être publiée pour être accessible au public
                  </p>
                )}
              </div>
            )}
            
            {!pageData?.slug && (
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-yellow-800 text-sm">
                  ⚠️ Cette page n'a pas de slug défini. Éditez la page pour ajouter un slug et pouvoir la partager.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    
  );
}