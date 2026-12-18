// 離線用：把網站本身存起來。作品檔不在這裡，它們存在瀏覽器的 IndexedDB。
const CACHE = "follow-1.5.1"; // 和 index.html 的 VERSION 一致
const FILES = ["./", "index.html", "stitches.html", "manifest.webmanifest", "theme.css", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// 先拿網路上的新版，沒網路時用存起來的。
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
