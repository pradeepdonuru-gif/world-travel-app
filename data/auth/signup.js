// auth/signup.js - Signup - Secure
// Step 1: Go to https://console.firebase.google.com/ - Create Project - Get Config
// Step 2: Paste your config below

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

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
