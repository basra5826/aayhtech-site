// Family Game. One player's page (the host) runs the game and shares its state G; every other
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
let lang = store(LS, 'fg-lang') || (/^ar/i.test(navigator.language || '') ? 'ar' : 'en');
if (!W[lang]) lang = 'en';
let T = W[lang];
const li = () => lang === 'ar' ? 1 : 0;
const and = a => a.map(esc).join(T.and);

/* ---------- birds ---------- */
const COL = ['#ef3e5b', '#1c86d1', '#8a4fd0', '#0f9b8e', '#f06a1d', '#e052ab', '#4a5bd4', '#8a5a34'], HATS = 6;
const hatArt = [
  c => ['M38 16q4-14 10-12q-2 6 0 12z', 'M34 18q-6-12 4-16q2 8 6 4q4-8 8 0q-2 6-4 12z', 'M40 14q2-10 8-8q-2 4-2 8z', 'M40 14q14-16 22-8q-10 2-12 12z'].map(d => `<path d="${d}" fill="${COL[c]}"/>`)[c % 4],
  () => '<path d="M28 20L46-14 62 17q-16-8-34 3z" fill="#fff"/><path d="M35 7l22-1M31 14l28-4" stroke="#e01e5a" stroke-width="4"/><circle cx="46" cy="-14" r="5" fill="#ffc72e"/>',
  () => '<path d="M16 28Q20 2 44 5q22 2 23 18l20 2q-6 8-26 4-24-6-45-1z" fill="#2b1538"/><path d="M44 5q8 8 9 20" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>',
  c => hatArt[0](c), 
  () => '<path d="M30 14L10 2v22zM30 14L50 2v22z" fill="#e01e5a"/><circle cx="30" cy="13" r="5" fill="#ffc72e"/>',
  () => '<path d="M14 40Q12 4 44 5q26 1 27 22" fill="none" stroke="#2b1538" stroke-width="6"/><rect x="8" y="32" width="15" height="22" rx="7" fill="#ffc72e" stroke="#2b1538" stroke-width="3"/>'
];
const bird = (c, o = {}) => { c = COL[c] ? c : 0; const h = o.crown && o.hat !== 3 ? -1 : o.hat || 0, f = COL[c], m = o.mood;
  const eye = o.hat === 3 ? '<path d="M38 27h40v5q-3 12-12 12-8 0-10-10-2-2-4 0-3 8-8 8-6-2-6-10z" fill="#2b1538"/><path d="M60 31l6 0" stroke="#fff" stroke-width="2.5"/>' : m === 'lock' ? '<path d="M50 35q7 6 14 0" fill="none" stroke="#2b1538" stroke-width="3.5" stroke-linecap="round"/>' : m === 'flip' ? '<path d="M52 29l10 10m0-10l-10 10" stroke="#2b1538" stroke-width="3.5" stroke-linecap="round"/>' : '<circle cx="57" cy="34" r="9" fill="#fff"/><circle cx="60" cy="34" r="4.5" fill="#2b1538"/>';
  return `<svg viewBox="0 0 84 92" aria-hidden="true" ${o.at || ''}>${h > 0 ? '' : hatArt[0](c)}<path d="M14 54L-2 74l22-4z" fill="${f}"/><path d="M34 78v11m14-11v11" stroke="#f79a0c" stroke-width="5" stroke-linecap="round"/><path d="M10 52C10 26 26 12 44 12s30 14 30 36-12 34-32 34S10 72 10 52z" fill="${f}"/><path d="M10 52c0 20 12 30 32 30 14 0 24-7 29-18-12 10-46 12-61-12z" fill="#000" opacity=".16"/><ellipse cx="50" cy="62" rx="17" ry="16" fill="#fff" opacity=".88"/><path d="${o.nose ? 'M71 35l44 6-44 8z' : 'M72 36l14 6-15 7z'}" fill="#ffb01f" stroke="#2b1538" stroke-width="1.5"/>${eye}<path d="${m === 'hop' ? 'M16 54Q2 30 6 14q22 12 26 38z' : 'M16 48q18-6 22 10-4 14-18 12-8-10-4-22z'}" fill="#000" opacity=".26"/>${h === -1 ? '<path d="M25 20l-4-24 14 11 9-17 9 17 14-11-3 22q-18-8-39 2z" fill="#ffd23c" stroke="#2b1538" stroke-width="2.5"/><circle cx="44" cy="8" r="3" fill="#e01e5a"/>' : h > 0 && h !== 3 ? hatArt[h](c) : h === 3 || o.hat === 3 ? '' : ''}</svg>`; };
const put = (c, x, y, s, o = {}) => bird(c, {...o, at: `x="${x}" y="${y}" width="${s}" height="${s * 1.095}" overflow="visible"`});
const wire = y => `<path d="M-20 ${y}H260" stroke="#2b1538" stroke-width="4"/>`;
const bg = {mix: '#ffc72e', quick: '#ff5c8a', who: '#9b7bff', rather: '#ff8a3d', odd: '#23c4a8', fib: '#ff7059', doodle: '#4db5ff', fast: '#c6e93a'};
const art = g => { const s = {
  mix: () => ['#ff5c8a', '#9b7bff', '#ff8a3d', '#23c4a8', '#4db5ff', '#c6e93a'].map((c, i) => `<path d="M100 66L${100 + 200 * Math.cos(i * 1.047)} ${66 + 200 * Math.sin(i * 1.047)} ${100 + 200 * Math.cos(i * 1.047 + .53)} ${66 + 200 * Math.sin(i * 1.047 + .53)}z" fill="${c}"/>`).join('') + wire(104) + put(4, 18, 53, 46, {hat: 1}) + put(6, 74, 45, 54, {hat: 3}) + put(5, 138, 53, 46, {hat: 5}),
  quick: () => '<path d="M150-6L104 58h26l-20 58 70-76h-30l34-46z" fill="#ffd23c" stroke="#2b1538" stroke-width="4"/>' + wire(108) + put(1, 24, 36, 66),
  who: () => wire(108) + put(4, 8, 66, 38, {mood: 'lock'}) + put(3, 76, 47, 56, {crown: 1}) + put(5, 154, 66, 38, {mood: 'lock'}) + '<path d="M50 40l20 14M150 40l-20 14" stroke="#fff" stroke-width="7" stroke-linecap="round"/>',
  rather: () => '<path d="M112-10H220V140H88z" fill="#4db5ff"/><path d="M112-10L88 140" stroke="#2b1538" stroke-width="4"/>' + wire(108) + put(0, 22, 49, 54) + `<g transform="translate(200 0) scale(-1 1)">${put(6, 22, 49, 54, {hat: 2})}</g>`,
  odd: () => wire(108) + put(3, 4, 60, 44) + put(3, 54, 60, 44) + put(3, 152, 60, 44) + put(0, 102, 60, 44, {hat: 3}),
  fib: () => wire(108) + put(2, 26, 34, 68, {nose: 1}) + '<path d="M136 14h52q8 0 8 8v22q0 8-8 8h-30l-14 14v-14h-8q-8 0-8-8V22q0-8 8-8z" fill="#fff" stroke="#2b1538" stroke-width="4"/><path d="M142 28h40M142 39h26" stroke="#2b1538" stroke-width="4" stroke-linecap="round"/>',
  doodle: () => '<path d="M96 84q10-60 34-26t26-8 30-18" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M96 84l-2 18 17-8 26-46-16-9z" fill="#ffd23c" stroke="#2b1538" stroke-width="4"/>' + wire(108) + put(5, 18, 45, 58, {hat: 4}),
  fast: () => '<path d="M-10 34H58M-10 58H40M-10 82H52" stroke="#fff" stroke-width="9" stroke-linecap="round"/>' + put(4, 74, 16, 78, {mood: 'hop', hat: 5}) + '<path d="M168 20l14-8M174 48h18M166 78l14 10" stroke="#2b1538" stroke-width="6" stroke-linecap="round"/>'};
  return `<svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="background:${bg[g]}">${s[g]()}</svg>`; };

/* ---------- sound, buzz, confetti ---------- */
let ac, sound = store(LS, 'bb-sound') ?? true;
const note = (f, at = 0, len = .18, type = 'triangle', vol = .15) => { if (!sound) return; try { ac ??= new AudioContext(); if (ac.state !== 'running') ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .02); } catch {} };
const tune = (...f) => f.forEach((x, i) => note(x, i * .1));
const SFX = {go: () => tune(392, 523, 659), pick: () => note(560, 0, .1), good: () => tune(659, 784, 1047), bad: () => tune(247, 185), tick: () => note(900, 0, .06, 'square', .05), win: () => tune(523, 659, 784, 1047, 784, 1047, 1319), pop: () => note(700, 0, .08, 'sine')};
const buzz = p => { try { navigator.vibrate?.(p); } catch {} };
const calm = matchMedia('(prefers-reduced-motion:reduce)');
let bits = [], fxOn = false;
const confetti = (n = 90) => { if (calm.matches) return; const cv = $('fx'); cv.width = innerWidth; cv.height = innerHeight; const cols = [...COL, '#ffd23c', '#c6e93a'];
  for (let i = 0; i < n; i++) bits.push({x: innerWidth * (.5 + (Math.random() - .5) * .5), y: innerHeight * .38, vx: (Math.random() - .5) * 15, vy: -Math.random() * 15 - 4, r: Math.random() * 7, w: 7 + Math.random() * 8, c: cols[rnd(cols.length)]});
  if (!fxOn) { fxOn = true; requestAnimationFrame(fall); } };
const fall = () => { const cv = $('fx'), x = cv.getContext('2d'); x.clearRect(0, 0, cv.width, cv.height); bits = bits.filter(b => b.y < cv.height + 30);
  for (const b of bits) { b.x += b.vx; b.y += b.vy; b.vy += .45; b.vx *= .985; b.r += .15; x.save(); x.translate(b.x, b.y); x.rotate(b.r); x.fillStyle = b.c; x.fillRect(-b.w / 2, -b.w / 4, b.w, b.w / 2); x.restore(); }
  if (bits.length) requestAnimationFrame(fall); else fxOn = false; };

/* ---------- state ---------- */
let mode = 'home', G = null, R = null, lobby = null, code = '', host = false, players = [], known = {}, t0 = 0, phaseKey = '', viewKey = '', wireKey = '', claimAt = 0, lookAt = 0, busy = false, notice = '', loc = {}, sentAt = 0, seenR = {}, lastTick = -1;
let sel = 'mix', len = 1;
let me = {pid: rid(), name: '', c: rnd(8), h: 0, a: null, d: null, s: '', r: null};
const pref = store(LS, 'bb-me'); if (pref && typeof pref === 'object') { me.name = pref.name ? cleanName(pref.name) : ''; me.c = COL[pref.c] ? pref.c : 0; me.h = Number.isInteger(pref.h) && pref.h < HATS && pref.h >= 0 ? pref.h : 0; }
const keep = () => store(LS, 'bb-me', {name: me.name, c: me.c, h: me.h});
const STAGES = {quick: ['play'], who: ['play'], rather: ['play'], odd: ['card', 'talk', 'vote', 'guess'], fib: ['write', 'vote'], doodle: ['play'], fast: ['play']};
const MIN = {mix: 1, quick: 1, who: 3, rather: 2, odd: 3, fib: 2, doodle: 2, fast: 1};
const ORDER = ['mix', 'odd', 'fib', 'who', 'doodle', 'fast', 'quick', 'rather'];
const fresh = () => ({v: 2, id: rid(), rev: 1, phase: 'room', list: [], step: 0, rd: {}, gp: {}, gain: {}, pts: {}, ros: [], dr: {}, title: ''});
const isObj = o => o && typeof o === 'object' && !Array.isArray(o);
const okGame = g => isObj(g) && g.v === 2 && typeof g.id === 'string' && Number.isFinite(g.rev) && Array.isArray(g.list) && g.list.length <= 30 && g.list.every(x => Object.hasOwn(STAGES, x)) && ['rd', 'gp', 'gain', 'pts', 'dr'].every(k => isObj(g[k])) && Array.isArray(g.ros) && g.ros.length <= 24 && g.ros.every(p => Array.isArray(p) && typeof p[0] === 'string')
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
const save = () => mode === 'net' && store(SS, 'bb-s', {code, pid: me.pid, g: G, a: me.a, v: 2});

/* ---------- live room ---------- */
const send = p => R?.presence(p).catch(() => {});
const pub = ch => { G = {...G, ...ch, rev: G.rev + 1}; host = true; send({g: G}); changed(); };
const sync = () => { if (!R) return; const ps = R.peers(); let best = null, bp = null; const seen = {};
  for (const p of ps) { const d = p.presence;
    if (typeof d.pid === 'string') { const pid = d.pid.slice(0, 12); seen[pid] = {pid, name: cleanName(d.name), c: COL[d.c] ? d.c : 0, h: Number.isInteger(d.h) ? d.h : 0, a: d.a, d: d.d, s: d.s, r: d.r, here: true}; }
    const g = p.sameTab && host ? G : d.g; if (okGame(g) && (!best || g.rev > best.rev || g.rev === best.rev && p.peer < bp.peer)) { best = g; bp = p; } }
  for (const k in known) known[k].here = false; Object.assign(known, seen); known[me.pid] = {...me, here: true};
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
const enter = async (c, g, saved) => { if (busy || !lobby) return; busy = true; notice = '';
  try { const r = await lobby.join('family-' + c.toLowerCase()); R = r; code = c; mode = 'net'; known = {}; seenR = {}; G = null; host = false; claimAt = 0; phaseKey = ''; lookAt = Date.now() + 6000;
    me.a = saved?.a || null; me.d = null; me.s = ''; me.r = null; if (saved) me.pid = saved.pid; known[me.pid] = {...me, here: true};
    await r.presence({pid: me.pid, name: me.name, c: me.c, h: me.h, a: me.a, g: g || null});
    if (g) { G = g; host = true; lookAt = 0; } else if (saved && okGame(saved.g)) { G = saved.g; lookAt = 0; claimAt = Date.now() + 4000; }
    r.onPeers(sync, () => quit(T.ended(code))); try { history.replaceState(null, '', '#play-' + c.toLowerCase()); } catch {}
    sync(); } catch { mode = 'home'; R = null; notice = T.noNet; }
  busy = false; viewKey = ''; render(); };
const quit = m => { const r = R; R = null; r?.leave().catch(() => {}); mode = 'home'; G = null; host = false; players = []; known = {}; phaseKey = ''; me.pid = rid(); store(SS, 'bb-s', null); try { history.replaceState(null, '', location.pathname); } catch {} say(m); };

/* ---------- running a game (host) ---------- */
const pick = (name, n) => { const k = 'fg-used', all = store(LS, k) || {}, used = Array.isArray(all[name]) ? all[name] : []; let free = range(n).filter(i => !used.includes(i)); if (!free.length) free = range(n); const i = free[rnd(free.length)]; all[name] = [i, ...used].slice(0, Math.floor(n * .75)); store(LS, k, all); return i; };
const COUNT = {quick: [5, 8, 12], who: [4, 6, 10], rather: [4, 6, 10], odd: [1, 2, 4], fib: [2, 4, 6], fast: [3, 5, 9], mix: [5, 8, 12]};
const make = (g, st) => { const ids = here().map(p => p.pid), dr = {...st.dr}; let r;
  if (g === 'quick') r = {q: pick('quick', C.TRIVIA.length)};
  if (g === 'who') r = {q: pick('who', C.WHO.length)};
  if (g === 'rather') r = {q: pick('rather', C.RATHER.length)};
  if (g === 'odd') { const t = pick('topic', C.TOPICS.length), w = pick('odd' + t, C.TOPICS[t].w.length), c = ids.filter(p => p !== st.last), odd = c[rnd(c.length)]; r = {t, w, odd, o: shuffle([w, ...shuffle(range(C.TOPICS[t].w.length).filter(i => i !== w)).slice(0, 5)]), ask: shuffle(ids).slice(0, 8)}; st.last = odd; }
  if (g === 'fib') r = {q: pick('fib', C.FIB.length), l: li()};
  if (g === 'doodle') { const by = shuffle(ids).sort((a, b) => num(dr[a]) - num(dr[b]))[0], w = pick('draw', C.DRAW.length); dr[by] = num(dr[by]) + 1; r = {w, by, o: shuffle([w, ...shuffle(range(C.DRAW.length).filter(i => i !== w)).slice(0, 5)])}; }
  if (g === 'fast') { const k = ['tap', 'stop', 'react'][num(st.fk) % 3]; st.fk = num(st.fk) + 1; r = {k, n: k === 'stop' ? 4 + rnd(4) : k === 'react' ? 2 + Math.round(Math.random() * 40) / 10 : 8}; }
  st.dr = dr; return r; };
const launch = () => { const n = here().length; if (n < MIN[sel]) return; let list;
  if (sel === 'mix') { const ok = shuffle(Object.keys(STAGES).filter(g => MIN[g] <= n)); list = []; const cap = {odd: 1, fib: 2}, c = {}; while (list.length < COUNT.mix[len]) for (const g of ok) { if (list.length >= COUNT.mix[len] || cap[g] && num(c[g]) >= cap[g]) continue; c[g] = num(c[g]) + 1; list.push(g); } }
  else list = Array(sel === 'doodle' ? Math.min(12, Math.max(2, [Math.ceil(n / 2), n, n * 2][len])) : COUNT[sel][len]).fill(sel);
  const st = {dr: {}, last: G.last, fk: rnd(3)}, r = make(list[0], st);
  pub({id: rid(), title: sel, list, step: 0, rd: r, gp: Object.fromEntries(here().map(p => [p.pid, 0])), gain: {}, ros: roster(), phase: 'intro', ...st}); };
const nextStep = () => { const s = G.step + 1; if (s >= G.list.length) return pub({phase: 'end', ros: roster()});
  if (here().length < MIN[G.list[s]]) return pub({phase: 'end', ros: roster()});
  const st = {dr: G.dr, last: G.last, fk: G.fk}, r = make(G.list[s], st); pub({step: s, rd: r, gain: {}, ros: roster(), phase: G.list[s] === G.list[s - 1] ? STAGES[G.list[s]][0] : 'intro', ...st}); };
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
  if (g === 'fast') { const list = Object.entries(v).map(([p, x]) => [p, num(x)]).filter(([, x]) => r.k === 'tap' ? x > 0 : x >= 0).map(([p, x]) => [p, r.k === 'tap' ? Math.min(140, x) : x]).sort((a, b) => r.k === 'tap' ? b[1] - a[1] : r.k === 'stop' ? Math.abs(a[1] - r.n * 1000) - Math.abs(b[1] - r.n * 1000) : a[1] - b[1]); list.forEach(([p, x]) => gain[p] = [1000, 800, 650, 500, 400, 300][list.findIndex(y => y[1] === x)] || 200); return reveal(gain, {v, rk: list.map(x => x[0])}); } };
const SEC = () => { const g = kind(), r = rd(), f = G.phase; if (f === 'intro') return 5; if (f === 'reveal') return {quick: 7, who: 14, rather: 9, odd: 15, fib: 15, doodle: 9, fast: 8}[g];
  return {quick: 15, who: 20, rather: 15, 'odd.card': 25, 'odd.talk': Math.max(60, 20 * (r.ask?.length || 3)), 'odd.vote': 30, 'odd.guess': 20, 'fib.write': 50, 'fib.vote': 30, doodle: 50, fast: r.k === 'tap' ? 3 + r.n : r.k === 'stop' ? r.n + 8 : num(r.n) + 7}[g === 'odd' || g === 'fib' ? g + '.' + f : g] || 15; };
const waiting = () => { const h = here(), g = kind(); if (g === 'fast' && rd().k === 'tap') return null; if (g === 'odd' && G.phase === 'guess') return h.filter(p => p.pid === rd().odd); if (g === 'doodle') return h.filter(p => p.pid !== rd().by); return h; };
const advance = () => { if (G.phase === 'intro') pub({phase: STAGES[kind()][0]}); else if (G.phase === 'reveal') nextStep(); else if (G.phase !== 'room' && G.phase !== 'end') close(); };

/* ---------- answering ---------- */
const answer = (v, quiet) => { if (!G || el() > SEC() + .5) return; if (mine() && !quiet) return; me.a = {k: key(), v, t: Math.round(el() * 1000)}; known[me.pid] = {...me, here: true}; send({a: me.a}); if (!quiet) { SFX.pick(); buzz(20); changed(); } };
const tapped = () => { const r = rd(), e = el(); if (kind() !== 'fast' || G.phase !== 'play') return;
  if (r.k === 'tap') { if (e < 3 || e > 3 + r.n) return; loc.n = (loc.n || 0) + 1; buzz(8); note(420 + loc.n * 9, 0, .05, 'sine', .08); if (now() - sentAt > 380) { sentAt = now(); answer(loc.n, true); } return; }
  if (mine()) return;
  if (r.k === 'stop') { if (e < 3) return; answer(Math.round((e - 3) * 1000)); }
  else { if (e < 3) return; answer(loc.green ? Math.round(now() - loc.green) : -1); if (!loc.green) SFX.bad(); } };

/* ---------- the drawing pad ---------- */
const A64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', INK = ['#2b1538', '#e01e5a', '#2058cf', '#0b8f4d', '#ff8a1f', '#ffffff'];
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
const av = pid => { const p = pl(pid); return `<em>${bird(p.c, {hat: p.h})}</em>`; };
const board = (by, plus) => { const r = rank(by), m = Math.max(1, r[0]?.s || 0); return `<div class="board">${r.map(x => { const g = plus && num(G.gain[x.p.pid]); return `<div class="st"><span>${1 + r.filter(y => y.s > x.s).length}</span><b>${esc(x.p.name)}</b><i style="background:${COL[x.p.c]};width:${Math.round(x.s / m * 100)}%"></i><span>${x.s}${g ? ` <u><bdi dir="ltr">+${g}</bdi></u>` : ''}</span></div>`; }).join('')}</div>`; };
const hostNext = () => host ? `<button class="go" data-do="next">${G.step + 1 < G.list.length ? T.next : T.results}</button>` : '';
const head = () => { const g = num(G.gain[me.pid]); return g > 0 ? `<bdi dir="ltr">${T.pts(g)}</bdi>` : ''; };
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
    if (f === 'card') return `<div class="card-in secret" style="display:grid;gap:12px">${me_ ? `${bird(me.c, {hat: 3})}<h2>${T.oddYou}</h2><p>${esc(T.oddYou2(topic))}</p>` : `<p><b>${T.oddIn}</b></p><p class="big">${esc(word)}</p><p>${T.oddIn2}</p>`}</div><button class="go" data-n="1" ${a ? 'disabled' : ''}>${a ? T.locked : T.gotIt}</button>`;
    if (f === 'talk') return `<h2>${T.talk}</h2><p class="pair" id="pair"></p><p>${esc(T.talkHint(topic))}</p>${me_ ? `<p><b>${T.oddYou}</b></p>` : `<p><b>${T.oddIn}: ${esc(word)}</b></p>`}<button class="go" data-n="1" ${a ? 'disabled' : ''}>${a ? T.waitVote : T.voteNow}</button>`;
    if (f === 'vote') return `<h2>${T.oddVote}</h2><div class="ans">${G.ros.filter(x => x[0] !== me.pid).map(x => voteBtn(x[0], a, false, [], null)).join('')}</div>${a ? locked() : ''}`;
    if (f === 'guess') return `<h2>${me_ ? T.oddGuessYou : esc(T.oddGuess(nm(r.odd)))}</h2><div class="ans tight">${r.o.map(o => `<button data-n="${o}" class="${a && a.v === o ? 'mine' : ''}" ${a || !me_ ? 'disabled' : ''}><span>${esc(t.w[o][li()])}</span></button>`).join('')}</div>`;
    return `<div class="say secret">${bird(pl(r.odd).c, {hat: 3})}<h2>${esc(T.oddWas(nm(r.odd)))}</h2><p>${r.caught ? T.caught : T.escaped} ${esc(T.word(word))}${r.got ? ' ' + T.stole : ''}</p></div>${head() ? `<h2>${head()}</h2>` : ''}`; },
  fib(rev) { const r = rd(), q = C.FIB[r.q][r.l] || C.FIB[r.q][0], a = mine(), f = G.phase, d = r.l ? 'rtl' : 'ltr', line = esc(q[0]).replace('___', '<u>&nbsp;&nbsp;&nbsp;&nbsp;?&nbsp;&nbsp;&nbsp;&nbsp;</u>');
    if (f === 'write') return `<h2 dir="${d}">${line}</h2><p>${T.fibWrite}. ${T.fibHint}</p>${a ? `<div class="say"><p dir="auto">${esc(a.v)}</p></div>${locked()}` : `<form id="lief" style="display:grid;gap:12px"><input id="lie" maxlength="40" autocomplete="off" dir="auto" aria-label="${T.fibPh}" placeholder="${T.fibPh}"><p id="lieno" role="alert" hidden><b>${T.fibTrue}</b></p><button class="go">${T.fibSend}</button></form>`}`;
    const pickd = rev ? r.v?.[me.pid] : a?.v;
    return `<h2 dir="${d}">${line}</h2>${rev ? '' : `<p><b>${T.fibVote}</b></p>`}<div class="ans">${r.o.map((o, i) => { const own = o[0].includes(me.pid), n = count(r.v, i); return `<button data-n="${i}" class="${pickd === i ? 'mine ' : ''}${rev && o[2] ? 'right' : ''}" ${a || rev || own ? 'disabled' : ''}><span dir="auto">${esc(o[1])}</span><small>${rev ? (o[2] ? T.truth : o[0].length ? esc(T.liarOf(o[0].map(nm).join(T.and))) : T.computer) + (n && !o[2] ? '<br>' + T.fooled(n) : n ? '<br>' + T.votes(n) : '') : own ? T.fibYours : ''}</small></button>`; }).join('')}</div>${rev ? `<h2>${r.o[pickd]?.[2] ? T.right : pickd === undefined ? T.noAns : T.wrong} ${head()}</h2>` : a ? locked() : ''}`; },
  doodle(rev) { const r = rd(), mineTurn = r.by === me.pid, a = rev ? {v: r.v?.[me.pid]} : mine(), w = C.DRAW[r.w][li()];
    const pad = `<div class="pad" ${mineTurn && !rev ? '' : 'style="width:min(100%,34vh)"'}><canvas id="pad" width="10" height="10" role="img" aria-label="${esc(T.guess(nm(r.by)))}"></canvas></div>`;
    if (mineTurn && !rev) return `<h2>${T.draw}: ${esc(w)}</h2>${pad}<div class="inks">${INK.map((c, i) => `<button data-ink="${i}" aria-label="${i + 1}" aria-pressed="${(loc.ink || 0) === i}" style="background:${c}"></button>`).join('')}<button data-do="undo">${T.undo}</button><button data-do="clear">${T.clear}</button></div><p>${T.drawHint}</p>`;
    return `<h2>${rev ? esc(T.itWas(w)) : esc(T.guess(nm(r.by)))}</h2>${pad}${rev && mineTurn ? '' : `<div class="ans three">${r.o.map(o => `<button data-n="${o}" class="${a && a.v === o ? 'mine ' : ''}${rev && o === r.w ? 'right' : ''}" ${a && !rev || rev ? 'disabled' : ''}><span>${esc(C.DRAW[o][li()])}</span></button>`).join('')}</div>`}${rev ? `<h2>${head() ? (mineTurn ? '' : T.right + ' ') + head() : T.wrong}</h2>` : a ? locked() : ''}`; },
  fast(rev) { const r = rd(), t = T.fast[r.k];
    if (!rev) return `<h2>${t[0]}</h2><p>${t[1]}${r.k === 'stop' ? ` <b>${T.secs(r.n + '.00')}</b>` : ''}</p><button class="tapper cold" id="tap" data-tap></button>${r.k === 'tap' ? `<div class="board">${here().map(p => `<div class="lane"><b>${esc(p.name)}</b><div><i data-lane="${esc(p.pid)}" style="background:${COL[p.c]};width:2%"></i></div><span data-cnt="${esc(p.pid)}">0</span></div>`).join('')}</div>` : ''}`;
    const show = x => r.k === 'tap' ? T.taps(x) : x < 0 ? T.early : T.secs((x / 1000).toFixed(r.k === 'react' ? 3 : 2)), rk = r.rk || [], rest = players.map(p => p.pid).filter(p => !rk.includes(p) && r.v?.[p] !== undefined);
    return `${rk[0] ? `<div class="say secret">${bird(pl(rk[0]).c, {hat: pl(rk[0]).h, mood: 'hop'})}<h2>${T.best(and(rk.filter(p => r.v[p] === r.v[rk[0]]).map(nm)))}</h2></div>` : `<h2>${T.nobody}</h2>`}<div class="board">${[...rk, ...rest].map((p, i) => `<div class="meta"><span>${i < rk.length ? 1 + rk.findIndex(q => r.v[q] === r.v[p]) : ''} ${esc(nm(p))}</span><span>${show(num(r.v[p]))}</span></div>`).join('')}</div>${head() ? `<h2>${head()}</h2>` : ''}`; }
};
const VIEW = {
  home() { const w = invitedCode && !notice ? T.invited(invitedCode) : notice;
    return `<section class="hero"><h1>${T.title}</h1><p>${T.tag}</p></section>${w ? `<p class="msg" role="status">${esc(w)}</p>` : ''}
    <section class="card"><div><label for="name">${T.name}</label><input id="name" maxlength="14" autocomplete="off" placeholder="${T.ph}" value="${esc(me.name)}"></div></section>
    <section class="two">${(x => invitedCode ? x.reverse() : x)([`<div class="card"><button id="host" ${invitedCode ? '' : 'class="go"'} ${lobby ? '' : 'disabled'}>${T.host}</button></div>`, `<div class="card"><label for="code" style="margin:0">${T.or}</label><div class="joinrow"><input id="code" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="${T.code}" value="${esc(invitedCode)}"><button id="join" ${invitedCode ? 'class="go" style="width:auto"' : ''} ${lobby ? '' : 'disabled'}>${T.join}</button></div></div>`]).join('')}</section>
    <section class="card"><div><span class="lab">${T.bird}</span><div class="picks" id="picks">${COL.map((_, c) => `<button data-c="${c}" aria-label="${T.bird} ${c + 1}" aria-pressed="${c === me.c}">${bird(c, {hat: me.h})}</button>`).join('')}</div></div><div><span class="lab">${T.hat}</span><div class="picks six" id="hats">${range(HATS).map(h => `<button data-h="${h}" aria-label="${T.hat} ${h + 1}" aria-pressed="${h === me.h}">${bird(me.c, {hat: h})}</button>`).join('')}</div></div></section>
    <section class="games seven" aria-label="${T.pickHost}">${ORDER.slice(1).map(g => `<div class="tile ${g}" style="border:3px solid var(--ink);box-shadow:0 4px 0 var(--ink)">${art(g)}<div><h3>${T.g[g][0]}</h3><p>${T.g[g][1]}</p></div></div>`).join('')}</section><p class="foot">${T.free}</p>`; },
  room() { const n = here().length, h = Object.values(known).find(p => p.pid === G.hp), pts = Object.keys(G.pts).length;
    return `<section class="card room"><div class="qr">${qr()}</div><div><b>${T.code}</b><div class="codebig">${esc(code)}</div><p>${T.scan}</p></div><div class="row">${navigator.share ? `<button data-do="send" style="background:var(--pink);color:#fff">${T.send}</button>` : ''}<button data-do="copy">${T.copy}</button></div></section>
    ${pts ? `<section class="card"><h2>${T.night}</h2>${board(G.pts)}</section>` : ''}
    <div><h2>${host ? T.pickHost : T.pickGuest}</h2>${host ? '' : `<p>${T.guestHint}</p>`}</div>
    <section class="games">${ORDER.map(g => { const on = host ? sel === g : me.s === g; return `<button class="tile ${g}" data-g="${g}" aria-pressed="${on}">${art(g)}<span class="want">${here().filter(p => p.s === g).slice(0, 5).map(p => bird(p.c, {hat: p.h})).join('')}</span><div><h3>${T.g[g][0]}</h3><p>${T.g[g][1]}</p>${MIN[g] > 1 ? `<small>${T.min(MIN[g])}</small>` : ''}</div></button>`; }).join('')}</section>
    ${host ? `<div class="bar"><div class="seg">${[T.short, T.mid, T.long].map((x, i) => `<button data-len="${i}" aria-pressed="${len === i}">${x}</button>`).join('')}</div><button class="go" data-do="start" ${n < MIN[sel] ? 'disabled' : ''}>${n < MIN[sel] ? T.need(MIN[sel]) : `${T.start}: ${T.g[sel][0]}`}</button></div>` : `<p class="msg">${esc(T.waitHost(h ? iso(h.name) : '…'))}</p>`}`; },
  intro() { const g = kind(); return `<section class="card intro">${art(g)}<h1 style="font-size:clamp(40px,11vw,64px)">${T.g[g][0]}</h1><p style="font-size:20px;font-weight:700">${T.g[g][1]}</p>${host ? `<button class="go" data-do="next">${T.go}</button>` : `<p>${T.watching}</p>`}</section>`; },
  play() { return `<section class="card">${meta()}${bar()}${PLAY[kind()](false)}</section>`; },
  reveal() { return `<section class="card">${meta()}${PLAY[kind()](true)}${board(G.gp, true)}${hostNext()}</section>`; },
  end() { const r = rank(G.gp), best = r[0]?.s || 0, w = r.filter(x => x.s === best), names = and(w.map(x => iso(x.p.name))), last = r.filter(x => x.p.here).at(-1);
    const pod = [1, 0, 2].map(i => r[i] ? `<div style="${i === 0 ? '' : ''}">${bird(r[i].p.c, {hat: r[i].p.h, crown: i === 0, mood: i === 0 ? 'hop' : ''})}<p style="--h:${[104, 76, 54][i]}px;--k:${['#ffd23c', '#d9d3e6', '#ffb27a'][i]}">${1 + r.filter(y => y.s > r[i].s).length}</p><b>${esc(r[i].p.name)}</b></div>` : '<div></div>').join('');
    return `<section class="card"><h1 style="font-size:clamp(36px,10vw,60px);text-align:center">${r.length === 1 ? T.soloEnd(best) : w.length > 1 ? T.winTie(names) : T.win(names)}</h1><div class="pod">${pod}</div>${board(G.gp)}${r.length > 1 && last && last.s < best ? `<div class="say"><h2>${esc(T.forfeit(iso(last.p.name)))}</h2><p>${esc(C.FORFEIT[Math.floor(rng(G.id + 'f')() * C.FORFEIT.length)][li()][0])}</p></div>` : ''}${host ? `<div class="row"><button class="go" data-do="again">${T.again}</button><button data-do="room">${T.pick}</button></div>` : `<p><b>${T.hostPicks}</b></p>`}<button data-do="share">${T.share}</button></section>`; }
};
let qrFor = '', qrSvg = '';
const link = () => location.origin + '/family-game#play-' + code.toLowerCase();
const qr = () => { if (qrFor !== code) { try { const q = qrcode(0, 'M'); q.addData(link()); q.make(); qrSvg = q.createSvgTag({cellSize: 4, margin: 8, scalable: true}); qrFor = code; } catch { qrSvg = ''; } } return qrSvg; };
const drawWire = () => { let h; if (mode === 'home') h = [[0, 1], [1, 2], [2, 4], [4, 3], [5, 5]].map(([c, hat]) => `<div class="bird">${bird(c, {hat})}</div>`).join('');
  else { const lead = G ? Math.max(0, ...Object.values(G.pts).map(num)) : 0, live = G && !['room', 'intro', 'end'].includes(G.phase);
    h = players.map(p => { let m = ''; if (live) { if (G.phase === 'reveal') m = num(G.gain[p.pid]) > 0 ? 'hop' : 'flip'; else if (ans(p) && !(kind() === 'fast' && rd().k === 'tap')) m = 'lock'; }
      return `<div class="bird ${m} ${p.here ? '' : 'gone'}" data-pid="${esc(p.pid)}">${bird(p.c, {hat: p.h, mood: m, crown: lead > 0 && num(G.pts[p.pid]) === lead})}<b>${p.pid === me.pid ? T.you : esc(p.name)}</b>${G && G.phase !== 'room' ? num(G.gp[p.pid]) : ''}</div>`; }).join(''); }
  if (h !== wireKey) { wireKey = h; $('wire').innerHTML = h; } };
const EMO = ['😂', '🔥', '👏', '😱', '❤️'];
const bubble = (pid, e) => { const b = [...$('wire').children].find(x => x.dataset.pid === pid); if (!b || !EMO[e]) return; const s = document.createElement('span'); s.className = 'bub'; s.textContent = EMO[e]; b.append(s); SFX.pop(); setTimeout(() => s.remove(), 1800); };
const render = () => { const home = mode === 'home', live = !home && G && G.phase !== 'room';
  document.documentElement.lang = lang; document.documentElement.dir = T.dir; $('lang').textContent = T.other; $('lang').lang = lang === 'ar' ? 'en' : 'ar'; $('snd').textContent = sound ? T.on : T.off; $('leave').textContent = T.leave; $('leave').hidden = home; $('react').hidden = home || !G || host && G.phase === 'room' || live && kind() === 'doodle' && G.phase === 'play' && rd().by === me.pid;
  document.body.dataset.g = live && G.phase !== 'end' ? kind() : ''; $('scene').className = 'scene ' + (home ? 'home' : 'small'); drawWire();
  let h; try { h = home ? VIEW.home() : !G ? `<section class="card"><h2>${esc(T.finding(code))}</h2></section>` : (VIEW[G.phase] || VIEW.play)(); } catch (e) { console.error(e); h = `<section class="card"><p>${T.watching}</p></section>`; }
  if (h !== viewKey) { viewKey = h; const f = document.activeElement, id = f?.id, dat = f?.closest?.('#app') && Object.entries(f.dataset || {})[0], keepV = ['lie', 'name', 'code'].map(i => [i, $(i)?.value]);
    $('app').innerHTML = h; for (const [i, v] of keepV) if (v !== undefined && $(i) && (i !== 'code' || v)) $(i).value = v; const t = id && $(id) || dat && $('app').querySelector(`[data-${dat[0]}="${CSS.escape(dat[1])}"]`); t?.focus({preventScroll: true}); }
  paint(); };

/* ---------- the clock ---------- */
const setT = (n, t, c) => { if (n && n._t !== t) { n._t = t; n.innerHTML = t; } if (n && c !== undefined && n.className !== c) n.className = c; };
const lanes = () => { for (const p of here()) { const v = p.pid === me.pid ? loc.n || 0 : num(ans(p)?.v), i = document.querySelector(`[data-lane="${CSS.escape(p.pid)}"]`), c = document.querySelector(`[data-cnt="${CSS.escape(p.pid)}"]`); if (i) i.style.width = Math.min(100, 2 + v) + '%'; if (c) c.textContent = v; } };
setInterval(() => { const n = Date.now(); if (mode !== 'net') return;
  if (lookAt && n > lookAt && !G) return quit(T.noRoom(code));
  if (claimAt && n > claimAt && G) { claimAt = 0; pub({hp: me.pid}); }
  if (!G) return; if (host && G.hp !== me.pid) return pub({hp: me.pid}); if (G.phase === 'room' || G.phase === 'end') return;
  const e = el(), s = SEC(), b = $('bar'); if (b) b.style.transform = `scaleX(${Math.max(0, 1 - e / s)})`;
  if (b && s - e < 4 && s - e > 0 && !mine()) { $('tbar').classList.add('low'); const c = Math.ceil(s - e); if (c !== lastTick) { lastTick = c; SFX.tick(); } }
  if (kind() === 'odd' && G.phase === 'talk') { const a = rd().ask || [], i = Math.floor(e / 20) % (a.length || 1); setT($('pair'), esc(T.asks(nm(a[i]), nm(a[(i + 1) % a.length])))); }
  if (kind() === 'fast' && G.phase === 'play') { const r = rd(), t = $('tap'), c = Math.ceil(3 - e), a = mine();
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
let invitedCode = ''; const readHash = () => { const m = location.hash.match(/^#play-([a-z]{4})$/); if (m) invitedCode = m[1].toUpperCase(); };
const named = () => { const v = ($('name')?.value || '').trim(); me.name = v ? cleanName(v) : ''; if (!me.name) { say(T.needName); $('name')?.focus(); return false; } keep(); return true; };
const joinIt = () => { const c = ($('code')?.value || '').trim().toUpperCase(); if (!named()) return; if (/^[A-Z]{4}$/.test(c)) enter(c); else say(T.badCode); };
const copy = (b, t) => navigator.clipboard.writeText(t).then(() => { const o = b.textContent; b.textContent = T.copied; setTimeout(() => { b.textContent = o; }, 1600); }, () => { b.textContent = code; });
const DO = {
  start: () => host && launch(), next: () => host && advance(), again: () => { if (host) { sel = ORDER.includes(G.title) ? G.title : sel; here().length < MIN[sel] ? pub({phase: 'room', id: rid()}) : launch(); } }, room: () => host && pub({phase: 'room', id: rid(), list: [], step: 0, rd: {}, gain: {}}),
  send: () => navigator.share({title: T.title, text: T.msg(me.name, code), url: link()}).catch(() => {}), copy: b => copy(b, T.msg(me.name, code) + '\n' + link()),
  share: b => { const r = rank(G.gp), t = T.shareTxt(r.filter(x => x.s === r[0].s).map(x => x.p.name).join(T.and), T.g[G.title]?.[0] || T.title), u = location.origin + '/family-game'; navigator.share ? navigator.share({text: t, url: u}).catch(() => {}) : copy(b, t + '\n' + u); },
  undo: () => { if (me.d) { me.d = {...me.d, s: me.d.s.slice(0, -1)}; known[me.pid] = {...me, here: true}; paint(); drawSend(true); } }, clear: () => { if (me.d) { me.d = {...me.d, s: []}; paint(); drawSend(true); } }
};
$('app').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.c) { me.name = $('name').value.trim(); me.c = +d.c; keep(); SFX.pop(); return render(); } if (d.h) { me.name = $('name').value.trim(); me.h = +d.h; keep(); SFX.pop(); return render(); }
  if (b.id === 'host') { if (named()) enter(range(4).map(() => 'BCDFGHJKLMNPRSTVWXZ'[rnd(19)]).join(''), {...fresh(), hp: me.pid}); return; } if (b.id === 'join') return joinIt();
  if (d.g) { if (host) { sel = d.g; SFX.pop(); render(); } else { me.s = me.s === d.g ? '' : d.g; known[me.pid] = {...me, here: true}; send({s: me.s || null}); SFX.pop(); changed(); } return; }
  if (d.len) { len = +d.len; return render(); } if (d.ink) { loc.ink = +d.ink; return render(); } if (d.do) return DO[d.do](b);
  if ('tap' in d) { if (!e.detail) tapped(); return; } if (d.v) return answer(d.v); if (d.n) return answer(+d.n); });
$('app').addEventListener('submit', e => { e.preventDefault(); const t = $('lie').value.trim().slice(0, 40); if (!t) return; if (C.FIB[rd().q].some(l => normal(l[1]) === normal(t))) { $('lieno').hidden = false; return; } answer(t); });
$('app').addEventListener('input', e => { if (e.target.id === 'name') { me.name = e.target.value.trim(); keep(); } });
$('app').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'code') joinIt(); });
$('app').addEventListener('pointerdown', e => { if (e.target.closest('[data-tap]')) { e.preventDefault(); return tapped(); }
  if (e.target.id !== 'pad' || !G || rd().by !== me.pid || G.phase !== 'play') return; e.preventDefault(); e.target.setPointerCapture(e.pointerId); const k = G.id + '.' + G.step; if (me.d?.k !== k) me.d = {k, s: []}; const p = penAt(e); if (me.d.s.join('').length > 9000 || me.d.s.length > 400) return; loc.pen = p; me.d = {k, s: [...me.d.s, (loc.ink || 0) + enc(...p)]}; loc.dirty = true; paint(); });
$('app').addEventListener('pointermove', e => { if (!loc.pen || e.target.id !== 'pad') return; for (const c of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const p = penAt(c); if (Math.hypot(p[0] - loc.pen[0], p[1] - loc.pen[1]) < 6) continue; const s = me.d.s; if (s.reduce((n, x) => n + x.length, 0) > 9000) break; loc.pen = p; s[s.length - 1] += enc(...p); loc.dirty = true; } paint(); });
for (const n of ['pointerup', 'pointercancel']) $('app').addEventListener(n, () => { loc.pen = null; });
$('react').innerHTML = `<div hidden>${EMO.map((x, i) => `<button data-e="${i}" aria-label="${x}">${x}</button>`).join('')}</div><button data-open aria-expanded="false" aria-label="😂">😂</button>`;
let reactAt = 0; $('react').onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('open' in b.dataset) { const d = $('react').firstChild; d.hidden = !d.hidden; b.setAttribute('aria-expanded', !d.hidden); b.textContent = d.hidden ? '😂' : '×'; return; } if (now() - reactAt < 500) return; reactAt = now(); me.r = {e: +b.dataset.e, n: Date.now()}; seenR[me.pid] = me.r.n; bubble(me.pid, me.r.e); known[me.pid] = {...me, here: true}; send({r: me.r}); };
$('leave').onclick = () => quit(); $('snd').onclick = () => { sound = !sound; store(LS, 'bb-sound', sound); render(); SFX.pop(); };
$('lang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; T = W[lang]; store(LS, 'fg-lang', lang); viewKey = ''; render(); };
addEventListener('keydown', e => { if (!G || e.metaKey || e.ctrlKey || e.altKey || e.target.tagName === 'INPUT') return; const i = 'abcd'.indexOf(e.key.toLowerCase()); if (i >= 0 && kind?.() === 'quick' && G.phase === 'play') $('app').querySelectorAll('.ans button')[i]?.click(); });
addEventListener('hashchange', () => { readHash(); if (mode === 'home') say(''); }); addEventListener('resize', () => paint());
// Keep the screen on during a game, where the phone allows it.
let wake; const stayOn = () => { if (mode === 'net' && !document.hidden) navigator.wakeLock?.request('screen').then(w => { wake = w; }, () => {}); }; document.addEventListener('visibilitychange', stayOn); addEventListener('pointerup', () => { if (!wake || wake.released) stayOn(); });
readHash(); try { lobby = window.liveRooms?.() || null; } catch { lobby = null; } if (!lobby) notice = T.soon; render();
const s = store(SS, 'bb-s'); if (lobby && s && s.v === 2 && s.code && me.name && (!invitedCode || invitedCode === s.code)) enter(s.code, null, s);
}
