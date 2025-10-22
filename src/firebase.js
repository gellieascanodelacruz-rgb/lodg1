
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import firebase from "firebase/compat/app";

const firebaseConfig = {
  apiKey: "AIzaSyCgfuFiHQ1y_koKbquR6bE2yQDYLhz8fa0",
  authDomain: "lodgr1.firebaseapp.com",
  projectId: "lodgr1",
  storageBucket: "lodgr1.firebasestorage.app",
  messagingSenderId: "138715685429",
  appId: "1:138715685429:web:060481e20c56d5ed6d477c",
  measurementId: "G-9ZH8B43R8D"
};


export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
