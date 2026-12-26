/* Animal Genetics and Breeding Studio offline support. */
var BUILD_HASH = "9a6cc294ff9d9b04a8591bec7e41bb8500f3688ec4ef7dfd2f597dd5421624e8";
var CACHE_PREFIX = "vgen:" + self.registration.scope + ":";
var CACHE_NAME = CACHE_PREFIX + BUILD_HASH;
var SCOPE_URL = new URL(self.registration.scope);
var APP_INDEX = new URL("index.html", self.registration.scope);
var VERSION_URL = new URL("version.json", self.registration.scope);

var PRECACHE = [
  "./",
  "index.html",
  "manifest.json",
  "assets/fonts/Kalam-Regular.ttf",

  "assets/css/tokens.css",
  "assets/css/main.css",
  "assets/css/sections.css",
  "assets/css/deep-guide.css",
  "assets/css/events.css",
  "assets/css/animations.css",
  "assets/css/simulations.css",

  "data/data-syllabus.JS",
  "data/data-theory-unit1.JS",
  "data/data-theory-unit2.JS",
  "data/data-theory-unit3.JS",
  "data/data-practical.JS",
  "data/data-why.JS",
  "data/data-qa.JS",
  "data/data-quiz.JS",
  "data/data-rapid-revision.js",
  "data/events-data.js",
  "data/data-sims-unit1.js",
  "data/data-sims-unit2.js",
  "data/data-sims-unit3.js",
  "data/data-sims-practical.js",
  "data/lab-guides.js",

  "js/store.js",
  "js/quiz.js",
  "js/dashboard.js",
  "js/glossary.js",
  "js/search.js",
  "js/deep-guide.js",
  "js/events.js",
  "js/sync.js",
  "js/simulations.js",
  "js/simulations-3d.js",
  "js/simulations-unit1.js",
  "js/simulations-unit2.js",
  "js/simulations-unit3.js",
  "js/formulas.js",
  "js/app.js",

  "images/icon-192.png",
  "images/icon-512.png",
  "images/icon-maskable-512.png",

  "revision/pdf/AGB-Unit1-Biostatistics-LARGE.pdf",
  "revision/pdf/AGB-Unit2-Genetics-LARGE.pdf",
  "revision/pdf/AGB-Unit3-Breeding-LARGE.pdf"
];

function versionedUrl(url) {
  var versioned = new URL(url, self.registration.scope);
  versioned.searchParams.set("v", BUILD_HASH);
  return versioned.href;
}

self.addEventListener("install", function (event) {
  event.waitUntil((async function () {
    var requestedHash = new URL(self.location.href).searchParams.get("v");
    if (requestedHash && requestedHash !== BUILD_HASH) {
      throw new Error("Service worker response does not match the requested build");
    }
    try {
      var cache = await caches.open(CACHE_NAME);
      // One missing optional asset should not prevent the worker from installing.
      await Promise.allSettled(PRECACHE.map(function (path) {
        return cache.add(new Request(versionedUrl(path), { cache: "no-store" }));
      }));
    } finally {
      await self.skipWaiting();
    }
  })());
});

self.addEventListener("activate", function (event) {
  event.waitUntil((async function () {
    try {
      var keys = await caches.keys();
      await Promise.all(keys.filter(function (key) {
        return (key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME) ||
          /^vgen-v\d+-(?:shell|img)$/.test(key);
      }).map(function (key) {
        return caches.delete(key);
      }));
    } finally {
      await self.clients.claim();
    }
  })());
});

async function offlineResponse(req, url, response) {
  try {
    var cache = await caches.open(CACHE_NAME);
    var hit = await cache.match(req);
    if (hit) return hit;

    // Precached files use the build's query string. Only fall back for unversioned URLs.
    if (!url.search) {
      hit = await cache.match(versionedUrl(url));
      if (hit) return hit;
    }
    if (url.pathname === APP_INDEX.pathname || url.pathname === SCOPE_URL.pathname) {
      hit = await cache.match(versionedUrl(APP_INDEX));
      if (hit) return hit;
    }
  } catch (error) {
    // Storage may be unavailable, so let the browser handle the network failure.
  }
  return response;
}

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;

  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  var network = fetch(req, { cache: "no-store" });
  if (url.pathname === VERSION_URL.pathname || url.searchParams.has("update_check")) {
    event.respondWith(network);
    return;
  }

  event.waitUntil(network.then(async function (response) {
    if (response.status !== 200) return;
    var copy = response.clone();
    var cache = await caches.open(CACHE_NAME);
    await cache.put(req, copy);
  }).catch(function () { /* network and storage failures are handled separately */ }));

  event.respondWith(network.then(function (response) {
    return response.status < 500 ? response : offlineResponse(req, url, response);
  }, function () {
    return offlineResponse(req, url, Response.error());
  }));
});
