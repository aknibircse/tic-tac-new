import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

// Paths that require authentication
const protectedPaths = [
  '/dashboard',
  '/game',
  '/api/user',
];

// Paths that should redirect to dashboard if already authenticated
const authPaths = [
  '/auth/signin',
  '/auth/signup',
];

export async function middleware(request: NextRequest) {
  // CORS: allow strict origins from env
  const origin = request.headers.get('origin') || '';
  // Load allowed origins from env
  const allowed = process.env.CORS_ORIGINS
    ? process.env.CORS_ORIGINS.split(',').map(o => o.trim())
    : [];
  // Handle preflight
  if (request.method === 'OPTIONS' && allowed.includes(origin)) {
    return NextResponse.json(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Methods': 'GET,HEAD,POST,PUT,DELETE,OPTIONS',
        'Access-Control-Allow-Headers': request.headers.get('access-control-request-headers') || '',
      },
    });
  }

  // Auth logic
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET as string });
  const isAuthenticated = !!token;
  const path = request.nextUrl.pathname;
  const isProtectedPath = protectedPaths.some(prefix => path.startsWith(prefix));
  const isAuthPath = authPaths.some(prefix => path.startsWith(prefix));

  let response: NextResponse;
  if (isProtectedPath && !isAuthenticated) {
    const url = new URL('/auth/signin', request.url);
    url.searchParams.set('callbackUrl', encodeURI(request.url));
    response = NextResponse.redirect(url);
  } else if (isAuthPath && isAuthenticated) {
    response = NextResponse.redirect(new URL('/dashboard', request.url));
  } else {
    response = NextResponse.next();
  }

  // Apply CORS headers
  if (allowed.includes(origin)) {
    response.headers.set('Access-Control-Allow-Origin', origin);
    response.headers.set('Access-Control-Allow-Methods', 'GET,HEAD,POST,PUT,DELETE,OPTIONS');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  }

  // Remove default Referrer-Policy header
  response.headers.delete('referrer-policy');

  return response;
}

// Define which routes this middleware should run for
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _ (Next.js internals)
     * - static (static files)
     * - favicon.ico (favicon file)
     * - public
     */
    '/((?!_next/static|_next/image|favicon.ico|public|api/auth).*)',
  ],
};