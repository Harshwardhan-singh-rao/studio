
import { NextResponse, type NextRequest } from 'next/server';
import { getAuth } from 'firebase-admin/auth';
import { initializeApp, getApps } from 'firebase-admin/app';

const protectedRoutes = ['/dashboard'];
const authRoutes = ['/login', '/signup'];

// This is a server-side only file.
if (getApps().length === 0) {
  initializeApp({
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  });
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get('__session')?.value || '';

  // 1. Check if the user has a session cookie
  let decodedToken;
  try {
    decodedToken = await getAuth().verifySessionCookie(sessionCookie, true);
  } catch (error) {
    // Session cookie is invalid.
  }
  
  const userIsAuthenticated = !!decodedToken;

  // 2. Handle protected routes
  if (protectedRoutes.some(p => pathname.startsWith(p))) {
    if (!userIsAuthenticated) {
      // Redirect to login if not authenticated
      const url = request.nextUrl.clone()
      url.pathname = '/login'
      return NextResponse.redirect(url);
    }
  }

  // 3. Handle authentication routes
  if (authRoutes.some(p => pathname.startsWith(p))) {
    if (userIsAuthenticated) {
      // Redirect to dashboard if already authenticated
       const url = request.nextUrl.clone()
      url.pathname = '/dashboard'
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/login', '/signup'],
};
