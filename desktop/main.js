const { app, BrowserWindow, Menu, dialog, ipcMain, net } = require('electron');
const path = require('path');
const os = require('os');
const fs = require('fs');
const cfgFile = () => path.join(app.getPath('userData'), 'config.json');
function readCfg() { try { return JSON.parse(fs.readFileSync(cfgFile(), 'utf8')) || {}; } catch (e) { return {}; } }
function saveCfg(p) { try { fs.mkdirSync(path.dirname(cfgFile()), { recursive: true }); fs.writeFileSync(cfgFile(), JSON.stringify(Object.assign(readCfg(), p))); } catch (e) {} }
let closing = false;
let win = null, launcher = null, hosting = false, updater = null, checking = false, latest = null;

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
  win = new BrowserWindow({
    width: 1280, height: 720, minWidth: 640, minHeight: 360, fullscreen: readCfg().fullscreen !== false, show: false,
    backgroundColor: '#000000', title: 'Realm of Myths', autoHideMenuBar: true, icon: path.join(__dirname, 'icon.png'),
    webPreferences: Object.assign({ contextIsolation: true, sandbox: true }, fs.existsSync(path.join(__dirname, 'game-preload.js')) ? { preload: path.join(__dirname, 'game-preload.js') } : {})
  });
  win.on('close', () => { closing = true; });
  const fsChanged = v => { if (!win || win.isDestroyed()) return; win.webContents.send('fs', v); if (!closing) saveCfg({ fullscreen: v }); };
  win.on('enter-full-screen', () => fsChanged(true));
  win.on('leave-full-screen', () => fsChanged(false));
  win.loadFile(path.join(__dirname, 'game', 'index.html'));
  win.once('ready-to-show', () => {
    win.show();
    if (launcher && !launcher.isDestroyed()) launcher.close();
  });
  win.on('closed', () => { win = null; });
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
  if (!updater) { send({ phase: 'ready', notes: cur, note: '' }); checking = false; return; }
  const timer = setTimeout(() => { send({ phase: 'ready', notes: cur, note: 'Could not reach the update server.' }); checking = false; }, 12000);
  updater.removeAllListeners();
  updater.on('update-available', async info => {
    clearTimeout(timer);
    latest = info;
    send({ phase: 'available', newVersion: info.version, notes: await notes(info.version) || cur });
    checking = false;
  });
  updater.on('update-not-available', () => { clearTimeout(timer); send({ phase: 'ready', notes: cur, note: '' }); checking = false; });
  updater.on('error', e => { clearTimeout(timer); send({ phase: 'ready', notes: cur, note: 'Update check failed. You can still play.' }); checking = false; });
  updater.on('download-progress', p => send({ phase: 'downloading', pct: Math.round(p.percent || 0) }));
  updater.on('update-downloaded', () => {
    send({ phase: 'installing' });
    setTimeout(() => { try { updater.quitAndInstall(true, true); } catch (e) { send({ phase: 'ready', notes: cur, note: 'Could not install the update.' }); } }, 800);
  });
  try { await updater.checkForUpdates(); } catch (e) { clearTimeout(timer); send({ phase: 'ready', notes: cur, note: 'Update check failed. You can still play.' }); checking = false; }
}

function createLauncher() {
  if (!require('fs').existsSync(path.join(__dirname, 'launcher.html'))) { createGame(); return; }
  launcher = new BrowserWindow({
    width: 640, height: 440, resizable: false, frame: false, center: true, show: false,
    backgroundColor: '#0d0a16', title: 'Realm of Myths', icon: path.join(__dirname, 'icon.png'),
    webPreferences: { contextIsolation: true, sandbox: true, preload: path.join(__dirname, 'launcher-preload.js') }
  });
  launcher.setMenu(null);
  launcher.loadFile(path.join(__dirname, 'launcher.html'));
  launcher.once('ready-to-show', () => { launcher.show(); checkForUpdates(); });
  launcher.on('closed', () => { launcher = null; if (!win) app.quit(); });
}

ipcMain.on('play', () => createGame());
ipcMain.on('fs-get', e => { e.returnValue = !!(win && !win.isDestroyed() && win.isFullScreen()); });
ipcMain.on('fs-toggle', () => { if (win && !win.isDestroyed()) win.setFullScreen(!win.isFullScreen()); });
ipcMain.on('update', () => {
  if (!updater || !latest) return;
  send({ phase: 'downloading', pct: 0 });
  updater.downloadUpdate().catch(() => send({ phase: 'ready', notes: '', note: 'Download failed. You can still play the current version.' }));
});
ipcMain.on('retry', () => { checking = false; checkForUpdates(); });
ipcMain.on('quit', () => app.quit());


function integrateLinux() {
  if (process.platform !== 'linux' || !process.env.APPIMAGE || !app.isPackaged) return;
  const cp = require('child_process'), img = process.env.APPIMAGE, home = os.homedir(), cfg = readCfg();
  if (cfg.integrate === 'no') return;
  if (cfg.integrate === 'yes' && cfg.integrated === img) return;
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
    const entry = '[Desktop Entry]\nType=Application\nName=Realm of Myths\nComment=Realm of Myths action RPG\nExec="' + img + '"\nIcon=' + icon + '\nTerminal=false\nCategories=Game;\n';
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
  try { integrateLinux(); } catch (e) {}
  try { createLauncher(); } catch (e) { createGame(); }
});
app.on('window-all-closed', () => app.quit());
