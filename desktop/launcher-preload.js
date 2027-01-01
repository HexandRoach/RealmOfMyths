const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('launcher', {
  onState: cb => ipcRenderer.on('state', (_e, s) => cb(s)),
  onSettings: cb => { ipcRenderer.on('settings', (_e, s) => cb(s)); ipcRenderer.send('settings-request'); },
  onNews: cb => ipcRenderer.on('news', (_e, n) => cb(n)),
  setSettings: p => ipcRenderer.send('settings-set', p),
  repair: () => ipcRenderer.send('repair'),
  play: () => ipcRenderer.send('play'),
  update: () => ipcRenderer.send('update'),
  retry: () => ipcRenderer.send('retry'),
  quit: () => ipcRenderer.send('quit')
});
