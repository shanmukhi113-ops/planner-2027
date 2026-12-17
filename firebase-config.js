// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCXZY1fvQCNapBFZhs-IFaNNGTCtCxSf6Y",
  authDomain: "planner-1d865.firebaseapp.com",
  projectId: "planner-1d865",
  storageBucket: "planner-1d865.firebasestorage.app",
  messagingSenderId: "132149526317",
  appId: "1:132149526317:web:9111dd6505d743ee9cdda4",
  measurementId: "G-54YDMMBFG6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
