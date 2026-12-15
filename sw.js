const CACHE_NAME = "fangcun-between-v2";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-512-maskable.png",
  "./apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS.map((asset) => new Request(asset, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith("fangcun-between-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isNavigation = request.mode === "navigate";
  const isCoreAsset = CORE_ASSETS.some(
    (asset) => new URL(asset, self.location.href).href === url.href
  );

  // 应用外壳缓存优先、后台更新：弱网时不再卡在等待网络的空白页
  if (isNavigation || isCoreAsset) {
    const cacheKey = isNavigation ? "./index.html" : request;
    const network = (async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          try {
            await cache.put(cacheKey, response.clone());
          } catch {}
        }
        return response;
      } catch {
        return null;
      }
    })();
    event.waitUntil(network);
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(cacheKey)
        || (isNavigation ? await cache.match("./") : undefined);
      if (cached) return cached;
      const response = await network;
      if (response) return response;
      return isNavigation ? (await cache.match("./index.html") || Response.error()) : Response.error();
    })());
    return;
  }

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME)
            .then((cache) => cache.put(request, copy))
            .catch(() => {});
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        return cached || Response.error();
      })
  );
});
