import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDWVahPc3D0leo80IEr6pfX6AOPG3In_s4",
    authDomain: "prescripto-587dc.firebaseapp.com",
    projectId: "prescripto-587dc",
    storageBucket: "prescripto-587dc.firebasestorage.app",
    messagingSenderId: "874636047137",
    appId: "1:874636047137:web:9e74d749c85e2a7b1d8460",
    measurementId: "G-XQBZHWN3EG"
  };

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);