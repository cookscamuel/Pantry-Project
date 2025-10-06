import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCnsqfSwdYy8l8Hix8P-HU_KTeZp2OK6nQ",
  authDomain: "pantry-6b51f.firebaseapp.com",
  projectId: "pantry-6b51f",
  storageBucket: "pantry-6b51f.firebasestorage.app",
  messagingSenderId: "174435158439",
  appId: "1:174435158439:web:3dc80acc7c2f931ca20e82",
  measurementId: "G-TMTJQQMDZL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export {app, auth, db};