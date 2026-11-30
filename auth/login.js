// auth/login.js - Login - Secure
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-auth.js";

const auth = getAuth();

// LOGIN FUNCTION
async function loginUser(email, password){
  try{
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    alert("Login Successful - Welcome Back");
    // When user joins next time, Firebase will remember him - Auto Login
    return true;
  } catch(error){
    alert("Login Failed: " + error.message);
    return false;
  }
}

// CHECK IF USER IS ALREADY LOGGED IN - AUTO LOGIN
onAuthStateChanged(auth, (user)=>{
  if(user){
    console.log("User is already logged in: " + user.email);
    document.getElementById('login').innerHTML = `<p>Welcome Back ${user.email}</p><button onclick="logoutUser()">Logout</button>`;
  } else {
    console.log("No user logged in - Show Login Page");
  }
});

async function logoutUser(){
  await signOut(auth);
  alert("Logged Out");
}
