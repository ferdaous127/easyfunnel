import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { isAdminAuthenticated } from './lib/admin-middleware'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // ✅ CORRECTION : Permettre l'accès au dashboard admin si authentifié
  if (pathname.startsWith('/admin/dashboard')) {
    if (!isAdminAuthenticated(request)) {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
    // Si authentifié, laisser passer
    return NextResponse.next()
  }

  // Rediriger vers login si tentative d'accès à /admin sans authentification
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    if (!isAdminAuthenticated(request)) {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}