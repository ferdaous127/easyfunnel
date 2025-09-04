'use client';

import { useState, useEffect } from 'react';
import { Package, Plus, Check } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  type: 'ebook' | 'course' | 'subscription' | 'service';
  active: boolean;
}

interface ProductSelectorProps {
  selectedProductId?: string;
  onProductSelect: (productId: string) => void;
  showCreateNew?: boolean;
}

export default function ProductSelector({
  selectedProductId,
  onProductSelect,
  showCreateNew = true
}: ProductSelectorProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showSelector, setShowSelector] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products', {
          credentials: 'include'
        });

        if (response.ok) {
          const result = await response.json();
          if (result.success) {
            setProducts(result.data.filter((p: Product) => p.active));
          }
        }
      } catch (error) {
        console.error('❌ Erreur chargement produits:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const selectedProduct = products.find(p => p.id === selectedProductId);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Produit à vendre</h3>
        <button
          onClick={() => setShowSelector(!showSelector)}
          className="text-blue-600 hover:text-blue-700 text-sm"
        >
          {selectedProduct ? 'Changer' : 'Sélectionner'}
        </button>
      </div>

      {/* Produit sélectionné */}
      {selectedProduct && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Package className="w-5 h-5 text-blue-600 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-medium text-blue-900">{selectedProduct.name}</h4>
              <p className="text-sm text-blue-700 mt-1">{selectedProduct.description}</p>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-lg font-bold text-blue-900">
                  {(selectedProduct.price / 100).toFixed(2)} {selectedProduct.currency.toUpperCase()}
                  {selectedProduct.type === 'subscription' && '/mois'}
                </span>
                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                  {selectedProduct.type === 'ebook' ? '📚 Ebook' :
                   selectedProduct.type === 'subscription' ? '🔄 Abonnement' :
                   selectedProduct.type === 'course' ? '🎓 Formation' : '💼 Service'}
                </span>
              </div>
            </div>
            <Check className="w-5 h-5 text-green-500" />
          </div>
        </div>
      )}

      {/* Sélecteur de produits */}
      {showSelector && (
        <div className="border border-gray-200 rounded-lg p-4 bg-white">
          <h4 className="font-medium text-gray-900 mb-3">Choisir un produit</h4>
          
          {loading ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="h-16 bg-gray-200 rounded-lg"></div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-8">
              <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 mb-4">Aucun produit disponible</p>
              {showCreateNew && (
                <button className="text-blue-600 hover:text-blue-700 text-sm">
                  Créer un nouveau produit
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {products.map((product) => (
                <button
                  key={product.id}
                  onClick={() => {
                    onProductSelect(product.id);
                    setShowSelector(false);
                  }}
                  className={`w-full text-left p-3 rounded-lg border transition-colors ${
                    selectedProductId === product.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h5 className="font-medium text-gray-900">{product.name}</h5>
                      <p className="text-sm text-gray-600 truncate">{product.description}</p>
                    </div>
                    <div className="text-right ml-4">
                      <div className="font-semibold text-gray-900">
                        {(product.price / 100).toFixed(2)} {product.currency.toUpperCase()}
                      </div>
                      <div className="text-xs text-gray-500">
                        {product.type === 'ebook' ? 'Ebook' :
                         product.type === 'subscription' ? 'Abonnement' :
                         product.type === 'course' ? 'Formation' : 'Service'}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {showCreateNew && products.length > 0 && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <button className="w-full flex items-center justify-center gap-2 p-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-700 transition-colors">
                <Plus className="w-4 h-4" />
                Créer un nouveau produit
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}