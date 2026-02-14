/**
 * ChronicleMap - Firebase Configuration (compat SDK)
 * Works with firebase-app-compat, firebase-auth-compat, firebase-firestore-compat, firebase-storage-compat
 */
const firebaseConfig = {
  apiKey: "AIzaSyB96anMGI8F6Xv3a_dXJE4UDFNs-liNJJg",
  authDomain: "chroniclemap-cdff4.firebaseapp.com",
  databaseURL: "https://chroniclemap-cdff4-default-rtdb.firebaseio.com",
  projectId: "chroniclemap-cdff4",
  storageBucket: "chroniclemap-cdff4.firebasestorage.app",
  messagingSenderId: "242777714853",
  appId: "1:242777714853:web:5c7d29b89ccb9533c35d4c",
  measurementId: "G-2HRWMGT67B"
};

if (typeof firebase !== 'undefined' && !firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}