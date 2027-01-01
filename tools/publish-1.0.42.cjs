const fs=require('fs');
const edits=[["assets/www/index.html", "<script src='pack2.js'></script>", "<script src='noshrine.js'></script><script src='pack2.js'></script>"], ["desktop/package.json", "\"version\": \"1.0.41\"", "\"version\": \"1.0.42\""]];
const cache={};
for(const [f,a,b] of edits){const t=cache[f]!==undefined?cache[f]:fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('Expected text not found exactly once in '+f+': '+a.slice(0,50));cache[f]=t.replace(a,()=>b)}
for(const f of Object.keys(cache))fs.writeFileSync(f,cache[f]);
fs.writeFileSync('CHANGELOG_1.0.42.md',"# Desktop 1.0.42\n\n- Shrines are removed from the Mythlands map. This also stops the shrine_v sprite error in the log.\n- The Use 10 shrines quest is now Slay 40 mire dwellers.\n");
console.log('Applied '+(Object.keys(cache).length+1)+' files for desktop 1.0.42');
