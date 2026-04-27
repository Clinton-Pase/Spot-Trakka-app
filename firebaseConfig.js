import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCboFD-5cf5b2lLuzPE9c0RyBSLk_icDsU",
  authDomain: "trakka-d53b5.firebaseapp.com",
  projectId: "trakka-d53b5",
  storageBucket: "trakka-d53b5.firebasestorage.app",
  messagingSenderId: "993430835922",
  appId: "1:993430835922:web:9580215f68f9436e5ed30b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);