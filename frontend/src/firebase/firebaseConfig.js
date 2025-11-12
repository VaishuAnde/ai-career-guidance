// src/firebase/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA88LKa7PS8-A9Yic1xl6XgiXe1BgxEFYk",
  authDomain: "careercraft-auth.firebaseapp.com",
  projectId: "careercraft-auth",
  storageBucket: "careercraft-auth.appspot.com", // ✅ fixed URL
  messagingSenderId: "918659798263",
  appId: "1:918659798263:web:ea9fef4110076d17a2aff2",
  measurementId: "G-XYW3V3GYP6"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
