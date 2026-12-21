import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

export const firebaseConfig = {
  apiKey: "AIzaSyD2qMY0wzAIdund43GqGJfAdCyFNN72B1E",
  authDomain: "welcro-7ffb3.firebaseapp.com",
  projectId: "welcro-7ffb3",
  storageBucket: "welcro-7ffb3.firebasestorage.app",
  messagingSenderId: "114215903755",
  appId: "1:114215903755:web:b6efc20a18b2efaf9add0e",
  measurementId: "G-FFZ9W1XKE8"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const db = getFirestore(app);

export default app;
