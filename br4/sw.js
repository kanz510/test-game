const CACHE_NAME = "br4-mobile-v1";

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("br4-mobile-") && k !== CACHE_NAME)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function isCacheableAsset(urlPath) {
  return (
    urlPath.endsWith(".glb") ||
    urlPath.endsWith(".mp3") ||
    urlPath.endsWith(".wav") ||
    urlPath.endsWith(".svg") ||
    urlPath.includes("/assets/movesets_lite/") ||
    /\/assets\/index-[^/]+\.(js|css)$/.test(urlPath)
  );
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (
    req.mode === "navigate" ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith("/manifest.json") ||
    url.pathname.endsWith("/manifest.webmanifest")
  ) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            void caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || Response.error())),
    );
    return;
  }

  if (isCacheableAsset(url.pathname)) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req).then(
          (cached) =>
            cached ||
            fetch(req).then((res) => {
              if (res.ok) {
                void cache.put(req, res.clone());
              }
              return res;
            }),
        ),
      ),
    );
  }
});
