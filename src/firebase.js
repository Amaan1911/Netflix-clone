// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";




const firebaseConfig = {
  apiKey: "AIzaSyAeomdLYlixlTfKxKK6-OYZaJJ1vQqZuIA",
  authDomain: "netflix-clone-33067.firebaseapp.com",
  projectId: "netflix-clone-33067",
  storageBucket: "netflix-clone-33067.firebasestorage.app",
  messagingSenderId: "1038203521384",
  appId: "1:1038203521384:web:87848690a489e5bc74aedd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
