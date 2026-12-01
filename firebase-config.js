import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBljTIFVZb1Gj_WtYIFuiwqnMXQBCf_VOU",
  authDomain: "nexusweb-auth-413ea.firebaseapp.com",
  projectId: "nexusweb-auth-413ea",
  storageBucket: "nexusweb-auth-413ea.firebasestorage.app",
  messagingSenderId: "774209947941",
  appId: "1:774209947941:web:20ec1e87f1794cf3e432cc",
  measurementId: "G-7DHRD34TFT"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
