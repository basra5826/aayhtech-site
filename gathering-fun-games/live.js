// Live rooms over Convex. Each open page keeps one row in its room (see family-game-server)
// and hears about everyone else's as they change. Rows go away when players leave.
window.liveRooms = () => {
  const cfg = window.FAMILY_GAME || {};
  if (!cfg.url || !window.convex) return null;
  const {ConvexClient, anyApi} = window.convex;
  const client = new ConvexClient(cfg.url), api = anyApi.rooms;
  const BEAT = 6000;
  const rand = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), b => (b % 36).toString(36)).join('');
  // The key stays in this tab, so a reload takes over its own old row. It is never shown to others.
  let key;
  try { key = sessionStorage.getItem('fg-key'); if (!key) sessionStorage.setItem('fg-key', key = rand()); } catch { key = key || rand(); }

  const late = p => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 10000))]);
  // The server picks a free 3-digit number. tok marks this party, so an old link never opens a newer one.
  const open = tok => late(client.mutation(api.open, {tok}));
  const join = async (code, tok) => {
    const room = 'family-' + code;
    if (!await late(client.query(api.has, tok ? {room, tok} : {room}))) throw new Error('none');
    return enter(room, tok);
  };
  const enter = (room, tok) => new Promise((resolve, reject) => {
    const id = rand(), who = {room, peer: id, key};
    let over = null;
    let mine = {}, others = [], handlers = [], queued = false, open = true, ready = false;
    const peer = (p, d) => ({peer: p, sameTab: p === id, presence: d});
    const peers = () => [peer(id, mine), ...others];
    const fire = () => handlers.forEach(h => h({peers: peers()}));
    const push = () => client.mutation(api.set, {...who, data: JSON.stringify(mine), ...(tok ? {tok} : {})}).then(ok => { if (ok === false && open) over?.(); });
    const tell = () => {
      if (queued) return;
      queued = true;
      setTimeout(() => { queued = false; if (open) push().catch(() => {}); }, 40);
    };
    const beat = () => client.mutation(api.beat, who).then(here => { if (!here) tell(); }).catch(() => {});
    const timer = setInterval(beat, BEAT);
    const wake = () => { if (!document.hidden) beat(); };
    const close = () => {
      if (!open) return;
      open = false; handlers = []; clearInterval(timer); clearTimeout(fail); stop();
      document.removeEventListener('visibilitychange', wake); removeEventListener('pagehide', bye);
      return client.mutation(api.leave, who).catch(() => {});
    };
    const bye = () => { client.mutation(api.leave, who).catch(() => {}); };
    const fail = setTimeout(() => { close(); reject(new Error('timeout')); }, 10000);
    const stop = client.onUpdate(api.list, {room}, rows => {
      others = rows.filter(r => r.peer !== id).flatMap(r => {
        try { const d = JSON.parse(r.data); return d && typeof d === 'object' ? [peer(r.peer, d)] : []; } catch { return []; }
      });
      if (ready) return fire();
      ready = true; clearTimeout(fail);
      resolve({
        peers,
        presence: async patch => {
          mine = {...mine, ...patch};
          for (const k in mine) if (mine[k] === null) delete mine[k];
          mine = JSON.parse(JSON.stringify(mine));
          tell(); setTimeout(fire);
        },
        onPeers: (h, end) => { handlers.push(h); over = end; setTimeout(fire); },
        party: t => { tok = t; },
        leave: async () => { await close(); }
      });
    }, () => { if (!ready) { close(); reject(new Error('unavailable')); } });
    document.addEventListener('visibilitychange', wake);
    addEventListener('pagehide', bye);
  });
  return {open, join};
};
