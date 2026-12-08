/* HEER POWER RALLY - Progressive Web App service worker */
const CACHE_PREFIX = "heer-power-rally-";
const CACHE_NAME = `${CACHE_PREFIX}v1`;
const APP_SCOPE = new URL(self.registration.scope);
const APP_ENTRY = new URL("index.html", APP_SCOPE).toString();
const APP_ICONS = [
  new URL("images/app-icon-192.png", APP_SCOPE).toString(),
  new URL("images/app-icon-512.png", APP_SCOPE).toString()
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll([APP_ENTRY, ...APP_ICONS]))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin || !requestUrl.href.startsWith(APP_SCOPE.href)) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(APP_ENTRY, copy));
          }
          return response;
        })
        .catch(() => caches.match(APP_ENTRY))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.ok && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
