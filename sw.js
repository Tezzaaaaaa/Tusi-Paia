/* Tusi Paia service worker — caches the shell and the Bible text for offline reading. */
const CACHE = "tusi-paia-v28";
const CORE = [
  "./bible.html",
  "./index.html",
  "./landing.html",
  "./history.html",
  "./assets/shadcnspace-ui.css",
  "./assets/home.css",
  "./assets/site-header.css",
  "./assets/page-polish.css",
  "./assets/site-header.js",
  "./assets/hero-samoa.jpg",
  "./manifest.json",
  "./bible-kjv.json",
  "./bible-samoan.json",
  "./assets/fonts/fonts.css",
  "./assets/fonts/fraunces-latin-600-normal.woff2",
  "./assets/fonts/fraunces-latin-ext-600-normal.woff2",
  "./assets/fonts/fraunces-latin-600-italic.woff2",
  "./assets/fonts/fraunces-latin-ext-600-italic.woff2",
  "./assets/fonts/fraunces-latin-400-normal.woff2",
  "./assets/fonts/fraunces-latin-700-normal.woff2",
  "./assets/fonts/fraunces-latin-ext-700-normal.woff2",
  "./assets/fonts/lora-latin-400-normal.woff2",
  "./assets/fonts/lora-latin-ext-400-normal.woff2",
  "./assets/fonts/lora-latin-400-italic.woff2",
  "./assets/fonts/lora-latin-ext-400-italic.woff2",
  "./assets/fonts/space-mono-latin-400-normal.woff2",
  "./assets/fonts/space-mono-latin-ext-400-normal.woff2",
  "./assets/fonts/okina-fraunces-600.woff2",
  "./assets/fonts/okina-fraunces-700.woff2",
  "./assets/fonts/okina-fraunces-600-italic.woff2",
  "./assets/fonts/okina-fraunces-700-italic.woff2",
  "./assets/fonts/okina-space-mono-400.woff2",
  "./assets/mark-ink.png",
  "./assets/mark-linen.png",
  "./assets/wordmark-ink.png",
  "./assets/wordmark-linen.png",
  "./assets/tagline-word-light-life-linen.png",
  "./assets/tagline-word-light-life-ink.png",
  "./assets/tagline-samoan-bible-ink.png",
  "./assets/lockup-vertical-ink.png",
  "./assets/lockup-vertical-linen.png",
  "./assets/lockup-horizontal-ink.png",
  "./assets/lockup-horizontal-linen.png",
  "./assets/favicon.svg",
  "./assets/favicon.ico",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/apple-touch-180.png",
  "./assets/social-card.png",
  "./assets/motifs/band-triangles.png",
  "./assets/motifs/band-triangles-linen.png",
  "./assets/motifs/compass-rosette.png",
  "./assets/motifs/compass-rosette-linen.png",
  "./assets/motifs/fern-linen.png",
  "./assets/motifs/chevron.png",
  "./assets/motifs/weave.png",
  "./assets/motifs/weave-linen.png",
  "./assets/motifs/starburst-linen.png",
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
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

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
