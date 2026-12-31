// Gathering Fun Games. One player's page (the host) runs the game and shares its state G; every other
// page shows it and sends back its own answers. If the host leaves, another page takes over.
{
const C = window.CONTENT, W = window.WORDS, $ = i => document.getElementById(i);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const rid = () => Math.random().toString(36).slice(2, 9).padEnd(7, 'x');
const store = (s, k, v) => { try { if (v === undefined) return JSON.parse(s().getItem(k)); v === null ? s().removeItem(k) : s().setItem(k, JSON.stringify(v)); } catch { return null; } };
const LS = () => localStorage, SS = () => sessionStorage;
const rng = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(), 16777619); return () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const shuffle = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const range = n => Array.from({length: n}, (_, i) => i), rnd = n => Math.floor(Math.random() * n);
const cleanName = n => String(n ?? '').replace(/\p{C}/gu, '').trim().slice(0, 14) || '?';
const num = x => Number.isFinite(+x) ? Math.round(+x) : 0;
const now = () => performance.now();

/* ---------- language ---------- */
const BASE = '/gathering-fun-games';
let lang = (/\/ar\/?$/.test(location.pathname) ? 'ar' : store(LS, 'fg-lang')) || (/^ar/i.test(navigator.language || '') ? 'ar' : 'en');
if (!W[lang]) lang = 'en';
let T = W[lang];
const li = () => lang === 'ar' ? 1 : 0;
const and = a => a.map(esc).join(T.and);

/* ---------- player marks: a color, a shape and an initial ---------- */
const INKY = '#141414', COL = ['#1746ff', '#ff5b2e', '#6b2cf5', '#0f7a5f', '#ffd02e', '#ff8fc0', '#141414', '#c9f24b'], LIT = [1, 0, 1, 1, 0, 0, 1, 0], HATS = 6;
const wave = (n, amp) => { let d = ''; for (let i = 0; i < 96; i++) { const t = i / 96 * Math.PI * 2, q = 48 - amp + amp * Math.cos(n * t); d += (i ? 'L' : 'M') + (50 + q * Math.sin(t)).toFixed(1) + ' ' + (50 - q * Math.cos(t)).toFixed(1); } return `<path d="${d}z"/>`; };
const SHAPE = ['<circle cx="50" cy="50" r="48"/>', '<rect x="4" y="4" width="92" height="92" rx="28"/>', '<path d="M50 14a25 25 0 1 1 36 36 25 25 0 1 1-36 36 25 25 0 1 1-36-36 25 25 0 1 1 36-36z"/>', wave(9, 5), '<rect x="15" y="15" width="70" height="70" rx="18" transform="rotate(45 50 50)"/>', '<path d="M4 50a46 46 0 0 1 92 0v32a14 14 0 0 1-14 14H18a14 14 0 0 1-14-14z"/>'];
const initial = n => { const x = [...String(n || '')][0] || ''; return esc(x.toUpperCase()); };
const mark = (c, o = {}) => { c = COL[c] ? c : 0; const h = SHAPE[o.hat] ? o.hat : 0;
  return `<svg viewBox="0 0 100 100" aria-hidden="true" ${o.at || ''}><g fill="${o.fill || COL[c]}">${SHAPE[h]}</g>${o.n ? `<text x="50" y="${h === 5 ? 68 : 66}" text-anchor="middle" font-size="44" font-weight="700" fill="${LIT[c] ? '#fff' : INKY}">${initial(o.n)}</text>` : ''}${o.mood === 'lock' ? '<circle cx="84" cy="84" r="17" fill="#141414" stroke="#fff" stroke-width="5"/><path d="M76 84l6 6 11-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' : o.crown ? '<circle cx="84" cy="16" r="17" fill="#ffd02e" stroke="#fff" stroke-width="5"/><path d="M84 6l3 7 8 .6-6 5 2 7.6-7-4-7 4 2-7.6-6-5 8-.6z" fill="#141414"/>' : ''}</svg>`; };
const face = (p, o = {}) => mark(p.c, {hat: p.h, n: p.name, ...o});
const FIELD = {mix: '#141414', quick: '#1746ff', who: '#6b2cf5', rather: '#ffd02e', odd: '#0f5c4d', fib: '#ff5b2e', doodle: '#ffc4dd', fast: '#c9f24b'};
const TC = ['#1746ff', '#ff5b2e'];
const sh = (i, x, y, z, f) => `<g transform="translate(${x} ${y}) scale(${z / 100})" fill="${f}">${SHAPE[i]}</g>`;
const art = g => { const A = {
  mix: () => sh(3, 14, 8, 84, '#ff5b2e') + sh(2, 104, 8, 84, '#6b2cf5') + sh(4, 194, 8, 84, '#ffd02e') + sh(5, 284, 8, 84, '#1746ff') + sh(1, 14, 100, 84, '#c9f24b') + sh(0, 104, 100, 84, '#ff8fc0') + sh(3, 194, 100, 84, '#fff') + sh(2, 284, 100, 84, '#0f7a5f'),
  odd: () => [0, 1, 2, 3, 4, 5, 6, 7].map(i => i === 5 ? sh(3, 25 + i % 4 * 90, 14 + (i >> 2) * 88, 74, '#c9f24b') : sh(0, 25 + i % 4 * 90, 14 + (i >> 2) * 88, 74, '#2c8370')).join(''),
  fib: () => '<path d="M60 26h170q26 0 26 26v46q0 26-26 26h-96l-38 32v-32H60q-26 0-26-26V52q0-26 26-26z" fill="#141414"/><path d="M196 74h118q26 0 26 26v40q0 26-26 26h-6v28l-32-28h-80q-26 0-26-26v-40q0-26 26-26z" fill="#fff"/>',
  who: () => sh(0, 20, 78, 84, '#9b6fff') + sh(1, 280, 78, 84, '#9b6fff') + sh(3, 112, 18, 158, '#ffd02e') + sh(0, 160, 66, 62, '#6b2cf5'),
  doodle: () => '<path d="M28 140C70 20 118 24 112 92s-20 76 26 34 60-84 74-44-22 78 14 74 42-70 64-84 40 8 62 40" fill="none" stroke="#141414" stroke-width="20" stroke-linecap="round"/>',
  fast: () => [92, 66, 40, 16].map((q, i) => `<circle cx="270" cy="96" r="${q}" fill="${i % 2 ? '#c9f24b' : '#141414'}"/>`).join('') + '<path d="M24 60h104M24 96h70M24 132h104" stroke="#141414" stroke-width="16" stroke-linecap="round"/>',
  quick: () => '<circle cx="110" cy="96" r="70" fill="none" stroke="#5c7dff" stroke-width="28"/><path d="M110 26a70 70 0 1 1-70 70" fill="none" stroke="#fff" stroke-width="28" stroke-linecap="round"/><path d="M238 62h112M238 98h78M238 134h112" stroke="#5c7dff" stroke-width="18" stroke-linecap="round"/>',
  match: () => ['#ff8fc0', '#c9f24b', '#ffd02e', '#36c5f0', '#ff5b2e', '#ff5b2e', '#ff5b2e', '#c9f24b'].map((f, i) => sh(1, 25 + i % 4 * 90 - (i > 3 && i < 7 ? 3 : 0), 14 + (i >> 2) * 88 - (i > 3 && i < 7 ? 3 : 0), i > 3 && i < 7 ? 80 : 70, f)).join(''),
  eye: () => range(8).map(i => sh(1, 25 + i % 4 * 90, 14 + (i >> 2) * 88, 74, i === 2 ? '#ff9d5c' : '#ff5b2e')).join(''),
  memory: () => range(8).map(i => sh(0, 25 + i % 4 * 90, 14 + (i >> 2) * 88, 74, [0, 5, 2].includes(i) ? '#fff' : '#008573')).join('') + '<path d="M62 51L152 139 242 51" fill="none" stroke="#141414" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>',
  word: () => ['W', 'O', '', 'D'].map((x, i) => `<rect x="${16 + i * 90}" y="50" width="80" height="92" rx="20" fill="${x ? '#fff' : '#141414'}"/><text x="${56 + i * 90}" y="114" text-anchor="middle" font-size="52" font-weight="800" fill="${x ? '#141414' : '#fff'}">${x || '?'}</text>`).join(''),
  tug: () => '<path d="M20 96H364" stroke="#fff" stroke-width="14" stroke-linecap="round"/>' + sh(1, 22, 54, 84, '#1746ff') + sh(1, 278, 54, 84, '#ffd02e') + '<path d="M170 60h44l-22 36z" fill="#fff"/>',
  duel: () => sh(3, 20, 26, 140, '#1746ff') + sh(3, 224, 26, 140, '#ff5b2e') + '<text x="192" y="112" text-anchor="middle" font-size="46" font-weight="800" fill="#141414">VS</text>',
  say: () => '<path d="M50 28h150q26 0 26 26v56q0 26-26 26h-66l-38 32v-32H50q-26 0-26-26V54q0-26 26-26z" fill="#141414"/><path d="M262 58q22 26 0 52M298 38q42 46 0 92M334 20q62 64 0 128" fill="none" stroke="#141414" stroke-width="16" stroke-linecap="round"/>',
  rather: () => '<path d="M190 18a78 78 0 0 0 0 156z" fill="#141414"/><path d="M206 18a78 78 0 0 1 0 156z" fill="#fff"/>'};
  return `<svg viewBox="0 0 384 192" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${A[g]()}</svg>`; };

/* ---------- sound, buzz, confetti ---------- */
let ac, sound = store(LS, 'bb-sound') ?? true;
const note = (f, at = 0, len = .18, type = 'triangle', vol = .15) => { if (!sound) return; try { ac ??= new AudioContext(); if (ac.state !== 'running') ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .02); } catch {} };
const tune = (...f) => f.forEach((x, i) => note(x, i * .1));
const SFX = {go: () => tune(392, 523, 659), pick: () => note(560, 0, .1), good: () => tune(659, 784, 1047), bad: () => tune(247, 185), tick: () => note(900, 0, .06, 'square', .05), win: () => tune(523, 659, 784, 1047, 784, 1047, 1319), pop: () => note(700, 0, .08, 'sine')};
const buzz = p => { try { navigator.vibrate?.(p); } catch {} };
const calm = matchMedia('(prefers-reduced-motion:reduce)');
let bits = [], fxOn = false;
const confetti = (n = 90) => { if (calm.matches) return; const cv = $('fx'); cv.width = innerWidth; cv.height = innerHeight; const cols = COL;
  for (let i = 0; i < n; i++) bits.push({x: innerWidth * (.5 + (Math.random() - .5) * .5), y: innerHeight * .38, vx: (Math.random() - .5) * 15, vy: -Math.random() * 15 - 4, r: Math.random() * 7, w: 7 + Math.random() * 8, c: cols[rnd(cols.length)]});
  if (!fxOn) { fxOn = true; requestAnimationFrame(fall); } };
const fall = () => { const cv = $('fx'), x = cv.getContext('2d'); x.clearRect(0, 0, cv.width, cv.height); bits = bits.filter(b => b.y < cv.height + 30);
  for (const b of bits) { b.x += b.vx; b.y += b.vy; b.vy += .45; b.vx *= .985; b.r += .15; x.save(); x.translate(b.x, b.y); x.rotate(b.r); x.fillStyle = b.c; if (b.w > 11) x.fillRect(-b.w / 2, -b.w / 4, b.w, b.w / 2); else { x.beginPath(); x.arc(0, 0, b.w / 2.4, 0, 7); x.fill(); } x.restore(); }
  if (bits.length) requestAnimationFrame(fall); else fxOn = false; };

/* ---------- state ---------- */
let mode = 'home', G = null, R = null, lobby = null, code = '', host = false, players = [], known = {}, t0 = 0, phaseKey = '', viewKey = '', wireKey = '', claimAt = 0, lookAt = 0, busy = false, notice = '', loc = {}, sentAt = 0, seenR = {}, lastTick = -1;
let sel = 'mix', len = 1, ask = null, wantG = '', rk = '', joinC = null;
let me = {pid: rid(), name: '', c: rnd(8), h: rnd(6), a: null, d: null, s: '', r: null};
const pref = store(LS, 'bb-me'); if (pref && typeof pref === 'object') { me.name = pref.name ? cleanName(pref.name) : ''; }
const keep = () => store(LS, 'bb-me', {name: me.name});
const STAGES = {quick: ['play'], who: ['play'], rather: ['play'], odd: ['card', 'talk', 'vote', 'guess'], fib: ['write', 'vote'], doodle: ['play'], fast: ['play'], match: ['play'], eye: ['play'], memory: ['play'], word: ['play'], tug: ['play'], duel: ['play'], say: ['play']};
const MIN = {mix: 1, quick: 1, who: 3, rather: 2, odd: 3, fib: 2, doodle: 2, fast: 1, match: 1, eye: 1, memory: 1, word: 1, tug: 2, duel: 2, say: 4};
const GROUPS = [['mix', 'odd', 'fib', 'who', 'doodle', 'word', 'quick', 'rather'], ['match', 'eye', 'memory', 'fast'], ['tug', 'duel', 'say']], ORDER = GROUPS.flat();
// Games where the score climbs live until the clock runs out.
const isTeam = g => GROUPS[2].includes(g), GRID = ['match', 'eye', 'memory'], tapping = () => kind() === 'tug' || kind() === 'fast' && rd().k === 'tap', climbing = () => tapping() || GRID.includes(kind()) || kind() === 'say';
const fresh = () => ({v: 4, rk, id: rid(), rev: 1, phase: 'room', list: [], step: 0, rd: {}, gp: {}, gain: {}, pts: {}, ros: [], dr: {}, tm: {}, ts: [0, 0], title: ''});
const isObj = o => o && typeof o === 'object' && !Array.isArray(o);
const okGame = g => isObj(g) && g.v === 4 && typeof g.rk === 'string' && typeof g.id === 'string' && Number.isFinite(g.rev) && Array.isArray(g.list) && g.list.length <= 30 && g.list.every(x => Object.hasOwn(STAGES, x)) && ['rd', 'gp', 'gain', 'pts', 'dr', 'tm'].every(k => isObj(g[k])) && Array.isArray(g.ts) && Array.isArray(g.ros) && g.ros.length <= 24 && g.ros.every(p => Array.isArray(p) && typeof p[0] === 'string')
  && (g.phase === 'room' || Number.isInteger(g.step) && g.step >= 0 && g.step < g.list.length && [...STAGES[g.list[g.step]], 'intro', 'reveal', 'end'].includes(g.phase));
const kind = () => G.list[G.step], rd = () => G.rd;
const el = () => (now() - t0) / 1000;
const key = () => G.id + '.' + G.step + '.' + G.phase;
const here = () => players.filter(p => p.here);
const pl = pid => players.find(p => p.pid === pid) || (r => r ? {pid, name: cleanName(r[1]), c: r[2], h: r[3], here: false} : {pid, name: '?', c: 0, h: 0, here: false})(G?.ros.find(r => r[0] === pid));
// Isolated, so an Arabic name keeps its place in an English sentence and the other way round.
const iso = n => '\u2068' + n + '\u2069', nm = pid => iso(pl(pid).name);
const ans = p => p && isObj(p.a) && p.a.k === key() ? p.a : null;
const mine = () => ans(me);
const roster = () => here().slice(0, 20).map(p => [p.pid, p.name, p.c, p.h]);
const rank = (by, list = players) => list.map(p => ({p, s: num(by[p.pid])})).sort((a, b) => b.s - a.s);
const side = pid => G.tm[pid] === 1 ? 1 : 0, squad = t => players.filter(p => G.tm[p.pid] === t);
const save = () => mode === 'net' && store(SS, 'bb-s', {code, pid: me.pid, g: G, a: me.a, v: 4});

/* ---------- live room ---------- */
const send = p => R?.presence(p).catch(() => {});
const pub = ch => { G = {...G, ...ch, rev: G.rev + 1}; host = true; send({g: G}); changed(); };
const sync = () => { if (!R) return; const ps = R.peers(); let best = null, bp = null; const seen = {};
  for (const p of ps) { const d = p.presence;
    if (typeof d.pid === 'string') { const pid = d.pid.slice(0, 12); seen[pid] = {pid, name: cleanName(d.name), c: COL[d.c] ? d.c : 0, h: Number.isInteger(d.h) ? d.h : 0, a: d.a, d: d.d, s: d.s, r: d.r, here: true}; }
    const g = p.sameTab && host ? G : d.g; if (okGame(g) && (!rk || g.rk === rk) && (!best || g.rev > best.rev || g.rev === best.rev && p.peer < bp.peer)) { best = g; bp = p; } }
  for (const k in known) known[k].here = false; Object.assign(known, seen); known[me.pid] = {...me, here: true};
  const twins = Object.values(seen).filter(p => p.pid !== me.pid); if (twins.some(p => p.c === me.c && p.pid < me.pid)) { const free = range(8).filter(c => !twins.some(p => p.c === c)); if (free.length) { me.c = free[rnd(free.length)]; known[me.pid] = {...me, here: true}; send({c: me.c}); } }
  if (best && !rk) { rk = best.rk; R.party(rk); }
  if (best && (!G || best.rev >= G.rev)) { claimAt = 0; lookAt = 0; const own = bp.sameTab; if (host && !own) send({g: null}); host = own; G = best; }
  else if (!best && G && !host && !claimAt) claimAt = Date.now() + 2500 + place() * 1500;
  for (const p of Object.values(known)) { const n = isObj(p.r) ? num(p.r.n) : 0; if (p.here && seenR[p.pid] !== undefined && n > seenR[p.pid]) bubble(p.pid, p.r.e); seenR[p.pid] = n; }
  changed(); };
const place = () => Object.values(known).filter(p => p.here).map(p => p.pid).sort().indexOf(me.pid);
const changed = () => { if (!G) return render();
  players = Object.values(known).filter(p => p.here || G.phase !== 'room' && Object.hasOwn(G.gp, p.pid)).sort((a, b) => a.pid < b.pid ? -1 : 1);
  if (key() !== phaseKey) { phaseKey = key(); t0 = now(); loc = {}; lastTick = -1; entered(); }
  save(); render(); };
const entered = () => { const g = num(G.gain[me.pid]);
  if (G.phase === 'intro') SFX.go(); else if (G.phase === 'reveal') { if (g > 0) { SFX.good(); buzz(40); confetti(36); } else { SFX.bad(); buzz([30, 40, 60]); } }
  else if (G.phase === 'end') { SFX.win(); confetti(170); buzz([60, 60, 60, 60, 160]); } else if (G.phase !== 'room') { note(480); if (me.d) { me.d = null; send({d: null}); } }
  if (G.phase !== 'room' && me.s) { me.s = ''; send({s: null}); }
  scrollTo({top: 0}); };
const say = m => { notice = m || ''; viewKey = ''; render(); };
const enter = async (c, tok, saved) => { if (busy || !lobby) return; busy = true; notice = ''; ask = null; rk = tok || ''; let g = null;
  try { if (!c) { rk = rid(); g = {...fresh(), hp: me.pid}; c = await lobby.open(rk); if (!c) throw new Error('full'); }
    const r = await lobby.join(c, rk); R = r; code = c; mode = 'net'; known = {}; seenR = {}; G = null; host = false; claimAt = 0; phaseKey = ''; lookAt = Date.now() + 6000;
    me.a = saved?.a || null; me.d = null; me.s = ''; me.r = null; if (saved) me.pid = saved.pid; known[me.pid] = {...me, here: true};
    await r.presence({pid: me.pid, name: me.name, c: me.c, h: me.h, a: me.a, g: g || null});
    if (g) { G = g; host = true; lookAt = 0; } else if (saved && okGame(saved.g)) { G = saved.g; lookAt = 0; claimAt = Date.now() + 4000; }
    r.onPeers(sync, () => quit(T.noRoom(code))); try { history.replaceState(null, '', '#play-' + c); } catch {}
    sync(); } catch (e) { mode = 'home'; R = null; if (e.message === 'none') { notice = T.noRoom(c); invitedCode = ''; if ($('code')) $('code').value = ''; try { history.replaceState(null, '', location.pathname); } catch {} } else notice = T.noNet; }
  busy = false; viewKey = ''; render(); if (g && G && wantG) { const w = wantG; wantG = ''; choose(w); } };
const quit = m => { const r = R; R = null; r?.leave().catch(() => {}); mode = 'home'; G = null; host = false; players = []; known = {}; phaseKey = ''; me.pid = rid(); invitedCode = ''; store(SS, 'bb-s', null); try { history.replaceState(null, '', location.pathname); } catch {} say(m); };

/* ---------- running a game (host) ---------- */
const pick = (name, n) => { const k = 'fg-used', all = store(LS, k) || {}, used = Array.isArray(all[name]) ? all[name] : []; let free = range(n).filter(i => !used.includes(i)); if (!free.length) free = range(n); const i = free[rnd(free.length)]; all[name] = [i, ...used].slice(0, Math.floor(n * .75)); store(LS, k, all); return i; };
const COUNT = {quick: [5, 8, 12], who: [4, 6, 10], rather: [4, 6, 10], odd: [1, 2, 4], fib: [2, 4, 6], fast: [3, 5, 9], mix: [5, 8, 12], match: [1, 2, 3], eye: [1, 3, 5], memory: [1, 2, 3], word: [4, 6, 10], tug: [1, 3, 5], duel: [5, 8, 12], say: [2, 4, 6]};
const SAY = [...C.TOPICS.flatMap(t => t.w), ...C.DRAW.filter(d => !C.TOPICS.some(t => t.w.some(w => w[0] === d[0])))];
const sortTeams = st => { const ids = here().map(p => p.pid), tm = {}, old = st.tm || {}, by = t => Object.keys(tm).filter(p => tm[p] === t); for (const p of ids) if (old[p] === 0 || old[p] === 1) tm[p] = old[p];
  for (const p of shuffle(ids)) if (tm[p] === undefined) { const a = by(0).length, b = by(1).length; tm[p] = a === b ? rnd(2) : a < b ? 0 : 1; }
  for (;;) { const d = by(0).length - by(1).length; if (Math.abs(d) < 2) break; const big = d > 0 ? 0 : 1, l = by(big); tm[l[rnd(l.length)]] = 1 - big; } st.tm = tm; };
const make = (g, st) => { const ids = here().map(p => p.pid), dr = {...st.dr}; let r;
  if (g === 'quick') r = {q: pick('quick', C.TRIVIA.length)};
  if (g === 'who') r = {q: pick('who', C.WHO.length)};
  if (g === 'rather') r = {q: pick('rather', C.RATHER.length)};
  if (g === 'odd') { const t = pick('topic', C.TOPICS.length), w = pick('odd' + t, C.TOPICS[t].w.length), c = ids.filter(p => p !== st.last), odd = c[rnd(c.length)]; r = {t, w, odd, o: shuffle([w, ...shuffle(range(C.TOPICS[t].w.length).filter(i => i !== w)).slice(0, 5)]), ask: shuffle(ids).slice(0, 8)}; st.last = odd; }
  if (g === 'fib') r = {q: pick('fib', C.FIB.length), l: li()};
  if (g === 'doodle') { const by = shuffle(ids).sort((a, b) => num(dr[a]) - num(dr[b]))[0], w = pick('draw', C.DRAW.length); dr[by] = num(dr[by]) + 1; r = {w, by, o: shuffle([w, ...shuffle(range(C.DRAW.length).filter(i => i !== w)).slice(0, 5)])}; }
  if (g === 'fast') { const k = ['tap', 'stop', 'react'][num(st.fk) % 3]; st.fk = num(st.fk) + 1; r = {k, n: k === 'stop' ? 4 + rnd(4) : k === 'react' ? 2 + Math.round(Math.random() * 40) / 10 : 8}; }
  if (GRID.includes(g)) r = {n: 1};
  if (g === 'word') { const t = pick('topic', C.TOPICS.length); r = {t, w: pick('odd' + t, C.TOPICS[t].w.length)}; }
  if (isTeam(g)) sortTeams(st);
  if (g === 'tug') r = {k: 'tap', n: 12};
  if (g === 'duel') r = {q: pick('quick', C.TRIVIA.length)};
  if (g === 'say') { const t = num(st.sk) % 2, m = ids.filter(p => st.tm[p] === t), by = shuffle(m).sort((a, b) => num(dr['s' + a]) - num(dr['s' + b]))[0]; st.sk = num(st.sk) + 1; dr['s' + by] = num(dr['s' + by]) + 1; r = {t, by, ws: range(18).map(() => pick('say', SAY.length))}; }
  st.dr = dr; return r; };
const launch = () => { const n = here().length; if (n < MIN[sel]) return; let list;
  if (sel === 'mix') { const ok = shuffle(Object.keys(STAGES).filter(g => MIN[g] <= n)); list = []; const cap = {odd: 1, fib: 2, match: 1, memory: 1, say: 2}, c = {}; while (list.length < COUNT.mix[len]) for (const g of ok) { if (list.length >= COUNT.mix[len] || cap[g] && num(c[g]) >= cap[g]) continue; c[g] = num(c[g]) + 1; list.push(g); } }
  else list = Array(sel === 'doodle' ? Math.min(12, Math.max(2, [Math.ceil(n / 2), n, n * 2][len])) : COUNT[sel][len]).fill(sel);
  const st = {dr: {}, last: G.last, fk: rnd(3), sk: rnd(2), tm: {}, ts: [0, 0]}, r = make(list[0], st);
  pub({id: rid(), title: sel, list, step: 0, rd: r, gp: Object.fromEntries(here().map(p => [p.pid, 0])), gain: {}, ros: roster(), phase: 'intro', ...st}); };
const nextStep = () => { const s = G.step + 1; if (s >= G.list.length) return pub({phase: 'end', ros: roster()});
  if (here().length < MIN[G.list[s]]) return pub({phase: 'end', ros: roster()});
  const st = {dr: G.dr, last: G.last, fk: G.fk, sk: G.sk, tm: G.tm}, r = make(G.list[s], st); pub({step: s, rd: r, gain: {}, ros: roster(), phase: G.list[s] === G.list[s - 1] ? STAGES[G.list[s]][0] : 'intro', ...st}); };
const reveal = (gain, more) => { const gp = {...G.gp}, pts = {...G.pts}; for (const p in gain) { gp[p] = num(gp[p]) + gain[p]; pts[p] = num(pts[p]) + gain[p]; } for (const p of here()) gp[p.pid] ??= 0; pub({phase: 'reveal', gain, gp, pts, rd: {...G.rd, ...more}}); };
const votes = () => Object.fromEntries(players.map(p => [p.pid, ans(p)]).filter(x => x[1]).map(([p, a]) => [p, a.v]));
const tally = v => { const c = {}; Object.values(v).forEach(x => c[x] = (c[x] || 0) + 1); const m = Math.max(0, ...Object.values(c)); return {c, m, top: Object.keys(c).filter(k => c[k] === m)}; };
const normal = s => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/^((a|an|the)\s+|ال)/, '').replace(/[^\p{L}\p{N}]/gu, '');
const close = () => { const g = kind(), r = rd(), v = votes(), gain = {}, f = G.phase;
  if (g === 'quick') { const st = {...(G.st || {})}; for (const p of players) { const a = ans(p); if (a && a.v === 0) { const t = Math.min(15, Math.max(0, num(a.t) / 1000)); gain[p.pid] = 500 + Math.round(500 * (1 - t / 15)) + Math.min(3, num(st[p.pid])) * 100; st[p.pid] = num(st[p.pid]) + 1; } else st[p.pid] = 0; } G.st = st; return reveal(gain, {v}); }
  if (g === 'who') { const t = tally(v), top = t.m > 1 ? t.top : []; for (const p in v) if (top.includes(v[p])) gain[p] = 500; top.forEach(p => { if (G.ros.some(x => x[0] === p)) gain[p] = num(gain[p]) + 200; }); return reveal(gain, {v, top}); }
  if (g === 'rather') { const t = tally(v), tie = t.top.length > 1 && t.m > 0, top = (tie || t.m > 1) ? t.top.map(Number) : []; for (const p in v) if (top.includes(v[p])) gain[p] = tie ? 250 : 500; return reveal(gain, {v, top, tie}); }
  if (g === 'odd') {
    if (f === 'card') return pub({phase: 'talk'});
    if (f === 'talk') return pub({phase: 'vote', ros: roster()});
    if (f === 'vote') { const t = tally(v), caught = t.top.length === 1 && t.top[0] === r.odd; for (const p in v) if (p !== r.odd && v[p] === r.odd) gain[p] = 500; if (!caught) gain[r.odd] = 800; return pub({phase: 'guess', rd: {...r, v, caught, g: gain}}); }
    const got = v[r.odd] === r.w, e = {...r.g}; if (got) e[r.odd] = num(e[r.odd]) + 400; return reveal(e, {got}); }
  if (g === 'fib') { const truth = C.FIB[r.q][r.l][1];
    if (f === 'write') { const by = {}; for (const p in v) { const t = String(v[p]).slice(0, 40).trim(), k = normal(t); if (!k || k === normal(truth)) continue; (by[k] ??= [[], t])[0].push(p); }
      const o = Object.values(by).slice(0, 14); for (const i of shuffle(range(C.FIB.length))) { if (o.length >= 3) break; const t = C.FIB[i][r.l][1]; if (i !== r.q && normal(t) !== normal(truth)) o.push([[], t]); }
      const all = shuffle([...o, [[], truth, 1]]); return pub({phase: 'vote', rd: {...r, o: all}}); }
    for (const p in v) { const o = r.o[v[p]]; if (!o || o[0].includes(p)) continue; if (o[2]) gain[p] = num(gain[p]) + 600; else o[0].forEach(w => gain[w] = num(gain[w]) + 400); } return reveal(gain, {v}); }
  if (g === 'doodle') { let n = 0; for (const p of players) { const a = ans(p); if (p.pid !== r.by && a && a.v === r.w) { n++; gain[p.pid] = 400 + Math.round(600 * (1 - Math.min(1, num(a.t) / 50000))); } } if (n) gain[r.by] = Math.min(1000, n * 300); const d = pl(r.by).d; return reveal(gain, {v}); }
  const ladder = l => l.forEach(([p, x]) => gain[p] = [1000, 800, 650, 500, 400, 300][l.findIndex(y => y[1] === x)] || 200);
  if (GRID.includes(g)) { const l = Object.entries(v).map(([p, x]) => [p, Math.min(g === 'match' ? 30000 : 99, num(x))]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]); ladder(l); return reveal(gain, {v, rk: l.map(x => x[0])}); }
  if (g === 'word') { for (const p of players) { const a = ans(p); if (a && a.v === 1) gain[p.pid] = 400 + Math.round(600 * (1 - Math.min(1, num(a.t) / 45000))); } return reveal(gain, {v}); }
  const avg = (t, f) => { const m = here().filter(p => G.tm[p.pid] === t); return m.length ? m.reduce((n, p) => n + f(p), 0) / m.length : 0; }, decide = (a, b) => a === b ? -1 : a > b ? 0 : 1;
  if (g === 'tug') { const f = p => Math.min(200, num(ans(p)?.v)), av = [avg(0, f), avg(1, f)], w = decide(...av), best = Math.max(0, ...here().map(f)); for (const p of here()) gain[p.pid] = (w < 0 ? 350 : side(p.pid) === w ? 700 : 100) + (best && f(p) === best ? 200 : 0); if (w >= 0) G.ts = G.ts.map((x, i) => x + (i === w)); return reveal(gain, {v, w, av: av.map(x => Math.round(x))}); }
  if (g === 'duel') { const f = p => { const a = ans(p); return a && a.v === 0 ? 500 + Math.round(500 * (1 - Math.min(15000, num(a.t)) / 15000)) : 0; }, av = [avg(0, f), avg(1, f)], w = decide(...av); for (const p of here()) { const x = Math.round(f(p) * .6) + (w >= 0 && side(p.pid) === w ? 400 : 0); if (x) gain[p.pid] = x; } if (w >= 0) G.ts = G.ts.map((x, i) => x + (i === w)); return reveal(gain, {v, w}); }
  if (g === 'say') { const got = Math.min(18, num(ans(pl(r.by))?.v)); if (got) for (const p of here()) if (side(p.pid) === r.t) gain[p.pid] = got * (p.pid === r.by ? 200 : 150); G.ts = G.ts.map((x, i) => x + (i === r.t ? got : 0)); return reveal(gain, {got}); }
  if (g === 'fast') { const list = Object.entries(v).map(([p, x]) => [p, num(x)]).filter(([, x]) => r.k === 'tap' ? x > 0 : x >= 0).map(([p, x]) => [p, r.k === 'tap' ? Math.min(140, x) : x]).sort((a, b) => r.k === 'tap' ? b[1] - a[1] : r.k === 'stop' ? Math.abs(a[1] - r.n * 1000) - Math.abs(b[1] - r.n * 1000) : a[1] - b[1]); list.forEach(([p, x]) => gain[p] = [1000, 800, 650, 500, 400, 300][list.findIndex(y => y[1] === x)] || 200); return reveal(gain, {v, rk: list.map(x => x[0])}); } };
const SEC = () => { const g = kind(), r = rd(), f = G.phase; if (f === 'intro') return 5; if (f === 'reveal') return {quick: 7, who: 14, rather: 9, odd: 15, fib: 15, doodle: 9, fast: 8, match: 10, eye: 8, memory: 8, word: 8, tug: 8, duel: 8, say: 9}[g];
  return {match: 63, eye: 33, memory: 53, word: 45, tug: 15, duel: 15, say: 48, quick: 15, who: 20, rather: 15, 'odd.card': 25, 'odd.talk': Math.max(60, 20 * (r.ask?.length || 3)), 'odd.vote': 30, 'odd.guess': 20, 'fib.write': 50, 'fib.vote': 30, doodle: 50, fast: r.k === 'tap' ? 3 + r.n : r.k === 'stop' ? r.n + 8 : num(r.n) + 7}[g === 'odd' || g === 'fib' ? g + '.' + f : g] || 15; };
const waiting = () => { const h = here(), g = kind(); if (climbing()) return null; if (g === 'odd' && G.phase === 'guess') return h.filter(p => p.pid === rd().odd); if (g === 'doodle') return h.filter(p => p.pid !== rd().by); return h; };
const advance = () => { if (G.phase === 'intro') pub({phase: STAGES[kind()][0]}); else if (G.phase === 'reveal') nextStep(); else if (G.phase !== 'room' && G.phase !== 'end') close(); };

/* ---------- answering ---------- */
const answer = (v, quiet, more) => { if (!G || el() > SEC() + .5) return; if (mine() && !quiet) return; me.a = {k: key(), v, t: Math.round(el() * 1000), ...more}; known[me.pid] = {...me, here: true}; send({a: me.a}); if (!quiet) { SFX.pick(); buzz(20); changed(); } };
const tapped = () => { const r = rd(), e = el(); if (!['fast', 'tug'].includes(kind()) || G.phase !== 'play') return;
  if (r.k === 'tap') { if (e < 3 || e > 3 + r.n) return; loc.n = (loc.n || 0) + 1; buzz(8); note(420 + loc.n * 9, 0, .05, 'sine', .08); if (now() - sentAt > 380) { sentAt = now(); answer(loc.n, true); } return; }
  if (mine()) return;
  if (r.k === 'stop') { if (e < 3) return; answer(Math.round((e - 3) * 1000)); }
  else { if (e < 3) return; answer(loc.green ? Math.round(now() - loc.green) : -1); if (!loc.green) SFX.bad(); } };

/* ---------- games on a grid: color match, sharp eye, light memory ---------- */
const nap = t => new Promise(f => setTimeout(f, t)), running = () => G && G.phase === 'play' && el() >= 3 && el() < SEC();
const MW = 7, MH = 8, MC = ['#ff5b2e', '#ffd02e', '#36c5f0', '#c9f24b', '#ff8fc0'], MS = [3, 0, 1, 2, 5];
const lines = b => { const hit = new Set(); for (let i = 0; i < b.length; i++) { const x = i % MW, y = i / MW | 0; if (x < MW - 2 && b[i].c === b[i + 1].c && b[i].c === b[i + 2].c) [i, i + 1, i + 2].forEach(k => hit.add(k)); if (y < MH - 2 && b[i].c === b[i + MW].c && b[i].c === b[i + 2 * MW].c) [i, i + MW, i + 2 * MW].forEach(k => hit.add(k)); } return hit; };
const flip = (b, i, j) => { [b[i], b[j]] = [b[j], b[i]]; };
const stuck = b => { for (let i = 0; i < b.length; i++) for (const j of [i % MW < MW - 1 ? i + 1 : -1, i + MW]) if (j > 0 && j < b.length) { flip(b, i, j); const ok = lines(b).size; flip(b, i, j); if (ok) return false; } return true; };
const deal = L => { do { L.b = []; for (let i = 0; i < MW * MH; i++) { let c; do c = Math.floor(L.r() * 5); while (i % MW > 1 && L.b[i - 1].c === c && L.b[i - 2].c === c || i >= 2 * MW && L.b[i - MW].c === c && L.b[i - 2 * MW].c === c); L.b.push({c, id: L.id++}); } } while (stuck(L.b)); };
const settle = (L, fresh) => { const g = $('grid'); if (!g || L !== loc) return; const live = new Set(L.b.map(t => t.id)); for (const n of [...g.querySelectorAll('.gem')]) if (!live.has(+n.dataset.id)) n.remove();
  L.b.forEach((t, i) => { let n = g.querySelector(`[data-id="${t.id}"]`); if (!n) { n = document.createElement('div'); n.className = 'gem'; n.dataset.id = t.id; n.innerHTML = `<svg viewBox="0 0 100 100"><g fill="${MC[t.c]}">${SHAPE[MS[t.c]]}</g></svg>`; n.style.transform = `translate(${i % MW * 100}%,${fresh ? (i / MW | 0) * 100 : -110}%)`; g.append(n); n.getBoundingClientRect(); } n.style.transform = `translate(${i % MW * 100}%,${(i / MW | 0) * 100}%)`; n.classList.toggle('on', L.pick === i); }); };
const swap = async (i, j) => { const L = loc; if (L.busy || !running()) return; L.busy = true; L.pick = null; flip(L.b, i, j); settle(L); await nap(170); if (L !== loc) return;
  let hit = lines(L.b), combo = 0; if (!hit.size) { flip(L.b, i, j); settle(L); note(180, 0, .1); L.busy = false; return; }
  while (hit.size) { combo++; if (running()) L.n = (L.n || 0) + hit.size * 10 * combo; setT($('pts'), T.points(L.n || 0)); tune(...[0, 1, 2].map(k => 440 * 2 ** ((combo * 2 + k * 4) / 12))); buzz(15);
    for (const k of hit) $('grid')?.querySelector(`[data-id="${L.b[k].id}"]`)?.classList.add('gone'); await nap(190); if (L !== loc) return;
    for (let x = 0; x < MW; x++) { const col = []; for (let y = MH - 1; y >= 0; y--) if (!hit.has(y * MW + x)) col.push(L.b[y * MW + x]); while (col.length < MH) col.push({c: Math.floor(L.r() * 5), id: L.id++}); col.forEach((t, k) => { L.b[(MH - 1 - k) * MW + x] = t; }); }
    settle(L); await nap(230); if (L !== loc) return; hit = lines(L.b); }
  if (stuck(L.b)) { deal(L); settle(L); await nap(250); } L.busy = false; };
const spot = (L, n) => { const z = Math.min(8, 2 + Math.floor((n + 1) / 2)), r = rng(G.id + G.step + 'e' + n), hue = Math.floor(r() * 360), odd = Math.floor(r() * z * z), d = Math.max(4.5, 22 - n * 1.1), up = r() < .5 ? 1 : -1; L.odd = odd; L.at = n;
  const g = $('grid'); g.style.setProperty('--z', z); g.innerHTML = range(z * z).map(i => `<button class="cell" data-cell="${i}" aria-label="${i + 1}" style="background:hsl(${hue} 72% ${50 + (i === odd ? d * up : 0)}%)"></button>`).join(''); };
const glow = async L => { L.show = true; L.pos = 0; await nap(500); for (let i = 0; i < L.size; i++) { if (L !== loc || !running()) return; const c = $('grid')?.children[L.seq[i]]; c?.classList.add('lit'); note(330 + L.seq[i] * 55, 0, .2); await nap(Math.max(190, 420 - L.size * 18)); c?.classList.remove('lit'); await nap(130); } if (L === loc) L.show = false; };
const mountGrid = () => { const g = $('grid'); if (!g || !G || g._l === loc) return; g._l = loc; const L = loc, k = kind(); L.n ??= num(mine()?.v); setT($('pts'), k === 'memory' ? T.level(L.n) : T.points(L.n));
  if (k === 'match') { if (!L.b) { L.r = rng(G.id + G.step + 'm'); L.id = 0; deal(L); } g.innerHTML = ''; settle(L, true); }
  if (k === 'eye') spot(L, L.n);
  if (k === 'memory') { if (!L.seq) { const r = rng(G.id + G.step + 's'); L.seq = range(60).map(() => Math.floor(r() * 9)); L.size = Math.max(3, L.n + 1); } g.innerHTML = range(9).map(i => `<button class="cell pad9" data-cell="${i}" aria-label="${i + 1}"></button>`).join(''); if (L.on) glow(L); } };
const hitCell = (i, n) => { const L = loc; if (!running() || L.off > now()) return;
  if (kind() === 'eye') { if (i === L.odd) { L.n++; note(520 + L.n * 18, 0, .1); buzz(12); setT($('pts'), T.points(L.n)); spot(L, L.n); } else { L.off = now() + 700; $('grid').classList.add('bad'); setTimeout(() => $('grid')?.classList.remove('bad'), 350); note(170, 0, .2); buzz(60); } return; }
  if (kind() !== 'memory' || L.show || !L.on) return; n.classList.add('lit'); setTimeout(() => n.classList.remove('lit'), 160); note(330 + i * 55, 0, .16);
  if (L.seq[L.pos] !== i) { $('grid').classList.add('bad'); setTimeout(() => $('grid')?.classList.remove('bad'), 400); note(150, .1, .3); buzz(80); glow(L); return; }
  if (++L.pos === L.size) { L.n = Math.max(L.n, L.size); L.size++; setT($('pts'), T.level(L.n)); tune(659, 880); buzz(25); glow(L); } };
const cellAt = e => { const b = $('grid').getBoundingClientRect(), x = Math.floor((e.clientX - b.left) / b.width * MW), y = Math.floor((e.clientY - b.top) / b.height * MH); return x >= 0 && y >= 0 && x < MW && y < MH ? y * MW + x : -1; };
const near = (i, j) => i >= 0 && j >= 0 && (Math.abs(i - j) === MW || Math.abs(i - j) === 1 && (i / MW | 0) === (j / MW | 0));

/* ---------- the drawing pad ---------- */
const A64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', INK = ['#141414', '#ff3b30', '#1746ff', '#0f9d58', '#ff9500', '#ffffff'];
const enc = (x, y) => { const n = Math.min(511, Math.max(0, x)) * 512 + Math.min(511, Math.max(0, y)); return A64[n >> 12] + A64[n >> 6 & 63] + A64[n & 63]; };
const dec = (s, i) => { const n = A64.indexOf(s[i]) * 4096 + A64.indexOf(s[i + 1]) * 64 + A64.indexOf(s[i + 2]); return [n >> 9, n & 511]; };
const strokes = () => { const p = rd().by === me.pid ? me : pl(rd().by), k = G.id + '.' + G.step; return isObj(p.d) && p.d.k === k && Array.isArray(p.d.s) ? p.d.s.filter(s => typeof s === 'string') : []; };
const paint = () => { const cv = $('pad'); if (!cv) return; const s = strokes(), sig = s.length + '/' + (s.at(-1)?.length || 0) + '/' + cv.width; const w = Math.round(cv.clientWidth * Math.min(2, devicePixelRatio || 1)); if (cv.width !== w && w) { cv.width = cv.height = w; } else if (cv._s === sig) return; cv._s = s.length + '/' + (s.at(-1)?.length || 0) + '/' + cv.width;
  const x = cv.getContext('2d'), z = cv.width / 512; x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height); x.lineCap = x.lineJoin = 'round';
  for (const l of s) { const c = +l[0] || 0; x.strokeStyle = INK[c] || INK[0]; x.lineWidth = (c === 5 ? 34 : 9) * z; x.beginPath(); let a = dec(l, 1); x.moveTo(a[0] * z, a[1] * z); if (l.length < 7) x.lineTo(a[0] * z + .1, a[1] * z); for (let i = 4; i + 2 < l.length; i += 3) { const b = dec(l, i), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; x.quadraticCurveTo(a[0] * z, a[1] * z, m[0] * z, m[1] * z); a = b; } x.lineTo(a[0] * z, a[1] * z); x.stroke(); } };
const drawSend = f => { if (!f && now() - sentAt < 400) return; sentAt = now(); send({d: me.d}); };
const penAt = e => { const b = $('pad').getBoundingClientRect(); return [Math.round((e.clientX - b.left) / b.width * 511), Math.round((e.clientY - b.top) / b.height * 511)]; };

/* ---------- drawing the screen ---------- */
const bar = () => `<div class="time" id="tbar"><i id="bar"></i></div>`;
const meta = () => { const n = T.g[kind()][0]; return `<div class="meta"><span>${n}</span><span>${T.round(G.step + 1, G.list.length)}</span></div>`; };
const av = pid => { const p = pl(pid); return `<em>${face(p)}</em>`; };
const lanesHtml = () => `<div class="board">${here().map(p => `<div class="lane"><b>${esc(p.name)}</b><div><i data-lane="${esc(p.pid)}" style="background:${COL[p.c]};width:2%"></i></div><span data-cnt="${esc(p.pid)}">0</span></div>`).join('')}</div>`;
const tname = t => T.team[t], sides = () => `<div class="sides">${[0, 1].map(t => `<div style="--tc:${TC[t]}"><b>${tname(t)}</b><p>${squad(t).map(p => face(p)).join('')}</p><small>${squad(t).map(p => esc(p.name)).join('، ').replaceAll('، ', lang === 'ar' ? '، ' : ', ')}</small></div>`).join('')}</div>`, badge = () => G.tm[me.pid] === undefined ? '' : `<p class="badge" style="background:${TC[side(me.pid)]};color:${side(me.pid) ? INKY : '#fff'}">${T.teamIs(tname(side(me.pid)))}</p>`, tally2 = () => `<div class="score2">${[0, 1].map(t => `<div style="background:${TC[t]};color:${t ? INKY : '#fff'}"><b>${num(G.ts[t])}</b>${tname(t)}</div>`).join('')}</div>`;
const board = (by, plus) => { const r = rank(by), m = Math.max(1, r[0]?.s || 0); return `<div class="board">${r.map(x => { const g = plus && num(G.gain[x.p.pid]); return `<div class="st"><span>${1 + r.filter(y => y.s > x.s).length}</span><b>${esc(x.p.name)}</b><i style="background:${COL[x.p.c]};width:${Math.round(x.s / m * 100)}%"></i><span>${x.s}${g ? ` <u><bdi dir="ltr">+${g}</bdi></u>` : ''}</span></div>`; }).join('')}</div>`; };
const hostNext = () => host ? `<button class="go" data-do="next">${G.step + 1 < G.list.length ? T.next : T.results}</button>` : '';
const head = () => { const g = num(G.gain[me.pid]); return g > 0 ? `<bdi dir="ltr">${T.pts(g)}</bdi>` : ''; };
const boxes = (w, on) => `<span>${w.map((x, i) => x === ' ' ? '</span><span>' : `<b>${on(i) ? esc(x) : ''}</b>`).join('')}</span>`;
const locked = () => `<p><b>${T.locked}</b></p>`;
const count = (v, x) => Object.values(v || {}).filter(y => y === x).length;
const voteBtn = (pid, a, rev, top, v, dis) => `<button data-v="${esc(pid)}" class="${a && a.v === pid ? 'mine ' : ''}${rev && top.includes(pid) ? 'right' : ''}" ${a || rev || dis ? 'disabled' : ''}>${av(pid)}<span>${esc(nm(pid))}${pid === me.pid ? ` (${T.you})` : ''}</span>${rev && count(v, pid) ? `<small>${T.votes(count(v, pid))}</small>` : ''}</button>`;
const PLAY = {
  quick(rev) { const r = rd(), q = C.TRIVIA[r.q][li()], a = rev ? (r.v?.[me.pid] !== undefined ? {v: r.v[me.pid]} : null) : mine();
    return `<h2>${esc(q[0])}</h2><div class="ans">${shuffle([0, 1, 2, 3], rng(G.id + G.step)).map((o, i) => `<button data-n="${o}" class="${a && a.v === o ? 'mine ' : ''}${rev && !o ? 'right' : ''}" ${a || rev ? 'disabled' : ''}><kbd>${'ABCD'[i]}</kbd><span>${esc(q[o + 1])}</span>${rev && count(r.v, o) ? `<small>${T.votes(count(r.v, o))}</small>` : ''}</button>`).join('')}</div>${rev ? `<h2>${!a ? T.noAns : a.v === 0 ? T.right + ' ' + head() : T.wrong}</h2>` : a ? locked() : ''}`; },
  who(rev) { const r = rd(), top = r.top || [], a = rev ? {v: r.v?.[me.pid]} : mine();
    return `<h2>${esc(T.whoQ(C.WHO[r.q][li()][0]))}</h2>${rev ? '' : `<p>${T.voteHint}</p>`}${rev && top.length ? `<div class="say"><h2>${T.spoken(and(top.map(nm)))}</h2><p>${and(top.map(nm))}${lang === 'ar' ? '، ' : ', '}${esc(C.DEFEND[Math.floor(rng(G.id + G.step + 'd')() * C.DEFEND.length)][li()][0])}</p></div>` : ''}<div class="ans">${G.ros.map(x => voteBtn(x[0], a, rev, top, r.v)).join('')}</div>${rev ? `<h2>${a.v === undefined ? T.noAns : !top.length ? T.nobody : top.includes(a.v) ? T.match + ' ' + head() : T.own}</h2>` : a ? locked() : ''}`; },
  rather(rev) { const r = rd(), q = C.RATHER[r.q][li()], a = rev ? {v: r.v?.[me.pid]} : mine(), top = r.top || [], n = Object.keys(r.v || {}).length || 1;
    return `<h2>${T.rather}</h2>${rev ? '' : `<p>${T.ratherHint}</p>`}<div class="ans versus">${[0, 1].map(o => `<button data-n="${o}" class="${a && a.v === o ? 'mine ' : ''}${rev && top.includes(o) ? 'right' : ''}" ${a && !rev || rev ? 'disabled' : ''}><span>${esc(q[o])}${rev ? `<br>${Math.round(count(r.v, o) / n * 100)}%` : ''}</span></button>`).join('')}</div>${rev ? `<h2>${a.v === undefined ? T.noAns : r.tie ? T.tie + ' ' + head() : !top.length ? T.nobody : top.includes(a.v) ? T.match + ' ' + head() : T.own}</h2>` : a ? locked() : ''}`; },
  odd(rev) { const r = rd(), t = C.TOPICS[r.t], topic = t.n[li()], word = t.w[r.w][li()], me_ = r.odd === me.pid, a = mine(), f = G.phase;
    if (f === 'card') return `<div class="card-in secret" style="display:grid;gap:12px">${me_ ? `<h2>${T.oddYou}</h2><p>${esc(T.oddYou2(topic))}</p>` : `<p><b>${T.oddIn}</b></p><p class="big">${esc(word)}</p><p>${T.oddIn2}</p>`}</div><button class="go" data-n="1" ${a ? 'disabled' : ''}>${a ? T.locked : T.gotIt}</button>`;
    if (f === 'talk') return `<h2>${T.talk}</h2><p class="pair" id="pair"></p><p>${esc(T.talkHint(topic))}</p>${me_ ? `<p><b>${T.oddYou}</b></p>` : `<p><b>${T.oddIn}: ${esc(word)}</b></p>`}<button class="go" data-n="1" ${a ? 'disabled' : ''}>${a ? T.waitVote : T.voteNow}</button>`;
    if (f === 'vote') return `<h2>${T.oddVote}</h2><div class="ans">${G.ros.filter(x => x[0] !== me.pid).map(x => voteBtn(x[0], a, false, [], null)).join('')}</div>${a ? locked() : ''}`;
    if (f === 'guess') return `<h2>${me_ ? T.oddGuessYou : esc(T.oddGuess(nm(r.odd)))}</h2><div class="ans tight">${r.o.map(o => `<button data-n="${o}" class="${a && a.v === o ? 'mine' : ''}" ${a || !me_ ? 'disabled' : ''}><span>${esc(t.w[o][li()])}</span></button>`).join('')}</div>`;
    return `<div class="say secret">${face(pl(r.odd))}<h2>${esc(T.oddWas(nm(r.odd)))}</h2><p>${r.caught ? T.caught : T.escaped} ${esc(T.word(word))}${r.got ? ' ' + T.stole : ''}</p></div>${head() ? `<h2>${head()}</h2>` : ''}`; },
  fib(rev) { const r = rd(), q = C.FIB[r.q][r.l] || C.FIB[r.q][0], a = mine(), f = G.phase, d = r.l ? 'rtl' : 'ltr', line = esc(q[0]).replace('___', '<u>&nbsp;&nbsp;&nbsp;&nbsp;?&nbsp;&nbsp;&nbsp;&nbsp;</u>');
    if (f === 'write') return `<h2 dir="${d}">${line}</h2><p>${T.fibWrite}. ${T.fibHint}</p>${a ? `<div class="say"><p dir="auto">${esc(a.v)}</p></div>${locked()}` : `<form id="lief" style="display:grid;gap:12px"><input id="lie" maxlength="40" autocomplete="off" dir="auto" aria-label="${T.fibPh}" placeholder="${T.fibPh}"><p id="lieno" role="alert" hidden><b>${T.fibTrue}</b></p><button class="go">${T.fibSend}</button></form>`}`;
    const pickd = rev ? r.v?.[me.pid] : a?.v;
    return `<h2 dir="${d}">${line}</h2>${rev ? '' : `<p><b>${T.fibVote}</b></p>`}<div class="ans">${r.o.map((o, i) => { const own = o[0].includes(me.pid), n = count(r.v, i); return `<button data-n="${i}" class="${pickd === i ? 'mine ' : ''}${rev && o[2] ? 'right' : ''}" ${a || rev || own ? 'disabled' : ''}><span dir="auto">${esc(o[1])}</span><small>${rev ? (o[2] ? T.truth : o[0].length ? esc(T.liarOf(o[0].map(nm).join(T.and))) : T.computer) + (n && !o[2] ? '<br>' + T.fooled(n) : n ? '<br>' + T.votes(n) : '') : own ? T.fibYours : ''}</small></button>`; }).join('')}</div>${rev ? `<h2>${r.o[pickd]?.[2] ? T.right : pickd === undefined ? T.noAns : T.wrong} ${head()}</h2>` : a ? locked() : ''}`; },
  doodle(rev) { const r = rd(), mineTurn = r.by === me.pid, a = rev ? {v: r.v?.[me.pid]} : mine(), w = C.DRAW[r.w][li()];
    const pad = `<div class="pad" ${mineTurn && !rev ? '' : 'style="width:min(100%,34vh)"'}><canvas id="pad" width="10" height="10" role="img" aria-label="${esc(T.guess(nm(r.by)))}"></canvas></div>`;
    if (mineTurn && !rev) return `<h2>${T.draw}: ${esc(w)}</h2>${pad}<div class="inks">${INK.map((c, i) => `<button data-ink="${i}" aria-label="${i + 1}" aria-pressed="${(loc.ink || 0) === i}" style="background:${c}"></button>`).join('')}<button data-do="undo">${T.undo}</button><button data-do="clear">${T.clear}</button></div><p>${T.drawHint}</p>`;
    return `<h2>${rev ? esc(T.itWas(w)) : esc(T.guess(nm(r.by)))}</h2>${pad}${rev && mineTurn ? '' : `<div class="ans three">${r.o.map(o => `<button data-n="${o}" class="${a && a.v === o ? 'mine ' : ''}${rev && o === r.w ? 'right' : ''}" ${a && !rev || rev ? 'disabled' : ''}><span>${esc(C.DRAW[o][li()])}</span></button>`).join('')}</div>`}${rev ? `<h2>${head() ? (mineTurn ? '' : T.right + ' ') + head() : T.wrong}</h2>` : a ? locked() : ''}`; },
  match(rev) { return rev ? PLAY.ranks(T.points) : `<div class="gridtop"><p>${T.matchP}</p><b id="pts"></b></div><div class="gridbox"><div id="grid" class="gems"></div><div id="cd"></div></div>${lanesHtml()}`; },
  eye(rev) { return rev ? PLAY.ranks(T.points) : `<div class="gridtop"><p>${T.eyeP}</p><b id="pts"></b></div><div class="gridbox"><div id="grid" class="cells"></div><div id="cd"></div></div>${lanesHtml()}`; },
  memory(rev) { return rev ? PLAY.ranks(T.level) : `<div class="gridtop"><p>${T.memP}</p><b id="pts"></b></div><div class="gridbox small"><div id="grid" class="cells" style="--z:3"></div><div id="cd"></div></div>${lanesHtml()}`; },
  ranks(show) { const r = rd(), rk = r.rk || [], rest = players.map(p => p.pid).filter(p => !rk.includes(p) && r.v?.[p] !== undefined);
    return `${rk[0] ? `<div class="say secret">${face(pl(rk[0]))}<h2>${T.best(and(rk.filter(p => r.v[p] === r.v[rk[0]]).map(nm)))}</h2></div>` : `<h2>${T.noAns}</h2>`}<div class="board">${[...rk, ...rest].map(p => `<div class="meta"><span>${esc(nm(p))}</span><span>${show(num(r.v[p]))}</span></div>`).join('')}</div>${head() ? `<h2>${head()}</h2>` : ''}`; },
  word(rev) { const r = rd(), t = C.TOPICS[r.t], w = t.w[r.w][li()], a = mine(), won = rev && r.v?.[me.pid] === 1;
    return `<p><b>${esc(T.wordP(t.n[li()]))}</b></p><div class="letters" id="letters">${rev || a ? boxes([...w], () => true) : ''}</div>${rev ? `<h2>${esc(T.itWas(w))}</h2><h2>${won ? T.right + ' ' + head() : T.noAns}</h2>` : a ? `<h2>${T.right}</h2>${locked()}` : `<form id="wordf"><input id="wguess" maxlength="30" autocomplete="off" autocapitalize="off" spellcheck="false" dir="auto" aria-label="${T.wordPh}" placeholder="${T.wordPh}"><button class="go">${T.wordGo}</button></form><p id="wno" role="alert" hidden><b>${T.wordNo}</b></p>`}`; },
  tug(rev) { const r = rd(); return rev ? `<h1 class="won">${r.w < 0 ? T.teamTie : T.teamRound(tname(r.w))}</h1>${tally2()}${sides()}${head() ? `<h2>${head()}</h2>` : ''}` : `${badge()}<p>${T.tugP}</p><div class="rope" dir="ltr"><i id="knot"></i></div><button class="tapper cold" id="tap" data-tap></button>${sides()}`; },
  duel(rev) { const r = rd(); return `${rev ? `<h2>${r.w < 0 ? T.teamTie : T.teamRound(tname(r.w))}</h2>${tally2()}` : badge()}${PLAY.quick(rev)}`; },
  say(rev) { const r = rd(), by = r.by === me.pid, us = G.tm[me.pid] === r.t; if (rev) return `<h1 class="won">${T.sayGot(tname(r.t), num(r.got))}</h1>${tally2()}${head() ? `<h2>${head()}</h2>` : ''}`;
    return `${badge()}<h2>${by ? T.sayBy : us ? esc(T.sayTeam(nm(r.by))) : T.sayRef(tname(r.t))}</h2><div class="pair" id="sayw"></div>${by ? `<div class="row"><button class="go" data-say="1">${T.sayYes}</button><button data-say="0">${T.saySkip}</button></div>` : ''}<p class="big2" id="sayn">0</p>`; },
  fast(rev) { const r = rd(), t = T.fast[r.k];
    if (!rev) return `<h2>${t[0]}</h2><p>${t[1]}${r.k === 'stop' ? ` <b>${T.secs(r.n + '.00')}</b>` : ''}</p><button class="tapper cold" id="tap" data-tap></button>${r.k === 'tap' ? lanesHtml() : ''}`;
    const show = x => r.k === 'tap' ? T.taps(x) : x < 0 ? T.early : T.secs((x / 1000).toFixed(r.k === 'react' ? 3 : 2)), rk = r.rk || [], rest = players.map(p => p.pid).filter(p => !rk.includes(p) && r.v?.[p] !== undefined);
    return `${rk[0] ? `<div class="say secret">${face(pl(rk[0]))}<h2>${T.best(and(rk.filter(p => r.v[p] === r.v[rk[0]]).map(nm)))}</h2></div>` : `<h2>${T.nobody}</h2>`}<div class="board">${[...rk, ...rest].map((p, i) => `<div class="meta"><span>${i < rk.length ? 1 + rk.findIndex(q => r.v[q] === r.v[p]) : ''} ${esc(nm(p))}</span><span>${show(num(r.v[p]))}</span></div>`).join('')}</div>${head() ? `<h2>${head()}</h2>` : ''}`; }
};
const tile = g => `<button class="tile ${g}" data-g="${g}" ${mode === 'net' && !host ? `aria-pressed="${me.s === g}"` : ''}>${art(g)}<span class="want">${mode === 'net' ? here().filter(p => p.s === g).slice(0, 5).map(p => face(p)).join('') : ''}</span><span class="tx"><strong>${T.g[g][0]}</strong><span>${T.g[g][1]}</span>${MIN[g] > 1 ? `<small>${T.min(MIN[g])}</small>` : ''}</span></button>`;
const group = i => `<section class="grp"><h2>${T.grp[i]}</h2><div class="games">${GROUPS[i].map(tile).join('')}</div></section>`;
const SITE = 'https://www.aayhtech.com', MAIL = 'info@aayhtech.com', TEL = '+14237606098';
const ad = small => small ? `<a class="adline" href="${SITE}" target="_blank" rel="noopener"><img src="/logo-dark.svg" alt="AAYHtech"><span><b>${T.ad.by}</b>${T.ad.by2}</span></a>`
  : `<section class="aayh"><img src="/logo-dark.svg" alt="AAYHtech"><h2>${T.ad.h}</h2><p>${T.ad.p}</p><ul>${T.ad.l.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('')}</ul><div class="row"><a class="btn" href="mailto:${MAIL}">${T.ad.email}</a><a class="btn alt" href="sms:${TEL}">${T.ad.text}</a><a class="btn alt" href="${SITE}">${T.ad.site}</a></div><p class="cont"><a href="mailto:${MAIL}">${MAIL}</a><a href="tel:${TEL}" dir="ltr">(423) 760-6098</a><a href="${SITE}">aayhtech.com</a></p></section>`;
// Three phones, one party.
const phone = (x, y, r, bg, inner) => `<g transform="translate(${x} ${y}) rotate(${r} 85 170)"><rect width="170" height="340" rx="34" fill="#0a0e14"/><rect x="8" y="8" width="154" height="324" rx="27" fill="${bg}"/><rect x="62" y="17" width="46" height="9" rx="4.5" fill="#0a0e14"/>${inner}</g>`;
const scene = () => { const M = ['#ff8fc0', '#36c5f0', '#ffd02e', '#c9f24b', '#ff5b2e'], g = '0123 1402 4444 2310 3021 0142'.split(' ');
  return `<svg class="phones" viewBox="-14 0 468 400" aria-hidden="true">${phone(18, 62, -11, '#2a1266', g.map((l, y) => [...l].map((c, x) => sh(1, 20 + x * 33, 58 + y * 33, l === '4444' ? 31 : 27, M[c])).join('')).join('') + '<rect x="20" y="38" width="128" height="7" rx="3.5" fill="#4b2f92"/><rect x="20" y="38" width="86" height="7" rx="3.5" fill="#fff"/>')}
  ${phone(252, 62, 11, '#ffd02e', '<circle cx="85" cy="112" r="50" fill="#0a0e14"/><path d="M85 82v30l20 14" fill="none" stroke="#ffd02e" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>' + [0, 1, 2].map(i => `<rect x="20" y="${184 + i * 44}" width="130" height="36" rx="14" fill="${i === 1 ? '#0a7d4b' : '#fff'}"/><rect x="34" y="${199 + i * 44}" width="${[70, 88, 54][i]}" height="7" rx="3.5" fill="${i === 1 ? '#fff' : '#d9d4c2'}"/>`).join(''))}
  ${phone(135, 22, 0, '#fff', [[62, 46, 3, '#ff5b2e', 78, 150, 40], [20, 72, 2, '#6b2cf5', 38, 196, 40], [110, 96, 0, '#0f7a5f', 38, 218, 40]].map(([x, y, i, f, z], k) => sh(i, k ? x : 58, k ? y + 58 : 52, k ? 38 : 54, f)).join('') + '<rect x="16" y="178" width="44" height="154" fill="#6b2cf5"/><rect x="63" y="120" width="44" height="212" fill="#ff5b2e"/><rect x="110" y="204" width="44" height="128" fill="#0f7a5f"/>' + [[38, 214, 2], [85, 158, 1], [132, 240, 3]].map(([x, y, n]) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="28" font-weight="800" fill="${n === 1 ? '#0a0e14' : '#fff'}">${n}</text>`).join(''))}</svg>`; };
const forf = n => `<div class="say"><h2>${esc(T.forfeit(n))}</h2><p>${esc(C.FORFEIT[Math.floor(rng(G.id + 'f')() * C.FORFEIT.length)][li()][0])}</p></div>`;
const VIEW = {
  home() { const w = invitedCode && !notice ? T.invited(invitedCode) : notice, off = lobby ? '' : 'disabled';
    return `<section class="hero"><div class="lead"><h1>${T.title}</h1><p${w && invitedCode ? ' role="status"' : ''}>${invitedCode ? esc(w) : T.tag}</p>
    ${invitedCode ? `<div class="join1"><label for="name">${T.name}</label><input id="name" maxlength="14" autocomplete="off" placeholder="${T.ph}" value="${esc(me.name)}"><button id="join" class="cta" ${off}>${T.joinX(esc(invitedCode))}</button><button id="host" class="quiet" ${off}>${T.host}</button></div>`
    : `<button id="host" class="cta" ${off}>${T.host}</button><div class="codeline"><label for="code">${T.or}</label><div class="joinrow"><div class="pin"><i></i><i></i><i></i><input id="code" inputmode="numeric" pattern="[0-9]*" maxlength="3" autocomplete="off" aria-label="${T.code}"></div><button id="join" ${off}>${T.join}</button></div></div>`}
    ${w && !invitedCode ? `<p class="msg" role="status">${esc(w)}</p>` : ''}${me.name && !invitedCode ? `<p class="as">${T.as(`<b>${esc(iso(me.name))}</b>`)} <button data-do="rename">${T.change}</button></p>` : ''}</div>${scene()}</section>
    ${group(0)}${ad()}${group(1)}${group(2)}
    <section class="faq"><h2>${T.faqT}</h2>${T.faq.map(([q, a]) => `<div><h3>${q}</h3><p>${a}</p></div>`).join('')}</section><p class="foot">${T.free}</p>${ask ? `<div class="veil"><form id="askf" class="card" role="dialog" aria-modal="true" aria-labelledby="askt"><h2 id="askt">${T.askT}</h2><p>${T.askP}</p><input id="askn" maxlength="14" autocomplete="off" aria-label="${T.name}" placeholder="${T.ph}"><button class="go">${ask === 'host' ? T.host : ask === 'join' ? T.join : ask === 'name' ? T.save : T.playX(T.g[ask][0])}</button><button type="button" class="quiet" data-do="noask">${T.close}</button></form></div>` : ''}`; },
  room() { const h = Object.values(known).find(p => p.pid === G.hp), pts = Object.keys(G.pts).length;
    return `<section class="card room"><div class="qr">${qr()}</div><div><b>${T.code}</b><div class="codebig">${esc(code)}</div><p>${T.scan}</p></div><div class="row">${navigator.share ? `<button data-do="send" class="go">${T.send}</button>` : ''}<button data-do="copy">${T.copy}</button></div></section>
    ${pts ? `<section class="card"><h2>${T.night}</h2>${board(G.pts)}</section>` : ''}
    <div class="pickh"><h2>${host ? T.pickHost : T.pickGuest}</h2><p>${host ? T.tapStart : esc(T.waitHost(h ? iso(h.name) : '…')) + '. ' + T.guestHint}</p>${host ? `<div class="seg" role="group" aria-label="${T.lenL}">${[T.short, T.mid, T.long].map((x, i) => `<button data-len="${i}" aria-pressed="${len === i}">${x}</button>`).join('')}</div>` : ''}</div>
    ${group(0)}${group(1)}${group(2)}${ad(1)}`; },
  intro() { const g = kind(); return `<section class="stage intro">${art(g)}<h1>${T.g[g][0]}</h1><p>${T.g[g][1]}</p>${isTeam(g) ? sides() + badge() : ''}${host ? `<button class="go" data-do="next">${T.go}</button>` : `<p>${T.watching}</p>`}</section>`; },
  play() { return `<section class="stage">${meta()}${bar()}${PLAY[kind()](false)}</section>`; },
  reveal() { return `<section class="stage">${meta()}${PLAY[kind()](true)}</section><section class="card">${board(G.gp, true)}</section>${hostNext()}`; },
  end() { const r = rank(G.gp), best = r[0]?.s || 0, w = r.filter(x => x.s === best), names = and(w.map(x => iso(x.p.name))), last = r.filter(x => x.p.here).at(-1);
    const pod = [1, 0, 2].map(i => r[i] ? `<div style="${i === 0 ? '' : ''}">${face(r[i].p, {crown: i === 0})}<p style="--h:${[132, 92, 64][i]}px;--k:${COL[r[i].p.c] === '#141414' ? '#3a3a3a' : COL[r[i].p.c] || COL[0]};color:${LIT[r[i].p.c] ? '#fff' : INKY}">${1 + r.filter(y => y.s > r[i].s).length}</p><b>${esc(r[i].p.name)}</b></div>` : '<div></div>').join('');
    return `<section class="stage"><h1 class="won">${isTeam(G.title) ? G.ts[0] === G.ts[1] ? T.teamTie : T.teamWin(tname(G.ts[0] > G.ts[1] ? 0 : 1)) : r.length === 1 ? T.soloEnd(best) : w.length > 1 ? T.winTie(names) : T.win(names)}</h1>${isTeam(G.title) ? tally2() : `<div class="pod">${pod}</div>`}</section><section class="card fin">${board(G.gp)}</section><section class="stage">${isTeam(G.title) ? G.ts[0] === G.ts[1] ? '' : forf(tname(G.ts[0] < G.ts[1] ? 0 : 1)) : r.length > 1 && last && last.s < best ? forf(iso(last.p.name)) : ''}${host ? `<div class="row"><button class="go" data-do="again">${T.again}</button><button data-do="room">${T.pick}</button></div>` : `<p><b>${T.hostPicks}</b></p>`}<button data-do="share">${T.share}</button>${ad(1)}</section>`; }
};
let qrFor = '', qrSvg = '', shownScr = '';
const link = () => location.origin + BASE + '#play-' + code + (rk ? '-' + rk : '');
const qr = () => { if (qrFor !== link()) { try { const q = qrcode(0, 'M'); q.addData(link()); q.make(); qrSvg = q.createSvgTag({cellSize: 4, margin: 8, scalable: true}); qrFor = link(); } catch { qrSvg = ''; } } return qrSvg; };
const drawWire = () => { let h; if (mode === 'home') h = '';
  else { const lead = G ? Math.max(0, ...Object.values(G.pts).map(num)) : 0, live = G && !['room', 'intro', 'end'].includes(G.phase);
    h = players.map(p => { let m = ''; if (live) { if (G.phase === 'reveal') m = num(G.gain[p.pid]) > 0 ? 'hop' : 'flip'; else if (ans(p) && !climbing()) m = 'lock'; }
      return `<div class="bird ${m} ${p.here ? '' : 'gone'} ${G && G.phase !== 'room' && (G.phase === 'end' ? isTeam(G.title) : isTeam(kind())) && G.tm[p.pid] !== undefined ? 't' + side(p.pid) : ''}" data-pid="${esc(p.pid)}">${face(p, {mood: m, crown: lead > 0 && num(G.pts[p.pid]) === lead})}<b>${p.pid === me.pid ? T.you : esc(p.name)}</b>${G && G.phase !== 'room' ? num(G.gp[p.pid]) : ''}</div>`; }).join(''); }
  if (h !== wireKey) { wireKey = h; $('wire').innerHTML = h; } };
const EMO = ['😂', '🔥', '👏', '😱', '❤️'];
const bubble = (pid, e) => { const b = [...$('wire').children].find(x => x.dataset.pid === pid); if (!b || !EMO[e]) return; const s = document.createElement('span'); s.className = 'bub'; s.textContent = EMO[e]; b.append(s); SFX.pop(); setTimeout(() => s.remove(), 1800); };
const render = () => { const home = mode === 'home', live = !home && G && G.phase !== 'room';
  document.documentElement.lang = lang; document.documentElement.dir = T.dir; $('lang').textContent = T.other; $('lang').lang = lang === 'ar' ? 'en' : 'ar'; $('snd').setAttribute('aria-label', sound ? T.on : T.off); $('snd').innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4z" fill="currentColor"/>${sound ? '<path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>' : '<path d="M16 9l5 6M21 9l-5 6"/>'}</svg>`; $('leave').textContent = T.leave; $('leave').hidden = home; $('chip').hidden = !live; $('chip').textContent = code; $('chip').setAttribute('aria-label', T.inviteChip + ' ' + code); $('react').hidden = home || !G || !live || host && ['intro', 'reveal', 'end'].includes(G.phase) || live && G.phase === 'play' && (climbing() || kind() === 'doodle' && rd().by === me.pid);
  document.body.dataset.g = live ? G.phase === 'end' ? 'mix' : kind() : ''; document.querySelector('meta[name=theme-color]').content = getComputedStyle(document.body).getPropertyValue('--f').trim() || '#ffffff'; $('scene').hidden = home; drawWire();
  let h; try { h = home ? VIEW.home() : !G ? `<section class="card"><h2>${esc(T.finding(code))}</h2></section>` : (VIEW[G.phase] || VIEW.play)(); } catch (e) { console.error(e); h = `<section class="card"><p>${T.watching}</p></section>`; }
  if (h !== viewKey) { viewKey = h; const f = document.activeElement, id = f?.id, dat = f?.closest?.('#app') && Object.entries(f.dataset || {})[0], keepV = ['lie', 'name', 'code', 'wguess', 'askn'].map(i => [i, $(i)?.value]);
    const scr = mode + (G ? key() : ''); $('app').classList.toggle('in', scr !== shownScr); shownScr = scr; $('app').innerHTML = h; for (const [i, v] of keepV) if (v !== undefined && $(i) && (i !== 'code' || v)) $(i).value = v; const t = id && $(id) || dat && $('app').querySelector(`[data-${dat[0]}="${CSS.escape(dat[1])}"]`); t?.focus({preventScroll: true}); }
  if (ask && !$('askf')?.contains(document.activeElement)) $('askn')?.focus();
  pins(); mountGrid(); paint(); };
let toastT; const toast = m => { const t = $('toast'); t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 4200); };

/* ---------- the clock ---------- */
const setT = (n, t, c) => { if (n && n._t !== t) { n._t = t; n.innerHTML = t; } if (n && c !== undefined && n.className !== c) n.className = c; };
const lanes = () => { const top = Math.max(1, ...here().map(p => p.pid === me.pid ? loc.n || 0 : num(ans(p)?.v))); for (const p of here()) { const v = p.pid === me.pid ? loc.n || 0 : num(ans(p)?.v), i = document.querySelector(`[data-lane="${CSS.escape(p.pid)}"]`), c = document.querySelector(`[data-cnt="${CSS.escape(p.pid)}"]`); if (i) i.style.width = (tapping() ? Math.min(100, 2 + v) : 2 + v / Math.max(top, 5) * 98) + '%'; if (c) c.textContent = v; } };
setInterval(() => { const n = Date.now(); if (mode !== 'net') return;
  if (lookAt && n > lookAt && !G) return quit(T.noRoom(code));
  if (claimAt && n > claimAt && G) { claimAt = 0; pub({hp: me.pid}); }
  if (!G) return; if (host && G.hp !== me.pid) return pub({hp: me.pid}); if (G.phase === 'room' || G.phase === 'end') return;
  const e = el(), s = SEC(), b = $('bar'); if (b) b.style.transform = `scaleX(${Math.max(0, 1 - e / s)})`;
  if (b && s - e < 4 && s - e > 0 && !mine()) { $('tbar').classList.add('low'); const c = Math.ceil(s - e); if (c !== lastTick) { lastTick = c; SFX.tick(); } }
  if (kind() === 'odd' && G.phase === 'talk') { const a = rd().ask || [], i = Math.floor(e / 20) % (a.length || 1); setT($('pair'), esc(T.asks(nm(a[i]), nm(a[(i + 1) % a.length])))); }
  if (GRID.includes(kind()) && G.phase === 'play') { const c = Math.ceil(3 - e); if (c > 0) { if (c !== lastTick) { lastTick = c; SFX.tick(); } setT($('cd'), String(c), 'show'); } else { setT($('cd'), '', ''); if (!loc.on) { loc.on = true; if (kind() === 'memory') glow(loc); } }
    if ((loc.n || 0) !== (loc.out || 0) && (now() - sentAt > 600 || e > s - .3) || e > s && !loc.sent) { sentAt = now(); loc.out = loc.n || 0; if (e > s) loc.sent = 1; answer(loc.n || 0, true); } lanes(); }
  if (kind() === 'word' && G.phase === 'play' && !mine()) { const w = [...C.TOPICS[rd().t].w[rd().w][li()]], at = w.map((x, i) => i).filter(i => w[i] !== ' '), n = Math.min(at.length - 1, Math.floor(e / 45 * at.length * 1.05)), open = shuffle(at, rng(G.id + G.step + 'w')).slice(0, n); setT($('letters'), boxes(w, i => open.includes(i))); }
  if (kind() === 'say' && G.phase === 'play') { const r = rd(), by = r.by === me.pid, a = by ? {v: loc.n, i: loc.i} : ans(pl(r.by)), i = num(a?.i), sees = by || G.tm[me.pid] !== r.t; setT($('sayw'), e < 3 ? String(Math.ceil(3 - e)) : !sees ? '?' : SAY[r.ws[i]] ? esc(SAY[r.ws[i]][li()]) : T.done); setT($('sayn'), String(num(a?.v))); }
  if (kind() === 'tug' && G.phase === 'play') { const f = t => { const m = here().filter(p => G.tm[p.pid] === t); return m.length ? m.reduce((n, p) => n + (p.pid === me.pid ? loc.n || 0 : num(ans(p)?.v)), 0) / m.length : 0; }, k = $('knot'); if (k) k.style.left = Math.min(94, Math.max(6, 50 + (f(1) - f(0)) * 1.6)) + '%'; }
  if (['fast', 'tug'].includes(kind()) && G.phase === 'play') { const r = rd(), t = $('tap'), c = Math.ceil(3 - e), a = mine();
    if (e < 3) { if (c !== lastTick) { lastTick = c; SFX.tick(); } setT(t, `<small>${T.ready}</small>${c}`, 'tapper cold'); }
    else if (r.k === 'tap') { if (e < 3 + r.n) setT(t, T.tapBtn, 'tapper'); else { setT(t, T.done, 'tapper cold'); if (!loc.sent) { loc.sent = 1; answer(loc.n || 0, true); } } lanes(); }
    else if (r.k === 'stop') setT(t, a ? T.secs((num(a.v) / 1000).toFixed(2)) : e < 5 ? `${(e - 3).toFixed(1)}<small>${T.stopBtn}</small>` : `?<small>${T.stopBtn}</small>`, 'tapper' + (a ? ' cold' : ''));
    else if (a) setT(t, num(a.v) < 0 ? T.early : T.secs((num(a.v) / 1000).toFixed(3)), 'tapper cold');
    else if (e > 3 + num(r.n * 10) / 10) { if (!loc.green) { setT(t, T.now, 'tapper now'); loc.green = now(); note(1000, 0, .12); } } else setT(t, T.wait, 'tapper'); }
  if (kind() === 'doodle') { paint(); if (me.d && loc.dirty && now() - sentAt > 400) { loc.dirty = false; drawSend(true); } }
  // The host moves the game on. If the host's phone sleeps, the next player takes over.
  const late = host ? 0 : 5 + place() * 2; if (e > s + (G.phase === 'intro' || G.phase === 'reveal' ? 0 : .9) + late) return advance();
  if (host && e > .7 && !['intro', 'reveal'].includes(G.phase)) { const w = waiting(); if (w && w.length && w.every(ans)) advance(); else if (w && !w.length && e > 6) advance(); }
}, 60);

/* ---------- controls ---------- */
let invitedCode = '', invitedTok = ''; const readHash = () => { const m = location.hash.match(/^#play-([1-9]\d\d)(?:-([a-z0-9]{4,12}))?$/); if (m) { invitedCode = m[1]; invitedTok = m[2] || ''; } };
const named = why => { if ($('name')) { const v = $('name').value.trim(); me.name = v ? cleanName(v) : ''; } if (!me.name) { ask = why; viewKey = ''; render(); return false; } keep(); return true; };
const open = () => enter(); const accept = () => { joinC = [invitedCode, invitedTok]; if (named('join')) enter(...joinC); };
// Arabic keyboards type their own digits.
const digits = s => s.replace(/[٠-٩]/g, d => d.charCodeAt() - 1632).replace(/[۰-۹]/g, d => d.charCodeAt() - 1776).replace(/\D/g, '').slice(0, 3);
const pins = () => { const f = $('code'); if (f) [...f.parentNode.querySelectorAll('i')].forEach((n, i) => { n.textContent = f.value[i] || ''; n.className = i === Math.min(f.value.length, 2) ? 'at' : ''; }); };
// Pressing a game starts it. With too few players the room opens and says how many are needed.
const choose = g => { sel = g; if (here().length < MIN[g]) toast(T.needMore(T.g[g][0], MIN[g])); else launch(); };
const joinIt = () => { if (invitedCode) return accept(); const c = digits($('code')?.value || ''); if (!/^[1-9]\d\d$/.test(c)) { say(T.badCode); return $('code')?.focus(); } joinC = [c, '']; if (named('join')) enter(...joinC); };
const copy = (b, t) => navigator.clipboard.writeText(t).then(() => { const o = b.textContent; b.textContent = T.copied; setTimeout(() => { b.textContent = o; }, 1600); }, () => { b.textContent = code; });
const DO = {
  rename: () => { ask = 'name'; viewKey = ''; render(); $('askn').value = me.name; $('askn').select(); },
  noask: () => { ask = null; viewKey = ''; render(); }, next: () => host && advance(), again: () => { if (host) { sel = ORDER.includes(G.title) ? G.title : sel; here().length < MIN[sel] ? pub({phase: 'room', id: rid()}) : launch(); } }, room: () => host && pub({phase: 'room', id: rid(), list: [], step: 0, rd: {}, gain: {}}),
  send: () => navigator.share({title: T.title, text: T.msg(me.name, code), url: link()}).catch(() => {}), copy: b => copy(b, T.msg(me.name, code) + '\n' + link()),
  share: b => { const r = rank(G.gp), t = T.shareTxt(r.filter(x => x.s === r[0].s).map(x => x.p.name).join(T.and), T.g[G.title]?.[0] || T.title), u = location.origin + BASE; navigator.share ? navigator.share({text: t, url: u}).catch(() => {}) : copy(b, t + '\n' + u); },
  undo: () => { if (me.d) { me.d = {...me.d, s: me.d.s.slice(0, -1)}; known[me.pid] = {...me, here: true}; paint(); drawSend(true); } }, clear: () => { if (me.d) { me.d = {...me.d, s: []}; paint(); drawSend(true); } }
};
$('app').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  if (b.id === 'host') { if (named('host')) open(); return; } if (b.id === 'join') return joinIt();
  if (d.g) { SFX.pop(); if (mode === 'home') { if (!lobby) return toast(T.soon); if (invitedCode) return accept(); if (named(d.g)) { wantG = d.g; open(); } return; } if (host) choose(d.g); else { me.s = me.s === d.g ? '' : d.g; known[me.pid] = {...me, here: true}; send({s: me.s || null}); SFX.pop(); changed(); } return; }
  if (d.len) { len = +d.len; return render(); } if (d.ink) { loc.ink = +d.ink; return render(); } if (d.do) return DO[d.do](b);
  if (d.say) { if (!running() || loc.off > now() || !SAY[rd().ws[loc.i || 0]]) return; loc.off = now() + 250; loc.i = (loc.i || 0) + 1; if (d.say === '1') { loc.n = (loc.n || 0) + 1; tune(659, 880); buzz(20); } else note(300, 0, .1); return answer(loc.n || 0, true, {i: loc.i}); }
  if (d.cell) { if (!e.detail) hitCell(+d.cell, b); return; }
  if ('tap' in d) { if (!e.detail) tapped(); return; } if (d.v) return answer(d.v); if (d.n) return answer(+d.n); });
$('app').addEventListener('submit', e => { e.preventDefault();
  if (e.target.id === 'askf') { const v = $('askn').value.trim(), why = ask; if (!v) return $('askn').focus(); me.name = cleanName(v); keep(); ask = null; if ($('name')) $('name').value = me.name; viewKey = ''; render(); if (why === 'name') return; if (why === 'join') enter(...joinC); else { if (why !== 'host') wantG = why; open(); } return; }
  if (e.target.id === 'wordf') { const f = $('wguess'), t = f.value.trim(); if (!t || mine()) return; if (C.TOPICS[rd().t].w[rd().w].some(x => normal(x) === normal(t))) { SFX.good(); return answer(1); } f.value = ''; $('wno').hidden = false; f.classList.remove('nope'); f.getBoundingClientRect(); f.classList.add('nope'); note(180, 0, .15); buzz(40); return; }
  const t = $('lie').value.trim().slice(0, 40); if (!t) return; if (C.FIB[rd().q].some(l => normal(l[1]) === normal(t))) { $('lieno').hidden = false; return; } answer(t); });
$('app').addEventListener('input', e => { if (e.target.id === 'name') { me.name = e.target.value.trim(); keep(); } if (e.target.id === 'code') { const v = e.target.value = digits(e.target.value); pins(); if (v.length === 3) joinIt(); } });
$('app').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'code') joinIt(); if (e.key === 'Enter' && e.target.id === 'name') $(invitedCode ? 'join' : 'host')?.click(); if (e.key === 'Escape' && ask) DO.noask(); });
$('app').addEventListener('pointerdown', e => { if (e.target.closest('[data-tap]')) { e.preventDefault(); return tapped(); }
  const cell = e.target.closest('[data-cell]'); if (cell) { e.preventDefault(); return hitCell(+cell.dataset.cell, cell); }
  if (e.target.id === 'grid' && kind() === 'match') { e.preventDefault(); const i = cellAt(e); if (i >= 0 && running() && !loc.busy) { $('grid').setPointerCapture?.(e.pointerId); loc.p = {i, x: e.clientX, y: e.clientY}; } return; }
  if (e.target.id !== 'pad' || !G || rd().by !== me.pid || G.phase !== 'play') return; e.preventDefault(); e.target.setPointerCapture(e.pointerId); const k = G.id + '.' + G.step; if (me.d?.k !== k) me.d = {k, s: []}; const p = penAt(e); if (me.d.s.join('').length > 9000 || me.d.s.length > 400) return; loc.pen = p; me.d = {k, s: [...me.d.s, (loc.ink || 0) + enc(...p)]}; loc.dirty = true; paint(); });
$('app').addEventListener('pointermove', e => { if (loc.p) { const p = loc.p, dx = e.clientX - p.x, dy = e.clientY - p.y, z = $('grid').clientWidth / MW * .4; if (Math.max(Math.abs(dx), Math.abs(dy)) > z) { loc.p = null; const j = Math.abs(dx) > Math.abs(dy) ? p.i + Math.sign(dx) : p.i + Math.sign(dy) * MW; if (j < MW * MH && near(p.i, j)) swap(p.i, j); } return; } if (!loc.pen || e.target.id !== 'pad') return; for (const c of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const p = penAt(c); if (Math.hypot(p[0] - loc.pen[0], p[1] - loc.pen[1]) < 6) continue; const s = me.d.s; if (s.reduce((n, x) => n + x.length, 0) > 9000) break; loc.pen = p; s[s.length - 1] += enc(...p); loc.dirty = true; } paint(); });
for (const n of ['pointerup', 'pointercancel']) $('app').addEventListener(n, () => { loc.pen = null; if (loc.p) { const i = loc.p.i; loc.p = null; if (n === 'pointercancel') return; if (loc.pick != null && near(loc.pick, i)) swap(loc.pick, i); else { loc.pick = loc.pick === i ? null : i; settle(loc); note(500, 0, .06); } } });
$('react').innerHTML = `<div hidden>${EMO.map((x, i) => `<button data-e="${i}" aria-label="${x}">${x}</button>`).join('')}</div><button data-open aria-expanded="false" aria-label="😂">😂</button>`;
let reactAt = 0; $('react').onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('open' in b.dataset) { const d = $('react').firstChild; d.hidden = !d.hidden; b.setAttribute('aria-expanded', !d.hidden); b.textContent = d.hidden ? '😂' : '×'; return; } if (now() - reactAt < 500) return; reactAt = now(); me.r = {e: +b.dataset.e, n: Date.now()}; seenR[me.pid] = me.r.n; bubble(me.pid, me.r.e); known[me.pid] = {...me, here: true}; send({r: me.r}); };
$('leave').onclick = () => quit(); $('chip').onclick = () => navigator.share ? DO.send() : navigator.clipboard.writeText(T.msg(me.name, code) + '\n' + link()).then(() => toast(T.copied), () => toast(link())); $('snd').onclick = () => { sound = !sound; store(LS, 'bb-sound', sound); render(); SFX.pop(); };
$('lang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; T = W[lang]; store(LS, 'fg-lang', lang); viewKey = ''; render(); };
addEventListener('keydown', e => { if (!G || e.metaKey || e.ctrlKey || e.altKey || e.target.tagName === 'INPUT') return; const i = 'abcd'.indexOf(e.key.toLowerCase()); if (i >= 0 && ['quick', 'duel'].includes(G.phase === 'play' && kind()) && G.phase === 'play') $('app').querySelectorAll('.ans button')[i]?.click(); });
addEventListener('hashchange', () => { readHash(); if (mode === 'home') say(''); }); addEventListener('resize', () => paint());
// Keep the screen on during a game, where the phone allows it.
let wake; const stayOn = () => { if (mode === 'net' && !document.hidden) navigator.wakeLock?.request('screen').then(w => { wake = w; }, () => {}); }; document.addEventListener('visibilitychange', stayOn); addEventListener('pointerup', () => { if (!wake || wake.released) stayOn(); });
readHash(); try { lobby = window.liveRooms?.() || null; } catch { lobby = null; } if (!lobby) notice = T.soon; render();
const s = store(SS, 'bb-s'); if (lobby && s && s.v === 4 && s.code && s.g?.rk && me.name && (!invitedCode || invitedCode === s.code && (!invitedTok || invitedTok === s.g.rk))) enter(s.code, s.g.rk, s);
}
