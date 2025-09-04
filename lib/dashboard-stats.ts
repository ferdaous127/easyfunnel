// lib/dashboard-stats.ts
import { getCreatedPages } from './pages-storage';
import { getLeads } from './leads-storage';
import { getAllCampaigns } from './campaign-storage';

export interface DashboardStats {
  pagesCreated: number;
  totalVisitors: number;
  totalConversions: number;
  totalRevenue: number;
  conversionRate: number;
  recentActivity: {
    newPagesThisWeek: number;
    newLeadsToday: number;
    activeCampaigns: number;
  };
}

export function calculateDashboardStats(): DashboardStats {
  // Récupérer les vraies données
  const pages = getCreatedPages();
  const leads = getLeads();
  const campaigns = getAllCampaigns();

  // Pages de démo (toujours présentes)
  const demoPages = [
    { id: '1', published: true, views: 1247, conversions: 34 },
    { id: '2', published: false, views: 567, conversions: 12 },
    { id: '3', published: true, views: 234, conversions: 5 }
  ];

  // Combiner toutes les pages
  const allPages = [...demoPages, ...pages.map(p => ({ 
    ...p, 
    views: p.views || 0, 
    conversions: p.conversions || 0 
  }))];

  // Calculer les statistiques réelles
  const pagesCreated = allPages.length;
  const totalVisitors = allPages.reduce((sum, page) => sum + (page.views || 0), 0);
  const totalConversions = allPages.reduce((sum, page) => sum + (page.conversions || 0), 0);
  const conversionRate = totalVisitors > 0 ? (totalConversions / totalVisitors) * 100 : 0;
  
  // Calculer les revenus (estimation basée sur les conversions)
  const revenuePerConversion = 55; // Exemple : 55€ par conversion
  const totalRevenue = totalConversions * revenuePerConversion;

  // Calculer l'activité récente
  const today = new Date().toISOString().split('T')[0];
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
  
  const newPagesThisWeek = pages.filter(page => 
    page.created_at >= weekAgo
  ).length;
  
  const newLeadsToday = leads.filter(lead => 
    lead.created_at.startsWith(today)
  ).length;

  const activeCampaigns = campaigns.filter(campaign => 
    campaign.status === 'sent' || campaign.status === 'sending'
  ).length;

  console.log('📊 Statistiques calculées:', {
    pagesCreated,
    totalVisitors,
    totalConversions,
    totalRevenue,
    newPagesThisWeek,
    newLeadsToday,
    activeCampaigns
  });

  return {
    pagesCreated,
    totalVisitors,
    totalConversions,
    totalRevenue,
    conversionRate: Math.round(conversionRate * 100) / 100,
    recentActivity: {
      newPagesThisWeek,
      newLeadsToday,
      activeCampaigns
    }
  };
}