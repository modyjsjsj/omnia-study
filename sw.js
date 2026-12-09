/* أمنية — service worker مؤقت بيشيل نفسه.
   الغرض منه بس إنه يمسح الكاش القديم ويلغي تسجيل نفسه،
   فأي حد عنده النسخة القديمة من التطبيق على المسار ده يتحول للينك الجديد. */

self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    try {
      var keys = await caches.keys();
      await Promise.all(keys.map(function (key) { return caches.delete(key); }));
    } catch (err) {}

    try {
      await self.registration.unregister();
    } catch (err) {}

    try {
      var windows = await self.clients.matchAll({ type: 'window' });
      windows.forEach(function (client) {
        client.navigate(client.url).catch(function () {});
      });
    } catch (err) {}
  })());
});

/* مفيش fetch handler: الطلبات بتروح للشبكة على طول. */
