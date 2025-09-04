'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, TrendingUp, DollarSign, Users, Download, Package, BarChart3, PieChart } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Cell, Pie } from 'recharts';

interface ProductAnalytics {
  productId: string;
  productName: string;
  productType: string;
  overview: {
    totalSales: number;
    totalRevenue: number;
    conversionRate: number;
    totalDownloads: number;
    refundRate: number;
  };
  salesChart: Array<{
    date: string;
    sales: number;
    revenue: number;
  }>;
  topPages: Array<{
    pageId: string;
    pageTitle: string;
    views: number;
    conversions: number;
    conversionRate: number;
    revenue: number;
  }>;
  customerSegments: Array<{
    name: string;
    value: number;
    percentage: number;
  }>;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export default function ProductAnalyticsPage() {
  const params = useParams();
  const router = useRouter();
  const tenant = params?.tenant as string;
  const productId = params?.id as string;

  const [analytics, setAnalytics] = useState<ProductAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState('30d');

  // Charger les analytics du produit
  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        
        const response = await fetch(`/api/products/${productId}/analytics?range=${dateRange}`, {
          credentials: 'include'
        });

        if (response.ok) {
          const result = await response.json();
          if (result.success) {
            setAnalytics(result.data);
            console.log('✅ Analytics chargées pour produit:', productId);
          } else {
            setError(result.message || 'Erreur lors du chargement');
          }
        } else {
          throw new Error('Erreur de chargement des analytics');
        }

      } catch (err) {
        console.error('❌ Erreur:', err);
        setError('Erreur lors du chargement des analytics');
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchAnalytics();
    }
  }, [productId, dateRange]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
            <div className="h-64 bg-gray-200 rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !analytics) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Analytics non disponibles</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <button
              onClick={() => router.back()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
            >
              ← Retour
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* En-tête */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Analytics du produit</h1>
              <p className="text-gray-600 mt-1">{analytics.productName}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="7d">7 derniers jours</option>
              <option value="30d">30 derniers jours</option>
              <option value="90d">90 derniers jours</option>
            </select>
          </div>
        </div>

        {/* Métriques principales */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <TrendingUp className="w-8 h-8 text-green-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Ventes totales</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.overview.totalSales}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <DollarSign className="w-8 h-8 text-blue-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Revenus totaux</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.overview.totalRevenue}€</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <Users className="w-8 h-8 text-purple-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Taux de conversion</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.overview.conversionRate}%</p>
              </div>
            </div>
          </div>

          {analytics.productType === 'ebook' && (
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <div className="flex items-center">
                <Download className="w-8 h-8 text-orange-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Téléchargements</p>
                  <p className="text-2xl font-bold text-gray-900">{analytics.overview.totalDownloads}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Graphique des ventes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900">Évolution des ventes</h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analytics.salesChart}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(value: string | number | Date) => new Date(value).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' })}
                />
                <YAxis />
                <Tooltip 
                  labelFormatter={(value: string | number | Date) => new Date(value).toLocaleDateString('fr-FR')}
                  formatter={(value: number, name: string) => [
                    name === 'sales' ? `${value} ventes` : `${value}€`,
                    name === 'sales' ? 'Ventes' : 'Revenus'
                  ]}
                />
                <Line type="monotone" dataKey="sales" stroke="#8884d8" strokeWidth={2} />
                <Line type="monotone" dataKey="revenue" stroke="#82ca9d" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Répartition des clients */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <PieChart className="w-5 h-5 text-green-600" />
              <h3 className="text-lg font-semibold text-gray-900">Répartition des clients</h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPieChart>
                <Pie
                  data={analytics.customerSegments}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {analytics.customerSegments.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => [`${value} clients`, 'Clients']} />
              </RechartsPieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {analytics.customerSegments.map((segment, index) => (
                <div key={segment.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    ></div>
                    <span className="text-sm text-gray-600">{segment.name}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{segment.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance par page */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance par page de vente</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Page</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Vues</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Conversions</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Taux</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Revenus</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {analytics.topPages.map((page) => (
                  <tr key={page.pageId} className="hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="font-medium text-gray-900">{page.pageTitle}</div>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{page.views.toLocaleString()}</td>
                    <td className="py-3 px-4 text-gray-600">{page.conversions}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        page.conversionRate >= 5 ? 'bg-green-100 text-green-800' :
                        page.conversionRate >= 3 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {page.conversionRate}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{page.revenue}€</td>
                    <td className="py-3 px-4">
                      <button 
                        onClick={() => router.push(`/s/${tenant}/pages/${page.pageId}`)}
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        Modifier
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Insights et recommandations */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">💡 Insights et recommandations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-medium text-blue-900 mb-1">Performance</h4>
                  <p className="text-sm text-blue-700">
                    Votre taux de conversion de {analytics.overview.conversionRate}% est {
                      analytics.overview.conversionRate >= 5 ? 'excellent' :
                      analytics.overview.conversionRate >= 3 ? 'bon' : 'à améliorer'
                    } pour ce type de produit.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-medium text-green-900 mb-1">Optimisation</h4>
                  <p className="text-sm text-green-700">
                    Testez différents prix et call-to-action pour augmenter vos conversions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}