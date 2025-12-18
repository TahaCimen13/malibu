import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// This middleware runs on Vercel Edge Network
export function middleware(request: NextRequest) {
  // Clone the request headers
  const requestHeaders = new Headers(request.headers);

  // Add custom headers
  requestHeaders.set('x-pathname', request.nextUrl.pathname);
  requestHeaders.set('x-url', request.url);

  // Get geo information (available on Vercel Edge)
  const geo = (request as any).geo;
  const country = geo?.country || 'Unknown';
  const city = geo?.city || 'Unknown';

  // Add geo headers
  requestHeaders.set('x-geo-country', country);
  requestHeaders.set('x-geo-city', city);

  // Example: Redirect based on geo location
  // if (country === 'GB' && request.nextUrl.pathname === '/') {
  //   return NextResponse.redirect(new URL('/uk', request.url));
  // }

  // Example: Block certain paths
  // if (request.nextUrl.pathname.startsWith('/admin')) {
  //   return NextResponse.redirect(new URL('/unauthorized', request.url));
  // }

  // Example: Add security headers
  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  // Security headers
  response.headers.set('X-DNS-Prefetch-Control', 'on');
  response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'origin-when-cross-origin');

  return response;
}

// Configure which paths the middleware runs on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
