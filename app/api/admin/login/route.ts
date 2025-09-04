import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    
    // Identifiants admin par défaut
    const ADMIN_EMAIL = 'admin@easyfunnel.com';
    const ADMIN_PASSWORD = 'admin123';
    
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      // Créer un cookie d'authentification admin
      const response = NextResponse.json({
        success: true,
        message: 'Connexion admin réussie'
      });
      
      response.cookies.set('admin-auth', 'authenticated', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 // 24 heures
      });
      
      return response;
    }
    
    return NextResponse.json({
      success: false,
      message: 'Identifiants incorrects'
    }, { status: 401 });
    
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: 'Erreur serveur'
    }, { status: 500 });
  }
}