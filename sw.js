/* Tusi Paia service worker — caches the shell and the Bible text for offline reading. */
const CACHE = "tusi-paia-v43";
const CORE = [
  "./",
  "./bible.html",
  "./index.html",
  "./landing.html",
  "./history.html",
  "./design-board.html",
  "./style-sheet.html",
  "./assets/shadcnspace-ui.css",
  "./assets/home.css",
  "./assets/site-header.css",
  "./assets/page-polish.css",
  "./assets/identity.css",
  "./assets/site-header.js",
  "./assets/home.js",
  "./assets/reader.js",
  "./assets/reader.css",
  "./assets/brand/tusi-paia-official-logo.png",
  "./assets/brand/tusi-paia-logo-linen.png",
  "./assets/motifs/a01-rosette.svg",
  "./assets/motifs/a03-frond-column.svg",
  "./assets/motifs/a10-lattice-column.svg",
  "./assets/motifs/a14-fale-arch.svg",
  "./assets/motifs/a22-starburst-panel.svg",
  "./assets/motifs/b19-triangle-band.svg",
  "./assets/motifs/b20-woven-lattice.svg",
  "./assets/motifs/starburst-linen.png",
  "./assets/history.css",
  "./assets/home/lagoon.webp",
  "./assets/home/scroll.webp",
  "./assets/home/bible.webp",
  "./assets/home/fale.webp",
  "./manifest.json",
  "./bible-kjv.json",
  "./bible-samoan.json",
  "./assets/fonts/fonts.css",
  "./assets/fonts/tp-display-latin-400-normal.woff2",
  "./assets/fonts/tp-display-latin-ext-400-normal.woff2",
  "./assets/fonts/tp-display-latin-600-normal.woff2",
  "./assets/fonts/tp-display-latin-ext-600-normal.woff2",
  "./assets/fonts/tp-display-latin-700-normal.woff2",
  "./assets/fonts/tp-display-latin-ext-700-normal.woff2",
  "./assets/fonts/tp-display-latin-400-italic.woff2",
  "./assets/fonts/tp-display-latin-ext-400-italic.woff2",
  "./assets/fonts/tp-display-latin-600-italic.woff2",
  "./assets/fonts/tp-display-latin-ext-600-italic.woff2",
  "./assets/fonts/tp-revival-latin-400-normal.woff2",
  "./assets/fonts/tp-revival-latin-ext-400-normal.woff2",
  "./assets/fonts/tp-revival-latin-600-normal.woff2",
  "./assets/fonts/tp-revival-latin-ext-600-normal.woff2",
  "./assets/fonts/tp-revival-latin-700-normal.woff2",
  "./assets/fonts/tp-revival-latin-ext-700-normal.woff2",
  "./assets/fonts/tp-revival-latin-400-italic.woff2",
  "./assets/fonts/tp-revival-latin-ext-400-italic.woff2",
  "./assets/fonts/tp-label-latin-400-normal.woff2",
  "./assets/fonts/tp-label-latin-ext-400-normal.woff2",
  "./assets/fonts/tp-label-latin-600-normal.woff2",
  "./assets/fonts/tp-label-latin-ext-600-normal.woff2",
  "./assets/fonts/tp-label-okina-400.woff2",
  "./assets/fonts/eb-garamond-latin-400-normal.woff2",
  "./assets/fonts/eb-garamond-latin-ext-400-normal.woff2",
  "./assets/fonts/eb-garamond-latin-400-italic.woff2",
  "./assets/fonts/eb-garamond-latin-ext-400-italic.woff2",
  "./assets/fonts/eb-garamond-latin-500-normal.woff2",
  "./assets/fonts/eb-garamond-latin-ext-500-normal.woff2",
  "./assets/fonts/eb-garamond-latin-500-italic.woff2",
  "./assets/fonts/eb-garamond-latin-ext-500-italic.woff2",
  "./assets/fonts/eb-garamond-latin-700-normal.woff2",
  "./assets/fonts/eb-garamond-latin-ext-700-normal.woff2",
  "./assets/fonts/eb-garamond-latin-700-italic.woff2",
  "./assets/fonts/eb-garamond-latin-ext-700-italic.woff2",
  "./assets/tagline-word-light-life-linen.png",
  "./assets/tagline-word-light-life-ink.png",
  "./assets/tagline-samoan-bible-ink.png",
  "./assets/tagline-gagana-samoa-linen.png",
  "./assets/type-specimen.png",
  "./assets/favicon.ico",
  "./assets/favicon-32.png",
  "./assets/favicon-64.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-512.png",
  "./assets/apple-touch-180.png",
  "./assets/app-icon-light-512.png",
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
