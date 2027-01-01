/* LOR Caster offline cache: app shell + built-in track.
   Page loads are network-first so a fresh deploy shows up right away
   when online; the cached copy takes over offline (nature mode).
   Static assets are cache-first with a background refresh. */
var CACHE = "lor-caster-v3";
var CORE = [
  "./", "./index.html", "./manifest.webmanifest",
  "./lor-caster-logo-transparent.png", "./icon-192.png", "./icon-512.png",
  "./og-card.png", "./giggles-in-the-graveyard.mp3",
  "./innocence-pentad-intro-3s.mp4", "./innocence-pendulum-intro-3s.mp4"
];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); })
    .then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) { if (k !== CACHE) return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var isPage = e.request.mode === "navigate" ||
    /\/(index\.html)?(\?.*)?$/.test(new URL(e.request.url).pathname);
  if (isPage) {
    /* Network-first: newest deploy wins online, cache serves offline. */
    e.respondWith(
      fetch(e.request).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put("./index.html", copy); });
        }
        return res;
      }).catch(function () {
        return caches.match("./index.html", { ignoreSearch: true });
      })
    );
    return;
  }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(e.request).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
