// discord.js (1.0.76): shows what you are playing on your Discord profile (Rich Presence). It talks to the Discord desktop app on the same computer through its local connection, so nothing is sent anywhere else and no login is needed. If Discord is not running, it quietly keeps trying in the background.
const net = require('net'), os = require('os'), path = require('path'), fs = require('fs');
let cfg = { id: '', image: 'logo' }, sock = null, ready = false, buf = Buffer.alloc(0), timer = null, want = null, lastSent = 0, sentKey = '', flushT = null, started = 0, stopped = false;
function frame(op, obj) {
  const j = Buffer.from(JSON.stringify(obj)), h = Buffer.alloc(8);
  h.writeInt32LE(op, 0); h.writeInt32LE(j.length, 4);
  return Buffer.concat([h, j]);
}
function paths() {
  const out = [];
  for (let i = 0; i < 10; i++) {
    if (process.platform === 'win32') out.push('\\\\?\\pipe\\discord-ipc-' + i);
    else {
      const bases = [process.env.XDG_RUNTIME_DIR, process.env.TMPDIR, process.env.TMP, process.env.TEMP, '/tmp'].filter(Boolean);
      for (const b of bases) for (const sub of ['', 'app/com.discordapp.Discord/', 'snap.discord/']) out.push(path.join(b, sub, 'discord-ipc-' + i));
    }
  }
  return out;
}
function tryPaths(list, done) {
  const next = () => {
    const p = list.shift();
    if (!p) return done(null);
    if (process.platform !== 'win32') { try { if (!fs.existsSync(p)) return next(); } catch (e) { return next(); } }
    const s = net.createConnection(p);
    let ok = false;
    s.once('connect', () => { ok = true; done(s); });
    s.once('error', () => { if (!ok) { try { s.destroy(); } catch (e) {} next(); } });
  };
  next();
}
function connect() {
  if (stopped || sock || !cfg.id) return;
  tryPaths(paths(), s => {
    if (!s) return;
    if (stopped) { try { s.destroy(); } catch (e) {} return; }
    sock = s; ready = false; buf = Buffer.alloc(0); sentKey = '';
    s.on('data', d => { buf = Buffer.concat([buf, d]); parse(); });
    const drop = () => { if (sock === s) { sock = null; ready = false; } };
    s.on('close', drop); s.on('error', drop);
    s.write(frame(0, { v: 1, client_id: String(cfg.id) }));
  });
}
function parse() {
  while (buf.length >= 8) {
    const op = buf.readInt32LE(0), len = buf.readInt32LE(4);
    if (len < 0 || len > 1 << 20) { try { sock && sock.destroy(); } catch (e) {} buf = Buffer.alloc(0); return; }
    if (buf.length < 8 + len) return;
    let msg = null;
    try { msg = JSON.parse(buf.slice(8, 8 + len).toString('utf8')); } catch (e) {}
    buf = buf.slice(8 + len);
    if (op === 3 && sock) { try { sock.write(frame(4, msg || {})); } catch (e) {} }
    else if (op === 2) { try { sock && sock.destroy(); } catch (e) {} }
    else if (msg && msg.evt === 'READY') { ready = true; sentKey = ''; flush(); }
  }
}
function activity(o) {
  const a = { details: String(o.d).slice(0, 120), assets: { large_image: cfg.image || 'logo', large_text: 'Realm of Myths' }, timestamps: { start: started } };
  if (o.s) a.state = String(o.s).slice(0, 120);
  if (cfg.smallImage) { a.assets.small_image = cfg.smallImage; a.assets.small_text = 'Realm of Myths'; }
  return a;
}
function flush() {
  if (!ready || !sock) return;
  const key = want ? JSON.stringify(want) : 'none';
  if (key === sentKey) return;
  const wait = 15500 - (Date.now() - lastSent);
  if (wait > 0) { if (!flushT) flushT = setTimeout(() => { flushT = null; flush(); }, wait); return; }
  try {
    sock.write(frame(1, { cmd: 'SET_ACTIVITY', args: { pid: process.pid, activity: want && want.d && String(want.d).length >= 2 ? activity(want) : undefined }, nonce: String(Date.now()) + Math.random().toString(16).slice(2) }));
    sentKey = key; lastSent = Date.now();
  } catch (e) {}
}
module.exports = {
  start(dir) {
    try { cfg = Object.assign(cfg, JSON.parse(fs.readFileSync(path.join(dir, 'discord-app.json'), 'utf8'))); } catch (e) {}
    if (!/^\d{15,25}$/.test(String(cfg.id || ''))) cfg.id = '';
    stopped = false; started = Math.floor(Date.now() / 1000);
    connect(); timer = setInterval(connect, 20000);
    return true;
  },
  update(o) {
    if (o && !cfg.id && /^\d{15,25}$/.test(String(o.id || ''))) { cfg.id = String(o.id); if (/^[a-z0-9_-]{1,32}$/.test(String(o.img || ''))) cfg.image = String(o.img); connect(); }
    want = o && o.d ? { d: String(o.d), s: String(o.s || '') } : null; flush();
  },
  resend() { sentKey = ''; flush(); },
  stop() {
    stopped = true;
    if (timer) clearInterval(timer); if (flushT) clearTimeout(flushT); timer = flushT = null;
    try { if (sock && ready) sock.write(frame(1, { cmd: 'SET_ACTIVITY', args: { pid: process.pid }, nonce: 'bye' })); } catch (e) {}
    try { sock && sock.end(); } catch (e) {}
    sock = null; ready = false;
  },
  _state: () => ({ ready, cfg })
};
