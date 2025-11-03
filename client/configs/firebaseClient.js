import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getAuth,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// 🔹 Config
const firebaseConfig = {
  apiKey: "AIzaSyAlaIXJ2BpVBaN6Y5RLx6Ehd63pWZFvTLc",
  authDomain: "gta-47389.firebaseapp.com",
  projectId: "gta-47389",
  storageBucket: "gta-47389.firebasestorage.app",
  messagingSenderId: "312230969237",
  appId: "1:312230969237:web:0d2bd1a6f0085544a5009c",
  measurementId: "G-4BJ3SJ6GEE",
};

// ✅ Ensure single app instance
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// ✅ Check if Auth already initialized
const auth = getAuth(app);


// ✅ Firestore & Storage
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
