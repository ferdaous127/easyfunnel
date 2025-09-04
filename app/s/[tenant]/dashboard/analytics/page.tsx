'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { 
  TrendingUp, 
  Users, 
  Target, 
  Eye, 
  Clock, 
  ArrowUp,
  ArrowDown,
  MousePointer,
  Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/button';

// Interface pour les données d'analytics
interface AnalyticsData {
  overview: {
    totalVisitors: number;
    totalPageViews: number;
    conversionRate: number;
    averageTimeOnSite: string;
    bounceRate: number;
  };
  trends: {
    visitors: { current: number; previous: number; change: number };
    pageViews: { current: number; previous: number; change: number };
    conversions: { current: number; previous: number; change: number };
    revenue: { current: number; previous: number; change: number };
  };
  topPages: Array<{
    id: string;
    title: string;
    slug: string;
    views: number;
    conversions: number;
    conversionRate: number;
  }>;
  chartData: Array<{
    date: string;
    visitors: number;
    pageViews: number;
    conversions: number;
  }>;
}

export default function AnalyticsPage() {
  const params = useParams();
  const tenant = params?.tenant as string;
  
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [dateRange, setDateRange] = useState('7d'); // 7d, 30d, 90d

  // Fonction pour récupérer les données analytics
useEffect(() => {
  const fetchAnalytics = async () => {
    try {
      setLoading(true);

      // ✅ CORRECTION : Vérifier si l'API existe avant d'appeler
      try {
        const request = await fetch(`${process.env.NEXT_PUBLIC_API_URL || ''}/api/analytics`, {
          method: 'GET',
          credentials: 'include'
        });

        if (request.ok) {
          const response = await request.json();
          setData(response.data);
        } else {
          // Utiliser les données de démonstration
          setData(getDemoData());
        }
      } catch (fetchError) {
        console.log('📊 API analytics non disponible, utilisation des données de démo');
        setData(getDemoData());
      }
    } catch (error) {
      console.error('Erreur lors du chargement des analytics:', error);
      // Données de démonstration par défaut
      setData(getDemoData());
    } finally {
      setLoading(false);
    }
  };

  fetchAnalytics();
}, [dateRange]);

  // Données de démonstration
  const getDemoData = (): AnalyticsData => ({
    overview: {
      totalVisitors: 1247,
      totalPageViews: 3891,
      conversionRate: 4.2,
      averageTimeOnSite: '2m 34s',
      bounceRate: 68.5
    },
    trends: {
      visitors: { current: 1247, previous: 1089, change: 14.5 },
      pageViews: { current: 3891, previous: 3567, change: 9.1 },
      conversions: { current: 52, previous: 41, change: 26.8 },
      revenue: { current: 2847, previous: 2234, change: 27.4 }
    },
    topPages: [
      {
        id: '1',
        title: 'Page de vente principale',
        slug: 'vente-principale',
        views: 1234,
        conversions: 23,
        conversionRate: 1.9
      },
      {
        id: '2',
        title: 'Landing page formation',
        slug: 'formation-marketing',
        views: 856,
        conversions: 18,
        conversionRate: 2.1
      },
      {
        id: '3',
        title: 'Ebook gratuit',
        slug: 'ebook-gratuit',
        views: 542,
        conversions: 8,
        conversionRate: 1.5
      }
    ],
    chartData: [
      { date: '2024-01-01', visitors: 145, pageViews: 234, conversions: 5 },
      { date: '2024-01-02', visitors: 167, pageViews: 289, conversions: 7 },
      { date: '2024-01-03', visitors: 134, pageViews: 198, conversions: 4 },
      { date: '2024-01-04', visitors: 189, pageViews: 324, conversions: 9 },
      { date: '2024-01-05', visitors: 201, pageViews: 387, conversions: 12 },
      { date: '2024-01-06', visitors: 178, pageViews: 298, conversions: 8 },
      { date: '2024-01-07', visitors: 233, pageViews: 445, conversions: 15 }
    ]
  });

  // Fonction pour formater les changements
  const formatChange = (change: number) => {
    const isPositive = change >= 0;
    return (
      <span className={`flex items-center gap-1 text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
        {isPositive ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
        {Math.abs(change).toFixed(1)}%
      </span>
    );
  };

  return (
    <div className="">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-3xl font-semibold text-gray-800">Analytics</h1>
              <p className="text-gray-500">Suivez vos performances</p>
            </div>
          </div>
          <Link 
            href={`/s/${tenant}/dashboard`}
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            ← Dashboard
          </Link>
        </div>

        {/* Sélecteur de période */}
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">Vue d'ensemble</h2>
          <div className="flex gap-2">
            {[
              { value: '7d', label: '7 jours' },
              { value: '30d', label: '30 jours' },
              { value: '90d', label: '90 jours' }
            ].map((period) => (
              <Button
                key={period.value}
                variant={dateRange === period.value ? "default" : "outline"}
                size="sm"
                onClick={() => setDateRange(period.value)}
                className={dateRange === period.value ? "bg-blue-600 hover:bg-blue-700" : ""}
              >
                {period.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Métriques principales */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Visiteurs uniques</h3>
              <Eye className="h-4 w-4 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-2">
              {loading ? '...' : data?.overview.totalVisitors.toLocaleString()}
            </div>
            <div className="flex items-center gap-2">
              {!loading && formatChange(data?.trends.visitors.change || 0)}
              <span className="text-xs text-gray-500">vs période précédente</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Pages vues</h3>
              <Users className="h-4 w-4 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-2">
              {loading ? '...' : data?.overview.totalPageViews.toLocaleString()}
            </div>
            <div className="flex items-center gap-2">
              {!loading && formatChange(data?.trends.pageViews.change || 0)}
              <span className="text-xs text-gray-500">vs période précédente</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Taux de conversion</h3>
              <Target className="h-4 w-4 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-2">
              {loading ? '...' : `${data?.overview.conversionRate}%`}
            </div>
            <div className="flex items-center gap-2">
              {!loading && formatChange(data?.trends.conversions.change || 0)}
              <span className="text-xs text-gray-500">vs période précédente</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Temps moyen</h3>
              <Clock className="h-4 w-4 text-orange-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-2">
              {loading ? '...' : data?.overview.averageTimeOnSite}
            </div>
            <div className="text-xs text-gray-500">
              Taux de rebond: {loading ? '...' : `${data?.overview.bounceRate}%`}
            </div>
          </div>
        </div>

        {/* Graphique de tendance */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Évolution du trafic</h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <div className="text-center">
              <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500 font-medium">Graphique de tendance</p>
              <p className="text-sm text-gray-400">Les données seront affichées ici</p>
            </div>
          </div>
        </div>

        {/* Tableau des pages populaires */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Pages les plus populaires</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 font-medium text-gray-700">Page</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Vues</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Conversions</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Taux</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center text-gray-500">
                      Chargement des analytics...
                    </td>
                  </tr>
                ) : (
                  data?.topPages.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-6 text-center text-gray-500">
                        <div className="text-center">
                          <Eye className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucune donnée disponible</h3>
                          <p className="text-gray-600 mb-6">Créez votre première page pour voir les statistiques</p>
                          <Link href={`/s/${tenant}/dashboard/pages`}>
                            <Button className="bg-blue-600 hover:bg-blue-700">
                              Créer une page
                            </Button>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    data?.topPages.map((page) => (
                      <tr key={page.id} className="border-t border-gray-200 hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div>
                            <div className="font-medium text-gray-900">{page.title}</div>
                            <div className="text-sm text-gray-500">/{page.slug}</div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-gray-600">{page.views.toLocaleString()}</td>
                        <td className="px-4 py-3 text-gray-600">{page.conversions}</td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            {page.conversionRate}%
                          </span>
                        </td>
                        <td className="px-4 py-3">
                       {/* ✅ CORRECTION : Utiliser l'URL relative */}
                          <Link 
                            href={`/pages/${page.id}`}
                            className="text-pink-600 hover:text-pink-800 text-sm font-medium"
                          >
                          Voir la page
                          </Link>
                        </td>

                      </tr>
                    ))
                  )
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Métriques additionnelles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenus générés</h3>
            <div className="text-3xl font-bold text-green-600 mb-2">
              {loading ? '...' : `${data?.trends.revenue.current.toLocaleString()}€`}
            </div>
            <div className="flex items-center gap-2">
              {!loading && formatChange(data?.trends.revenue.change || 0)}
              <span className="text-sm text-gray-500">vs période précédente</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Conversions totales</h3>
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {loading ? '...' : data?.trends.conversions.current}
            </div>
            <div className="flex items-center gap-2">
              {!loading && formatChange(data?.trends.conversions.change || 0)}
              <span className="text-sm text-gray-500">vs période précédente</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}