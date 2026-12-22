import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
    apiKey: "AIzaSyBHrBknoLYhwKRrs3xCXq3HORMNgRAI4P8",
    authDomain: "qwerty-b20ab.firebaseapp.com",
    projectId: "qwerty-b20ab",
    storageBucket: "qwerty-b20ab.firebasestorage.app",
    messagingSenderId: "145539216557",
    appId: "1:145539216557:web:a8afdd2f6d0fbb3da1c224",
    measurementId: "G-4QXCCK66YC"
};

const app = initializeApp(firebaseConfig);
const firestore = getFirestore(app);
const auth = getAuth(app);

export { app, firestore, auth };