import { auth, db } from "./firebase.js";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// LOGIN FUNCTION
export async function login(email, password) {
  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    alert("Login Successful ✅ Welcome " + cred.user.email);
    window.location.href = "/main";
    return true;
  } catch (e) {
    alert("Login Failed: " + e.message);
    return false;
  }
}

// SIGNUP FUNCTION
export async function signup(name, email, password) {
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await setDoc(doc(db, "users", cred.user.uid), {
      name, email,
      createdAt: serverTimestamp()
    });
    alert("Signup Successful - Data Stored Securely ✅");
    window.location.href = "/main";
  } catch (e) {
    alert(e.message);
  }
}

// AUTO LOGIN CHECK
onAuthStateChanged(auth, (user) => {
  if (user && window.location.pathname.includes("auth")) {
    console.log(user.email + " is already logged in");
    // window.location.href = "/main"; // auto redirect if want
  }
});
