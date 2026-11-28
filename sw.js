const CACHE = 'fieldnav-2';

const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './icons/favicon-32.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

const SHELL = new Set([
  'index.html',
  'styles.css',
  'app.js',
  'manifest.webmanifest',
  'favicon-32.png',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
  'apple-touch-icon.png'
]);

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key !== CACHE && key !== 'fieldnav-aerial').map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

function shellName(request) {
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return '';
  let path = url.pathname;
  if (path.endsWith('/')) return 'index.html';
  const name = path.slice(path.lastIndexOf('/') + 1);
  return SHELL.has(name) ? name : '';
}

async function staleWhileRevalidate(event) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(event.request);
  const refresh = fetch(event.request).then((response) => {
    if (response && response.ok) cache.put(event.request, response.clone());
    return response;
  }).catch(() => null);
  if (cached) {
    event.waitUntil(refresh.then(() => undefined));
    return cached;
  }
  const fresh = await refresh;
  if (fresh) return fresh;
  if (event.request.mode === 'navigate') {
    return (await cache.match('./index.html')) || (await cache.match('./')) || new Response('Offline', { status: 503 });
  }
  return new Response('Offline', { status: 503 });
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (response && response.ok) cache.put(request, response.clone());
    return response;
  } catch (error) {
    const cached = await cache.match(request);
    if (cached) return cached;
    if (request.mode === 'navigate') {
      return (await cache.match('./index.html')) || (await cache.match('./'));
    }
    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (new URL(event.request.url).origin !== self.location.origin) return;
  if (shellName(event.request)) {
    event.respondWith(staleWhileRevalidate(event));
    return;
  }
  event.respondWith(networkFirst(event.request));
});
