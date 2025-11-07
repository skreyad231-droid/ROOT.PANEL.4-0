// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
apiKey: "AIzaSyDyFLYroTYBZoOCRAr3HI9URlP0C1nb9Z0",
  authDomain: "panel-9ce22.firebaseapp.com",
  databaseURL: "https://panel-9ce22-default-rtdb.firebaseio.com",
  projectId: "panel-9ce22",
  storageBucket: "panel-9ce22.firebasestorage.app",
  messagingSenderId: "882571728143",
  appId: "1:882571728143:web:42e34f071c8faf881f9a7a",
  measurementId: "G-DBMV83BDFY" 
  
  
  
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };