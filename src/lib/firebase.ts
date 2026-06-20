import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBjpZ6pZWhO43can242uofjGhdKrmQp4KU",
  authDomain: "crud-svelte-firebase.firebaseapp.com",
  projectId: "crud-svelte-firebase",
  storageBucket: "crud-svelte-firebase.firebasestorage.app",
  messagingSenderId: "626447081448",
  appId: "1:626447081448:web:637ba8f590265e35484e5d"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
