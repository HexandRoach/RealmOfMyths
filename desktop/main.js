const { app, BrowserWindow, Menu, dialog } = require('electron');
const path = require('path');
const os = require('os');
let win = null, hosting = false;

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

function createWindow() {
  win = new BrowserWindow({
    width: 1280, height: 720, minWidth: 640, minHeight: 360,
    backgroundColor: '#000000', title: 'Realm of Myths', autoHideMenuBar: true, icon: path.join(__dirname, 'icon.png'),
    webPreferences: { contextIsolation: true, sandbox: true }
  });
  win.loadFile(path.join(__dirname, 'game', 'index.html'));
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: 'Game', submenu: [
      { label: 'Fullscreen', accelerator: 'F11', click: () => win.setFullScreen(!win.isFullScreen()) },
      { label: 'Reload', accelerator: 'CmdOrCtrl+R', click: () => win.reload() },
      { type: 'separator' },
      { role: 'quit' }
    ] },
    { label: 'Multiplayer', submenu: [
      { label: 'Host a server (port 8787)...', click: hostServer },
      { label: 'Show my addresses', click: () => dialog.showMessageBox(win, { message: lanIps().map(i => 'ws://' + i + ':8787').join('\n') || 'No network connection found' }) }
    ] }
  ]));
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
