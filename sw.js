// App: red primero (para recibir actualizaciones) pero como mucho 2,5 s; sin cobertura abre desde la caché.
// Audio: caché primero (los archivos no cambian); se guarda al escucharlo o con «Descargar todo el audio».
const C = "ielts-app-v8", A = "ielts-audio-v1";
const F = ["./", "index.html", "app.js", "data.js", "manifest.json", "icon.png", "icon-180.png", "audio/index.json", "version.json"];
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => Promise.all(F.map(u => fetch(u, { cache: "reload" }).then(r => c.put(u, r)).catch(() => {})))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C && x !== A).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || !req.url.startsWith(self.location.origin)) return;
  if (/\/audio\/[^/]+\.mp3$/.test(new URL(req.url).pathname)) {
    e.respondWith(caches.open(A).then(async c => (await c.match(req, { ignoreSearch: true })) || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r })));
    return;
  }
  e.respondWith((async () => {
    const cache = await caches.open(C);
    const net = fetch(req, { cache: "no-cache" }).then(res => { if (res.ok) cache.put(req, res.clone()); return res });
    e.waitUntil(net.catch(() => {}));
    const cached = await cache.match(req, { ignoreSearch: true }) || (req.mode === "navigate" ? await cache.match("index.html") : undefined);
    if (!cached) return net.catch(() => cache.match("index.html"));
    return Promise.race([net.catch(() => cached), new Promise(r => setTimeout(() => r(cached), 2500))]);
  })());
});
