'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Mail, Users, Download, Search, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// Interface pour les leads
interface Lead {
  id: string;
  name: string;
  email: string;
  page_id?: string;
  page_title?: string;
  created_at: string;
  source?: string;
}

// Interface pour les stats
interface LeadStats {
  totalLeads: number;
  newLeadsToday: number;
  conversionRate: number;
  topSourcePage: string;
}

export default function LeadsPage() {
  const params = useParams();
  const tenant = params?.tenant as string;
  
  const [loading, setLoading] = useState(true);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [stats, setStats] = useState<LeadStats | null>(null);
  const [search, setSearch] = useState('');

  // Fonction pour récupérer les leads
  useEffect(() => {
    const fetchLeads = async () => {
      try {
        setLoading(true);

        const request = await fetch('/api/leads', {
          method: 'GET',
          credentials: 'include'
        });

        if (request.ok) {
          const response = await request.json();
          if (response.success && response.data) {
            setLeads(response.data);
            
            // Calculer les statistiques
            const totalLeads = response.data.length;
            const today = new Date().toISOString().split('T')[0];
            const newLeadsToday = response.data.filter((lead: Lead) => 
              lead.created_at.startsWith(today)
            ).length;
            
            setStats({
              totalLeads,
              newLeadsToday,
              conversionRate: 3.2, // Exemple
              topSourcePage: 'Page de vente principale'
            });
            
            console.log('✅ Leads chargés:', totalLeads);
          }
        } else {
          console.log('📧 API leads non disponible');
          setLeads([]);
          setStats({
            totalLeads: 0,
            newLeadsToday: 0,
            conversionRate: 0,
            topSourcePage: 'Aucune'
          });
        }
      } catch (error) {
        console.error('Erreur lors du chargement des leads:', error);
        setLeads([]);
      } finally {
        setLoading(false);
      }
    };

    fetchLeads();
  }, []);

  // Fonction pour exporter les leads en CSV
  const exportLeads = () => {
    const filteredLeads = leads.filter(lead => 
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.email.toLowerCase().includes(search.toLowerCase())
    );

    const csvContent = [
      ['Nom', 'Email', 'Page Source', 'Date'],
      ...filteredLeads.map(lead => [
        lead.name,
        lead.email,
        lead.page_title || 'Non spécifiée',
        new Date(lead.created_at).toLocaleDateString('fr-FR')
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `leads-${tenant}-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  return (
    <div className="p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Mail className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-3xl font-semibold text-gray-800">Leads</h1>
              <p className="text-gray-500">Gestion de vos prospects</p>
            </div>
          </div>
          <Link 
            href={`/s/${tenant}/dashboard`}
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            ← Dashboard
          </Link>
        </div>

        {/* Stats générales */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Total Leads</h3>
              <Users className="h-4 w-4 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {loading ? '...' : stats?.totalLeads || 0}
            </div>
            <p className="text-xs text-gray-500 mt-1">Prospects collectés</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Nouveaux aujourd'hui</h3>
              <Calendar className="h-4 w-4 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {loading ? '...' : stats?.newLeadsToday || 0}
            </div>
            <p className="text-xs text-gray-500 mt-1">Leads du jour</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Taux de conversion</h3>
              <Mail className="h-4 w-4 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {loading ? '...' : `${stats?.conversionRate || 0}%`}
            </div>
            <p className="text-xs text-gray-500 mt-1">Visiteurs → Leads</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Page la plus performante</h3>
              <Mail className="h-4 w-4 text-orange-600" />
            </div>
            <div className="text-sm font-bold text-gray-900">
              {loading ? '...' : stats?.topSourcePage || 'N/A'}
            </div>
            <p className="text-xs text-gray-500 mt-1">Source principale</p>
          </div>
        </div>

        {/* Filtres et actions */}
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">
            Mes Leads ({leads.filter(lead => 
              lead.name.toLowerCase().includes(search.toLowerCase()) ||
              lead.email.toLowerCase().includes(search.toLowerCase())
            ).length})
          </h2>
          <Button 
            onClick={exportLeads}
            className="bg-blue-600 hover:bg-blue-700"
            disabled={leads.length === 0}
          >
            <Download className="w-4 h-4 mr-2" />
            Exporter CSV
          </Button>
        </div>

        {/* Barre de recherche */}
        <div className="relative">
          <Search className="absolute top-2 left-2" size={18} />
          <Input 
            type="text" 
            className="ps-10 rounded" 
            placeholder="Rechercher par nom ou email..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)} 
          />
        </div>

        {/* Tableau des leads */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 font-medium text-gray-700">Nom</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Email</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Page Source</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Date</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Source</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-6 text-center text-gray-500">
                      Chargement des leads...
                    </td>
                  </tr>
                ) : (
                  leads.filter(lead => 
                    lead.name.toLowerCase().includes(search.toLowerCase()) ||
                    lead.email.toLowerCase().includes(search.toLowerCase())
                  ).length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-6 text-center text-gray-500">
                        <div className="text-center">
                          <Mail className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucun lead trouvé</h3>
                          <p className="text-gray-600 mb-6">
                            {search ? 'Aucun lead ne correspond à votre recherche' : 'Commencez par créer des pages avec des formulaires'}
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    leads
                      .filter(lead => 
                        lead.name.toLowerCase().includes(search.toLowerCase()) ||
                        lead.email.toLowerCase().includes(search.toLowerCase())
                      )
                      .map((lead) => (
                        <tr key={lead.id} className="border-t border-gray-200 hover:bg-gray-50">
                          <td className="px-4 py-3">
                            <div className="font-medium text-gray-900">{lead.name}</div>
                          </td>
                          <td className="px-4 py-3">
                            <a 
                              href={`mailto:${lead.email}`}
                              className="text-blue-600 hover:text-blue-800"
                            >
                              {lead.email}
                            </a>
                          </td>
                          <td className="px-4 py-3">
                            {lead.page_title ? (
                              <Link
                                href={`/s/${tenant}/pages/${lead.page_id}/view`}
                                className="text-pink-600 hover:text-pink-800"
                              >
                                {lead.page_title}
                              </Link>
                            ) : (
                              <span className="text-gray-500">Non spécifiée</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-gray-600">
                            {new Date(lead.created_at).toLocaleDateString('fr-FR')} à{' '}
                            {new Date(lead.created_at).toLocaleTimeString('fr-FR', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </td>
                          <td className="px-4 py-3">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {lead.source || 'Formulaire'}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <a
                              href={`mailto:${lead.email}?subject=Contact depuis EasyFunnel&body=Bonjour ${lead.name},%0D%0A%0D%0A`}
                              className="text-blue-600 hover:text-blue-800 text-sm"
                            >
                              Contacter
                            </a>
                          </td>
                        </tr>
                      ))
                  )
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}