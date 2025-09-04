import { NextRequest, NextResponse } from 'next/server';
import { adminAuthMiddleware } from './middleware/admin-auth';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  console.log('🔍 Middleware - pathname:', pathname);

  // ✅ CORRECTION PRINCIPALE : Routes d'administration
  if (pathname.startsWith('/admin')) {
    // Autoriser la page de login admin sans vérification
    if (pathname === '/admin/login') {
      console.log('✅ Route login admin autorisée');
      return NextResponse.next();
    }

    // ✅ NOUVEAU : Vérifier le cookie pour le dashboard
    if (pathname.startsWith('/admin/dashboard')) {
      const adminAuth = request.cookies.get('admin-auth');
      if (adminAuth && adminAuth.value === 'true') {
        console.log('✅ Accès dashboard admin autorisé avec cookie');
        return NextResponse.next();
      } else {
        console.log('❌ Pas de cookie admin-auth, redirection vers login');
        return NextResponse.redirect(new URL('/admin/login', request.url));
      }
    }

    // Pour les autres routes admin, utiliser le middleware d'auth
    return adminAuthMiddleware(request);
  }

  // ✅ AUTORISER toutes les routes API
  if (pathname.startsWith('/api/')) {
    console.log('✅ Route API autorisée');
    return NextResponse.next();
  }

  // ✅ AUTORISER explicitement les routes /s/
  if (pathname.startsWith('/s/')) {
    console.log('✅ Route tenant autorisée');
    return NextResponse.next();
  }

  // ✅ AUTORISER les pages publiques
  if (pathname.startsWith('/p/')) {
    console.log('✅ Page publique autorisée');
    return NextResponse.next();
  }

  // ✅ AUTORISER les routes de base
  if (pathname === '/' || pathname.startsWith('/_next/') || pathname === '/favicon.ico') {
    return NextResponse.next();
  }

  // Vérifier si c'est un sous-domaine
  const host = request.headers.get('host') || '';
  const subdomain = host.split('.')[0];
  
  // Si c'est un sous-domaine (pas localhost:3000)
  if (subdomain && subdomain !== 'localhost:3000' && !host.startsWith('localhost:3000')) {
    console.log('🔄 Sous-domaine détecté:', subdomain, '- Réécriture vers /s/' + subdomain + pathname);
    // Réécrire vers /s/[tenant]/...
    const newUrl = new URL(`/s/${subdomain}${pathname}`, request.url);
    const response = NextResponse.rewrite(newUrl);
    response.headers.set('x-tenant-name', subdomain);
    return response;
  }

  console.log('✅ Route autorisée par défaut');
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ]
};