
'use server';

import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import { initializeApp, getApps } from 'firebase/app';
import { firebaseConfig } from '@/firebase/config';
import { cookies } from 'next/headers';
import { getAuth as getAdminAuth } from 'firebase-admin/auth';
import { initializeApp as initializeAdminApp, getApps as getAdminApps } from 'firebase-admin/app';

// This is a server-side only file.
if (getApps().length === 0) {
  initializeApp(firebaseConfig);
}

// This is a server-side only file.
// Initialize the admin app if it hasn't been already
if (!getAdminApps().some(app => app.name === 'admin')) {
  initializeAdminApp({
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  }, 'admin');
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
    const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days
    const sessionCookie = await getAdminAuth().createSessionCookie(idToken, { expiresIn });
    
    cookies().set('__session', sessionCookie, {
      maxAge: expiresIn,
      httpOnly: true,
      secure: true,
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
    const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days
    const sessionCookie = await getAdminAuth().createSessionCookie(idToken, { expiresIn });
    
    cookies().set('__session', sessionCookie, {
      maxAge: expiresIn,
      httpOnly: true,
      secure: true,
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
    const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days
    const sessionCookie = await getAdminAuth().createSessionCookie(idToken, { expiresIn });
    
    cookies().set('__session', sessionCookie, {
      maxAge: expiresIn,
      httpOnly: true,
      secure: true,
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
