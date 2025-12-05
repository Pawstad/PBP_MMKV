// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBNFm_Q2WecYZ_mj71VJlzSyclPIKrAXg0",
  authDomain: "tugaspbp-d9f84.firebaseapp.com",
  projectId: "tugaspbp-d9f84",
  storageBucket: "tugaspbp-d9f84.firebasestorage.app",
  messagingSenderId: "414945777312",
  appId: "1:414945777312:web:0a42531f46c25b912e1bc5",
  measurementId: "G-JK7XZ2F96R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);


export default app;