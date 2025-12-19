import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBb945LhnoRVik7Yhbr6YAP-n2BFY1XbNg",
  authDomain: "food-costing-calculator-62329.firebaseapp.com",
  projectId: "food-costing-calculator-62329",
  storageBucket: "food-costing-calculator-62329.firebasestorage.app",
  messagingSenderId: "1076390429410",
  appId: "1:1076390429410:web:cbdae58848ee1bd13494bb",
  measurementId: "G-WN15M54SS4"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firestore
export const db = getFirestore(app)

export default app

