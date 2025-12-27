import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDWIzGFwK_pEgEyXWHnEfXW0HuNlG_2fRs",
  authDomain: "premium-cars-db874.firebaseapp.com",
  projectId: "premium-cars-db874",
  storageBucket: "premium-cars-db874.firebasestorage.app",
  messagingSenderId: "650881140786",
  appId: "1:650881140786:web:5325be7f1e7234d102d42b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
