
import { NextResponse, type NextRequest } from 'next/server';
import { getAuth } from 'firebase-admin/auth';
import { initializeApp, getApps, App } from 'firebase-admin/app';

// This is a server-side only file.
// Initialize the admin app if it hasn't been already
let adminApp: App;
if (!getApps().some(app => app.name === 'admin')) {
  adminApp = initializeApp({
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  }, 'admin');
} else {
  adminApp = getApps().find(app => app.name === 'admin')!;
}

// GET handler to verify session
export async function GET(request: NextRequest) {
  const sessionCookie = request.cookies.get('__session')?.value;

  if (!sessionCookie) {
    return NextResponse.json({ isAuthenticated: false }, { status: 200 });
  }

  try {
    await getAuth(adminApp).verifySessionCookie(sessionCookie, true);
    return NextResponse.json({ isAuthenticated: true }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ isAuthenticated: false }, { status: 200 });
  }
}


// POST handler to create a session
export async function POST(request: NextRequest) {
  const { idToken } = await request.json();

  if (!idToken) {
    return NextResponse.json({ error: 'idToken is required' }, { status: 400 });
  }

  try {
    const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days
    const sessionCookie = await getAuth(adminApp).createSessionCookie(idToken, { expiresIn });
    
    return NextResponse.json({ sessionCookie, expiresIn }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to create session cookie', details: error.message }, { status: 500 });
  }
}
