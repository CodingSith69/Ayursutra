import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "studio-8369636795-8d399",
  appId: "1:816508198109:web:e849c7b53a482587874f34",
  storageBucket: "studio-8369636795-8d399.firebasestorage.app",
  apiKey: "AIzaSyDFpTw5vkeQzrc0hXwe031Frq9OQzX1MZM",
  authDomain: "studio-8369636795-8d399.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "816508198109"
};


const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { db };
