const CACHE = 'assist-202612171023';
const FILES = ["./", "index.html", "local-api.js", "phone-connect.js", "phone-label.js", "phone-lists.js", "phone-mail.js", "phone-mm.js", "phone-ocr-web.js", "phone-people.js", "phone-profile.js", "phone-shim.js", "phone-so-web.js", "phone-surgeonline.js", "phone-text.js", "phone-web.js", "routes-billing.js", "routes-lists.js", "routes-misc.js", "seed/assist.db", "seed/mbs-items.json", "seed/ms-client.json", "seed/settings.json", "seed/surgeons.json", "static/app.css", "static/app.js", "static/icon-192.png", "static/icon-512.png", "static/manifest.webmanifest", "vendor/jspdf.umd.min.js", "vendor/pdf.min.js", "vendor/pdf.worker.min.js", "vendor/sql-wasm.js", "vendor/sql-wasm.wasm", "vendor/tesseract/eng.traineddata.gz", "vendor/tesseract/tesseract-core-lstm.wasm.js", "vendor/tesseract/tesseract-core-simd-lstm.wasm.js", "vendor/tesseract/tesseract.min.js", "vendor/tesseract/worker.min.js"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin || r.url.indexOf('/test/') > 0) return;
  const kept = () => caches.match(r, { ignoreSearch: true }).then((m) => m || (r.mode === 'navigate' ? caches.match('./') : Response.error()));
  const slow = new Promise((res) => setTimeout(res, 6000, null));
  e.respondWith(Promise.race([fetch(r).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(r, copy)); }
    return res;
  }).catch(() => null), slow]).then((res) => res || kept()));
});
