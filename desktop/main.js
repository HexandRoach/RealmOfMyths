const { app, BrowserWindow, Menu, dialog, ipcMain, net } = require('electron');
const path = require('path');
const os = require('os');
const fs = require('fs');
const zlib = require('zlib'), crypto = require('crypto');
const DISCORD = (() => { try { return require('./discord.js'); } catch (e) { return null; } })();
const cfgFile = () => path.join(app.getPath('userData'), 'config.json');
function readCfg() { try { return JSON.parse(fs.readFileSync(cfgFile(), 'utf8')) || {}; } catch (e) { return {}; } }
function saveCfg(p) { try { fs.mkdirSync(path.dirname(cfgFile()), { recursive: true }); fs.writeFileSync(cfgFile(), JSON.stringify(Object.assign(readCfg(), p))); } catch (e) {} }
let closing = false, repairing = false, afterNote = '';
const RES = [[1280, 720], [1600, 900], [1920, 1080], [2560, 1440]], FPS = [0, 30, 60, 120, 144];
function settings() {
  const c = readCfg();
  return { fullscreen: c.fullscreen !== false, res: RES.some(r => r[0] === c.resW && r[1] === c.resH) ? [c.resW, c.resH] : RES[0], fps: FPS.includes(c.fps) ? c.fps : 0, sound: c.sound !== false };
}
function takeNote(d) { const n = afterNote || d; afterNote = ''; return n; }
const MANIFEST_URL = 'https://github.com/HexandRoach/RealmOfMyths/releases/download/game-latest/game-manifest.json';
const CONTENT = () => path.join(app.getPath('userData'), 'game-content');
let afterBusy = false, watchT = null, seenNew = '';
function contentInfo() {
  try {
    const j = JSON.parse(fs.readFileSync(path.join(CONTENT(), 'current.json'), 'utf8'));
    if (!j || !/^[A-Za-z0-9._+-]+$/.test(String(j.dir))) return null;
    const d = path.join(CONTENT(), j.dir);
    if (fs.existsSync(path.join(d, 'index.html'))) return { v: String(j.v), label: String(j.label || ''), notes: String(j.notes || ''), dir: d };
  } catch (e) {}
  return null;
}
function gameRoot() { const c = contentInfo(); return c ? c.dir : path.join(__dirname, 'game'); }
async function getJson(url, ms) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await net.fetch(url + '?t=' + Date.now(), { signal: ctl.signal, cache: 'no-store' });
    if (!r.ok) throw new Error('http ' + r.status);
    return JSON.parse(await r.text());
  } finally { clearTimeout(t); }
}
function okManifest(j) {
  return !!j && typeof j.v === 'string' && /^[A-Za-z0-9._+-]{1,60}$/.test(j.v) && typeof j.url === 'string' && j.url.startsWith('https://github.com/HexandRoach/RealmOfMyths/releases/download/')
    && typeof j.sha256 === 'string' && /^[0-9a-f]{64}$/.test(j.sha256);
}
async function downloadBuf(url, size, onp) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 15 * 60 * 1000);
  try {
    const r = await net.fetch(url, { signal: ctl.signal });
    if (!r.ok) throw new Error('http ' + r.status);
    const total = +r.headers.get('content-length') || size || 0, chunks = [], rd = r.body.getReader();
    let got = 0;
    for (;;) {
      const x = await rd.read();
      if (x.done) break;
      chunks.push(Buffer.from(x.value)); got += x.value.length;
      onp(total ? Math.min(99, Math.round(got / total * 100)) : 0);
    }
    return Buffer.concat(chunks);
  } finally { clearTimeout(t); }
}
async function installContent(man, onp) {
  const buf = await downloadBuf(man.url, man.size, onp);
  if (crypto.createHash('sha256').update(buf).digest('hex') !== man.sha256) throw new Error('checksum mismatch');
  const j = JSON.parse(zlib.gunzipSync(buf).toString('utf8'));
  if (!j || typeof j.files !== 'object' || !j.files['index.html']) throw new Error('bad bundle');
  const base = CONTENT(), name = man.v, tmp = path.join(base, 'tmp-' + name), fin = path.join(base, name);
  fs.mkdirSync(base, { recursive: true });
  fs.rmSync(tmp, { recursive: true, force: true });
  for (const rel of Object.keys(j.files)) {
    if (/[\\:\x00-\x1f]/.test(rel) || rel.startsWith('/') || rel.split('/').some(s => s === '' || s === '.' || s === '..')) throw new Error('bad path');
    const f = path.join(tmp, rel);
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, Buffer.from(String(j.files[rel]), 'base64'));
  }
  fs.rmSync(fin, { recursive: true, force: true });
  fs.renameSync(tmp, fin);
  const cj = path.join(base, 'current.json');
  fs.writeFileSync(cj + '.tmp', JSON.stringify({ v: man.v, label: String(man.label || ''), notes: String(man.notes || '').slice(0, 1600), dir: name }));
  fs.renameSync(cj + '.tmp', cj);
  for (const n of fs.readdirSync(base)) if (n !== name && n !== 'current.json') fs.rmSync(path.join(base, n), { recursive: true, force: true });
}
async function afterLauncher(cur, note, retry) {
  if (afterBusy) return;
  afterBusy = true;
  try {
    mustUpdate = false;
    let man = null;
    try { man = await getJson(MANIFEST_URL, 8000); } catch (e) {}
    const inst = contentInfo();
    const shown = inst && inst.label ? { version: inst.label, notes: inst.notes || cur } : { notes: cur };
    if (!okManifest(man)) { send(Object.assign({ phase: 'ready', note: note || 'Could not check for game updates. You can still play.', retry: true }, shown)); return; }
    if (inst && inst.v === man.v) { send(Object.assign({ phase: 'ready', note, retry: !!retry }, shown)); return; }
    mustUpdate = true;
    const mn = String(man.notes || '').slice(0, 1600);
    send({ phase: 'available', newVersion: String(man.label || man.v), notes: mn || cur });
    try {
      await installContent(man, pct => send({ phase: 'downloading', pct, msg: 'Downloading game files...' }));
      send({ phase: 'installing', msg: 'Installing game files...' });
      mustUpdate = false;
      send({ phase: 'ready', version: String(man.label || man.v), notes: mn || cur, note: 'Game updated.' });
    } catch (e) {
      send({ phase: 'failed', note: 'The game update could not be installed (' + String(e && e.message || e).slice(0, 60) + '). Check your connection and press RETRY.' });
    }
  } finally { afterBusy = false; checking = false; }
}
function startWatch(runV) {
  stopWatch();
  const tick = async () => {
    try {
      const man = await getJson(MANIFEST_URL, 8000);
      if (okManifest(man) && man.v !== runV && man.v !== seenNew && win && !win.isDestroyed()) { seenNew = man.v; win.webContents.send('new-version', { label: String(man.label || man.v) }); }
    } catch (e) {}
  };
  setTimeout(tick, 60000);
  watchT = setInterval(tick, 10 * 60 * 1000);
}
function stopWatch() { if (watchT) clearInterval(watchT); watchT = null; }
let win = null, launcher = null, hosting = false, updater = null, checking = false, latest = null, mustUpdate = false;

function lanIps() {
  const out = [];
  for (const list of Object.values(os.networkInterfaces())) for (const a of list) if (a.family === 'IPv4' && !a.internal) out.push(a.address);
  return out;
}

function hostServer() {
  if (hosting) { dialog.showMessageBox(win, { message: 'The multiplayer server is already running.' }); return; }
  try {
    require(path.join(__dirname, 'server', 'server.js'));
    hosting = true;
    const ips = lanIps();
    dialog.showMessageBox(win, {
      type: 'info',
      title: 'Multiplayer server running',
      message: 'Friends connect to:\n' + (ips.length ? ips.map(i => 'ws://' + i + ':8787').join('\n') : 'ws://<your-ip>:8787') + '\n\nIn the game: ONLINE, EDIT the server address, then CONNECT.'
    });
  } catch (e) { dialog.showErrorBox('Server error', String(e)); }
}

function buildMenu() {
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: 'Game', submenu: [
      { label: 'Fullscreen', accelerator: 'F11', click: () => { if (win) win.setFullScreen(!win.isFullScreen()); } },
      { label: 'Reload', accelerator: 'CmdOrCtrl+R', click: () => { if (win) win.reload(); } },
      { label: 'Show what I am playing on Discord', type: 'checkbox', checked: readCfg().discord !== false, click: m => { saveCfg({ discord: m.checked }); try { if (DISCORD) { if (m.checked) DISCORD.resend(); else DISCORD.update(null); } } catch (e) {} } },
      { type: 'separator' },
      { role: 'quit' }
    ] },
    { label: 'Multiplayer', submenu: [
      { label: 'Host a server (port 8787)...', click: hostServer },
      { label: 'Show my addresses', click: () => dialog.showMessageBox(win, { message: lanIps().map(i => 'ws://' + i + ':8787').join('\n') || 'No network connection found' }) }
    ] }
  ]));
}

function createGame() {
  if (win) return;
  const S = settings();
  win = new BrowserWindow({
    width: S.res[0], height: S.res[1], minWidth: 640, minHeight: 360, fullscreen: S.fullscreen, show: false,
    backgroundColor: '#000000', title: 'Realm of Myths', autoHideMenuBar: true, icon: path.join(__dirname, 'icon.png'),
    webPreferences: Object.assign({ contextIsolation: true, sandbox: true }, fs.existsSync(path.join(__dirname, 'game-preload.js')) ? { preload: path.join(__dirname, 'game-preload.js') } : {})
  });
  win.on('close', () => { closing = true; });
  const fsChanged = v => { if (!win || win.isDestroyed()) return; win.webContents.send('fs', v); if (!closing) saveCfg({ fullscreen: v }); };
  win.on('enter-full-screen', () => fsChanged(true));
  win.on('leave-full-screen', () => fsChanged(false));
  try { win.webContents.setAudioMuted(!S.sound); } catch (e) {}
  startWatch((contentInfo() || {}).v || '');
  win.loadFile(path.join(gameRoot(), 'index.html'));
  win.once('ready-to-show', () => {
    win.show();
    if (launcher && !launcher.isDestroyed()) launcher.close();
  });
  win.on('closed', () => { win = null; stopWatch(); });
  buildMenu();
}

function send(state) {
  if (launcher && !launcher.isDestroyed()) launcher.webContents.send('state', Object.assign({ version: app.getVersion() }, state));
}

async function notes(version) {
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 6000);
    const r = await net.fetch('https://raw.githubusercontent.com/HexandRoach/RealmOfMyths/main/CHANGELOG_' + version + '.md', { signal: ctl.signal });
    clearTimeout(t);
    if (!r.ok) return '';
    return (await r.text()).split('\n').map(l => l.replace(/^#+\s*/, '').replace(/^-\s+/, '\u2022 ').trim()).filter(Boolean).join('\n').slice(0, 1600);
  } catch (e) { return ''; }
}

function setupUpdater() {
  try {
    if (!app.isPackaged) return null;
    if (process.env.PORTABLE_EXECUTABLE_FILE) return null;
    if (process.platform === 'darwin') return null;
    if (process.platform === 'linux' && !process.env.APPIMAGE) return null;
    const u = require('electron-updater').autoUpdater;
    u.autoDownload = false;
    u.autoInstallOnAppQuit = false;
    u.allowPrerelease = true;
    return u;
  } catch (e) { return null; }
}

async function checkForUpdates() {
  if (checking) return;
  checking = true;
  send({ phase: 'checking' });
  const cur = await notes(app.getVersion());
  if (!updater) { await afterLauncher(cur, takeNote(''), false); return; }
  const timer = setTimeout(() => { afterLauncher(cur, 'Could not reach the update server.', true); }, 12000);
  updater.removeAllListeners();
  updater.on('update-available', async info => {
    clearTimeout(timer);
    latest = info;
    mustUpdate = true;
    send({ phase: 'available', newVersion: info.version, notes: await notes(info.version) || cur });
    checking = false;
    startDownload();
  });
  updater.on('update-not-available', () => { clearTimeout(timer); afterLauncher(cur, takeNote(''), false); });
  updater.on('error', e => { clearTimeout(timer); checking = false; if (mustUpdate) send({ phase: 'failed', note: 'The update could not be downloaded. Check your connection and press RETRY. The game opens after it updates.' }); else afterLauncher(cur, 'Update check failed. You can still play.', true); });
  updater.on('download-progress', p => send({ phase: 'downloading', pct: Math.round(p.percent || 0) }));
  updater.on('update-downloaded', () => {
    send({ phase: 'installing' });
    setTimeout(() => { try { updater.quitAndInstall(true, true); } catch (e) { send({ phase: 'failed', note: 'Could not install the update. Press RETRY.' }); } }, 800);
  });
  try { await updater.checkForUpdates(); } catch (e) { clearTimeout(timer); await afterLauncher(cur, 'Update check failed. You can still play.', true); }
}

function createLauncher() {
  if (!require('fs').existsSync(path.join(__dirname, 'launcher.html'))) { createGame(); return; }
  launcher = new BrowserWindow({
    width: 780, height: 520, resizable: false, frame: false, center: true, show: false,
    backgroundColor: '#0d0a16', title: 'Realm of Myths', icon: path.join(__dirname, 'icon.png'),
    webPreferences: { contextIsolation: true, sandbox: true, preload: path.join(__dirname, 'launcher-preload.js') }
  });
  launcher.setMenu(null);
  launcher.loadFile(path.join(__dirname, 'launcher.html'));
  launcher.once('ready-to-show', () => { launcher.show(); sendSettings(); fetchNews(); checkForUpdates(); });
  launcher.on('closed', () => { launcher = null; if (!win) app.quit(); });
}

function startDownload() {
  if (!updater || !latest) return;
  send({ phase: 'downloading', pct: 0 });
  updater.downloadUpdate().catch(() => send({ phase: 'failed', note: 'The update could not be downloaded. Check your connection and press RETRY. The game opens after it updates.' }));
}
function sendSettings() { if (launcher && !launcher.isDestroyed()) launcher.webContents.send('settings', settings()); }
async function fetchNews() {
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 6000);
    const r = await net.fetch('https://raw.githubusercontent.com/HexandRoach/RealmOfMyths/main/news/news.json', { signal: ctl.signal });
    clearTimeout(t);
    if (!r.ok) return;
    const list = JSON.parse(await r.text());
    const okImg = u => typeof u === 'string' && (/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(u) || u.startsWith('https://raw.githubusercontent.com/HexandRoach/RealmOfMyths/'));
    const items = (Array.isArray(list) ? list : []).slice(0, 8).map(n => ({
      title: String(n.title || '').slice(0, 80), date: String(n.date || '').slice(0, 20), text: String(n.text || '').slice(0, 700), image: okImg(n.image) ? n.image : ''
    })).filter(n => n.title);
    if (launcher && !launcher.isDestroyed()) launcher.webContents.send('news', items);
  } catch (e) {}
}
ipcMain.on('settings-get', e => { e.returnValue = settings(); });
ipcMain.on('app-version', e => { e.returnValue = { app: app.getVersion(), content: (contentInfo() || {}).label || '' }; });
ipcMain.on('settings-request', () => sendSettings());
ipcMain.on('settings-set', (_e, p) => {
  if (!p || typeof p !== 'object') return;
  const o = {};
  if (typeof p.fullscreen === 'boolean') o.fullscreen = p.fullscreen;
  if (Array.isArray(p.res) && RES.some(r => r[0] === p.res[0] && r[1] === p.res[1])) { o.resW = p.res[0]; o.resH = p.res[1]; }
  if (FPS.includes(p.fps)) o.fps = p.fps;
  if (typeof p.sound === 'boolean') o.sound = p.sound;
  saveCfg(o);
  sendSettings();
});
ipcMain.on('repair', async () => {
  if (repairing) return;
  repairing = true;
  send({ phase: 'repairing' });
  try { const { session } = require('electron'); await session.defaultSession.clearCache(); await session.defaultSession.clearCodeCaches({}); } catch (e) {}
  try { const base = app.getPath('cache'); for (const n of fs.readdirSync(base)) if (/updater$/i.test(n) && /realm/i.test(n)) fs.rmSync(path.join(base, n), { recursive: true, force: true }); } catch (e) {}
  try { fs.rmSync(CONTENT(), { recursive: true, force: true }); } catch (e) {}
  try { const c = readCfg(); for (const k of ['fullscreen', 'resW', 'resH', 'fps', 'sound', 'integrated']) delete c[k]; fs.writeFileSync(cfgFile(), JSON.stringify(c)); } catch (e) {}
  try { integrateLinux(); } catch (e) {}
  sendSettings();
  afterNote = 'Repair finished. Your saves were not touched.';
  repairing = false; checking = false; mustUpdate = false; latest = null;
  await checkForUpdates();
});
ipcMain.on('play', () => {
  if (mustUpdate || repairing) return;
  send({ phase: 'launching' });
  try { createGame(); } catch (e) { send({ phase: 'ready', notes: '', note: 'The game could not start.', retry: true }); }
});
ipcMain.on('presence', (_e, o) => { try { if (DISCORD) DISCORD.update(readCfg().discord === false ? null : o); } catch (e) {} });
ipcMain.on('fs-get', e => { e.returnValue = !!(win && !win.isDestroyed() && win.isFullScreen()); });
ipcMain.on('fs-toggle', () => { if (win && !win.isDestroyed()) win.setFullScreen(!win.isFullScreen()); });
ipcMain.on('update', () => startDownload());
ipcMain.on('retry', () => { checking = false; if (mustUpdate && latest) startDownload(); else checkForUpdates(); });
ipcMain.on('quit', () => app.quit());


function integrateLinux() {
  if (process.platform !== 'linux' || !process.env.APPIMAGE || !app.isPackaged) return;
  const cp = require('child_process'), img = process.env.APPIMAGE, home = os.homedir(), cfg = readCfg();
  if (cfg.integrate === 'no') return;
  const wrap = path.join(home, '.local', 'share', 'realm-of-myths', 'launch.sh');
  if (cfg.integrate === 'yes' && cfg.integrated === img && fs.existsSync(wrap)) return;
  if (cfg.integrate === undefined) {
    const r = dialog.showMessageBoxSync({ type: 'question', buttons: ['Add', 'Not now', 'Never'], defaultId: 0, cancelId: 1, title: 'Realm of Myths',
      message: 'Add Realm of Myths to your applications menu and Desktop?',
      detail: 'This creates a launcher named Realm of Myths with the game icon and marks it as trusted, so it opens with a normal double click.' });
    if (r === 2) { saveCfg({ integrate: 'no' }); return; }
    if (r === 1) return;
  }
  try {
    try { fs.chmodSync(img, 0o755); } catch (e) {}
    const iconDir = path.join(home, '.local', 'share', 'icons', 'hicolor', '256x256', 'apps'), icon = path.join(iconDir, 'realm-of-myths.png');
    fs.mkdirSync(iconDir, { recursive: true });
    fs.copyFileSync(path.join(__dirname, 'icon.png'), icon);
    const dir = path.dirname(img), q = s => "'" + String(s).replace(/'/g, "'\\''") + "'";
    fs.mkdirSync(path.dirname(wrap), { recursive: true });
    const script = [
      '#!/bin/sh',
      'd=' + q(dir),
      'f=$(ls -t "$d"/RealmOfMyths*.AppImage 2>/dev/null | head -n 1)',
      '[ -n "$f" ] || f=' + q(img),
      'if [ ! -f "$f" ]; then',
      '  (zenity --error --text="Realm of Myths was not found in $d. Download it again from the releases page." || notify-send "Realm of Myths" "Not found in $d") 2>/dev/null',
      '  exit 1',
      'fi',
      '[ -x "$f" ] || chmod +x "$f" 2>/dev/null',
      'exec "$f" "$@"',
      ''
    ].join('\n');
    fs.writeFileSync(wrap, script, { mode: 0o755 });
    try { fs.chmodSync(wrap, 0o755); } catch (e) {}
    const entry = '[Desktop Entry]\nType=Application\nName=Realm of Myths\nComment=Realm of Myths action RPG\nExec=' + wrap + '\nIcon=' + icon + '\nTerminal=false\nCategories=Game;\n';
    const appDir = path.join(home, '.local', 'share', 'applications');
    fs.mkdirSync(appDir, { recursive: true });
    const put = f => { fs.writeFileSync(f, entry, { mode: 0o755 }); try { fs.chmodSync(f, 0o755); } catch (e) {} try { cp.execFileSync('gio', ['set', f, 'metadata::trusted', 'true'], { stdio: 'ignore' }); } catch (e) {} };
    put(path.join(appDir, 'realm-of-myths.desktop'));
    let desk = path.join(home, 'Desktop');
    try { const d = cp.execFileSync('xdg-user-dir', ['DESKTOP'], { encoding: 'utf8' }).trim(); if (d) desk = d; } catch (e) {}
    if (fs.existsSync(desk)) put(path.join(desk, 'Realm of Myths.desktop'));
    try { cp.execFileSync('update-desktop-database', [appDir], { stdio: 'ignore' }); } catch (e) {}
    saveCfg({ integrate: 'yes', integrated: img });
  } catch (e) {}
}

app.whenReady().then(() => {
  updater = setupUpdater();
  app.setName('Realm of Myths');
  try { if (DISCORD) DISCORD.start(__dirname); } catch (e) {}
  try { integrateLinux(); } catch (e) {}
  try { createLauncher(); } catch (e) { createGame(); }
});
app.on('window-all-closed', () => app.quit());
app.on('will-quit', () => { try { if (DISCORD) DISCORD.stop(); } catch (e) {} });
