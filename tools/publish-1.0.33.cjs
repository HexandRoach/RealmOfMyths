const fs=require('fs');
const edits=[["assets/www/legendgate.js", "const MUL=3,need=c=>c.cost>0?Math.round(c.cost*MUL/100)*100:0;", "const MUL=1.5,need=c=>c.cost>0?Math.round(c.cost*MUL/50)*50:0;"], ["desktop/package.json", "\"version\": \"1.0.32\"", "\"version\": \"1.0.33\""]];
const cache={};
for(const [f,a,b] of edits){const t=cache[f]!==undefined?cache[f]:fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('Expected text not found exactly once in '+f+': '+a.slice(0,50));cache[f]=t.replace(a,()=>b)}
for(const f of Object.keys(cache))fs.writeFileSync(f,cache[f]);
fs.writeFileSync('CHANGELOG_1.0.33.md','# Desktop 1.0.33\n\n- Hero unlocks: the Legend earned requirement is now 1.5 times the hero price (it was 3 times). Locked heroes still need the level requirements, the Legend price and this earned total.\n');
console.log('Applied '+(Object.keys(cache).length+1)+' files for desktop 1.0.33');
