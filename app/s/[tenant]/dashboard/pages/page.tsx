'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Search, Plus, Trash2 } from 'lucide-react'; // ✅ Ajouter Trash2
import Link from 'next/link';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PublishedState } from '@/components/published-select';

interface Page {
  id: string;
  title: string;
  slug: string;
  created_at: Date;
  updated_at: Date;
  published: boolean;
}

export default function ProductsPage() {
  // ✅ États existants
  const params = useParams();
  const router = useRouter();
  const tenant = params?.tenant as string;

  const [pages, setPages] = useState<Page[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [state, setState] = useState('')
  const [search, setSearch] = useState('')
  
  // ✅ NOUVEAUX ÉTATS pour la suppression
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [pageToDelete, setPageToDelete] = useState<Page | null>(null);
  const [deleting, setDeleting] = useState(false);
  
  const [newPage, setNewPage] = useState({ title: '', slug: '' });
  const [submitting, setSubmitting] = useState(false);

  // ✅ Fonction existante loadPages...
  useEffect(() => {
    const loadPages = async () => {
      setLoading(true);
      try {
        const request = await fetch('/api/pages', {
          method: 'GET',
          credentials: 'include'
        });
        
        if (request.ok) {
          const response = await request.json();
          if (response.success && response.data) {
            setPages(response.data.map((page: any) => ({
              ...page,
              created_at: new Date(page.created_at),
              updated_at: new Date(page.updated_at)
            })));
            console.log('✅ Pages chargées depuis l\'API');
          }
        } else {
          // Données de démonstration...
          setPages([
            {
              id: '1',
              title: 'Page de vente principale',
              slug: 'vente-principale',
              created_at: new Date('2024-01-15'),
              updated_at: new Date('2024-01-20'),
              published: true
            },
            {
              id: '2', 
              title: 'Landing page promo',
              slug: 'promo-speciale',
              created_at: new Date('2024-01-10'),
              updated_at: new Date('2024-01-18'),
              published: false
            },
            {
              id: '3',
              title: 'Page de contact',
              slug: 'contact',
              created_at: new Date('2024-01-08'),
              updated_at: new Date('2024-01-16'),
              published: true
            }
          ]);
        }
      } catch (error) {
        console.log('📝 API pages non disponible, utilisation des données de démo');
        // Mêmes données de démonstration...
      } finally {
        setLoading(false);
      }
    };

    loadPages();
  }, [search, state]);

  // ✅ NOUVELLE FONCTION : Supprimer une page
 // ✅ FONCTION MODIFIÉE : Permettre la suppression de toutes les pages
const handleDeleteClick = (page: Page) => {
  // ✅ SUPPRESSION : Enlever la protection des pages de démo
  // const demoPageIds = ['1', '2', '3'];
  // if (demoPageIds.includes(page.id)) {
  //   alert('Les pages de démonstration ne peuvent pas être supprimées.');
  //   return;
  // }
  
  setPageToDelete(page);
  setDeleteModalOpen(true);
};

  const confirmDelete = async () => {
    if (!pageToDelete) return;
    
    try {
      setDeleting(true);
      console.log('🗑️ Suppression de la page:', pageToDelete.id);
      
      const response = await fetch(`/api/pages?id=${pageToDelete.id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      
      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          console.log('✅ Page supprimée avec succès');
          
          // Retirer la page de la liste
          setPages(prevPages => prevPages.filter(p => p.id !== pageToDelete.id));
          
          // Fermer le modal
          setDeleteModalOpen(false);
          setPageToDelete(null);
          
          // Message de confirmation
          alert('Page supprimée avec succès !');
        } else {
          alert(result.message || 'Erreur lors de la suppression');
        }
      } else {
        alert('Erreur lors de la suppression de la page');
      }
    } catch (error) {
      console.error('❌ Erreur lors de la suppression:', error);
      alert('Erreur de connexion lors de la suppression');
    } finally {
      setDeleting(false);
    }
  };

  // ✅ Fonction addPage existante...
  const addPage = async () => {
    try {
      setSubmitting(true);
      console.log('🚀 Création d\'une nouvelle page...');
      
      const pageData = {
        title: newPage.title,
        slug: newPage.slug
      };
      
      const request = await fetch('/api/pages', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(pageData)
      });
      
      if (request.ok) {
        const response = await request.json();
        if (response.success) {
          setPages(prevPages => [...prevPages, {
            ...response.data,
            created_at: new Date(response.data.created_at),
            updated_at: new Date(response.data.updated_at)
          }]);
          
          setNewPage({ title: '', slug: '' });
          setModalOpen(false);
          
          const newPageId = response.data.id;
          router.push(`/s/${tenant}/pages/${newPageId}/view?success=created`);
        } else {
          alert(response.message || 'Erreur lors de la création');
        }
      } else {
        const errorResponse = await request.json();
        alert(errorResponse.message || 'Erreur lors de la création');
      }
    } catch (error) {
      console.error('❌ Erreur lors de la création:', error);
      alert('Erreur de connexion lors de la création de la page');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newPage.title.trim()) {
      alert('Le titre est requis');
      return;
    }
    
    if (!newPage.slug.trim()) {
      alert('Le slug est requis');
      return;
    }
    
    await addPage();
  };

  return (
    <div className="p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-semibold text-gray-800">Pages</h1>
            <p className="text-gray-600">Gérez vos pages de conversion</p>
          </div>
          <Link 
            href={`/s/${tenant}/dashboard`}
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            ← Retour au Dashboard
          </Link>
        </div>

        {/* Filtres de recherche */}
        <div className='grid grid-cols-6 gap-3'>
          <div className='relative col-span-5'>
            <Search className='absolute top-2 left-2' size={18} />
            <Input 
              type='text' 
              className='ps-10 rounded' 
              placeholder='Rechercher une page...' 
              onChange={(e) => {setSearch(e.target.value)}} 
            />
          </div>
          <div className='col-span-1'>
            <PublishedState setState={setState} />            
          </div>
        </div>

        {/* Bouton d'ajout */}
        <Button 
          className='bg-pink-600 hover:bg-pink-700 cursor-pointer rounded' 
          onClick={() => {setModalOpen(true)}}
        >
          Ajouter une nouvelle page
        </Button>

        {/* Tableau des pages */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left border border-gray-200 rounded-md">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 font-medium text-gray-700">Titre</th>
                <th className="px-4 py-3 font-medium text-gray-700">Slug</th>
                <th className="px-4 py-3 font-medium text-gray-700">Créé le</th>
                <th className="px-4 py-3 font-medium text-gray-700">Modifié le</th>
                <th className="px-4 py-3 font-medium text-gray-700">Publié</th>
                <th className="px-4 py-3 font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-gray-500">
                    Chargement des pages...
                  </td>
                </tr>
              ) : pages.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-gray-500">
                    Aucune page trouvée
                  </td>
                </tr>
              ) : (
                pages.map((page) => (
                  <tr key={page.id} className="border-t border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <Link 
                        href={`/s/${tenant}/pages/${page.id}/view`}
                        className="text-pink-600 hover:text-pink-800 font-medium"
                      >
                        {page.title}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{page.slug}</td>
                    <td className="px-4 py-3 text-gray-600">
                      {format(new Date(page.created_at), 'yyyy-MM-dd')}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {format(new Date(page.updated_at), 'yyyy-MM-dd')}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        page.published 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {page.published ? 'Oui' : 'Non'}
                      </span>
                    </td>
              
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/s/${tenant}/pages/${page.id}`}
                          className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                          Éditer
                        </Link>
                        <Link
                          href={`/s/${tenant}/pages/${page.id}/view`}
                          className="text-green-600 hover:text-green-800 text-sm"
                        >
                          Voir
                        </Link>
                        {/* ✅ NOUVEAU : Bouton Supprimer */}
                          <button
                            onClick={() => handleDeleteClick(page)}
                            className="text-red-600 hover:text-red-800 text-sm flex items-center gap-1"
                          >
                            <Trash2 className="w-3 h-3" />
                            Supprimer
                          </button>
                        
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Statistiques */}
        {!loading && pages.length > 0 && (
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Statistiques</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-600">{pages.length}</div>
                <div className="text-sm text-gray-600">Pages totales</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {pages.filter(p => p.published).length}
                </div>
                <div className="text-sm text-gray-600">Pages publiées</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-600">
                  {pages.filter(p => !p.published).length}
                </div>
                <div className="text-sm text-gray-600">Brouillons</div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* ✅ MODAL DE CRÉATION (existant) */}
      {modalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div 
            className="absolute inset-0 bg-white/30 backdrop-blur-sm"
            onClick={() => {
              setModalOpen(false);
              setNewPage({ title: '', slug: '' });
            }}
          ></div>
          
          <div className="relative bg-white rounded-lg p-6 w-96 max-w-lg shadow-2xl border border-gray-200 z-10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Ajouter une nouvelle page</h3>
              <button
                onClick={() => {
                  setModalOpen(false);
                  setNewPage({ title: '', slug: '' });
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Titre de la page
                </label>
                <input
                  type="text"
                  value={newPage.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    setNewPage(prev => ({
                      ...prev,
                      title,
                      slug: title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, '-')
                        .replace(/^-+|-+$/g, '')
                    }));
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  placeholder="Ex: Ma nouvelle page"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Slug (URL)
                </label>
                <input
                  type="text"
                  value={newPage.slug}
                  onChange={(e) => setNewPage(prev => ({ ...prev, slug: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  placeholder="ma-nouvelle-page"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Utilisé dans l'URL de la page
                </p>
              </div>
              
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    setNewPage({ title: '', slug: '' });
                  }}
                  className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 disabled:bg-pink-400"
                >
                  {submitting ? 'Création...' : 'Créer la page'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ✅ NOUVEAU : Modal de confirmation de suppression */}
      {deleteModalOpen && pageToDelete && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div 
            className="absolute inset-0 bg-black/50"
            onClick={() => {
              setDeleteModalOpen(false);
              setPageToDelete(null);
            }}
          ></div>
          
          <div className="relative bg-white rounded-lg p-6 w-96 max-w-lg shadow-2xl border border-gray-200 z-10">
            <div className="flex items-center mb-4">
              <div className="text-red-500 text-2xl mr-3">⚠️</div>
              <h3 className="text-lg font-semibold text-gray-800">Confirmer la suppression</h3>
            </div>
            
            <div className="mb-6">
              <p className="text-gray-600 mb-2">
                Êtes-vous sûr de vouloir supprimer cette page ?
              </p>
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-sm font-medium text-red-800">
                  "{pageToDelete.title}"
                </p>
                <p className="text-xs text-red-600 mt-1">
                  Cette action est irréversible.
                </p>
              </div>
            </div>
            
            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setDeleteModalOpen(false);
                  setPageToDelete(null);
                }}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                disabled={deleting}
              >
                Annuler
              </button>
              <button
                onClick={confirmDelete}
                disabled={deleting}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:bg-red-400 flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                {deleting ? 'Suppression...' : 'Supprimer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}