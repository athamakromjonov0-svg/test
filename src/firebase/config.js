// Kerakli funksiyalarni Firebase SDK lardan import qilamiz
import { initializeApp } from "firebase/app";
// Autentifikatsiya uchun kerakli modullarni qo'shamiz
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// Firestore
import { getFirestore } from 'firebase/firestore'

// Sizning Firebase konfiguratsiyangiz
const firebaseConfig = {
  apiKey: "AIzaSyCfPuDoyzZBK1uVyeYheydjh8A1gNeWzAg",
  authDomain: "auth-8f2a4.firebaseapp.com",
  projectId: "auth-8f2a4",
  storageBucket: "auth-8f2a4.firebasestorage.app",
  messagingSenderId: "566078179959",
  appId: "1:566078179959:web:6ffffe08fcf7a3ed3a9472",
  measurementId: "G-17WX14DC98"
};

// Firebase-ni ishga tushiramiz
export const firebaseApp = initializeApp(firebaseConfig);
// Auth va Google provayderni yaratamiz va eksport qilamiz
export const auth = getAuth(firebaseApp);
export const googleProvider = new GoogleAuthProvider();
// Firestore export
export const db = getFirestore(firebaseApp)
// Force account selector so Google asks for account each time (after logout)
googleProvider.setCustomParameters({ prompt: 'select_account' });