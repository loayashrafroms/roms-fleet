// Caches the app shell so ROMS Fleet opens instantly and offline.
// Bump VERSION whenever you change any app file.
const VERSION = 'roms-fleet-v14';
const SHELL = ['./', './index.html', './styles.css', './app.js', './config.js', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png', './logo-white.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return; // API + Google go to network
  // Network first for the page itself (gets updates), cache first for the rest
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => {
      if (r.ok && /\/(index\.html)?$/.test(url.pathname)) { const copy = r.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); }
      return r;
    }).catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok && !/\.apk$/i.test(url.pathname)) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return r;
  })));
});

// ---------- Push notifications ----------
// The server sends an empty push; we fetch this user's new notifications and show them.
async function readAuth() {
  const c = await caches.open('roms-auth');
  const r = await c.match('./__auth');
  return r ? r.json() : null;
}
async function writeAuth(a) {
  const c = await caches.open('roms-auth');
  await c.put('./__auth', new Response(JSON.stringify(a), { headers: { 'Content-Type': 'application/json' } }));
}

self.addEventListener('push', e => {
  e.waitUntil((async () => {
    let title = 'ROMS Fleet', body = 'New fleet updates — tap to view', unit = '';
    try {
      const a = await readAuth();
      if (a && a.session) {
        const res = await fetch(a.api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'inbox', session: a.session, since: a.seen || 0 }) });
        const j = await res.json();
        const items = (j.ok && j.data && j.data.items) || [];
        if (items.length) {
          title = items.length === 1 ? items[0].title : 'ROMS Fleet · ' + items.length + ' updates';
          body = items.slice(0, 4).map(i => items.length === 1 ? i.body : i.title).join('\n') + (items.length > 4 ? '\n+' + (items.length - 4) + ' more' : '');
          unit = items.length === 1 ? items[0].unit : '';
          a.seen = Math.max.apply(null, items.map(i => i.id));
          await writeAuth(a);
        }
      }
    } catch (err) { /* show the generic notification */ }
    await self.registration.showNotification(title, {
      body: body, icon: 'icon-192.png', badge: 'icon-192.png', tag: 'roms-' + Date.now(),
      data: { url: unit ? './#unit=' + encodeURIComponent(unit) : './#alerts' },
    });
  })());
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil((async () => {
    const wins = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) { if ('focus' in w) { await w.navigate(url).catch(() => {}); return w.focus(); } }
    return clients.openWindow(url);
  })());
});

// The phone's push service renewed the registration: subscribe again and tell the server.
self.addEventListener('pushsubscriptionchange', e => {
  e.waitUntil((async () => {
    try {
      const a = await readAuth(); if (!a || !a.session) return;
      const opts = (e.oldSubscription && e.oldSubscription.options) || null;
      if (!opts || !opts.applicationServerKey) return;
      const sub = e.newSubscription || await self.registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: opts.applicationServerKey });
      await fetch(a.api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'subscribe', session: a.session, sub: sub.toJSON() }) });
    } catch (err) { /* app will re-register next time it opens */ }
  })());
});
