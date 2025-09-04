'use client';

import { ArrowLeft, Book, Zap, Users, BarChart3, CreditCard, Mail, Shield } from 'lucide-react';
import Link from 'next/link';

export default function DocumentationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50">
      {/* Header avec navigation de retour */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link 
              href="/" 
              className="flex items-center gap-2 text-gray-600 hover:text-pink-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Retour à l'accueil
            </Link>
            <div className="h-6 w-px bg-gray-300"></div>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
              <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-2 rounded-xl">
                <Book className="w-6 h-6 text-white" />
              </div>
              Documentation EasyFunnel
            </h1>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              <h3 className="font-bold text-gray-800 mb-4">Navigation</h3>
              <nav className="space-y-2">
                <a href="#introduction" className="block text-pink-600 font-medium py-2 px-3 bg-pink-50 rounded-lg">
                  Introduction
                </a>
                <a href="#fonctionnalites" className="block text-gray-600 hover:text-pink-600 py-2 px-3 rounded-lg transition-colors">
                  Fonctionnalités
                </a>
                <a href="#demarrage" className="block text-gray-600 hover:text-pink-600 py-2 px-3 rounded-lg transition-colors">
                  Démarrage rapide
                </a>
                <a href="#api" className="block text-gray-600 hover:text-pink-600 py-2 px-3 rounded-lg transition-colors">
                  API & Intégrations
                </a>
                <a href="#faq" className="block text-gray-600 hover:text-pink-600 py-2 px-3 rounded-lg transition-colors">
                  FAQ
                </a>
              </nav>
            </div>
          </div>

          {/* Contenu principal */}
          <div className="lg:col-span-3">
            
            {/* Introduction */}
            <section id="introduction" className="mb-12">
              <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl p-8 mb-8">
                <h2 className="text-3xl font-bold mb-4">🚀 Bienvenue sur EasyFunnel</h2>
                <p className="text-xl text-pink-100 leading-relaxed">
                  La plateforme tout-en-un qui transforme votre expertise en machine à revenus automatisée. 
                  Cette documentation vous guidera pas à pas pour créer vos premiers funnels de vente.
                </p>
              </div>
            </section>

            {/* Fonctionnalités principales */}
            <section id="fonctionnalites" className="mb-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <Zap className="w-6 h-6 text-pink-600" />
                Fonctionnalités principales
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-pink-100 p-2 rounded-lg">
                      <Zap className="w-5 h-5 text-pink-600" />
                    </div>
                    <h3 className="font-semibold text-gray-800">Éditeur Drag & Drop</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Créez des pages de vente professionnelles sans aucune compétence technique. 
                    Plus de 50 templates optimisés disponibles.
                  </p>
                  <ul className="text-sm text-gray-500 space-y-1">
                    <li>• Templates haute conversion</li>
                    <li>• Responsive design automatique</li>
                    <li>• A/B testing intégré</li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-purple-100 p-2 rounded-lg">
                      <CreditCard className="w-5 h-5 text-purple-600" />
                    </div>
                    <h3 className="font-semibold text-gray-800">Paiements Stripe</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Intégration Stripe native pour accepter les paiements en toute sécurité. 
                    Configuration en 2 clics.
                  </p>
                  <ul className="text-sm text-gray-500 space-y-1">
                    <li>• Paiements sécurisés</li>
                    <li>• Abonnements récurrents</li>
                    <li>• Multi-devises</li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <Mail className="w-5 h-5 text-green-600" />
                    </div>
                    <h3 className="font-semibold text-gray-800">Email Marketing</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Automatisez vos campagnes email avec des séquences intelligentes 
                    et un système de segmentation avancé.
                  </p>
                  <ul className="text-sm text-gray-500 space-y-1">
                    <li>• Séquences automatisées</li>
                    <li>• Segmentation comportementale</li>
                    <li>• Analytics détaillés</li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <BarChart3 className="w-5 h-5 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-gray-800">Analytics en Temps Réel</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Tableaux de bord avancés pour suivre vos performances, 
                    conversions et ROI en temps réel.
                  </p>
                  <ul className="text-sm text-gray-500 space-y-1">
                    <li>• Métriques de conversion</li>
                    <li>• Suivi des revenus</li>
                    <li>• Rapports exportables</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Guide de démarrage */}
            <section id="demarrage" className="mb-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <Users className="w-6 h-6 text-green-600" />
                Démarrage rapide
              </h2>
              
              <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-pink-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                      1
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-2">Créez votre compte</h3>
                      <p className="text-gray-600">
                        Inscrivez-vous gratuitement et accédez immédiatement à votre dashboard personnalisé.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-purple-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                      2
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-2">Choisissez un template</h3>
                      <p className="text-gray-600">
                        Sélectionnez parmi nos 50+ templates optimisés selon votre secteur d'activité.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-green-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                      3
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-2">Personnalisez votre page</h3>
                      <p className="text-gray-600">
                        Utilisez notre éditeur drag & drop pour adapter le contenu à votre marque.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                      4
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-2">Configurez vos paiements</h3>
                      <p className="text-gray-600">
                        Connectez votre compte Stripe et commencez à vendre en quelques clics.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-pink-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                      5
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-2">Lancez votre campagne</h3>
                      <p className="text-gray-600">
                        Publiez votre page et suivez vos performances en temps réel avec nos analytics.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* API & Intégrations */}
            <section id="api" className="mb-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <Shield className="w-6 h-6 text-purple-600" />
                API & Intégrations
              </h2>
              
              <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-4">Intégrations disponibles</h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Stripe (Paiements)</li>
                      <li>• Mailchimp (Email marketing)</li>
                      <li>• Google Analytics</li>
                      <li>• Facebook Pixel</li>
                      <li>• Zapier (1000+ apps)</li>
                      <li>• Webhooks personnalisés</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-4">API REST</h3>
                    <p className="text-gray-600 mb-4">
                      Accédez à toutes les fonctionnalités via notre API REST documentée.
                    </p>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <code className="text-sm text-gray-800">
                        GET /api/pages<br/>
                        POST /api/checkout<br/>
                        GET /api/analytics
                      </code>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="mb-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Questions fréquentes</h2>
              
              <div className="space-y-4">
                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                  <h3 className="font-semibold text-gray-800 mb-2">Combien de temps faut-il pour créer ma première page ?</h3>
                  <p className="text-gray-600">
                    Avec nos templates optimisés, vous pouvez créer votre première page de vente en moins de 30 minutes.
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                  <h3 className="font-semibold text-gray-800 mb-2">Y a-t-il des frais de transaction ?</h3>
                  <p className="text-gray-600">
                    Nous ne prenons aucune commission ! Vous ne payez que les frais Stripe standard (2,9% + 0,30€ par transaction).
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                  <h3 className="font-semibold text-gray-800 mb-2">Puis-je utiliser mon propre domaine ?</h3>
                  <p className="text-gray-600">
                    Oui, tous nos plans incluent la possibilité d'utiliser votre propre domaine personnalisé.
                  </p>
                </div>
              </div>
            </section>

            {/* Call to action */}
            <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">Prêt à commencer ?</h2>
              <p className="text-pink-100 mb-6">
                Rejoignez plus de 15 000 entrepreneurs qui ont transformé leur activité avec EasyFunnel
              </p>
              <Link 
                href="/register" 
                className="bg-white text-pink-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg transition-colors inline-block"
              >
                Commencer gratuitement
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}