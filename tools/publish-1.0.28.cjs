const fs=require('fs');
const edits=[["assets/www/index.html", "<script src='petsx.js'></script>", "<script src='petsx.js'></script><script src='safe.js'></script>"], ["desktop/package.json", "\"version\": \"1.0.27\"", "\"version\": \"1.0.28\""]];
const cache={};
for(const [f,a,b] of edits){const t=cache[f]!==undefined?cache[f]:fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('Expected text not found exactly once in '+f+': '+a.slice(0,50));cache[f]=t.replace(a,()=>b)}
for(const f of Object.keys(cache))fs.writeFileSync(f,cache[f]);
fs.writeFileSync('CHANGELOG_1.0.28.md','# Desktop 1.0.28\n\n- Crash guard: a script error in one feature no longer freezes the game. The last errors are saved, and F9 (or tapping the red ERR tag in the corner) opens an error log you can send to the developer.\n');
console.log('Applied '+(Object.keys(cache).length+1)+' files for desktop 1.0.28');
