/* Offline support for Theo Bampoe Market.
   Network first: when online, people always get the newest version you pushed.
   When offline, the last version they opened still works.
   Bump VERSION whenever you change the list of files below. */
const VERSION = "tbm-2026.12.06";
const CORE = ["./", "index.html", "app.css?v=2026.12.06", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png",
  ...["config","catalog","app","trends","mock","owner","studio","main","videos"].map(n => `js/${n}.js?v=2026.12.06`)];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== "tbm-fonts").map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(hit => hit || (req.mode === "navigate" ? caches.match("index.html") : undefined))));
    return;
  }
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open("tbm-fonts").then(c => c.match(req).then(hit => {
      const net = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  }
  /* Everything else (the owner backend, Paystack, analytics) always goes to the network. */
});
