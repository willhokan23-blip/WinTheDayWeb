// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyBT9PVGY3MqngaQ2qX8JlXJj8JYyItoZFA',
  authDomain: 'wintheday-4adcd.firebaseapp.com',
  projectId: 'wintheday-4adcd',
  storageBucket: 'wintheday-4adcd.firebasestorage.app',
  messagingSenderId: '314671190318',
  appId: '1:314671190318:web:16a74d5327b62fc2f7eabf',
  measurementId: 'G-7E66V1N9FW',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
