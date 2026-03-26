import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

// Configured via environment variables (.env file)
// NOTE: The measurementId is used by Firebase Analytics
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "dummy",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "dummy",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "dummy",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "dummy",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "dummy",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "dummy",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "dummy"
};

let app, auth, db, storage, analytics;

// Initialize Firebase (safeguard in case .env is missing)
try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
  
  // Initialize Analytics only if measurementId is provided
  if (firebaseConfig.measurementId && firebaseConfig.measurementId !== "dummy" && firebaseConfig.measurementId !== "COPY_YOUR_MEASUREMENT_ID_HERE") {
    analytics = getAnalytics(app);
  }
} catch (error) {
  console.error("Firebase initialization failed. Did you configure your .env file?", error);
}

export { auth, db, storage, analytics };
