import { initializeApp, getApps } from "firebase/app"
import { getFirestore } from "firebase/firestore"
import { getAuth } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyCXyB0loc7FOJAMRQcaKUrQQKOMF-uh4QI",
  authDomain: "calculator-457311.firebaseapp.com",
  projectId: "calculator-457311",
  storageBucket: "calculator-457311.firebasestorage.app",
  messagingSenderId: "216973847867",
  appId: "1:216973847867:web:1233307136654ee85f9b1e"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
const db = getFirestore(app)
const auth = getAuth(app)

export { app, db, auth }
