// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCMbDk0PtTDg9miI-4qJBLEDFUPY9ysROE",
  authDomain: "cooking-authentication.firebaseapp.com",
  projectId: "cooking-authentication",
  storageBucket: "cooking-authentication.appspot.com",
  messagingSenderId: "636046417865",
  appId: "1:636046417865:web:7560502f44575d1544d218",
  measurementId: "G-8M67YE5N4Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
