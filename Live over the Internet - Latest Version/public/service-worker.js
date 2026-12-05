const CACHE_NAME = "tarbiyah-shell-v249-r5-quote-ink";

const CORE = [
  "/",
  "/index.html",
  "/assets/css/tarbiyah.css",
  "/assets/css/products.css",
  "/assets/css/quran-workspace.css",
  "/assets/css/settings.css",
  "/assets/css/explore.css",
  "/assets/css/atmosphere.css",
  "/assets/css/daily-prayers.css",
  "/assets/css/navbar.css?v=r2",
  "/assets/js/head-assets.js",
  "/assets/js/core-ui.js",
  "/assets/js/quran-workspace-runtime.js",
  "/assets/js/recitation-runtime.js",
  "/assets/js/settings-runtime.js",
  "/assets/js/clock-runtime.js",
  "/assets/js/weather-focus-runtime.js",
  "/assets/js/completion-mawdudi-runtime.js",
  "/assets/js/scholar-runtime.js",
  "/assets/js/sticky-app-runtime.js",
  "/assets/js/explore-runtime.js",
  "/assets/js/quick-jump-runtime.js",
  "/assets/js/mobile-navigation.js",
  "/assets/js/navigation-panels-runtime.js",
  "/assets/js/viewport-safety.js",
  "/assets/js/modal-system.js",
  "/assets/js/daily-prayers.js",
  "/manifest.webmanifest",
  "/icons/tarbiyah-user-icon-16-v3.png",
  "/icons/tarbiyah-user-icon-32-v3.png",
  "/icons/tarbiyah-user-icon-48-v3.png",
  "/icons/tarbiyah-user-icon-v3.ico",
  "/icons/tarbiyah-user-icon-180-v3.png",
  "/icons/tarbiyah-user-icon-192-v3.png",
  "/icons/tarbiyah-user-icon-256-v3.png",
  "/icons/vigil-mark.svg",
  "/icons/vigil-mark-256.png",
  "/icons/tarbiyah-user-icon-512-v3.png",
  "/icons/tarbiyah-user-icon-maskable-512-v3.png",
  "/assets/images/daily-prayers/fajr.png",
  "/assets/images/daily-prayers/morning.png",
  "/assets/images/daily-prayers/tahajjud.png",
  "/assets/images/daily-prayers/zuhr.png",
  "/assets/images/daily-prayers/asr.png",
  "/assets/images/daily-prayers/maghrib.png",
  "/assets/images/daily-prayers/isha.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("tarbiyah-shell-") && key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/private/")) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response?.ok) {
            caches.open(CACHE_NAME).then((cache) => cache.put("/index.html", response.clone()));
          }
          return response;
        })
        .catch(() => caches.match("/index.html")),
    );
    return;
  }

  if (!CORE.includes(url.pathname)) return;

  event.respondWith(
    caches.match(request).then(
      (hit) =>
        hit ||
        fetch(request).then((response) => {
          if (response?.ok) {
            caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone()));
          }
          return response;
        }),
    ),
  );
});
