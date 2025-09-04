// lib/campaign-storage.ts
import fs from 'fs';
import path from 'path';

// Interface pour une campagne email
export interface EmailCampaign {
  id: string;
  name: string;
  subject: string;
  content: string;
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'paused';
  recipients: string[];
  openRate?: number;
  clickRate?: number;
  createdAt: string;
  sentAt?: string;
  scheduledDate?: string;
}

// ✅ NOUVEAU : Chemin vers le fichier de stockage
const STORAGE_PATH = path.join(process.cwd(), 'data', 'campaigns.json');

// ✅ NOUVEAU : Assurer que le dossier data existe
function ensureDataDirectory() {
  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

// ✅ NOUVEAU : Lire les campagnes depuis le fichier
function loadCampaignsFromFile(): EmailCampaign[] {
  try {
    ensureDataDirectory();
    if (fs.existsSync(STORAGE_PATH)) {
      const data = fs.readFileSync(STORAGE_PATH, 'utf8');
      const campaigns = JSON.parse(data);
      console.log('📧 Campagnes chargées depuis le fichier:', campaigns.length);
      return campaigns;
    }
  } catch (error) {
    console.error('❌ Erreur lors du chargement des campagnes:', error);
  }
  
  // ✅ Retourner les données de démo par défaut
  return [
    {
      id: '1',
      name: 'Newsletter Janvier 2024',
      subject: 'Nouveautés et offres spéciales du mois',
      content: '<div>Contenu de la newsletter...</div>',
      status: 'sent',
      recipients: [
        'marie.dubois@example.com',
        'pierre.martin@example.com',
        'sophie.laurent@example.com'
      ],
      openRate: 34,
      clickRate: 7.1,
      createdAt: '2024-01-15T10:30:00Z',
      sentAt: '2024-01-15T14:00:00Z'
    }
  ];
}

// ✅ NOUVEAU : Sauvegarder les campagnes dans le fichier
function saveCampaignsToFile(campaigns: EmailCampaign[]) {
  try {
    ensureDataDirectory();
    fs.writeFileSync(STORAGE_PATH, JSON.stringify(campaigns, null, 2));
    console.log('💾 Campagnes sauvegardées dans le fichier:', campaigns.length);
  } catch (error) {
    console.error('❌ Erreur lors de la sauvegarde des campagnes:', error);
  }
}

// ✅ MODIFIÉ : Charger les campagnes au démarrage
let campaigns: EmailCampaign[] = loadCampaignsFromFile();

// ✅ FONCTIONS MODIFIÉES
export function getAllCampaigns(): EmailCampaign[] {
  return [...campaigns];
}

export function getCampaignById(id: string): EmailCampaign | undefined {
  return campaigns.find(c => c.id === id);
}

export function addCampaign(campaign: EmailCampaign): void {
  campaigns.push(campaign);
  saveCampaignsToFile(campaigns); // ✅ Sauvegarder immédiatement
  console.log('📧 Campagne ajoutée au stockage persistant:', campaign.id, '- Total:', campaigns.length);
}

export function updateCampaign(id: string, updates: Partial<EmailCampaign>): boolean {
  const index = campaigns.findIndex(c => c.id === id);
  if (index === -1) return false;
  
  campaigns[index] = { ...campaigns[index], ...updates };
  saveCampaignsToFile(campaigns); // ✅ Sauvegarder immédiatement
  console.log('📝 Campagne mise à jour dans le stockage persistant:', id);
  return true;
}

export function deleteCampaign(id: string): boolean {
  const initialLength = campaigns.length;
  campaigns = campaigns.filter(c => c.id !== id);
  const wasDeleted = campaigns.length < initialLength;
  if (wasDeleted) {
    saveCampaignsToFile(campaigns); // ✅ Sauvegarder immédiatement
    console.log('🗑️ Campagne supprimée du stockage persistant:', id);
  }
  return wasDeleted;
}