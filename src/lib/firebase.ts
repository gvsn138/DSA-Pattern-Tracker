import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration - Replace with your own config from Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyCdS-b7-qRrU1A5rhvOYnkqOuw_eqpyLJk",
  authDomain: "dsa-pattern-tracker-ab26f.firebaseapp.com",
  projectId: "dsa-pattern-tracker-ab26f",
  storageBucket: "dsa-pattern-tracker-ab26f.firebasestorage.app",
  messagingSenderId: "407881321050",
  appId: "1:407881321050:web:7747effe37218e7e022663",
  measurementId: "G-PPS5BCPK2P"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
