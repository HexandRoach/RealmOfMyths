const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('launcher', {
  onState: cb => ipcRenderer.on('state', (_e, s) => cb(s)),
  play: () => ipcRenderer.send('play'),
  update: () => ipcRenderer.send('update'),
  retry: () => ipcRenderer.send('retry'),
  quit: () => ipcRenderer.send('quit')
});
