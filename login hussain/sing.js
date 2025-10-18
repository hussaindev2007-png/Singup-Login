import { auth, createUserWithEmailAndPassword } from "./firebase.js";

let form = document.getElementById("form");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stops page reload

  const email = document.getElementById("email");
  const pass = document.getElementById("pass");

  createUserWithEmailAndPassword(auth, email.value, pass.value)
    .then((userCredential) => {
      const user = userCredential.user;
      console.log("User created:", user);
      window.location.href ="./login.html"
      
    })
    .catch((error) => {
      console.log("Error:", error.message);
    
    });
});
