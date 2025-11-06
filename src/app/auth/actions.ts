
'use server';

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  getAuth,
} from 'firebase/auth';
import { cookies } from 'next/headers';
import { initializeFirebase } from '@/firebase';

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

export async function signInWithEmail(data: any) {
  try {
    const { auth } = initializeFirebase();
    const userCredential = await signInWithEmailAndPassword(
      auth,
      data.email,
      data.password
    );
    const idToken = await userCredential.user.getIdToken();
    const { sessionCookie, expiresIn } = await createSessionCookie(idToken);

    cookies().set('__session', sessionCookie, {
      maxAge: expiresIn,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
    });

    return { success: true, uid: userCredential.user.uid };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function signUpWithEmail(data: any) {
  try {
    const { auth } = initializeFirebase();
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      data.email,
      data.password
    );

    const idToken = await userCredential.user.getIdToken();
    const { sessionCookie, expiresIn } = await createSessionCookie(idToken);

    cookies().set('__session', sessionCookie, {
      maxAge: expiresIn,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
    });

    return { success: true, uid: userCredential.user.uid };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function signInWithGoogle() {
  try {
    const { auth } = initializeFirebase();
    const provider = new GoogleAuthProvider();
    // This will open a pop-up, so it must be called from the client.
    // We will handle the pop-up logic on the client and just get the token here.
    // This server action is a placeholder for the session cookie creation part.
    // The actual Google Sign-In will be triggered from the client.
    // For now, we'll return an instruction to the client.
    return { error: 'Google Sign-In must be initiated from the client.' };

  } catch (error: any) {
    return { error: error.message };
  }
}

// This function will be called from the client after a successful Google Sign-In
export async function createSessionFromGoogle(idToken: string) {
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
