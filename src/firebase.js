import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA8e9eQoyJ9Mgny6JULrLqh96sJFK66O6o",
  authDomain: "study-sync-25269.firebaseapp.com",
  projectId: "study-sync-25269",
  storageBucket: "study-sync-25269.firebasestorage.app",
  messagingSenderId: "193743308761",
  appId: "1:193743308761:web:1487341743582468857bc8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Auth & Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
