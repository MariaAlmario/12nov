import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
const firebaseConfig = {
  apiKey: "AIzaSyAGeXgMIyBylv_FlXX-Zis-zeqn9duBrzM",
  authDomain: "nov-4ce32.firebaseapp.com",
  projectId: "nov-4ce32",
  storageBucket: "nov-4ce32.firebasestorage.app",
  messagingSenderId: "775068361959",
  appId: "1:775068361959:web:fc0b9876451250e5ef6e42"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };