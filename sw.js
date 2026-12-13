/* Keeps the whole book on the iPad so it opens with no internet. Bump V after changing any file. */
var V = "soundbook-6";
var FILES = ["./", "index.html", "book.js", "manifest.webmanifest", "icon-180.png", "icon-512.png"]
  .concat(["cow", "pig", "sheep", "horse", "rooster", "duck", "goat", "frog", "dog", "cat", "bird", "bee", "lion", "elephant", "monkey", "owl", "wolf", "snowman", "boots", "wind", "penguin", "seal", "polarbear", "reindeer", "santa", "tree", "fire"].map(function (a) { return "sounds/" + a + ".mp3"; }));
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return k.indexOf("soundbook-") === 0 && k !== V ? caches.delete(k) : null; })); })
    .then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (hit) { return hit || fetch(e.request); }));
});
