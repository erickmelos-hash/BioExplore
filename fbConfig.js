import { initializeApp } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-database.js";

  const firebaseConfig = {
    apiKey: "AIzaSyD5G0G_V0-bLZ67fVH9oMshqgEJZv_w8-w",
    authDomain: "bioexplore-5b739.firebaseapp.com",
    databaseURL: "https://bioexplore-5b739-default-rtdb.firebaseio.com",

    projectId: "bioexplore-5b739",
    storageBucket: "bioexplore-5b739.firebasestorage.app",
    messagingSenderId: "186941495780",
    appId: "1:186941495780:web:bee0d1e5a4c82568ea0ff1"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const database = getDatabase(app);

  export { database };