/* Service Worker v61: App-Dateien offline, Google-Schriften nach dem ersten Laden zwischengespeichert.
   sw.js bleibt bewusst unversioniert (stabile Registrierungs-URL); die Version steckt in VERSION. */
const VERSION = "v61";
const APP_CACHE = "translit-app-" + VERSION;
const FONT_CACHE = "translit-fonts-1";
const APP_FILES = ["index_v61.html", "style_v61.css", "engine_v61.js", "core_v61.js", "worker_v61.js", "script_v61.js",
  "manifest_v61.webmanifest", "icons/icon-192_v61.png", "icons/icon-512_v61.png", "icons/icon-maskable-512_v61.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(APP_CACHE).then(async (c) => {
    await c.addAll(APP_FILES);
    await c.add("./").catch(() => {});
  }).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("translit-app-") && k !== APP_CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(FONT_CACHE).then(async (cache) => {
      const hit = await cache.match(req);
      const net = fetch(req).then((res) => { if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin === self.location.origin) {
    e.respondWith(caches.open(APP_CACHE).then(async (cache) => {
      const hit = await cache.match(req, { ignoreSearch: true });
      const net = fetch(req).then((res) => { if (res && res.ok) cache.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    }));
  }
});
