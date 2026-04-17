import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// ❌ remove analytics (not needed now)

const firebaseConfig = {
  apiKey: "AIzaSyDkTMP1GlXB0CKVXlVLYbvjQIYDmfy9A_k",
  authDomain: "shopai-d33eb.firebaseapp.com",
  projectId: "shopai-d33eb",
  storageBucket: "shopai-d33eb.firebasestorage.app",
  messagingSenderId: "322902704996",
  appId: "1:322902704996:web:ffc6aba82a1efe9b90b071",
  measurementId: "G-6SYTK26HNY"
};

// 🔥 Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔥 EXPORT AUTH (THIS WAS MISSING)
export const auth = getAuth(app);