'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Upload, X, Plus, Save, Package } from 'lucide-react';

interface ProductFormData {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  type: 'ebook' | 'course' | 'subscription' | 'service';
  features: string[];
  active: boolean;
  recurring?: {
    interval: 'month' | 'year';
    interval_count: number;
  };
  fileUrl?: string;
}

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const tenant = params?.tenant as string;
  const productId = params?.id as string;

  const [formData, setFormData] = useState<ProductFormData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  // Charger les données du produit
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/products/${productId}`, {
          method: 'GET',
          credentials: 'include'
        });

        if (response.ok) {
          const result = await response.json();
          if (result.success) {
            const product = result.data;
            setFormData({
              ...product,
              price: product.price / 100, // Convertir depuis les centimes
              features: product.features || ['']
            });
            setUploadedFile(product.fileUrl || null);
            console.log('✅ Produit chargé pour édition:', product.name);
          } else {
            setError(result.message || 'Produit non trouvé');
          }
        } else {
          setError('Erreur lors du chargement du produit');
        }
      } catch (err) {
        console.error('❌ Erreur:', err);
        setError('Erreur de connexion');
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  // Gestion du formulaire
  const handleInputChange = (field: keyof ProductFormData, value: any) => {
    if (!formData) return;
    setFormData(prev => prev ? { ...prev, [field]: value } : null);
  };

  // Gestion des fonctionnalités
  const addFeature = () => {
    if (!formData) return;
    setFormData(prev => prev ? {
      ...prev,
      features: [...prev.features, '']
    } : null);
  };

  const updateFeature = (index: number, value: string) => {
    if (!formData) return;
    setFormData(prev => prev ? {
      ...prev,
      features: prev.features.map((feature, i) => i === index ? value : feature)
    } : null);
  };

  const removeFeature = (index: number) => {
    if (!formData) return;
    setFormData(prev => prev ? {
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    } : null);
  };

  // Upload de fichier PDF
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !formData) return;

    if (file.type !== 'application/pdf') {
      setError('Seuls les fichiers PDF sont acceptés');
      return;
    }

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

  // Sauvegarder le produit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData) return;

    // Validation
    if (!formData.name.trim()) {
      setError('Le nom du produit est requis');
      return;
    }

    if (!formData.description.trim()) {
      setError('La description est requise');
      return;
    }

    if (formData.price <= 0) {
      setError('Le prix doit être supérieur à 0');
      return;
    }

    if (formData.type === 'ebook' && !formData.fileUrl) {
      setError('Un fichier PDF est requis pour les ebooks');
      return;
    }

    try {
      setSaving(true);
      setError(null);

      // Préparer les données
      const productData = {
        ...formData,
        price: Math.round(formData.price * 100), // Convertir en centimes
        features: formData.features.filter(f => f.trim() !== ''),
        downloadable: formData.type === 'ebook'
      };

      // Si c'est un abonnement, ajouter les infos de récurrence
      if (formData.type === 'subscription') {
        productData.recurring = {
          interval: 'month',
          interval_count: 1
        };
      }

      console.log('📤 Mise à jour des données:', productData);

      const response = await fetch(`/api/products/${productId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(productData)
      });

      const result = await response.json();

      if (result.success) {
        console.log('✅ Produit mis à jour:', result.data);
        router.push(`/s/${tenant}/dashboard/products`);
      } else {
        setError(result.message || 'Erreur lors de la mise à jour');
      }
    } catch (err) {
      console.error('❌ Erreur:', err);
      setError('Erreur lors de la mise à jour du produit');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="bg-white rounded-lg p-6 space-y-4">
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              <div className="h-10 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              <div className="h-24 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error && !formData) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Produit non trouvé</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <button
              onClick={() => router.back()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
            >
              ← Retour
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!formData) return null;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* En-tête */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900">Modifier le produit</h1>
            <p className="text-gray-600 mt-1">{formData.name}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              formData.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
            }`}>
              {formData.active ? '✅ Actif' : '⏸️ Inactif'}
            </span>
          </div>
        </div>

        {/* Formulaire */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Informations de base */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom du produit *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Ex: Guide Marketing Digital"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type de produit *
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => handleInputChange('type', e.target.value as ProductFormData['type'])}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="ebook">📚 Ebook (PDF téléchargeable)</option>
                  <option value="course">🎓 Formation en ligne</option>
                  <option value="subscription">🔄 Abonnement mensuel</option>
                  <option value="service">💼 Service</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Décrivez votre produit en quelques phrases..."
                required
              />
            </div>

            {/* Prix et devise */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prix * {formData.type === 'subscription' && '(par mois)'}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.price}
                    onChange={(e) => handleInputChange('price', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0.00"
                    required
                  />
                  <span className="absolute right-3 top-2 text-gray-500">€</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Devise
                </label>
                <select
                  value={formData.currency}
                  onChange={(e) => handleInputChange('currency', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="eur">EUR (€)</option>
                  <option value="usd">USD ($)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Statut
                </label>
                <select
                  value={formData.active ? 'active' : 'inactive'}
                  onChange={(e) => handleInputChange('active', e.target.value === 'active')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="active">✅ Actif</option>
                  <option value="inactive">⏸️ Inactif</option>
                </select>
              </div>
            </div>

            {/* Upload de fichier pour les ebooks */}
            {formData.type === 'ebook' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fichier PDF *
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                  {uploadedFile ? (
                    <div className="text-center">
                      <div className="text-green-600 mb-2">✅ Fichier présent</div>
                      <p className="text-sm text-gray-600 mb-2">{uploadedFile}</p>
                      <div className="space-x-3">
                        <label className="cursor-pointer">
                          <span className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition text-sm">
                            {uploadingFile ? 'Remplacement...' : 'Remplacer le fichier'}
                          </span>
                          <input
                            type="file"
                            accept=".pdf"
                            onChange={handleFileUpload}
                            className="hidden"
                            disabled={uploadingFile}
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            setUploadedFile(null);
                            handleInputChange('fileUrl', '');
                          }}
                          className="text-red-600 hover:text-red-700 text-sm"
                        >
                          Supprimer
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <div className="space-y-2">
                        <label className="cursor-pointer">
                          <span className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
                            {uploadingFile ? 'Upload en cours...' : 'Choisir un fichier PDF'}
                          </span>
                          <input
                            type="file"
                            accept=".pdf"
                            onChange={handleFileUpload}
                            className="hidden"
                            disabled={uploadingFile}
                          />
                        </label>
                        <p className="text-sm text-gray-500">Maximum 10MB</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Fonctionnalités */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fonctionnalités principales
              </label>
              <div className="space-y-2">
                {formData.features.map((feature, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={feature}
                      onChange={(e) => updateFeature(index, e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Ex: 150 pages de contenu exclusif"
                    />
                    <button
                      type="button"
                      onClick={() => removeFeature(index)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                    >
                      <X className="w-5 h-5" />
                    </button>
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

            {/* Message d'erreur */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-700">❌ {error}</p>
              </div>
            )}

            {/* Boutons */}
            <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={() => router.back()}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={saving || uploadingFile}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg transition flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                {saving ? 'Sauvegarde...' : 'Sauvegarder'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}