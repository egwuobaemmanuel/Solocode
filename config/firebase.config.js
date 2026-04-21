// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD8luZJS7GmlBTjElg9nvYzCWgt6yolOzY",
  authDomain: "codeacademia-c37ee.firebaseapp.com",
  projectId: "codeacademia-c37ee",
  storageBucket: "codeacademia-c37ee.firebasestorage.app",
  messagingSenderId: "769996317420",
  appId: "1:769996317420:web:8b27d227972624f99ebbc9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {db}