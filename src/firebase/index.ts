'use client';

import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { initializeFirestore, getFirestore, Firestore } from 'firebase/firestore';
import { getAuth, Auth } from 'firebase/auth';
import { firebaseConfig } from './config';
import { useMemo } from 'react';

let app: FirebaseApp;
let firestore: Firestore;
let auth: Auth;

/**
 * Initializes Firebase services.
 * Uses initializeFirestore with long polling for stability.
 */
export function initializeFirebase() {
  const apps = getApps();
  if (apps.length > 0) {
    app = apps[0];
    firestore = getFirestore(app);
    auth = getAuth(app);
  } else {
    app = initializeApp(firebaseConfig);
    // Use experimentalForceLongPolling for stability in proxied/cloud environments
    firestore = initializeFirestore(app, {
      experimentalForceLongPolling: true,
    });
    auth = getAuth(app);
  }

  return { app, firestore, auth };
}

/**
 * Hook to memoize a Firebase reference or query.
 */
export function useMemoFirebase<T>(factory: () => T, deps: any[]): T {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(factory, deps);
}

export * from './provider';
export * from './client-provider';
export * from './auth/use-user';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
