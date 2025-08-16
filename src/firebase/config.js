// Config Firebase
import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, browserLocalPersistence, signOut } from "firebase/auth";
import { initializeFirestore, persistentLocalCache, memoryLocalCache } from "firebase/firestore";

export const firebaseConfig = {
  apiKey: "AIzaSyAsjMYndgto8apKjasCtD7Hsblw5f6DV8c",
  authDomain: "stock-pomco.firebaseapp.com",
  projectId: "stock-pomco",
  storageBucket: "stock-pomco.appspot.com",
  messagingSenderId: "414907870481",
  appId: "1:414907870481:web:44e87ec74ffb8ad86cb0b0",
  measurementId: "G-K1K1L47NG8"
};

const app = initializeApp(firebaseConfig);

// Firestore con caché persistente (fallback a memoria)
let db;
try {
  db = initializeFirestore(app, { localCache: persistentLocalCache() });
} catch (e) {
  db = initializeFirestore(app, { localCache: memoryLocalCache() });
}

const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence);

export { app, auth, db, signOut };
