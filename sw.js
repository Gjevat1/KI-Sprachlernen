const CACHE = "sprachprofi-V013";
const FILES = ["./","index.html","grammatik-verben.html","grammatik-ueben.html","verben.js","grammatik.css","i18n.js","start.js","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("sprachprofi-") && n !== CACHE).map(n => caches.delete(n))))));
// zuerst Netz (Updates kommen an), ohne Internet aus dem Speicher
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
