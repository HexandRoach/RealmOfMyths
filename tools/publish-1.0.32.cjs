const fs=require('fs');
const edits=[["assets/www/index.html", "<script src='petpass.js'></script><script src='legendgate.js'></script>", "<script src='petpass.js'></script><script src='legendwipe.js'></script><script src='legendgate.js'></script>"], ["desktop/package.json", "\"version\": \"1.0.31\"", "\"version\": \"1.0.32\""]];
const cache={};
for(const [f,a,b] of edits){const t=cache[f]!==undefined?cache[f]:fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('Expected text not found exactly once in '+f+': '+a.slice(0,50));cache[f]=t.replace(a,()=>b)}
for(const f of Object.keys(cache))fs.writeFileSync(f,cache[f]);
fs.writeFileSync('CHANGELOG_1.0.32.md','# Desktop 1.0.32\n\n- One-time Legend reset: all Legend and Legend earned totals go back to 0 the first time a player opens this version. Unlocked heroes, outfits, gold and gear are kept.\n');
console.log('Applied '+(Object.keys(cache).length+1)+' files for desktop 1.0.32');
