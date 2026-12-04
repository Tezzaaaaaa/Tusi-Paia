/* Tusi Paia service worker — caches the shell and the Bible text for offline reading. */
const CACHE = "tusi-paia-v11";
const CORE = [
  "./bible.html",
  "./index.html",
  "./landing.html",
  "./manifest.json",
  "./bible-kjv.json",
  "./bible-samoan.json",
  "./assets/fonts/fonts.css",
  "./assets/fonts/fraunces-latin-600-normal.woff2",
  "./assets/fonts/fraunces-latin-400-normal.woff2",
  "./assets/fonts/lora-latin-400-normal.woff2",
  "./assets/fonts/lora-latin-ext-400-normal.woff2",
  "./assets/fonts/dm-sans-latin-500-normal.woff2",
  "./assets/tusi-paia-mark.svg",
  "./assets/logo.svg",
  "./assets/logo-horizontal.svg",
  "./assets/favicon.svg",
  "./assets/favicon.ico",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/apple-touch-180.png",
  "./assets/social-card.png",
  "./assets/motifs/siao-band-tile.svg",
  "./assets/motifs/siao-rule.svg",
  "./assets/motifs/siao-rosette.svg",
  "./assets/motifs/siao-pinwheel-paper.svg",
  "./assets/motifs/siao-zigzag-paper.svg",
  "./assets/motifs/siao-grid.svg",
  "./assets/motifs/siao-grid-paper.svg",
  "./assets/motifs/siao-pinwheel.svg",
  "./assets/motifs/siao-zigzag.svg",
  "./assets/shadcnspace-ui.css",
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
