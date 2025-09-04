'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, Users, FileText, AlertTriangle, BarChart3, LogOut, Eye, Settings } from 'lucide-react';

interface AdminStats {
  totalUsers: number;
  totalPages: number;
  totalLeads: number;
  totalRevenue: number;
  totalCampaigns?: number;
  recentActivity: {
    newUsersToday: number;
    pagesCreatedToday: number;
    leadsToday?: number;
    flaggedContent: number;
  };
}

interface RecentActivity {
  id: string;
  type: 'user' | 'page' | 'lead' | 'campaign';
  description: string;
  timestamp: string;
  tenant?: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([]);

  useEffect(() => {
    fetchAdminStats();
    fetchRecentActivities();
  }, []);

  const fetchAdminStats = async () => {
    try {
      const response = await fetch('/api/admin/stats', {
        credentials: 'include'
      });
      
      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setStats(result.data);
        }
      }
    } catch (error) {
      console.error('Erreur lors du chargement des statistiques:', error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ NOUVEAU : Récupérer les vraies activités récentes
  const fetchRecentActivities = async () => {
    try {
      // Récupérer les pages récentes
      const pagesResponse = await fetch('/api/pages');
      const pages = pagesResponse.ok ? await pagesResponse.json() : [];
      
      // Récupérer les leads récents
      const leadsResponse = await fetch('/api/leads');
      const leads = leadsResponse.ok ? await leadsResponse.json() : [];
      
      // Récupérer les campagnes récentes
      const campaignsResponse = await fetch('/api/email-campaigns');
      const campaigns = campaignsResponse.ok ? await campaignsResponse.json() : [];
      
      const activities: RecentActivity[] = [];
      
      // Ajouter les pages récentes
      if (Array.isArray(pages)) {
        pages.slice(-3).forEach((page, index) => {
          activities.push({
            id: `page-${index}`,
            type: 'page',
            description: `Page "${page.title || 'Sans titre'}" créée`,
            timestamp: page.created_at ? new Date(page.created_at).toLocaleString('fr-FR') : 'Récemment',
            tenant: page.tenant
          });
        });
      }
      
      // Ajouter les leads récents
      if (Array.isArray(leads)) {
        leads.slice(-2).forEach((lead, index) => {
          activities.push({
            id: `lead-${index}`,
            type: 'lead',
            description: `Lead capturé: ${lead.name || lead.email}`,
            timestamp: lead.created_at ? new Date(lead.created_at).toLocaleString('fr-FR') : 'Récemment',
            tenant: lead.tenant
          });
        });
      }
      
      // Ajouter les campagnes récentes
      if (Array.isArray(campaigns)) {
        campaigns.slice(-1).forEach((campaign, index) => {
          activities.push({
            id: `campaign-${index}`,
            type: 'campaign',
            description: `Campagne "${campaign.name}" envoyée`,
            timestamp: campaign.createdAt ? new Date(campaign.createdAt).toLocaleString('fr-FR') : 'Récemment'
          });
        });
      }
      
      // Trier par timestamp et prendre les 5 plus récents
      activities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      setRecentActivities(activities.slice(0, 5));
      
    } catch (error) {
      console.error('Erreur lors du chargement des activités:', error);
      // Fallback vers les activités de démo
      setRecentActivities([
        {
          id: '1',
          type: 'page',
          description: 'Page de vente créée',
          timestamp: 'Il y a 5 minutes'
        },
        {
          id: '2',
          type: 'lead',
          description: 'Nouveau lead capturé',
          timestamp: 'Il y a 12 minutes'
        }
      ]);
    }
  };

  // ... (garder les fonctions existantes handleUserManagement, handleContentModeration, etc.)
  const handleUserManagement = () => {
    console.log('🔄 Navigation vers gestion des utilisateurs...');
    router.push('/admin/users');
  };

  const handleContentModeration = () => {
    console.log('🔄 Navigation vers modération de contenu...');
    router.push('/admin/moderation');
  };

  const handleDetailedStats = () => {
    console.log('🔄 Navigation vers statistiques détaillées...');
    router.push('/admin/analytics');
  };

  const handleLogout = () => {
    console.log('🔄 Déconnexion admin...');
    document.cookie = 'admin-auth=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    router.push('/admin/login');
  };

  const handleViewSite = () => {
    console.log('🔄 Ouverture du site...');
    window.open('/', '_blank');
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'page': return '📄';
      case 'lead': return '📧';
      case 'campaign': return '📢';
      case 'user': return '👤';
      default: return '📋';
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'page': return 'bg-blue-500';
      case 'lead': return 'bg-green-500';
      case 'campaign': return 'bg-purple-500';
      case 'user': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-700">Chargement du dashboard...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-red-600 p-2 rounded-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Administration EasyFunnel</h1>
              <p className="text-sm text-gray-500">Connecté le {new Date().toLocaleDateString('fr-FR')} à {new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={handleViewSite}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition"
            >
              <Eye className="w-4 h-4" />
              Voir le site
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
            >
              <LogOut className="w-4 h-4" />
              Déconnexion
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Message de bienvenue */}
        <div className="mb-8">
          <div className="bg-green-100 border border-green-200 rounded-lg p-6">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-green-600" />
              <div>
                <h2 className="text-xl font-bold text-green-800">🎉 Administration EasyFunnel</h2>
                <p className="text-green-700 mt-1">
                  Vue d'ensemble de votre plateforme avec les données réelles de l'application.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Statistiques principales */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Utilisateurs totaux</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalUsers}</p>
                  <p className="text-xs text-blue-600 mt-1">Comptes actifs</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pages créées</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalPages}</p>
                  <p className="text-xs text-green-600 mt-1">+{stats.recentActivity.pagesCreatedToday} aujourd'hui</p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Leads collectés</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalLeads}</p>
                  <p className="text-xs text-purple-600 mt-1">+{stats.recentActivity.leadsToday || 0} aujourd'hui</p>
                </div>
                <div className="p-3 bg-purple-100 rounded-lg">
                  <span className="text-2xl">📧</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Revenus estimés</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalRevenue.toLocaleString()}€</p>
                  <p className="text-xs text-yellow-600 mt-1">Basé sur les prix des pages</p>
                </div>
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <span className="text-2xl">💰</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Actions rapides et activité récente */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Actions rapides */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <Settings className="w-5 h-5 text-gray-600" />
              <h3 className="text-lg font-semibold text-gray-900">Actions rapides</h3>
            </div>
            
            <div className="space-y-4">
              <button
                onClick={handleUserManagement}
                className="w-full flex items-center gap-4 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors group border border-blue-200 hover:border-blue-300"
              >
                <div className="p-2 bg-blue-100 group-hover:bg-blue-200 rounded-lg">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-left">
                  <div className="font-medium text-gray-900">Gestion des utilisateurs</div>
                  <div className="text-sm text-gray-600">{stats?.totalUsers || 0} utilisateurs actifs</div>
                </div>
              </button>

              <button
                onClick={handleContentModeration}
                className="w-full flex items-center gap-4 p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors group border border-orange-200 hover:border-orange-300"
              >
                <div className="p-2 bg-orange-100 group-hover:bg-orange-200 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                </div>
                <div className="text-left">
                  <div className="font-medium text-gray-900">Modération de contenu</div>
                  <div className="text-sm text-gray-600">{stats?.recentActivity.flaggedContent || 0} contenus à vérifier</div>
                </div>
              </button>

              <button
                onClick={handleDetailedStats}
                className="w-full flex items-center gap-4 p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors group border border-green-200 hover:border-green-300"
              >
                <div className="p-2 bg-green-100 group-hover:bg-green-200 rounded-lg">
                  <BarChart3 className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-left">
                  <div className="font-medium text-gray-900">Analytics détaillés</div>
                  <div className="text-sm text-gray-600">Rapports et analyses</div>
                </div>
              </button>
            </div>
          </div>

          {/* ✅ NOUVEAU : Activité récente avec vraies données */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-5 h-5 text-gray-600">🕒</div>
              <h3 className="text-lg font-semibold text-gray-900">Activité récente</h3>
            </div>
            
            <div className="space-y-4">
              {recentActivities.length > 0 ? (
                recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg">
                    <div className={`w-2 h-2 rounded-full ${getActivityColor(activity.type)}`} />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 flex items-center gap-2">
                        <span>{getActivityIcon(activity.type)}</span>
                        {activity.description}
                      </div>
                      <div className="text-sm text-gray-500 flex items-center gap-2">
                        <span>{activity.timestamp}</span>
                        {activity.tenant && (
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                            {activity.tenant}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-2">📋</div>
                  <p>Aucune activité récente</p>
                  <p className="text-sm">Les nouvelles activités apparaîtront ici</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}