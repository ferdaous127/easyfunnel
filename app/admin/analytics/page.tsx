'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, BarChart3, TrendingUp, Users, FileText, DollarSign, Eye } from 'lucide-react';

interface AnalyticsData {
  pageViews: {
    total: number;
    trend: number;
    data: Array<{ date: string; views: number }>;
  };
  conversions: {
    total: number;
    rate: number;
    trend: number;
  };
  revenue: {
    total: number;
    trend: number;
    data: Array<{ date: string; amount: number }>;
  };
  topPages: Array<{
    id: string;
    title: string;
    views: number;
    conversions: number;
    revenue: number;
  }>;
}

export default function AdminAnalyticsPage() {
  const router = useRouter();
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');

  useEffect(() => {
    // Simulation de données analytics
    const mockData: AnalyticsData = {
      pageViews: {
        total: 12547,
        trend: 15.3,
        data: [
          { date: '2024-02-01', views: 450 },
          { date: '2024-02-02', views: 523 },
          { date: '2024-02-03', views: 412 },
          { date: '2024-02-04', views: 678 },
          { date: '2024-02-05', views: 589 },
          { date: '2024-02-06', views: 734 },
          { date: '2024-02-07', views: 623 }
        ]
      },
      conversions: {
        total: 234,
        rate: 1.87,
        trend: 8.2
      },
      revenue: {
        total: 18670,
        trend: 22.5,
        data: [
          { date: '2024-02-01', amount: 1250 },
          { date: '2024-02-02', amount: 1890 },
          { date: '2024-02-03', amount: 2340 },
          { date: '2024-02-04', amount: 3120 },
          { date: '2024-02-05', amount: 2870 },
          { date: '2024-02-06', amount: 3200 },
          { date: '2024-02-07', amount: 4000 }
        ]
      },
      topPages: [
        { id: '1', title: 'Page de vente principale', views: 3456, conversions: 89, revenue: 8970 },
        { id: '2', title: 'Landing page promo', views: 2134, conversions: 45, revenue: 4500 },
        { id: '3', title: 'Page de contact', views: 1567, conversions: 23, revenue: 2300 }
      ]
    };

    setTimeout(() => {
      setData(mockData);
      setLoading(false);
    }, 1000);
  }, [timeRange]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-700">Chargement des analytics...</h2>
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push('/admin/dashboard')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour au dashboard
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Analytics détaillés</h1>
              <p className="text-sm text-gray-500">Vue d'ensemble de la plateforme</p>
            </div>
          </div>

          {/* Sélecteur de période */}
          <div className="flex gap-2">
            {(['7d', '30d', '90d'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1 rounded text-sm ${
                  timeRange === range
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {range === '7d' ? '7 jours' : range === '30d' ? '30 jours' : '90 jours'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Métriques principales */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Vues totales</p>
                <p className="text-3xl font-bold text-gray-900">{data.pageViews.total.toLocaleString()}</p>
                <p className="text-sm text-green-600 mt-1">+{data.pageViews.trend}% ce mois</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Eye className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Conversions</p>
                <p className="text-3xl font-bold text-gray-900">{data.conversions.total}</p>
                <p className="text-sm text-green-600 mt-1">{data.conversions.rate}% taux de conversion</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Revenus</p>
                <p className="text-3xl font-bold text-gray-900">{data.revenue.total.toLocaleString()}€</p>
                <p className="text-sm text-green-600 mt-1">+{data.revenue.trend}% ce mois</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <DollarSign className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Utilisateurs actifs</p>
                <p className="text-3xl font-bold text-gray-900">247</p>
                <p className="text-sm text-green-600 mt-1">+12 aujourd'hui</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Graphiques */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Graphique des vues */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Évolution des vues</h3>
            <div className="h-64 flex items-end justify-between gap-2">
              {data.pageViews.data.map((item, index) => (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div
                    className="bg-blue-500 w-full rounded-t"
                    style={{
                      height: `${(item.views / Math.max(...data.pageViews.data.map(d => d.views))) * 200}px`
                    }}
                  ></div>
                  <span className="text-xs text-gray-500 mt-2">
                    {new Date(item.date).getDate()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Graphique des revenus */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Évolution des revenus</h3>
            <div className="h-64 flex items-end justify-between gap-2">
              {data.revenue.data.map((item, index) => (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div
                    className="bg-green-500 w-full rounded-t"
                    style={{
                      height: `${(item.amount / Math.max(...data.revenue.data.map(d => d.amount))) * 200}px`
                    }}
                  ></div>
                  <span className="text-xs text-gray-500 mt-2">
                    {new Date(item.date).getDate()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top pages */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Pages les plus performantes</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Page
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Vues
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Conversions
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Revenus
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Taux
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {data.topPages.map((page) => (
                  <tr key={page.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{page.title}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{page.views.toLocaleString()}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{page.conversions}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{page.revenue.toLocaleString()}€</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {((page.conversions / page.views) * 100).toFixed(2)}%
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}