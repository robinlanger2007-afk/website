/* Service Worker für die App-Version von langer-photo.de
 *
 * Grundsatz: Online kommt IMMER die aktuelle Seite aus dem Netz.
 * Der Speicher wird nur benutzt, wenn kein Netz da ist. Änderungen an
 * der Website sind dadurch sofort auch in der installierten App zu sehen,
 * ohne Neuinstallation.
 *
 * Die Kundengalerie (/galerie/) und alle fremden Adressen (Google-Formular,
 * Cloudflare) laufen am Service Worker vorbei und werden nie gespeichert.
 *
 * VERSION nur erhöhen, wenn sich an dieser Datei etwas ändert.
 */
var VERSION = 'v1';
var CACHE = 'rl-' + VERSION;
var PRECACHE = ['/', '/offline.html', '/icon-192.png', '/favicon.svg'];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(PRECACHE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k.indexOf('rl-') === 0 && k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function skip(url, req) {
  if (req.method !== 'GET') return true;
  if (url.origin !== self.location.origin) return true;
  if (url.pathname.indexOf('/galerie') === 0) return true;
  if (url.pathname === '/sw.js') return true;
  return false;
}

// Seiten immer beim Server nachfragen (kein veralteter Browser-Zwischenspeicher)
function fresh(req, isPage) {
  if (!isPage) return req;
  try { return new Request(req, { cache: 'no-cache' }); } catch (err) { return req; }
}

self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (skip(url, req)) return;

  var isPage = req.mode === 'navigate';
  e.respondWith(
    fetch(fresh(req, isPage)).then(function (res) {
      if (res && res.ok && res.type === 'basic') {
        var copy = res.clone();
        var key = isPage ? url.pathname : req;
        caches.open(CACHE).then(function (c) { c.put(key, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(isPage ? url.pathname : req).then(function (hit) {
        if (hit) return hit;
        if (isPage) {
          return caches.match('/').then(function (home) {
            return home || caches.match('/offline.html');
          });
        }
        return Response.error();
      });
    })
  );
});
