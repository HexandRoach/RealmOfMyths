const fs=require('fs');
const edits=[["assets/www/index.html", "<script src='heroes2.js'></script>", "<script src='baltgt.js'></script><script src='heroes2.js'></script>"], ["assets/www/legendgate.js", "const m0=menu;menu=function(){m0();if(scene!=='menu')return;", "const m0=menu;menu=function(){m0();if(scene!=='menu'||(globalThis.MENUX&&MENUX.title))return;"], ["desktop/package.json", "\"version\": \"1.0.34\"", "\"version\": \"1.0.35\""]];
const cache={};
for(const [f,a,b] of edits){const t=cache[f]!==undefined?cache[f]:fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('Expected text not found exactly once in '+f+': '+a.slice(0,50));cache[f]=t.replace(a,()=>b)}
for(const f of Object.keys(cache))fs.writeFileSync(f,cache[f]);
fs.writeFileSync('CHANGELOG_1.0.35.md','# Desktop 1.0.35\n\n- Fix: the four new heroes (Monkey King, Anansi, Obsidian Priest, Naga Queen) now load. A balance file was removing a value they need, which stopped them from being added and showed an error on the main menu.\n- Fix: the Legend earned boxes no longer appear on the title screen. They only show on the hero select screen.\n');
console.log('Applied '+(Object.keys(cache).length+1)+' files for desktop 1.0.35');
