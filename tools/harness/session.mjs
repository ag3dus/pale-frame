// ===== HARNESS SESSION: the background process behind tools/harness/play. It holds one headless browser with the game in it =====
// The game only moves when a command tells it to, so it is paused between commands.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BOTS, FIGHT } from './bots.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const OUT = path.join(ROOT, 'playtest');
const SHOTS = path.join(OUT, 'shots');
const SESSION = path.join(OUT, '.session.json');
const W = 1280, H = 720;           // the window the game sees
const ORIGIN = 'http://chair-nine.test';

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
let seed = +arg('--seed', 1) || 1;

// ---- the browser ----
async function chromium() {
  const { chromium } = await import('playwright');
  // canvas drawn on the CPU: the game reads pixels back often, and a software GPU stalls on that
  const args = ['--disable-gpu', '--autoplay-policy=user-gesture-required', '--mute-audio', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'];
  const exe = process.env.CHROMIUM_PATH;
  if (exe) return chromium.launch({ executablePath: exe, args: [...args, '--no-sandbox'] });
  try { return await chromium.launch({ args }); }
  catch (e) {
    // no Playwright browser here: try the Chromium that comes as an npm package, for cloud machines that can't download one
    let sp; try { sp = (await import('@sparticuz/chromium')).default; } catch {}
    if (!sp) throw new Error('No browser. Run: npx playwright install chromium  (or set CHROMIUM_PATH)\n' + e.message);
    return chromium.launch({ executablePath: await sp.executablePath(), args: [...args, '--no-sandbox'] });
  }
}

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml' };
let browser, page, pageErrors = [];

async function open() {
  if (page) await page.context().close().catch(() => {});
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: false });
  page = await ctx.newPage();
  pageErrors = [];
  // the game's files come straight from the working copy
  await ctx.route(ORIGIN + '/**', async r => {
    const u = new URL(r.request().url()); let f = path.join(ROOT, decodeURIComponent(u.pathname));
    if (!f.startsWith(ROOT)) return r.fulfill({ status: 403 });
    if (u.pathname === '/') f = path.join(ROOT, 'index.html');
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: 'not found' });
    r.fulfill({ status: 200, contentType: TYPES[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) });
  });
  // nothing leaves the machine
  await ctx.route(u => !u.href.startsWith(ORIGIN), r => r.abort());
  page.on('pageerror', e => pageErrors.push({ where: 'page', message: e.message, stack: String(e.stack || '').split('\n').slice(0, 5).join('\n') }));
  await page.addInitScript(fs.readFileSync(path.join(HERE, 'page-init.js'), 'utf8').replace('__SEED__', String(seed)));
  await page.goto(ORIGIN + '/index.html', { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready.then(() => 0));
  await page.mouse.move(W / 2, H / 2);
  aimAt = [W / 2, H / 2];
  await tick(2);
}

// ---- time ----
async function tick(n) {
  // big waits go in pieces so a hung game can be told from a slow one
  // and between pieces the browser gets to show a picture, so drawn frames can't pile up behind a screenshot
  while (n > 0) { const k = Math.min(n, 30); await page.evaluate(k => window.__harness.tick(k), k); await page.evaluate(() => window.__harness.present()); n -= k; }
}
async function trouble() {
  const e = await page.evaluate(() => { const H = window.__harness, o = { errors: H.errors, logs: H.logs.filter(l => l.level === 'error') }; H.errors = []; H.logs = H.logs.filter(l => l.level !== 'error'); return o; });
  const all = [...pageErrors, ...e.errors, ...e.logs.map(l => ({ where: 'console.error', message: l.text }))];
  pageErrors = [];
  // the same error every frame is one error
  const seen = new Map;
  for (const e of all) { const k = e.where + e.message; if (seen.has(k)) seen.get(k).times++; else seen.set(k, { ...e, times: 1 }); }
  return [...seen.values()].map(e => e.times > 1 ? { ...e, message: `${e.message} (x${e.times})` } : e);
}

// ---- input: the game's own action names, pressed on the keys and buttons the game has them on ----
let aimAt = [W / 2, H / 2];
const MOUSE = { Mouse0: 'left', Mouse1: 'middle', Mouse2: 'right' };
async function keysFor(a) {
  const k = await page.evaluate(a => typeof ACTS !== 'undefined' && ACTS[a] ? (bound[a] || [])[0] || ACTS[a].k?.[0] || null : undefined, a);
  if (k === undefined) { const l = await page.evaluate(() => Object.keys(ACTS).filter(a => ACTS[a].k).join(' ')); throw new Error(`No action "${a}". Actions: ${l}`); }
  if (k === null) throw new Error(`"${a}" is only on a controller here`);
  return k;
}
async function hold(code, on) {
  if (MOUSE[code]) { await page.mouse.move(...aimAt); on ? await page.mouse.down({ button: MOUSE[code] }) : await page.mouse.up({ button: MOUSE[code] }); }
  else on ? await page.keyboard.down(code) : await page.keyboard.up(code);
}

function nextShot() {
  fs.mkdirSync(SHOTS, { recursive: true });
  const n = fs.readdirSync(SHOTS).map(f => +(/^(\d+)\.png$/.exec(f) || [])[1] || 0).reduce((a, b) => Math.max(a, b), 0) + 1;
  return path.join(SHOTS, String(n).padStart(4, '0') + '.png');
}

async function doSteps(steps) {
  const out = [];
  for (const st of steps) {
    let m;
    if (st === 'shot') { const f = nextShot(); await page.screenshot({ path: f }); out.push(path.relative(ROOT, f)); }
    else if ((m = /^aim@([\d.]+),([\d.]+)$/.exec(st))) { aimAt = [Math.min(1, +m[1]) * W, Math.min(1, +m[2]) * H]; await page.mouse.move(...aimAt, { steps: 2 }); }
    else if ((m = /^wait:(\d+)$/.exec(st))) await tick(+m[1]);
    else if ((m = /^([a-z0-9+]+):(\d+)$/.exec(st))) {
      const codes = [];
      for (const a of m[1].split('+')) codes.push(await keysFor(a));
      for (const c of codes) await hold(c, true);
      await tick(Math.max(1, +m[2]));
      for (const c of [...codes].reverse()) await hold(c, false);
      await tick(1); // the game hears the key come up
    }
    else throw new Error(`Bad step "${st}". Steps: ACTION:FRAMES (join with +), aim@X,Y, wait:FRAMES, shot`);
    const bad = await trouble();
    if (bad.length) { const e = new Error('The game reported errors during "' + st + '"'); e.game = bad; e.done = out; throw e; }
  }
  return out;
}

// ---- state ----
const STATE = () => {
  const H = window.__harness, on = id => document.getElementById(id)?.classList.contains('on');
  const r = n => Math.round(n * 10) / 10;
  let scene = on('title') ? (document.getElementById('title').classList.contains('cold') ? 'title (press any key)' : 'title') : !S ? 'loading' : S.zone === TOWN ? 'landing' : S.zone;
  const o = { frame: H.frames, scene, paused: typeof paused !== 'undefined' ? paused : null, panel: typeof panel !== 'undefined' ? panel || null : null, talking: typeof chat !== 'undefined' && !!chat, slicing: typeof cut !== 'undefined' && !!cut };
  if (typeof S !== 'undefined' && S) {
    const p = S.p;
    o.stage = S.zone === TOWN ? null : { id: S.zone, name: ZONES[S.zone]?.name, shift: (S.tier || 0) + 1, cleared: !!S.cleared, boss: S.boss || 0 };
    o.player = { x: r(p.x), y: r(p.y), hp: Math.round(p.hp), maxHp: Math.round(D.hp), stamina: Math.round(p.sta ?? 0), maxStamina: Math.round(D.sta ?? 0), level: p.lvl, xp: p.xp, class: p.cls || null, face: r(p.face), down: !!p.over, dodging: p.dash > 0, swing: p.sw >= 0 ? r(p.sw) : null };
    o.resources = { scrap: p.scrap, doses: p.kits, kills: p.kills, smashed: p.smashed, points: p.pts || 0, statPoints: p.sp || 0, packItems: p.inv.length };
    const foes = (S.E || []).filter(e => !e.dead && e.hp > 0).map(e => ({ kind: e.k, name: FOES[e.k]?.name, x: r(e.x), y: r(e.y), hp: Math.round(e.hp), maxHp: Math.round(e.mx), dist: Math.round(Math.hypot(e.x - p.x, e.y - p.y)) })).sort((a, b) => a.dist - b.dist);
    o.enemies = { alive: foes.length, nearest: foes.slice(0, 8) };
  }
  o.events = [...document.querySelectorAll('#toasts > div, #card.on h2, #card.on p, #radio')].map(d => d.textContent.trim()).filter(Boolean).slice(-8);
  o.errors = [...(typeof dbg !== 'undefined' ? dbg.errs : [])].map(e => e.m + (e.n > 1 ? ' x' + e.n : ''));
  return o;
};

// ---- checkpoints ----
async function gotoCheck(name, cls) {
  await open();
  if (name === 'title') return;
  const stages = await page.evaluate(() => [...WAY, TOWN]);
  if (name !== 'new' && !stages.includes(name)) throw new Error(`No checkpoint "${name}". Checkpoints: title new ${stages.join(' ')}`);
  const classes = await page.evaluate(() => Object.keys(CLASSES));
  if (cls && !classes.includes(cls)) throw new Error(`No class "${cls}". Classes: ${classes.join(' ')}`);
  // what New game does, without the clicks: a fresh rig, then the class page a new player sees
  await page.evaluate(() => { newGame(); save(); begin(); askClass(); });
  await tick(2);
  if (name === 'new' && !cls) return;
  // the training room offer pauses a first run: a checkpoint is never a first run, so it isn't offered
  await page.evaluate(c => { try { localStorage.setItem('chair-nine-training', '1'); } catch {} pickClass(c); picking = false; buildBar(); closePanel(); }, cls || 'blade');
  if (name !== 'new') await page.evaluate(z => { if (z === TOWN) { S.next = { z: WAY[0] }; S.zone = TOWN; buildTown(); stats(); enterZone(); } else if (z !== S.zone) { dbgToggle(true); dbjJump(z, 0); } dbgToggle(false); }, name);
  await tick(2);
}

// ---- sim: whole fights as fast as the page can go, no drawing ----
async function sim({ bot, runs, frames, stage, cls, wave, seed: sd, watch }) {
  if (sd) seed = sd;
  const B = BOTS[bot]; if (!B) throw new Error(`No bot "${bot}". Bots: ${Object.keys(BOTS).join(' ')}`);
  const res = [];
  for (let i = 0; i < runs; i++) {
    const s0 = seed; seed = s0 + i;
    await gotoCheck(stage, cls);
    seed = s0;
    await page.evaluate(FIGHT.setup, { bot, wave, draw: !!watch });
    const shots = [];
    for (let f = 0; f < frames;) {
      const k = Math.min(frames - f, watch || 600);
      if (watch) { const p = nextShot(); await page.screenshot({ path: p }); shots.push(path.relative(ROOT, p)); }
      if (await page.evaluate(FIGHT.go, k)) break;
      f += k;
    }
    if (watch) { const p = nextShot(); await page.screenshot({ path: p }); shots.push(path.relative(ROOT, p)); }
    const r = await page.evaluate(FIGHT.result);
    const bad = await trouble();
    res.push({ seed: s0 + i, ...r, errors: bad.map(e => e.message), ...(watch ? { shots } : {}) });
  }
  const sum = k => res.reduce((a, r) => a + (r[k] || 0), 0), avg = k => Math.round(sum(k) / res.length * 100) / 100;
  return { bot, stage, class: cls || 'blade', runs, wave, framesPerRun: frames, winRate: Math.round(res.filter(r => r.won).length / runs * 100) / 100, deathRate: Math.round(res.filter(r => r.died).length / runs * 100) / 100, avg: { kills: avg('kills'), damageTaken: avg('damageTaken'), seconds: avg('seconds'), hpLeftPct: avg('hpLeftPct') }, runsDetail: res };
}

// ---- commands ----
const COMMANDS = {
  async do({ steps }) { return { shots: await doSteps(steps) }; },
  async state() { return await page.evaluate(STATE); },
  async goto({ name, cls }) {
    await gotoCheck(name, cls);
    const bad = await trouble(); if (bad.length) { const e = new Error(`The game reported errors on the way to "${name}"`); e.game = bad; throw e; }
    return { at: name, state: await page.evaluate(STATE) }; },
  async sim(o) { return await sim(o); },
  async stop() { setTimeout(() => { fs.rmSync(SESSION, { force: true }); browser.close().finally(() => process.exit(0)); }, 50); return { stopped: true }; }
};

let busy = Promise.resolve();
async function main() {
  browser = await chromium();
  await open();
  const bad = await trouble();
  const srv = http.createServer((req, res) => {
    let body = ''; req.on('data', d => body += d);
    req.on('end', () => { busy = busy.then(async () => {
      let out;
      try { const { cmd, ...a } = JSON.parse(body || '{}'); if (!COMMANDS[cmd]) throw new Error('No command ' + cmd); out = { ok: true, result: await COMMANDS[cmd](a) }; }
      catch (e) { out = { ok: false, error: e.message, game: e.game, shots: e.done }; }
      res.end(JSON.stringify(out));
    }); });
  });
  srv.listen(0, '127.0.0.1', () => {
    fs.mkdirSync(OUT, { recursive: true });
    fs.writeFileSync(SESSION, JSON.stringify({ port: srv.address().port, pid: process.pid, seed }));
    process.stdout.write(JSON.stringify({ ready: true, errors: bad }) + '\n');
  });
}
main().catch(e => { process.stdout.write(JSON.stringify({ ready: false, error: e.message }) + '\n'); process.exit(1); });
