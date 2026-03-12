import { initializeApp, FirebaseApp } from "firebase/app";
import { getAnalytics, Analytics } from "firebase/analytics";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCDHJzhZf6V_RlXdsEXc--vJ3fLb3_vpf4",
    authDomain: "engineeringhub-reminders.firebaseapp.com",
    databaseURL: "https://engineeringhub-reminders-default-rtdb.firebaseio.com",
    projectId: "engineeringhub-reminders",
    storageBucket: "engineeringhub-reminders.firebasestorage.app",
    messagingSenderId: "178239265850",
    appId: "1:178239265850:web:8caa5f9c8b9243b61fe903",
    measurementId: "G-CPCL7YQNGV"
};

// Initialize Firebase
const app: FirebaseApp = initializeApp(firebaseConfig);
const analytics: Analytics = getAnalytics(app);

export { app, analytics }; 