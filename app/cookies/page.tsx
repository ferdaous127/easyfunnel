'use client';

export default function Cookies() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center py-8 px-2">
      <main className="w-full max-w-2xl bg-white/90 rounded-2xl shadow-xl p-8 border border-purple-100">
        <h1 className="text-4xl font-extrabold mb-8 text-purple-600 text-center drop-shadow">Gestion des cookies</h1>
        <p className="mb-6 text-lg text-gray-700">
          EasyFunnel utilise des cookies pour améliorer l’expérience utilisateur, analyser le trafic et personnaliser le contenu.
        </p>
        <ul className="list-disc pl-6 mb-6 space-y-2 text-base text-gray-700">
          <li>Cookies essentiels au fonctionnement du site</li>
          <li>Cookies analytiques (Google Analytics, etc.)</li>
          <li>Cookies de personnalisation</li>
        </ul>
        <p className="text-base text-gray-500">
          Vous pouvez gérer vos préférences cookies à tout moment dans les paramètres de votre navigateur.
        </p>
      </main>
    </div>
  );
}