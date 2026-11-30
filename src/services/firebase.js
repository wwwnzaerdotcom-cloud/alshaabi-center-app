import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { initializeFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyD1OJ268ORpRyDZLMJwXs1flsht6-kAcbU",
  authDomain: "alshaabi-center.firebaseapp.com",
  projectId: "alshaabi-center",
  storageBucket: "alshaabi-center.firebasestorage.app",
  messagingSenderId: "650205791585",
  appId: "1:650205791585:web:4cda4672dcbe2fa7b53120",
  measurementId: "G-RHKNJFS0TL"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
});

export const SUPER_ADMIN_EMAIL = "wwwnzaerdotcom@gmail.com";

