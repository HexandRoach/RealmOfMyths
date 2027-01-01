const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker){let t=read(f);if(t===null){log('MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='plusnexus.js'></script>","<script src='plusnexus.js'></script><script src='presence.js'></script>",'register Discord presence in the game',"src='presence.js'");
edit('desktop/main.js',"const zlib = require('zlib'), crypto = require('crypto');","const zlib = require('zlib'), crypto = require('crypto');\nconst DISCORD = (() => { try { return require('./discord.js'); } catch (e) { return null; } })();",'load the Discord module',"require('./discord.js')");
edit('desktop/main.js',"ipcMain.on('fs-get', e =>","ipcMain.on('presence', (_e, o) => { try { if (DISCORD) DISCORD.update(readCfg().discord === false ? null : o); } catch (e) {} });\nipcMain.on('fs-get', e =>",'receive presence from the game',"ipcMain.on('presence'");
edit('desktop/main.js',"  app.setName('Realm of Myths');","  app.setName('Realm of Myths');\n  try { if (DISCORD) DISCORD.start(__dirname); } catch (e) {}",'start Discord presence',"DISCORD.start(");
edit('desktop/main.js',"app.on('window-all-closed', () => app.quit());","app.on('window-all-closed', () => app.quit());\napp.on('will-quit', () => { try { if (DISCORD) DISCORD.stop(); } catch (e) {} });",'clear presence on quit',"DISCORD.stop()");
edit('desktop/main.js',"      { label: 'Reload', accelerator: 'CmdOrCtrl+R', click: () => { if (win) win.reload(); } },","      { label: 'Reload', accelerator: 'CmdOrCtrl+R', click: () => { if (win) win.reload(); } },\n      { label: 'Show what I am playing on Discord', type: 'checkbox', checked: readCfg().discord !== false, click: m => { saveCfg({ discord: m.checked }); try { if (DISCORD) { if (m.checked) DISCORD.resend(); else DISCORD.update(null); } } catch (e) {} } },",'menu switch for Discord',"Show what I am playing on Discord");
edit('desktop/game-preload.js',"  toggleFullscreen: () => ipcRenderer.send('fs-toggle'),","  toggleFullscreen: () => ipcRenderer.send('fs-toggle'),\n  presence: o => { try { ipcRenderer.send('presence', o && typeof o === 'object' ? { d: String(o.d || '').slice(0, 100), s: String(o.s || '').slice(0, 100), id: /^\\d{15,25}$/.test(String(o.id || '')) ? String(o.id) : '', img: /^[a-z0-9_-]{1,32}$/.test(String(o.img || '')) ? String(o.img) : '' } : null); } catch (e) {} },",'let the game send presence',"presence: o =>");
edit('desktop/package.json','"files": ["main.js", "launcher.html",','"files": ["main.js", "discord.js", "discord-app.json", "launcher.html",','ship the Discord files in the installer','"discord.js", "discord-app.json"');
if(!fs.existsSync('desktop/discord-app.json')){fs.writeFileSync('desktop/discord-app.json','{\n  "id": "",\n  "image": "logo"\n}\n');log('OK desktop/discord-app.json [created]')}
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.76"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.76]')}}}
fs.writeFileSync('CHANGELOG_1.0.76.md',"# Game 1.0.76\n\n- Discord status: the desktop app can now show on your Discord profile that you are playing Realm of Myths, with the game picture, your hero's class, and your level (for example \"Goblin - Level 17\", \"Resting in the Nexus (online)\"). It needs Discord open on the same computer. Turn it off any time in the desktop menu: Game > Show what I am playing on Discord.\n");
log('OK CHANGELOG_1.0.76.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
