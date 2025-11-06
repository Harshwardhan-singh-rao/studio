
'use server';

import { cookies } from 'next/headers';

async function createSessionCookie(idToken: string) {
  // We are using the absolute URL here to be able to call the API route from a server component.
  const url = `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:9002'}/api/auth/session`;

  const response = await fetch(
    url,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ idToken }),
    }
  );

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to create session cookie.');
  }

  const { sessionCookie, expiresIn } = await response.json();
  return { sessionCookie, expiresIn };
}

// This function will be called from the client after a successful Sign-In
export async function createSessionFromToken(idToken: string) {
    try {
        const { sessionCookie, expiresIn } = await createSessionCookie(idToken);
        cookies().set('__session', sessionCookie, {
          maxAge: expiresIn,
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          path: '/',
        });
        return { success: true };
    } catch (error: any) {
        return { error: error.message };
    }
}


export async function signOut() {
  cookies().delete('__session');
}
