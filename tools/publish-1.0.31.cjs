const fs=require('fs');
const edits=[["assets/www/index.html", "<script src='petpass.js'></script>", "<script src='petpass.js'></script><script src='legendgate.js'></script>"], ["desktop/package.json", "\"version\": \"1.0.30\"", "\"version\": \"1.0.31\""]];
const cache={};
for(const [f,a,b] of edits){const t=cache[f]!==undefined?cache[f]:fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('Expected text not found exactly once in '+f+': '+a.slice(0,50));cache[f]=t.replace(a,()=>b)}
for(const f of Object.keys(cache))fs.writeFileSync(f,cache[f]);
fs.writeFileSync('CHANGELOG_1.0.31.md','# Desktop 1.0.31\n\n- Hero unlocks: every locked hero now also needs a total amount of Legend earned over time, three times its price, on top of the level 20 requirements and the Legend price. Spending Legend never lowers the total. The hero select screen shows your progress on each locked hero.\n');
console.log('Applied '+(Object.keys(cache).length+1)+' files for desktop 1.0.31');
