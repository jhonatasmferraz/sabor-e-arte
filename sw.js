// ============================================================
//  SERVICE WORKER — Sabor & Arte PWA
//  Estratégia: Cache First para assets estáticos,
//              Network First para navegação
// ============================================================

const CACHE_NAME    = 'sabor-arte-v1';
const OFFLINE_PAGE  = '/index.html';

const STATIC_ASSETS = [
  '/index.html',
  '/styles.css',
  '/script.js',
  '/manifest.json',
  '/icons/icon.svg',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap',
];

// ── INSTALL ─────────────────────────────────────────────────
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      // addAll pode falhar se algum recurso estiver offline;
      // usamos Promise.allSettled para não bloquear instalação
      return Promise.allSettled(
        STATIC_ASSETS.map(url => cache.add(url).catch(() => null))
      );
    }).then(() => self.skipWaiting())
  );
});

// ── ACTIVATE ────────────────────────────────────────────────
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// ── FETCH ───────────────────────────────────────────────────
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // Ignora requests não-HTTP e extensões de dev
  if (!request.url.startsWith('http')) return;

  // Navegação (HTML): Network First → fallback cache → offline page
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(c => c.put(request, clone));
          return response;
        })
        .catch(() =>
          caches.match(request).then(cached => cached || caches.match(OFFLINE_PAGE))
        )
    );
    return;
  }

  // Fontes Google: Cache First
  if (url.hostname.includes('fonts.g')) {
    event.respondWith(
      caches.match(request).then(cached => {
        if (cached) return cached;
        return fetch(request).then(response => {
          caches.open(CACHE_NAME).then(c => c.put(request, response.clone()));
          return response;
        });
      })
    );
    return;
  }

  // Imagens externas (Unsplash etc): Cache First, sem guardar falhas
  if (request.destination === 'image') {
    event.respondWith(
      caches.match(request).then(cached => {
        if (cached) return cached;
        return fetch(request)
          .then(response => {
            if (response.ok) {
              caches.open(CACHE_NAME).then(c => c.put(request, response.clone()));
            }
            return response;
          })
          .catch(() => new Response('', { status: 408 }));
      })
    );
    return;
  }

  // Demais assets (CSS, JS, etc): Stale While Revalidate
  event.respondWith(
    caches.match(request).then(cached => {
      const fetchPromise = fetch(request).then(response => {
        if (response.ok) {
          caches.open(CACHE_NAME).then(c => c.put(request, response.clone()));
        }
        return response;
      }).catch(() => cached);

      return cached || fetchPromise;
    })
  );
});

// ── BACKGROUND SYNC (reserva de pedidos offline) ─────────────
self.addEventListener('sync', event => {
  if (event.tag === 'sync-orders') {
    event.waitUntil(syncPendingOrders());
  }
});

async function syncPendingOrders() {
  // Placeholder: integrar com IndexedDB se implementar carrinho offline
  console.log('[SW] Background sync: verificando pedidos pendentes...');
}

// ── PUSH NOTIFICATIONS ───────────────────────────────────────
self.addEventListener('push', event => {
  const data = event.data ? event.data.json() : {};
  const title   = data.title   || 'Sabor & Arte';
  const options = {
    body:    data.body    || 'Seu pedido está a caminho!',
    icon:    data.icon    || '/icons/icon-192.png',
    badge:   data.badge   || '/icons/icon-96.png',
    tag:     data.tag     || 'delivery-update',
    vibrate: [200, 100, 200],
    data:    { url: data.url || '/index.html#pedido' },
    actions: [
      { action: 'track', title: 'Acompanhar pedido' },
      { action: 'close', title: 'Fechar' },
    ],
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  if (event.action === 'close') return;
  const url = event.notification.data?.url || '/index.html';
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then(windowClients => {
      for (const client of windowClients) {
        if (client.url === url && 'focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow(url);
    })
  );
});
