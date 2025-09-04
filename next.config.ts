// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // ✅ AJOUT : Configuration pour Turbopack et les polices
  experimental: {
    turbo: {
      resolveAlias: {
        // Contournement pour les polices Google avec Turbopack
        '@vercel/turbopack-next/internal/font/google/font': '',
      },
    },
  },
  
  // ✅ Configuration des images (si nécessaire)
  images: {
    domains: ['localhost'],
  },

  // ✅ Configuration des polices
  optimizeFonts: false, // Désactive temporairement l'optimisation des polices
  
  // Autres configurations existantes...
};

export default nextConfig;