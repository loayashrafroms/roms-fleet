// Caches the app shell so ROMS Fleet opens instantly and offline.
// Bump VERSION whenever you change any app file.
const VERSION = 'roms-fleet-v25';
try { importScripts('i18n.js'); } catch (e) { /* notifications stay in English */ }
const SHELL = ['./', './index.html', './styles.css', './boot.js', './app.js', './i18n.js', './config.js', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png', './badge.png', './logo-white.png'];
// The opening film is larger: if it cannot be saved now, the app still works and it is fetched later
const EXTRA = ['./film.js', './film-still.webp', './film-still-wide.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' }))).then(() => Promise.all(EXTRA.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {}))))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== 'roms-auth').map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return; // API + Google go to network
  if (url.searchParams.has('ping')) return; // connection check: never from the saved copy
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

// One notification per truck. While it is still on the phone, later changes are added to it.
// Notes, follow-ups and broadcast messages are always separate notifications.
let queue = Promise.resolve();
self.addEventListener('push', e => { queue = queue.then(onPush, onPush); e.waitUntil(queue); });

const isTruckNews = i => !!i.unit && (!!(i.from && i.to) || i.kind === 'time');
const clock = ts => { const d = new Date(ts), H = d.getHours(); return ((H % 12) || 12) + ':' + String(d.getMinutes()).padStart(2, '0') + (H < 12 ? 'AM' : 'PM'); };

async function onPush() {
  let a = null, items = [];
  try {
    a = await readAuth();
    if (a && a.session) {
      const res = await fetch(a.api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'inbox', session: a.session, since: a.seen || 0 }) });
      const j = await res.json();
      items = ((j.ok && j.data && j.data.items) || []).slice().sort((x, y) => x.id - y.id);   // oldest first
      if (items.length) { a.seen = items[items.length - 1].id; await writeAuth(a); }
    }
  } catch (err) { /* fall through to the generic notification */ }
  const ar = !!(a && a.lang === 'ar' && self.ROMS_I18N), tr = s => ar ? self.ROMS_I18N.tr(s) : s;
  const show = (title, o) => self.registration.showNotification(title, Object.assign({ icon: 'icon-192.png', badge: 'badge.png', dir: ar ? 'rtl' : 'auto', lang: ar ? 'ar' : 'en' }, o));

  if (!items.length) {
    // Already shown by an earlier push: phones require something on screen, so refresh the last one quietly
    const old = (await self.registration.getNotifications()).pop();
    if (old) return show(old.title, { body: old.body, tag: old.tag, data: old.data, silent: true });
    return show('ROMS Fleet', { body: tr('New fleet updates — tap to view'), tag: 'generic', data: { url: './#alerts' } });
  }

  // Newest on top: inside a truck's notification the latest change is the first line, and the latest notification is shown last
  // so that the phone puts it above the others
  const trucks = new Map(), jobs = [];
  for (const i of items) {
    if (isTruckNews(i)) { if (!trucks.has(i.unit)) trucks.set(i.unit, []); trucks.get(i.unit).push(i); continue; }
    const own = i.kind === 'broadcast';   // the Owner's own words are never translated
    jobs.push([i.id, () => show(own ? i.title : tr(i.title), { body: own ? i.body : tr(i.body), tag: 'n-' + i.id, data: { url: i.unit ? './#unit=' + encodeURIComponent(i.unit) : i.kind === 'join' ? './#admin' : './#alerts' } })]);
  }
  for (const [unit, list] of trucks) jobs.push([list[list.length - 1].id, async () => {
    const tag = 'truck-' + unit;
    const old = (await self.registration.getNotifications({ tag: tag }))[0];
    let lines = (old && old.data && old.data.lines) || [];
    list.forEach(i => lines.push(i.kind === 'time' ? i.title.replace(unit, '').trim() + ' · ' + clock(i.ts || i.id)
      : String(i.body).split(' · ')[0] + ' · ' + clock(i.ts || i.id)));
    lines = lines.slice(-8);
    const last = list[list.length - 1], parts = String(last.body).split(' · ');
    const detail = (last.kind === 'time' ? parts.slice(0, -1) : parts.slice(1, -1)).join(' · ');
    await show(unit + (last.type ? ' · ' + tr(last.type) : ''), { body: lines.map(tr).reverse().concat(detail ? [tr(detail)] : []).join('\n'),
      tag: tag, renotify: true, data: { url: './#unit=' + encodeURIComponent(unit), lines: lines } });
  }]);
  jobs.sort((x, y) => x[0] - y[0]);
  for (const j of jobs) await j[1]();
}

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
