const CACHE = "dn-shell-v2";
const SHELL = ["./", "index.html", "styles.css", "app.js", "config.js", "manifest.webmanifest",
  "fonts/inter-latin-wght-normal.woff2", "fonts/inter-latin-wght-italic.woff2", "icons/icon-192.png"];
const PAST_EDITION = /\/data\/archive\/\d{4}-\d{2}-\d{2}\.json$/;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // edizione del giorno e indice dell'archivio arrivano sempre dalla rete;
  // le edizioni passate e il resto dalla rete con copia di riserva offline
  if (url.pathname.includes("/data/") && !PAST_EDITION.test(url.pathname)) return;
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
