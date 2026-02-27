'use client';

import { useState, useEffect } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { useAuth, useFirestore } from '../provider';
import { doc, getDoc } from 'firebase/firestore';

export type UserSession = {
  uid: string;
  displayName: string | null;
  email: string | null;
  role: 'household' | 'admin' | 'worker';
  workerIdNumber?: string;
};

export function useUser() {
  const auth = useAuth();
  const db = useFirestore();
  const [user, setUser] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Initial check for worker session (SSR Safe)
    const checkWorkerSession = () => {
      if (typeof window === 'undefined') return null;
      const session = localStorage.getItem('worker_session');
      if (session) {
        try {
          return JSON.parse(session);
        } catch (e) {
          localStorage.removeItem('worker_session');
        }
      }
      return null;
    };

    const workerData = checkWorkerSession();
    if (workerData) {
      setUser({
        uid: workerData.uid,
        displayName: workerData.name,
        email: null,
        role: 'worker',
        workerIdNumber: workerData.workerIdNumber,
      });
      setLoading(false);
    }

    // 2. Firebase Auth listener
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
          if (userDoc.exists()) {
            const userData = userDoc.data();
            setUser({
              uid: firebaseUser.uid,
              displayName: firebaseUser.displayName || userData?.name || 'User',
              email: firebaseUser.email,
              role: userData?.role || 'household',
            });
            // If real auth exists, clear worker session
            localStorage.removeItem('worker_session');
          } else {
            // Fallback for new users or missing profiles
            setUser({
              uid: firebaseUser.uid,
              displayName: firebaseUser.displayName || 'New User',
              email: firebaseUser.email,
              role: 'household',
            });
          }
        } catch (error) {
          console.error("Error fetching user profile:", error);
        }
      } else {
        // Only clear if no worker session exists
        if (!localStorage.getItem('worker_session')) {
          setUser(null);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth, db]);

  const logout = async () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('worker_session');
    }
    await auth.signOut();
    setUser(null);
  };

  return { user, loading, logout };
}
