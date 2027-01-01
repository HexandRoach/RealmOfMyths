const { contextBridge, ipcRenderer } = require('electron');
let fsState = false;
try { fsState = !!ipcRenderer.sendSync('fs-get'); } catch (e) {}
ipcRenderer.on('fs', (_e, v) => { fsState = !!v; });
contextBridge.exposeInMainWorld('DESKTOP', {
  fs: () => fsState,
  toggleFullscreen: () => ipcRenderer.send('fs-toggle')
});
