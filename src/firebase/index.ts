'use client';

import { initializeApp, getApps } from 'firebase/app';
import { initializeFirestore, getFirestore, Firestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { firebaseConfig } from './config';
import { useMemo } from 'react';

/**
 * Initializes Firebase services.
 * Uses initializeFirestore with long polling to ensure stability in proxied environments.
 */
export function initializeFirebase() {
  const apps = getApps();
  const app = apps.length > 0 ? apps[0] : initializeApp(firebaseConfig);
  
  // Use initializeFirestore to enable long polling which helps in cloud IDEs/proxied environments
  let firestore: Firestore;
  if (apps.length > 0) {
    firestore = getFirestore(app);
  } else {
    firestore = initializeFirestore(app, {
      experimentalForceLongPolling: true,
    });
  }
  
  const auth = getAuth(app);

  return { app, firestore, auth };
}

/**
 * Hook to memoize a Firebase reference or query.
 * Ensures the reference is stable across renders unless dependencies change.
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
