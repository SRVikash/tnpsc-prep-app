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

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Auth with persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

export { app, auth };
