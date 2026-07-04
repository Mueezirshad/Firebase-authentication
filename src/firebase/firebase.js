// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA-dciVCjaEPVkPPOyn1d8ObDf0_sW9acE",
  authDomain: "fir-auth-883b2.firebaseapp.com",
  projectId: "fir-auth-883b2",
  storageBucket: "fir-auth-883b2.firebasestorage.app",
  messagingSenderId: "437098730704",
  appId: "1:437098730704:web:e3b24490ce7f8befcefad5",
  measurementId: "G-KBNC0B3LE4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)

export {
  app,
  auth

}