import { initializeApp } from "firebase/app";
import { getAuth, signOut } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: "reactchat-b0f39.firebaseapp.com",
  projectId: "reactchat-b0f39",
  storageBucket: "reactchat-b0f39.firebasestorage.app",
  messagingSenderId: "867249581870",
  appId: "1:867249581870:web:a9b7ff16885fed9d7c14bf"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth();
export const db = getFirestore();
export const storage = getStorage()
