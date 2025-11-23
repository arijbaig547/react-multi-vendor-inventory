import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAke96L2JwW8LFLZlzhL7J1ZpW_XUo1KTc",
  authDomain: "react-multi-vendor-inventory.firebaseapp.com",
  projectId: "react-multi-vendor-inventory",
  storageBucket: "react-multi-vendor-inventory.firebasestorage.app",
  messagingSenderId: "394150768286",
  appId: "1:394150768286:web:4340d98ccc8cb12a6d158f"
};

const app = initializeApp(firebaseConfig);
export const auth=getAuth(app)
export const db=getFirestore(app)
export const storage=getStorage(app)