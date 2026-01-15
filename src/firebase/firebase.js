import { initializeApp } from "firebase/app"
import { getAuth, GoogleAuthProvider } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyAYfHcZHQocKILERBo0UDcf17aitZ6y0xM",
  authDomain: "e-library-reader.firebaseapp.com",
  projectId: "e-library-reader",
  storageBucket: "e-library-reader.firebasestorage.app",
  messagingSenderId: "30040553172",
  appId: "1:30040553172:web:e461dd99a0a925e3de2d41",
  measurementId: "G-SGTB0K1CHF",
}

export const app = initializeApp(firebaseConfig)

export const auth = getAuth()
export const googleProvider = new GoogleAuthProvider()
export const db = getFirestore(app)
