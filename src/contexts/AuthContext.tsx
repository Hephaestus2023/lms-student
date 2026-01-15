'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  User,
  UserCredential,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  onIdTokenChanged,
  signInAnonymously,
} from 'firebase/auth';
import { auth } from '@/config/firebase/firebaseConfig';
import { setLoginCookies, deleteLoginCookies } from '@/utils/auth/handleCookies';

interface AuthContext {
  userGoogleInfo: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<UserCredential>;
  signInAuth: (email: string, password: string) => Promise<UserCredential>;
  signUpAuth: (email: string, password: string) => Promise<UserCredential>;
  signInAsGuest: () => Promise<UserCredential>;
  logOut: () => Promise<void>;
  setLocalGuest: (token: string) => void;
}

const AuthContext = createContext<AuthContext | undefined>(undefined);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthContextProvider');
  return ctx;
};

export const AuthContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [userGoogleInfo, setUserGoogleInfo] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onIdTokenChanged(auth, async (user) => {
      try {
        setUserGoogleInfo(user);
        const isAnonymous = !!user?.isAnonymous;

        if (user) {
          const token = await user.getIdToken();

          setLoginCookies({ token });
          if (isAnonymous) {
            setLocalGuest(token);
          }
        } else {
          deleteLoginCookies();
        }
      } finally {
        setLoading(false);
      }
    });
    return () => unsub();
  }, []);

  const signInWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      return await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Firebase error:', error);
      throw error;
    }
  };

  const setLocalGuest = (token: string) => {
    localStorage.setItem('guest_token', token);
  };

  const removeLocalGuest = () => {
    localStorage.removeItem('guest_token');
    localStorage.clear();
  };

  const signInAsGuest = async () => {
    try {
      return await signInAnonymously(auth);
    } catch (error) {
      console.error('Firebase error:', error);
      throw error;
    }
  };

  const signInAuth = async (email: string, password: string) => {
    try {
      return await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      console.error('Firebase error:', error);
      throw error;
    }
  };

  const signUpAuth = async (email: string, password: string) => {
    try {
      return await createUserWithEmailAndPassword(auth, email, password);
    } catch (error) {
      console.error('Firebase error:', error);
      throw error;
    }
  };

  const logOut = async () => {
    try {
      await signOut(auth);
      removeLocalGuest();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const value = useMemo(
    () => ({
      userGoogleInfo,
      loading,
      signInWithGoogle,
      signInAuth,
      signUpAuth,
      logOut,
      signInAsGuest,
      setLocalGuest,
    }),
    [userGoogleInfo, loading]
  );

  return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>;
};
