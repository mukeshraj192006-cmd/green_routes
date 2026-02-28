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
    const getUiSession = () => {
      if (typeof window === 'undefined') return null;
      const session = localStorage.getItem('ui_session');
      if (session) {
        try {
          return JSON.parse(session);
        } catch (e) {
          localStorage.removeItem('ui_session');
        }
      }
      return null;
    };

    const unsubscribeAuth = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setLoading(true);
        const unsubscribeProfile = onSnapshot(
          doc(db, "users", firebaseUser.uid),
          (userDoc) => {
            if (userDoc.exists()) {
              const userData = userDoc.data();
              let normalizedRole: UserRole = 'Household';
              const rawRole = (userData?.role || 'Household').toString();
              
              if (rawRole === 'Admin') normalizedRole = 'Admin';
              else if (rawRole === 'Worker') normalizedRole = 'Worker';
              else normalizedRole = 'Household';

              setUser({
                uid: firebaseUser.uid,
                displayName: firebaseUser.displayName || userData?.name || 'User',
                email: firebaseUser.email,
                role: normalizedRole,
              });
              localStorage.removeItem('ui_session');
            } else {
              setUser({
                uid: firebaseUser.uid,
                displayName: firebaseUser.displayName || 'User',
                email: firebaseUser.email,
                role: 'Household',
              });
            }
            setLoading(false);
          },
          () => {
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
        const uiSession = getUiSession();
        if (uiSession) {
          setUser({
            uid: uiSession.uid,
            displayName: uiSession.displayName,
            email: uiSession.email || null,
            role: uiSession.role,
            workerIdNumber: uiSession.workerIdNumber,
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
      localStorage.removeItem('ui_session');
    }
    await auth.signOut();
    setUser(null);
  };

  return { user, loading, logout };
}
