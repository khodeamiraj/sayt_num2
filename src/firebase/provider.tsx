'use client';
import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { FirebaseApp } from 'firebase/app';
import { Auth } from 'firebase/auth';
import { Firestore } from 'firebase/firestore';
import { getFirebaseApp, getAuth, getFirestore } from '.';
import { FirebaseClientProvider } from './client-provider';

export interface FirebaseContextValue {
  app: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
}

const FirebaseContext = createContext<FirebaseContextValue | undefined>(
  undefined
);

export function FirebaseProvider(props: { children: ReactNode }) {
  const context = useMemo(() => {
    const app = getFirebaseApp();
    const auth = getAuth();
    const firestore = getFirestore();

    return { app, auth, firestore };
  }, []);

  return (
    <FirebaseContext.Provider value={context}>
      <FirebaseClientProvider {...context}>
        {props.children}
      </FirebaseClientProvider>
    </FirebaseContext.Provider>
  );
}

export function useFirebase() {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
}

export function useFirebaseApp() {
  return useFirebase().app;
}

export function useAuth() {
  return useFirebase().auth;
}

export function useFirestore() {
  return useFirebase().firestore;
}
