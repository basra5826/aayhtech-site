// Live rooms over Supabase Realtime broadcast. Nothing is written to a database:
// each open page sends its own state to the others in the same room.
window.liveRooms = () => {
  const cfg = window.FAMILY_GAME || {};
  if (!cfg.url || !cfg.key || !window.supabase) return null;
  const client = window.supabase.createClient(cfg.url, cfg.key, {auth: {persistSession: false, autoRefreshToken: false}});
  const id = Math.random().toString(36).slice(2, 12);
  const BEAT = 4000, GONE = 14000;

  const join = name => new Promise((resolve, reject) => {
    const ch = client.channel(name, {config: {broadcast: {self: false}}});
    let mine = {}, others = {}, handlers = [], up = false, queued = false, lastTick = Date.now();
    const peer = (p, d) => ({peer: p, sameTab: p === id, presence: d});
    const peers = () => [peer(id, mine), ...Object.entries(others).map(([p, o]) => peer(p, o.d))];
    const fire = () => handlers.forEach(h => h({peers: peers()}));
    const tell = () => {
      if (queued) return;
      queued = true;
      setTimeout(() => { queued = false; if (up) ch.send({type: 'broadcast', event: 's', payload: {p: id, d: mine}}); }, 40);
    };
    ch.on('broadcast', {event: 's'}, ({payload: m}) => {
      if (!m || typeof m.p !== 'string' || m.p === id || !m.d || typeof m.d !== 'object') return;
      const known = Object.hasOwn(others, m.p);
      if (!known && Object.keys(others).length >= 40) return;
      others[m.p] = {d: m.d, at: Date.now()};
      if (!known) tell();
      fire();
    });
    ch.on('broadcast', {event: 'bye'}, ({payload: m}) => { if (m && Object.hasOwn(others, m.p)) { delete others[m.p]; fire(); } });
    const tick = setInterval(() => {
      const now = Date.now();
      // After the phone sleeps, give everyone a fresh chance to be heard.
      if (now - lastTick > BEAT * 2) for (const k in others) others[k].at = now;
      lastTick = now;
      let lost = false;
      for (const k in others) if (now - others[k].at > GONE) { delete others[k]; lost = true; }
      if (lost) fire();
      tell();
    }, BEAT);
    const wake = () => { if (!document.hidden) tell(); };
    const bye = () => { if (up) ch.send({type: 'broadcast', event: 'bye', payload: {p: id}}); };
    document.addEventListener('visibilitychange', wake);
    addEventListener('pagehide', bye);
    const close = () => {
      bye(); handlers = []; clearInterval(tick);
      document.removeEventListener('visibilitychange', wake); removeEventListener('pagehide', bye);
      setTimeout(() => client.removeChannel(ch), 300);
    };
    const fail = setTimeout(() => { close(); reject(new Error('timeout')); }, 10000);
    ch.subscribe(status => {
      up = status === 'SUBSCRIBED';
      if (!up) return;
      clearTimeout(fail); tell();
      resolve({
        peers,
        presence: async patch => {
          mine = {...mine, ...patch};
          for (const k in mine) if (mine[k] === null) delete mine[k];
          mine = JSON.parse(JSON.stringify(mine));
          tell(); setTimeout(fire);
        },
        onPeers: h => { handlers.push(h); setTimeout(fire); },
        leave: async () => close()
      });
    });
  });
  return {join};
};
