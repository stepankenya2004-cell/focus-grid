const SCOPE = self.registration.scope;
const CACHE_PREFIX = "focus-grid:" + new URL(SCOPE).pathname + ":";
const CACHE_NAME = CACHE_PREFIX + "v2";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./storage.js",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png",
];

const ASSETS = new Set(PRECACHE_URLS.map((path) => new URL(path, SCOPE).href));
const INDEX = new URL("./index.html", SCOPE).href;

self.addEventListener("install", (event) => {
  const requests = [...ASSETS].map(
    (url) => new Request(url, { cache: "reload" }),
  );
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(requests)),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") event.waitUntil(self.skipWaiting());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const isEntry =
    request.mode === "navigate" &&
    (url.origin + url.pathname === SCOPE ||
      url.origin + url.pathname === INDEX);
  const key = isEntry ? INDEX : url.href;
  if (!ASSETS.has(key)) return;
  event.respondWith(
    caches
      .open(CACHE_NAME)
      .then(async (cache) => (await cache.match(key)) || fetch(request)),
  );
});
