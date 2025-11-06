
'use server';

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from 'firebase/auth';
import { cookies } from 'next/headers';
import { getAuth } from '@/firebase';

async function createSessionCookie(idToken: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/auth/session`,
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
    const auth = getAuth();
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

    return { success: true };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function signUpWithEmailAndPassword(data: any) {
  try {
    const auth = getAuth();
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

    return { success: true };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function signInWithGoogle() {
  try {
    const auth = getAuth();
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(auth, provider);

    const idToken = await userCredential.user.getIdToken();
    const { sessionCookie, expiresIn } = await createSessionCookie(idToken);

    cookies().set('__session', sessionCookie, {
      maxAge: expiresIn,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
    });

    return { success: true };
  } catch (error: any) {
    if (error.code === 'auth/popup-closed-by-user') {
      return { error: 'Sign-in process was canceled.' };
    }
    return { error: error.message };
  }
}

export async function signOut() {
  cookies().delete('__session');
}
