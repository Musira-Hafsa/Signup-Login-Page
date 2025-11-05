import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";

  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";
  
  const firebaseConfig = {
    apiKey: "AIzaSyB1McSUXYnX4qrgKQd0G0X-rIesNeaVekY",
    authDomain: "authentication-2a5b3.firebaseapp.com",
    projectId: "authentication-2a5b3",
    storageBucket: "authentication-2a5b3.firebasestorage.app",
    messagingSenderId: "501992196291",
    appId: "1:501992196291:web:1a1b66b8a6dc05193a7a76",
    measurementId: "G-9C27H1M0XM"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
 const auth=getAuth(app);
 const provider=new GoogleAuthProvider();

 //signin
 document.getElementById('signup-Btn')?.addEventListener('click',()=>{
  const email=document.getElementById("user-email").value;
  const password=document.getElementById("user-password").value;

createUserWithEmailAndPassword(auth, email, password)
  .then(() => {
    alert('Sign Up successfully!');
    window.location.href='welcome.html';
  })
  .catch((error) => {
 alert(error.message);
  });
 })

//login
document.getElementById('login-Btn')?.addEventListener('click',()=>{
  const email=document.getElementById('login-email').value;
  const password=document.getElementById('login-password').value;
  signInWithEmailAndPassword(auth, email, password)
  .then(() => {
   alert("Login Sucessfully!");
   window.location.href='welcome.html';
  })
  .catch((error) => {
   alert(error.message)
  });

})

//continue with google
document.getElementById('google-Btn')?.addEventListener('click',()=>{
  signInWithPopup(auth, provider)
  .then(() => {
   alert("Login Sucessfully!");
   window.location.href='welcome.html';
  })
  .catch((error) => {
   alert(error.message)
  });

})

//logout
document.getElementById('logout-Btn')?.addEventListener('click',()=>{
signOut(auth)
.then(() => {
   alert("Log Out Sucessfully!");
   window.location.href='index.html';
  })
  .catch((error) => {
   alert(error.message)
  });

})


//reset
document.getElementById('reset-password')?.addEventListener('click',(e)=>{
e.preventDefault();
const email=prompt("Please enter your email address:");
if(email){
  sendPasswordResetEmail(auth,email)
   .then(() => {
   alert("Password reset email sent! Check your inbox.");  
  })
  .catch((error) => {
   alert("Error: " + error.message)
  });
  }
else {
    alert("Please enter a valid email address.");
  }
})

onAuthStateChanged(auth,(user)=>{
  if(user&&window.location.pathname.includes("welcome.html")){
    document.getElementById("user-email").textContent=user.email;
  }
  else if(!user&&window.location.pathname.includes("welcome.html")){
    window.location.href="index.html";
  }
})