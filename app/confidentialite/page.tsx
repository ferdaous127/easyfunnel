'use client';

export default function Confidentialite() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 flex items-center justify-center py-8 px-2">
      <main className="w-full max-w-2xl bg-white/90 rounded-2xl shadow-xl p-8 border border-pink-100">
        <h1 className="text-4xl font-extrabold mb-8 text-pink-600 text-center drop-shadow">Politique de confidentialité</h1>
        <p className="mb-6 text-lg text-gray-700">
          EasyFunnel s’engage à protéger la vie privée de ses utilisateurs. Les données collectées (nom, email, statistiques d’utilisation) servent uniquement à améliorer nos services et ne sont jamais revendues à des tiers.
        </p>
        <p className="text-base text-gray-700">
          Vous pouvez à tout moment demander la suppression ou la modification de vos données personnelles en nous contactant à&nbsp;
          <a href="mailto:support@easyfunnel.com" className="text-pink-600 hover:text-pink-800 underline transition">support@easyfunnel.com</a>.
        </p>
      </main>
    </div>
  );
}