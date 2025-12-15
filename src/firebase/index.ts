'use client';
import {
  FirebaseApp,
  FirebaseOptions,
  getApp,
  getApps,
  initializeApp,
} from 'firebase/app';
import { Auth, getAuth as getFirebaseAuth } from 'firebase/auth';
import { Firestore, getFirestore as getFirebaseFirestore } from 'firebase/firestore';

import { firebaseConfig } from './config';

let firebaseApp: FirebaseApp;
let auth: Auth;
let firestore: Firestore;

function initializeFirebase(config: FirebaseOptions) {
  if (getApps().length === 0) {
    return initializeApp(config);
  } else {
    return getApp();
  }
}

function getFirebase() {
  if (!firebaseApp) {
    firebaseApp = initializeFirebase(firebaseConfig);
    auth = getFirebaseAuth(firebaseApp);
    firestore = getFirebaseFirestore(firebaseApp);
  }
  return { firebaseApp, auth, firestore };
}

export function getFirebaseApp() {
  return getFirebase().firebaseApp;
}

export function getAuth() {
  return getFirebase().auth;
}

export function getFirestore() {
  return getFirebase().firestore;
}

export {
  FirebaseProvider,
  useFirebaseApp,
  useAuth,
  useFirestore,
} from './provider';

export { useUser } from './auth/use-user';
export { useCollection } from './firestore/use-collection';
export { useDoc } from './firestore/use-doc';
export { useMemoFirebase } from './use-memo-firebase';
