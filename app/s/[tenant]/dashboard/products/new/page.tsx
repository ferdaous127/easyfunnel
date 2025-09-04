'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { ArrowLeft, Upload, Plus, X, Package } from 'lucide-react';

interface Page {
  id: string;
  title: string;
  slug?: string;
}

interface ProductFormData {
  name: string;
  description: string;
  price: number;
  type: 'ebook' | 'subscription' | 'course';
  fileUrl: string;
  features: string[];
  linkedPageId: string;
}

export default function NewProductPage() {
  const params = useParams();
  const router = useRouter();
  const tenant = params?.tenant as string;

  // ✅ CORRECTION : Une seule déclaration de formData
  const [productFormData, setProductFormData] = useState<ProductFormData>({
    name: '',
    description: '',
    price: 0,
    type: 'ebook',
    fileUrl: '',
    features: [''],
    linkedPageId: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  // ✅ États pour les pages
  const [pages, setPages] = useState<Page[]>([]);
  const [loadingPages, setLoadingPages] = useState(false);

  // ✅ Charger les pages disponibles
  useEffect(() => {
    const fetchPages = async () => {
      try {
        setLoadingPages(true);
        const response = await fetch('/api/pages', {
          method: 'GET',
          credentials: 'include'
        });
        
        if (response.ok) {
          const result = await response.json();
          if (result.success) {
            setPages(result.data || []);
          }
        }
      } catch (error) {
        console.error('❌ Erreur lors du chargement des pages:', error);
      } finally {
        setLoadingPages(false);
      }
    };

    fetchPages();
  }, []);

  // Gestion du formulaire
  const handleInputChange = (field: keyof ProductFormData, value: any) => {
    setProductFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Gestion des fonctionnalités
  const addFeature = () => {
    setProductFormData(prev => ({
      ...prev,
      features: [...prev.features, '']
    }));
  };

  const updateFeature = (index: number, value: string) => {
    setProductFormData(prev => ({
      ...prev,
      features: prev.features.map((feature, i) => i === index ? value : feature)
    }));
  };

  const removeFeature = (index: number) => {
    setProductFormData(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  // Upload de fichier PDF
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Vérifier que c'est un PDF
    if (file.type !== 'application/pdf') {
      setError('Seuls les fichiers PDF sont acceptés');
      return;
    }

    // Vérifier la taille (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError('Le fichier ne peut pas dépasser 10MB');
      return;
    }

    try {
      setUploadingFile(true);
      setError(null);

      const uploadFormData = new FormData();
      uploadFormData.append('file', file);

      const response = await fetch('/api/products/upload', {
        method: 'POST',
        body: uploadFormData,
        credentials: 'include'
      });

      const result = await response.json();

      if (result.success) {
        setUploadedFile(result.fileUrl);
        handleInputChange('fileUrl', result.fileUrl);
        console.log('✅ Fichier uploadé:', result.fileUrl);
      } else {
        setError(result.message || 'Erreur lors de l\'upload');
      }
    } catch (err) {
      console.error('❌ Erreur upload:', err);
      setError('Erreur lors de l\'upload du fichier');
    } finally {
      setUploadingFile(false);
    }
  };

  // Soumettre le formulaire
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!productFormData.name.trim()) {
      setError('Le nom du produit est requis');
      return;
    }

    if (!productFormData.description.trim()) {
      setError('La description est requise');
      return;
    }

    if (productFormData.price <= 0) {
      setError('Le prix doit être supérieur à 0');
      return;
    }

    if (productFormData.type === 'ebook' && !productFormData.fileUrl) {
      setError('Un fichier PDF est requis pour les ebooks');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Préparer les données
      const dataToSend = {
        ...productFormData,
        price: Math.round(productFormData.price * 100), // Convertir en centimes
        features: productFormData.features.filter(f => f.trim() !== '') // Filtrer les fonctionnalités vides
      };

      console.log('📤 Envoi des données:', dataToSend);

      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend),
        credentials: 'include'
      });

      const result = await response.json();

      if (result.success) {
        console.log('✅ Produit créé:', result.data);
        setSuccess(true);
        
        // Rediriger après 2 secondes
        setTimeout(() => {
          router.push(`/s/${tenant}/dashboard/products`);
        }, 2000);
      } else {
        setError(result.message || 'Erreur lors de la création du produit');
        console.error('❌ Erreur API:', result);
      }
    } catch (err) {
      console.error('❌ Erreur:', err);
      setError('Erreur lors de la création du produit');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Produit créé avec succès !</h2>
          <p className="text-gray-600 mb-4">Redirection en cours...</p>
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600 mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* En-tête */}
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour aux produits
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Créer un nouveau produit</h1>
          <p className="text-gray-600">Ajoutez un ebook, abonnement ou formation à votre catalogue</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Informations de base */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom du produit *
                </label>
                <input
                  type="text"
                  value={productFormData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Ex: Guide Marketing Digital"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prix (€) *
                </label>
                <input
                  type="number"
                  value={productFormData.price}
                  onChange={(e) => handleInputChange('price', parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="29.00"
                  min="0"
                  step="0.01"
                  required
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                value={productFormData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Décrivez votre produit en détail..."
                required
              />
            </div>

            {/* Type de produit */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type de produit *
              </label>
              <select
                value={productFormData.type}
                onChange={(e) => handleInputChange('type', e.target.value as 'ebook' | 'subscription' | 'course')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="ebook">📚 Ebook (PDF)</option>
                <option value="subscription">🔄 Abonnement mensuel</option>
                <option value="course">🎓 Formation en ligne</option>
              </select>
            </div>

            {/* Upload fichier pour ebook */}
            {productFormData.type === 'ebook' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fichier PDF *
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                  {uploadedFile ? (
                    <div className="text-center">
                      <div className="text-green-600 mb-2">✅ Fichier uploadé avec succès</div>
                      <p className="text-sm text-gray-600 mb-4">{uploadedFile}</p>
                      <label className="cursor-pointer">
                        <input
                          type="file"
                          accept=".pdf"
                          onChange={handleFileUpload}
                          className="hidden"
                          disabled={uploadingFile}
                        />
                        <span className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
                          {uploadingFile ? 'Remplacement...' : 'Remplacer le fichier'}
                        </span>
                      </label>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <label className="cursor-pointer">
                        <input
                          type="file"
                          accept=".pdf"
                          onChange={handleFileUpload}
                          className="hidden"
                          disabled={uploadingFile}
                        />
                        <span className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
                          {uploadingFile ? 'Upload en cours...' : 'Choisir un fichier PDF'}
                        </span>
                      </label>
                      <p className="text-sm text-gray-500 mt-2">Maximum 10MB</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ✅ NOUVEAU : Section de liaison avec une page */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                📄 Liaison avec une page de vente
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Associez ce produit à une page existante pour automatiser les ventes
              </p>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Page de vente (optionnel)
                </label>
                <select
                  value={productFormData.linkedPageId}
                  onChange={(e) => handleInputChange('linkedPageId', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={loadingPages}
                >
                  <option value="">Aucune page sélectionnée</option>
                  {pages.map((page) => (
                    <option key={page.id} value={page.id}>
                      📄 {page.title || `Page ${page.id}`}
                      {page.slug && ` (/${page.slug})`}
                    </option>
                  ))}
                </select>
                
                {loadingPages && (
                  <p className="text-sm text-gray-500 mt-1">
                    Chargement des pages...
                  </p>
                )}
                
                {productFormData.linkedPageId && (
                  <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm text-green-700">
                      ✅ Cette page détectera automatiquement ce produit et affichera les boutons de paiement appropriés
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Fonctionnalités */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fonctionnalités
              </label>
              <div className="space-y-3">
                {productFormData.features.map((feature, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={feature}
                      onChange={(e) => updateFeature(index, e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Ex: 150 pages de contenu exclusif"
                    />
                    {productFormData.features.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeFeature(index)}
                        className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addFeature}
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Ajouter une fonctionnalité
                </button>
              </div>
            </div>

            {/* Messages d'erreur et de succès */}
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700">{error}</p>
              </div>
            )}

            {/* Boutons */}
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => router.back()}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Création...
                  </>
                ) : (
                  <>
                    <Package className="w-4 h-4" />
                    Créer le produit
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}