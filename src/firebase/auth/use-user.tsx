'use client';

import { useState, useEffect } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { useAuth, useFirestore } from '../provider';
import { doc, getDoc } from 'firebase/firestore';

export type UserSession = {
  uid: string;
  displayName: string | null;
  email: string | null;
  role: 'Household' | 'Admin' | 'Worker';
  workerIdNumber?: string;
};

export function useUser() {
  const auth = useAuth();
  const db = useFirestore();
  const [user, setUser] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Check for custom worker session in localStorage
    const getWorkerSession = () => {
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

    const workerSession = getWorkerSession();

    // 2. Listen to standard Firebase Auth
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Real Firebase Auth user found
        try {
          const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
          if (userDoc.exists()) {
            const userData = userDoc.data();
            setUser({
              uid: firebaseUser.uid,
              displayName: firebaseUser.displayName || userData?.name || 'User',
              email: firebaseUser.email,
              role: userData?.role || 'Household',
            });
            // Clear worker session if logged in with real account
            localStorage.removeItem('worker_session');
          } else {
            // Fallback for new user creation in progress
            setUser({
              uid: firebaseUser.uid,
              displayName: firebaseUser.displayName || 'User',
              email: firebaseUser.email,
              role: 'Household',
            });
          }
        } catch (error) {
          // If Firestore is offline/denied, still set the basic user info
          setUser({
            uid: firebaseUser.uid,
            displayName: firebaseUser.displayName || 'User',
            email: firebaseUser.email,
            role: 'Household',
          });
        }
      } else if (workerSession) {
        // No Firebase Auth, but a local Worker session exists
        setUser({
          uid: workerSession.uid,
          displayName: workerSession.name,
          email: null,
          role: 'Worker',
          workerIdNumber: workerSession.workerIdNumber,
        });
      } else {
        // No authentication found
        setUser(null);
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
