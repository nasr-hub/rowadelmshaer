// Service worker: lets Android offer "Install app" and receives push notifications (Firebase Cloud Messaging).
// It caches nothing — the app always loads fresh.
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: 'AIzaSyA1O9AkZaarEijxNvkg0sBLYmTFiFY2OYY', authDomain: 'rowad-quotes.firebaseapp.com', projectId: 'rowad-quotes',
  storageBucket: 'rowad-quotes.firebasestorage.app', messagingSenderId: '1053877560417', appId: '1:1053877560417:web:43df28d8804257db6a3620'
});
firebase.messaging();   // shows the notification part of every push by itself
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* network only */ });
// tapping a notification is handled by Firebase itself: it opens webpush.fcm_options.link (sent by the server)
