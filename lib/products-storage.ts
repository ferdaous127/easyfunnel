import fs from 'fs';
import path from 'path';

export interface Product {
  linkedPageId: string;
  id: string;
  name: string;
  description: string;
  price: number; // en centimes
  currency: string;
  type: 'ebook' | 'course' | 'subscription' | 'service';
  fileUrl?: string;
  downloadable: boolean;
  active: boolean;
  features?: string[];
  recurring?: {
    interval: 'month' | 'year';
    interval_count: number;
  };
  created_at: string;
  updated_at: string;
}

export interface Purchase {
  productName: string;
  id: string;
  productId: string;
  customerEmail: string;
  customerName: string;
  stripeSessionId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'cancelled' | 'failed';
  downloadToken?: string;
  downloadCount: number;
  maxDownloads: number;
  created_at: string;
  updated_at: string;
}

// Chemins de stockage
const PRODUCTS_STORAGE_PATH = path.join(process.cwd(), 'data', 'products.json');
const PURCHASES_STORAGE_PATH = path.join(process.cwd(), 'data', 'purchases.json');

function ensureDataDirectory(): void {
  const dataDir = path.dirname(PRODUCTS_STORAGE_PATH);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
    console.log('📁 Dossier data créé');
  }
}

// ✅ Produits par défaut avec l'abonnement
function getDefaultProducts(): Product[] {
  return [
    {
      id: 'demo_ebook_1',
      name: 'Guide Marketing Digital',
      description: 'Un guide complet pour maîtriser le marketing digital',
      price: 2900, // 29€
      currency: 'eur',
      type: 'ebook',
      fileUrl: '/downloads/marketing-guide.pdf',
      downloadable: true,
      active: true,
      features: [
        '150 pages de contenu exclusif',
        'Stratégies éprouvées',
        'Cas d\'études concrets',
        'Modèles de campagnes'
      ],
      created_at: '2025-08-12T00:00:00Z',
      updated_at: '2025-08-20T00:00:00Z',
      linkedPageId: ''
    },
    {
      id: 'demo_subscription_1', // ✅ PRODUIT MANQUANT
      name: 'Club Exclusif Premium',
      description: 'Accès mensuel à du contenu premium et une communauté privée',
      price: 1900, // 19€/mois
      currency: 'eur',
      type: 'subscription',
      downloadable: false,
      active: true,
      features: [
        'Contenu régulier et mis à jour',
        'Accès à une communauté privée',
        'Gain de temps grâce aux ressources exclusives',
        'Support prioritaire',
        'Webinaires mensuels exclusifs'
      ],
      recurring: {
        interval: 'month',
        interval_count: 1
      },
      created_at: '2025-08-13T00:00:00Z',
      updated_at: '2025-08-14T00:00:00Z',
      linkedPageId: ''
    },
    {
      id: 'demo_course_1',
      name: 'Formation Complète Marketing',
      description: 'Formation vidéo complète sur le marketing digital',
      price: 9900, // 99€
      currency: 'eur',
      type: 'course',
      downloadable: false,
      active: true,
      features: [
        '20 heures de vidéo',
        'Accès à vie',
        'Certificat de completion',
        'Support par email'
      ],
      created_at: '2025-08-15T00:00:00Z',
      updated_at: '2025-08-17T00:00:00Z',
      linkedPageId: ''
    }
  ];
}

// Gestion des produits
function loadProductsFromFile(): Product[] {
  try {
    ensureDataDirectory();
    if (fs.existsSync(PRODUCTS_STORAGE_PATH)) {
      const data = fs.readFileSync(PRODUCTS_STORAGE_PATH, 'utf8');
      const products = JSON.parse(data);
      console.log('📦 Produits chargés:', products.length);
      return products;
    }
  } catch (error) {
    console.error('❌ Erreur chargement produits:', error);
  }
  return getDefaultProducts();
}

function saveProductsToFile(products: Product[]): void {
  try {
    ensureDataDirectory();
    fs.writeFileSync(PRODUCTS_STORAGE_PATH, JSON.stringify(products, null, 2));
    console.log('💾 Produits sauvegardés:', products.length);
  } catch (error) {
    console.error('❌ Erreur sauvegarde produits:', error);
  }
}

// Gestion des achats
function loadPurchasesFromFile(): Purchase[] {
  try {
    ensureDataDirectory();
    if (fs.existsSync(PURCHASES_STORAGE_PATH)) {
      const data = fs.readFileSync(PURCHASES_STORAGE_PATH, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('❌ Erreur chargement achats:', error);
  }
  return [];
}

function savePurchasesToFile(purchases: Purchase[]): void {
  try {
    ensureDataDirectory();
    fs.writeFileSync(PURCHASES_STORAGE_PATH, JSON.stringify(purchases, null, 2));
    console.log('💾 Achats sauvegardés:', purchases.length);
  } catch (error) {
    console.error('❌ Erreur sauvegarde achats:', error);
  }
}

// Variables globales
let products: Product[] = loadProductsFromFile();
let purchases: Purchase[] = loadPurchasesFromFile();

// ✅ Initialiser les produits par défaut si nécessaire
function initializeDefaultProducts(): void {
  const defaultProducts = getDefaultProducts();
  let hasChanges = false;

  defaultProducts.forEach(defaultProduct => {
    const exists = products.find(p => p.id === defaultProduct.id);
    if (!exists) {
      products.push(defaultProduct);
      hasChanges = true;
      console.log('➕ Produit ajouté:', defaultProduct.name);
    }
  });

  if (hasChanges) {
    saveProductsToFile(products);
    console.log('✅ Produits par défaut initialisés');
  }
}

// Fonctions exportées
export function getAllProducts(): Product[] {
  return [...products];
}

export function getActiveProducts(): Product[] {
  return products.filter(p => p.active);
}

export function getProductById(id: string): Product | undefined {
  const product = products.find(p => p.id === id);
  console.log(`🔍 Recherche produit ID ${id}:`, product ? `Trouvé - ${product.name}` : 'Non trouvé');
  return product;
}

export function addProduct(product: Product): void {
  products.push(product);
  saveProductsToFile(products);
}

export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  const index = products.findIndex(p => p.id === id);
  if (index !== -1) {
    products[index] = {
      ...products[index],
      ...updates,
      updated_at: new Date().toISOString()
    };
    saveProductsToFile(products);
    return products[index];
  }
  return null;
}

export function deleteProduct(id: string): boolean {
  const initialLength = products.length;
  products = products.filter(p => p.id !== id);
  const wasDeleted = products.length < initialLength;
  
  if (wasDeleted) {
    saveProductsToFile(products);
  }
  
  return wasDeleted;
}

// Gestion des achats
export function getAllPurchases(): Purchase[] {
  return [...purchases];
}

export function addPurchase(purchase: Purchase): void {
  purchases.push(purchase);
  savePurchasesToFile(purchases);
  console.log('💳 Achat ajouté:', purchase.id);
}

export function updatePurchase(id: string, updates: Partial<Purchase>): Purchase | null {
  const index = purchases.findIndex(p => p.id === id);
  if (index !== -1) {
    purchases[index] = {
      ...purchases[index],
      ...updates,
      updated_at: new Date().toISOString()
    };
    savePurchasesToFile(purchases);
    return purchases[index];
  }
  return null;
}

export function getPurchaseBySessionId(sessionId: string): Purchase | undefined {
  return purchases.find(p => p.stripeSessionId === sessionId);
}

// Fonctions utilitaires
export function generatePurchaseId(): string {
  return 'purchase_' + Date.now() + '_' + Math.random().toString(36).substring(2, 15);
}

export function generateDownloadToken(): string {
  return 'token_' + Date.now() + '_' + Math.random().toString(36).substring(2, 15);
}

export function getProductsByType(type: Product['type']): Product[] {
  return products.filter(p => p.type === type);
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return products.filter(p =>
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery)
  );
}

export function getProductsByPriceRange(minPrice: number, maxPrice: number): Product[] {
  return products.filter(p => p.price >= minPrice && p.price <= maxPrice);
}

export function getProductStats() {
  return {
    total: products.length,
    active: products.filter(p => p.active).length,
    byType: {
      ebook: products.filter(p => p.type === 'ebook').length,
      course: products.filter(p => p.type === 'course').length,
      subscription: products.filter(p => p.type === 'subscription').length,
      service: products.filter(p => p.type === 'service').length,
    }
  };
}

// ✅ Initialiser au démarrage
initializeDefaultProducts();

console.log('✅ Products storage initialisé avec', products.length, 'produits');