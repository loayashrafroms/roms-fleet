/* ROMS Fleet — mobile app (no build step, plain JS) */
(function () {
  'use strict';
  const CFG = window.ROMS_CONFIG || {};
  const $ = (s, el) => (el || document).querySelector(s);
  const app = $('#app'), sheet = $('#sheet');
  const APP_V = '17';   // keep in step with sw.js VERSION
  const I18N = window.ROMS_I18N || { ar: false, tr: x => x };
  const LOC = I18N.ar ? 'ar-EG-u-nu-latn' : 'en-GB';
  const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const buzz = ms => { try { if (navigator.vibrate) navigator.vibrate(ms || 8); } catch (e) { /* no haptics */ } };

  const STATUS = [
    { key: 'trip', label: 'On Trip', short: 'On Trip' },
    { key: 'rfr', label: 'On Trip – RFR Open', short: 'RFR Open' },
    { key: 'garage', label: 'In Garage – Maintenance', short: 'Garage' },
    { key: 'idle', label: 'Idle – No WO', short: 'Idle' },
    { key: 'service', label: 'Service', short: 'Service' },
  ];
  const COLORS = { trip: '#16a34a', rfr: '#d97706', garage: '#dc2626', idle: '#94a3b8', service: '#1b4586', other: '#cbd5e1' };
  const KPI_STATUS = { 'ON TRIP': 'trip', 'ON TRIP (RFR)': 'rfr', 'IN GARAGE': 'garage', 'IDLE': 'idle', 'SERVICE': 'service' };

  const store = {
    get(k, d) { try { const v = localStorage.getItem('roms.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('roms.' + k, JSON.stringify(v)); } catch (e) { /* storage full or blocked */ } },
    del(k) { try { localStorage.removeItem('roms.' + k); } catch (e) { /* ignore */ } },
  };

  const S = {
    session: store.get('session', null),
    user: store.get('user', null),
    data: store.get('snapshot', null),
    feed: store.get('feed', null),
    notes: null,
    tab: 'overview',
    f: { q: '', status: 'all', type: 'Truck', project: 'all' },
    feedFilter: 'me',
    feedSeen: store.get('feedSeen', 0),
    inbox: store.get('inbox', []),
    inboxSeen: store.get('inboxSeen', 0),
    pushOn: typeof Notification !== 'undefined' && Notification.permission === 'granted' && store.get('pushWanted', null) === true,
    limit: 80,
    loading: false,
    offline: false,
    loginError: '',
    installEvt: null,
    anim: true,
    adm: { sec: 'users', users: null, audit: null, af: 'all', aq: '', bc: { type: 'all', value: '', title: '', text: '' } },
  };

  /* ---------------- utils ---------------- */
  const h = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ICON = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3z"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    overview: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="7.5" height="9" rx="2"/><rect x="13.5" y="3" width="7.5" height="5" rx="2"/><rect x="3" y="15" width="7.5" height="6" rx="2"/><rect x="13.5" y="11" width="7.5" height="10" rx="2"/></svg>',
    units: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M2 16V7a1 1 0 0 1 1-1h11v10"/><path d="M14 9h4l3 3.5V16h-7"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/></svg>',
    alerts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
    notes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3 8-8"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/></svg>',
    admin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/></svg>',
    mega: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M16 9a3 3 0 0 1 0 6"/><path d="M18.5 6.5a7 7 0 0 1 0 11"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.4"/><circle cx="8" cy="17" r="2.4"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
    share: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>',
  };
  function toast(msg, ok) {
    const t = $('#toast');
    t.className = 'toast' + (ok ? ' ok' : '');
    t.innerHTML = (ok ? '<svg class="tick" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : '') + h(msg);
    void t.offsetWidth; t.classList.add('show');
    if (ok) buzz(12);
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2600);
  }
  const SPLASH = '<div class="splash"><img class="boot-logo" src="logo-white.png" alt="Reliance"><div class="boot-name">ROMS Fleet</div><div class="boot-bar"><i></i></div><div class="boot-sub">Loading fleet…</div></div>';
  // Loading screen shown when the app opens
  const bootStart = Date.now();
  function hideBoot() {
    const b = document.getElementById('boot'); if (!b || hideBoot.done) return; hideBoot.done = true;
    setTimeout(() => { b.classList.add('out'); setTimeout(() => b.remove(), 450); }, Math.max(0, 1300 - (Date.now() - bootStart)));
  }
  // Connection banner: stays while offline, says "Back online" when it returns
  function netBar(state) {
    let n = document.getElementById('net');
    if (!n) { n = document.createElement('div'); n.id = 'net'; n.className = 'net'; document.body.appendChild(n); }
    clearTimeout(netBar.t);
    if (state === 'down') {
      if (S.netDown) return; S.netDown = true;
      n.className = 'net down show'; n.innerHTML = '<b>No internet connection</b><span>Showing saved data · will update when you\'re back online</span>';
    } else if (S.netDown) {
      S.netDown = false;
      n.className = 'net up show'; n.innerHTML = '<b>Back online</b><span>Fleet data updated</span>';
      netBar.t = setTimeout(() => n.classList.remove('show'), 3000);
    }
  }
  const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  function parseTime(s) {
    const m = String(s || '').match(/(\d{1,2})\/([A-Za-z]{3})\/(\d{4})\s+(\d{1,2}):(\d{2})/);
    return m ? new Date(+m[3], MONTHS[m[2].toLowerCase()], +m[1], +m[4], +m[5]).getTime() : 0;
  }
  function dayLabel(ts) {
    const d = new Date(ts), today = new Date(); today.setHours(0, 0, 0, 0);
    const diff = Math.round((today - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5);
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    return d.toLocaleDateString(LOC, { weekday: 'short', day: 'numeric', month: 'short' });
  }
  const t12 = (H, M) => { H = +H; return ((H % 12) || 12) + ':' + M + (H < 12 ? 'AM' : 'PM'); };
  const hhmm = ts => { const d = new Date(ts); return t12(d.getHours(), String(d.getMinutes()).padStart(2, '0')); };
  // "19/Dec/2026 22:08" → "19/Dec/2026 10:08PM" (leaves times that already say AM/PM alone)
  const to12 = s => String(s == null ? '' : s).replace(/\b(\d{1,2}):(\d{2})\b(?!\s*[AaPp][Mm])/g, (m, H, M) => +H > 23 ? m : t12(H, M));
  const pill = (key, text) => `<span class="pill s-${key || 'other'}">${h(text)}</span>`;
  const statusOf = key => STATUS.find(s => s.key === key) || { short: 'Other', label: 'Other' };

  function deviceName() {
    const ua = navigator.userAgent;
    return (isIOS ? 'iPhone' : /Android/i.test(ua) ? 'Android' : 'Computer') + (isStandalone() ? ' · app' : ' · browser');
  }
  const ago = ts => {
    if (!ts) return 'never';
    const m = Math.round((Date.now() - ts) / 60000);
    if (m < 2) return 'just now';
    if (m < 60) return m + ' min ago';
    const hr = Math.round(m / 60); if (hr < 24) return hr + ' h ago';
    const d = Math.round(hr / 24); return d === 1 ? 'yesterday' : d + ' days ago';
  };

  /* ---------------- API ---------------- */
  async function api(action, body) {
    body = Object.assign({ action: action, session: S.session, v: APP_V, dev: deviceName() }, body || {});
    let j;
    if (window.ROMS_MOCK) j = await window.ROMS_MOCK(action, body);
    else {
      const res = await fetch(CFG.API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow' });
      j = await res.json();
    }
    if (!j.ok) {
      const msg = String(j.error || 'Something went wrong').replace(/^AUTH:\s*/, '');
      if (j.auth) { signOutLocal(msg); }
      throw new Error(msg);
    }
    return j;
  }

  async function loadAll(silent) {
    if (S.loading) return;
    S.loading = true; setSpin(true);
    try {
      // One request: fleet + alerts feed + your alerts, served from the server's ready-made copy
      const b = await api('boot', { since: 0, feedLimit: 200 });
      S.data = b.data; S.user = Object.assign({}, S.user || {}, b.user); S.feed = b.feed; S.inbox = b.inbox.items; S.offline = false;
      if (!S.feedSeen && S.feed.length) { S.feedSeen = S.feed[0].ts; store.set('feedSeen', S.feedSeen); }
      store.set('snapshot', S.data); store.set('feed', S.feed); store.set('user', S.user); store.set('inbox', S.inbox);
      if (checkForce(S.data.forceTs)) return;
      syncSwAuth();
      checkPush();
      if (S.netDown) netBar('up');
      if (!silent) toast('Updated · sync ' + to12(S.data.lastSync || ''));
    } catch (e) {
      const netErr = !navigator.onLine || e instanceof TypeError;
      if (netErr) netBar('down');
      if (S.session) { S.offline = true; if (!silent && !netErr) toast(e.message); }
    } finally {
      S.loading = false; setSpin(false);
      if (S.session) render();
    }
  }
  // Owner pressed "Force update": drop the saved app files and reload the newest version
  function checkForce(ts) {
    ts = Number(ts) || 0;
    const mine = store.get('forceTs', null);
    if (mine === null || window.ROMS_MOCK) { store.set('forceTs', ts); return false; }
    if (ts <= mine) return false;
    store.set('forceTs', ts); forceReload(); return true;
  }
  async function forceReload() {
    const o = document.createElement('div'); o.className = 'boot';
    o.innerHTML = '<div class="splash"><img class="boot-logo" src="logo-white.png" alt="Reliance"><div class="boot-name">Updating ROMS Fleet</div><div class="boot-bar"><i></i></div><div class="boot-sub">Getting the newest version…</div></div>';
    document.body.appendChild(o);
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter(k => k !== 'roms-auth').map(k => caches.delete(k)));
      await Promise.all(['./', 'index.html', 'app.js', 'i18n.js', 'styles.css', 'config.js', 'sw.js'].map(u => fetch(u, { cache: 'reload' }).catch(() => {})));
      const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
      if (reg) await reg.update().catch(() => {});
    } catch (e) { /* reload anyway */ }
    setTimeout(() => location.reload(), 600);
  }
  function setSpin(on) { const b = $('#refreshBtn'); if (b) b.classList.toggle('spin', on); }

  /* ---------------- push notifications ---------------- */
  const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  async function syncSwAuth() {
    try {
      if (!('caches' in window)) return;
      const c = await caches.open('roms-auth');
      if (!S.session) { await c.delete('./__auth'); return; }
      const old = await c.match('./__auth'); const prev = old ? await old.json() : {};
      const seen = prev.session === S.session ? (prev.seen || 0) : Math.max(0, ...(S.inbox || []).map(i => i.id));
      await c.put('./__auth', new Response(JSON.stringify({ api: CFG.API_URL, session: S.session, seen: seen, lang: I18N.ar ? 'ar' : 'en' }), { headers: { 'Content-Type': 'application/json' } }));
    } catch (e) { /* storage blocked */ }
  }
  async function checkPush() {
    try {
      if (!pushSupported() || Notification.permission !== 'granted') { S.pushOn = false; return; }
      const reg = await navigator.serviceWorker.getRegistration();
      const sub = reg && await reg.pushManager.getSubscription();
      const was = S.pushOn; S.pushOn = !!sub; if (sub) store.set('pushWanted', true);
      // Re-confirm this phone's registration once per app launch, so it survives updates and server clean-ups
      if (sub && !checkPush.done) { checkPush.done = true; await api('subscribe', { sub: sub.toJSON() }); store.set('pushSent', sub.endpoint.slice(-24)); }
      // On by default: only a manual "Turn off" keeps it off
      if (!sub && store.get('pushWanted', null) !== false && S.data && S.data.push && !checkPush.retried) {
        checkPush.retried = true;
        const r2 = reg || await navigator.serviceWorker.ready;
        const s2 = await r2.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uToBytes(S.data.push.key) });
        await api('subscribe', { sub: s2.toJSON() }); store.set('pushSent', s2.endpoint.slice(-24)); store.set('pushWanted', true); S.pushOn = true;
      }
      if (was !== S.pushOn && S.tab === 'settings') { render.keepScroll = true; render(); }
    } catch (e) { /* ignore */ }
  }
  // The phone must ask the person once, and only after a tap: ask on their first tap in the app
  document.addEventListener('click', () => {
    if (askPush.done || !S.session || !S.data || !pushSupported() || Notification.permission !== 'default' || store.get('pushWanted', null) === false || (isIOS && !isStandalone())) return;
    askPush();
  }, true);
  async function askPush() {
    askPush.done = true;
    try { if (await Notification.requestPermission() === 'granted') { checkPush.retried = false; await syncSwAuth(); await checkPush(); if (S.pushOn) { toast('Notifications are on', true); render(); } } } catch (e) { /* asked again next time */ }
  }
  function b64uToBytes(s) {
    const b = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));
    return Uint8Array.from(b, c => c.charCodeAt(0));
  }
  async function enablePush() {
    if (!pushSupported()) {
      return toast(isIOS && !isStandalone() ? 'First add ROMS Fleet to your Home Screen, then open it from the icon' : 'This browser can’t show notifications');
    }
    try {
      const perm = await Notification.requestPermission();
      if (perm !== 'granted') return toast('Notifications are blocked — allow them for ROMS Fleet in Settings');
      const reg = await navigator.serviceWorker.ready;
      let sub = await reg.pushManager.getSubscription();
      if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uToBytes(S.data.push.key) });
      await api('subscribe', { sub: sub.toJSON() }); store.set('pushSent', sub.endpoint.slice(-24));
      await syncSwAuth();
      S.pushOn = true; store.set('pushWanted', true); toast('Notifications are on', true); settingsChanged();
    } catch (e) { toast('Could not turn on notifications: ' + e.message); }
  }
  async function disablePush() {
    try {
      const reg = await navigator.serviceWorker.getRegistration();
      const sub = reg && await reg.pushManager.getSubscription();
      if (sub) { await api('unsubscribe', { endpoint: sub.endpoint }); await sub.unsubscribe(); }
      S.pushOn = false; store.del('pushSent'); store.set('pushWanted', false); toast('Notifications are off on this phone'); settingsChanged();
    } catch (e) { toast(e.message); }
  }
  const perms = () => (S.user && S.user.perms) || { canNote: 'none' };
  const todayStr = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const fmtDue = d => { const p = String(d).split('-'); return p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString(LOC, { weekday: 'short', day: 'numeric', month: 'short' }) : d; };
  const TYPE_LABEL = { garage: 'Went to garage', rfr: 'RFR opened', idle: 'Went idle', trip: 'Back on trip', service: 'Service' };
  const typesFor = key => ((S.user && S.user.watchTypes) || {})[key] || Object.keys(TYPE_LABEL);
  const typesSummary = key => { const t = typesFor(key); return t.length === 5 ? '' : t.map(x => ({ garage: 'Garage', rfr: 'RFR', idle: 'Idle', trip: 'Trip', service: 'Service' })[x]).join(', '); };
  function canNoteOn(u) {
    const p = perms();
    if (p.canNote === 'all') return true;
    if (p.canNote === 'projects') return !!u && (S.user.projects || []).indexOf(u.projectBase) >= 0;
    return false;
  }

  /* ---------------- auth ---------------- */
  function signOutLocal(msg) {
    S.session = null; S.user = null; S.data = null; S.feed = null; S.inbox = [];
    ['session', 'user', 'snapshot', 'feed', 'inbox', 'pushSent', 'pushWanted'].forEach(store.del);
    syncSwAuth();
    S.loginError = msg || '';
    renderLogin();
  }

  function renderLogin() {
    closeSheet();
    app.innerHTML = `<div class="login">
      <img class="login-logo" src="logo-white.png" alt="Reliance Operations &amp; Maintenance Services">
      <h1>ROMS Fleet</h1>
      <p>Live fleet status from WYZ ROMS</p>
      ${S.loginError ? `<div class="err">${h(S.loginError)}</div>` : ''}
      <div id="gbtn" class="gbtn"></div>
      <small>Sign in with your company Google account</small>
      <button class="lang-btn no-tr" id="langBtn">${I18N.ar ? 'English' : 'العربية'}</button>
    </div>`;
    $('#langBtn').onclick = () => switchLang(I18N.ar ? 'en' : 'ar');
    if (window.ROMS_MOCK) {
      $('#gbtn').innerHTML = '<button class="btn green" id="mockLogin">Sign in (demo)</button>';
      $('#mockLogin').onclick = () => onCredential({ credential: 'demo' });
      return;
    }
    loadGis(() => {
      // iPhone home-screen apps can't use the sign-in popup, so use redirect there
      const redirect = isIOS && isStandalone();
      google.accounts.id.initialize({
        client_id: CFG.GOOGLE_CLIENT_ID,
        callback: onCredential,
        ux_mode: redirect ? 'redirect' : 'popup',
        login_uri: redirect ? CFG.API_URL : undefined,
        auto_select: true,
        itp_support: true,
      });
      google.accounts.id.renderButton($('#gbtn'), { theme: 'filled_blue', size: 'large', shape: 'pill', text: 'signin_with', width: 280 });
      if (!redirect) google.accounts.id.prompt();
    });
  }
  function loadGis(cb) {
    if (window.google && google.accounts && google.accounts.id) return cb();
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onload = cb;
    s.onerror = () => { S.loginError = 'Could not reach Google sign-in. Check your connection.'; renderLogin(); };
    document.head.appendChild(s);
  }
  async function onCredential(resp) {
    try {
      const j = await api('login', { idToken: resp.credential });
      S.session = j.session; S.user = j.user; S.loginError = '';
      store.set('session', S.session); store.set('user', S.user);
      app.innerHTML = SPLASH;
      await loadAll(true);
    } catch (e) { S.loginError = e.message; renderLogin(); }
  }
  async function signOut() {
    try {
      const reg = pushSupported() && await navigator.serviceWorker.getRegistration();
      const sub = reg && await reg.pushManager.getSubscription();
      if (sub) { await api('unsubscribe', { endpoint: sub.endpoint }).catch(() => {}); await sub.unsubscribe(); }
    } catch (e) { /* ignore */ }
    api('logout').catch(() => {});
    if (window.google && google.accounts && google.accounts.id) google.accounts.id.disableAutoSelect();
    signOutLocal('');
  }

  /* ---------------- shell ---------------- */
  function alertCount() {
    return (S.inbox || []).filter(i => i.id > S.inboxSeen).length;
  }
  function openFollowUps() { return (S.data && S.data.openFollowUps) || 0; }

  function render() {
    if (!S.session) return renderLogin();
    if (!S.data) { app.innerHTML = SPLASH; return; }
    // Background refresh while someone is typing in Settings or Admin: don't wipe what they're writing
    const ae = document.activeElement;
    if (!render.force && (S.tab === 'admin' || S.tab === 'settings') && ae && app.contains(ae) && /INPUT|TEXTAREA|SELECT/.test(ae.tagName)) return;
    render.force = false;
    const owner = perms().isOwner;
    if (S.tab === 'admin' && !owner) S.tab = 'overview';
    const anim = S.anim && !reduced; S.anim = false;
    const y = window.scrollY;
    let body = '';
    if (S.tab === 'overview') body = viewOverview();
    else if (S.tab === 'units') body = viewUnits();
    else if (S.tab === 'alerts') body = viewAlerts();
    else if (S.tab === 'admin') body = viewAdmin();
    else if (S.tab === 'settings') body = viewSettings();
    else body = viewNotesShell();
    const ac = alertCount(), fu = openFollowUps();
    app.innerHTML = `<main class="${anim ? 'enter' : ''}">${body}</main>
      <nav class="tabbar ${owner ? 'six' : 'five'} ${anim ? 'anim' : ''}">
        ${tabBtn('overview', 'Overview', ICON.overview)}
        ${tabBtn('units', 'Units', ICON.units)}
        ${tabBtn('alerts', 'Alerts', ICON.alerts, ac)}
        ${tabBtn('notes', 'Follow-ups', ICON.notes, fu)}
        ${tabBtn('settings', 'Settings', ICON.settings)}
        ${owner ? tabBtn('admin', 'Admin', ICON.admin) : ''}
      </nav>`;
    bind();
    if (anim) animateIn();
    if (S.tab === 'notes') loadNotes();
    if (S.tab === 'admin') loadAdmin();
    if (S.tab === 'settings') bindSettings();
    if (render.keepScroll) window.scrollTo(0, y);
    render.keepScroll = false;
    if (navigator.setAppBadge) { ac ? navigator.setAppBadge(ac).catch(() => {}) : navigator.clearAppBadge().catch(() => {}); }
  }
  function tabBtn(id, label, icon, badge) {
    return `<button data-tab="${id}" class="${S.tab === id ? 'on' : ''}">${icon}<span>${label}</span>${badge ? `<span class="badge">${badge > 99 ? '99+' : badge}</span>` : ''}</button>`;
  }
  function setTab(t) {
    if (S.tab !== t) { S.anim = true; buzz(6); }
    if (t === 'admin') { S.adm.users = null; S.adm.audit = null; }
    S.tab = t;
    if (t === 'alerts' && S.feed && S.feed.length) { /* mark seen after showing */ setTimeout(() => { S.feedSeen = S.feed[0].ts; store.set('feedSeen', S.feedSeen); }, 1500); }
    if (t === 'alerts' && S.inbox && S.inbox.length) markInboxSeen();
    history.replaceState(null, '', '#' + t);
    window.scrollTo(0, 0); render();
  }

  function heroHtml() {
    const d = S.data, u = S.user || {};
    const initials = (u.name || u.email || '?').split(/\s+/).map(x => x[0]).join('').slice(0, 2).toUpperCase();
    return `<header class="hero">
      <div class="hero-top">
        <div class="brand"><img class="brand-logo" src="logo-white.png" alt="Reliance Operations &amp; Maintenance Services"></div>
        <div class="hero-actions">
          <button class="icon-btn" id="refreshBtn" aria-label="Refresh">${ICON.refresh}</button>
          <button class="avatar" id="userBtn" style="${u.picture ? `background-image:url('${h(u.picture)}')` : ''}">${u.picture ? '' : h(initials)}</button>
        </div>
      </div>
      ${S.offline ? '<div class="live stale"><i></i>Offline · saved data</div>' : ''}
      <div class="greet">${greeting()}${u.name ? ', ' + h(String(u.name).split(/\s+/)[0]) : ''}</div>
      <h2>${h(d.dataAsOf || 'Fleet Status')}</h2>
      ${u.role ? `<div class="role-line"><span class="role-tag">${h(u.role)}</span>${(u.projects || []).length ? `<span>${h(u.projects.join(' · '))}</span>` : ''}</div>` : ''}
    </header>`;
  }
  function greeting() {
    const hr = new Date().getHours();
    return hr < 5 ? 'Working late' : hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
  }
  // Entrance animation: numbers count up and the availability ring fills
  function animateIn() {
    if (S.tab !== 'overview') return;
    app.querySelectorAll('.t-val.num, .ring-c b, .mix-row b.num, .metric b.num').forEach(el => {
      const m = el.textContent.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/); if (!m) return;
      const target = parseFloat(m[2]), dec = (m[2].split('.')[1] || '').length, t0 = performance.now(), dur = 950;
      const step = t => { const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3); el.textContent = m[1] + (target * e).toFixed(dec) + m[3]; if (p < 1) requestAnimationFrame(step); };
      el.textContent = m[1] + (0).toFixed(dec) + m[3]; requestAnimationFrame(step);
    });
    const arc = $('#ringArc');
    if (arc) { const full = arc.getAttribute('stroke-dasharray'), c = full.split(' ')[1]; arc.style.transition = 'none'; arc.setAttribute('stroke-dasharray', '0 ' + c);
      requestAnimationFrame(() => requestAnimationFrame(() => { arc.style.transition = 'stroke-dasharray 1.1s cubic-bezier(.2,.8,.2,1)'; arc.setAttribute('stroke-dasharray', full); })); }
  }
  function markInboxSeen() {
    S.inboxShownSeen = S.inboxSeen;
    S.inboxSeen = Math.max(S.inboxSeen, ...(S.inbox || []).map(i => i.id));
    store.set('inboxSeen', S.inboxSeen);
    if (navigator.clearAppBadge) navigator.clearAppBadge().catch(() => {});
  }

  /* ---------------- overview ---------------- */
  function counts(units) {
    const c = { all: units.length, trip: 0, rfr: 0, garage: 0, idle: 0, service: 0, other: 0 };
    units.forEach(u => { c[u.statusKey] = (c[u.statusKey] || 0) + 1; });
    return c;
  }
  function kpi(label) { return (S.data.kpis || []).find(k => k.label === label); }

  function viewOverview() {
    const d = S.data, c = counts(d.units);
    const avail = kpi('FLEET AVAILABILITY'), util = kpi('UTILISATION');
    const availPct = parseFloat(avail ? avail.value : 0) || 0;
    const R = 46, C = 2 * Math.PI * R;
    const mixKeys = ['trip', 'rfr', 'garage', 'idle', 'service'];
    const total = d.units.length || 1;

    const tiles = (d.kpis || []).filter(k => KPI_STATUS[k.label]).map(k => {
      const key = KPI_STATUS[k.label];
      return `<button class="card tile s-${key}" data-status="${key}"><div class="t-label">${h(k.label)}</div><div class="t-val num">${h(k.value)}</div><div class="t-note">${h(k.note.replace(/^[\d.]+% of fleet\s*·\s*/, ''))}</div></button>`;
    }).join('');
    const totalK = kpi('TOTAL FLEET');
    const totalTile = totalK ? `<button class="card tile" data-status="all" style="background:#0b1f3a;color:#fff"><div class="t-label" style="color:#93c5fd">${h(totalK.label)}</div><div class="t-val num">${h(totalK.value)}</div><div class="t-note" style="color:#cbd5e1">${h(totalK.note)}</div></button>` : '';
    const secondary = (d.kpis || []).filter(k => !KPI_STATUS[k.label] && k.label !== 'TOTAL FLEET' && k.label !== 'FLEET AVAILABILITY');

    // project status bars from units
    const byProj = {};
    d.units.forEach(u => { const p = u.projectBase || '—'; (byProj[p] = byProj[p] || []).push(u); });
    const projects = (d.projects || []).filter(p => !p.isTotal && (+p.totalActive > 0));
    const totalRow = (d.projects || []).find(p => p.isTotal);

    const att = (d.attention || []).map(sec => {
      const valIdx = sec.headers.findIndex(x => /time|days/i.test(x));
      const subIdx = sec.headers.findIndex(x => /driver|location/i.test(x));
      const projIdx = sec.headers.findIndex(x => /project/i.test(x));
      return `<div class="card att"><div class="att-h"><span class="dot"></span>${h(titleCase(sec.title))}</div>
        ${sec.rows.map(r => `<button class="att-row" data-unit="${h(r[0])}">
          <div class="att-unit">${h(r[0])}</div>
          <div><div class="att-sub ar">${h(r[subIdx] || '')}</div><div class="att-sub">${h(r[projIdx] || '—')}</div></div>
          <div class="att-val">${h(r[valIdx] || '')}${/^\d+$/.test(r[valIdx] || '') ? ' days' : ''}</div></button>`).join('')}
      </div>`;
    }).join('');

    return `${heroHtml()}
      <div class="card overview-card">
        <div class="ring">
          <svg viewBox="0 0 112 112"><circle cx="56" cy="56" r="${R}" fill="none" stroke="#e2e8f0" stroke-width="12"/>
          <circle id="ringArc" cx="56" cy="56" r="${R}" fill="none" stroke="#2563eb" stroke-width="12" stroke-linecap="round"
            stroke-dasharray="${(C * availPct / 100).toFixed(1)} ${C.toFixed(1)}"/></svg>
          <div class="ring-c"><div><b class="num">${h(avail ? avail.value : '—')}</b><span>Availability</span></div></div>
        </div>
        <div class="mix-rows">
          <div class="mix-row"><i style="background:#0b1f3a"></i><span>Total fleet</span><b class="num">${h(totalK ? totalK.value : c.all)}</b></div>
          <div class="mix-row"><i style="background:#2563eb"></i><span>Utilisation</span><b class="num">${h(util ? util.value : '—')}</b></div>
          <div class="mix-row"><i style="background:#16a34a"></i><span>Working now</span><b class="num">${c.trip + c.rfr}</b></div>
        </div>
        <div class="mixbar">${mixKeys.map(k => `<span style="width:${(c[k] / total * 100).toFixed(2)}%;background:${COLORS[k]}"></span>`).join('')}</div>
      </div>
      ${installBanner()}
      <div class="section" style="padding-top:4px"><div class="tiles">${tiles}${totalTile}</div></div>
      <div class="section"><div class="section-h"><h3>Key metrics</h3></div>
        <div class="chips-scroll">${secondary.map(k => `<div class="card metric"><b class="num">${h(k.value)}</b><span>${h(titleCase(k.label))}</span></div>`).join('')}</div>
      </div>
      <div class="section"><div class="section-h"><h3>Projects</h3>${totalRow ? `<span class="link">${h(totalRow.totalActive)} active · ${totalRow.utilisationPct}%</span>` : ''}</div>
        ${projects.map(p => {
          const us = byProj[p.project] || [], pc = counts(us), n = us.length || 1;
          return `<button class="card proj" data-project="${h(p.project)}">
            <div class="proj-top"><div class="proj-name">${h(p.project)}</div><div class="proj-util num">${p.utilisationPct}%<small>util.</small></div></div>
            <div class="proj-bar">${mixKeys.map(k => `<span style="width:${(pc[k] / n * 100).toFixed(2)}%;background:${COLORS[k]}"></span>`).join('')}</div>
            <div class="proj-meta"><span><b>${h(p.totalActive)}</b> active</span><span><b>${h(p.rfrOpen)}</b> RFR open</span><span><b>${h(p.maintenance)}</b> maint.</span><span><b>${h(p['24hRest'] || p.h24Rest || '0')}</b> 24H rest</span></div>
          </button>`;
        }).join('')}
      </div>
      <div class="section"><div class="section-h"><h3>Needs attention</h3></div>${att || '<div class="empty">Nothing flagged</div>'}</div>
      <div style="height:12px"></div>`;
  }
  function titleCase(s) {
    return String(s).toLowerCase().replace(/\b([a-z])/g, m => m.toUpperCase()).replace(/\bRfr\b/g, 'RFR').replace(/\b24h\b/gi, '24H').replace(/\(trucks\)/i, '(trucks)');
  }
  function installBanner() {
    if (isStandalone() || store.get('installDismissed', false)) return '';
    if (S.installEvt) return `<div class="card install"><div>${ICON.share}</div><div><b>Install ROMS Fleet</b>Add it to your home screen</div><button class="btn small" id="installBtn">Install</button><button class="x" id="installX">×</button></div>`;
    if (isIOS) return `<div class="card install"><div>${ICON.share}</div><div><b>Install on iPhone</b>Tap Share, then “Add to Home Screen”</div><button class="x" id="installX">×</button></div>`;
    return '';
  }

  /* ---------------- units ---------------- */
  function filteredUnits() {
    const f = S.f, q = f.q.trim().toLowerCase();
    return S.data.units.filter(u =>
      (f.status === 'all' || u.statusKey === f.status) &&
      (f.type === 'all' || u.type === f.type) &&
      (f.project === 'all' || u.projectBase === f.project || (f.project === '—' && !u.projectBase)) &&
      (!q || [u.unit, u.paired, u.driver, u.activeWo, u.project, u.latestOpenRfr, u.garageLocation, (u.issues || []).join(' ')].join(' ').toLowerCase().indexOf(q) >= 0));
  }
  function unitCard(u) {
    const notes = (S.data.noteCounts || {})[u.unit];
    return `<button class="card unit s-${u.statusKey}" data-unit="${h(u.unit)}">
      <div class="unit-id">${h(u.unit)}</div>
      <div>${pill(u.statusKey, statusOf(u.statusKey).short)}</div>
      <div class="unit-line"><span class="ar">${h(u.driver || 'No driver')}</span></div>
      <div class="unit-line">
        <span class="muted">${h(u.type)}</span>
        ${u.projectBase ? `<span class="tag">${h(u.projectBase)}</span>` : ''}${u.rest ? '<span class="tag rest">24H Rest</span>' : ''}
        ${notes ? `<span class="tag tnote">${notes} note${notes > 1 ? 's' : ''}</span>` : ''}
        <span class="muted" style="margin-left:auto">${h(u.timeInStatus)}</span>
      </div>
      ${u.statusKey === 'garage' && u.garageLocation ? `<div class="unit-line"><span class="muted">${h(u.daysInGarage)} days in garage ·</span><span class="muted ar">${h(u.garageLocation)}</span></div>` : ''}
      ${(u.issues || []).length && (u.statusKey === 'garage' || u.statusKey === 'rfr') ? `<div class="unit-line why"><span class="ar no-tr">${h(u.issues.slice(0, 2).join('، '))}</span>${u.issues.length > 2 ? `<em>+${u.issues.length - 2}</em>` : ''}</div>` : ''}
    </button>`;
  }
  function viewUnits() {
    const all = S.data.units;
    const base = all.filter(u => (S.f.type === 'all' || u.type === S.f.type) && (S.f.project === 'all' || u.projectBase === S.f.project || (S.f.project === '—' && !u.projectBase)));
    const c = counts(base);
    const list = filteredUnits();
    const projects = Array.from(new Set(all.map(u => u.projectBase || '—'))).sort((a, b) => a === '—' ? 1 : b === '—' ? -1 : a.localeCompare(b));
    return `<div class="sticky">
      <div class="page-title">Units <small>${list.length} of ${all.length}</small></div>
      <label class="search">${ICON.search}<input id="q" type="search" placeholder="Unit, driver, WO, RFR…" value="${h(S.f.q)}" autocomplete="off"></label>
      <div class="chips">
        <button class="chip ${S.f.status === 'all' ? 'on' : ''}" data-fs="all">All <em>${c.all}</em></button>
        ${STATUS.map(s => `<button class="chip s-${s.key} ${S.f.status === s.key ? 'on' : ''}" data-fs="${s.key}">${s.short} <em>${c[s.key] || 0}</em></button>`).join('')}
      </div>
      <div class="filters2">
        <div class="seg">${['Truck', 'Trailer'].map(t => `<button data-ft="${t}" class="${S.f.type === t ? 'on' : ''}">${t}s</button>`).join('')}</div>
        <select class="select" id="fp"><option value="all">All projects</option>${projects.map(p => `<option ${S.f.project === p ? 'selected' : ''} value="${h(p)}">${p === '—' ? 'No project' : h(p)}</option>`).join('')}</select>
      </div>
    </div>
    <div class="list" id="unitList">${list.slice(0, S.limit).map(unitCard).join('') || '<div class="empty">No units match</div>'}</div>
    ${list.length > S.limit ? `<button class="more" id="moreBtn">Show ${Math.min(80, list.length - S.limit)} more</button>` : ''}
    <div style="height:16px"></div>`;
  }
  function refreshUnitList() {
    const list = filteredUnits();
    $('#unitList').innerHTML = list.slice(0, S.limit).map(unitCard).join('') || '<div class="empty">No units match</div>';
    const t = $('.page-title small'); if (t) t.textContent = list.length + ' of ' + S.data.units.length;
    const m = $('#moreBtn'); if (m) m.style.display = list.length > S.limit ? '' : 'none';
  }

  /* ---------------- alerts ---------------- */
  const FEED_FILTERS = [['me', 'For me'], ['all', 'All changes'], ['attn', 'Garage & RFR'], ['trip', 'Started trip'], ['idle', 'Went idle'], ['service', 'Service']];
  function viewInbox() {
    const items = S.inbox || [];
    const seen = S.inboxShownSeen == null ? S.inboxSeen : S.inboxShownSeen;
    const groups = [];
    items.forEach(e => { const k = dayLabel(e.ts || e.id); let g = groups[groups.length - 1]; if (!g || g.k !== k) groups.push(g = { k: k, items: [] }); g.items.push(e); });
    return `<div class="sticky"><div class="page-title">Alerts ${items.length ? '<button class="link" id="clearInbox">Clear all</button>' : '<small>0 for you</small>'}</div>
      <div class="chips">${FEED_FILTERS.map(([k, l]) => `<button class="chip ${S.feedFilter === k ? 'on' : ''}" data-ff="${k}">${l}</button>`).join('')}</div></div>
      ${groups.map(g => `<div class="day">${h(g.k)}</div><div class="card group">${g.items.map(e => `
        <button class="ev ${e.id > seen ? 'new' : ''} ${e.kind === 'broadcast' ? 'bc' : ''}" ${e.unit ? `data-unit="${h(e.unit)}"` : ''}>
          <div class="ev-time">${hhmm(e.ts || e.id)}</div>
          <div><div class="ev-title">${e.kind === 'broadcast' ? `<span class="bc-ico">${ICON.mega}</span>` : ''}${h(e.title)}</div>
            ${e.from ? `<div class="ev-flow">${pill(statusKeyOf(e.from), statusOf(statusKeyOf(e.from)).short)}<span class="arrow">→</span>${pill(e.toKey, statusOf(e.toKey).short)}</div>` : ''}
            <div class="ev-sub">${h(e.body)}</div></div>
        </button>`).join('')}</div>`).join('') || `<div class="empty">Nothing for you yet.<br>${h(whatYouGet())}</div>`}
      <div style="height:16px"></div>`;
  }
  function statusKeyOf(s) {
    s = String(s || '');
    if (/RFR/i.test(s) && /trip/i.test(s)) return 'rfr';
    if (/garage|maint/i.test(s)) return 'garage';
    if (/idle/i.test(s)) return 'idle';
    if (/service/i.test(s)) return 'service';
    if (/trip/i.test(s)) return 'trip';
    return 'other';
  }
  function whatYouGet() {
    const r = (S.user || {}).role;
    const base = 'You get changes on trucks with a follow-up';
    if (r === 'Supervisor') return base + ', plus every change on trucks in your projects.';
    if (r === 'Operation') return base + ', plus trucks going Idle, or In Garage / RFR Open at الجراج.';
    if (r === 'Manager' || r === 'Section Head' || r === 'Owner') return base + ', plus the trucks and projects you choose in Settings.';
    if (r === 'VHO') return base + ', follow-ups assigned to you, plus the trucks you watch in Settings.';
    return base + '.';
  }
  function viewAlerts() {
    if (S.feedFilter === 'me') return viewInbox();
    const feed = (S.feed || []).filter(e => {
      if (S.feedFilter === 'all') return true;
      if (S.feedFilter === 'attn') return e.toKey === 'garage' || e.toKey === 'rfr';
      return e.toKey === S.feedFilter;
    });
    const groups = [];
    feed.forEach(e => { const k = dayLabel(e.ts); let g = groups[groups.length - 1]; if (!g || g.k !== k) groups.push(g = { k: k, items: [] }); g.items.push(e); });
    return `<div class="sticky"><div class="page-title">Alerts <small>${feed.length} changes</small></div>
      <div class="chips">${FEED_FILTERS.map(([k, l]) => `<button class="chip ${S.feedFilter === k ? 'on' : ''}" data-ff="${k}">${l}</button>`).join('')}</div></div>
      ${groups.map(g => `<div class="day">${h(g.k)}</div><div class="card group">${g.items.map(e => `
        <button class="ev ${e.ts > S.feedSeen ? 'new' : ''}" data-unit="${h(e.unit)}">
          <div class="ev-time">${hhmm(e.ts)}</div>
          <div><div class="ev-title">${h(e.unit)} <small>${h(e.type)}</small></div>
            <div class="ev-flow">${pill(e.fromKey, statusOf(e.fromKey).short)}<span class="arrow">→</span>${pill(e.toKey, statusOf(e.toKey).short)}</div>
            <div class="ev-sub">${h(changeDetail(e.change))}</div></div>
        </button>`).join('')}</div>`).join('') || '<div class="empty">No changes yet</div>'}
      <div style="height:16px"></div>`;
  }
  function changeDetail(c) {
    // "Idle – No WO → On Trip (WO-2612-01211) · after 6 Hours" → "WO-2612-01211 · after 6 Hours"
    const m = String(c || '').split('→'); const tail = m.length > 1 ? m.slice(1).join('→') : c;
    const wo = (tail.match(/\(([^)]+)\)/) || [])[1] || '';
    const after = (tail.match(/·\s*(.+)$/) || [])[1] || '';
    return [wo, after].filter(Boolean).join(' · ') || c;
  }

  /* ---------------- follow-ups / notes ---------------- */
  function viewNotesShell() {
    return `<div class="sticky"><div class="page-title">Follow-ups <small id="fuCount"></small></div></div><div id="notesBody" class="loading">Loading notes…</div>`;
  }
  async function loadNotes() {
    try {
      const j = await api('notes'); S.notes = j.data;
      if (S.tab === 'notes') renderNotes();
    } catch (e) { const b = $('#notesBody'); if (b) b.innerHTML = `<div class="empty">${h(e.message)}</div>`; }
  }
  function noteHtml(n) {
    const canDel = S.user && (perms().isOwner || (S.user.email || '').toLowerCase() === (n.authorEmail || '').toLowerCase());
    const canClose = perms().canCloseFollowup || (n.assignedTo && n.assignedTo === (S.user.email || '').toLowerCase());
    return `<div class="note ${n.done ? 'done' : ''}">
      <div class="note-top">
        <button class="note-unit link" data-unit="${h(n.unit)}">${h(n.unit)}</button>
        <div class="note-actions">
          ${n.kind === 'followup' ? (canClose ? `<button class="check ${n.done ? 'on' : ''}" data-done="${h(n.id)}" data-val="${n.done ? 0 : 1}" aria-label="Mark done">${n.done ? ICON.check : ''}</button>` : `<span class="tag fu">${n.done ? 'Follow-up · done' : 'Follow-up'}</span>`) : '<span class="tag tnote">Note</span>'}
        </div>
      </div>
      <div class="note-text">${h(n.text)}</div>
      ${n.kind === 'followup' && (n.assignedTo || n.due) ? `<div class="note-assign ${!n.done && n.due && n.due < todayStr() ? 'late' : ''}">${n.assignedTo ? '→ ' + h(n.assignedName || n.assignedTo) : ''}${n.assignedTo && n.due ? ' · ' : ''}${n.due ? (!n.done && n.due < todayStr() ? 'Overdue · was due ' : 'Due ') + h(fmtDue(n.due)) : ''}</div>` : ''}
      <div class="note-meta">${h(n.author)} · ${h(to12(n.time))}${n.done ? ` · done by ${h(n.doneBy)} ${h(to12(n.doneAt))}` : ''}
        ${canDel ? ` · <button class="link" data-del="${h(n.id)}">Delete</button>` : ''}</div>
    </div>`;
  }
  function renderNotes() {
    const notes = S.notes || [];
    const me = (S.user.email || '').toLowerCase();
    const mine = notes.filter(n => n.kind === 'followup' && !n.done && n.assignedTo === me);
    const open = notes.filter(n => n.kind === 'followup' && !n.done && n.assignedTo !== me);
    const rest = notes.filter(n => !(n.kind === 'followup' && !n.done)).slice(0, 60);
    S.data.openFollowUps = open.length + mine.length;
    const c = $('#fuCount'); if (c) c.textContent = (open.length + mine.length) + ' open';
    const b = $('#notesBody'); if (!b) return;
    b.className = '';
    const p = perms();
    b.innerHTML = `${mine.length ? `<div class="section"><div class="section-h"><h3>Assigned to me</h3><span class="link">${mine.length}</span></div><div class="card">${mine.map(noteHtml).join('')}</div></div>` : ''}
      <div class="section"><div class="section-h"><h3>Open follow-ups</h3></div>
        ${open.length ? `<div class="card">${open.map(noteHtml).join('')}</div>` : `<div class="card empty">No open follow-ups.${p.canFollowup ? ' Add one from any truck’s page.' : ''}</div>`}
        <div class="hint" style="padding:8px 4px 0">Everyone is notified about status changes on trucks with a follow-up, until the follow-up is deleted.</div></div>
      <div class="section"><div class="section-h"><h3>Recent notes &amp; done</h3></div>
        ${rest.length ? `<div class="card">${rest.map(noteHtml).join('')}</div>` : '<div class="card empty">Nothing yet</div>'}</div>
      <div style="height:16px"></div>`;
    bindNotes(b);
  }
  /* ---------------- settings (everyone) ---------------- */
  function viewSettings() {
    const p = perms(), watch = (S.user && S.user.watch) || [], wproj = (S.user && S.user.watchProjects) || [];
    const allProjects = Array.from(new Set(S.data.units.map(x => x.projectBase).filter(Boolean))).sort();
    const trucks = S.data.units.filter(u => u.type === 'Truck').map(u => u.unit);
    const u = S.user || {};
    return `<div class="sticky"><div class="page-title">Settings</div></div>
      <div class="section" style="padding-top:12px"><div class="card set-user">
        <div class="avatar" style="${u.picture ? `background-image:url('${h(u.picture)}')` : ''}">${u.picture ? '' : h((u.name || u.email || '?').split(/\s+/).map(x => x[0]).join('').slice(0, 2).toUpperCase())}</div>
        <div><b>${h(u.name || '')}</b><span>${h(u.email || '')}</span><span class="role-tag dark">${h(u.role || '')}</span></div></div></div>
      <div class="section"><div class="section-h"><h3>Language</h3></div>
        <div class="lang-pick no-tr"><button data-lang="en" class="${I18N.ar ? '' : 'on'}">English</button><button data-lang="ar" class="${I18N.ar ? 'on' : ''}">العربية</button></div></div>
      <div class="section"><div class="section-h"><h3>My notifications</h3></div>
        <div class="card notif">
          <div class="notif-row"><div><b>${S.pushOn ? 'On for this phone' : 'Off on this phone'}</b><span>${h(whatYouGet())}</span></div>
            ${S.pushOn ? '<button class="btn ghost small" id="pushOffBtn">Turn off</button>' : (pushSupported() ? '<button class="btn small" id="pushOnBtn">Turn on</button>' : '')}</div>
          ${S.pushOn ? '<button class="link" id="pushTestBtn">Send me a test notification</button>' : (!pushSupported() && isIOS ? '<span class="hint">On iPhone: add ROMS Fleet to your Home Screen first, then open it from the icon.</span>' : '')}
        </div></div>
      ${p.canWatch ? `<div class="section"><div class="section-h"><h3>Trucks I watch</h3><span class="link">${watch.length}</span></div>
        <div class="card watch">
          <div class="watch-add"><input id="watchInput" list="truckList" placeholder="Add a truck number…" autocomplete="off"><button class="btn small" id="watchAddBtn">Watch</button>
            <datalist id="truckList">${trucks.map(t => `<option value="${h(t)}">`).join('')}</datalist></div>
          <div class="watch-list">${watch.length ? watch.map(w => { const u = S.data.units.find(x => x.unit === w);
            const sum = typesSummary('u:' + w);
            return `<span class="wchip s-${u ? u.statusKey : 'other'}"><button data-wset="u:${h(w)}">${h(w)}${sum ? `<small>${h(sum)}</small>` : ''}</button><button class="x" data-unwatch="${h(w)}" aria-label="Stop watching">×</button></span>`; }).join('')
            : '<span class="hint">You’ll be notified about every status change on the trucks you add here.</span>'}</div>
        </div></div>` : ''}
      ${(p.canWatchProjects !== undefined ? p.canWatchProjects : p.canWatch) ? `<div class="section"><div class="section-h"><h3>Projects I follow</h3><span class="link">${wproj.length}</span></div>
        <div class="card watch"><span class="hint">Tap a project to follow it. You'll be notified about status changes on its trucks and trailers.</span>
          <div class="watch-list">${allProjects.map(pr => { const on = wproj.indexOf(pr) >= 0, sum = on ? typesSummary('p:' + pr) : '';
            return `<button class="pchip ${on ? 'on' : ''}" ${on ? `data-wset="p:${h(pr)}"` : `data-wproj="${h(pr)}"`}>${on ? '✓ ' : ''}${h(pr)}${sum ? `<small>${h(sum)}</small>` : ''}</button>`; }).join('')}</div>
          <span class="hint">Tap a followed project or watched truck to choose which changes notify you.</span>
        </div></div>` : ''}
      ${p.canTimeAlerts ? (() => { const r = (S.user && S.user.alertRules) || {}; return `<div class="section"><div class="section-h"><h3>Time alerts</h3></div>
        <div class="card ta"><span class="hint">Get told once when a truck stays stuck too long. Leave a box empty to turn that alert off.</span>
          <label class="ta-row"><span>Idle for more than</span><input id="taIdle" type="number" min="0" inputmode="decimal" value="${r.idleHours || ''}" placeholder="—"><em>hours</em></label>
          <label class="ta-row"><span>In garage for more than</span><input id="taGarage" type="number" min="0" inputmode="decimal" value="${r.garageDays || ''}" placeholder="—"><em>days</em></label>
          <label class="ta-row"><span>RFR open (not in garage) for more than</span><input id="taRfr" type="number" min="0" inputmode="decimal" value="${r.rfrDays || ''}" placeholder="—"><em>days</em></label>
          <label class="ta-row"><span>Trucks</span><select id="taScope"><option value="all" ${r.scope !== 'mine' ? 'selected' : ''}>All trucks</option><option value="mine" ${r.scope === 'mine' ? 'selected' : ''}>Only my watched trucks & followed projects</option></select></label>
          <button class="btn small" id="taSave">Save time alerts</button>
        </div></div>`; })() : ''}
      <div class="section"><div class="card set-about"><span>Version ${APP_V}</span><span>last sync ${h(to12(S.data && S.data.lastSync) || '—')}</span></div>
        <button class="btn" style="background:#dc2626;width:100%;margin-top:12px" id="setOut">Sign out</button></div>
      <div style="height:16px"></div>`;
  }
  // Changing language restarts the app, so nothing is left half in one language
  async function switchLang(l) {
    const o = document.createElement('div'); o.className = 'boot no-tr'; o.dir = l === 'ar' ? 'rtl' : 'ltr';
    o.innerHTML = `<div class="splash"><img class="boot-logo" src="logo-white.png" alt="Reliance"><div class="boot-name">ROMS Fleet</div><div class="boot-bar"><i></i></div><div class="boot-sub">${l === 'ar' ? 'جاري إعادة تشغيل التطبيق بالعربية…' : 'Restarting in English…'}</div></div>`;
    document.body.appendChild(o);
    store.set('lang', l);
    try {
      const c = await caches.open('roms-auth'), r = await c.match('./__auth');   // notifications switch language too
      if (r) await c.put('./__auth', new Response(JSON.stringify(Object.assign(await r.json(), { lang: l })), { headers: { 'Content-Type': 'application/json' } }));
    } catch (e) { /* storage blocked */ }
    setTimeout(() => { history.replaceState(null, '', location.pathname + location.search); location.reload(); }, 700);
  }
  function settingsChanged() { if (S.tab === 'settings') { render.force = true; render.keepScroll = true; render(); } }
  function bindSettings() {
    const b = $('main');
    b.querySelectorAll('[data-lang]').forEach(x => x.onclick = () => { if ((x.dataset.lang === 'ar') !== I18N.ar) switchLang(x.dataset.lang); });
    $('#setOut').onclick = () => { if (confirm('Sign out of ROMS Fleet on this phone?')) signOut(); };
    const on = $('#pushOnBtn', b); if (on) on.onclick = enablePush;
    const off = $('#pushOffBtn', b); if (off) off.onclick = disablePush;
    const test = $('#pushTestBtn', b); if (test) test.onclick = () => api('testPush').then(() => toast('Test sent — check your notifications')).catch(e => toast(e.message));
    const add = $('#watchAddBtn', b), inp = $('#watchInput', b);
    if (add) {
      const go = () => {
        const v = inp.value.trim(); if (!v) return;
        const u = S.data.units.find(x => x.unit.toLowerCase() === v.toLowerCase());
        if (!u) return toast('No unit called ' + v);
        setWatch(u.unit, true);
      };
      add.onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); };
    }
    b.querySelectorAll('[data-unwatch]').forEach(x => x.onclick = e => { e.stopPropagation(); setWatch(x.dataset.unwatch, false); });
    b.querySelectorAll('[data-wproj]').forEach(x => x.onclick = () => setWatchProject(x.dataset.wproj, true));
    b.querySelectorAll('[data-wset]').forEach(x => x.onclick = e => { e.stopPropagation(); openWatchSettings(x.dataset.wset); });
    const ta = $('#taSave', b);
    if (ta) ta.onclick = async () => {
      const rules = { idleHours: $('#taIdle', b).value, garageDays: $('#taGarage', b).value, rfrDays: $('#taRfr', b).value, scope: $('#taScope', b).value };
      try { const j = await api('alertRules', { rules: rules }); S.user = Object.assign({}, S.user, j.user); store.set('user', S.user); toast('Time alerts saved'); settingsChanged(); }
      catch (e) { toast(e.message); }
    };
  }
  function openWatchSettings(key) {
    const isUnit = key.indexOf('u:') === 0, name = key.slice(2);
    let sel = typesFor(key).slice();
    const m = document.createElement('div'); m.className = 'menu';
    const draw = () => {
      m.innerHTML = `<div class="menu-panel">
        <b style="font-size:18px">${isUnit ? 'Truck ' : ''}${h(name)}</b>
        <span class="hint">Notify me when ${isUnit ? 'this truck' : 'a truck or trailer in this project'}:</span>
        <div class="type-pick">${Object.keys(TYPE_LABEL).map(t => `<button class="tchip ${sel.indexOf(t) >= 0 ? 'on' : ''}" data-t="${t}">${sel.indexOf(t) >= 0 ? '✓ ' : ''}${TYPE_LABEL[t]}</button>`).join('')}</div>
        <div class="type-quick"><button class="link" data-q="problems">Problems only</button><button class="link" data-q="all">Everything</button></div>
        <button class="btn" id="wsSave">Save</button>
        ${isUnit ? '<button class="btn ghost" id="wsOpen">Open truck page</button>' : ''}
        <button class="btn ghost" style="color:#dc2626" id="wsStop">${isUnit ? 'Stop watching' : 'Stop following'}</button>
        <button class="btn ghost" id="wsCancel">Cancel</button></div>`;
      m.querySelectorAll('[data-t]').forEach(x => x.onclick = () => { const t = x.dataset.t; sel = sel.indexOf(t) >= 0 ? sel.filter(y => y !== t) : sel.concat(t); draw(); });
      m.querySelectorAll('[data-q]').forEach(x => x.onclick = () => { sel = x.dataset.q === 'all' ? Object.keys(TYPE_LABEL) : ['garage', 'rfr', 'idle']; draw(); });
      $('#wsCancel', m).onclick = () => m.remove();
      $('#wsSave', m).onclick = async () => {
        if (!sel.length) return toast('Pick at least one change');
        try { const j = await api('watchTypes', { key: key, types: sel }); S.user = Object.assign({}, S.user, j.user); store.set('user', S.user); m.remove(); toast('Saved'); settingsChanged(); }
        catch (e) { toast(e.message); }
      };
      const op = $('#wsOpen', m); if (op) op.onclick = () => { m.remove(); openUnit(name); };
      $('#wsStop', m).onclick = () => { m.remove(); isUnit ? setWatch(name, false) : setWatchProject(name, false); };
    };
    m.onclick = e => { if (e.target === m) m.remove(); };
    draw(); document.body.appendChild(m);
  }
  async function setWatchProject(project, on) {
    try {
      const j = await api('watchProject', { project: project, on: on });
      S.user = Object.assign({}, S.user, j.user); store.set('user', S.user);
      toast(on ? 'Following ' + project : 'Stopped following ' + project);
      settingsChanged();
    } catch (e) { toast(e.message); }
  }
  async function loadPeople() {
    const sel = $('#fuAssign'); if (!sel) return;
    try {
      if (!S.people) S.people = (await api('people')).data;
      const cur = sel.value;
      sel.innerHTML = '<option value="">No one (everyone sees it)</option>' + S.people.map(p => `<option value="${h(p.email)}">${h(p.name)} · ${h(p.role)}</option>`).join('');
      sel.value = cur;
    } catch (e) { /* keep default */ }
  }
  async function setWatch(unit, on) {
    try {
      const j = await api('watch', { unit: unit, on: on });
      S.user = Object.assign({}, S.user, j.user); store.set('user', S.user);
      toast(on ? 'Watching ' + unit : 'Stopped watching ' + unit);
      settingsChanged();
      const wb = $('#shWatch'); if (wb && sheet.dataset.unit === unit) wb.classList.toggle('on', on);
    } catch (e) { toast(e.message); }
  }
  function bindNotes(root) {
    root.querySelectorAll('[data-done]').forEach(el => el.onclick = async e => {
      e.stopPropagation();
      try { const j = await api('setNoteDone', { id: el.dataset.done, done: el.dataset.val === '1' }); S.notes = j.data; afterNotesChange(); toast(el.dataset.val === '1' ? 'Marked done' : 'Reopened'); }
      catch (err) { toast(err.message); }
    });
    root.querySelectorAll('[data-del]').forEach(el => el.onclick = async e => {
      e.stopPropagation();
      if (!confirm('Delete this note?')) return;
      try { const j = await api('deleteNote', { id: el.dataset.del }); S.notes = j.data; afterNotesChange(); toast('Deleted'); }
      catch (err) { toast(err.message); }
    });
    root.querySelectorAll('[data-unit]').forEach(el => el.onclick = () => openUnit(el.dataset.unit));
  }
  function afterNotesChange() {
    const nc = {}; (S.notes || []).forEach(n => { nc[n.unit] = (nc[n.unit] || 0) + 1; });
    S.data.noteCounts = nc; S.data.openFollowUps = (S.notes || []).filter(n => n.kind === 'followup' && !n.done).length;
    store.set('snapshot', S.data);
    if (S.tab === 'notes') renderNotes();
    const badge = $('[data-tab="notes"] .badge'), fu = S.data.openFollowUps;
    const btn = $('[data-tab="notes"]');
    if (btn) { if (badge) badge.remove(); if (fu) btn.insertAdjacentHTML('beforeend', `<span class="badge">${fu}</span>`); }
    if (sheet.classList.contains('open') && sheet.dataset.unit) renderUnitNotes(sheet.dataset.unit);
  }

  /* ---------------- unit sheet ---------------- */
  let unitDetail = null;
  function openUnit(id) {
    const u = S.data.units.find(x => x.unit === id);
    sheet.dataset.unit = id;
    unitDetail = null;
    sheet.innerHTML = unitSheetHtml(id, u);
    sheet.classList.add('open'); sheet.setAttribute('aria-hidden', 'false'); sheet.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    if (location.hash !== '#unit=' + encodeURIComponent(id)) history.pushState({ unit: id }, '', '#unit=' + encodeURIComponent(id));
    bindSheet();
    startGps(id);
    api('unit', { unit: id }).then(j => {
      if (sheet.dataset.unit !== id) return;
      unitDetail = j.data;
      fillUnitExtras();
    }).catch(e => { const x = $('#uHist'); if (x) x.innerHTML = `<div class="empty">${h(e.message)}</div>`; });
  }
  function closeSheet() {
    stopGps();
    sheet.classList.remove('open'); sheet.setAttribute('aria-hidden', 'true'); sheet.dataset.unit = '';
    document.body.style.overflow = '';
  }
  window.addEventListener('popstate', () => { if (sheet.classList.contains('open')) closeSheet(); });

  /* ---------------- live GPS (ETIT) ---------------- */
  const GPS = { unit: '', timer: null, last: null, mini: null, miniMk: null, full: null, fullMk: null, busy: false };
  let leafletP = null;
  function loadLeaflet() {
    if (window.L) return Promise.resolve();
    if (leafletP) return leafletP;
    leafletP = new Promise((ok, bad) => {
      const css = document.createElement('link'); css.rel = 'stylesheet';
      css.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'; document.head.appendChild(css);
      const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
      s.onload = () => ok(); s.onerror = () => { leafletP = null; bad(new Error('Map could not load')); }; document.head.appendChild(s);
    });
    return leafletP;
  }
  const TILE = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
  const truckIcon = p => L.divIcon({ className: 'gps-pin ' + (p.speed > 3 ? 'moving' : p.ign === 'on' ? 'on' : 'off'),
    html: '<span></span>', iconSize: [22, 22], iconAnchor: [11, 11] });
  function gpsText(p) {
    if (!p) return '';
    const moving = p.speed > 3;
    return `${moving ? `<b class="gps-speed">${Math.round(p.speed)} km/h</b>` : `<b>${p.ign === 'on' ? 'Stopped · engine on' : 'Parked'}</b>`}
      <span class="muted">Last signal ${h(to12(p.time))}${p.via ? ' · via ' + h(p.via) : ''}${p.seen && Date.now() - p.seen > 120000 ? ` · <span class="gps-stale">live feed paused since ${h(hhmm(p.seen))}</span>` : ''}</span>`;
  }
  function startGps(unit) {
    stopGps(); GPS.unit = unit; GPS.last = null;
    const tick = async () => {
      if (GPS.unit !== unit) return;
      if (document.visibilityState !== 'hidden' && !GPS.busy) {
        GPS.busy = true;
        try {
          const j = await api('gps', { units: [unit] });
          if (GPS.unit !== unit) return;
          const p = j.data && j.data.pos && j.data.pos[unit];
          GPS.last = p || null; GPS.errors = (j.data && j.data.errors) || [];
          drawGps();
        } catch (e) { const i = $('#gpsInfo'); if (i && !GPS.last) i.innerHTML = `<span class="gps-dot off"></span><b>Live location</b><span class="muted">${h(e.message)}</span>`; }
        finally { GPS.busy = false; }
      }
      GPS.timer = setTimeout(tick, 5000);
    };
    tick();
    const card = $('#gpsCard'); if (card) card.onclick = () => openGpsFull();
  }
  function stopGps() {
    clearTimeout(GPS.timer); GPS.timer = null; GPS.unit = '';
    if (GPS.mini) { GPS.mini.remove(); GPS.mini = null; GPS.miniMk = null; }
    closeGpsFull();
  }
  async function drawGps() {
    const info = $('#gpsInfo'), box = $('#gpsMini'), p = GPS.last;
    if (!p) {
      if (box) box.innerHTML = '<div class="gps-wait">No GPS signal for this unit</div>';
      if (info) info.innerHTML = `<span class="gps-dot off"></span><b>Live location</b><span class="muted">${GPS.errors && GPS.errors.length ? 'GPS service: ' + h(GPS.errors[0]) : 'Not found on ETIT'}</span>`;
      return;
    }
    if (info) info.innerHTML = `<span class="gps-dot ${p.speed > 3 ? 'moving' : ''}"></span>${gpsText(p)}<span class="gps-open">Full map ›</span>`;
    try { await loadLeaflet(); } catch (e) { if (box) box.innerHTML = `<div class="gps-wait">${h(e.message)}</div>`; return; }
    if (!GPS.unit) return;
    const ll = [p.lat, p.lon];
    if (box && !GPS.mini) {
      box.innerHTML = '';
      GPS.mini = L.map(box, { zoomControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false, boxZoom: false, keyboard: false, touchZoom: false, tap: false, attributionControl: false }).setView(ll, 14);
      L.tileLayer(TILE, { maxZoom: 19 }).addTo(GPS.mini);
      GPS.miniMk = L.marker(ll, { icon: truckIcon(p), interactive: false }).addTo(GPS.mini);
    } else if (GPS.mini) { GPS.miniMk.setLatLng(ll).setIcon(truckIcon(p)); GPS.mini.panTo(ll, { animate: true }); }
    if (GPS.full) {
      GPS.fullMk.setLatLng(ll).setIcon(truckIcon(p));
      if (GPS.follow) GPS.full.panTo(ll, { animate: true });
      const fi = $('#gpsFullInfo'); if (fi) fi.innerHTML = gpsText(p);
      const gm = $('#gpsGmaps'); if (gm) gm.href = `https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lon}`;
    }
  }
  async function openGpsFull() {
    const p = GPS.last; if (!p || GPS.full) return;
    const u = S.data.units.find(x => x.unit === GPS.unit) || {};
    const w = document.createElement('div'); w.className = 'gps-full'; w.id = 'gpsFull';
    w.innerHTML = `<div class="gps-top"><button class="icon-btn" id="gpsClose" aria-label="Close">${ICON.back}</button>
        <div><b>${h(GPS.unit)}</b><span class="ar">${h(u.driver || '')}</span></div>
        <button class="icon-btn" id="gpsCenter" aria-label="Center on truck">◎</button></div>
      <div class="gps-map" id="gpsFullMap"></div>
      <div class="gps-bottom"><div id="gpsFullInfo">${gpsText(p)}</div>
        <a class="btn small" id="gpsGmaps" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lon}">Google Maps</a></div>`;
    document.body.appendChild(w);
    $('#gpsClose', w).onclick = closeGpsFull;
    try { await loadLeaflet(); } catch (e) { $('#gpsFullMap', w).innerHTML = `<div class="gps-wait">${h(e.message)}</div>`; return; }
    if (!document.body.contains(w)) return;
    GPS.follow = true;
    GPS.full = L.map('gpsFullMap', { zoomControl: true, attributionControl: true }).setView([p.lat, p.lon], 15);
    L.tileLayer(TILE, { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(GPS.full);
    GPS.fullMk = L.marker([p.lat, p.lon], { icon: truckIcon(p) }).addTo(GPS.full);
    GPS.full.on('dragstart', () => { GPS.follow = false; });
    $('#gpsClose', w).onclick = closeGpsFull;
    $('#gpsCenter', w).onclick = () => { GPS.follow = true; if (GPS.last) GPS.full.setView([GPS.last.lat, GPS.last.lon], Math.max(GPS.full.getZoom(), 15)); };
  }
  function closeGpsFull() {
    if (GPS.full) { GPS.full.remove(); GPS.full = null; GPS.fullMk = null; }
    const w = $('#gpsFull'); if (w) w.remove();
  }

  // Egyptian mobile 01xxxxxxxxx → 201xxxxxxxxx for WhatsApp
  const waNumber = p => { const d = String(p).replace(/\D/g, ''); return d.indexOf('20') === 0 && d.length === 12 ? d : d.indexOf('0') === 0 ? '2' + d : d; };
  function openPhone(p, unit) {
    const u = S.data.units.find(x => x.unit === unit) || {};
    const m = document.createElement('div'); m.className = 'menu';
    m.innerHTML = `<div class="menu-panel">
      <b style="font-size:20px;letter-spacing:.5px">${h(p)}</b>
      ${u.driver ? `<span class="hint ar">${h(u.driver)}</span>` : ''}
      <a class="btn" href="tel:${h(String(p).replace(/[^\d+]/g, ''))}">${ICON.phone} Call</a>
      <a class="btn wa" href="https://wa.me/${waNumber(p)}" target="_blank" rel="noopener">${ICON.wa} WhatsApp</a>
      <button class="btn ghost" id="phCopy">Copy number</button>
      <button class="btn ghost" id="phCancel">Cancel</button></div>`;
    m.onclick = e => { if (e.target === m) m.remove(); };
    $('#phCancel', m).onclick = () => m.remove();
    $('#phCopy', m).onclick = () => {
      const done = () => { toast('Number copied'); m.remove(); };
      if (navigator.clipboard) navigator.clipboard.writeText(p).then(done, () => { prompt('Copy the number', p); m.remove(); });
      else { prompt('Copy the number', p); m.remove(); }
    };
    m.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setTimeout(() => m.remove(), 300)));
    document.body.appendChild(m);
  }
  function field(label, val, cls) {
    return `<div class="field ${cls || ''}"><label>${h(label)}</label><div>${val || '<span style="color:#94a3b8">—</span>'}</div></div>`;
  }
  function unitSheetHtml(id, u) {
    if (!u) return `<div class="sh-head"><div class="sh-nav"><button class="icon-btn" id="shBack">${ICON.back}</button></div><div class="sh-title"><h2>${h(id)}</h2></div></div><div class="empty">This unit isn't on the Fleet Status board.</div>`;
    const pairedLink = u.paired && S.data.units.some(x => x.unit === u.paired) ? `<a href="#" data-open="${h(u.paired)}">${h(u.paired)} ›</a>` : h(u.paired);
    return `<div class="sh-head">
        <div class="sh-nav"><button class="icon-btn" id="shBack" aria-label="Back">${ICON.back}</button>
          <div class="sh-actions">${perms().canWatch ? `<button class="icon-btn watch-btn ${((S.user && S.user.watch) || []).indexOf(u.unit) >= 0 ? 'on' : ''}" id="shWatch" aria-label="Watch this truck">${ICON.alerts}</button>` : ''}
          <button class="icon-btn" id="shShare" aria-label="Share">${ICON.share}</button></div></div>
        <div class="sh-title"><h2>${h(u.unit)}</h2><span>${h(u.type)}${u.paired ? ' · paired with ' + h(u.paired) : ''}</span></div>
        <div class="sh-status">${pill(u.statusKey, u.status)}<span class="since">for ${h(u.timeInStatus)}</span>${u.rest ? '<span class="tag rest">24H Rest</span>' : ''}</div>
      </div>
      <div class="sh-wrap">
      <div class="section"><button class="card gps" id="gpsCard" aria-label="Open live map">
        <div class="gps-mini" id="gpsMini"><div class="gps-wait">Finding ${h(u.unit)}…</div></div>
        <div class="gps-info" id="gpsInfo"><span class="gps-dot"></span><b>Live location</b><span class="muted">connecting…</span></div>
      </button></div>
      <div class="section"><div class="card grid2">
        ${field('Project', h(u.projectBase))}
        ${field('Paired unit', pairedLink)}
        ${field('Driver', u.driver ? `<span class="ar">${h(u.driver)}</span>` : '', 'wide')}
        ${field((u.phones || []).length > 1 ? 'Driver phones' : 'Driver phone', (u.phones || []).map(p => `<button class="phone" data-phone="${h(p)}">${ICON.phone}${h(p)}</button>`).join('') || (u.driver ? '<span class="miss">No phone number in WYZ</span>' : ''), 'wide')}
        <div class="field" id="fSup"><label>Supervisor</label><div>…</div></div>
        <div class="field" id="fHr"><label>HR code</label><div>…</div></div>
        ${field('Active WO', h(u.activeWo))}
        ${field('WO start', h(to12(u.woStart)))}
        ${field('Latest open RFR', h(u.latestOpenRfr))}
        ${field('Days in garage', h(u.daysInGarage))}
        ${field('Garage location', u.garageLocation ? `<span class="ar">${h(u.garageLocation)}</span>` : '', 'wide')}
        ${field('Last change', h(to12(u.lastLog)), 'wide')}
      </div></div>
      <div class="section"><div class="section-h"><h3>Notes &amp; follow-ups</h3></div>
        <div class="card">${canNoteOn(u) ? `<div class="compose">
          <textarea id="noteText" placeholder="Add a note about ${h(u.unit)}…" maxlength="1000"></textarea>
          <div class="compose-row">${perms().canFollowup ? '<div class="seg" id="noteKind"><button data-k="note" class="on">Note</button><button data-k="followup">Follow-up</button></div>' : '<span class="hint">Note</span>'}
          <button class="btn small" id="noteSave">Save</button></div>
          ${perms().canFollowup ? `<div class="fu-extra" id="fuExtra" style="display:none">
            <label>Assign to<select id="fuAssign"><option value="">No one (everyone sees it)</option></select></label>
            <label>Due date<input id="fuDue" type="date" min="${todayStr()}"></label></div>
            <span class="hint">A follow-up notifies everyone about every status change on this truck.</span>` : ''}
        </div>` : (perms().canNote === 'projects' ? '<div class="hint pad">You can add notes to trucks in your projects only.</div>' : '')}<div id="uNotes"><div class="loading">Loading…</div></div></div>
      </div>
      <div class="section"><div class="section-h"><h3>Open RFRs</h3></div><div class="card" id="uRfr"><div class="loading">Loading…</div></div></div>
      <div class="section"><div class="section-h"><h3>Status history</h3></div><div class="card" id="uHist"><div class="loading">Loading…</div></div></div>
      <div style="height:calc(30px + var(--safe-b))"></div></div>`;
  }
  function bindSheet() {
    const back = $('#shBack');
    if (back) back.onclick = () => {
      if (history.state && history.state.unit) history.back();
      else { closeSheet(); history.replaceState(null, '', location.pathname + '#' + S.tab); }
    };
    const wb = $('#shWatch');
    if (wb) wb.onclick = () => setWatch(sheet.dataset.unit, !wb.classList.contains('on'));
    const share = $('#shShare');
    if (share) share.onclick = () => {
      const u = S.data.units.find(x => x.unit === sheet.dataset.unit); if (!u) return;
      const text = `${u.unit}${u.paired ? ' + ' + u.paired : ''} — ${u.status} (${u.timeInStatus})\n${u.projectBase || ''} · ${u.driver || ''}${u.activeWo ? '\n' + u.activeWo : ''}${u.latestOpenRfr ? '\nRFR ' + u.latestOpenRfr : ''}`;
      if (navigator.share) navigator.share({ text: text }).catch(() => {});
      else navigator.clipboard.writeText(text).then(() => toast('Copied'));
    };
    sheet.querySelectorAll('[data-phone]').forEach(b => b.onclick = () => openPhone(b.dataset.phone, sheet.dataset.unit));
    sheet.querySelectorAll('[data-open]').forEach(a => a.onclick = e => { e.preventDefault(); history.replaceState(null, '', location.href); openUnit(a.dataset.open); });
    let kind = 'note';
    sheet.querySelectorAll('#noteKind button').forEach(b => b.onclick = () => {
      kind = b.dataset.k; sheet.querySelectorAll('#noteKind button').forEach(x => x.classList.toggle('on', x === b));
      const ex = $('#fuExtra'); if (ex) ex.style.display = kind === 'followup' ? '' : 'none';
      if (kind === 'followup') loadPeople();
    });
    const save = $('#noteSave');
    if (save) save.onclick = async () => {
      const t = $('#noteText'), text = t.value.trim();
      if (!text) return toast('Write something first');
      save.disabled = true; save.textContent = 'Saving…';
      try {
        const asg = $('#fuAssign'), due = $('#fuDue');
        const j = await api('addNote', { unit: sheet.dataset.unit, text: text, kind: kind,
          assignTo: kind === 'followup' && asg ? asg.value : '', due: kind === 'followup' && due ? due.value : '' });
        S.notes = j.data; t.value = ''; afterNotesChange(); toast(kind === 'followup' ? 'Follow-up added' : 'Note saved');
      } catch (e) { toast(e.message); }
      finally { save.disabled = false; save.textContent = 'Save'; }
    };
  }
  function fillUnitExtras() {
    const d = unitDetail; if (!d) return;
    const sup = $('#fSup div'), hr = $('#fHr div');
    if (sup) sup.textContent = (d.pm && d.pm.supervisor) || '—';
    if (hr) hr.textContent = (d.pm && d.pm.hrCode) || '—';
    if (d.notes) { S.notes = S.notes || null; }
    renderUnitNotes(sheet.dataset.unit, d.notes);
    const open = (d.rfrs || []);
    $('#uRfr').innerHTML = open.length ? open.map(r => `<div class="rfr">
        <div class="rfr-top"><span>RFR ${h(r.rfrCode)}</span><span>${pill(/open/i.test(r.status) ? 'garage' : 'rfr', r.status)}</span></div>
        <div>${h(r.currentStage)}${r.planningDecision ? ' · ' + h(r.planningDecision) : ''} · <span class="ar">${h(r.location)}</span></div>
        ${(r.issues || []).length ? `<div class="faults"><b>What’s wrong</b><ol>${r.issues.map(i => `<li><span class="ar no-tr">${h(i.text)}</span>${i.asset ? `<em>${h(i.asset)}</em>` : ''}</li>`).join('')}</ol></div>` : '<div class="faults none">Faults not received yet</div>'}
        <div style="color:var(--muted)">Notified ${h(r.notificationDate)}${r.mwoCode ? ' · ' + h(r.mwoCode) : ''}</div>
      </div>`).join('') : '<div class="empty" style="padding:18px">No open or pending RFRs</div>';
    const me = sheet.dataset.unit;
    const log = (d.log || []).filter(e => e.unit === me);   // only this unit — the paired trailer/truck has its own page
    $('#uHist').innerHTML = log.length ? `<div class="tl">${log.map(e => `<div class="tl-item s-${e.toKey}"><span class="tl-dot"></span>
        <div class="tl-main"><b>${h(e.unit)}</b> ${h(e.change)}<div class="tl-time">${h(to12(e.time))}</div></div></div>`).join('')}</div>`
      : '<div class="empty" style="padding:18px">No recorded changes</div>';
  }
  function renderUnitNotes(id, notesFromDetail) {
    const box = $('#uNotes'); if (!box) return;
    const u = S.data.units.find(x => x.unit === id);
    const ids = [id]; if (u && u.paired) ids.push(u.paired);
    const notes = S.notes ? S.notes.filter(n => ids.indexOf(n.unit) >= 0) : (notesFromDetail || []);
    box.innerHTML = notes.length ? notes.map(noteHtml).join('') : '<div class="empty" style="padding:16px">No notes yet</div>';
    bindNotes(box);
  }

  /* ---------------- events ---------------- */
  function bind() {
    app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => setTab(b.dataset.tab));
    const rb = $('#refreshBtn'); if (rb) rb.onclick = () => loadAll(false);
    const ub = $('#userBtn'); if (ub) ub.onclick = () => setTab('settings');
    app.querySelectorAll('[data-status]').forEach(b => b.onclick = () => { S.f = { q: '', status: b.dataset.status, type: 'Truck', project: 'all' }; S.limit = 80; setTab('units'); });
    app.querySelectorAll('[data-project]').forEach(b => b.onclick = () => { S.f = { q: '', status: 'all', type: 'Truck', project: b.dataset.project }; S.limit = 80; setTab('units'); });
    app.querySelectorAll('main [data-unit]').forEach(b => b.onclick = () => openUnit(b.dataset.unit));
    app.querySelectorAll('[data-fs]').forEach(b => b.onclick = () => { S.f.status = b.dataset.fs; S.limit = 80; render.keepScroll = false; render(); });
    app.querySelectorAll('[data-ft]').forEach(b => b.onclick = () => { S.f.type = b.dataset.ft; S.limit = 80; render(); });
    app.querySelectorAll('[data-ff]').forEach(b => b.onclick = () => { S.feedFilter = b.dataset.ff; render(); });
    const fp = $('#fp'); if (fp) fp.onchange = () => { S.f.project = fp.value; S.limit = 80; render(); };
    const q = $('#q');
    if (q) q.oninput = () => { S.f.q = q.value; S.limit = 80; refreshUnitList(); bindList(); };
    const more = $('#moreBtn'); if (more) more.onclick = () => { S.limit += 80; refreshUnitList(); bindList(); };
    const ib = $('#installBtn'); if (ib) ib.onclick = async () => { S.installEvt.prompt(); await S.installEvt.userChoice; S.installEvt = null; render(); };
    const ix = $('#installX'); if (ix) ix.onclick = () => { store.set('installDismissed', true); render(); };
    const ci = $('#clearInbox');
    if (ci) ci.onclick = async () => {
      if (!confirm('Clear all your notifications?')) return;
      try { await api('clearInbox'); S.inbox = []; store.set('inbox', []); toast('Notifications cleared'); render(); } catch (e) { toast(e.message); }
    };
    if (S.tab === 'alerts' && S.feedFilter === 'me') markInboxSeen();
  }
  function bindList() { app.querySelectorAll('#unitList [data-unit]').forEach(b => b.onclick = () => openUnit(b.dataset.unit)); }

  /* ---------------- users (Owner) ---------------- */
  const ROLE_HELP = {
    'Manager': 'Notes and follow-ups · watches chosen trucks',
    'Section Head': 'Notes · watches chosen trucks',
    'Supervisor': 'Notes on own projects · notified about own projects',
    'Operation': 'Notified about Idle trucks and trucks at الجراج',
    'VHO': 'Notes · watches chosen trucks · no project notifications',
  };
  let usersCache = [];
  async function openUsers() {
    sheet.dataset.unit = '';
    sheet.innerHTML = `<div class="sh-head"><div class="sh-nav"><button class="icon-btn" id="uBack" aria-label="Back">${ICON.back}</button></div>
      <div class="sh-title"><h2>Users</h2><span>Owner only</span></div></div>
      <div class="sh-wrap"><div class="section"><button class="btn" id="uAdd" style="width:100%">+ Add user</button></div>
      <div class="section"><div class="card" id="uList"><div class="loading">Loading users…</div></div></div>
      <div style="height:calc(30px + var(--safe-b))"></div></div>`;
    sheet.classList.add('open'); sheet.setAttribute('aria-hidden', 'false'); sheet.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    history.pushState({ unit: '__users' }, '', '#users');
    $('#uBack').onclick = () => history.back();
    $('#uAdd').onclick = () => editUser(null);
    try { usersCache = (await api('users')).data; renderUsers(); }
    catch (e) { $('#uList').innerHTML = `<div class="empty">${h(e.message)}</div>`; }
  }
  function renderUsers() {
    const box = $('#uList'); if (!box) return;
    const order = { Owner: 0, Manager: 1, 'Section Head': 2, Supervisor: 3, Operation: 4, VHO: 5 };
    const list = usersCache.slice().sort((a, b) => (order[a.role] - order[b.role]) || String(a.name).localeCompare(b.name));
    box.innerHTML = list.map(u => `<button class="urow" data-edit="${h(u.email)}">
        <div class="avatar sm">${h((u.name || u.email).split(/\s+/).map(x => x[0]).join('').slice(0, 2).toUpperCase())}</div>
        <div class="urow-main"><b>${h(u.name || u.email)}</b><span>${h(u.email)}</span>
          ${u.projects && u.projects.length ? `<span>${h(u.projects.join(' · '))}</span>` : ''}</div>
        <div class="urow-side"><span class="role-tag dark">${h(u.role)}</span><small>${u.devices ? u.devices + ' phone' + (u.devices > 1 ? 's' : '') : 'no phone'}</small></div>
      </button>`).join('');
    box.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => editUser(usersCache.find(u => u.email === b.dataset.edit)));
  }
  function usersChanged() { S.adm.users = usersCache; S.adm.audit = null; renderUsers(); if (S.tab === 'admin') { admPaint(); loadAdmin(); } }
  function editUser(u) {
    const isNew = !u; u = u || { email: '', name: '', role: 'Operation', projects: [] };
    const owner = u.role === 'Owner';
    const projects = Array.from(new Set(S.data.units.map(x => x.projectBase).filter(Boolean))).sort();
    const m = document.createElement('div'); m.className = 'menu';
    m.innerHTML = `<div class="menu-panel uform">
      <b style="font-size:18px">${isNew ? 'Add user' : 'Edit user'}</b>
      <label>Company email<input id="fEmail" type="email" value="${h(u.email)}" ${isNew ? '' : 'disabled'} placeholder="name@relianceroms.com" autocomplete="off"></label>
      <label>Name<input id="fName" value="${h(u.name || '')}" placeholder="Full name"></label>
      ${owner ? '<div class="hint">The Owner has full access and can’t be changed.</div>' : `
      <label>Role<select id="fRole">${['Manager', 'Section Head', 'Supervisor', 'Operation', 'VHO'].map(r => `<option value="${r}" ${u.role === r ? 'selected' : ''}>${r}</option>`).join('')}</select></label>
      <div class="hint" id="fRoleHelp"></div>
      <div id="fProj" class="proj-pick">${projects.map(p => `<label class="pchk"><input type="checkbox" value="${h(p)}" ${(u.projects || []).indexOf(p) >= 0 ? 'checked' : ''}>${h(p)}</label>`).join('')}</div>`}
      ${!isNew ? `<div class="uinfo"><span>Last seen <b>${h(ago(u.lastSeen))}</b></span><span>${h(u.device || 'Device unknown')}</span><span>Version <b>${h(u.version || 'old')}</b></span><span>${u.devices ? '🔔 Notifications on' : '🔕 Notifications off'}</span><span>${u.sessions || 0} signed-in phone${u.sessions === 1 ? '' : 's'}</span></div>` : ''}
      <button class="btn" id="fSave">${isNew ? 'Add user' : 'Save'}</button>
      ${!isNew && !owner ? '<button class="btn ghost" id="fOut">Sign out of all phones</button>' : ''}
      ${!isNew && !owner ? '<button class="btn" style="background:#dc2626" id="fDel">Remove user</button>' : ''}
      <button class="btn ghost" id="fCancel">Cancel</button></div>`;
    document.body.appendChild(m);
    const role = $('#fRole', m), proj = $('#fProj', m), help = $('#fRoleHelp', m);
    const sync = () => { if (!role) return; help.textContent = ROLE_HELP[role.value] || ''; proj.style.display = role.value === 'Supervisor' ? '' : 'none'; };
    if (role) { role.onchange = sync; sync(); }
    m.onclick = e => { if (e.target === m) m.remove(); };
    $('#fCancel', m).onclick = () => m.remove();
    $('#fSave', m).onclick = async () => {
      const body = { email: $('#fEmail', m).value.trim(), name: $('#fName', m).value.trim(), role: role ? role.value : 'Owner',
        projects: proj ? Array.from(proj.querySelectorAll('input:checked')).map(i => i.value) : [] };
      if (body.role === 'Supervisor' && !body.projects.length) return toast('Pick at least one project for the Supervisor');
      try { usersCache = (await api('saveUser', { user: body })).data; m.remove(); usersChanged(); toast(isNew ? 'User added' : 'Saved', true); }
      catch (e) { toast(e.message); }
    };
    const out = $('#fOut', m);
    if (out) out.onclick = async () => {
      if (!confirm('Sign ' + (u.name || u.email) + ' out of every phone? They can sign in again with Google.')) return;
      try { const r = (await api('signOutUser', { email: u.email })).data; usersCache = r.users; m.remove(); usersChanged(); toast('Signed out of ' + r.signedOut + ' phone' + (r.signedOut === 1 ? '' : 's'), true); }
      catch (e) { toast(e.message); }
    };
    const del = $('#fDel', m);
    if (del) del.onclick = async () => {
      if (!confirm('Remove ' + u.email + '? They will be signed out and lose access.')) return;
      try { usersCache = (await api('removeUser', { email: u.email })).data; m.remove(); usersChanged(); toast('User removed', true); }
      catch (e) { toast(e.message); }
    };
  }

  /* ---------------- Admin tab (Owner only) ---------------- */
  const ADM_SECS = [['users', 'Users'], ['activity', 'Activity'], ['broadcast', 'Broadcast'], ['update', 'Update']];
  const AUD_FILTERS = [['all', 'All'], ['note', 'Notes'], ['followup', 'Follow-ups'], ['user', 'Users'], ['signin', 'Sign-ins'], ['admin', 'Admin']];
  function audType(a) {
    const s = a.action || '';
    if (/^Follow-up/.test(s)) return 'followup';
    if (/^Note/.test(s)) return 'note';
    if (/^Signed in/.test(s)) return 'signin';
    if (/^User/.test(s)) return 'user';
    return 'admin';
  }
  const AUD_ICON = { note: '✎', followup: '✓', user: '👤', signin: '→', admin: '⚡' };
  const skel = n => Array.from({ length: n }, (_, i) => `<div class="skel-row" style="animation-delay:${i * 60}ms"><i class="skel c"></i><div><i class="skel w1"></i><i class="skel w2"></i></div></div>`).join('');
  const ADM_ROLES = ['Owner', 'Manager', 'Section Head', 'Supervisor', 'Operation', 'VHO'];

  function viewAdmin() {
    const A = S.adm, i = ADM_SECS.findIndex(x => x[0] === A.sec);
    return `<div class="sticky"><div class="page-title">Admin <small>Owner only</small></div>
      <div class="seg" style="--i:${i};--n:${ADM_SECS.length}"><span class="seg-ind"></span>${ADM_SECS.map(([k, l]) => `<button class="${A.sec === k ? 'on' : ''}" data-as="${k}">${l}</button>`).join('')}</div></div>
      <div id="admBody" class="adm-body">${admBody()}</div><div style="height:20px"></div>`;
  }
  function admBody() {
    const A = S.adm;
    if (A.sec === 'users') return admUsers();
    if (A.sec === 'activity') return admActivity();
    if (A.sec === 'broadcast') return admBroadcast();
    return admUpdate();
  }
  function admPaint(fade) {
    const b = $('#admBody'); if (!b) return;
    b.innerHTML = admBody();
    if (fade && !reduced) { b.classList.remove('swap'); void b.offsetWidth; b.classList.add('swap'); }
    bindAdmin();
  }
  async function loadAdmin() {
    const A = S.adm, need = [];
    if (!A.users && A.sec !== 'activity') need.push(api('users').then(r => { A.users = usersCache = r.data; }));
    if (!A.audit && (A.sec === 'activity' || A.sec === 'broadcast' || A.sec === 'update')) need.push(api('audit', { limit: 400 }).then(r => { A.audit = r.data; }));
    if (!need.length) return bindAdmin();
    try { await Promise.all(need); } catch (e) { toast(e.message); }
    if (S.tab === 'admin') admPaint(false);
  }
  function bindAdmin() {
    const A = S.adm;
    app.querySelectorAll('[data-as]').forEach(b => b.onclick = () => {
      if (A.sec === b.dataset.as) return;
      A.sec = b.dataset.as; buzz(5);
      const seg = $('.seg'); seg.style.setProperty('--i', ADM_SECS.findIndex(x => x[0] === A.sec));
      seg.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      admPaint(true); loadAdmin();
    });
    const add = $('#admAdd'); if (add) add.onclick = () => editUser(null);
    app.querySelectorAll('#admBody [data-uedit]').forEach(b => b.onclick = () => editUser((A.users || []).find(u => u.email === b.dataset.uedit)));
    app.querySelectorAll('#admBody [data-af]').forEach(b => b.onclick = () => { A.af = b.dataset.af; admPaint(false); });
    app.querySelectorAll('#admBody [data-aunit]').forEach(b => b.onclick = e => { e.stopPropagation(); openUnit(b.dataset.aunit); });
    const aq = $('#aq');
    if (aq) aq.oninput = () => { A.aq = aq.value; const l = $('#audList'); if (l) l.innerHTML = audList(); app.querySelectorAll('#admBody [data-aunit]').forEach(b => b.onclick = () => openUnit(b.dataset.aunit)); };
    // broadcast form
    const bt = $('#bcType'), bv = $('#bcVal'), ti = $('#bcTitle'), tx = $('#bcText');
    if (bt) {
      app.querySelectorAll('#admBody [data-bt]').forEach(b => b.onclick = () => { A.bc.type = b.dataset.bt; A.bc.value = ''; admPaint(false); });
      if (bv) bv.onchange = () => { A.bc.value = bv.value; bcRefresh(); };
      ti.oninput = () => { A.bc.title = ti.value; bcRefresh(); };
      tx.oninput = () => { A.bc.text = tx.value; bcRefresh(); };
      $('#bcSend').onclick = sendBroadcast;
    }
    const fu = $('#forceBtn'); if (fu) fu.onclick = doForceUpdate;
  }

  // --- Users
  const missingDrivers = () => S.data.units.filter(u => u.type === 'Truck' && u.driver && !(u.phones || []).length);
  function missingHtml() {
    const l = missingDrivers(); if (!l.length) return '';
    return `<div class="section"><div class="section-h"><h3>Missing driver</h3><span class="miss-n">${l.length}</span></div><div class="card miss-card">
      <div class="hint pad">Not in the WYZ drivers list, or no phone number there. Fix it in WYZ and it clears by itself.</div>
      ${l.map(u => `<button class="miss-row" data-aunit="${h(u.unit)}"><b>${h(u.unit)}</b><span class="ar">${h(u.driver)}</span>${pill(u.statusKey, statusOf(u.statusKey).short)}</button>`).join('')}</div></div>`;
  }
  function admUsers() {
    const list = S.adm.users;
    if (!list) return `<div class="section"><div class="card">${skel(6)}</div></div>`;
    const now = Date.now(), day = new Date(); day.setHours(0, 0, 0, 0);
    const active = list.filter(u => u.lastSeen >= day.getTime()).length;
    const onNow = list.filter(u => now - u.lastSeen < 10 * 60000).length;
    const notif = list.filter(u => u.devices).length;
    const old = list.filter(u => String(u.version || '0') !== APP_V).length;
    const order = { Owner: 0, Manager: 1, 'Section Head': 2, Supervisor: 3, Operation: 4, VHO: 5 };
    const sorted = list.slice().sort((a, b) => (b.lastSeen || 0) - (a.lastSeen || 0) || (order[a.role] - order[b.role]));
    const dot = u => now - u.lastSeen < 10 * 60000 ? 'on' : u.lastSeen >= day.getTime() ? 'today' : '';
    return `<div class="section"><div class="stats">
        <div class="stat"><b class="num">${list.length}</b><span>Users</span></div>
        <div class="stat"><b class="num">${active}</b><span>Active today${onNow ? ` · <em>${onNow} now</em>` : ''}</span></div>
        <div class="stat"><b class="num">${notif}</b><span>Notifications on</span></div>
        <div class="stat ${old ? 'warn' : ''}"><b class="num">${old}</b><span>Old version</span></div>
      </div></div>
      ${missingHtml()}
      <div class="section"><button class="btn" id="admAdd" style="width:100%">+ Add user</button></div>
      <div class="section"><div class="section-h"><h3>Everyone · last seen first</h3></div><div class="card">
      ${sorted.map((u, i) => `<button class="urow arow" data-uedit="${h(u.email)}" style="--d:${Math.min(i, 12) * 35}ms">
        <div class="avatar sm">${h((u.name || u.email).split(/\s+/).map(x => x[0]).join('').slice(0, 2).toUpperCase())}<i class="pres ${dot(u)}"></i></div>
        <div class="urow-main"><b>${h(u.name || u.email)}</b>
          <span>${u.lastSeen ? (now - u.lastSeen < 10 * 60000 ? '<em class="live-t">Using the app now</em>' : 'Seen ' + h(ago(u.lastSeen))) : 'Never opened the app'}${u.device ? ' · ' + h(u.device) : ''}</span>
          <span class="utags">${u.lastSeen ? (String(u.version) === APP_V ? `<i class="ut ok">v${h(u.version)}</i>` : `<i class="ut warn">${u.version ? 'v' + h(u.version) : 'old version'}</i>`) : ''}<i class="ut ${u.devices ? 'ok' : ''}">${u.devices ? '🔔 on' : '🔕 off'}</i>${u.sessions ? `<i class="ut">${u.sessions} signed in</i>` : ''}</span></div>
        <div class="urow-side"><span class="role-tag dark">${h(u.role)}</span></div>
      </button>`).join('')}</div></div>`;
  }

  // --- Activity log
  function audRows() {
    const A = S.adm, q = A.aq.trim().toLowerCase();
    return (A.audit || []).filter(a => (A.af === 'all' || audType(a) === A.af) &&
      (!q || [a.name, a.action, a.unit, a.details].join(' ').toLowerCase().indexOf(q) >= 0));
  }
  function audList() {
    const rows = audRows();
    if (!rows.length) return `<div class="empty">${S.adm.audit && S.adm.audit.length ? 'Nothing matches' : 'No activity yet. Everything people do in the app from now on shows up here.'}</div>`;
    const groups = [];
    rows.slice(0, 250).forEach(a => { const ts = a.ts || parseTime(a.time); const k = dayLabel(ts); let g = groups[groups.length - 1]; if (!g || g.k !== k) groups.push(g = { k: k, items: [] }); g.items.push(Object.assign({ _ts: ts }, a)); });
    return groups.map(g => `<div class="day">${h(g.k)}</div><div class="card group">${g.items.map(a => { const t = audType(a); return `
      <div class="aud t-${t}"><div class="aud-ico">${AUD_ICON[t]}</div>
        <div class="aud-main"><div class="aud-line"><b>${h(a.name)}</b> ${h(a.action.toLowerCase())}${a.unit ? ` <button class="aud-unit" data-aunit="${h(a.unit)}">${h(a.unit)}</button>` : ''}</div>
          ${a.details ? `<div class="aud-det">${h(a.details)}</div>` : ''}</div>
        <div class="aud-time">${a._ts ? hhmm(a._ts) : h(to12(a.time))}</div></div>`; }).join('')}</div>`).join('');
  }
  function admActivity() {
    const A = S.adm;
    if (!A.audit) return `<div class="section"><div class="card">${skel(7)}</div></div>`;
    return `<div class="section" style="padding-top:12px"><div class="search">${ICON.search}<input id="aq" placeholder="Search person, unit or text" value="${h(A.aq)}" autocomplete="off"></div></div>
      <div class="chips" style="margin-top:10px">${AUD_FILTERS.map(([k, l]) => `<button class="chip ${A.af === k ? 'on' : ''}" data-af="${k}">${l}</button>`).join('')}</div>
      <div id="audList">${audList()}</div>`;
  }

  // --- Broadcast
  function bcTargets() {
    const A = S.adm, users = (A.users || []).filter(u => u.email !== (S.user || {}).email);
    const t = A.bc;
    if (t.type === 'role') return users.filter(u => u.role === t.value);
    if (t.type === 'project') return users.filter(u => (u.projects || []).indexOf(t.value) >= 0 || (u.watchProjects || []).indexOf(t.value) >= 0);
    if (t.type === 'user') return users.filter(u => u.email === t.value);
    return users;
  }
  function bcReach() {
    const A = S.adm;
    if (!A.users) return 'Counting…';
    if (A.bc.type !== 'all' && !A.bc.value) return 'Pick who should get it';
    const list = bcTargets(), ph = list.filter(u => u.devices).length;
    return list.length ? `Reaches <b>${list.length}</b> ${list.length === 1 ? 'person' : 'people'} · <b>${ph}</b> with notifications on` : 'Nobody matches that choice';
  }
  function bcRefresh() {
    const A = S.adm, r = $('#bcReach'), pt = $('#pvTitle'), pb = $('#pvBody'), c = $('#bcCount');
    if (r) r.innerHTML = bcReach();
    if (pt) pt.textContent = A.bc.title || ('Message from ' + ((S.user || {}).name || 'the Owner'));
    if (pb) pb.textContent = A.bc.text || I18N.tr('Your message shows here');
    if (c) c.textContent = A.bc.text.length + '/300';
    const send = $('#bcSend'); if (send) send.disabled = !A.bc.text.trim() || (A.bc.type !== 'all' && !A.bc.value);
  }
  function admBroadcast() {
    const A = S.adm, t = A.bc;
    const projects = Array.from(new Set(S.data.units.map(x => x.projectBase).filter(Boolean))).sort();
    let pick = '';
    if (t.type === 'role') pick = `<select id="bcVal"><option value="">Choose a role…</option>${ADM_ROLES.filter(r => r !== 'Owner').map(r => `<option value="${r}" ${t.value === r ? 'selected' : ''}>${r}</option>`).join('')}</select>`;
    if (t.type === 'project') pick = `<select id="bcVal"><option value="">Choose a project…</option>${projects.map(p => `<option value="${h(p)}" ${t.value === p ? 'selected' : ''}>${h(p)}</option>`).join('')}</select>`;
    if (t.type === 'user') pick = `<select id="bcVal"><option value="">Choose a person…</option>${(A.users || []).filter(u => u.email !== (S.user || {}).email).map(u => `<option value="${h(u.email)}" ${t.value === u.email ? 'selected' : ''}>${h(u.name || u.email)} · ${h(u.role)}</option>`).join('')}</select>`;
    const sent = (A.audit || []).filter(a => a.action === 'Broadcast sent').slice(0, 5);
    return `<div class="section"><div class="card bc-card">
        <div class="bc-lbl">Send to</div>
        <div class="bc-types" id="bcType">${[['all', 'Everyone'], ['role', 'A role'], ['project', 'A project'], ['user', 'One person']].map(([k, l]) => `<button class="chip ${t.type === k ? 'on' : ''}" data-bt="${k}">${l}</button>`).join('')}</div>
        ${pick}
        <input id="bcTitle" maxlength="80" placeholder="Title (optional)" value="${h(t.title)}">
        <textarea id="bcText" maxlength="300" rows="4" placeholder="Write your message…">${h(t.text)}</textarea>
        <div class="bc-meta"><span id="bcReach">${bcReach()}</span><span id="bcCount">${t.text.length}/300</span></div>
        <div class="bc-lbl">Preview</div>
        <div class="notif-pv"><img src="icon-192.png" alt=""><div><div class="pv-app">ROMS Fleet · now</div><b id="pvTitle">${h(t.title || ('Message from ' + ((S.user || {}).name || 'the Owner')))}</b><div id="pvBody">${h(t.text || I18N.tr('Your message shows here'))}</div></div></div>
        <button class="btn bc-send" id="bcSend" ${!t.text.trim() || (t.type !== 'all' && !t.value) ? 'disabled' : ''}>${ICON.mega}<span>Send now</span></button>
      </div></div>
      ${sent.length ? `<div class="section"><div class="section-h"><h3>Recently sent</h3></div><div class="card group">${sent.map(a => `<div class="aud t-admin"><div class="aud-ico">📣</div><div class="aud-main"><div class="aud-det" style="color:var(--ink)">${h(a.details)}</div></div><div class="aud-time">${h(to12(a.time))}</div></div>`).join('')}</div></div>` : ''}`;
  }
  async function sendBroadcast() {
    const A = S.adm, b = $('#bcSend');
    const who = A.bc.type === 'all' ? 'everyone' : A.bc.type === 'user' ? (((A.users || []).find(u => u.email === A.bc.value) || {}).name || A.bc.value) : A.bc.value;
    if (!confirm('Send this message to ' + who + '?')) return;
    b.disabled = true; b.classList.add('sending');
    try {
      const r = (await api('broadcast', { title: A.bc.title, text: A.bc.text, target: { type: A.bc.type, value: A.bc.value } })).data;
      b.classList.remove('sending'); b.classList.add('sent');
      toast('Sent to ' + r.sent + (r.sent === 1 ? ' person' : ' people') + ' · ' + r.withPhone + ' with notifications', true);
      A.bc.title = ''; A.bc.text = ''; A.audit = null;
      setTimeout(() => { admPaint(false); loadAdmin(); }, 900);
    } catch (e) { b.disabled = false; b.classList.remove('sending'); toast(e.message); }
  }

  // --- Force update
  function admUpdate() {
    const A = S.adm, users = A.users || [];
    const last = (A.audit || []).find(a => a.action === 'Force update');
    const old = users.filter(u => u.lastSeen && String(u.version || '0') !== APP_V);
    return `<div class="section"><div class="card upd-card">
        <div class="upd-ico">${ICON.bolt}</div>
        <h3>Force update</h3>
        <p>Every phone drops its saved copy and reloads the newest version of ROMS Fleet. Phones with the app open do it within 2 minutes; others do it the next time they open it.</p>
        <div class="upd-facts"><div><b>v${APP_V}</b><span>Newest version</span></div><div><b class="${old.length ? 'warn' : ''}">${A.users ? old.length : '…'}</b><span>On an old version</span></div><div><b>${last ? h(ago(last.ts || parseTime(last.time))) : 'never'}</b><span>Last forced</span></div></div>
        <button class="btn upd-btn" id="forceBtn">${ICON.refresh}<span>Force update all phones</span></button>
      </div></div>
      ${old.length ? `<div class="section"><div class="section-h"><h3>Not on v${APP_V} yet</h3></div><div class="card">${old.map(u => `<div class="urow" style="cursor:default"><div class="avatar sm">${h((u.name || u.email).split(/\s+/).map(x => x[0]).join('').slice(0, 2).toUpperCase())}</div><div class="urow-main"><b>${h(u.name || u.email)}</b><span>${u.version ? 'v' + h(u.version) : 'Old version'} · seen ${h(ago(u.lastSeen))}</span></div><div class="urow-side"><span class="role-tag dark">${h(u.role)}</span></div></div>`).join('')}</div></div>` : ''}`;
  }
  async function doForceUpdate() {
    if (!confirm('Make every phone reload the newest version of ROMS Fleet?')) return;
    const b = $('#forceBtn'); b.disabled = true; b.classList.add('spin');
    try {
      const r = (await api('forceUpdate')).data;
      store.set('forceTs', r.forceTs);
      toast('All phones will update within 2 minutes', true);
      S.adm.audit = null; setTimeout(loadAdmin, 400);
    } catch (e) { toast(e.message); }
    b.disabled = false; b.classList.remove('spin');
  }

  /* ---------------- pull to refresh ---------------- */
  (function pullToRefresh() {
    const ind = document.createElement('div'); ind.className = 'ptr'; ind.innerHTML = ICON.refresh; document.body.appendChild(ind);
    let y0 = null, d = 0;
    const reset = () => { ind.classList.add('back'); ind.style.transform = ''; ind.style.opacity = ''; ind.classList.remove('ready'); };
    window.addEventListener('touchstart', e => {
      if (window.scrollY > 0 || !S.session || sheet.classList.contains('open') || document.querySelector('.menu') || e.touches.length > 1) { y0 = null; return; }
      y0 = e.touches[0].clientY; d = 0; ind.classList.remove('back');
    }, { passive: true });
    window.addEventListener('touchmove', e => {
      if (y0 == null) return;
      d = Math.max(0, Math.min((e.touches[0].clientY - y0) * 0.5, 95));
      if (window.scrollY > 0) { y0 = null; return reset(); }
      ind.style.transform = `translate(-50%, ${d}px) rotate(${d * 4}deg)`; ind.style.opacity = Math.min(d / 55, 1);
      const ready = d >= 68; if (ready && !ind.classList.contains('ready')) buzz(10); ind.classList.toggle('ready', ready);
    }, { passive: true });
    window.addEventListener('touchend', () => {
      if (y0 == null) return; y0 = null;
      if (d < 68) return reset();
      ind.classList.add('back', 'spin'); ind.style.transform = 'translate(-50%, 64px)';
      if (S.tab === 'admin') { S.adm.users = null; S.adm.audit = null; }
      loadAll(false).finally(() => { ind.classList.remove('spin'); reset(); if (S.tab === 'admin') loadAdmin(); });
    });
  })();

  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); S.installEvt = e; if (S.tab === 'overview' && S.session) { render.keepScroll = true; render(); } });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && S.session) loadAll(true); });
  setInterval(() => { if (!document.hidden && S.session) loadAll(true); }, CFG.REFRESH_MS || 120000);
  window.addEventListener('online', () => { if (S.session) loadAll(true); else netBar('up'); });
  window.addEventListener('offline', () => netBar('down'));
  // While offline, check every 10 s so the banner clears as soon as the connection is really back
  setInterval(() => { if (S.netDown && navigator.onLine) { if (S.session) loadAll(true); else netBar('up'); } }, 10000);

  /* ---------------- boot ---------------- */
  function boot() {
    // Session or error handed back by the sign-in redirect page
    const hash = location.hash.slice(1);
    const hp = new URLSearchParams(hash);
    if (hp.get('session')) {
      S.session = hp.get('session'); store.set('session', S.session);
      history.replaceState(null, '', location.pathname);
    } else if (hp.get('error')) {
      S.loginError = hp.get('error').replace(/^AUTH:\s*/, ''); history.replaceState(null, '', location.pathname);
    } else if (['overview', 'units', 'alerts', 'notes', 'settings', 'admin'].indexOf(hash) >= 0) S.tab = hash;

    if (!navigator.onLine) netBar('down');
    if (!S.session) { renderLogin(); return hideBoot(); }
    render();
    setTimeout(hideBoot, 5000); // never keep the loading screen longer than this
    loadAll(true).then(hideBoot);
    if (hp.get('unit') && S.data) openUnit(hp.get('unit'));
  }
  if ('serviceWorker' in navigator && !window.ROMS_MOCK && location.protocol === 'https:') {
    // Pick up new versions straight away: check on open and every 30 min, reload once the new one takes over
    let hadCtrl = !!navigator.serviceWorker.controller, reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadCtrl) { hadCtrl = true; return; }
      if (reloading) return; reloading = true; location.reload();
    });
    navigator.serviceWorker.register('sw.js').then(reg => {
      reg.update().catch(() => {});
      setInterval(() => reg.update().catch(() => {}), 30 * 60000);
      document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
    }).catch(() => {});
  }
  boot();
})();
