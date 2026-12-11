// Drox móvil — funciona sin internet una vez abierto por HTTPS
const C = "drox-movil-b8e0c3f82650";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png"];
// cache: "reload" pide los archivos al servidor y no a la memoria del navegador (GitHub Pages la guarda 10 minutos)
self.addEventListener("install", (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("drox-movil-") && k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => { if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return; e.respondWith(caches.open(C).then((c) => c.match(e.request, { ignoreSearch: true })).then((m) => m || fetch(e.request))); });
