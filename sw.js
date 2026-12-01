// Service worker: lets Android offer "Install app" and shows push notifications (Firebase Cloud Messaging).
// It caches nothing — the app always loads fresh.
// The notification is ALWAYS shown, even while the app is open on screen
// (iPhone requires that every push shows something).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* network only */ });

self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { notification: { body: e.data ? e.data.text() : '' } }; }
  var n = d.notification || {}, data = d.data || {};
  var link = (d.fcmOptions && d.fcmOptions.link) || (d.fcm_options && d.fcm_options.link) || n.click_action || data.link || self.registration.scope;
  e.waitUntil(self.registration.showNotification(n.title || 'رواد المشاعر', {
    body: n.body || '', icon: n.icon || 'icon-192.png?v=3', badge: n.badge || 'icon-192.png?v=3',
    dir: 'rtl', lang: 'ar', tag: n.tag || undefined, data: { link: link }
  }));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var link = (e.notification.data && e.notification.data.link) || self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) { if (list[i].url.indexOf(self.registration.scope) === 0 && 'focus' in list[i]) { return list[i].focus(); } }
    return self.clients.openWindow(link);
  }));
});
