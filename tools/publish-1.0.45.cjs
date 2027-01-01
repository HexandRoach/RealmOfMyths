const fs=require('fs');
const edits=[["desktop/package.json", "\"version\": \"1.0.44\"", "\"version\": \"1.0.45\""], ["assets/www/index.html", "<script src='safe.js'></script></body>", "<script src='safe.js'></script><script src='fixes.js'></script><script src='bossai.js'></script></body>"]];
const cache={};
for(const [f,a,b] of edits){const t=cache[f]!==undefined?cache[f]:fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('Expected text not found exactly once in '+f+': '+a.slice(0,50));cache[f]=t.replace(a,()=>b)}
JSON.parse(cache['desktop/package.json']);
for(const f of Object.keys(cache))fs.writeFileSync(f,cache[f]);
fs.writeFileSync('CHANGELOG_1.0.45.md',"# Desktop 1.0.45\n\n- Loot bags now pop out a little way from a portal when they drop, so you don't walk into the portal by accident.\n- Boss names no longer float over bosses inside dungeons. The name is still announced when you enter.\n- Smarter bosses: they aim with a real intercept on your movement, sidestep shots that are about to hit them, fire faster when low on health, and spread their fire across nearby party members.\n- Fix: a missing or half-deleted sprite (hut, Bandit Chief hit flash, shrine) no longer stops the frame from drawing.\n");
console.log('Applied '+(Object.keys(cache).length+1)+' files for desktop 1.0.45');
