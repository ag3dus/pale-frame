// ===== HARNESS: put into the page by tools/harness/play before the game's own scripts. It is never in index.html, so normal play never runs it =====
// It takes the page's clock away from the browser: no frame, timer or random number happens until the harness says so.
// That is what makes the same seed and the same steps give the same game, and what keeps the game paused between commands.
(() => {
  const H = window.__harness = { now: 0, frames: 0, raf: [], timers: [], tid: 0, errors: [], logs: [] };
  // one seeded source for every random number (data.js takes Math.random once, at load)
  let s = (__SEED__ >>> 0) || 1;
  Math.random = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  // clocks read the harness's time, not the wall's
  const realNow = performance.now.bind(performance); H.realNow = realNow;
  performance.now = () => H.now;
  const EPOCH = 1767225600000; Date.now = () => EPOCH + Math.floor(H.now);
  // frames and timers wait in lists until the harness runs them. The browser's own frame is kept, to let it put a picture on screen between batches
  const realFrame = window.requestAnimationFrame.bind(window);
  H.present = () => new Promise(ok => realFrame(() => ok(0)));
  window.requestAnimationFrame = f => { H.raf.push(f); return H.raf.length; };
  window.cancelAnimationFrame = () => {};
  const later = (f, ms, rep, a) => { if (typeof f !== 'function') return 0; const id = ++H.tid; H.timers.push({ id, at: H.now + Math.max(0, +ms || 0), f, a, rep: rep ? Math.max(1, +ms || 0) : 0 }); return id; };
  window.setTimeout = (f, ms, ...a) => later(f, ms, 0, a);
  window.setInterval = (f, ms, ...a) => later(f, ms, 1, a);
  window.clearTimeout = window.clearInterval = id => { H.timers = H.timers.filter(t => t.id !== id); };
  // sound stays asleep: the audio clock runs on its own time, and the game only rolls dice for sounds while it is awake
  if (window.AudioContext) {
    AudioContext.prototype.resume = function () { return Promise.resolve(); };
    const st = Object.getOwnPropertyDescriptor(BaseAudioContext.prototype, 'state');
    Object.defineProperty(BaseAudioContext.prototype, 'state', { get() { return 'suspended'; }, configurable: true });
    void st;
  }
  const oops = (where, e) => {
    H.errors.push({ where, message: String(e && e.message || e), stack: String(e && e.stack || '').split('\n').slice(0, 5).join('\n'), frame: H.frames });
    try { window.dispatchEvent(new ErrorEvent('error', { message: String(e && e.message || e), error: e })); } catch {}
  };
  for (const k of ['error', 'warn']) { const o = console[k].bind(console); console[k] = (...a) => { H.logs.push({ level: k, text: a.map(String).join(' '), frame: H.frames }); o(...a); }; }
  // one frame: time moves 1/60 s, due timers run, then the frame the game booked
  H.tick = n => {
    for (let i = 0; i < n; i++) {
      H.now += 1000 / 60; H.frames++;
      for (;;) {
        let t = null; for (const q of H.timers) if (q.at <= H.now && (!t || q.at < t.at || q.at === t.at && q.id < t.id)) t = q;
        if (!t) break;
        if (t.rep) t.at += t.rep; else H.timers = H.timers.filter(q => q !== t);
        try { t.f(...t.a); } catch (e) { oops('timer', e); }
      }
      // exactly one fixed game tick per frame: the game adds up frame times, and 1/60 added to 1/60 can fall a hair short
      try { if (typeof acc === 'number' && acc > -1e-9 && acc < 1e-9) acc = 1e-9; } catch {}
      const l = H.raf; H.raf = [];
      for (const f of l) { try { f(H.now); } catch (e) { oops('frame', e); } }
    }
  };
})();
