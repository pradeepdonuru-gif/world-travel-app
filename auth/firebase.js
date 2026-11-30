import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA-YZ55E9E5IVu5McYV5JeYWa20BrZ0kT0",
  authDomain: "world-travel-app-f1e8f.firebaseapp.com",
  projectId: "world-travel-app-f1e8f",
  storageBucket: "world-travel-app-f1e8f.firebasestorage.app",
  messagingSenderId: "395770710920",
  appId: "1:395770710920:web:07a373005a25f4f2a5883d",
  measurementId: "G-W7MPRBDW8E"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
