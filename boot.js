// Opening film host. The film itself (3D trucks, highway, camera) is film.js; this file decides which version to play,
// runs it away from the page when the phone allows it, and falls back to a still picture when it cannot run.
// States: INTRO, CHECKING_CONNECTION, LOADING, OFFLINE, RECONNECTING, SERVER_UNAVAILABLE, CONNECTION_RESTORED, READY, DASHBOARD_TRANSITION
// Used when the app opens, and again when the connection is lost while someone is using it
window.ROMS_START = function (box, how) {
  if (!box) return null; how = how || {};
  const FILM_EVERY_OPEN = true;      // true: the full logo film every time the app is opened. false: once a day, then a short version
  const get = (s, k) => { try { return s.getItem(k); } catch (e) { return null; } }, put = (s, k, v) => { try { s.setItem(k, v); } catch (e) { /* private mode */ } };
  const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, opt = window.ROMS_FILM_OPT || {};
  const day = new Date().toDateString(), nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  const full = how.full !== undefined ? how.full : opt.full !== undefined ? opt.full : !/unit=|session=|pending=|error=/.test(location.hash) && !(nav && nav.type === 'reload') && (FILM_EVERY_OPEN || get(localStorage, 'roms.filmDay') !== day);
  const gl2 = () => { try { const c = document.createElement('canvas').getContext('webgl2'); const ok = !!c; if (c) { const e = c.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); } return ok; } catch (e) { return false; } };
  const mem = navigator.deviceMemory || 4, cores = navigator.hardwareConcurrency || 4, weak = mem <= 1 || cores <= 2 && !opt.force;
  const mode = reduced || weak || opt.still || !gl2() ? 'still' : 'film';
  const X = window.ROMS_INTRO = { full: full && mode === 'film', mode: mode, state: full ? 'INTRO' : 'LOADING', started: false, on: null, onDone: null, onCovered: null };
  let send = null, canvas = null, worker = null, ended = false, want = '', gone = false, wd = 0;
  box.classList.add(mode === 'still' || !X.full ? 'still' : 'metal'); if (X.full) box.classList.add('film');
  const tell = s => { if (X.state === s && s !== 'LOADING') return; X.state = s; if (X.on) X.on(s); };
  const still = () => { if (X.mode === 'still') return; X.mode = 'still'; X.full = false; stopFilm(); box.classList.remove('metal', 'film', 'on'); box.classList.add('still'); if (gone) finish(); else if (want) tell(want); };
  function finish() { if (X.done) return; X.done = true; clearTimeout(wd); tell('DASHBOARD_TRANSITION'); if (X.onCovered) X.onCovered(); box.classList.add('out'); setTimeout(() => { if (X.onDone) X.onDone(); }, 480); }
  function got(m) {
    if (ended) return;
    if (m.start) { X.started = true; box.classList.add('on'); put(localStorage, 'roms.filmDay', day); if (gone) guard(); }
    if (m.title) box.classList.add('titled');      // the title follows the film's own clock, also on slow phones
    if (m.state) tell(m.state); if (m.covered && X.onCovered) X.onCovered();
    if (m.done && !X.done) { X.done = true; clearTimeout(wd); if (X.onDone) X.onDone(); }
    if (m.fail || m.slow) { if (window.console && m.fail) console.warn('film:', m.fail); still(); }
  }
  const dpr = () => Math.min(window.devicePixelRatio || 1, mem <= 3 || cores <= 4 ? 1.5 : 2, 1500 / Math.max(innerWidth, 1));
  const size = () => ({ w: box.clientWidth || innerWidth, h: box.clientHeight || innerHeight });
  function start() {
    canvas = document.createElement('canvas'); canvas.className = 'scene-cv'; box.querySelector('.splash').prepend(canvas);
    const init = Object.assign({ dpr: opt.dpr || dpr(), full: X.full, tier: mem <= 3 || cores <= 4 ? 'low' : 'high', force: !!opt.force }, size());
    let off = false; try { off = !opt.main && !!canvas.transferControlToOffscreen && !!new OffscreenCanvas(1, 1).getContext('webgl2'); } catch (e) { off = false; }
    const onPage = () => { const go = () => { if (ended) return; const h = window.ROMS_FILM_RUN(got); send = m => h(m); h({ init: init, canvas: canvas }); if (want) send({ cmd: 'state', state: want }); if (gone) send({ cmd: 'leave' }); if (document.hidden) onShow(); }; if (window.ROMS_FILM_RUN) return go(); const s = document.createElement('script'); s.src = 'film.js'; s.onload = go; s.onerror = still; document.head.appendChild(s); };
    if (off) {
      try { worker = new Worker('film.js'); worker.onmessage = e => got(e.data); worker.onerror = () => still(); const o = canvas.transferControlToOffscreen(); worker.postMessage({ init: init, canvas: o }, [o]); send = m => worker.postMessage(m); }
      catch (e) { worker = null; const c = canvas.cloneNode(); canvas.replaceWith(c); canvas = c; onPage(); }
    } else onPage();
  }
  function stopFilm() { if (ended) return; ended = true; if (send) send({ cmd: 'end' }); if (worker) { const w = worker; setTimeout(() => w.terminate(), 1000); } if (canvas) { canvas.remove(); canvas = null; } removeEventListener('resize', onSize); document.removeEventListener('visibilitychange', onShow); }
  const onSize = () => send && send(Object.assign({ cmd: 'size' }, size())), onShow = () => send && send({ cmd: 'show', on: !document.hidden });      // no drawing while the app is in the background
  const guard = () => { clearTimeout(wd); wd = setTimeout(() => { if (!X.done) still(); }, X.state === 'INTRO' || X.state === 'LOADING' ? 6500 : 9500); };
  X.set = s => { want = s; if (X.mode === 'still') return tell(s); if (send) send({ cmd: 'state', state: s }); };
  // The app is ready: the truck uncovers it. If the film never got going on this phone, a soft fade is used instead
  X.leave = () => { if (gone) return; gone = true; if (X.mode === 'still') return finish(); if (X.started) { send({ cmd: 'leave' }); return guard(); } if (send) send({ cmd: 'leave' }); clearTimeout(wd); wd = setTimeout(() => { if (!X.started) still(); }, X.full ? 4500 : 700); };
  X.stay = () => { if (!gone || X.done || X.state === 'DASHBOARD_TRANSITION') return false; gone = false; clearTimeout(wd); if (send) send({ cmd: 'stay' }); return true; };
  X.skip = () => { if (send && X.full && X.started) { send({ cmd: 'skip' }); try { box.getAnimations({ subtree: true }).forEach(a => { if (a.effect.getTiming().iterations === 1) a.playbackRate = 3.2; }); } catch (e) { /* older phones */ } } };
  X.end = stopFilm;
  if (mode === 'film') { addEventListener('resize', onSize); document.addEventListener('visibilitychange', onShow); start(); }
  box.addEventListener('click', X.skip);
  return X;
};
window.ROMS_START(document.getElementById('boot'));
