'use client';

export default function PlanSite() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 flex items-center justify-center py-8 px-2">
      <main className="w-full max-w-2xl bg-white/90 rounded-2xl shadow-xl p-8 border border-pink-100">
        <h1 className="text-4xl font-extrabold mb-8 text-pink-600 text-center drop-shadow">Plan du site</h1>
        <ul className="list-disc pl-6 mb-8 space-y-3 text-lg">
          <li>
            <a href="/" className="text-pink-600 hover:text-pink-800 underline transition">Accueil</a>
          </li>
          <li>
            <a href="/#fonctionnalites" className="text-pink-600 hover:text-pink-800 underline transition">Fonctionnalités</a>
          </li>
          <li>
            <a href="/#tarifs" className="text-pink-600 hover:text-pink-800 underline transition">Tarifs</a>
          </li>
          <li>
            <a href="/#temoignages" className="text-pink-600 hover:text-pink-800 underline transition">Témoignages</a>
          </li>
          <li>
            <a href="/#contact" className="text-pink-600 hover:text-pink-800 underline transition">Contact</a>
          </li>
          <li>
            <a href="/confidentialite" className="text-pink-600 hover:text-pink-800 underline transition">Confidentialité</a>
          </li>
          <li>
            <a href="/cookies" className="text-pink-600 hover:text-pink-800 underline transition">Cookies</a>
          </li>
        </ul>
        <p className="text-center text-gray-500 text-base">
          Retrouvez ici l’ensemble des pages et ressources de la plateforme <span className="font-semibold text-pink-600">EasyFunnel</span>.
        </p>
      </main>
    </div>
  );
}