// ===== HARNESS BOTS: simple players for `play sim`. Each fight is one wave of the stage's own machines, fought to the end with nothing drawn =====
// A bot presses the game's own actions on the game's own keys, through the same keydown and keyup handlers a player's keyboard reaches.
// run() is sent into the page as text, so it can only use what it gets and what the page has.
// setup() puts the wave down, go(n) plays n frames of it. Both run inside the page
const setup = ({ bot, wave, draw }) => {
  const p = S.p;
  // nothing drawn: the fight is the same, it just doesn't get painted
  if (!draw) window.draw = window.hud = window.miniMap = () => {};
  const code = a => (bound[a] || []).find(c => !c.startsWith('Mouse')) || bound[a]?.[0];
  const B = window.__bot = { bot, down: new Set, f: 0, end: null, took: 0, kills0: p.kills, startHp: D.hp, lastHp: p.hp };
  B.key = (a, on) => { const c = code(a); if (!c || on === B.down.has(c)) return; on ? B.down.add(c) : B.down.delete(c); window.dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code: c, key: c, bubbles: true })); };
  // the wave: machines this stage really has, around you
  const kinds = [...new Set(S.E.filter(e => !e.dead && !FOES[e.k].boss && !FOES[e.k].piece && !FOES[e.k].giant).map(e => e.k))];
  const lvl = Math.min(...S.E.filter(e => kinds.includes(e.k)).map(e => e.lvl || p.lvl), p.lvl);
  S.E = S.E.filter(e => FOES[e.k].boss || FOES[e.k].giant); S.shots = [];
  B.mine = [];
  for (let i = 0; i < wave && kinds.length; i++) { const k = kinds[Math.floor(Math.random() * kinds.length)], m = dbgSpot(70 + i * 6), e = foe(k, m.x, m.y, lvl); e.st = 'walk'; e.wait = 1; S.E.push(e); B.mine.push(e); }
  B.wave = B.mine.map(e => ({ kind: e.k, hp: Math.round(e.hp) }));
  return B.wave;
};
const go = n => {
  const H = window.__harness, p = S.p, B = window.__bot, key = B.key;
  const walk = (dx, dy) => { key('right', dx > 6); key('left', dx < -6); key('down', dy > 6); key('up', dy < -6); };
  for (let i = 0; i < n && !B.end; i++, B.f++) {
    const live = B.mine.filter(e => !e.dead && e.hp > 0 && S.E.includes(e));
    if (!live.length) { B.end = 'won'; break; }
    if (p.over) { B.end = 'died'; break; }
    if (B.f % 4 === 0) {
      const t = live.reduce((a, e) => Math.hypot(e.x - p.x, e.y - p.y) < Math.hypot(a.x - p.x, a.y - p.y) ? e : a), dx = t.x - p.x, dy = t.y - p.y, d = Math.hypot(dx, dy);
      if (B.bot === 'brawler') { if (d > 30) walk(dx, dy); else walk(0, 0); key('hit', d < 44); key('dash', p.hp < B.lastHp - D.hp * .08); }
      else if (B.bot === 'gunner') { if (d < 80) walk(-dx, -dy); else if (d > 140) walk(dx, dy); else walk(0, 0); key('shot', d < 170); }
      B.lastHp = p.hp;
    }
    const hp = p.hp; H.tick(1); if (p.hp < hp) B.took += hp - p.hp;
    if (typeof cut !== 'undefined' && cut) cut.t = 0; // a slice would wait for a player's strokes
  }
  return B.end;
};
const result = () => {
  const p = S.p, B = window.__bot;
  for (const c of [...B.down]) window.dispatchEvent(new KeyboardEvent('keyup', { code: c, key: c, bubbles: true }));
  const end = B.end || 'time';
  return { end, won: end === 'won', died: end === 'died', seconds: Math.round(B.f / 60 * 10) / 10, kills: p.kills - B.kills0, wave: B.wave, left: B.mine.filter(e => !e.dead && e.hp > 0 && S.E.includes(e)).map(e => ({ kind: e.k, hp: Math.round(e.hp) })), damageTaken: Math.round(B.took), hpLeftPct: Math.round(Math.max(0, p.hp) / B.startHp * 100) };
};

export const FIGHT = { setup, go, result };
export const BOTS = {
  idle: { about: 'stands still: how hard the wave hits on its own' },
  brawler: { about: 'walks in and holds melee, dodges when a hit lands' },
  gunner: { about: 'keeps 80 to 140 px away and holds shoot' }
};
