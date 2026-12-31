const fs=require('fs');
const edits=[["desktop/package.json", "\"version\": \"1.0.40\"", "\"version\": \"1.0.41\""]];
const cache={};
for(const [f,a,b] of edits){const t=cache[f]!==undefined?cache[f]:fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('Expected text not found exactly once in '+f+': '+a.slice(0,50));cache[f]=t.replace(a,()=>b)}
for(const f of Object.keys(cache))fs.writeFileSync(f,cache[f]);
fs.writeFileSync('CHANGELOG_1.0.41.md',"# Desktop 1.0.41\n\n- Backpack: drag and drop is back. Drag an item onto another cell to move or swap it, onto an equipment slot to equip it, or outside the panel to drop it. Locked items refuse to be dropped.\n- Tap or click without dragging still selects, and tapping a selected item again equips it.\n");
console.log('Applied '+(Object.keys(cache).length+1)+' files for desktop 1.0.41');
