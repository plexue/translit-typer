/* Service Worker: App-Dateien offline, Google-Schriften nach dem ersten Laden zwischengespeichert.
   sw.js bleibt bewusst unversioniert (stabile Registrierungs-URL); die Version steckt in VERSION. */
const VERSION = "1.8.5";
const APP_CACHE = "translit-app-" + VERSION;
const FONT_CACHE = "translit-fonts-1";
const APP_FILES = ["index.html", "style.css", "engine.js", "core.js", "worker.js", "script.js", "editor-bundle.js",
  "manifest.webmanifest", "thai-paiboon-dict.json", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"];
const SCHEMA_DIR = "src/schemes/";
const SCHEMA_MANIFEST = SCHEMA_DIR + "manifest.json";
async function schemaDateien(res) {
  try {
    const m = await res.json();
    return m.schemes.filter((s) => !s.builtin).map((s) => SCHEMA_DIR + s.id + ".json");
  } catch (err) { return []; }
}

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(APP_CACHE).then(async (c) => {
    await c.addAll(APP_FILES.map((u) => new Request(u, { cache: "reload" })));
    await c.add("./").catch(() => {});
    try {
      const res = await fetch(new Request(SCHEMA_MANIFEST, { cache: "reload" }));
      if (res.ok) {
        await c.put(SCHEMA_MANIFEST, res.clone());
        for (const u of await schemaDateien(res)) await c.add(new Request(u, { cache: "reload" })).catch(() => {});
      }
    } catch (err) { /* Installation laeuft ohne Schemadateien weiter (E90) */ }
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
self.addEventListener("message", (e) => {
  if (!e.data || e.data.type !== "status" || !e.source) return;
  const src = e.source;
  e.waitUntil(caches.open(APP_CACHE).then(async (c) => {
    const missing = [];
    for (const u of APP_FILES) { if (!(await c.match(u, { ignoreSearch: true }))) missing.push(u); }
    const missingSchemes = [];
    const mf = await c.match(SCHEMA_MANIFEST, { ignoreSearch: true });
    if (!mf) missingSchemes.push(SCHEMA_MANIFEST);
    else for (const u of await schemaDateien(mf.clone())) { if (!(await c.match(u, { ignoreSearch: true }))) missingSchemes.push(u); }
    src.postMessage({ type: "status", missing, missingSchemes });
  }));
});
