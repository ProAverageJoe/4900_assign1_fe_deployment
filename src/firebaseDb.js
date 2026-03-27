import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

//REPLACE THE CODE BELOW WITH YOUR CONFIG FROM FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyCw1rrQJyK6L8gcXbh6GV38Q8-GZw-Pqwk",
  authDomain: "subscriptions-9b890.firebaseapp.com",
  projectId: "subscriptions-9b890",
  storageBucket: "subscriptions-9b890.firebasestorage.app",
  messagingSenderId: "178336043870",
  appId: "1:178336043870:web:389a044e3f637e1047b5cf"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export const auth = getAuth(app);
export default db;
