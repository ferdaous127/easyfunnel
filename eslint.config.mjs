import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // TypeScript rules - plus permissifs
      "@typescript-eslint/no-unused-vars": "warn",         // Avertissement au lieu d'erreur
      "@typescript-eslint/no-explicit-any": "warn",       // Autorise 'any' avec avertissement
      "@typescript-eslint/no-empty-function": "warn",     // Autorise les fonctions vides
      "@typescript-eslint/ban-ts-comment": "warn",        // Autorise les commentaires TS
      
      // React rules - plus permissifs
      "react-hooks/exhaustive-deps": "warn",              // Avertissement pour les dépendances
      "react/no-unescaped-entities": "warn",             // Autorise les entités non échappées
      "react/display-name": "off",                        // Désactive l'obligation de displayName
      "react/prop-types": "off",                          // Pas besoin avec TypeScript
      
      // Next.js rules - plus permissifs
      "@next/next/no-img-element": "warn",                // Avertissement pour <img>
      "@next/next/no-html-link-for-pages": "warn",       // Avertissement pour les liens HTML
      
      // JavaScript/General rules - plus permissifs
      "no-unused-vars": "off",                            // Désactivé car géré par TypeScript
      "no-console": "warn",                               // Avertissement pour console.log
      "prefer-const": "warn",                             // CORRECTION : utiliser la règle native JS
      "no-empty": "warn",                                 // Autorise les blocs vides
      "no-empty-function": "off",                         // Autorise les fonctions vides
      
      // Import rules - plus permissifs
      "import/no-unresolved": "off",                      // Désactive les erreurs d'import
      "import/prefer-default-export": "off",             // Pas d'obligation d'export default
    }
  }
];

export default eslintConfig;