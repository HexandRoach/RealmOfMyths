const { contextBridge, ipcRenderer, webFrame } = require('electron');
let fsState = false, cfg = {}, ver = { app: '', content: '' }, pendingNew = null, newCb = null;
try { fsState = !!ipcRenderer.sendSync('fs-get'); } catch (e) {}
try { cfg = ipcRenderer.sendSync('settings-get') || {}; } catch (e) {}
try { ver = ipcRenderer.sendSync('app-version') || ver; } catch (e) {}
ipcRenderer.on('new-version', (_e, v) => { pendingNew = v; if (newCb) newCb(v); });
ipcRenderer.on('fs', (_e, v) => { fsState = !!v; });
if (cfg.fps > 0) {
  try {
    webFrame.executeJavaScript('(function(){var iv=1000/' + (cfg.fps | 0) + ',next=0,o=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=function(cb){return o(function w(t){if(t<next-1){o(w);return}next=t>next+iv*2?t+iv:next+iv;cb(t)})}})();');
  } catch (e) {}
}
contextBridge.exposeInMainWorld('DESKTOP', {
  fs: () => fsState,
  toggleFullscreen: () => ipcRenderer.send('fs-toggle'),
  presence: o => { try { ipcRenderer.send('presence', o && typeof o === 'object' ? { d: String(o.d || '').slice(0, 100), s: String(o.s || '').slice(0, 100), id: /^\d{15,25}$/.test(String(o.id || '')) ? String(o.id) : '', img: /^[a-z0-9_-]{1,32}$/.test(String(o.img || '')) ? String(o.img) : '' } : null); } catch (e) {} },
  version: ver.app,
  content: ver.content,
  onNewVersion: cb => { newCb = cb; if (pendingNew) cb(pendingNew); }
});
