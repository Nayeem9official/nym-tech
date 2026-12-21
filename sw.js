const CACHE_NAME = "nymtech-portfolio-v3";
const APP_SHELL = [
  "./",
  "./index.html",
  "./about.html",
  "./services.html",
  "./portfolio.html",
  "./pricing.html",
  "./process.html",
  "./contact.html",
  "./style.css",
  "./app.js",
  "./404.html",
  "./manifest.webmanifest",
  "./icons/logo.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

// Install: cache each asset individually so one missing file doesn't break install
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        APP_SHELL.map((url) => cache.add(new Request(url, { cache: "reload" })))
      )
    )
  );
  self.skipWaiting();
});

// Activate: remove old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: smart caching
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // External fonts (Google Fonts): stale-while-revalidate
  if (url.hostname.includes("https://googleapis.com") || url.hostname.includes("https://gstatic.com")) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const fetchPromise = fetch(request)
          .then((response) => {
            if (response && response.ok) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cached || Response.error());
        return cached || fetchPromise;
      })
    );
    return;
  }

  // Only handle GET + same-origin requests
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  // Navigation: network-first, fall back to cached page or index.html
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => {
          const cachedPage = await caches.match(request);
          if (cachedPage) return cachedPage;
          const cachedIndex = await caches.match("./index.html");
          if (cachedIndex) return cachedIndex;
          const fallback404 = await caches.match("./404.html");
          return fallback404 || Response.error();
        })
    );
    return;
  }

  // Assets: cache-first, then network with background cache update
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached || Response.error());
    })
  );
});
