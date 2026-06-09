// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC7d3xJLgfNMIuz2bCmui7XZSRdNgDwudQ",
  authDomain: "thiktreks.firebaseapp.com", 
  databaseURL: "https://thiktreks-default-rtdb.firebaseio.com",
  projectId: "thiktreks",
  storageBucket: "thiktreks.firebasestorage.app",
  messagingSenderId: "53476652090",
  appId: "1:53476652090:web:3e3741d2136799ef22f103",
  measurementId: "G-KPLWYKNEXX"
};

// Exportaciones nombradas (correcto)
export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);
