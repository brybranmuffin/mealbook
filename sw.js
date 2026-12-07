// Mealbook offline support.
// Pages: try the network first so updates show up straight away. With no
// signal (or after 3 seconds of waiting) the saved copy opens instead.
// Icons and the manifest: use the saved copy, refresh it in the background.
var CACHE = 'mealbook-v3';
var FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  var page = req.mode === 'navigate', key = page ? './' : req;
  e.respondWith(caches.open(CACHE).then(function (c) {
    var fresh = fetch(req).then(function (res) { if (res && res.ok) c.put(key, res.clone()); return res; });
    e.waitUntil(fresh.catch(function () {}));
    return c.match(key).then(function (hit) {
      if (!hit) return fresh;
      if (!page) return hit;
      var slow = new Promise(function (resolve) { setTimeout(function () { resolve(hit); }, 3000); });
      return Promise.race([fresh.catch(function () { return hit; }), slow]);
    });
  }));
});
