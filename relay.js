/* ROMS Fleet – GPS relay (started from a bookmark on the ETIT map page).
   Reads live positions from the logged-in ETIT tab every 5 seconds and sends them to the ROMS Fleet app.
   The key is NOT in this file: the bookmark sets window.ROMS_KEY. */
(function () {
  'use strict';
  const API = 'https://script.google.com/macros/s/AKfycbwuVL9ChdgN5PlHjYJJHE1E78EaeSmgOC3uXZ57m0YZrrbLTm94rg_g9_qVmbpedgqKEw/exec';
  const EVERY = 5000;
  const KEY = window.ROMS_KEY;

  if (!/fms-gps\.etit-eg\.com$/i.test(location.hostname) || !/Maps\.aspx/i.test(location.pathname)) {
    alert('Open the ETIT live map first (fms-gps.etit-eg.com → GPS → Maps), then click the ROMS GPS bookmark.');
    return;
  }
  if (!KEY) { alert('This bookmark has no key. Make it again from the ROMS Fleet relay page.'); return; }
  if (window.__romsRelay) { window.__romsRelay.badge.style.outline = '3px solid #facc15'; setTimeout(() => { window.__romsRelay.badge.style.outline = ''; }, 800); return; }

  const hid = id => (document.getElementById(id) || {}).value || '';
  const ids = hid('ctl00_ContentPlaceHolder1_hdn_AllTransporterIDs_SpeedLimits').split(',').filter(Boolean).map(x => x.split('|')[0]);
  const codes = hid('ctl00_ContentPlaceHolder1_hdn_AllTransporterCodes').split(',').filter(Boolean);
  if (!ids.length || ids.length !== codes.length) { alert('Could not read the vehicle list on this page. Reload the ETIT map and try again.'); return; }
  const account = codes.some(c => /^HM/i.test(c)) ? 'hm' : 'main';
  const relayId = Math.random().toString(36).slice(2) + Date.now().toString(36);
  const codeOf = {}; ids.forEach((id, i) => { codeOf[id] = codes[i]; });

  const badge = document.createElement('div');
  badge.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:99999;background:#0b1f3a;color:#fff;font:12px/1.3 sans-serif;padding:7px 11px;border-radius:9px;box-shadow:0 2px 8px #0005;cursor:pointer';
  badge.title = 'ROMS Fleet GPS relay — click to stop';
  badge.textContent = 'ROMS GPS relay: starting…';
  document.body.appendChild(badge);
  const state = window.__romsRelay = { badge, stopped: false, timer: null };
  badge.onclick = () => { if (!confirm('Stop sending GPS to the ROMS Fleet app?')) return; state.stopped = true; clearTimeout(state.timer); if (state.stop) state.stop(); badge.remove(); delete window.__romsRelay; };

  function parse(txt) {
    const cols = String(txt || '').split('*').map(c => c.split(','));
    if (cols.length < 6 || !/^[0-9a-f]{8}-/.test(cols[0][0] || '')) return null;
    const ign = (String(txt).split('*')[11] || '').split(',');
    if (ign.length === cols[0].length + 1 && ign[ign.length - 1] === '') ign.pop();
    const out = {};
    cols[0].forEach((id, i) => {
      const lon = Number(cols[3][i]), lat = Number(cols[4][i]);
      if (!codeOf[id] || !isFinite(lat) || !isFinite(lon) || (!lat && !lon)) return;
      const g = ign.length === cols[0].length ? String(ign[i] || '') : '';
      out[codeOf[id].split('__')[0].trim()] = { lat, lon, speed: Number(cols[1][i]) || 0, time: cols[5][i] || '',
        ign: /Ignition On/i.test(g) ? 'on' : /Ignition Off/i.test(g) ? 'off' : '', code: codeOf[id] };
    });
    return out;
  }

  // Background tabs slow page timers to once a minute; a Web Worker's timer keeps the 5-second pace.
  let worker = null;
  try {
    worker = new Worker(URL.createObjectURL(new Blob(['onmessage=e=>setTimeout(()=>postMessage(1),e.data)'], { type: 'text/javascript' })));
    worker.onmessage = () => tick();
  } catch (e) { worker = null; }
  const later = ms => { if (worker) worker.postMessage(ms); else state.timer = setTimeout(tick, ms); };
  state.stop = () => { if (worker) worker.terminate(); };

  let fails = 0;
  async function tick() {
    if (state.stopped) return;
    try {
      const r = await fetch('GetTransportersSpeedStatus.aspx', { method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-Requested-With': 'XMLHttpRequest' },
        body: 'ids_speedlimits=' + ids.map(id => id + '|80|1').join(',') });
      const pos = parse(await r.text());
      if (!pos) throw new Error('ETIT session ended — log in again, then click the bookmark');
      const res = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'gpsPush', key: KEY, account, relay: relayId, pos }) });
      const j = await res.json();
      if (!j.ok) throw new Error(j.error === 'Bad key' ? 'wrong key — make the bookmark again' : (j.error || 'server error'));
      fails = 0;
      if (j.standby) {
        badge.style.background = '#334155';
        badge.textContent = 'ROMS GPS relay: standby (another laptop is sending) · ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
        later(15000); return;
      }
      badge.style.background = '#0b1f3a';
      badge.textContent = 'ROMS GPS relay ✓ ' + j.saved + ' vehicles · ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', second: '2-digit' });
    } catch (e) {
      fails++;
      badge.style.background = fails > 2 ? '#b91c1c' : '#b45309';
      badge.textContent = 'ROMS GPS relay: ' + e.message;
    }
    later(fails > 5 ? 30000 : EVERY);
  }
  tick();
})();
