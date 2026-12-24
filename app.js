/* ROMS Fleet — mobile app (no build step, plain JS) */
(function () {
  'use strict';
  const CFG = window.ROMS_CONFIG || {};
  const $ = (s, el) => (el || document).querySelector(s);
  const app = $('#app'), sheet = $('#sheet');
  const APP_V = '26';   // keep in step with sw.js VERSION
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
    pending: store.get('pending', null),   // waiting for the Owner to approve this phone
    joins: 0,
    ov: { type: store.get('ovType', 'Truck'), project: 'all', metric: 'avail', stuck: 'garage', sort: 'size' },
    adm: { sec: 'users', users: null, joins: null, roles: null, audit: null, af: 'all', aq: '', bc: { type: 'all', value: '', title: '', text: '' } },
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
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7.5 3v5.5c0 4.6-3.1 8-7.5 9.5-4.4-1.5-7.5-4.9-7.5-9.5V6z"/><path d="M8.8 12l2.3 2.3 4.2-4.6"/></svg>',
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
  // The opening film is in boot.js + film.js. Sign-in, updates and language changes show the same scene as a still picture
  let BOOT = document.getElementById('boot'), INTRO = window.ROMS_INTRO || null;
  const DOTS = '<i class="dots"><i>.</i><i>.</i><i>.</i></i>';
  const splash = (name, sub) => '<div class="splash"><div class="boot-text"><div class="boot-name">' + name + '</div><div class="boot-sub"><span>' + sub + '</span>' + DOTS + '</div></div></div>';
  const SPLASH = splash('ROMS Fleet', 'Loading fleet');
  /* What the opening screen says in each state */
  const BOOT_TEXT = {
    LOADING: ['', 'ROMS Fleet', 'Loading fleet'],
    OFFLINE: ['wifi', 'No internet connection', 'Waiting for connection'],
    SERVER_UNAVAILABLE: ['server', 'Unable to connect to server', 'Reconnecting'],
    CONNECTION_RESTORED: ['wifi', 'Connection restored', 'Loading fleet'],
  };
  const BOOT_ICON = {
    wifi: '<svg viewBox="0 0 48 48"><circle class="pulse" cx="24" cy="24" r="22"/><path class="w3" d="M7 19.500a24.500 24.500 0 0 1 34 0"/><path class="w2" d="M13 26a16 16 0 0 1 22 0"/><path class="w1" d="M18.700 32.300a7.800 7.800 0 0 1 10.600 0"/><circle class="w0" cx="24" cy="37.500" r="2"/><path class="slash" d="M9 7l30 34"/></svg>',
    server: '<svg viewBox="0 0 48 48"><circle class="pulse" cx="24" cy="24" r="22"/><rect x="9" y="9" width="30" height="12" rx="3.500"/><rect x="9" y="27" width="30" height="12" rx="3.500"/><circle class="led" cx="15.500" cy="15" r="1.800"/><circle class="led b" cx="15.500" cy="33" r="1.800"/><path d="M22 15h11M22 33h11"/></svg>',
  };
  function bootSay(state) {
    const t = BOOT_TEXT[state]; if (!t || !BOOT || BOOT.dataset.state === state) return; const box = $('.boot-text', BOOT), was = BOOT.dataset.state || 'LOADING';
    BOOT.dataset.state = state; if (state === 'LOADING' && was === 'LOADING') return;
    // the same Wi-Fi icon turns from crossed out to connected
    let ic = $('.boot-icon', BOOT); if (!ic) { ic = document.createElement('div'); ic.className = 'boot-icon'; box.prepend(ic); }
    const kind = t[0] || ic.dataset.kind || ''; if (state === 'CONNECTION_RESTORED' && ic.dataset.kind) { /* keep the icon, only its state changes */ } else if (ic.dataset.kind !== kind) { ic.dataset.kind = kind; ic.innerHTML = BOOT_ICON[kind] || ''; }
    ic.classList.toggle('hide', !t[0]);
    const n = $('.boot-name', BOOT), sb = $('.boot-sub', BOOT); n.textContent = t[1]; sb.innerHTML = '<span>' + t[2] + '</span>' + DOTS; [n, sb].forEach(e => { e.style.animation = 'none'; void e.offsetWidth; e.style.animation = 'bootIn .5s ease both'; });
    if (state === 'CONNECTION_RESTORED') buzz(12);
  }
  let bootGone = false;
  function bindIntro() {
    if (!INTRO) return; const BOX = BOOT, I = INTRO;
    INTRO.on = st => {
      if (st === 'DASHBOARD_TRANSITION') { bootGone = true; clearTimeout(bootDown.t); BOX.classList.add('go'); return; }
      bootSay(st);
    };
    INTRO.onCovered = () => app.classList.add('reveal');      // the tank fills the screen: from here the app shows behind it
    INTRO.onDone = () => { bootGone = true; I.end(); BOX.remove(); setTimeout(() => app.classList.remove('reveal'), 900); };
  }
  bindIntro();
  // Connection lost while the app is in use: the trucks pull over in front of the page. Nothing behind it is touched,
  // so the same page (and a half-written note) is there when the truck uncovers it again.
  // A short wait and a real check first, so a blink of the signal or a phone waking up does not trigger it
  async function goOffline() {
    if (bootUp() || goOffline.busy || !window.ROMS_START) return; goOffline.busy = true;
    try {
      await new Promise(r => setTimeout(r, 1500));
      if (!S.netDown || document.hidden || bootUp() || (navigator.onLine && await ping()) || !S.netDown || document.hidden) return;
      const n = document.getElementById('net'); if (n) n.classList.remove('show');
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      BOOT = document.createElement('div'); BOOT.id = 'boot'; BOOT.className = 'boot lost'; BOOT.innerHTML = splash('ROMS Fleet', 'Loading fleet'); document.body.appendChild(BOOT);
      bootGone = false; bootDown.kind = ''; bootDown.n = 0; bootSay('OFFLINE'); INTRO = window.ROMS_START(BOOT, { full: false }); bindIntro(); buzz(20); bootDown();
    } finally { goOffline.busy = false; }
  }
  // Everything is ready: the truck uncovers the app (or the sign-in page)
  function hideBoot() {
    if (!BOOT || bootGone) return; if (!INTRO) { bootGone = true; BOOT.remove(); return; }
    INTRO.leave();
  }
  const bootUp = () => !!BOOT && !bootGone;
  // No connection while opening. The trucks pull over and the app stays closed; it keeps trying by itself:
  // every 3 s without internet, and 2, 4, 8, 16, then 20 s apart when only the server does not answer
  async function bootDown() {
    if (!bootUp() || bootDown.busy) return; bootDown.busy = true; clearTimeout(bootDown.t); bootDown.t = 0; if (INTRO) INTRO.stay();
    const kind = navigator.onLine && await ping() ? 'SERVER_UNAVAILABLE' : 'OFFLINE'; bootDown.busy = false;
    if (!bootUp() || !S.netDown) return;
    bootDown.n = kind === bootDown.kind ? (bootDown.n || 0) + 1 : 0; bootDown.kind = kind; if (INTRO) INTRO.set(kind); else bootSay(kind);
    bootDown.t = setTimeout(bootRetry, kind === 'OFFLINE' ? 3000 : Math.min(20000, 2000 * Math.pow(2, bootDown.n)));
  }
  async function bootRetry() {
    clearTimeout(bootDown.t); bootDown.t = 0; if (!bootUp() || !S.netDown) return;
    if (!navigator.onLine) { bootDown.t = setTimeout(bootRetry, 3000); return; }
    const said = BOOT.dataset.state; if (said === 'OFFLINE' || said === 'SERVER_UNAVAILABLE') { INTRO.state = 'RECONNECTING'; BOOT.classList.add('trying'); }
    try { await retryNet(); } finally { BOOT.classList.remove('trying'); if (INTRO && INTRO.state === 'RECONNECTING') INTRO.state = bootDown.kind; }
    if (S.netDown && bootUp() && !bootDown.busy && !bootDown.t) bootDown();
  }
  function bootBack() {
    clearTimeout(bootDown.t); bootDown.kind = ''; bootDown.n = 0; if (INTRO) INTRO.set('CONNECTION_RESTORED'); hideBoot();
  }
  // Is there internet at all? Asks for a tiny file next to the app, never from the phone's saved copy
  async function ping() {
    if (window.ROMS_MOCK) return !window.__off;
    const c = new AbortController(), t = setTimeout(() => c.abort(), 6000);
    try { return (await fetch('manifest.webmanifest?ping=' + Date.now(), { cache: 'no-store', signal: c.signal })).ok; } catch (e) { return false; } finally { clearTimeout(t); }
  }
  // Does the app's server answer? (Wi-Fi without internet also counts as offline)
  async function reach() {
    if (!navigator.onLine) return false;
    if (window.ROMS_MOCK) return !window.__off && !window.__srv;
    const c = new AbortController(), t = setTimeout(() => c.abort(), 6000);
    try { await fetch(CFG.API_URL, { mode: 'no-cors', cache: 'no-store', signal: c.signal }); return true; } catch (e) { return false; } finally { clearTimeout(t); }
  }
  async function retryNet() {
    if (S.session) return loadAll(true);
    if (retryNet.busy) return; retryNet.busy = true;
    try { if (await reach()) { renderLogin(); checkPending(); netBar('up'); } } finally { retryNet.busy = false; }
  }
  // Connection banner: stays while offline, says "Back online" when it returns
  function netBar(state) {
    let n = document.getElementById('net');
    if (!n) { n = document.createElement('div'); n.id = 'net'; n.className = 'net'; document.body.appendChild(n); }
    clearTimeout(netBar.t);
    if (bootUp()) {      // still on the opening screen: say it there
      if (state === 'down') { S.netDown = true; bootDown(); } else if (S.netDown) { S.netDown = false; bootBack(); }
      return;
    }
    if (state === 'down') {
      const was = S.netDown; S.netDown = true; goOffline(); if (was) return;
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
      const stop = new AbortController(), t = action === 'boot' ? setTimeout(() => stop.abort(), 25000) : 0; if (action === 'boot') api.stop = stop;      // a dead connection must not block the next try
      try {
        const res = await fetch(CFG.API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow', signal: stop.signal });
        j = await res.json();
      } finally { clearTimeout(t); if (api.stop === stop) api.stop = null; }
    }
    if (!j.ok) {
      const msg = String(j.error || 'Something went wrong').replace(/^AUTH:\s*/, '');
      if (j.pending) { const e = new Error(msg); e.pending = j.pending; throw e; }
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
      S.data = b.data; S.user = Object.assign({}, S.user || {}, b.user); S.feed = b.feed; S.inbox = b.inbox.items; S.joins = b.joins || 0; S.offline = false;
      if (!S.feedSeen && S.feed.length) { S.feedSeen = S.feed[0].ts; store.set('feedSeen', S.feedSeen); }
      store.set('snapshot', S.data); store.set('feed', S.feed); store.set('user', S.user); store.set('inbox', S.inbox);
      if (checkForce(S.data.forceTs)) return;
      syncSwAuth();
      checkPush();
      if (S.netDown) netBar('up');
      if (!silent) toast('Updated · sync ' + to12(S.data.lastSync || ''));
    } catch (e) {
      const netErr = !navigator.onLine || e instanceof TypeError || e.name === 'AbortError';
      if (netErr || (bootUp() && S.session)) netBar('down');      // while opening, a server fault also waits and tries again; a sign-in fault goes to the sign-in page
      if (S.session) { S.offline = true; if (!silent && !netErr) toast(e.message); }
    } finally {
      S.loading = false; setSpin(false);
      if (S.session) { render(); refreshSheet(); }
    }
  }
  // A truck page left open follows new data too (unless someone is writing a note or using the full map)
  function refreshSheet() {
    const id = sheet.dataset.unit; if (!id || !sheet.classList.contains('open') || GPS.full || document.querySelector('.shx')) return;
    const u = S.data.units.find(x => x.unit === id), nt = $('#noteText');
    if (!u || refreshSheet.sig === id + JSON.stringify(u) || (nt && (nt.value || document.activeElement === nt))) return;
    const top = sheet.scrollTop; openUnit(id); sheet.scrollTop = top;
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
    const o = document.createElement('div'); o.className = 'boot still';
    o.innerHTML = splash('Updating ROMS Fleet', 'Getting the newest version');
    document.body.appendChild(o);
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter(k => k !== 'roms-auth').map(k => caches.delete(k)));
      await Promise.all(['./', 'index.html', 'boot.js', 'film.js', 'app.js', 'i18n.js', 'styles.css', 'config.js', 'sw.js'].map(u => fetch(u, { cache: 'reload' }).catch(() => {})));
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
    ['session', 'user', 'snapshot', 'feed', 'inbox', 'pushSent', 'pushWanted'].forEach(store.del); S.joins = 0;
    Object.assign(S.adm, { users: null, joins: null, roles: null, audit: null });
    syncSwAuth();
    S.loginError = msg || '';
    renderLogin();
  }

  /* ---------------- waiting for approval ---------------- */
  function setPending(p) { S.pending = p; if (p) store.set('pending', p); else store.del('pending'); }
  function renderPending() {
    closeSheet();
    const p = S.pending, no = p.status === 'declined';
    app.innerHTML = `<div class="login wait ${no ? 'no' : ''}">
      <img class="login-logo" src="logo-white.png" alt="Reliance Operations &amp; Maintenance Services">
      <div class="wait-ico">${no ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M7 7l10 10M17 7L7 17"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path class="hand" d="M12 7v5l3 2"/></svg>'}</div>
      <h1>${no ? 'Request declined' : 'Waiting for approval'}</h1>
      <p>${no ? 'Your request to use ROMS Fleet was declined. If this is a mistake, talk to the fleet team.' : 'Your request was sent. ROMS Fleet opens here by itself as soon as it is approved.'}</p>
      <div class="wait-who no-tr"><b>${h(p.name || '')}</b><span>${h(p.email)}</span></div>
      ${no ? '' : '<ol class="wait-steps"><li class="ok">Signed in with Google</li><li class="ok">Request sent</li><li class="now">Waiting for approval</li></ol>'}
      <button class="btn light" id="wCheck">Check now</button>
      <button class="link wait-other" id="wOther">Use another account</button>
      <button class="lang-btn no-tr" id="langBtn">${I18N.ar ? 'English' : 'العربية'}</button>
    </div>`;
    $('#langBtn').onclick = () => switchLang(I18N.ar ? 'en' : 'ar');
    $('#wCheck').onclick = async e => { e.target.disabled = true; await checkPending(true); const b = $('#wCheck'); if (b) b.disabled = false; };
    $('#wOther').onclick = () => {
      setPending(null); S.loginError = '';
      if (window.ROMS_MOCK) return renderLogin();
      loadGis(() => { google.accounts.id.disableAutoSelect(); renderLogin(); });
    };
  }
  async function checkPending(tell) {
    if (!S.pending || S.session || checkPending.busy) return;
    checkPending.busy = true;
    try {
      const j = await api('joinStatus', { email: S.pending.email, token: S.pending.token });
      if (S.netDown) netBar('up');
      if (!S.pending) return;
      if (j.status === 'approved') {
        S.session = j.session; S.user = j.user; setPending(null);
        store.set('session', S.session); store.set('user', S.user);
        app.innerHTML = '<div class="splash"><img class="boot-logo" src="logo-white.png" alt="Reliance"><div class="wait-ok"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><div class="boot-name">You’re approved</div><div class="boot-sub">Opening ROMS Fleet…</div></div>';
        buzz(20);
        return void setTimeout(() => { history.replaceState(null, '', location.pathname + location.search); location.reload(); }, 1500);
      }
      if (j.status === 'gone') { setPending(null); S.loginError = 'Sign in again to send a new request.'; return renderLogin(); }
      if (j.status !== S.pending.status) { setPending(Object.assign({}, S.pending, { status: j.status })); return renderPending(); }
      if (tell) toast(j.status === 'declined' ? 'Still declined' : 'Not approved yet');
    } catch (e) { if (!navigator.onLine || e instanceof TypeError) netBar('down'); else if (tell) toast(e.message); }
    finally { checkPending.busy = false; }
  }

  function renderLogin() {
    if (S.pending) return renderPending();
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
    } catch (e) {
      if (e.pending) { setPending(e.pending); return renderPending(); }
      S.loginError = e.message; renderLogin();
    }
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
    const anim = !reduced && S.anim; S.anim = false;
    const y = window.scrollY;
    let body = '';
    if (S.tab === 'overview') body = viewOverview();
    else if (S.tab === 'units') body = viewUnits();
    else if (S.tab === 'alerts') body = viewAlerts();
    else if (S.tab === 'admin') body = viewAdmin();
    else if (S.tab === 'settings') body = viewSettings();
    else body = viewNotesShell();
    const ac = alertCount(), fu = openFollowUps();
    const was = !anim && render.tab === S.tab && !reduced ? [...app.querySelectorAll('.cnt')].map(e => e.textContent) : []; render.tab = S.tab;
    app.innerHTML = `<main class="${anim ? 'enter ' + (anim === true ? '' : anim) : ''}">${body}</main>
      <nav class="tabbar ${owner ? 'six' : 'five'} ${anim ? 'anim' : ''}">
        ${tabBtn('overview', 'Overview', ICON.overview)}
        ${tabBtn('units', 'Units', ICON.units)}
        ${tabBtn('alerts', 'Alerts', ICON.alerts, ac)}
        ${tabBtn('notes', 'Follow-ups', ICON.notes, fu)}
        ${tabBtn('settings', 'Settings', ICON.settings)}
        ${owner ? tabBtn('admin', 'Admin', ICON.admin, S.joins) : ''}
      </nav>`;
    bind();
    if (anim) animateIn(); else rollChanged(was);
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
    if (S.tab !== t) { const o = ['overview', 'units', 'alerts', 'notes', 'settings', 'admin']; S.anim = o.indexOf(t) > o.indexOf(S.tab) ? 'next' : 'prev'; buzz(6); }
    if (t === 'admin') { S.adm.users = null; S.adm.audit = null; if (S.joins) S.adm.sec = 'users'; }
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
  // Entrance animation: numbers count up
  function animateIn() {
    if (S.tab !== 'overview') return;
    app.querySelectorAll('.cnt').forEach(el => {
      const m = el.textContent.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/); if (!m) return;
      const target = parseFloat(m[2]), dec = (m[2].split('.')[1] || '').length, t0 = performance.now(), dur = 850;
      const step = t => { const p = Math.max(0, Math.min((t - t0) / dur, 1)), e = 1 - Math.pow(1 - p, 3); el.textContent = m[1] + (target * e).toFixed(dec) + m[3]; if (p < 1) requestAnimationFrame(step); };
      el.textContent = m[1] + (0).toFixed(dec) + m[3]; requestAnimationFrame(step);
    });
  }
  // New data while you are looking: only the numbers that changed roll to their new value
  function rollChanged(was) {
    const now = [...app.querySelectorAll('.cnt')]; if (!was.length || was.length !== now.length) return;
    now.forEach((el, i) => {
      const end = el.textContent, a = was[i].match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/), b = end.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
      if (was[i] === end || !a || !b) return;
      const x = parseFloat(a[2]), y = parseFloat(b[2]), dec = (b[2].split('.')[1] || '').length, t0 = performance.now();
      el.classList.add('changed');
      const step = t => { const p = Math.max(0, Math.min((t - t0) / 700, 1)), e = 1 - Math.pow(1 - p, 3); el.textContent = p < 1 ? b[1] + (x + (y - x) * e).toFixed(dec) + b[3] : end; if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }
  // Bottom sheets: follow the finger down, and slide away when closed
  if (!reduced) new MutationObserver(l => l.forEach(r => r.addedNodes.forEach(m => {
    if (m.nodeType !== 1 || !m.matches('.menu, .shx')) return;
    const p = m.firstElementChild; let y0 = null, dy = 0, t0 = 0;
    m.remove = () => { if (m.dataset.out) return; m.dataset.out = 1; m.style.pointerEvents = 'none'; m.classList.add('closing'); p.style.transition = ''; p.style.transform = 'translateY(105%)'; setTimeout(() => Element.prototype.remove.call(m), 260); };
    const top = e => { for (let n = e.target; n && n !== m; n = n.parentElement) if (n.scrollTop > 0) return false; return !e.target.closest('input, select, textarea'); };
    p.addEventListener('touchstart', e => { y0 = e.touches.length === 1 && top(e) ? e.touches[0].clientY : null; dy = 0; t0 = Date.now(); }, { passive: true });
    p.addEventListener('touchmove', e => { if (y0 == null) return; dy = e.touches[0].clientY - y0; if (dy <= 0) { p.style.transform = ''; return; } p.style.transition = 'none'; p.style.animation = 'none'; p.style.transform = `translateY(${dy}px)`; }, { passive: true });
    p.addEventListener('touchend', () => { if (y0 == null || dy <= 6) return; y0 = null; p.style.transition = ''; if (dy > 130 || (dy > 40 && dy / (Date.now() - t0) > .6)) { const x = m.querySelector('#sxClose'); x ? x.click() : m.remove(); } else p.style.transform = ''; });
  }))).observe(document.body, { childList: true });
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
  // The dashboard: everything below the filters is worked out from the same set of units
  const KEYS5 = ['trip', 'rfr', 'garage', 'idle', 'service'];
  const pct = (a, b) => b ? Math.round(a / b * 1000) / 10 : 0;
  const hoursIn = t => { const m = String(t || '').match(/([\d.]+)\s*(minute|hour|day|week|month|year)/i); return m ? +m[1] * ({ minute: 1 / 60, hour: 1, day: 24, week: 168, month: 720, year: 8760 })[m[2].toLowerCase()] : 0; };
  const garageDays = u => Number(u.daysInGarage) || hoursIn(u.timeInStatus) / 24;
  const idleDays = u => hoursIn(u.timeInStatus) / 24;
  const METRICS = {
    avail: { label: 'Availability', unit: '%', up: true, f: n => pct(sum(n) - n[2], sum(n)) },
    util: { label: 'Utilisation', unit: '%', up: true, f: n => pct(n[0] + n[1], sum(n)) },
    garage: { label: 'In garage', unit: '', up: false, f: n => n[2] },
    idle: { label: 'Idle', unit: '', up: false, f: n => n[3] },
  };
  const sum = a => a.reduce((x, y) => x + y, 0);
  function ovUnits() { const o = S.ov; return S.data.units.filter(u => (o.type === 'all' || u.type === o.type) && (o.project === 'all' || (u.projectBase || '—') === o.project)); }
  /** Last 14 days for the chosen type. The log has no project history, so it only exists for the whole fleet. */
  function ovTrend() {
    const t = S.data.trend, o = S.ov; if (!t || o.project !== 'all') return null;
    if (o.type !== 'all') return t[o.type] && t[o.type].length > 1 ? t[o.type] : null;
    if (!t.Truck || !t.Trailer || t.Truck.length < 2 || t.Truck.length !== t.Trailer.length) return null;
    return t.Truck.map((x, i) => ({ d: x.d, n: x.n.map((v, k) => v + t.Trailer[i].n[k]), ev: x.ev.map((v, k) => v + t.Trailer[i].ev[k]) }));
  }
  const dLabel = d => { const p = d.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString(LOC, { weekday: 'short', day: 'numeric', month: 'short' }); };
  const round1 = n => Math.round(n * 10) / 10;
  function delta(now, prev, upGood, unit) {
    if (prev == null) return '';
    const d = round1(now - prev); if (!d) return '<span class="dl">no change</span>';
    return `<span class="dl ${(d > 0) === upGood ? 'good' : 'bad'}">${d > 0 ? '▲' : '▼'} ${Math.abs(d)}${unit === '%' ? '%' : ''}</span>`;
  }
  function spark(vals) {
    if (!vals || vals.length < 3) return '';
    const lo = Math.min(...vals), hi = Math.max(...vals), r = hi - lo || 1, X = i => 3 + i * 74 / (vals.length - 1), Y = v => 21 - (v - lo) / r * 17;
    return `<svg class="spark" viewBox="0 0 80 24" aria-hidden="true"><polyline points="${vals.map((v, i) => X(i).toFixed(1) + ',' + Y(v).toFixed(1)).join(' ')}"/><circle cx="${X(vals.length - 1)}" cy="${Y(vals[vals.length - 1]).toFixed(1)}" r="3"/></svg>`;
  }

  function viewOverview() {
    const o = S.ov, all = S.data.units;
    const projects = Array.from(new Set(all.map(u => u.projectBase || '—'))).sort((a, b) => a === '—' ? 1 : b === '—' ? -1 : a.localeCompare(b));
    if (o.project !== 'all' && projects.indexOf(o.project) < 0) o.project = 'all';
    const us = ovUnits(), c = counts(us), n = us.length || 1, tr = ovTrend(), prev = tr && tr[tr.length - 2];
    const working = c.trip + c.rfr, idx = ['Truck', 'Trailer', 'all'].indexOf(o.type);
    // status ring
    let at = 0;
    const arcs = KEYS5.filter(k => c[k]).map(k => { const w = c[k] / n * 100, s = at; at += w; const gap = us.length === c[k] ? 0 : Math.min(1.1, w * 0.4);
      return `<circle cx="60" cy="60" r="50" pathLength="100" stroke="${COLORS[k]}" stroke-dasharray="${(w - gap).toFixed(2)} 100" stroke-dashoffset="${(-s).toFixed(2)}"/>`; }).join('');
    const legend = KEYS5.map((k, i) => `<button class="lg" data-dst="${k}"><i style="background:${COLORS[k]}"></i><span>${statusOf(k).short}</span>${prev ? delta(c[k], prev.n[i], k === 'trip', '') : ''}<b>${c[k]}</b></button>`).join('');
    // figures
    const idleLong = us.filter(u => u.statusKey === 'idle' && idleDays(u) > 3), rest = us.filter(u => u.rest), withRfr = us.filter(u => u.latestOpenRfr);
    const gar = us.filter(u => u.statusKey === 'garage'), avgG = gar.length ? round1(sum(gar.map(garageDays)) / gar.length) : 0;
    const M = METRICS, hist = k => tr && tr.map(x => M[k].f(x.n));
    const tile = (id, label, val, extra, sp) => `<button class="card fig" data-fig="${id}"><span>${label}</span><b class="cnt">${val}</b><div>${extra || ''}</div>${sp || ''}</button>`;
    const figs = [
      tile('working', 'Utilisation', pct(working, n) + '%', (prev ? delta(pct(working, n), M.util.f(prev.n), true, '%') : '') + `<em>${working} of ${us.length}</em>`, spark(hist('util'))),
      tile('garage', 'In garage', c.garage, (prev ? delta(c.garage, prev.n[2], false, '') : '') + `<em>${pct(c.garage, n)}%</em>`, spark(hist('garage'))),
      tile('rfr', 'With an open RFR', withRfr.length, `<em>${withRfr.filter(u => u.statusKey !== 'garage').length} not in garage</em>`),
      tile('idle3', 'Idle over 3 days', idleLong.length, `<em>of ${c.idle} idle</em>`),
      tile('rest', 'On 24H rest', rest.length, `<em>${pct(rest.length, n)}%</em>`),
      tile('avg', 'Average garage stay', avgG, '<em>days</em>'),
    ].join('');

    return `${heroHtml()}
      <div class="dash-f"><div class="seg" style="--n:3;--i:${idx}"><span class="seg-ind"></span>${[['Truck', 'Trucks'], ['Trailer', 'Trailers'], ['all', 'All']].map(([k, l]) => `<button data-ot="${k}" class="${o.type === k ? 'on' : ''}">${l}</button>`).join('')}</div>
        <select class="select" id="ovProj" aria-label="Project"><option value="all">All projects</option>${projects.map(p => `<option value="${h(p)}" ${o.project === p ? 'selected' : ''}>${p === '—' ? 'No project' : h(p)}</option>`).join('')}</select></div>
      ${installBanner()}
      ${us.length ? `<div class="section"><div class="card stat-card">
        <button class="donut" data-dst="all" aria-label="All units"><svg viewBox="0 0 120 120">${arcs}</svg><div><b class="cnt">${pct(us.length - c.garage, n)}%</b><span>Availability</span></div></button>
        <div class="lgs">${legend}</div>
        <div class="sub"><b>${us.length}</b> <span>${o.type === 'Truck' ? 'trucks' : o.type === 'Trailer' ? 'trailers' : 'units'}</span>${prev ? '<span> · change since the end of yesterday</span>' : ''}</div>
      </div></div>
      <div class="section"><div class="figs">${figs}</div></div>
      ${trendCard(tr)}
      ${todayCard(tr)}
      <div id="stuckBox">${stuckCard(us)}</div>
      ${o.project === 'all' ? projCard(us) : ''}` : '<div class="empty">No units match</div>'}
      <div style="height:16px"></div>`;
  }

  // --- 14-day chart: drag or tap to read any day
  function trendCard(tr) {
    if (!tr) return S.ov.project !== 'all' && S.data.trend ? '<div class="section"><div class="card hint pad14">The 14-day history covers the whole fleet. Choose “All projects” to see it.</div></div>' : '';
    const m = METRICS[S.ov.metric];
    return `<div class="section"><div class="section-h"><h3>Last 14 days</h3></div><div class="card chart-card">
      <div class="chips in">${Object.keys(METRICS).map(k => `<button class="chip ${S.ov.metric === k ? 'on' : ''}" data-om="${k}">${METRICS[k].label}</button>`).join('')}</div>
      <div class="read"><b id="tVal"></b><span id="tDay"></span></div>
      ${lineChart(tr, m)}
      <details class="fold tbl"><summary>Show as a table</summary><table><thead><tr><th>Day</th>${Object.keys(METRICS).map(k => `<th>${METRICS[k].label}</th>`).join('')}</tr></thead><tbody>
        ${tr.slice().reverse().map(x => `<tr><td>${h(dLabel(x.d))}</td>${Object.keys(METRICS).map(k => `<td>${METRICS[k].f(x.n)}${METRICS[k].unit}</td>`).join('')}</tr>`).join('')}</tbody></table></details>
    </div></div>`;
  }
  const CH = { w: 340, h: 150, l: 30, r: 12, t: 10, b: 22 };
  function lineChart(tr, m) {
    const v = tr.map(x => m.f(x.n)), lo0 = Math.min(...v), hi0 = Math.max(...v), span = Math.max(hi0 - lo0, m.unit ? 2 : 4);
    const st = [1, 2, 5, 10, 20, 50, 100].find(s => span / s <= 4) || 200, lo = Math.max(0, Math.floor((lo0 - span * 0.1) / st) * st), hi = Math.min(m.unit ? 100 : 1e9, Math.ceil((hi0 + span * 0.1) / st) * st) || st;
    const X = i => CH.l + i * (CH.w - CH.l - CH.r) / (tr.length - 1), Y = a => CH.t + (hi - a) / (hi - lo || 1) * (CH.h - CH.t - CH.b);
    const grid = []; for (let g = lo; g <= hi + 0.001; g += st) grid.push(`<line x1="${CH.l}" x2="${CH.w - CH.r}" y1="${Y(g).toFixed(1)}" y2="${Y(g).toFixed(1)}"/><text x="${CH.l - 5}" y="${(Y(g) + 3.5).toFixed(1)}" text-anchor="end">${g}</text>`);
    const pts = v.map((a, i) => X(i).toFixed(1) + ',' + Y(a).toFixed(1)), day = i => new Date(tr[i].d + 'T12:00:00').getDate();
    return `<svg class="line" id="tSvg" viewBox="0 0 ${CH.w} ${CH.h}" role="img" aria-label="${m.label}" tabindex="0"><g class="grid">${grid.join('')}</g>
      <g class="days">${tr.map((x, i) => (tr.length - 1 - i) % 2 ? '' : `<text x="${X(i).toFixed(1)}" y="${CH.h - 6}" text-anchor="middle">${day(i)}</text>`).join('')}</g>
      <polygon class="wash" points="${X(0)},${Y(lo)} ${pts.join(' ')} ${X(v.length - 1)},${Y(lo)}"/><polyline class="ln" points="${pts.join(' ')}"/>
      <line class="cross" id="tX" y1="${CH.t}" y2="${CH.h - CH.b}"/><circle class="dot" id="tDot" r="5"/></svg>`;
  }
  function bindTrend() {
    const svg = $('#tSvg'), tr = ovTrend(); if (!svg || !tr) return;
    const m = METRICS[S.ov.metric], pts = $('.ln', svg).getAttribute('points').split(' ').map(p => p.split(',').map(Number));
    let cur = -1;
    const show = i => {
      i = Math.max(0, Math.min(tr.length - 1, i)); if (i === cur) return; if (cur >= 0) buzz(3); cur = i;
      const v = m.f(tr[i].n), p = i ? m.f(tr[i - 1].n) : null;
      $('#tVal').innerHTML = v + m.unit + ' ' + delta(v, p, m.up, m.unit); $('#tDay').textContent = i === tr.length - 1 ? 'Now' : dLabel(tr[i].d);
      $('#tX').setAttribute('x1', pts[i][0]); $('#tX').setAttribute('x2', pts[i][0]); $('#tDot').setAttribute('cx', pts[i][0]); $('#tDot').setAttribute('cy', pts[i][1]);
    };
    const at = e => { const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * CH.w; show(Math.round((x - CH.l) / ((CH.w - CH.l - CH.r) / (tr.length - 1)))); };
    svg.onpointerdown = at; svg.onpointermove = e => { if (e.pointerType === 'mouse' || e.buttons) at(e); };
    svg.onkeydown = e => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); };
    show(tr.length - 1);
  }

  // --- what happened today
  function todayCard(tr) {
    if (!tr) return '';
    const a = tr[tr.length - 1].ev, b = tr[tr.length - 2].ev, mx = Math.max(1, ...a, ...b);
    return `<div class="section"><div class="section-h"><h3>Today so far</h3><span class="key"><i></i>Today<i class="y"></i>All of yesterday</span></div><div class="card today">
      ${[[0, 'trip', 'Started a trip'], [3, 'idle', 'Went idle'], [2, 'garage', 'Went to garage'], [1, 'rfr', 'RFR opened']].map(([i, k, l]) => `<div class="tb"><span>${l}</span><div><i style="width:${(a[i] / mx * 100).toFixed(1)}%;background:${COLORS[k]}"></i><i class="y" style="width:${(b[i] / mx * 100).toFixed(1)}%"></i></div><b>${a[i]}</b><small>${b[i]}</small></div>`).join('')}
    </div></div>`;
  }

  // --- trucks that are stuck: how long, which ones, where
  const BUCKETS = [[0, 1, 'Under 1'], [1, 3, '1–3'], [3, 7, '3–7'], [7, 14, '7–14'], [14, 1e9, '14+']];
  function stuckSet(us) {
    const k = S.ov.stuck, days = k === 'garage' ? garageDays : idleDays;
    const l = us.filter(u => u.statusKey === k).map(u => ({ u: u, d: days(u) })).sort((a, b) => b.d - a.d);
    return { k: k, l: l, b: BUCKETS.map(([a, z]) => l.filter(x => x.d >= a && x.d < z)) };
  }
  const daysTxt = d => d < 1 ? (Math.round(d * 24) || 1) + ' h' : Math.round(d) + (Math.round(d) === 1 ? ' day' : ' days');
  function stuckCard(us) {
    const s = stuckSet(us), mx = Math.max(1, ...s.b.map(x => x.length)), col = COLORS[s.k];
    const loc = {}; if (s.k === 'garage') s.l.forEach(x => { const g = x.u.garageLocation || '—'; (loc[g] = loc[g] || []).push(x.u); });
    const locs = Object.keys(loc).sort((a, b) => loc[b].length - loc[a].length), lm = locs.length ? loc[locs[0]].length : 1;
    const tabs = [['garage', 'In garage'], ['idle', 'Idle'], ['rfr', 'RFR on the road']];
    return `<div class="section"><div class="section-h"><h3>Needs attention</h3></div><div class="card stuck">
      <div class="seg" style="--n:3;--i:${tabs.findIndex(t => t[0] === s.k)}"><span class="seg-ind"></span>${tabs.map(([k, l]) => `<button data-os="${k}" class="${s.k === k ? 'on' : ''}">${l}</button>`).join('')}</div>
      ${s.l.length ? `<div class="lbl">How many days</div>
      <div class="cols">${s.b.map((x, i) => `<button data-ob="${i}" ${x.length ? '' : 'disabled'}><b>${x.length || ''}</b><i style="height:${(x.length / mx * 64).toFixed(0)}px;background:${col}"></i><span dir="ltr">${BUCKETS[i][2]}</span></button>`).join('')}</div>
      <div class="lbl">Longest</div>
      ${s.l.slice(0, 5).map(({ u, d }) => `<button class="att-row" data-unit="${h(u.unit)}"><div class="att-unit">${h(u.unit)}</div>
        <div><div class="att-sub ar no-tr">${h((s.k === 'garage' && u.garageLocation) || u.driver || '')}</div><div class="att-sub">${h((u.issues || [])[0] && s.k !== 'idle' ? u.issues[0] : u.projectBase || 'No project')}</div></div><div class="att-val">${daysTxt(d)}</div></button>`).join('')}
      ${s.l.length > 5 ? `<button class="link see" data-ob="all">See all ${s.l.length}</button>` : ''}
      ${locs.length > 1 ? `<div class="lbl">Where they are</div><div class="hb">${locs.slice(0, 6).map(g => `<button data-ol="${h(g)}"><span class="ar no-tr">${g === '—' ? 'Not set' : h(g)}</span><div><i style="width:${(loc[g].length / lm * 100).toFixed(1)}%;background:${col}"></i></div><b>${loc[g].length}</b></button>`).join('')}</div>` : ''}`
        : '<div class="empty" style="padding:26px">Nothing here right now</div>'}
    </div></div>`;
  }

  // --- projects
  function projCard(us) {
    const by = {}; us.forEach(u => { const p = u.projectBase || '—'; (by[p] = by[p] || []).push(u); });
    const rows = Object.keys(by).map(p => { const c = counts(by[p]); return { p: p, n: by[p].length, c: c, w: c.trip + c.rfr, bad: c.garage + c.idle }; });
    const f = { size: (a, b) => b.n - a.n, bad: (a, b) => b.bad - a.bad || b.n - a.n, util: (a, b) => a.w / a.n - b.w / b.n || b.n - a.n }[S.ov.sort];
    rows.sort((a, b) => (a.p === '—') - (b.p === '—') || f(a, b));
    return `<div class="section"><div class="section-h"><h3>Projects</h3></div><div class="card pj">
      <div class="chips in">${[['size', 'Biggest'], ['bad', 'Most not working'], ['util', 'Lowest utilisation']].map(([k, l]) => `<button class="chip ${S.ov.sort === k ? 'on' : ''}" data-op="${k}">${l}</button>`).join('')}</div>
      ${rows.map(r => `<button class="pj-row" data-project="${h(r.p)}"><div class="pj-t"><b>${r.p === '—' ? 'No project' : h(r.p)}</b><span>${r.w} of ${r.n} working</span><em>${Math.round(r.w / r.n * 100)}%</em></div>
        <div class="pj-bar">${KEYS5.filter(k => r.c[k]).map(k => `<i style="flex:${r.c[k]};background:${COLORS[k]}"></i>`).join('')}</div>
        ${r.bad || r.c.rfr ? `<div class="pj-b">${[['garage', 'in garage'], ['idle', 'idle'], ['rfr', 'RFR open'], ['service', 'service']].filter(x => r.c[x[0]]).map(x => `<span><i style="background:${COLORS[x[0]]}"></i>${r.c[x[0]]} ${x[1]}</span>`).join('')}</div>` : ''}</button>`).join('')}
    </div></div>`;
  }

  // A list of trucks behind any number on the dashboard
  function openList(title, units) {
    if (!units.length) return toast('Nothing here right now');
    const m = document.createElement('div'); m.className = 'menu';
    m.innerHTML = `<div class="menu-panel ulist"><div class="ul-h"><b>${title}</b><span>${units.length}</span><button class="icon-btn" aria-label="Close">×</button></div><div class="ul-b">${units.slice(0, 150).map(unitCard).join('')}</div></div>`;
    m.onclick = e => { if (e.target === m || e.target.closest('.icon-btn')) m.remove(); };
    m.querySelectorAll('[data-unit]').forEach(b => b.onclick = () => { m.remove(); openUnit(b.dataset.unit); });
    document.body.appendChild(m);
  }
  function bindOverview() {
    const o = S.ov, again = () => { render.keepScroll = true; render(); };
    const go = (status, project) => { S.f = { q: '', status: status, type: o.type, project: project }; if (o.type === 'all') S.f.type = 'Truck'; S.limit = 80; setTab('units'); };
    app.querySelectorAll('[data-ot]').forEach(b => b.onclick = () => { o.type = b.dataset.ot; store.set('ovType', o.type); buzz(5); again(); });
    const pj = $('#ovProj'); if (pj) pj.onchange = () => { o.project = pj.value; pj.blur(); again(); };
    app.querySelectorAll('[data-om]').forEach(b => b.onclick = () => { o.metric = b.dataset.om; again(); });
    app.querySelectorAll('[data-op]').forEach(b => b.onclick = () => { o.sort = b.dataset.op; again(); });
    app.querySelectorAll('main [data-project]').forEach(b => b.onclick = () => go('all', b.dataset.project));
    const us = ovUnits(), ofK = k => us.filter(u => u.statusKey === k);
    app.querySelectorAll('[data-dst]').forEach(b => b.onclick = () => { const k = b.dataset.dst; o.type === 'all' ? openList(k === 'all' ? 'All units' : statusOf(k).label, k === 'all' ? us : ofK(k)) : go(k, o.project); });
    const long = (l, f) => l.slice().sort((a, b) => f(b) - f(a));
    const F = { working: ['Working now', () => us.filter(u => u.statusKey === 'trip' || u.statusKey === 'rfr')], garage: ['In garage', () => long(ofK('garage'), garageDays)], rfr: ['With an open RFR', () => us.filter(u => u.latestOpenRfr)],
      idle3: ['Idle over 3 days', () => long(ofK('idle').filter(u => idleDays(u) > 3), idleDays)], rest: ['On 24H rest', () => us.filter(u => u.rest)], avg: ['In garage', () => long(ofK('garage'), garageDays)] };
    app.querySelectorAll('[data-fig]').forEach(b => b.onclick = () => { const f = F[b.dataset.fig]; openList(f[0], f[1]()); });
    bindTrend(); bindStuck();
  }
  function bindStuck() {
    const box = $('#stuckBox'); if (!box) return;
    const us = ovUnits();
    box.querySelectorAll('[data-os]').forEach(b => b.onclick = () => { S.ov.stuck = b.dataset.os; buzz(5); box.innerHTML = stuckCard(us); bindStuck(); });
    box.querySelectorAll('[data-unit]').forEach(b => b.onclick = () => openUnit(b.dataset.unit));
    box.querySelectorAll('[data-ob]').forEach(b => b.onclick = () => { const s = stuckSet(us), i = b.dataset.ob; openList(statusOf(s.k).label, (i === 'all' ? s.l : s.b[+i]).map(x => x.u)); });
    box.querySelectorAll('[data-ol]').forEach(b => b.onclick = () => openList('In garage', stuckSet(us).l.map(x => x.u).filter(u => (u.garageLocation || '—') === b.dataset.ol)));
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
    const l = S.data.units.filter(u =>
      (f.status === 'all' || u.statusKey === f.status) &&
      (f.type === 'all' || u.type === f.type) &&
      (f.project === 'all' || u.projectBase === f.project || (f.project === '—' && !u.projectBase)) &&
      (!q || [u.unit, u.paired, u.driver, u.activeWo, u.project, u.latestOpenRfr, u.garageLocation, (u.issues || []).join(' ')].join(' ').toLowerCase().indexOf(q) >= 0));
    return f.rfr ? l.sort((a, b) => ((b.rf || {}).y || 0) - ((a.rf || {}).y || 0) || ((b.rf || {}).o || 0) - ((a.rf || {}).o || 0)) : l;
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
        ${S.f.rfr && u.rf ? `<span class="tag trfr">${u.rf.y} RFR${u.rf.y === 1 ? '' : 's'}</span>` : ''}
        ${notes ? `<span class="tag tnote">${notes} note${notes > 1 ? 's' : ''}</span>` : ''}
        <span class="muted" style="margin-left:auto">${h(u.timeInStatus)}</span>
      </div>
      ${u.statusKey === 'garage' && u.garageLocation ? `<div class="unit-line">${u.daysInGarage ? `<span class="muted">${h(u.daysInGarage)} days in garage ·</span>` : ''}<span class="muted ar">${h(u.garageLocation)}</span></div>` : ''}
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
        ${S.data.rfrInfo ? `<button class="chip ${S.f.rfr ? 'on' : ''}" id="fRfr">Most RFRs</button>` : ''}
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
        <button class="ev ${e.id > seen ? 'new' : ''} ${e.kind === 'broadcast' ? 'bc' : ''}" ${e.unit ? `data-unit="${h(e.unit)}"` : e.kind === 'join' ? 'data-joins' : ''}>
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
    const p = perms();   // a custom role
    return ['You get: trucks with a follow-up', 'follow-ups assigned to you', p.projAlerts && 'your projects', p.opsAlerts && 'idle trucks and trucks at the garage',
      p.canWatch && 'trucks you watch', p.canWatchProjects && 'projects you follow'].filter(Boolean).join(' · ');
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
    o.innerHTML = splash('ROMS Fleet', l === 'ar' ? 'جاري إعادة تشغيل التطبيق بالعربية' : 'Restarting in English');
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
  // Straight from SQL (fast). If that is slow or refuses, the usual server answers.
  async function unitData(id) {
    if (CFG.SQL_URL && !window.ROMS_MOCK) {
      const stop = new AbortController(), t = setTimeout(() => stop.abort(), 4000);
      try {
        const r = await fetch(CFG.SQL_URL + '/rest/v1/rpc/app_unit', { method: 'POST', signal: stop.signal, headers: { 'Content-Type': 'application/json', apikey: CFG.SQL_KEY }, body: JSON.stringify({ s: S.session, u: id }) });
        const d = r.ok ? await r.json() : null;
        if (d && d.log) return d;
      } catch (e) { /* use the server */ } finally { clearTimeout(t); }
    }
    return (await api('unit', { unit: id })).data;
  }
  function openUnit(id) {
    const u = S.data.units.find(x => x.unit === id);
    sheet.dataset.unit = id;
    unitDetail = null; refreshSheet.sig = id + JSON.stringify(u);
    sheet.innerHTML = unitSheetHtml(id, u);
    sheet.classList.add('open'); sheet.setAttribute('aria-hidden', 'false'); sheet.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    if (location.hash !== '#unit=' + encodeURIComponent(id)) history.pushState({ unit: id }, '', '#unit=' + encodeURIComponent(id));
    bindSheet();
    startGps(id);
    unitData(id).then(d => {
      if (sheet.dataset.unit !== id) return;
      unitDetail = d;
      fillUnitExtras();
    }).catch(e => { const x = $('#uHist'); if (x) x.innerHTML = `<div class="empty">${h(e.message)}</div>`; });
  }
  function closeSheet() {
    stopGps();
    sheet.classList.remove('open'); sheet.setAttribute('aria-hidden', 'true'); sheet.dataset.unit = '';
    document.body.style.overflow = '';
  }
  window.addEventListener('popstate', () => { if (sheet.classList.contains('open')) closeSheet(); });

  /* ---------------- share a truck: image card + short text ---------------- */
  const SH_COL = { trip: '#16a34a', rfr: '#d97706', garage: '#dc2626', idle: '#475569', service: '#1b4586' };
  const shLabel = u => ({ trip: 'On Trip', rfr: 'On Trip · RFR Open', garage: 'In Garage', idle: 'Idle', service: 'Service' })[u.statusKey] || u.status;
  const AR = /[\u0600-\u06FF]/;
  // "23/Dec 10:08 · New WO A → B · after 20 Minutes | …" → "10:08 AM, new work order (before: A)"
  function lastChange(log) {
    const p = String(log || '').split(' | ')[0].split(' · ').map(x => x.trim());
    const m = (p[0] || '').match(/^(\d{1,2})\/([A-Za-z]{3})(?:\/\d{4})?\s+(\d{1,2}):(\d{2})/); if (!m || !p[1]) return '';
    const now = new Date(), H = +m[3], time = ((H % 12) || 12) + ':' + m[4] + (H < 12 ? ' AM' : ' PM');
    const today = +m[1] === now.getDate() && MONTHS[m[2].toLowerCase()] === now.getMonth();
    const wo = p[1].match(/^New WO (\S+) → (\S+)$/), after = (p[2] || '').replace(/(\d+) (\w)/, (x, a, b) => a + ' ' + b.toLowerCase());
    return (today ? time : m[1] + ' ' + m[2] + ', ' + time) + ', ' + (wo ? 'new work order (before: ' + wo[1] + ')' : p[1].replace(/^Project/, 'project') + (after ? ' (' + after + ')' : ''));
  }
  const withTimeout = (p, ms, d) => Promise.race([p.catch(() => d), new Promise(r => setTimeout(() => r(d), ms))]);
  const places = {};
  async function placeName(p) {
    const k = p.lat.toFixed(3) + ',' + p.lon.toFixed(3); if (places[k]) return places[k];
    const j = await (await fetch('https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=16&accept-language=en&lat=' + p.lat + '&lon=' + p.lon)).json(), a = j.address || {};
    let l = [a.road || a.hamlet, a.suburb || a.neighbourhood || a.quarter || a.village || a.town || a.city_district, a.city || a.state].filter(Boolean);
    if (l.some(x => !AR.test(x))) l = l.filter(x => !AR.test(x));
    return places[k] = l.filter((x, i) => l.indexOf(x) === i).join(', ');
  }
  const loadImg = (src, cors) => new Promise((ok, bad) => { const i = new Image(); if (cors) i.crossOrigin = 'anonymous'; i.onload = () => ok(i); i.onerror = bad; i.src = src; });
  async function drawMap(g, p, x, y, w, ht, label, col) {
    g.save(); g.beginPath(); g.rect(x, y, w, ht); g.clip(); g.fillStyle = '#e8edf3'; g.fillRect(x, y, w, ht);
    const z = 16, T = 256 * 0.75, n = Math.pow(2, z), r = p.lat * Math.PI / 180, cx = (p.lon + 180) / 360 * n * T, cy = (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n * T, x0 = cx - w / 2, y0 = cy - ht * .55;
    const jobs = [];
    for (let i = Math.floor(x0 / T); i <= Math.floor((x0 + w) / T); i++) for (let j = Math.floor(y0 / T); j <= Math.floor((y0 + ht) / T); j++)
      jobs.push(withTimeout(loadImg('https://tile.openstreetmap.org/' + z + '/' + i + '/' + j + '.png', true), 6000, null).then(im => { if (im) g.drawImage(im, x + i * T - x0, y + j * T - y0, T + .5, T + .5); }));
    await Promise.all(jobs);
    const px = x + w / 2, py = y + ht * .55, dot = (R, c) => { g.beginPath(); g.arc(px, py, R, 0, 7); g.fillStyle = c; g.fill(); };
    dot(22, col + '40'); dot(13, '#fff'); dot(9, col);
    g.font = '700 13px ' + SH_FONT; const tw = g.measureText(label).width + 22;
    g.fillStyle = '#0b1f3a'; rr(g, px - tw / 2, py - 54, tw, 26, 8); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(label, px, py - 36.5);
    g.font = '500 9.5px ' + SH_FONT; const c = '© OpenStreetMap', cw = g.measureText(c).width + 12;
    g.fillStyle = '#ffffffcc'; g.fillRect(x + w - cw, y + ht - 16, cw, 16); g.fillStyle = '#334155'; g.textAlign = 'left'; g.fillText(c, x + w - cw + 6, y + ht - 5);
    g.restore();
  }
  const SH_FONT = 'Roboto, -apple-system, "Segoe UI", "Noto Sans Arabic", Tahoma, sans-serif';
  function rr(g, x, y, w, ht, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + ht, r); g.arcTo(x + w, y + ht, x, y + ht, r); g.arcTo(x, y + ht, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  // One line of text that always fits: smaller first, then cut
  function put(g, s, x, y, size, weight, col, max, align) {
    s = String(s || '—'); g.fillStyle = col; g.textAlign = align || 'left'; g.direction = AR.test(s) && !/[A-Za-z]{3}/.test(s) ? 'rtl' : 'ltr';
    for (let z = size; ; z -= .5) { g.font = weight + ' ' + z + 'px ' + SH_FONT; if (g.measureText(s).width <= max || z <= size * .72) break; }
    if (g.measureText(s).width > max) { while (s.length > 2 && g.measureText(s + '…').width > max) s = s.slice(0, -1); s += '…'; }
    g.fillText(s, x, y); g.direction = 'ltr';
  }
  async function shareData(id) {
    const all = S.data.units, u = all.find(x => x.unit === id), mate = all.find(x => x.unit === u.paired);
    const truck = u.type === 'Trailer' ? mate : u, trailer = u.type === 'Trailer' ? u : mate;
    const d = unitDetail || await withTimeout(unitData(id), 8000, null);
    let p = GPS.unit === id ? GPS.last : null;
    if (!p) p = await withTimeout(api('gps', { units: [id] }).then(j => (j.data.pos || {})[id] || null), 7000, null);
    const place = p ? await withTimeout(placeName(p), 3500, '') : '';
    return { u: u, truck: truck ? truck.unit : u.type === 'Trailer' ? u.paired : '', trailer: trailer ? trailer.unit : u.type === 'Trailer' ? '' : u.paired, tr: (truck || {}).rf, tl: (trailer || {}).rf,
      sup: d && d.pm && d.pm.supervisor, rfrs: (d && d.rfrs) || [], p: p, place: place, log: u.lastLog || (mate && mate.lastLog) || '', phones: u.phones || (mate && mate.phones) || [] };
  }
  async function shareCard(s) {
    const u = s.u, W = 540, col = SH_COL[u.statusKey] || '#475569', garage = u.statusKey === 'garage';
    const openCodes = s.rfrs.map(r => r.rfrCode).filter(Boolean), code = openCodes.join(', ') || String(u.latestOpenRfr || '').replace(/^RFR\s*/i, '');
    const faults = []; s.rfrs.forEach(r => (r.issues || []).forEach(i => { if (faults.indexOf(i.text) < 0) faults.push(i.text); }));
    if (!faults.length && code) (u.issues || []).forEach(t => faults.push(t));
    const old = gpsOld(s.p), oc = old && old.bad ? '#b91c1c' : '#c2410c';
    const year = (S.data.rfrInfo || {}).year || String(new Date().getFullYear());
    const gd = garage ? Number(u.daysInGarage) || 0 : 0;      // the whole stay, also when the project changed meanwhile
    const cells = [['PROJECT', u.projectBase || 'No project'], ['SUPERVISOR', s.sup], ['DRIVER', u.driver || 'No driver'], garage ? ['GARAGE', u.garageLocation] : ['WORK ORDER', u.activeWo || 'None']];
    const boxes = [s.tr && [s.tr.y, 'Truck ' + s.truck, SH_TRUCK], s.tl && [s.tl.y, 'Trailer ' + s.trailer, SH_TRAILER]].filter(Boolean), rfrH = boxes.length ? 122 : 46;
    const gridH = cells.length / 2 * 58, fl = faults.slice(0, 3), faultH = fl.length ? 34 + fl.length * 22 : 0, mapH = s.p ? 250 : 0;
    const H = 82 + 92 + gridH + rfrH + faultH + mapH + 62 + 34, K = 2, c = document.createElement('canvas'); c.width = W * K; c.height = H * K;
    const g = c.getContext('2d'); g.scale(K, K); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
    const line = (x1, y1, x2, y2, k) => { g.strokeStyle = k || '#e6ebf2'; g.lineWidth = 1; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
    const gr = g.createLinearGradient(0, 0, W, 82); gr.addColorStop(0, '#0b1f3a'); gr.addColorStop(1, '#16335f'); g.fillStyle = gr; g.fillRect(0, 0, W, 82);
    try { const lg = await loadImg('logo-white.png'); g.drawImage(lg, 22, 18, 46 * lg.width / lg.height, 46); } catch (e) { put(g, 'Reliance', 22, 50, 24, 700, '#fff', 200); }
    const now = new Date(), when = now.getDate() + ' ' + now.toLocaleDateString('en-GB', { month: 'short' }) + ' ' + now.getFullYear() + ', ' + ((now.getHours() % 12) || 12) + ':' + String(now.getMinutes()).padStart(2, '0') + (now.getHours() < 12 ? ' AM' : ' PM');
    put(g, 'Vehicle Status Report', W - 22, 40, 17, 700, '#fff', 300, 'right'); put(g, 'ROMS Fleet · ' + when, W - 22, 59, 12.5, 400, '#93c5fd', 300, 'right');
    let y = 82;
    put(g, 'TRUCK', 22, y + 30, 11, 600, '#64748b', 120); put(g, s.truck || 'None', 22, y + 59, 25, 700, '#0b1f3a', 130);
    put(g, 'TRAILER', 164, y + 30, 11, 600, '#64748b', 120); put(g, s.trailer || 'None', 164, y + 59, 25, 700, '#0b1f3a', 130);
    const lab = shLabel(u); g.font = '700 16px ' + SH_FONT; const pw = Math.min(g.measureText(lab).width + 28, 220);
    g.fillStyle = col; rr(g, W - 22 - pw, y + 19, pw, 31, 15.5); g.fill(); put(g, lab, W - 22 - pw / 2, y + 40.5, 16, 700, '#fff', pw - 20, 'center');
    put(g, 'for ' + (gd > 1 ? gd + ' days' : String(u.timeInStatus || '').toLowerCase()) + (u.rest ? ' · 24H Rest' : ''), W - 22, y + 69, 12.5, 600, '#475569', 220, 'right');
    y += 92; line(0, y, W, y, '#dbe3ec');
    cells.forEach((k, i) => { const x = i % 2 ? W / 2 + 22 : 22, yy = y + Math.floor(i / 2) * 58; put(g, k[0], x, yy + 23, 11, 600, '#64748b', 220); put(g, k[1] === 0 ? '0' : k[1], x, yy + 44, 16, 600, k[2] || '#0b1f3a', W / 2 - 40); if (i % 2) line(0, yy + 58, W, yy + 58); });
    line(W / 2, y, W / 2, y + gridH); y += gridH;
    g.fillStyle = '#f8fafc'; g.fillRect(0, y, W, rfrH); put(g, 'REPAIR REQUESTS (RFR) · ' + year, 22, y + 27, 11, 600, '#64748b', 220);
    const op = code ? 'Open: ' + code : 'None open'; g.font = '700 13px ' + SH_FONT; const ow = Math.min(g.measureText(op).width + 24, 270);
    g.fillStyle = code ? '#fee2e2' : '#dcfce7'; rr(g, W - 22 - ow, y + 11, ow, 25, 12.5); g.fill(); put(g, op, W - 22 - ow / 2, y + 28, 13, 700, code ? '#b91c1c' : '#15803d', ow - 18, 'center');
    boxes.forEach((b, i) => {
      const bw = boxes.length > 1 ? (W - 46) / 2 : W - 36, x = 18 + i * (bw + 10), by = y + 44;
      g.fillStyle = '#fff'; g.strokeStyle = '#e2e8f0'; g.lineWidth = 1; rr(g, x, by, bw, 64, 13); g.fill(); g.stroke();
      g.fillStyle = '#eaf0f8'; rr(g, x + 12, by + 10, 44, 44, 11); g.fill();
      g.save(); g.translate(x + 21, by + 19); g.scale(26 / 24, 26 / 24); g.strokeStyle = '#16335f'; g.lineWidth = 1.8; g.lineJoin = 'round'; g.stroke(new Path2D(b[2])); g.restore();
      put(g, String(b[0]), x + 68, by + 32, 27, 700, '#0b1f3a', 60); g.font = '700 27px ' + SH_FONT; const nw = g.measureText(String(b[0])).width;
      put(g, b[0] === 1 ? 'RFR' : 'RFRs', x + 68 + nw + 6, by + 32, 15, 600, '#0b1f3a', 60); put(g, b[1], x + 68, by + 52, 13, 500, '#64748b', bw - 80);
    });
    y += rfrH;
    if (faultH) { g.fillStyle = '#fef2f2'; g.fillRect(0, y, W, faultH); put(g, 'FAULTS REPORTED' + (faults.length > 3 ? ' (3 of ' + faults.length + ')' : ''), 22, y + 22, 11, 600, '#b91c1c', 300); fl.forEach((f, i) => put(g, AR.test(f) ? f : '• ' + f, AR.test(f) ? W - 22 : 22, y + 44 + i * 22, 15, 500, '#0b1f3a', W - 44, AR.test(f) ? 'right' : 'left')); y += faultH; }
    if (s.p) { await drawMap(g, s.p, 0, y, W, mapH, id_(s), old ? oc : s.p.speed > 3 ? '#16a34a' : '#475569');
      if (old) { g.font = '700 13px ' + SH_FONT; const t = old.text, w = g.measureText(t).width + 26; g.fillStyle = oc; rr(g, 14, y + 14, w, 28, 14); g.fill(); put(g, t, 14 + w / 2, y + 32.5, 13, 700, '#fff', w - 16, 'center'); }
      y += mapH; }
    if (old) {
      g.fillStyle = old.bad ? '#fef2f2' : '#fff7ed'; g.fillRect(0, y, W, 62);
      put(g, 'Last seen at ' + (s.place || s.p.lat.toFixed(5) + ', ' + s.p.lon.toFixed(5)), 22, y + 27, 15, 600, '#0b1f3a', W - 44); put(g, 'Signal from ' + gpsTime(s.p.time) + '. The truck may have moved since.', 22, y + 46, 12.5, 600, oc, W - 44);
    } else if (s.p) {
      const st = s.p.speed > 3 ? 'Moving at ' + Math.round(s.p.speed) + ' km/h' : s.p.ign === 'on' ? 'Stopped, engine on' : 'Parked';
      put(g, s.place || s.p.lat.toFixed(5) + ', ' + s.p.lon.toFixed(5), 22, y + 27, 15, 600, '#0b1f3a', W - 44); put(g, st + ' · last GPS signal ' + gpsTime(s.p.time), 22, y + 46, 12.5, 400, '#64748b', W - 44);
    } else { put(g, 'Location not available', 22, y + 27, 15, 600, '#0b1f3a', W - 44); put(g, 'No GPS signal for this truck right now', 22, y + 46, 12.5, 400, '#64748b', W - 44); }
    y += 62; g.fillStyle = '#f1f5f9'; g.fillRect(0, y, W, 34);
    put(g, 'Reliance Operations & Maintenance Services', 22, y + 21.5, 11.5, 400, '#64748b', 300); put(g, 'Sent by ' + ((S.user && S.user.name) || 'ROMS Fleet'), W - 22, y + 21.5, 11.5, 400, '#64748b', 200, 'right');
    return new Promise((ok, bad) => c.toBlob(b => b ? ok(b) : bad(new Error('Could not make the image')), 'image/jpeg', .93));
  }
  const SH_TRUCK = 'M1 5h13v11H1zM14 9h4l4 4v3h-8zM4 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0', SH_TRAILER = 'M5 5h18v11H5zM5 14H1M13 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M18 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0';
  const id_ = s => s.truck || s.trailer;
  // "23 December 2026 19:48" → "7:48 PM" today, or "22 Dec, 7:48 PM"
  function gpsTime(t) {
    const m = String(t || '').match(/^(\d{1,2}) ([A-Za-z]{3})[a-z]* (\d{4}) (\d{1,2}):(\d{2})/); if (!m) return to12(t);
    const n = new Date(), x = ((+m[4] % 12) || 12) + ':' + m[5] + (+m[4] < 12 ? ' AM' : ' PM');
    return +m[1] === n.getDate() && MONTHS[m[2].toLowerCase()] === n.getMonth() ? x : m[1] + ' ' + m[2] + (+m[3] === n.getFullYear() ? '' : ' ' + m[3]) + ', ' + x;
  }
  // Only what the image can't do (tap to call, tap to open) or doesn't show
  function shareText(s) {
    const l = [], c = lastChange(s.log);
    if (s.phones.length) l.push('📞 *Driver:* ' + s.phones.join(' · '));
    if (s.p) l.push('📍 *' + (gpsOld(s.p) ? 'Last seen ' + gpsOld(s.p).ago : 'Open in Maps') + ':* https://maps.google.com/?q=' + s.p.lat.toFixed(6) + ',' + s.p.lon.toFixed(6));
    if (c) l.push('🕒 *Last change:* ' + c);
    return l.join('\n');
  }
  async function openShare(id) {
    const m = document.createElement('div'); m.className = 'shx';
    m.innerHTML = `<div class="shx-box"><div class="shx-h"><b>Share ${h(id)}</b><button class="x" id="sxClose" aria-label="Close">×</button></div>
      <div class="shx-body" id="sxBody"><div class="shx-wait"><i></i><span>Preparing the report…</span></div></div>
      <div class="shx-f"><button class="btn" id="sxSend" disabled>${ICON.share}<span>Send</span></button><div><button class="shx-2" id="sxSave" disabled>Save image</button><button class="shx-2" id="sxCopy" disabled>Copy text</button></div></div></div>`;
    document.body.appendChild(m);
    let url = ''; const close = () => { m.remove(); if (url) URL.revokeObjectURL(url); };
    $('#sxClose', m).onclick = close; m.onclick = e => { if (e.target === m) close(); };
    try {
      const s = await shareData(id), text = shareText(s), blob = await shareCard(s); if (!m.isConnected) return;
      const file = new File([blob], id.replace(/[^\w-]/g, '_') + '-status.jpg', { type: 'image/jpeg' }); url = URL.createObjectURL(blob);
      $('#sxBody', m).innerHTML = `<img src="${url}" alt="Vehicle status report"><pre class="no-tr note-text" dir="ltr">${h(text).replace(/\*([^*\n]+)\*/g, '<b>$1</b>')}</pre>`;
      const copy = () => navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject();
      const save = () => { const a = document.createElement('a'); a.href = url; a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); };
      const can = !!(navigator.canShare && navigator.canShare({ files: [file] }));
      $('#sxSend', m).onclick = () => {
        if (can) {
          if (text) copy().catch(() => {});      // some phones drop the text next to an image: it is ready to paste
          navigator.share({ files: [file], text: text }).then(() => { close(); if (isIOS && text) toast('Text copied. Paste it if WhatsApp left it out'); }).catch(e => { if (e && e.name !== 'AbortError') toast('Could not open the share menu. Use Save image'); });
        } else { save(); copy().then(() => toast('Image saved, text copied'), () => toast('Image saved')); }
      };
      $('#sxSave', m).onclick = save; $('#sxCopy', m).onclick = () => copy().then(() => toast('Copied'), () => prompt('Copy', text));
      m.querySelectorAll('.shx-f button').forEach(b => { b.disabled = false; }); if (!text) $('#sxCopy', m).style.display = 'none';
    } catch (e) { const b = $('#sxBody', m); if (b) b.innerHTML = `<div class="empty">${h(e.message)}</div>`; }
  }

  /* ---------------- RFR record ---------------- */
  const dayMs = s => { const m = String(s || '').match(/^(\d{1,2})-([A-Za-z]{3})-(\d{2,4})$/); return m ? new Date(m[3].length === 2 ? 2000 + +m[3] : +m[3], MONTHS[m[2].toLowerCase()], +m[1]).getTime() : 0; };
  function rfrRecord(u) {
    const r = u.rf, inf = S.data.rfrInfo; if (!r || !inf) return '';
    const mate = S.data.units.find(x => x.unit === u.paired), t = dayMs(r.l), d0 = new Date(); d0.setHours(0, 0, 0, 0);
    const n = t ? Math.max(0, Math.round((d0 - t) / 864e5)) : -1, last = n < 0 ? '—' : n === 0 ? 'Today' : n === 1 ? 'Yesterday' : n + ' days ago';
    const cl = r.c == null ? '—' : r.c < 1 / 24 ? 'Under 1 hour' : r.c < 1 ? Math.round(r.c * 24) + (Math.round(r.c * 24) === 1 ? ' hour' : ' hours') : (Math.round(r.c * 10) / 10) + (r.c === 1 ? ' day' : ' days');
    const avg = (inf.avg || {})[u.type] || 0, max = Math.max(avg * 3, r.y, 1), k = /critical/i.test(r.s) ? 'bad' : /watch/i.test(r.s) ? 'mid' : 'ok', s = dayMs(inf.since);
    return `<div class="section"><div class="section-h"><h3>RFR record · ${h(inf.year)}</h3></div><div class="card rr">
      <div class="rr-t"><div><b class="rr-n">${r.y}</b><span>RFRs reported this year</span></div>${r.s ? `<span class="rr-p ${k}">${h(k === 'mid' ? 'Needs watching' : r.s)}</span>` : ''}</div>
      <div class="rr-m"><div><b class="${r.o ? 'neg' : 'pos'}">${r.o || 'None'}</b><span>Open now</span></div><div><b>${last}</b><span>Last RFR</span></div><div><b>${cl}</b><span>Avg. to close</span></div></div>
      ${avg ? `<div class="rr-c"><p><span>Compared with the fleet</span><span>${u.type === 'Trailer' ? 'Average per trailer' : 'Average per truck'} <b>${avg}</b></span></p><div class="rr-b"><i class="${r.y > avg ? 'hi' : ''}" style="width:${Math.round(r.y / max * 100)}%"></i><u style="inset-inline-start:${Math.round(avg / max * 100)}%"></u></div></div>` : ''}
      ${mate && mate.rf ? `<button class="rr-l" data-open="${h(mate.unit)}"><span><b>${h(mate.type)} ${h(mate.unit)}</b><em>RFRs reported this year</em></span><b>${mate.rf.y}</b></button>` : ''}
      ${s && new Date(s).getMonth() > 0 ? `<div class="rr-f">Recorded since ${new Date(s).getDate()} ${new Date(s).toLocaleDateString(LOC, { month: 'short' })} ${new Date(s).getFullYear()}</div>` : ''}
    </div></div>`;
  }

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
  const truckIcon = p => L.divIcon({ className: 'gps-pin ' + (gpsOld(p) ? 'off' : p.speed > 3 ? 'moving' : p.ign === 'on' ? 'on' : 'off'),
    html: '<span></span>', iconSize: [22, 22], iconAnchor: [11, 11] });
  // How old is a signal? null while it is under an hour, else { text, bad: over a day }
  function gpsOld(p) {
    const m = String((p && p.time) || '').match(/^(\d{1,2}) ([A-Za-z]{3})[a-z]* (\d{4}) (\d{1,2}):(\d{2})/); if (!m) return null;
    const min = (Date.now() - new Date(+m[3], MONTHS[m[2].toLowerCase()], +m[1], +m[4], +m[5]).getTime()) / 60000; if (min < 60) return null;
    const hr = Math.floor(min / 60), d = Math.floor(hr / 24), n = d ? d + (d === 1 ? ' day' : ' days') : hr + (hr === 1 ? ' hour' : ' hours');
    return { bad: d > 0, ago: n + ' ago', text: d ? 'No GPS signal for ' + n : 'Old location, ' + n + ' ago' };
  }
  // The dot drives to its new place instead of jumping (far jumps are not animated)
  function glide(mk, ll) {
    const a = mk.getLatLng(), b = L.latLng(ll), d = a.distanceTo(b), run = mk._run = {}; if (d < 1) return;
    if (reduced || d > 3000) { mk.setLatLng(b); return; }
    const t0 = performance.now(), ms = 2600;
    const step = t => { if (mk._run !== run || !mk._map) return; const p = Math.max(0, Math.min(1, (t - t0) / ms)), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      mk.setLatLng([a.lat + (b.lat - a.lat) * e, a.lng + (b.lng - a.lng) * e]); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  const setPin = (mk, p) => { const i = truckIcon(p); if (mk.options.icon.options.className !== i.options.className) mk.setIcon(i); };
  function gpsText(p) {
    if (!p) return '';
    const old = gpsOld(p);
    if (old) return `<b class="${old.bad ? 'gps-dead' : 'gps-old'}">${old.text}</b>
      <span class="muted">Last signal ${h(to12(p.time))}${p.via ? ' · via ' + h(p.via) : ''} · <span>may have moved since</span></span>`;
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
    if (info) info.innerHTML = `<span class="gps-dot ${gpsOld(p) ? (gpsOld(p).bad ? 'off' : 'old') : p.speed > 3 ? 'moving' : ''}"></span>${gpsText(p)}<span class="gps-open">Full map ›</span>`;
    try { await loadLeaflet(); } catch (e) { if (box) box.innerHTML = `<div class="gps-wait">${h(e.message)}</div>`; return; }
    if (!GPS.unit) return;
    const ll = [p.lat, p.lon];
    if (box && !GPS.mini) {
      box.innerHTML = '';
      GPS.mini = L.map(box, { zoomControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false, boxZoom: false, keyboard: false, touchZoom: false, tap: false, attributionControl: false }).setView(ll, 14);
      L.tileLayer(TILE, { maxZoom: 19 }).addTo(GPS.mini);
      GPS.miniMk = L.marker(ll, { icon: truckIcon(p), interactive: false }).addTo(GPS.mini);
    } else if (GPS.mini) { glide(GPS.miniMk, ll); setPin(GPS.miniMk, p); GPS.mini.panTo(ll, { animate: true }); }
    if (GPS.full) {
      glide(GPS.fullMk, ll); setPin(GPS.fullMk, p);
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
      ${rfrRecord(u)}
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
      if (S.data.units.some(x => x.unit === sheet.dataset.unit)) openShare(sheet.dataset.unit);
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
    if (S.tab === 'overview') bindOverview();
    app.querySelectorAll('main [data-unit]').forEach(b => b.onclick = () => openUnit(b.dataset.unit));
    app.querySelectorAll('[data-fs]').forEach(b => b.onclick = () => { S.f.status = b.dataset.fs; S.limit = 80; render.keepScroll = false; render(); });
    app.querySelectorAll('[data-ft]').forEach(b => b.onclick = () => { S.f.type = b.dataset.ft; S.limit = 80; render(); });
    app.querySelectorAll('[data-ff]').forEach(b => b.onclick = () => { S.feedFilter = b.dataset.ff; render(); });
    const fr = $('#fRfr'); if (fr) fr.onclick = () => { S.f.rfr = !S.f.rfr; S.limit = 80; render(); };
    const fp = $('#fp'); if (fp) fp.onchange = () => { S.f.project = fp.value; S.limit = 80; render(); };
    const q = $('#q');
    if (q) q.oninput = () => { S.f.q = q.value; S.limit = 80; refreshUnitList(); bindList(); };
    const more = $('#moreBtn'); if (more) more.onclick = () => { S.limit += 80; refreshUnitList(); bindList(); };
    const ib = $('#installBtn'); if (ib) ib.onclick = async () => { S.installEvt.prompt(); await S.installEvt.userChoice; S.installEvt = null; render(); };
    const ix = $('#installX'); if (ix) ix.onclick = () => { store.set('installDismissed', true); render(); };
    app.querySelectorAll('[data-joins]').forEach(b => b.onclick = () => { S.adm.sec = 'users'; setTab('admin'); });
    const ci = $('#clearInbox');
    if (ci) ci.onclick = async () => {
      if (!confirm('Clear all your notifications?')) return;
      try { await api('clearInbox'); S.inbox = []; store.set('inbox', []); toast('Notifications cleared'); render(); } catch (e) { toast(e.message); }
    };
    if (S.tab === 'alerts' && S.feedFilter === 'me') markInboxSeen();
  }
  function bindList() { app.querySelectorAll('#unitList [data-unit]').forEach(b => b.onclick = () => openUnit(b.dataset.unit)); }

  /* ---------------- users (Owner) ---------------- */
  const ROLE_HELP0 = {
    'Manager': 'Notes and follow-ups · watches chosen trucks',
    'Section Head': 'Notes · watches chosen trucks',
    'Supervisor': 'Notes on own projects · notified about own projects',
    'Operation': 'Notified about Idle trucks and trucks at الجراج',
    'VHO': 'Notes · watches chosen trucks · no project notifications',
  };
  // Everything a role can do, as the Owner sees it in Admin → Roles
  const ROLE_OPTS = [
    ['followup', 'Add and close follow-ups', 'A follow-up alerts everyone about that truck'],
    ['watch', 'Watch trucks', 'Chooses trucks and gets their changes'],
    ['watchProjects', 'Follow projects', 'Chooses projects and gets their changes'],
    ['timeAlerts', 'Time alerts', 'Told when a truck is stuck too long'],
    ['projAlerts', 'Alerts for assigned projects', 'Every change in the projects you give the person'],
    ['ops', 'Idle and garage alerts', 'Trucks going idle, or at the garage with an open RFR'],
  ];
  const NOTE_OPTS = [['none', 'No notes'], ['projects', 'Own projects'], ['all', 'All trucks']];
  const roleList = () => S.adm.roles || Object.keys(ROLE_HELP0).map(n => ({ name: n, builtin: true, note: n === 'Supervisor' ? 'projects' : 'none', projAlerts: n === 'Supervisor' }));
  const roleHelp = r => !r ? '' : ROLE_HELP0[r.name] || [r.note === 'all' ? 'Notes on all trucks' : r.note === 'projects' ? 'Notes on own projects' : ''].concat(ROLE_OPTS.filter(o => r[o[0]]).map(o => o[1])).filter(Boolean).join(' · ') || 'Can only look';
  const needsProjects = r => !!r && (r.note === 'projects' || !!r.projAlerts);
  const roleOrder = name => { const i = roleList().findIndex(r => r.name === name); return i < 0 ? 99 : i; };
  const roleTag = name => `<span class="role-tag dark">${h(name)}</span>`;
  let usersCache = [];
  function setAdmin(d) { const A = S.adm; A.users = usersCache = d.users; A.joins = d.joins; A.roles = d.roles; A.audit = null; S.joins = d.joins.filter(j => j.status === 'pending').length;
    const t = $('[data-tab="admin"]'); if (t) { const b = $('.badge', t); if (b) b.remove(); if (S.joins) t.insertAdjacentHTML('beforeend', `<span class="badge">${S.joins}</span>`); } }
  function usersChanged() { S.adm.users = usersCache; S.adm.audit = null; if (S.tab === 'admin') { admPaint(); loadAdmin(); } }
  function editUser(u, join) {
    const isNew = !u || !!join; u = u || { email: '', name: '', role: 'Operation', projects: [] };
    const owner = u.role === 'Owner';
    const projects = Array.from(new Set(S.data.units.map(x => x.projectBase).filter(Boolean))).sort();
    const m = document.createElement('div'); m.className = 'menu';
    m.innerHTML = `<div class="menu-panel uform">
      <b style="font-size:18px">${join ? 'Approve request' : isNew ? 'Add user' : 'Edit user'}</b>
      ${join && !/@relianceroms\.com$/i.test(u.email) ? '<div class="warn-box">This is not a company email. Approve it only if you know this person.</div>' : ''}
      <label>Company email<input id="fEmail" type="email" value="${h(u.email)}" ${isNew && !join ? '' : 'disabled'} placeholder="name@relianceroms.com" autocomplete="off"></label>
      <label>Name<input id="fName" value="${h(u.name || '')}" placeholder="Full name"></label>
      ${owner ? '<div class="hint">The Owner has full access and can’t be changed.</div>' : `
      <label>Role<select id="fRole">${join ? '<option value="">Choose a role…</option>' : ''}${roleList().filter(r => r.name !== 'Owner').map(r => `<option value="${h(r.name)}" ${u.role === r.name ? 'selected' : ''}>${h(r.name)}</option>`).join('')}</select></label>
      <div class="hint" id="fRoleHelp"></div>
      <div id="fProj" class="proj-pick">${projects.map(p => `<label class="pchk"><input type="checkbox" value="${h(p)}" ${(u.projects || []).indexOf(p) >= 0 ? 'checked' : ''}>${h(p)}</label>`).join('')}</div>`}
      ${!isNew ? `<div class="uinfo"><span>Last seen <b>${h(ago(u.lastSeen))}</b></span><span>${h(u.device || 'Device unknown')}</span><span>Version <b>${h(u.version || 'old')}</b></span><span>${u.devices ? '🔔 Notifications on' : '🔕 Notifications off'}</span><span>${u.sessions || 0} signed-in phone${u.sessions === 1 ? '' : 's'}</span></div>` : ''}
      <button class="btn ${join ? 'ok' : ''}" id="fSave">${join ? 'Approve and let them in' : isNew ? 'Add user' : 'Save'}</button>
      ${!isNew && !owner ? '<button class="btn ghost" id="fOut">Sign out of all phones</button>' : ''}
      ${!isNew && !owner ? '<button class="btn" style="background:#dc2626" id="fDel">Remove user</button>' : ''}
      <button class="btn ghost" id="fCancel">Cancel</button></div>`;
    document.body.appendChild(m);
    const role = $('#fRole', m), proj = $('#fProj', m), help = $('#fRoleHelp', m);
    const sync = () => { if (!role) return; const r = roleList().find(x => x.name === role.value); help.textContent = roleHelp(r); help.style.display = r ? '' : 'none'; proj.style.display = needsProjects(r) ? '' : 'none'; };
    if (role) { role.onchange = sync; sync(); }
    m.onclick = e => { if (e.target === m) m.remove(); };
    $('#fCancel', m).onclick = () => m.remove();
    $('#fSave', m).onclick = async () => {
      const body = { email: $('#fEmail', m).value.trim(), name: $('#fName', m).value.trim(), role: role ? role.value : 'Owner',
        projects: proj ? Array.from(proj.querySelectorAll('input:checked')).map(i => i.value) : [] };
      if (!body.role) return toast('Choose a role first');
      if (needsProjects(roleList().find(r => r.name === body.role)) && !body.projects.length) return toast('Pick at least one project for this role');
      if (join) {
        const b = $('#fSave', m); b.disabled = true;
        try { setAdmin((await api('approveJoin', { user: body })).data); m.remove(); admPaint(false); loadAdmin(); toast((body.name || body.email) + ' can use ROMS Fleet now', true); }
        catch (e) { b.disabled = false; toast(e.message); }
        return;
      }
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
  const ADM_SECS = [['users', 'Users'], ['roles', 'Roles'], ['activity', 'Activity'], ['broadcast', 'Broadcast'], ['backup', 'Backup'], ['update', 'Update']];
  const AUD_FILTERS = [['all', 'All'], ['note', 'Notes'], ['followup', 'Follow-ups'], ['user', 'Users'], ['signin', 'Sign-ins'], ['admin', 'Admin']];
  function audType(a) {
    const s = a.action || '';
    if (/^Follow-up/.test(s)) return 'followup';
    if (/^Note/.test(s)) return 'note';
    if (/^Signed in/.test(s)) return 'signin';
    if (/^(User|Access|Role)/.test(s)) return 'user';
    return 'admin';
  }
  const AUD_ICON = { note: '✎', followup: '✓', user: '👤', signin: '→', admin: '⚡' };
  const skel = n => Array.from({ length: n }, (_, i) => `<div class="skel-row" style="animation-delay:${i * 60}ms"><i class="skel c"></i><div><i class="skel w1"></i><i class="skel w2"></i></div></div>`).join('');

  function viewAdmin() {
    const A = S.adm, i = ADM_SECS.findIndex(x => x[0] === A.sec);
    return `<div class="sticky"><div class="page-title">Admin <small>Owner only</small></div>
      <div class="seg adm-seg" style="--i:${i};--n:${ADM_SECS.length}"><span class="seg-ind"></span>${ADM_SECS.map(([k, l]) => `<button class="${A.sec === k ? 'on' : ''}" data-as="${k}">${l}</button>`).join('')}</div></div>
      <div id="admBody" class="adm-body">${admBody()}</div><div style="height:20px"></div>`;
  }
  function admBody() {
    const A = S.adm;
    if (A.sec === 'users') return admUsers();
    if (A.sec === 'roles') return admRoles();
    if (A.sec === 'activity') return admActivity();
    if (A.sec === 'broadcast') return admBroadcast();
    if (A.sec === 'backup') return admBackup();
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
    bindAdmin();      // the tabs work while the lists are still loading
    if (A.sec === 'backup') { clearTimeout(A.bkT); if (!A.bk || A.bkBusy) need.push(api('backups').then(r => { A.bk = r.data || { list: [] }; })); }
    if (!A.users && A.sec !== 'activity' && A.sec !== 'backup') need.push(api('adminData').then(r => { const a = A.audit; setAdmin(r.data); A.audit = a; }));
    if (!A.audit && (A.sec === 'activity' || A.sec === 'broadcast' || A.sec === 'update')) need.push(api('audit', { limit: 400 }).then(r => { A.audit = r.data; }));
    if (!need.length) return bindAdmin();
    try { await Promise.all(need); } catch (e) { toast(e.message); }
    if (S.tab !== 'admin') return;
    admPaint(false);
    if (A.sec === 'backup' && A.bk) {      // keep looking while one is being made
      const was = A.bkBusy; A.bkBusy = bkRunning(A.bk);
      if (A.bkBusy) A.bkT = setTimeout(() => { if (S.tab === 'admin' && A.sec === 'backup') loadAdmin(); }, 5000);
      else if (was) { const x = A.bk.list[0]; admPaint(false); toast(x && x.status === 'ok' ? 'Backup saved' : 'The backup failed', x && x.status === 'ok'); }
    }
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
    app.querySelectorAll('#admBody [data-jok]').forEach(b => b.onclick = () => { const j = A.joins.find(x => x.email === b.dataset.jok); if (j) editUser({ email: j.email, name: j.name, role: '', projects: [] }, j); });
    app.querySelectorAll('#admBody [data-jno]').forEach(b => b.onclick = () => answerJoin('declineJoin', b.dataset.jno, 'Decline ' + b.dataset.jno + '?', 'Request declined'));
    app.querySelectorAll('#admBody [data-jdel]').forEach(b => b.onclick = () => answerJoin('forgetJoin', b.dataset.jdel, 'Clear this request? They will be able to ask again.', 'Request cleared'));
    app.querySelectorAll('#admBody [data-redit]').forEach(b => b.onclick = () => editRole(A.roles.find(r => r.name === b.dataset.redit)));
    const ra = $('#roleAdd'); if (ra) ra.onclick = () => editRole(null);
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
    const bk = $('#bkBtn'); if (bk) bk.onclick = doBackup;
  }

  // --- Access requests
  async function answerJoin(action, email, ask, done) {
    if (!confirm(ask)) return;
    try { setAdmin((await api(action, { email: email })).data); admPaint(false); loadAdmin(); toast(done, true); } catch (e) { toast(e.message); }
  }
  const initials = n => h(String(n || '?').split(/\s+/).map(x => x[0]).join('').slice(0, 2).toUpperCase());
  function joinsHtml() {
    const all = S.adm.joins || [], wait = all.filter(j => j.status === 'pending'), no = all.filter(j => j.status === 'declined');
    const face = j => `<div class="avatar sm" style="${/^https:/.test(j.picture || '') ? `background-image:url('${h(j.picture)}')` : ''}">${/^https:/.test(j.picture || '') ? '' : initials(j.name)}</div>`;
    const who = j => `<div class="urow-main"><b class="no-tr">${h(j.name)}</b><span class="no-tr">${h(j.email)}</span><span>Asked ${h(ago(j.t))}${/@relianceroms\.com$/i.test(j.email) ? '' : ' · <em class="ext">not a company email</em>'}</span></div>`;
    return (wait.length ? `<div class="section"><div class="section-h"><h3>Access requests</h3><span class="miss-n">${wait.length}</span></div><div class="card join-card">
      ${wait.map(j => `<div class="join">${face(j)}${who(j)}<div class="join-btns"><button class="btn small ghost" data-jno="${h(j.email)}">Decline</button><button class="btn small ok" data-jok="${h(j.email)}">Approve</button></div></div>`).join('')}</div></div>` : '') +
      (no.length ? `<div class="section"><details class="card fold"><summary>Declined requests <em>${no.length}</em></summary>${no.map(j => `<div class="join">${face(j)}${who(j)}<div class="join-btns"><button class="btn small ghost" data-jdel="${h(j.email)}">Clear</button><button class="btn small ok" data-jok="${h(j.email)}">Approve</button></div></div>`).join('')}</details></div>` : '');
  }

  // --- Roles
  function admRoles() {
    const roles = S.adm.roles;
    if (!roles) return `<div class="section"><div class="card">${skel(6)}</div></div>`;
    const row = r => `<${r.builtin ? 'div' : 'button'} class="role-row" ${r.builtin ? '' : `data-redit="${h(r.name)}"`}><div><b>${h(r.name)}</b><span>${r.name === 'Owner' ? 'Full access' : h(roleHelp(r))}</span></div><em>${r.count} ${r.count === 1 ? 'person' : 'people'}</em></${r.builtin ? 'div' : 'button'}>`;
    const own = roles.filter(r => !r.builtin);
    return `<div class="section"><button class="btn" id="roleAdd" style="width:100%">+ New role</button></div>
      <div class="section"><div class="section-h"><h3>My roles</h3></div><div class="card">${own.map(row).join('') || '<div class="empty" style="padding:22px">No custom roles yet. Make one for a team that needs different alerts or rights.</div>'}</div></div>
      <div class="section"><div class="section-h"><h3>Built-in roles</h3></div><div class="card">${roles.filter(r => r.builtin).map(row).join('')}</div>
        <div class="hint" style="padding:8px 4px 0">Built-in roles can’t be changed. Start a new role from one of them instead.</div></div>`;
  }
  function editRole(r) {
    const isNew = !r, v = Object.assign({ name: '', note: 'all' }, r || {});
    const m = document.createElement('div'); m.className = 'menu';
    const draw = () => {
      m.innerHTML = `<div class="menu-panel uform">
        <b style="font-size:18px">${isNew ? 'New role' : 'Edit role'}</b>
        <label>Role name<input id="rName" maxlength="30" value="${h(v.name)}" placeholder="For example: Workshop" autocomplete="off"></label>
        ${isNew ? `<div class="rl">Start from</div><div class="bc-types">${roleList().filter(x => x.name !== 'Owner').map(x => `<button class="chip" data-from="${h(x.name)}">${h(x.name)}</button>`).join('')}</div>` : ''}
        <div class="rl">Notes on trucks</div>
        <div class="seg" style="--n:3;--i:${NOTE_OPTS.findIndex(o => o[0] === v.note)}"><span class="seg-ind"></span>${NOTE_OPTS.map(o => `<button class="${v.note === o[0] ? 'on' : ''}" data-note="${o[0]}">${o[1]}</button>`).join('')}</div>
        <div class="rl">Can do and gets</div>
        <div class="ropts">${ROLE_OPTS.map(o => `<button class="ropt ${v[o[0]] ? 'on' : ''}" data-opt="${o[0]}" role="switch" aria-checked="${!!v[o[0]]}"><div><b>${o[1]}</b><span>${o[2]}</span></div><i class="sw"></i></button>`).join('')}</div>
        <div class="hint">Everyone can see the fleet, truck pages and live GPS. Admin stays with the Owner.</div>
        <button class="btn" id="rSave">${isNew ? 'Create role' : 'Save'}</button>
        ${isNew ? '' : '<button class="btn" style="background:#dc2626" id="rDel">Delete role</button>'}
        <button class="btn ghost" id="rCancel">Cancel</button></div>`;
      const keep = fn => () => { const y = $('.menu-panel', m).scrollTop; v.name = $('#rName', m).value; fn(); draw(); $('.menu-panel', m).scrollTop = y; };
      m.querySelectorAll('[data-from]').forEach(b => b.onclick = keep(() => { const f = roleList().find(x => x.name === b.dataset.from); v.note = f.note; ROLE_OPTS.forEach(o => { v[o[0]] = !!f[o[0]]; }); }));
      m.querySelectorAll('[data-note]').forEach(b => b.onclick = keep(() => { v.note = b.dataset.note; if (v.note !== 'all') v.followup = false; }));
      m.querySelectorAll('[data-opt]').forEach(b => b.onclick = keep(() => { const k = b.dataset.opt; v[k] = !v[k]; if (k === 'followup' && v[k]) v.note = 'all'; buzz(6); }));
      $('#rCancel', m).onclick = () => m.remove();
      $('#rSave', m).onclick = async () => {
        v.name = $('#rName', m).value.trim(); if (!v.name) return toast('Give the role a name');
        const b = $('#rSave', m); b.disabled = true;
        try { setAdmin((await api('saveRole', { role: v, oldName: isNew ? '' : r.name })).data); m.remove(); admPaint(false); loadAdmin(); toast(isNew ? 'Role created. Give it to people in Users.' : 'Saved', true); }
        catch (e) { b.disabled = false; toast(e.message); }
      };
      const d = $('#rDel', m);
      if (d) d.onclick = async () => {
        if (!confirm('Delete this role?')) return;
        try { setAdmin((await api('deleteRole', { name: r.name })).data); m.remove(); admPaint(false); loadAdmin(); toast('Role deleted', true); } catch (e) { toast(e.message); }
      };
    };
    m.onclick = e => { if (e.target === m) m.remove(); };
    draw(); document.body.appendChild(m);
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
    const sorted = list.slice().sort((a, b) => (b.lastSeen || 0) - (a.lastSeen || 0) || (roleOrder(a.role) - roleOrder(b.role)));
    const dot = u => now - u.lastSeen < 10 * 60000 ? 'on' : u.lastSeen >= day.getTime() ? 'today' : '';
    return `${joinsHtml()}<div class="section"><div class="stats">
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
    if (t.type === 'role') pick = `<select id="bcVal"><option value="">Choose a role…</option>${roleList().map(r => r.name).filter(r => r !== 'Owner').map(r => `<option value="${h(r)}" ${t.value === r ? 'selected' : ''}>${h(r)}</option>`).join('')}</select>`;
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
  // --- Backup
  const bkRunning = d => { const x = d && d.list && d.list[0]; return !!x && (x.status === 'asked' || x.status === 'running') && Number(d.now) - Number(x.ts) < 600000; };
  const bkSize = b => b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round((b || 0) / 1024)) + ' KB';
  function admBackup() {
    const d = S.adm.bk; if (!d) return `<div class="section"><div class="card">${skel(4)}</div></div>`;
    const list = d.list || [], ok = list.find(x => x.status === 'ok'), busy = S.adm.bkBusy || bkRunning(d), late = !d.last_ok || Number(d.now) - Number(d.last_ok) > 30 * 3600000;
    const NAME = { ok: 'Saved', failed: 'Failed', running: 'Working…', asked: 'Starting…' };
    return `<div class="section"><div class="card upd-card">
        <div class="upd-ico bk ${late ? 'late' : ''}">${ICON.shield}</div>
        <h3>Backup</h3>
        <p>Every night all data is saved to your private Google Drive folder as a Google Sheet, CSV files and an SQL file. The last 30 nights and one for every month are kept.</p>
        <div class="upd-facts"><div><b class="${late ? 'warn' : ''}">${h(ago(Number(d.last_ok) || 0))}</b><span>Last backup</span></div><div><b>${ok ? Number(ok.rows).toLocaleString('en') : '0'}</b><span>Rows saved</span></div><div><b dir="ltr">${ok ? bkSize(ok.bytes) : "0 KB"}</b><span>Size</span></div></div>
        <button class="btn upd-btn ${busy ? 'spin' : ''}" id="bkBtn" ${busy ? 'disabled' : ''}>${busy ? ICON.refresh : ICON.shield}<span>${busy ? 'Backing up…' : 'Back up now'}</span></button>
        ${ok && /^https:\/\/drive\.google\.com\//.test(ok.url || '') ? `<a class="bk-open" href="${h(ok.url)}" target="_blank" rel="noopener">Open the last backup in Google Drive</a>` : ''}
      </div></div>
      ${list.length ? `<div class="section"><div class="section-h"><h3>Latest backups</h3></div><div class="card">${list.map(x => `<div class="urow" style="cursor:default"><i class="bk-dot ${h(x.status)}"></i><div class="urow-main"><b>${NAME[x.status] || ''}</b><span>${h(ago(Number(x.ts)))} · ${x.asked_by === 'Every night' ? 'Every night' : x.asked_by === 'Second try' ? 'Second try' : 'By hand'}</span>${x.status === 'failed' && x.detail ? `<span class="bk-err no-tr" dir="ltr">${h(x.detail)}</span>` : ''}</div>${x.status === 'ok' ? `<span class="bk-n">${Number(x.rows).toLocaleString('en')}</span>` : ''}</div>`).join('')}</div></div>` : ''}`;
  }
  async function doBackup() {
    const A = S.adm; A.bkBusy = true; admPaint(false); buzz(8);
    try { A.bk = (await api('backupNow')).data; } catch (e) { A.bkBusy = false; admPaint(false); return toast(e.message); }
    A.bkT = setTimeout(loadAdmin, 5000);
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
      if (S.tab === 'admin') { S.adm.users = null; S.adm.audit = null; S.adm.bk = null; }
      loadAll(false).finally(() => { ind.classList.remove('spin'); reset(); if (S.tab === 'admin') loadAdmin(); });
    });
  })();

  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); S.installEvt = e; if (S.tab === 'overview' && S.session) { render.keepScroll = true; render(); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden) return; if (S.session) loadAll(true); else checkPending(); });
  setInterval(() => { if (!document.hidden) checkPending(); }, 10000);   // only does something while waiting for approval
  setInterval(() => { if (!document.hidden && S.session) loadAll(true); }, CFG.REFRESH_MS || 120000);
  window.addEventListener('online', () => { if (bootUp() && S.netDown) bootRetry(); else if (S.session) loadAll(true); else if (S.netDown) retryNet(); });
  window.addEventListener('offline', () => { if (api.stop) api.stop.abort(); netBar('down'); });      // a request still waiting would block the next try
  // While offline, check every 10 s so the banner clears as soon as the connection is really back
  setInterval(() => { if (S.netDown && navigator.onLine && !bootUp()) retryNet(); }, 10000);

  /* ---------------- boot ---------------- */
  function boot() {
    // Session or error handed back by the sign-in redirect page
    const hash = location.hash.slice(1);
    const hp = new URLSearchParams(hash);
    if (hp.get('session')) {
      S.session = hp.get('session'); store.set('session', S.session);
      history.replaceState(null, '', location.pathname);
    } else if (hp.get('pending')) {   // iPhone sign-in page: request sent
      setPending({ token: hp.get('pending'), email: hp.get('email') || '', name: hp.get('name') || '', status: hp.get('status') || 'pending' });
      history.replaceState(null, '', location.pathname);
    } else if (hp.get('error')) {
      S.loginError = hp.get('error').replace(/^AUTH:\s*/, ''); history.replaceState(null, '', location.pathname);
    } else if (['overview', 'units', 'alerts', 'notes', 'settings', 'admin'].indexOf(hash) >= 0) S.tab = hash;

    if (!navigator.onLine) netBar('down');
    if (!S.session) { renderLogin(); checkPending(); if (!S.netDown) reach().then(ok => { if (ok) hideBoot(); else netBar('down'); }); return; }
    render();
    setTimeout(() => { if (bootUp() && !S.netDown && !INTRO.state.startsWith('DASH')) $('.boot-sub', BOOT).innerHTML = '<span>Slow connection, still trying</span>' + DOTS; }, 9000);
    setTimeout(async () => { if (bootUp() && !S.netDown && !(await reach()) && bootUp() && !S.netDown) netBar('down'); }, 11000);   // Wi-Fi without internet
    loadAll(true).then(() => { if (!S.netDown) hideBoot(); });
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
