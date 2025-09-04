import { NextRequest, NextResponse } from 'next/server';

export function adminAuthMiddleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  
  console.log('🔐 Vérification admin auth middleware');
  
  // ✅ AUTORISER la page de login admin
  if (pathname === '/admin/login') {
    return NextResponse.next();
  }
  
  // ✅ VÉRIFIER le cookie d'authentification simple
  const adminAuth = request.cookies.get('admin-auth');
  if (adminAuth && adminAuth.value === 'true') {
    console.log('✅ Cookie admin-auth valide, accès autorisé');
    return NextResponse.next();
  }
  
  console.log('❌ Pas d\'authentification admin, redirection vers login');
  return NextResponse.redirect(new URL('/admin/login', request.url));
}