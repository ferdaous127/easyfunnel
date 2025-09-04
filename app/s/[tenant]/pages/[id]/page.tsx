'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { ArrowLeft, Save, Eye, Settings } from 'lucide-react';

// Interfaces existantes
interface Section {
  id: string;
  type: 'hero' | 'content' | 'features' | 'testimonial' | 'pricing' | 'cta'| 'payment';
  title: string;
  text: string;
  buttonText?: string;
  price?: string;
  productId?: string;
  features?: string[];
}

interface PageData {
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
  // ✅ NOUVEAU : Ajouter les sections dans PageData
  sections?: Section[];
  editorMode?: 'wysiwyg' | 'sections' | 'html';
}

export default function PageEditor() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const tenant = params?.tenant as string;

  const [data, setData] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');

  // États pour l'éditeur
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [content, setContent] = useState('');
  const [published, setPublished] = useState(false);

  // ✅ MODIFIÉ : Modes d'édition avec persistance
  const [editorMode, setEditorMode] = useState<'wysiwyg' | 'sections' | 'html'>('sections');
  const [sections, setSections] = useState<Section[]>([
    {
      id: '1',
      type: 'hero',
      title: 'Mon Titre Principal',
      text: 'Description de mon offre',
      buttonText: 'Commencer maintenant'
    }
  ]);

  // ✅ MODIFIÉ : Éditeur WYSIWYG simple avec ContentEditable
  const [wysiwygContent, setWysiwygContent] = useState('');

  // Fonctions de formatage pour l'éditeur WYSIWYG
  const formatText = (command: string, value?: string) => {
    document.execCommand(command, false, value);
  };

  const insertHTML = (html: string) => {
    document.execCommand('insertHTML', false, html);
  };

  // Fonctions de gestion des sections (existantes)
  const updateSection = (id: string, field: string, value: string | string[]) => {
    setSections(sections.map(section => 
      section.id === id ? { ...section, [field]: value } : section
    ));
  };

  const addSection = (type: Section['type']) => {
    const newSection: Section = {
      id: Date.now().toString(),
      type,
      title: type === 'hero' ? 'Nouveau Titre' : 'Nouvelle Section',
      text: 'Votre contenu ici...',
      buttonText: type === 'hero' || type === 'cta' ? 'Mon bouton' : undefined,
      price: type === 'pricing' ? '29€' : undefined,
      features: type === 'features' ? ['Fonctionnalité 1', 'Fonctionnalité 2'] : undefined
    };
     switch (type) {
    case 'payment':
      newSection.title = 'Achetez votre ebook';
      newSection.text = 'Obtenez instantanément votre guide complet';
      newSection.price = '19.99';
      newSection.productId = 'demo_ebook_1'; // Produit par défaut
      break;
    // ... autres cas
  }
  setSections([...sections, newSection]);
};

// ✅ NOUVEAU : États pour la gestion du paiement
const [paymentLoading, setPaymentLoading] = useState(false);
const [showPaymentModal, setShowPaymentModal] = useState(false);
const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

// ✅ FONCTION COMPLÈTE : Initier le paiement avec validation
const initiatePayment = async (productData: {
  productId: string;
  customerName: string;
  customerEmail: string;
  pageId?: string;
  tenant?: string;
}) => {
  try {
    console.log('💳 Initiation du paiement...', productData);
    setPaymentLoading(true);

    // ✅ VALIDATION CÔTÉ CLIENT
    if (!productData.customerEmail.includes('@')) {
      throw new Error('Email invalide');
    }
    
    if (!productData.customerName.trim()) {
      throw new Error('Nom requis');
    }

    if (!productData.productId) {
      throw new Error('Produit requis');
    }

    // ✅ APPEL À L'API CHECKOUT
    const response = await fetch('/api/checkout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify({
        productId: productData.productId,
        customerName: productData.customerName,
        customerEmail: productData.customerEmail,
        pageId: productData.pageId || id,
        tenant: productData.tenant || tenant
      })
    });

    const result = await response.json();

    if (result.success && result.checkoutUrl) {
      console.log('✅ Redirection vers Stripe Checkout:', result.checkoutUrl);
      
      // ✅ FEEDBACK UTILISATEUR
      const successMessage = document.createElement('div');
      successMessage.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        z-index: 1000;
        font-weight: 500;
      `;
      successMessage.innerHTML = '🚀 Redirection vers le paiement...';
      document.body.appendChild(successMessage);
      
      setTimeout(() => {
        document.body.removeChild(successMessage);
      }, 2000);
      
      // ✅ REDIRECTION VERS STRIPE
      window.location.href = result.checkoutUrl;
    } else {
      throw new Error(result.message || 'Erreur lors de la création du paiement');
    }

  } catch (error) {
    console.error('❌ Erreur de paiement:', error);
    
    // ✅ AFFICHAGE D'ERREUR AMÉLIORÉ
    const errorMessage = document.createElement('div');
    errorMessage.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #ef4444;
      color: white;
      padding: 15px 25px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      z-index: 1000;
      font-weight: 500;
    `;
    errorMessage.innerHTML = `❌ ${error instanceof Error ? error.message : 'Erreur inconnue'}`;
    document.body.appendChild(errorMessage);
    
    setTimeout(() => {
      document.body.removeChild(errorMessage);
    }, 5000);
  } finally {
    setPaymentLoading(false);
  }
};

// Dans votre fonction renderSection, ajouter le rendu de la section payment
const renderSection = (section: Section, index: number) => {
  // ... code existant ...

  if (section.type === 'payment') {
    return (
      <div key={section.id} className="section-container">
        <div className="payment-section" style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '50px',
          borderRadius: '15px',
          textAlign: 'center'
        }}>
          <h2 style={{ fontSize: '36px', marginBottom: '20px' }}>
            {section.title}
          </h2>
          <p style={{ fontSize: '18px', marginBottom: '30px' }}>
            {section.text}
          </p>
          <div style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '30px' }}>
            {section.price}€
          </div>
  <button
    onClick={() => {
      // Ouvrir un modal de commande ou rediriger
      if (section.productId) {
        initiatePayment({
          productId: section.productId,
          customerName: 'Client', // À récupérer via formulaire
          customerEmail: 'client@example.com' // À récupérer via formulaire
        });
      }
    }}
    style={{
      background: '#ff6b6b',
      color: 'white',
      padding: '15px 40px',
      border: 'none',
      borderRadius: '50px',
      fontSize: '18px',
      fontWeight: 'bold',
      cursor: 'pointer'
    }}
  >
    Acheter maintenant
  </button>
{'}'};
        </div>
      </div>
    );
  }

  // ... retour des autres sections
};

  const removeSection = (id: string) => {
    setSections(sections.filter(section => section.id !== id));
  };

  const moveSection = (id: string, direction: 'up' | 'down') => {
    const currentIndex = sections.findIndex(s => s.id === id);
    if (currentIndex === -1) return;
    
    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= sections.length) return;
    
    const newSections = [...sections];
    [newSections[currentIndex], newSections[newIndex]] = [newSections[newIndex], newSections[currentIndex]];
    setSections(newSections);
  };

  // ✅ MODIFIÉ : Fonction de génération HTML améliorée
  const generateHTML = () => {
    return sections.map(section => {
      switch (section.type) {
        case 'hero':
          return `
<div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 80px 40px; text-align: center; border-radius: 15px; margin-bottom: 40px;">
  <h1 style="font-size: 48px; margin-bottom: 20px; font-weight: bold;">${section.title}</h1>
  <p style="font-size: 20px; margin-bottom: 30px; opacity: 0.9;">${section.text}</p>
  ${section.buttonText ? `<button style="background: #ff6b6b; color: white; padding: 15px 40px; border: none; border-radius: 50px; font-size: 18px; font-weight: bold; cursor: pointer;">${section.buttonText}</button>` : ''}
</div>`;

        case 'content':
          return `
<div style="background: white; padding: 40px; border-radius: 15px; margin: 40px 0; box-shadow: 0 5px 15px rgba(0,0,0,0.1);">
  <h2 style="margin-bottom: 20px; color: #2c3e50; font-size: 32px;">${section.title}</h2>
  <p style="color: #7f8c8d; line-height: 1.6; font-size: 18px;">${section.text}</p>
</div>`;

        case 'features':
          return `
<div style="background: #f8f9fa; padding: 60px 40px; border-radius: 15px; margin: 40px 0;">
  <h2 style="text-align: center; margin-bottom: 50px; font-size: 36px; color: #2c3e50;">${section.title}</h2>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px;">
    ${(section.features || []).map((feature, index) => `
    <div style="text-align: center; padding: 30px; background: white; border-radius: 15px; box-shadow: 0 5px 15px rgba(0,0,0,0.1);">
      <div style="font-size: 48px; margin-bottom: 15px;">${['🚀', '🔒', '💎', '⭐', '🎯'][index] || '✨'}</div>
      <h3 style="margin-bottom: 15px; color: #2c3e50;">${feature}</h3>
      <p style="color: #7f8c8d;">Description de cette fonctionnalité</p>
    </div>`).join('')}
  </div>
</div>`;

        case 'pricing':
          return `
<div style="text-align: center; padding: 60px 40px;">
  <h2 style="margin-bottom: 50px; font-size: 36px; color: #2c3e50;">${section.title}</h2>
  <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 50px; border-radius: 20px; max-width: 400px; margin: 0 auto;">
    <h3 style="font-size: 28px; margin-bottom: 20px;">Plan Premium</h3>
    <div style="margin-bottom: 30px;">
      <span style="font-size: 48px; font-weight: bold;">${section.price || '29€'}</span>
      <span style="font-size: 18px; opacity: 0.8;">/mois</span>
    </div>
    <p style="margin-bottom: 30px; opacity: 0.9;">${section.text}</p>
    ${section.buttonText ? `<button style="background: #ff6b6b; color: white; padding: 15px 40px; border: none; border-radius: 50px; font-size: 18px; font-weight: bold; cursor: pointer; width: 100%;">${section.buttonText}</button>` : ''}
  </div>
</div>`;

        case 'cta':
          return `
<div style="background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%); color: white; padding: 60px 40px; text-align: center; border-radius: 15px; margin: 40px 0;">
  <h2 style="font-size: 36px; margin-bottom: 20px; font-weight: bold;">${section.title}</h2>
  <p style="font-size: 20px; margin-bottom: 30px; opacity: 0.9;">${section.text}</p>
  ${section.buttonText ? `<button style="background: white; color: #ff6b6b; padding: 20px 50px; border: none; border-radius: 50px; font-size: 20px; font-weight: bold; cursor: pointer; box-shadow: 0 10px 30px rgba(0,0,0,0.3);">${section.buttonText}</button>` : ''}
</div>`;

        default:
          return `<div>${section.title}</div>`;
      }
    }).join('\n\n');
  };

  // ✅ MODIFIÉ : Mettre à jour le contenu selon le mode avec meilleure synchronisation
  useEffect(() => {
    console.log('🔄 Mode d\'édition changé:', editorMode);
    if (editorMode === 'sections') {
      const newContent = generateHTML();
      setContent(newContent);
      console.log('✅ Contenu généré depuis les sections');
    } else if (editorMode === 'wysiwyg') {
      setContent(wysiwygContent);
      console.log('✅ Contenu synchronisé depuis WYSIWYG');
    }
    // Pour le mode HTML, on garde le contenu tel quel
  }, [sections, wysiwygContent, editorMode]);

  // ✅ MODIFIÉ : Synchroniser les sections quand elles changent
  useEffect(() => {
    if (editorMode === 'sections') {
      const newContent = generateHTML();
      setContent(newContent);
    }
  }, [sections]);

  // Fonctions existantes (loadPage, savePage, etc.)
  useEffect(() => {
    loadPage();
  }, [id]);

  // ✅ MODIFIÉ : Fonction de chargement améliorée
  const loadPage = async () => {
    try {
      setLoading(true);
      console.log('🚀 Chargement de la page pour édition:', id);
      
      const request = await fetch(`/api/pages/${id}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      });
      
      if (request.ok) {
        const response = await request.json();
        if (response.success && response.data) {
          const pageData = response.data;
          setData(pageData);
          setTitle(pageData.title);
          setSlug(pageData.slug);
          setContent(pageData.content);
          setWysiwygContent(pageData.content);
          setPublished(pageData.published);

          // ✅ NOUVEAU : Charger les sections et le mode d'édition sauvegardés
          if (pageData.sections && Array.isArray(pageData.sections)) {
            setSections(pageData.sections);
            console.log('📋 Sections chargées:', pageData.sections.length);
          }
          
          if (pageData.editorMode) {
            setEditorMode(pageData.editorMode);
            console.log('🎯 Mode d\'édition chargé:', pageData.editorMode);
          }
          
          console.log('✅ Page chargée pour édition');
        }
      } else {
        throw new Error('Page non trouvée');
      }
    } catch (err) {
      console.error('❌ Erreur lors du chargement:', err);
      setError(err instanceof Error ? err.message : 'Erreur de chargement');
    } finally {
      setLoading(false);
    }
  };

  // ✅ MODIFIÉ : Fonction de sauvegarde améliorée
// ✅ MODIFIÉ : Fonction de sauvegarde améliorée avec gestion d'erreurs
const savePage = async () => {
  try {
    setSaving(true);
    console.log('💾 Sauvegarde de la page...');
    console.log('📊 Données à sauvegarder:', {
      mode: editorMode,
      sectionsCount: sections.length,
      contentLength: content.length
    });
    
    let finalContent = content;
    
    // ✅ AMÉLIORATION : Générer le contenu final selon le mode
    if (editorMode === 'sections') {
      finalContent = generateHTML();
      console.log('🔄 Contenu généré depuis les sections pour la sauvegarde');
    } else if (editorMode === 'wysiwyg') {
      finalContent = wysiwygContent;
      console.log('🔄 Contenu pris depuis WYSIWYG pour la sauvegarde');
    }
    
    // Nettoyage du contenu existant
    if (finalContent.includes('🎨 Prêt à personnaliser') || finalContent.includes('id="welcome-section"')) {
      finalContent = finalContent.replace(
        /<!-- ✅ SECTION À SUPPRIMER APRÈS PREMIÈRE ÉDITION -->\s*<div id="welcome-section"[\s\S]*?<\/div>\s*<\/div>/gi,
        ''
      );
      
      if (finalContent.includes('id="welcome-section"')) {
        finalContent = finalContent.replace(
          /<div id="welcome-section"[^>]*>[\s\S]*?<\/div>\s*(?:<\/div>)?/gi,
          ''
        );
      }
      
      if (finalContent.includes('🎨 Prêt à personnaliser')) {
        finalContent = finalContent.replace(
          /<div[^>]*>[\s\S]*?🎨 Prêt à personnaliser[\s\S]*?Chargement ultra-rapide[\s\S]*?<\/div>[\s\S]*?<\/div>/gi,
          ''
        );
      }
      
      console.log('🧹 Section "Prêt à personnaliser" supprimée automatiquement');
    }
    
    // ✅ CORRIGÉ : Valider les données avant envoi
    const saveData = {
      title: title?.trim() || 'Page sans titre',
      slug: slug?.trim() || 'page-sans-slug',
      content: finalContent || '',
      published: Boolean(published),
      sections: Array.isArray(sections) ? sections : [],
      editorMode: editorMode || 'sections'
    };

    console.log('💾 Données complètes à sauvegarder:', saveData);
    
    const request = await fetch(`/api/pages/${id}`, {
      method: 'PUT',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify(saveData)
    });
    
    if (request.ok) {
      const response = await request.json();
      if (response.success) {
        console.log('✅ Page sauvegardée avec succès');
        setContent(finalContent);
        setWysiwygContent(finalContent);
        
        // ✅ NOUVEAU : Message de confirmation plus visible
        const successMessage = document.createElement('div');
        successMessage.style.cssText = `
          position: fixed;
          top: 20px;
          right: 20px;
          background: #10b981;
          color: white;
          padding: 15px 25px;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          z-index: 1000;
          font-weight: 500;
        `;
        successMessage.innerHTML = '✅ Page sauvegardée avec succès !';
        document.body.appendChild(successMessage);
        
        setTimeout(() => {
          document.body.removeChild(successMessage);
        }, 3000);
        
        // Recharger les données pour vérifier la persistance
        await loadPage();
      } else {
        throw new Error(response.message || 'Erreur lors de la sauvegarde');
      }
    } else {
      const errorResponse = await request.json();
      console.error('❌ Erreur de l\'API:', errorResponse);
      throw new Error(errorResponse.message || 'Erreur de communication avec le serveur');
    }
  } catch (err) {
    console.error('❌ Erreur lors de la sauvegarde:', err);
    
    // ✅ NOUVEAU : Message d'erreur plus visible
    const errorMessage = document.createElement('div');
    errorMessage.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #ef4444;
      color: white;
      padding: 15px 25px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      z-index: 1000;
      font-weight: 500;
    `;
    errorMessage.innerHTML = `❌ Erreur: ${err instanceof Error ? err.message : 'Erreur inconnue'}`;
    document.body.appendChild(errorMessage);
    
    setTimeout(() => {
      document.body.removeChild(errorMessage);
    }, 5000);
  } finally {
    setSaving(false);
  }
};

  const openShareLink = () => {
    if (!slug) {
      alert('Veuillez d\'abord définir un slug pour cette page');
      return;
    }
    const shareUrl = `${window.location.origin}/p/${tenant}/${slug}`;
    window.open(shareUrl, '_blank');
  };

  const copyShareLink = () => {
    if (!slug) {
      alert('Veuillez d\'abord définir un slug pour cette page');
      return;
    }
    const shareUrl = `${window.location.origin}/p/${tenant}/${slug}`;
    navigator.clipboard.writeText(shareUrl)
      .then(() => {
        alert('Lien copié dans le presse-papiers !');
      })
      .catch(() => {
        alert('Impossible de copier le lien.');
      });
  };

  // Templates existants
  const templates = {
    'hero-simple': `
<div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 80px 40px; text-align: center; border-radius: 15px; margin-bottom: 40px;">
  <h1 style="font-size: 48px; margin-bottom: 20px; font-weight: bold;">Titre Principal</h1>
  <p style="font-size: 20px; margin-bottom: 30px; opacity: 0.9;">Sous-titre accrocheur qui explique votre offre</p>
  <button style="background: #ff6b6b; color: white; padding: 15px 40px; border: none; border-radius: 50px; font-size: 18px; font-weight: bold; cursor: pointer;">
    Commencer maintenant
  </button>
</div>`,
  };

  const insertTemplate = (template: string) => {
    if (templates[template as keyof typeof templates]) {
      let cleanedCurrentContent = content;
      
      if (cleanedCurrentContent.includes('🎨 Prêt à personnaliser') || cleanedCurrentContent.includes('id="welcome-section"')) {
        cleanedCurrentContent = cleanedCurrentContent.replace(
          /<!-- ✅ SECTION À SUPPRIMER APRÈS PREMIÈRE ÉDITION -->\s*<div id="welcome-section"[\s\S]*?<\/div>\s*<\/div>/gi,
          ''
        );
        
        if (cleanedCurrentContent.includes('id="welcome-section"')) {
          cleanedCurrentContent = cleanedCurrentContent.replace(
            /<div id="welcome-section"[^>]*>[\s\S]*?<\/div>\s*(?:<\/div>)?/gi,
            ''
          );
        }
        
        if (cleanedCurrentContent.includes('🎨 Prêt à personnaliser')) {
          cleanedCurrentContent = cleanedCurrentContent.replace(
            /<div[^>]*>[\s\S]*?🎨 Prêt à personnaliser[\s\S]*?Chargement ultra-rapide[\s\S]*?<\/div>[\s\S]*?<\/div>/gi,
            ''
          );
        }
        
        console.log('✨ Section supprimée avant ajout de template');
      }
      
      const newContent = cleanedCurrentContent + '\n\n' + templates[template as keyof typeof templates];
      setContent(newContent);
      setWysiwygContent(newContent);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-700">Chargement de l'éditeur...</h2>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center bg-white p-8 rounded-lg shadow-lg">
          <div className="text-red-500 text-6xl mb-4">❌</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Erreur</h1>
          <p className="text-red-600 mb-6">{error}</p>
          <button 
            onClick={() => router.back()}
            className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
          >
            ← Retour
          </button>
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
            <button
              onClick={() => router.push(`/s/${tenant}/dashboard/pages`)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour aux pages
            </button>
            <div>
              <h1 className="text-xl font-semibold text-gray-800">Éditeur de page</h1>
              <p className="text-sm text-gray-500">ID: {id} | Mode: {editorMode}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('editor')}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
                activeTab === 'editor' 
                  ? 'bg-pink-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <Settings className="w-4 h-4" />
              Éditeur
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
                activeTab === 'preview' 
                  ? 'bg-pink-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <Eye className="w-4 h-4" />
              Aperçu
            </button>
            <button
              onClick={savePage}
              disabled={saving}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:bg-green-400 flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Sauvegarde...' : 'Sauvegarder'}
            </button>

            {/* Boutons de partage */}
            <div className="flex items-center gap-2 border-l border-gray-300 pl-3 ml-3">
              <button
                onClick={copyShareLink}
                disabled={!slug}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 flex items-center gap-2 text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copier le lien
              </button>
              <button
                onClick={openShareLink}
                disabled={!slug}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400 flex items-center gap-2 text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-2M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Voir la page
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4">
        {activeTab === 'editor' ? (
          <div className="grid grid-cols-12 gap-6">
            {/* Sidebar avec templates */}
            <div className="col-span-3">
              <div className="bg-white rounded-lg shadow-sm p-4 max-h-screen overflow-y-auto">
                <h3 className="font-semibold text-gray-800 mb-4">📚 Bibliothèque de Templates</h3>
                
                <div className="mb-6">
                  <h4 className="font-medium text-gray-700 mb-2 text-sm uppercase tracking-wide">🎯 Sections Hero</h4>
                  <div className="space-y-1">
                    <button
                      onClick={() => insertTemplate('hero-simple')}
                      className="w-full text-left p-2 bg-gray-50 hover:bg-blue-50 rounded text-xs transition-colors"
                    >
                      Hero Simple
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Éditeur principal */}
            <div className="col-span-9">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Titre de la page
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      placeholder="Titre de votre page"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Slug (URL)
                    </label>
                    <input
                      type="text"
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      placeholder="url-de-votre-page"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="published"
                      checked={published}
                      onChange={(e) => setPublished(e.target.checked)}
                      className="w-4 h-4 text-pink-600"
                    />
                    <label htmlFor="published" className="text-sm font-medium text-gray-700">
                      Publier cette page
                    </label>
                  </div>

                  {/* Boutons de mode d'édition */}
                  <div className="flex items-center gap-2 mb-4">
                    <button
                      onClick={() => setEditorMode('wysiwyg')}
                      className={`px-4 py-2 rounded-lg text-sm font-medium ${
                        editorMode === 'wysiwyg' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      ✏️ Éditeur WYSIWYG
                    </button>
                    <button
                      onClick={() => setEditorMode('sections')}
                      className={`px-4 py-2 rounded-lg text-sm font-medium ${
                        editorMode === 'sections' 
                          ? 'bg-green-600 text-white' 
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      🎯 Éditeur par Sections
                    </button>
                    <button
                      onClick={() => setEditorMode('html')}
                      className={`px-4 py-2 rounded-lg text-sm font-medium ${
                        editorMode === 'html' 
                          ? 'bg-orange-600 text-white' 
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      💻 Code HTML
                    </button>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Contenu de la page
                    </label>
                    
                    {editorMode === 'wysiwyg' ? (
                      /* Éditeur WYSIWYG */
                      <div className="space-y-4">
                        <h3 className="text-lg font-medium text-gray-700 mb-4">
                          ✨ Éditeur WYSIWYG - Modifiez visuellement votre contenu
                        </h3>
                        
                        {/* Barre d'outils de formatage */}
                        <div className="flex flex-wrap gap-2 p-3 bg-gray-50 border border-gray-300 rounded-t-lg">
                          <button
                            type="button"
                            onClick={() => formatText('bold')}
                            className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-100 font-bold"
                          >
                            B
                          </button>
                          <button
                            type="button"
                            onClick={() => formatText('italic')}
                            className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-100 italic"
                          >
                            I
                          </button>
                          <button
                            type="button"
                            onClick={() => formatText('underline')}
                            className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-100 underline"
                          >
                            U
                          </button>
                          <div className="w-px h-6 bg-gray-300"></div>
                          <button
                            type="button"
                            onClick={() => formatText('formatBlock', 'h1')}
                            className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-100"
                          >
                            H1
                          </button>
                          <button
                            type="button"
                            onClick={() => formatText('formatBlock', 'h2')}
                            className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-100"
                          >
                            H2
                          </button>
                          <button
                            type="button"
                            onClick={() => formatText('formatBlock', 'p')}
                            className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-100"
                          >
                            P
                          </button>
                          <div className="w-px h-6 bg-gray-300"></div>
                          <button
                            type="button"
                            onClick={() => formatText('insertUnorderedList')}
                            className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-100"
                          >
                            • Liste
                          </button>
                          <button
                            type="button"
                            onClick={() => formatText('insertOrderedList')}
                            className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-100"
                          >
                            1. Liste
                          </button>
                          <div className="w-px h-6 bg-gray-300"></div>
                          <button
                            type="button"
                            onClick={() => {
                              const url = prompt('URL du lien:');
                              if (url) formatText('createLink', url);
                            }}
                            className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-100"
                          >
                            🔗 Lien
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const buttonText = prompt('Texte du bouton:') || 'Mon Bouton';
                              insertHTML(`<button style="background: #667eea; color: white; padding: 12px 24px; border: none; border-radius: 8px; font-weight: bold; cursor: pointer;">${buttonText}</button>`);
                            }}
                            className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-100"
                          >
                            🔘 Bouton
                          </button>
                        </div>
                        
                        <div
                          contentEditable
                          className="w-full min-h-96 px-3 py-2 border-t-0 border border-gray-300 rounded-b-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
                          style={{ minHeight: '400px' }}
                          dangerouslySetInnerHTML={{ __html: wysiwygContent }}
                          onInput={(e) => {
                            const newContent = e.currentTarget.innerHTML;
                            setWysiwygContent(newContent);
                            setContent(newContent);
                          }}
                          onBlur={(e) => {
                            const newContent = e.currentTarget.innerHTML;
                            setWysiwygContent(newContent);
                            setContent(newContent);
                          }}
                        />
                        
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                          <h4 className="font-semibold text-blue-800 mb-2">💡 Conseils pour l'éditeur WYSIWYG :</h4>
                          <ul className="text-sm text-blue-700 space-y-1">
                            <li>• Sélectionnez du texte puis cliquez sur les boutons pour le formater</li>
                            <li>• Utilisez H1 pour les titres principaux, H2 pour les sous-titres</li>
                            <li>• Créez des boutons attractifs avec le bouton "🔘 Bouton"</li>
                            <li>• Ajoutez des liens en sélectionnant le texte et cliquant sur "🔗 Lien"</li>
                            <li>• L'éditeur génère automatiquement du HTML propre</li>
                          </ul>
                        </div>
                      </div>
                    ) : editorMode === 'sections' ? (
                      /* Éditeur par sections */
                      <div className="space-y-4">
                        <h3 className="text-lg font-medium text-gray-700 mb-4">🎯 Éditeur par Sections - Créez des sections structurées</h3>
                        
                        {sections.map((section, index) => (
                          <div key={section.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="font-medium text-gray-700">
                                {section.type === 'hero' ? '🎯 Section Hero' : 
                                 section.type === 'content' ? '📝 Section Contenu' :
                                 section.type === 'features' ? '⭐ Fonctionnalités' :
                                 section.type === 'pricing' ? '💰 Tarifs' :
                                 section.type === 'cta' ? '📞 Call-to-Action' : 'Section'} #{index + 1}
                              </h4>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => moveSection(section.id, 'up')}
                                  disabled={index === 0}
                                  className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50"
                                >
                                  ↑
                                </button>
                                <button
                                  onClick={() => moveSection(section.id, 'down')}
                                  disabled={index === sections.length - 1}
                                  className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50"
                                >
                                  ↓
                                </button>
                                <button
                                  onClick={() => removeSection(section.id)}
                                  className="p-1 text-red-400 hover:text-red-600"
                                >
                                  🗑️
                                </button>
                              </div>
                            </div>
                            
                            <div className="space-y-3 bg-white p-4 rounded-lg">
                              <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">📝 Titre</label>
                                <input
                                  type="text"
                                  value={section.title}
                                  onChange={(e) => updateSection(section.id, 'title', e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                  placeholder="Votre titre ici..."
                                />
                              </div>
                              
                              <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">💬 Texte</label>
                                <textarea
                                  value={section.text}
                                  onChange={(e) => updateSection(section.id, 'text', e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                  rows={3}
                                  placeholder="Votre contenu ici..."
                                />
                              </div>
                              
                              {(section.type === 'hero' || section.type === 'cta' || section.type === 'pricing') && (
                                <div>
                                  <label className="block text-sm font-medium text-gray-600 mb-1">🔘 Texte du bouton</label>
                                  <input
                                    type="text"
                                    value={section.buttonText || ''}
                                    onChange={(e) => updateSection(section.id, 'buttonText', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Texte du bouton..."
                                  />
                                </div>
                              )}

                              {section.type === 'pricing' && (
                                <div>
                                  <label className="block text-sm font-medium text-gray-600 mb-1">💰 Prix</label>
                                  <input
                                    type="text"
                                    value={section.price || ''}
                                    onChange={(e) => updateSection(section.id, 'price', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="29€"
                                  />
                                </div>
                              )}

                              {section.type === 'features' && (
                                <div>
                                  <label className="block text-sm font-medium text-gray-600 mb-1">⭐ Fonctionnalités</label>
                                  {(section.features || []).map((feature, featureIndex) => (
                                    <div key={featureIndex} className="flex gap-2 mb-2">
                                      <input
                                        type="text"
                                        value={feature}
                                        onChange={(e) => {
                                          const newFeatures = [...(section.features || [])];
                                          newFeatures[featureIndex] = e.target.value;
                                          updateSection(section.id, 'features', newFeatures);
                                        }}
                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder={`Fonctionnalité ${featureIndex + 1}`}
                                      />
                                      <button
                                        onClick={() => {
                                          const newFeatures = (section.features || []).filter((_, i) => i !== featureIndex);
                                          updateSection(section.id, 'features', newFeatures);
                                        }}
                                        className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                                      >
                                        ✕
                                      </button>
                                    </div>
                                  ))}
                                  <button
                                    onClick={() => {
                                      const newFeatures = [...(section.features || []), 'Nouvelle fonctionnalité'];
                                      updateSection(section.id, 'features', newFeatures);
                                    }}
                                    className="text-blue-600 hover:bg-blue-50 px-3 py-1 rounded text-sm"
                                  >
                                    + Ajouter une fonctionnalité
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                        
                        {/* Boutons pour ajouter des sections */}
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 bg-gray-50">
                          <p className="text-gray-600 mb-4 text-center font-medium">➕ Ajouter une nouvelle section :</p>
                          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                            <button
                              onClick={() => addSection('hero')}
                              className="px-4 py-3 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 text-sm font-medium transition-colors flex flex-col items-center gap-1"
                            >
                              🎯
                              <span>Hero</span>
                            </button>
                            <button
                              onClick={() => addSection('content')}
                              className="px-4 py-3 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 text-sm font-medium transition-colors flex flex-col items-center gap-1"
                            >
                              📝
                              <span>Contenu</span>
                            </button>
                            <button
                              onClick={() => addSection('features')}
                              className="px-4 py-3 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 text-sm font-medium transition-colors flex flex-col items-center gap-1"
                            >
                              ⭐
                              <span>Fonctionnalités</span>
                            </button>
                            <button
                              onClick={() => addSection('pricing')}
                              className="px-4 py-3 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 text-sm font-medium transition-colors flex flex-col items-center gap-1"
                            >
                              💰
                              <span>Tarifs</span>
                            </button>
                            <button
                              onClick={() => addSection('cta')}
                              className="px-4 py-3 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 text-sm font-medium transition-colors flex flex-col items-center gap-1"
                            >
                              📞
                              <span>CTA</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* Éditeur HTML */
                      <div>
                        <h3 className="text-lg font-medium text-gray-700 mb-4">💻 Éditeur HTML - Code avancé</h3>
                        <textarea
                          value={content}
                          onChange={(e) => setContent(e.target.value)}
                          className="w-full h-96 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent font-mono text-sm"
                          placeholder="Écrivez votre contenu HTML ici..."
                        />
                        <p className="text-xs text-gray-500 mt-2">
                          Mode HTML avancé. Vous pouvez utiliser tout le HTML et CSS que vous voulez.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Aperçu */
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-1">Aperçu de : {title}</h3>
              <p className="text-sm text-blue-600">URL: /{slug}</p>
              <p className="text-xs text-blue-500">Mode: {editorMode} | Sections: {sections.length}</p>
            </div>
            <div 
              className="border rounded-lg p-6 min-h-[500px]"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
// ✅ COMPOSANT : Modal de collecte des informations client
const PaymentModal = ({ productId, pageId, tenant, onClose, onPayment }: { 
  productId: string; 
  pageId: string; 
  tenant: string; 
  onClose: () => void;
  onPayment: (data: { productId: string; customerName: string; customerEmail: string; pageId: string; tenant: string }) => Promise<void>;
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await onPayment({
      productId,
      customerName,
      customerEmail,
      pageId,
      tenant
    });
    
    setIsSubmitting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Finaliser votre achat</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Votre nom complet
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Jean Dupont"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Votre email
            </label>
            <input
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="jean@example.com"
            />
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm text-blue-700">
              🔒 Paiement sécurisé par Stripe. Vous serez redirigé vers une page de paiement sécurisée.
            </p>
          </div>
          
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !customerName || !customerEmail}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isSubmitting ? '🔄 Traitement...' : '💳 Payer maintenant'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

function initiatePayment(arg0: { productId: string; customerName: string; customerEmail: string; pageId: any; tenant: any; }) {
  throw new Error('Function not implemented.');
}
