// auth/signup.js - Signup - Secure
// Step 1: Go to https://console.firebase.google.com/ - Create Project - Get Config
// Step 2: Paste your config below

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";
import { getAnalytics } from "firebase/analytics";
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
const auth = getAuth(app);
const db = getFirestore(app);
const analytics = getAnalytics(app);

// SIGNUP FUNCTION
async function signupUser(email, password, fullName, country){
  try{
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    // Save user data in Firestore - Private, Secure, Only user can see
    await setDoc(doc(db, "users", user.uid), {
      fullName: fullName,
      email: email,
      country: country,
      joinedDate: new Date(),
      // Password is NEVER saved here - Firebase saves it encrypted
    });
    alert("Signup Successful - Welcome " + fullName);
    return true;
  } catch(error){
    alert("Signup Failed: " + error.message);
    return false;
  }
}
