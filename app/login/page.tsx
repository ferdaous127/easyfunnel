'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [data, setData] = useState({
    email: '',
    password: ''
  })

  const [errors, setErrors] = useState<{[key: string]: string}>({})
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    if (!name) return

    setData(prev => ({
      ...prev,
      [name]: value
    }))

    // Effacer l'erreur pour ce champ
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  async function submitForm(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setErrors({})

    try {
      console.log('🚀 Tentative de connexion pour:', data.email)

      const request = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      })

      console.log('📡 Réponse API status:', request.status)

      // Vérifier si la réponse est vide
      const responseText = await request.text()
      console.log('📦 Réponse brute:', responseText.substring(0, 200))

      if (!responseText.trim()) {
        throw new Error('Réponse vide du serveur')
      }

      let response
      try {
        response = JSON.parse(responseText)
        console.log('✅ Réponse parsée:', response)
      } catch (parseError) {
        console.error('❌ Erreur parsing:', parseError)
        throw new Error('Réponse invalide du serveur')
      }

      if (request.ok && response.success && response.username) {
        console.log('✅ Connexion réussie!')
        // Redirection après succès vers l'espace tenant
        window.location.href = `http://${response.username}.localhost:3000/landing-page`
      } else {
        console.log('❌ Erreur dans la réponse:', response)

        // Gestion des erreurs
        if (response.errors) {
          setErrors(response.errors)
        } else {
          setErrors({
            email: response.message || 'Email ou mot de passe incorrect'
          })
        }

        // Réinitialiser le mot de passe
        setData(prev => ({
          ...prev,
          password: ''
        }))
      }
    } catch (error) {
      console.error('❌ Erreur globale:', error)
      setErrors({
        email: error instanceof Error && error.message ? error.message : 'Erreur de connexion au serveur'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-gradient-to-b from-pink-100 to-white p-4 min-h-screen flex justify-center items-center">
      <div className="bg-white rounded-md border border-gray-300 shadow-md max-w-md w-full p-10 mx-auto">
        {/* En-tête */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="bg-gradient-to-r from-pink-500 to-pink-600 p-2 rounded-xl">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-800">EasyFunnel</h1>
          </div>
          <h2 className="text-3xl font-semibold text-gray-800 mb-2">Connexion</h2>
          <p className="text-gray-600">Accédez à votre espace EasyFunnel</p>
        </div>

        <form onSubmit={submitForm}>
          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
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
          <div className="mb-6">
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

          {/* Bouton de connexion */}
          <div className="mb-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 disabled:from-pink-400 disabled:to-pink-500 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 transform hover:scale-105 disabled:scale-100"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Connexion en cours...
                </div>
              ) : (
                'Se connecter'
              )}
            </button>
          </div>

          {/* Lien vers l'inscription */}
          <div className="text-center">
            <p className="text-gray-600 text-sm">
              Vous n'avez pas de compte ?{' '}
              <a 
                href="/register" 
                className="text-pink-600 hover:text-pink-700 font-medium"
              >
                S'inscrire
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
  )
}