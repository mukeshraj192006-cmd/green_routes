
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
    // Check for worker session first
    const workerSession = localStorage.getItem('worker_session');
    if (workerSession) {
      try {
        const data = JSON.parse(workerSession);
        setUser({
          uid: data.uid,
          displayName: data.name,
          email: null,
          role: 'worker',
          workerIdNumber: data.workerIdNumber,
        });
        setLoading(false);
      } catch (e) {
        localStorage.removeItem('worker_session');
      }
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // If we have a firebase user, they take precedence (Admin/Household)
        const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
        const userData = userDoc.data();
        
        setUser({
          uid: firebaseUser.uid,
          displayName: firebaseUser.displayName || userData?.name || 'User',
          email: firebaseUser.email,
          role: userData?.role || 'household',
        });
        localStorage.removeItem('worker_session'); // Clear worker session if real auth exists
      } else if (!localStorage.getItem('worker_session')) {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth, db]);

  const logout = async () => {
    localStorage.removeItem('worker_session');
    await auth.signOut();
    setUser(null);
  };

  return { user, loading, logout };
}
