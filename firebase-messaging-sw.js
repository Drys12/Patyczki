// RC2: FCM tylko, bez cache i bez kluczy prywatnych.
importScripts("https://www.gstatic.com/firebasejs/13.5.0/firebase-app-compat.js", "https://www.gstatic.com/firebasejs/13.5.0/firebase-messaging-compat.js");
firebase.initializeApp({"apiKey":"AIzaSyAoEZCadvL-0tLd5d3IppKA20icG4CIY-Y","authDomain":"patyczki-339b4.firebaseapp.com","projectId":"patyczki-339b4","storageBucket":"patyczki-339b4.firebasestorage.app","messagingSenderId":"409470780500","appId":"1:409470780500:web:308f0b436b98c1582159c1"});
firebase.messaging();
