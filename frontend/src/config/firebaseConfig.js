import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBb945LhnoRVik7Yhbr6YAP-n2BFY1XbNg",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "food-costing-calculator-62329.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "food-costing-calculator-62329",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "food-costing-calculator-62329.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "1076390429410",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:1076390429410:web:cbdae58848ee1bd13494bb",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-WN15M54SS4"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firestore
export const db = getFirestore(app)

export default app

