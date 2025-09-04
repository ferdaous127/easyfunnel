import fs from 'fs';
import path from 'path';

export interface PageData {
  id: string;
  title: string;
  content: string;
  slug: string;
  published: boolean;
  views: number;
  conversions: number;
  conversionRate: number;
  created_at: string;
  updated_at: string;
  tenant?: string;
  sections?: Array<{
    id: string;
    type: 'hero' | 'content' | 'features' | 'testimonial' | 'pricing' | 'cta';
    title: string;
    text: string;
    buttonText?: string;
    price?: string;
    features?: string[];
  }>;
  editorMode?: 'wysiwyg' | 'sections' | 'html';
}

const STORAGE_PATH = path.join(process.cwd(), 'data', 'pages.json');

function ensureDataDirectory(): void {
  const dataDir = path.dirname(STORAGE_PATH);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
    console.log('📁 Dossier data créé:', dataDir);
  }
}

function loadPagesFromFile(): PageData[] {
  try {
    ensureDataDirectory();
    if (fs.existsSync(STORAGE_PATH)) {
      const data = fs.readFileSync(STORAGE_PATH, 'utf8');
      const pages = JSON.parse(data);
      console.log('📁 Pages chargées depuis le fichier:', pages.length);
      return pages;
    }
  } catch (error) {
    console.error('❌ Erreur lors du chargement des pages:', error);
  }
  return [];
}

function savePagesToFile(pages: PageData[]): void {
  try {
    ensureDataDirectory();
    fs.writeFileSync(STORAGE_PATH, JSON.stringify(pages, null, 2));
    console.log('💾 Pages sauvegardées:', pages.length);
  } catch (error) {
    console.error('❌ Erreur sauvegarde:', error);
  }
}

let createdPages: PageData[] = loadPagesFromFile();

export function getCreatedPages(): PageData[] {
  return [...createdPages];
}

export function addCreatedPage(page: PageData): void {
  createdPages.push(page);
  savePagesToFile(createdPages);
  console.log('📁 Page ajoutée:', page.id, page.title);
}

export function findCreatedPage(id: string): PageData | undefined {
  const page = createdPages.find(page => page.id === id);
  console.log(`🔍 Recherche page ID ${id}:`, page ? `Trouvée - ${page.title}` : 'Non trouvée');
  return page;
}

export function updateCreatedPage(id: string, updates: Partial<PageData>): PageData | null {
  const index = createdPages.findIndex(page => page.id === id);
  if (index !== -1) {
    createdPages[index] = {
      ...createdPages[index],
      ...updates,
      updated_at: new Date().toISOString()
    };
    savePagesToFile(createdPages);
    console.log('📝 Page mise à jour:', id);
    return createdPages[index];
  }
  return null;
}

export function deleteCreatedPage(id: string): boolean {
  const initialLength = createdPages.length;
  createdPages = createdPages.filter(page => page.id !== id);
  const wasDeleted = createdPages.length < initialLength;
  
  if (wasDeleted) {
    savePagesToFile(createdPages);
    console.log('🗑️ Page supprimée:', id);
  }
  
  return wasDeleted;
}

export function getNextPageId(): string {
  const existingIds = ['1', '2', '3', ...createdPages.map(p => p.id)];
  const numericIds = existingIds.map(id => parseInt(id)).filter(id => !isNaN(id));
  return (Math.max(...numericIds, 0) + 1).toString();
}

// Fonction pour corriger les slugs manquants
export function fixMissingSlugs(): void {
  const pages = getCreatedPages();
  let hasChanges = false;
  
  const updatedPages = pages.map(page => {
    if (!page.slug || page.slug.trim() === '') {
      const newSlug = page.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      
      console.log(`🔧 Correction slug pour "${page.title}": "${newSlug}"`);
      hasChanges = true;
      
      return {
        ...page,
        slug: newSlug,
        updated_at: new Date().toISOString()
      };
    }
    return page;
  });
  
  if (hasChanges) {
    createdPages = updatedPages;
    savePagesToFile(createdPages);
    console.log('✅ Slugs corrigés et sauvegardés');
  }
}

export function debugStorage(): void {
  console.log('🐛 Debug Storage:');
  console.log('- Chemin fichier:', STORAGE_PATH);
  console.log('- Fichier existe:', fs.existsSync(STORAGE_PATH));
  console.log('- Pages en mémoire:', createdPages.length);
  console.log('- Liste des pages:', createdPages.map(p => ({ id: p.id, title: p.title, slug: p.slug })));
}