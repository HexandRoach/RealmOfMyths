const fs=require('fs');
const edits=[["desktop/package.json", "\"version\": \"1.0.45\"", "\"version\": \"1.0.46\""], ["desktop/package.json", "\"linux\": { \"icon\"", "\"appImage\": { \"artifactName\": \"RealmOfMyths.${ext}\" },\n    \"linux\": { \"icon\""]];
const cache={};
for(const [f,a,b] of edits){const t=cache[f]!==undefined?cache[f]:fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('Expected text not found exactly once in '+f+': '+a.slice(0,50));cache[f]=t.replace(a,()=>b)}
JSON.parse(cache['desktop/package.json']);
for(const f of Object.keys(cache))fs.writeFileSync(f,cache[f]);
fs.writeFileSync('CHANGELOG_1.0.46.md',"# Desktop 1.0.46\n\n- Launcher: a new patch downloads right away and PLAY stays locked until it is installed. The launcher itself always opens.\n- Launcher settings (gear, top left): display mode, window size, frame rate cap and sound on or off. The game uses them on the next start.\n- Launcher REPAIR: clears caches and the downloaded update, resets these settings and the Linux shortcut. Your saves are not touched.\n- Launcher NEWS tab with images, plus a launching progress bar while the game starts.\n- Linux: the AppImage keeps one fixed name, RealmOfMyths.AppImage, so an update replaces it in place. The menu and Desktop launchers start the newest RealmOfMyths AppImage in the same folder, so they no longer break after an update.\n");
console.log('Applied '+(Object.keys(cache).length+1)+' files for desktop 1.0.46');
