// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAGQOeVIQTHYgFJ4RVsZWcGLcl2GLiFsR4",
  authDomain: "curso-fb-d3e97.firebaseapp.com",
  projectId: "curso-fb-d3e97",
  storageBucket: "curso-fb-d3e97.firebasestorage.app",
  messagingSenderId: "195570518052",
  appId: "1:195570518052:web:c4c11cea27d7c1d6bd70b1",
  measurementId: "G-1P5G21BMKJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app);