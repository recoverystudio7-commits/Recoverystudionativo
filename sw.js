/* Recovery Studio â€” Service worker (solo cuando se sirve por HTTP/HTTPS) */
const CACHE = 'recovery-studio-v37';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './sitemap.xml',
  './robots.txt',
  './assets/icon.svg',
  './assets/css/styles.css?v=10',
  './assets/css/views.css?v=14',
  './assets/css/premium.css?v=4',
  './assets/css/landing.css?v=5',
  './assets/js/data.js?v=7',
  './assets/js/ui.js?v=3',
  './assets/js/auth.js?v=9',
  './assets/js/user.js?v=10',
  './assets/js/booking-wizard.js?v=2',
  './assets/js/admin-base.js?v=3',
  './assets/js/admin-people.js?v=6',
  './assets/js/admin-money.js?v=5',
  './assets/js/routine-pdf.js?v=1',
  './assets/js/admin-system.js?v=4',
  './assets/js/content.js?v=4',
  './assets/js/reviews.js?v=5',
  './assets/js/supabase-client.js?v=4',
  './assets/js/routine-sync.js?v=2',
  './assets/js/app.js?v=7',
  './kinesiologia.html',
  './masajes.html',
  './sauna.html',
  './asesorias.html',
  './precios.html',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

/* Red primero: asÃ­ las actualizaciones del sitio se ven de inmediato.
   Si no hay conexiÃ³n, se responde con la copia en cachÃ©. */
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request, { cache: 'reload' })
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copy)).catch(() => {});
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
  );
});