'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Heart, Users, Target, TrendingUp, Mail, Globe, Clock, Award } from 'lucide-react';
import Footer from '@/components/Footer';

// Interface pour les données du tenant (gardez celle existante)
interface TenantData {
  name: string;
  email: string;
  username: string;
  created_at: string;
  subscription: {
    plan: string;
    status: string;
  };
  stats: {
    totalPages: number;
    totalVisits: number;
    totalConversions: number;
    totalRevenue: number;
  };
  settings: {
    features: string[];
  };
}

export default function TenantLandingPage() {
  const params = useParams();
  const router = useRouter();
  const tenant = params?.tenant as string;
  const [loading, setLoading] = useState(true);
  const [tenantData, setTenantData] = useState<TenantData | null>(null);
  const [error, setError] = useState<string | null>(null);

  // ✅ AJOUT : Fonctions de navigation
const handleDashboardClick = () => {
  console.log('🚀 Navigation vers Dashboard pour:', tenant);
  router.push('/dashboard');
};

const handleCreatePageClick = () => {
  console.log('📝 Navigation vers Créer une page pour:', tenant);
  router.push('/dashboard/pages');
};

const handleFeatureClick = (feature: string) => {
  console.log('🔧 Utilisation de la fonctionnalité:', feature, 'pour:', tenant);
  
  switch (feature) {
    case 'landing-pages':
      router.push('/dashboard/pages');
      break;
    case 'analytics':
      router.push('/dashboard/analytics');
      break;
    case 'email-marketing':
      router.push('/dashboard/email');
      break;
    default:
      router.push('/dashboard');
  }
};

  useEffect(() => {
    const fetchTenantData = async () => {
      try {
        setLoading(true);
        
        console.log('🚀 Chargement des données pour:', tenant);
        
        const response = await fetch(`/api/tenants/${tenant}`, {
          credentials: 'include',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          }
        });
        
        console.log('📡 Statut de la réponse:', response.status);
        
        if (response.ok) {
          const data = await response.json();
          console.log('✅ Données reçues:', data);
          
          if (data.success && data.tenant) {
            setTenantData(data.tenant);
          } else {
            setError(data.message || `Tenant "${tenant}" non trouvé`);
          }
        } else {
          setError(`Erreur ${response.status}: Impossible de charger les données`);
        }
      } catch (error) {
        console.error('❌ Erreur lors du chargement du tenant:', error);
        setError('Erreur de connexion au serveur');
      } finally {
        setLoading(false);
      }
    };

    if (tenant) {
      fetchTenantData();
    }
  }, [tenant]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-100 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de votre espace {tenant}...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-100 to-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Oops!</h1>
          <p className="text-red-600 mb-6">{error}</p>
          <div className="space-y-3">
            <a 
              href="http://localhost:3000/register" 
              className="block bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-lg transition"
            >
              Retour à l'inscription
            </a>
            <button 
              onClick={() => window.location.reload()}
              className="block w-full bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition"
            >
              Réessayer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-pink-500 to-pink-600 p-2 rounded-xl">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Espace {tenantData?.name}</h1>
                <p className="text-sm text-gray-500">@{tenant}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                {tenantData?.subscription.plan.toUpperCase()}
              </span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">FREE</span>
            </div>
          </div>
        </div>
      </header>

      {/* Section héro */}
      <section className="py-16 px-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="mb-8">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              🎉 Félicitations {tenantData?.name} !
            </h2>
            <p className="text-xl text-pink-100 max-w-2xl mx-auto leading-relaxed">
              Votre compte EasyFunnel a été créé avec succès !
            </p>
            <div className="bg-white/20 rounded-lg p-4 inline-block">
              <p className="text-pink-100 font-medium">
                🔗 URL de votre espace : 
                <code className="bg-white/20 px-2 py-1 rounded ml-2 text-white">
                  {tenant}.localhost:3000
                </code>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistiques */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">Vos statistiques</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            <div className="bg-white rounded-lg shadow-md p-6 text-center border border-gray-100">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {tenantData?.stats.totalPages}
              </div>
              <div className="text-gray-600 font-medium flex items-center justify-center gap-2">
                <Globe className="w-4 h-4" />
                Pages créées
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 text-center border border-gray-100">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {tenantData?.stats.totalVisits.toLocaleString()}
              </div>
              <div className="text-gray-600 font-medium flex items-center justify-center gap-2">
                <Users className="w-4 h-4" />
                Visiteurs
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 text-center border border-gray-100">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {tenantData?.stats.totalConversions}
              </div>
              <div className="text-gray-600 font-medium flex items-center justify-center gap-2">
                <Target className="w-4 h-4" />
                Conversions
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 text-center border border-gray-100">
              <div className="text-3xl font-bold text-pink-600 mb-2">
                {tenantData?.stats.totalRevenue}€
              </div>
              <div className="text-gray-600 font-medium flex items-center justify-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Revenus
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fonctionnalités disponibles */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            Fonctionnalités disponibles
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tenantData?.settings.features.map((feature, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center gap-3 mb-4">
                  {feature === 'landing-pages' && <Globe className="w-6 h-6 text-pink-600" />}
                  {feature === 'analytics' && <TrendingUp className="w-6 h-6 text-blue-600" />}
                  {feature === 'email-marketing' && <Mail className="w-6 h-6 text-green-600" />}
                  <h4 className="font-semibold text-gray-800 capitalize">
                    {feature.replace('-', ' ')}
                  </h4>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  {feature === 'landing-pages' && 'Créez des pages de conversion optimisées'}
                  {feature === 'analytics' && 'Suivez vos performances en temps réel'}
                  {feature === 'email-marketing' && 'Automatisez vos campagnes email'}
                </p>
                {/* ✅ CORRECTION : Ajouter onClick */}
                <button 
                  className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded text-sm transition"
                  onClick={() => handleFeatureClick(feature)}
                >
                  Utiliser
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Actions principales */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-8">
            Prêt à commencer ?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* ✅ CORRECTION : Remplacer les liens par des boutons avec onClick */}
            <button 
              onClick={handleDashboardClick}
              className="block bg-pink-600 hover:bg-pink-700 text-white font-semibold px-8 py-4 rounded-lg transition text-lg shadow-lg w-full"
            >
              🚀 Accéder au Dashboard
            </button>
            
            <button 
              onClick={handleCreatePageClick}
              className="block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg transition text-lg shadow-lg w-full"
            >
              📝 Créer une page
            </button>
          </div>

          <div className="mt-8 text-sm text-gray-500 space-y-2">
            <p>
              <strong>Compte créé le :</strong> {new Date(tenantData?.created_at || '').toLocaleDateString('fr-FR')}
            </p>
            <p>
              <strong>Plan actuel :</strong> {tenantData?.subscription.plan} 
              <span className="ml-2 text-green-600">✓ Actif</span>
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="h-6 w-6 text-pink-500" />
            <span className="text-xl font-bold">EasyFunnel</span>
          </div>
          <p className="text-gray-400">
            Merci de faire confiance à EasyFunnel pour développer votre business !
          </p>
        </div>
      </footer>
    </div>
  );
    return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50">
      {/* Ton contenu existant */}
      
      {/* ✅ Remplacer l'ancien footer par le nouveau */}
      <Footer />
    </div>
  );
}