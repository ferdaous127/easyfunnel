'use client';

import Link from 'next/link';
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Effet de background décoratif */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10">
        {/* Section principale */}
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid lg:grid-cols-5 gap-12">
            
            {/* Logo et description - Colonne élargie */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-r from-pink-500 to-rose-600 p-3 rounded-xl shadow-lg">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
                    EasyFunnel
                  </h3>
                  <p className="text-pink-300 text-sm">Votre succès, notre mission</p>
                </div>
              </div>
              
              <p className="text-gray-300 mb-8 leading-relaxed text-lg">
                La plateforme tout-en-un qui transforme votre expertise en machine à revenus automatisée. 
                Créez des pages de vente, gérez vos leads et automatisez vos campagnes avec une simplicité révolutionnaire.
              </p>

              {/* Statistiques */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-pink-400">15K+</div>
                  <div className="text-sm text-gray-400">Entrepreneurs</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">2.5M€</div>
                  <div className="text-sm text-gray-400">Revenus générés</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">98%</div>
                  <div className="text-sm text-gray-400">Satisfaction</div>
                </div>
              </div>

              {/* Réseaux sociaux */}
              <div className="flex gap-4">
                <a href="#" className="bg-gray-800 hover:bg-pink-600 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 group">
                  <Facebook className="w-5 h-5 group-hover:text-white" />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-blue-500 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 group">
                  <Twitter className="w-5 h-5 group-hover:text-white" />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-blue-700 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 group">
                  <Linkedin className="w-5 h-5 group-hover:text-white" />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-pink-500 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 group">
                  <Instagram className="w-5 h-5 group-hover:text-white" />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-red-600 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 group">
                  <Youtube className="w-5 h-5 group-hover:text-white" />
                </a>
              </div>
            </div>

            {/* Produit */}
            <div>
              <h4 className="font-bold mb-6 text-xl text-white flex items-center gap-2">
                <div className="w-2 h-8 bg-gradient-to-b from-pink-500 to-purple-500 rounded-full"></div>
                Produit
              </h4>
              <ul className="space-y-4 text-gray-300">
                <li>
                  <Link href="#fonctionnalites" className="hover:text-pink-400 transition-colors flex items-center gap-3 group">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full group-hover:scale-150 transition-transform"></div>
                    Fonctionnalités
                  </Link>
                </li>
                <li>
                  <Link href="#templates" className="hover:text-pink-400 transition-colors flex items-center gap-3 group">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full group-hover:scale-150 transition-transform"></div>
                    Templates premium
                  </Link>
                </li>
                <li>
                  <Link href="#integrations" className="hover:text-pink-400 transition-colors flex items-center gap-3 group">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full group-hover:scale-150 transition-transform"></div>
                    Intégrations
                  </Link>
                </li>
                <li>
                  <Link href="#api" className="hover:text-pink-400 transition-colors flex items-center gap-3 group">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full group-hover:scale-150 transition-transform"></div>
                    API développeur
                  </Link>
                </li>
                <li>
                  <Link href="#securite" className="hover:text-pink-400 transition-colors flex items-center gap-3 group">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full group-hover:scale-150 transition-transform"></div>
                    Sécurité & RGPD
                  </Link>
                </li>
              </ul>
            </div>

            {/* Ressources */}
            <div>
              <h4 className="font-bold mb-6 text-xl text-white flex items-center gap-2">
                <div className="w-2 h-8 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full"></div>
                Ressources
              </h4>
              <ul className="space-y-4 text-gray-300">
                <li>
                  <Link href="#documentation" className="hover:text-purple-400 transition-colors flex items-center gap-3 group">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full group-hover:scale-150 transition-transform"></div>
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="#tutoriels" className="hover:text-purple-400 transition-colors flex items-center gap-3 group">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full group-hover:scale-150 transition-transform"></div>
                    Tutoriels vidéo
                  </Link>
                </li>
                <li>
                  <Link href="#blog" className="hover:text-purple-400 transition-colors flex items-center gap-3 group">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full group-hover:scale-150 transition-transform"></div>
                    Blog marketing
                  </Link>
                </li>
                <li>
                  <Link href="#webinaires" className="hover:text-purple-400 transition-colors flex items-center gap-3 group">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full group-hover:scale-150 transition-transform"></div>
                    Webinaires gratuits
                  </Link>
                </li>
                <li>
                  <Link href="#etudes-cas" className="hover:text-purple-400 transition-colors flex items-center gap-3 group">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full group-hover:scale-150 transition-transform"></div>
                    Études de cas
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support & Contact */}
            <div>
              <h4 className="font-bold mb-6 text-xl text-white flex items-center gap-2">
                <div className="w-2 h-8 bg-gradient-to-b from-green-500 to-teal-500 rounded-full"></div>
                Support
              </h4>
              
              {/* Informations de contact */}
              <div className="space-y-6 mb-8">
                <div className="flex items-center gap-3 text-gray-300 group hover:text-green-400 transition-colors">
                  <div className="bg-green-100 p-2 rounded-lg group-hover:bg-green-500 transition-colors">
                    <Mail className="w-4 h-4 text-green-600 group-hover:text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Email</div>
                    <a href="mailto:support@easyfunnel.com" className="font-medium">support@easyfunnel.com</a>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 text-gray-300 group hover:text-blue-400 transition-colors">
                  <div className="bg-blue-100 p-2 rounded-lg group-hover:bg-blue-500 transition-colors">
                    <Phone className="w-4 h-4 text-blue-600 group-hover:text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Téléphone</div>
                    <span className="font-medium">+33 1 23 45 67 89</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 text-gray-300 group hover:text-purple-400 transition-colors">
                  <div className="bg-purple-100 p-2 rounded-lg group-hover:bg-purple-500 transition-colors">
                    <MapPin className="w-4 h-4 text-purple-600 group-hover:text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Adresse</div>
                    <span className="font-medium">123 Rue Innovation, Paris</span>
                  </div>
                </div>
              </div>

              {/* Badge de confiance */}
              <div className="bg-gradient-to-r from-green-500/10 to-teal-500/10 border border-green-500/20 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-green-400 font-medium text-sm">Support disponible</span>
                </div>
                <p className="text-gray-300 text-sm">Réponse garantie sous 2h en jours ouvrés</p>
              </div>
            </div>
          </div>
        </div>

        {/* Barre de séparation avec effet dégradé */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent"></div>

        {/* Footer bottom */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            
            {/* Copyright et badges */}
            <div className="flex flex-col lg:flex-row items-center gap-6">
              <div className="text-gray-400 text-center lg:text-left">
                © 2024 <span className="font-semibold text-white">EasyFunnel</span>. Tous droits réservés.
              </div>
              
              {/* Badges de certification */}
              <div className="flex items-center gap-4">
                <div className="bg-green-500/10 border border-green-500/20 px-3 py-1 rounded-full">
                  <span className="text-green-400 text-xs font-medium">🔒 SSL Sécurisé</span>
                </div>
                <div className="bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
                  <span className="text-blue-400 text-xs font-medium">✓ RGPD Conforme</span>
                </div>
                <div className="bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full">
                  <span className="text-purple-400 text-xs font-medium">⚡ 99.9% Uptime</span>
                </div>
              </div>
            </div>

            {/* Liens légaux */}
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
              <Link href="/mentions-legales" className="hover:text-pink-400 transition-colors">
                Mentions légales
              </Link>
              <Link href="/confidentialite" className="hover:text-pink-400 transition-colors">
                Confidentialité
              </Link>
              <Link href="/cgu" className="hover:text-pink-400 transition-colors">
                CGU
              </Link>
              <Link href="/cookies" className="hover:text-pink-400 transition-colors">
                Cookies
              </Link>
              <Link href="/plan-site" className="hover:text-pink-400 transition-colors">
                Plan du site
              </Link>
            </div>
          </div>
        </div>

        {/* Call-to-action flottant */}
        <div className="absolute top-8 right-8 hidden xl:block">
          <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-4 rounded-2xl shadow-2xl transform hover:scale-105 transition-transform">
            <div className="text-white text-center">
              <div className="text-sm font-medium mb-1">🚀 Commencer maintenant</div>
              <div className="text-xs opacity-90">Essai gratuit • Sans engagement</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}