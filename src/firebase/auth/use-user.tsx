'use client';

import { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { useAuth, useFirestore } from '../provider';
import { doc, onSnapshot } from 'firebase/firestore';
import { UserRole } from '@/lib/types';

export type UserSession = {
  uid: string;
  displayName: string | null;
  email: string | null;
  role: UserRole;
  workerIdNumber?: string;
};

export function useUser() {
  const auth = useAuth();
  const db = useFirestore();
  const [user, setUser] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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

    const unsubscribeAuth = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setLoading(true);
        // Real-time listener for the user profile document to ensure role is always accurate
        const unsubscribeProfile = onSnapshot(
          doc(db, "users", firebaseUser.uid),
          (userDoc) => {
            if (userDoc.exists()) {
              const userData = userDoc.data();
              
              let normalizedRole: UserRole = 'Household';
              const rawRole = (userData?.role || 'Household').toString().toLowerCase();
              
              if (rawRole === 'admin') normalizedRole = 'Admin';
              else if (rawRole === 'worker') normalizedRole = 'Worker';
              else normalizedRole = 'Household';

              setUser({
                uid: firebaseUser.uid,
                displayName: firebaseUser.displayName || userData?.name || 'User',
                email: firebaseUser.email,
                role: normalizedRole,
              });
              
              // Clear legacy worker session if we have a real Firebase user
              localStorage.removeItem('worker_session');
            } else {
              // Fallback during registration
              setUser({
                uid: firebaseUser.uid,
                displayName: firebaseUser.displayName || 'User',
                email: firebaseUser.email,
                role: 'Household',
              });
            }
            setLoading(false);
          },
          (error) => {
            // Permission error - might happen before profile is created
            setUser({
              uid: firebaseUser.uid,
              displayName: firebaseUser.displayName || 'User',
              email: firebaseUser.email,
              role: 'Household',
            });
            setLoading(false);
          }
        );

        return () => unsubscribeProfile();
      } else {
        // No Firebase user - check for worker session (ID-based login)
        const workerSession = getWorkerSession();
        if (workerSession) {
          setUser({
            uid: workerSession.uid,
            displayName: workerSession.name,
            email: null,
            role: 'Worker',
            workerIdNumber: workerSession.workerIdNumber,
          });
        } else {
          setUser(null);
        }
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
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