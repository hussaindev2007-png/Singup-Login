// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword , signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

// 🔥 Replace these values with your Firebase project config:
const firebaseConfig = {
  apiKey: "AIzaSyCvYVgdw0mglUN7fx2Mt6QxeTGzyD5oGpU",
  authDomain: "coding-night15.firebaseapp.com",
  projectId: "coding-night15",
  storageBucket: "coding-night15.firebasestorage.app",
  messagingSenderId: "947340866507",
  appId: "1:947340866507:web:3ab07e745122eb8a5afc4e"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export {getAuth,  auth, createUserWithEmailAndPassword, signInWithEmailAndPassword };
