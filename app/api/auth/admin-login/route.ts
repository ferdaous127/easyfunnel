import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    console.log('🔐 Tentative de connexion admin:', email);

    // Validation simple pour l'admin
    const ADMIN_EMAIL = 'admin@easyfunnel.com';
    const ADMIN_PASSWORD = 'admin123'; // En production, utilisez un hash sécurisé

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      console.log('✅ Connexion admin réussie');
      
      const response = NextResponse.json({
        success: true,
        message: 'Connexion administrateur réussie',
        user: {
          email,
          role: 'admin'
        }
      });

      // Définir un cookie d'authentification admin
      response.cookies.set('admin-auth', 'true', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 // 24 heures
      });

      return response;
    } else {
      console.log('❌ Identifiants admin incorrects');
      return NextResponse.json({
        success: false,
        message: 'Email ou mot de passe incorrect'
      }, { status: 401 });
    }

  } catch (error) {
    console.error('❌ Erreur auth admin:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur serveur'
    }, { status: 500 });
  }
}