// app/layout.tsx
import type { Metadata } from "next";
// ✅ SUPPRIMEZ cette ligne si elle existe :
// import { Inter, Geist } from "next/font/google";

// ✅ REMPLACEZ par un import CSS direct :
import "./globals.css";

// ✅ OU utilisez une police système :
const inter = {
  className: 'font-sans'
};

export const metadata: Metadata = {
  title: "EasyFunnel",
  description: "Plateforme de création de funnels de vente",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        {/* ✅ AJOUT : Import direct des polices Google via CDN */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}