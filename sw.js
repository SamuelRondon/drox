// Drox móvil — funciona sin internet una vez abierto por HTTPS
const C = "drox-movil-1d6cdafc1d33";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => { if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return; e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((m) => m || fetch(e.request))); });
