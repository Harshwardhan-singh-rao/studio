
import { NextResponse, type NextRequest } from 'next/server';

const protectedRoutes = ['/dashboard'];
const authRoutes = ['/login', '/signup'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get('__session')?.value || '';

  // Make a request to the session API route to validate the cookie
  const response = await fetch(`${request.nextUrl.origin}/api/auth/session`, {
    headers: {
      Cookie: `__session=${sessionCookie}`,
    },
  });

  const { isAuthenticated } = await response.json();

  // 2. Handle protected routes
  if (protectedRoutes.some(p => pathname.startsWith(p))) {
    if (!isAuthenticated) {
      // Redirect to login if not authenticated
      const url = request.nextUrl.clone();
      url.pathname = '/login';
      return NextResponse.redirect(url);
    }
  }

  // 3. Handle authentication routes
  if (authRoutes.some(p => pathname.startsWith(p))) {
    if (isAuthenticated) {
      // Redirect to dashboard if already authenticated
       const url = request.nextUrl.clone();
      url.pathname = '/dashboard';
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/login', '/signup'],
};
