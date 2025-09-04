import fs from 'fs';
import path from 'path';

export interface Lead {
  id: string;
  name: string;
  email: string;
  page_id?: string;
  page_title?: string;
  tenant?: string;
  created_at: string;
  source?: string;
}

// ✅ NOUVEAU : Chemin vers le fichier de stockage
const STORAGE_PATH = path.join(process.cwd(), 'data', 'leads.json');

// ✅ NOUVEAU : Assurer que le dossier data existe
function ensureDataDirectory() {
  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

// ✅ NOUVEAU : Lire les leads depuis le fichier
function loadLeadsFromFile(): Lead[] {
  try {
    ensureDataDirectory();
    if (fs.existsSync(STORAGE_PATH)) {
      const data = fs.readFileSync(STORAGE_PATH, 'utf8');
      const leads = JSON.parse(data);
      console.log('📧 Leads chargés depuis le fichier:', leads.length);
      return leads;
    }
  } catch (error) {
    console.error('❌ Erreur lors du chargement des leads:', error);
  }
  return [];
}

// ✅ NOUVEAU : Sauvegarder les leads dans le fichier
function saveLeadsToFile(leads: Lead[]) {
  try {
    ensureDataDirectory();
    fs.writeFileSync(STORAGE_PATH, JSON.stringify(leads, null, 2));
    console.log('💾 Leads sauvegardés dans le fichier:', leads.length);
  } catch (error) {
    console.error('❌ Erreur lors de la sauvegarde des leads:', error);
  }
}

// ✅ MODIFIÉ : Charger les leads au démarrage
let storedLeads: Lead[] = loadLeadsFromFile();

// ✅ FONCTION EXPORTÉE MANQUANTE
export function getAllLeads(): Lead[] {
  return [...storedLeads];
}

export function addLead(lead: Lead): void {
  storedLeads.push(lead);
  saveLeadsToFile(storedLeads); // ✅ Sauvegarder immédiatement
  console.log('📧 Lead ajouté au stockage persistant:', lead.id, '- Total:', storedLeads.length);
}

export function getLeads(): Lead[] {
  return [...storedLeads];
}

export function getLeadsByTenant(tenant: string): Lead[] {
  return storedLeads.filter(lead => lead.tenant === tenant);
}

export function getLeadById(id: string): Lead | undefined {
  return storedLeads.find(lead => lead.id === id);
}

export function updateLead(id: string, updates: Partial<Lead>): Lead | null {
  const index = storedLeads.findIndex(lead => lead.id === id);
  if (index !== -1) {
    storedLeads[index] = { ...storedLeads[index], ...updates };
    saveLeadsToFile(storedLeads); // ✅ Sauvegarder immédiatement
    console.log('📝 Lead mis à jour dans le stockage persistant:', id);
    return storedLeads[index];
  }
  return null;
}

export function deleteLead(id: string): boolean {
  const initialLength = storedLeads.length;
  storedLeads = storedLeads.filter(lead => lead.id !== id);
  const wasDeleted = storedLeads.length < initialLength;
  if (wasDeleted) {
    saveLeadsToFile(storedLeads); // ✅ Sauvegarder immédiatement
    console.log('🗑️ Lead supprimé du stockage persistant:', id);
  }
  return wasDeleted;
}

export function generateLeadId(): string {
  return `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// ✅ AJOUT : Fonction pour obtenir les statistiques des leads
export function getLeadStats() {
  const totalLeads = storedLeads.length;
  const today = new Date().toDateString();
  const leadsToday = storedLeads.filter(lead => {
    if (lead.created_at) {
      const leadDate = new Date(lead.created_at).toDateString();
      return leadDate === today;
    }
    return false;
  }).length;

  return {
    total: totalLeads,
    today: leadsToday,
    thisWeek: 0, // À implémenter si nécessaire
    thisMonth: 0 // À implémenter si nécessaire
  };
}

// ✅ AJOUT : Fonction pour réinitialiser les leads (pour les tests)
export function resetLeads(): void {
  storedLeads = [];
  saveLeadsToFile(storedLeads);
  console.log('🔄 Stockage des leads réinitialisé');
}