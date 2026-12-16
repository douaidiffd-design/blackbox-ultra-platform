<<<<<<< HEAD
"use strict";

const CACHE_VERSION = "smart-ecu-v1.0.0";
const STATIC_CACHE = `static-${CACHE_VERSION}`;

const CORE_ASSETS = [
  "./",
  "./index.html",

  "./js/crypto.js",
  "./js/database.js",

  "./js/diagnostics.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== STATIC_CACHE)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // عدم تخزين طلبات غير GET أو طلبات الـ API أو المصادر الخارجية في الكاش
  if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api") || url.pathname.includes("diagnostics.js")) {
    return;
  }

  // للصفحات الرئيسية: محاولة الشبكة أولاً ثم العودة للكاش عند انقطاع الاتصال
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put("./index.html", copy));
          }
          return response;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  // للملفات الثابتة: خدمة من الكاش إن وُجدت وتحديثها بالخلفية
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cachedResponse);

      return cachedResponse || networkFetch;
    })
  );
});
=======
"use strict";

const CACHE_VERSION = "smart-ecu-v1.0.0";
const STATIC_CACHE = `static-${CACHE_VERSION}`;

const CORE_ASSETS = [
  "./",
  "./index.html",
 
 
  "./crypto.js",
  "./database.js",
 
  "./diagnostics.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== STATIC_CACHE)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // عدم تخزين طلبات غير GET أو طلبات الـ API أو المصادر الخارجية في الكاش
  if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/")) {
    return;
  }

  // للصفحات الرئيسية: محاولة الشبكة أولاً ثم العودة للكاش عند انقطاع الاتصال
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put("./index.html", copy));
          }
          return response;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  // للملفات الثابتة: خدمة من الكاش إن وُجدت وتحديثها بالخلفية
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cachedResponse);

      return cachedResponse || networkFetch;
    })
  );
});
>>>>>>> b9bf52e231cab5e34a1fcab55c10a2b779a81b21
