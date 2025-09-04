'use client';

import { useState } from 'react';
import { Heart } from 'lucide-react';

export default function RegisterPage() {
  const [data, setData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    password_confirmation: ''
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
    
    // Effacer l'erreur quand l'utilisateur tape
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  async function submitForm(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      console.log('🚀 Envoi des données:', { ...data, password: '[MASQUÉ]' });
      
      const request = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });

      console.log('📡 Réponse API status:', request.status);
      
      const responseText = await request.text();
      console.log('📦 Réponse brute:', responseText.substring(0, 200));
      
      if (!responseText.trim()) {
        throw new Error('Réponse vide du serveur');
      }
      
      let response;
      try {
        response = JSON.parse(responseText);
        console.log('✅ Réponse parsée:', response);
      } catch (parseError) {
        console.error('❌ Erreur parsing:', parseError);
        throw new Error('Réponse invalide du serveur');
      }

      if (request.ok && response.success && response.username) {
        console.log('✅ Inscription réussie!');
        window.location.href = `http://${response.username}.localhost:3000/landing-page`;
      } else {
        console.log('❌ Erreur dans la réponse:', response);
        
        if (response.errors) {
          setErrors(response.errors);
        } else {
          setErrors({ 
            email: response.message || 'Une erreur est survenue lors de l\'inscription' 
          });
        }
        
        setData(prev => ({
          ...prev,
          password: '',
          password_confirmation: ''
        }));
      }
    } catch (error) {
      console.error('❌ Erreur globale:', error);
      setErrors({ 
        email: error instanceof Error ? error.message : 'Une erreur est survenue' 
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        {/* Header avec logo */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-r from-pink-500 to-pink-600 p-3 rounded-xl shadow-lg">
              <Heart className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-pink-700 bg-clip-text text-transparent">
            EasyFunnel
          </h1>
          <h2 className="mt-6 text-2xl font-bold text-gray-900">
            Inscription
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Créez votre compte EasyFunnel
          </p>
        </div>

        {/* Formulaire d'inscription */}
        <form onSubmit={submitForm} className="bg-white shadow-2xl rounded-2xl px-8 py-8 border border-pink-100">
          
          {/* Nom complet */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom complet
            </label>
            <input
              value={data.name}
              type="text"
              onChange={handleChange}
              placeholder="Entrez votre nom complet"
              name="name"
              className="border border-gray-300 block w-full py-3 px-4 rounded-lg focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
              required
            />
            {errors.name && (
              <small className="text-red-500 text-xs mt-1 block">
                {errors.name}
              </small>
            )}
          </div>

          {/* Nom d'utilisateur */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom d'utilisateur
            </label>
            <input
              value={data.username}
              type="text"
              onChange={handleChange}
              placeholder="Entrez votre nom d'utilisateur"
              name="username"
              className="border border-gray-300 block w-full py-3 px-4 rounded-lg focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
              required
            />
            {errors.username && (
              <small className="text-red-500 text-xs mt-1 block">
                {errors.username}
              </small>
            )}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Adresse email
            </label>
            <input
              value={data.email}
              type="email"
              onChange={handleChange}
              placeholder="Entrez votre email"
              name="email"
              className="border border-gray-300 block w-full py-3 px-4 rounded-lg focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
              required
            />
            {errors.email && (
              <small className="text-red-500 text-xs mt-1 block">
                {errors.email}
              </small>
            )}
          </div>

          {/* Mot de passe */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mot de passe
            </label>
            <input
              value={data.password}
              type="password"
              onChange={handleChange}
              placeholder="Entrez votre mot de passe"
              name="password"
              className="border border-gray-300 block w-full py-3 px-4 rounded-lg focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
              required
            />
            {errors.password && (
              <small className="text-red-500 text-xs mt-1 block">
                {errors.password}
              </small>
            )}
          </div>

          {/* Confirmation mot de passe */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirmer le mot de passe
            </label>
            <input
              value={data.password_confirmation}
              type="password"
              onChange={handleChange}
              placeholder="Confirmez votre mot de passe"
              name="password_confirmation"
              className="border border-gray-300 block w-full py-3 px-4 rounded-lg focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
              required
            />
            {errors.password_confirmation && (
              <small className="text-red-500 text-xs mt-1 block">
                {errors.password_confirmation}
              </small>
            )}
          </div>

          {/* Bouton d'inscription */}
          <div className="mb-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 disabled:from-pink-400 disabled:to-pink-500 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 transform hover:scale-105 disabled:scale-100"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Inscription en cours...
                </div>
              ) : (
                'S\'inscrire'
              )}
            </button>
          </div>

          {/* Lien vers la connexion */}
          <div className="text-center">
            <p className="text-gray-600 text-sm">
              Vous avez déjà un compte ?{' '}
              <a 
                href="/login" 
                className="text-pink-600 hover:text-pink-700 font-medium"
              >
                Se connecter
              </a>
            </p>
          </div>
        </form>

        {/* Lien retour */}
        <div className="mt-6 text-center">
          <a 
            href="/" 
            className="text-gray-500 hover:text-gray-700 text-sm"
          >
            ← Retour à l'accueil
          </a>
        </div>
      </div>
    </div>
  );
}