'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Package, Users, BarChart3, Mail, TrendingUp, Eye, MousePointer } from 'lucide-react';

interface DashboardStats {
  pagesCreated: number;
  totalVisitors: number;
  totalConversions: number;
  totalRevenue: number;
  conversionRate: number;
  // ✅ AJOUT : Statistiques produits
  totalProducts?: number;
  activeProducts?: number;
  monthlyRevenue?: number;
}

export default function Dashboard() {
  const params = useParams();
  const router = useRouter();
  const tenant = params?.tenant as string;

  const [stats, setStats] = useState<DashboardStats>({
    pagesCreated: 0,
    totalVisitors: 0,
    totalConversions: 0,
    totalRevenue: 0,
    conversionRate: 0,
    // ✅ VALEURS PAR DÉFAUT
    totalProducts: 0,
    activeProducts: 0,
    monthlyRevenue: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // ✅ RÉCUPÉRER LES STATS DASHBOARD
        const response = await fetch('/api/dashboard/stats');
        if (response.ok) {
          const result = await response.json();
          if (result.success) {
            setStats(result.data);
            console.log('📊 Statistiques chargées:', result.data);
          }
        } else {
          console.error('❌ Erreur lors du chargement des statistiques');
        }

        // ✅ RÉCUPÉRER LES STATS PRODUITS SÉPARÉMENT
        const productsResponse = await fetch('/api/products');
        if (productsResponse.ok) {
          const productsResult = await productsResponse.json();
          if (productsResult.success) {
            const products = productsResult.data;
            const productStats = {
              totalProducts: products.length,
              activeProducts: products.filter((p: any) => p.active).length,
              monthlyRevenue: products.reduce((sum: number, p: any) => sum + (p.revenue || 0), 0)
            };
            
            // ✅ FUSIONNER LES STATS
            setStats(prevStats => ({
              ...prevStats,
              ...productStats
            }));
          }
        }
      } catch (error) {
        console.error('❌ Erreur de connexion:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0
    }).format(num);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement du dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard - {tenant}</h1>
        <p className="text-gray-600">Vue d'ensemble de votre espace EasyFunnel</p>
      </div>

      {/* Statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Pages créées */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pages créées</p>
              <p className="text-2xl font-bold text-gray-900">{formatNumber(stats.pagesCreated)}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-xs text-green-600 mt-2">+1 cette semaine</p>
        </div>

        {/* Visiteurs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Visiteurs</p>
              <p className="text-2xl font-bold text-gray-900">{formatNumber(stats.totalVisitors)}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">Taux de conversion {stats.conversionRate}%</p>
        </div>

        {/* Conversions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Conversions</p>
              <p className="text-2xl font-bold text-gray-900">{formatNumber(stats.totalConversions)}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <MousePointer className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-xs text-purple-600 mt-2">+3 aujourd'hui</p>
        </div>

        {/* Revenus */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Revenus</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.totalRevenue)}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <p className="text-xs text-orange-600 mt-2">3 campagnes actives</p>
        </div>
      </div>

      {/* Actions rapides */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {/* Pages */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Pages</h3>
              <p className="text-sm text-gray-500">Créer et gérer vos pages</p>
            </div>
          </div>
          <button
            onClick={() => router.push(`/s/${tenant}/dashboard/pages`)}
            className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors"
          >
            Gérer les pages +
          </button>
        </div>

        {/* Leads */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Leads</h3>
              <p className="text-sm text-gray-500">Prospects contactés</p>
            </div>
          </div>
          <button
            onClick={() => router.push(`/s/${tenant}/dashboard/leads`)}
            className="w-full bg-green-50 hover:bg-green-100 text-green-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors"
          >
            Gérer vos prospects et contacts 📧
          </button>
        </div>

        {/* Analytics */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Analytics</h3>
              <p className="text-sm text-gray-500">Voir vos statistiques</p>
            </div>
          </div>
          <button
            onClick={() => router.push(`/s/${tenant}/dashboard/analytics`)}
            className="w-full bg-purple-50 hover:bg-purple-100 text-purple-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors"
          >
            Analyser les performances 📊
          </button>
        </div>

        {/* Email Marketing */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
              <Mail className="w-6 h-6 text-pink-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Email Marketing</h3>
              <p className="text-sm text-gray-500">Gérer ses campagnes</p>
            </div>
          </div>
          <button
            onClick={() => router.push(`/s/${tenant}/dashboard/email-marketing`)}
            className="w-full bg-pink-50 hover:bg-pink-100 text-pink-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors"
          >
            Créer une campagne +
          </button>
        </div>

        {/* ✅ SECTION PRODUITS AJOUTÉE */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Produits</h3>
              <p className="text-sm text-gray-500">Gérer vos ebooks et abonnements</p>
            </div>
          </div>
          
          <div className="space-y-2 mb-4">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-600">Produits actifs</span>
              <span className="font-medium text-gray-900">{stats.activeProducts || 0}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-600">Revenus ce mois</span>
              <span className="font-medium text-green-600">{formatCurrency(stats.monthlyRevenue || 0)}</span>
            </div>
          </div>
          
          <button
            onClick={() => router.push(`/s/${tenant}/dashboard/products`)}
            className="w-full bg-orange-50 hover:bg-orange-100 text-orange-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
          >
            <Package className="w-4 h-4" />
            Gérer les produits
          </button>
        </div>
      </div>

      {/* Activité récente */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-800 mb-4">Activité récente</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-sm text-gray-600">1 nouvelle page(s) créée(s) cette semaine</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">0 nouveaux lead(s) aujourd'hui</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <span className="text-sm text-gray-600">3 campagne(s) email active(s)</span>
          </div>
        </div>
      </div>
    </div>
  );
}