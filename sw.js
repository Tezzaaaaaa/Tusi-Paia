/* Tusi Paia service worker — caches the shell and the Bible text for offline reading. */
const CACHE = "tusi-paia-v48";
const CORE = [
  "./",
  "./bible.html",
  "./index.html",
  "./landing.html",
  "./history.html",
  "./assets/tusi-paia.css",
  "./assets/site-header.js",
  "./assets/home.js",
  "./assets/reader.js",
  "./assets/fale-wallpaper.js",
  "./assets/siapo.js",
  "./assets/brand/teuila-cross-primary.png",
  "./assets/brand/teuila-cross-full-colour.png",
  "./assets/brand/teuila-cross-black.png",
  "./assets/brand/teuila-cross-mono.png",
  "./assets/home/scroll.webp",
  "./assets/home/bible.webp",
  "./assets/wallpaper/photo.webp",
  "./assets/wallpaper/sky.jpg",
  "./assets/wallpaper/mask.png",
  "./assets/wallpaper/solid.png",
  "./assets/wallpaper/pola.webp",
  "./assets/wallpaper/story.webp",
  "./assets/wallpaper/nets.webp",
  "./assets/siapo/siapo-sprite.webp",
  "./manifest.json",
  "./bible-kjv.json",
  "./bible-samoan.json",
  "./assets/fonts/advent-sans-latin-400.woff2",
  "./assets/fonts/advent-sans-latin-ext-400.woff2",
  "./assets/fonts/advent-sans-latin-600.woff2",
  "./assets/fonts/advent-sans-latin-ext-600.woff2",
  "./assets/fonts/advent-sans-latin-700.woff2",
  "./assets/fonts/advent-sans-latin-ext-700.woff2",
  "./assets/fonts/cormorant-sc-latin-400-normal.woff2",
  "./assets/fonts/cormorant-sc-latin-ext-400-normal.woff2",
  "./assets/fonts/cormorant-sc-latin-600-normal.woff2",
  "./assets/fonts/cormorant-sc-latin-ext-600-normal.woff2",
  "./assets/fonts/cormorant-sc-latin-700-normal.woff2",
  "./assets/fonts/cormorant-sc-latin-ext-700-normal.woff2",
  "./assets/fonts/source-serif-4-latin.woff2",
  "./assets/fonts/source-serif-4-latin-ext.woff2",
  "./assets/fonts/source-serif-4-latin-italic.woff2",
  "./assets/fonts/source-serif-4-latin-ext-italic.woff2",
  "./assets/favicon.ico",
  "./assets/favicon-32.png",
  "./assets/favicon-64.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-512.png",
  "./assets/apple-touch-180.png",
  "./assets/social-card.png",
  "./assets/icons/lucide-sprite.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("tusi-paia-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) {
        // Refresh in the background so updates land on the next visit.
        fetch(req).then((res) => {
          if (res && res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone()));
        }).catch(() => {});
        return hit;
      }
      return fetch(req)
        .then((res) => {
          if (res && res.ok && new URL(req.url).origin === location.origin) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match("./bible.html"));
    })
  );
});
