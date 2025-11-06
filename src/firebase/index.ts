
'use client';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth as getFirebaseAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore'

let app: FirebaseApp;
let auth: Auth;
let firestore: Firestore;

function initialize() {
    if (!getApps().length) {
        try {
            app = initializeApp();
        } catch (e) {
             if (process.env.NODE_ENV === "production") {
                console.warn('Automatic initialization failed. Falling back to firebase config object.', e);
            }
            app = initializeApp(firebaseConfig);
        }
    } else {
        app = getApp();
    }
    auth = getFirebaseAuth(app);
    firestore = getFirestore(app);
}

// IMPORTANT: DO NOT MODIFY THIS FUNCTION
export function initializeFirebase() {
  if (!app) {
    initialize();
  }
  return { firebaseApp: app, auth, firestore };
}

export function getSdks(firebaseApp: FirebaseApp) {
  return {
    firebaseApp,
    auth: getFirebaseAuth(firebaseApp),
    firestore: getFirestore(firebaseApp)
  };
}

export function getAuth() {
    if (!auth) {
        initialize();
    }
    return auth;
}


export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './non-blocking-login';
export * from './errors';
export * from './error-emitter';
