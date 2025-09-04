'use client';

import { useParams, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Mail, Plus, Users, Send, TrendingUp, Edit, Trash2, Eye, Play, Pause, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// Interface pour une campagne email
interface EmailCampaign {
  id: string;
  name: string;
  subject: string;
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'paused';
  recipients: string[];
  openRate?: number;
  clickRate?: number;
  createdAt: string;
  sentAt?: string;
  scheduledDate?: string;
}

// Interface pour les statistiques
interface EmailStats {
  totalSubscribers: number;
  emailsSent: number;
  openRate: number;
  clickRate: number;
  recentCampaigns: number;
}

export default function EmailMarketingPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const tenant = params?.tenant as string;
  
  const [loading, setLoading] = useState(true);
  const [campaigns, setCampaigns] = useState<EmailCampaign[]>([]);
  const [stats, setStats] = useState<EmailStats | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // États pour le modal de suppression
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [campaignToDelete, setCampaignToDelete] = useState<EmailCampaign | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Détecter le paramètre de succès
  const isNewlyCreated = searchParams.get('success') === 'created';
  const [showSuccessMessage, setShowSuccessMessage] = useState(isNewlyCreated);

  // Masquer le message de succès après 5 secondes
  useEffect(() => {
    if (showSuccessMessage) {
      const timer = setTimeout(() => {
        setShowSuccessMessage(false);
        if (typeof window !== 'undefined') {
          const newUrl = window.location.pathname;
          window.history.replaceState({}, '', newUrl);
        }
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [showSuccessMessage]);

  // Charger les campagnes et statistiques
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Charger les campagnes
        const campaignsResponse = await fetch('/api/email-campaigns', {
          method: 'GET',
          credentials: 'include'
        });

        if (campaignsResponse.ok) {
          const campaignsResult = await campaignsResponse.json();
          if (campaignsResult.success && campaignsResult.data) {
            setCampaigns(campaignsResult.data);
            console.log('✅ Campagnes chargées:', campaignsResult.data.length);
          } else {
            // Données de démonstration si pas d'API
            setCampaigns([
              {
                id: '1',
                name: 'Newsletter Janvier 2024',
                subject: 'Nouveautés et offres spéciales du mois',
                status: 'sent',
                recipients: ['marie.dubois@example.com', 'pierre.martin@example.com', 'sophie.laurent@example.com'],
                openRate: 34,
                clickRate: 7.1,
                createdAt: '2024-01-15T10:30:00Z',
                sentAt: '2024-01-15T14:00:00Z'
              }
            ]);
          }
        } else {
          // Données de démonstration
          setCampaigns([
            {
              id: '1',
              name: 'Newsletter Janvier 2024',
              subject: 'Nouveautés et offres spéciales du mois',
              status: 'sent',
              recipients: ['marie.dubois@example.com', 'pierre.martin@example.com', 'sophie.laurent@example.com'],
              openRate: 34,
              clickRate: 7.1,
              createdAt: '2024-01-15T10:30:00Z',
              sentAt: '2024-01-15T14:00:00Z'
            }
          ]);
        }

        // Statistiques (vous pouvez les adapter selon vos données)
        setStats({
          totalSubscribers: 2847,
          emailsSent: 15623,
          openRate: 28.5,
          clickRate: 4.8,
          recentCampaigns: 12
        });

      } catch (error) {
        console.error('Erreur lors du chargement:', error);
        // Données de démonstration en cas d'erreur
        setCampaigns([
          {
            id: '1',
            name: 'Newsletter Janvier 2024',
            subject: 'Nouveautés et offres spéciales du mois',
            status: 'sent',
            recipients: ['marie.dubois@example.com', 'pierre.martin@example.com', 'sophie.laurent@example.com'],
            openRate: 34,
            clickRate: 7.1,
            createdAt: '2024-01-15T10:30:00Z',
            sentAt: '2024-01-15T14:00:00Z'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Fonction pour obtenir le badge de statut
  const getStatusBadge = (
    status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'paused'
  ) => {
    const statusConfig = {
      draft: { text: 'Brouillon', class: 'bg-gray-100 text-gray-800' },
      scheduled: { text: 'Programmée', class: 'bg-blue-100 text-blue-800' },
      sending: { text: 'En cours', class: 'bg-yellow-100 text-yellow-800' },
      sent: { text: 'Terminée', class: 'bg-green-100 text-green-800' },
      paused: { text: 'En pause', class: 'bg-red-100 text-red-800' }
    };

    const config = statusConfig[status] || statusConfig.draft;
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.class}`}>
        {config.text}
      </span>
    );
  };

  // Fonction pour ouvrir le modal de suppression
  const deleteCampaign = async (campaign: EmailCampaign) => {
    setCampaignToDelete(campaign);
    setDeleteModalOpen(true);
  };

  // Fonction pour confirmer la suppression
  const confirmDelete = async () => {
    if (!campaignToDelete) return;

    try {
      setDeleting(true);
      console.log('🗑️ Tentative de suppression de la campagne:', campaignToDelete.id);
      
      const response = await fetch(`/api/email-campaigns/${campaignToDelete.id}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      console.log('📡 Statut de la réponse:', response.status);

      if (response.ok) {
        const result = await response.json();
        console.log('✅ Réponse de suppression:', result);
        
        if (result.success) {
          // Retirer la campagne de la liste locale
          setCampaigns(prev => prev.filter(c => c.id !== campaignToDelete.id));
          console.log('✅ Campagne supprimée avec succès');
          
          // Fermer le modal
          setDeleteModalOpen(false);
          setCampaignToDelete(null);
        } else {
          console.error('❌ Erreur dans la réponse:', result.message);
        }
      } else {
        const errorText = await response.text();
        console.error('❌ Erreur HTTP:', response.status, errorText);
      }
    } catch (error) {
      console.error('❌ Erreur de connexion:', error);
    } finally {
      setDeleting(false);
    }
  };

  // Filtrer les campagnes
  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(search.toLowerCase()) ||
                         campaign.subject.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !statusFilter || campaign.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="">
      <div className="space-y-6">
        {/* Message de succès */}
        {showSuccessMessage && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg relative">
            <div className="flex items-center">
              <span className="text-2xl mr-3">🎉</span>
              <div>
                <strong className="font-bold">Campagne créée !</strong>
                <span className="block sm:inline"> Votre campagne email a été créée avec succès.</span>
              </div>
              <button
                onClick={() => setShowSuccessMessage(false)}
                className="absolute top-0 bottom-0 right-0 px-4 py-3 text-green-700 hover:text-green-900"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* Header avec titre et navigation */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link
              href={`/s/${tenant}/dashboard`}
              className="text-gray-600 hover:text-blue-600 transition-colors flex items-center"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Dashboard
            </Link>
            <div>
              <h1 className="text-3xl font-semibold text-gray-800 flex items-center gap-3">
                <Mail className="h-8 w-8 text-green-600" />
                Email Marketing
              </h1>
              <p className="text-gray-500">Automatisez vos campagnes</p>
            </div>
          </div>
        </div>

        {/* Statistiques principales */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Abonnés</h3>
              <Users className="h-4 w-4 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {loading ? '...' : (stats?.totalSubscribers ?? 0).toLocaleString()}
            </div>
            <p className="text-xs text-gray-500 mt-1">Total des contacts</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Emails envoyés</h3>
              <Send className="h-4 w-4 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {loading ? '...' : (stats?.emailsSent ?? 0).toLocaleString()}
            </div>
            <p className="text-xs text-gray-500 mt-1">Ce mois-ci</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Taux d'ouverture</h3>
              <Eye className="h-4 w-4 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {loading ? '...' : `${stats?.openRate ?? 0}%`}
            </div>
            <p className="text-xs text-gray-500 mt-1">Moyenne générale</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Taux de clic</h3>
              <TrendingUp className="h-4 w-4 text-orange-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {loading ? '...' : `${stats?.clickRate ?? 0}%`}
            </div>
            <p className="text-xs text-gray-500 mt-1">Moyenne générale</p>
          </div>
        </div>

        {/* En-tête des campagnes */}
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">
            Mes Campagnes ({filteredCampaigns.length})
          </h2>
          <Link
            href={`/s/${tenant}/dashboard/email/campaigns/new`}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Nouvelle Campagne
          </Link>
        </div>

        {/* Filtres */}
        <div className="grid grid-cols-6 gap-3">
          <div className="relative col-span-4">
            <Mail className="absolute top-2 left-2" size={18} />
            <Input 
              type="text" 
              className="ps-10 rounded" 
              placeholder="Rechercher une campagne..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)} 
            />
          </div>
          <div className="col-span-2">
            <select 
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">Tous les statuts</option>
              <option value="draft">Brouillon</option>
              <option value="scheduled">Programmée</option>
              <option value="sending">En cours</option>
              <option value="sent">Envoyée</option>
              <option value="paused">En pause</option>
            </select>
          </div>
        </div>

        {/* Tableau des campagnes */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Campagne
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Destinataires
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Envoyés
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Taux d'ouverture
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Taux de clic
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Créée le
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {loading ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-4 text-center text-gray-500">
                      Chargement des campagnes...
                    </td>
                  </tr>
                ) : filteredCampaigns.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
                      <Mail className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                      <p className="text-lg font-medium mb-2">Aucune campagne trouvée</p>
                      <p className="text-sm">
                        {campaigns.length === 0 
                          ? "Créez votre première campagne email !" 
                          : "Aucune campagne ne correspond à vos critères de recherche."
                        }
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredCampaigns.map((campaign) => (
                    <tr key={campaign.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {campaign.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {campaign.subject}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(campaign.status)}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {campaign.recipients.length}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {campaign.status === 'sent' ? campaign.recipients.length : '-'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {campaign.openRate ? (
                          <span className="text-green-600 font-medium">
                            {campaign.openRate}% ({Math.round(campaign.recipients.length * campaign.openRate / 100)})
                          </span>
                        ) : '-'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {campaign.clickRate ? (
                          <span className="text-blue-600 font-medium">
                            {campaign.clickRate}% ({Math.round(campaign.recipients.length * campaign.clickRate / 100)})
                          </span>
                        ) : '-'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {new Date(campaign.createdAt).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-2">
                          <button
                            className="text-blue-600 hover:text-blue-800 p-1"
                            title="Voir les détails"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            className="text-gray-600 hover:text-gray-800 p-1"
                            title="Éditer"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteCampaign(campaign)}
                            className="text-red-600 hover:text-red-800 p-1"
                            title="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Actions rapides en bas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance récente</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Campagnes ce mois</span>
                <span className="font-semibold text-gray-900">{campaigns.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Meilleur taux d'ouverture</span>
                <span className="font-semibold text-green-600">44.0%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Meilleur taux de clic</span>
                <span className="font-semibold text-blue-600">9.9%</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h3>
            <div className="space-y-3">
              <Link
                href={`/s/${tenant}/dashboard/email/campaigns/new`}
                className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg transition flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Créer une newsletter
              </Link>
              <Link
                href={`/s/${tenant}/dashboard/leads`}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg transition flex items-center justify-center gap-2"
              >
                <Users className="w-4 h-4" />
                Gérer les contacts
              </Link>
              <Button variant="outline" className="w-full justify-start">
                <TrendingUp className="w-4 h-4 mr-2" />
                Voir les rapports détaillés
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de confirmation de suppression */}
      {deleteModalOpen && campaignToDelete && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          {/* Overlay */}
          <div 
            className="absolute inset-0 bg-black/50"
            onClick={() => {
              if (!deleting) {
                setDeleteModalOpen(false);
                setCampaignToDelete(null);
              }
            }}
          ></div>
          
          {/* Modal */}
          <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3">
                  <Trash2 className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Supprimer la campagne
                </h3>
              </div>
              
              {/* Content */}
              <div className="mb-6">
                <p className="text-gray-600 mb-3">
                  Êtes-vous sûr de vouloir supprimer cette campagne ?
                </p>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-sm font-medium text-gray-900">
                    {campaignToDelete.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {campaignToDelete.subject}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    {campaignToDelete.recipients.length} destinataire(s)
                  </div>
                </div>
                <p className="text-sm text-red-600 mt-3">
                  ⚠️ Cette action est irréversible
                </p>
              </div>
              
              {/* Actions */}
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => {
                    if (!deleting) {
                      setDeleteModalOpen(false);
                      setCampaignToDelete(null);
                    }
                  }}
                  disabled={deleting}
                  className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Annuler
                </button>
                <button
                  onClick={confirmDelete}
                  disabled={deleting}
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:bg-red-400 disabled:cursor-not-allowed flex items-center"
                >
                  {deleting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Suppression...
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-4 h-4 mr-2" />
                      Supprimer
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}