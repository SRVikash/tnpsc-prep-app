// cspell:ignore firebaseapp
import { initializeApp, getApps, getApp } from 'firebase/app';
// @ts-ignore
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyCTeOael8CBQ6qhpJr_rUvYAjXxyXbBbNM",
  authDomain: "tnpsc-prep-app.firebaseapp.com",
  projectId: "tnpsc-prep-app",
  storageBucket: "tnpsc-prep-app.firebasestorage.app",
  messagingSenderId: "563701649185",
  appId: "1:563701649185:android:cac721cdcf28366e40f860"
};

import { getFirestore } from 'firebase/firestore';

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Auth with persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

const db = getFirestore(app);

import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { GoogleAuthProvider, signInWithCredential } from 'firebase/auth';

const signInWithGoogle = async () => {
  GoogleSignin.configure({
    webClientId: '563701649185-lkm4qv2uldsssgdb8nu90sc26gitscsq.apps.googleusercontent.com',
  });
  await GoogleSignin.hasPlayServices();
  const response = await GoogleSignin.signIn();
  const idToken = (response as any).idToken || (response as any).data?.idToken;
  if (!idToken) {
    throw new Error("No ID token found from Google Sign-In");
  }
  const credential = GoogleAuthProvider.credential(idToken);
  return signInWithCredential(auth, credential);
};

export { app, auth, db, signInWithGoogle };

