import { initializeApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';
import { getAnalytics } from 'firebase/analytics';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyD1N_pBZpzc1_h_sBjSk9gGaOh3edtuVIU',
  authDomain: 'dancerank-e949b.firebaseapp.com',
  projectId: 'dancerank-e949b',
  storageBucket: 'dancerank-e949b.firebasestorage.app',
  messagingSenderId: '441089319628',
  appId: '1:441089319628:web:43652aa4b4d29693a65869',
  measurementId: 'G-5JFFBE81SZ',
};

// Initialize Firebase
const app: FirebaseApp = initializeApp(firebaseConfig);

// Initialize Analytics (initialized but not exported as it's used automatically)
getAnalytics(app);

// Initialize Firebase services
export const auth: Auth = getAuth(app);
export const db: Firestore = getFirestore(app);
export const storage: FirebaseStorage = getStorage(app);

export default app;
