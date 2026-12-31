const fs=require('fs');
const edits=[["assets/www/index.html", "<script src='petsx.js'></script>", "<script src='petsx.js'></script><script src='mythdun.js'></script>"], ["desktop/package.json", "\"version\": \"1.0.28\"", "\"version\": \"1.0.29\""]];
const cache={};
for(const [f,a,b] of edits){const t=cache[f]!==undefined?cache[f]:fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('Expected text not found exactly once in '+f+': '+a.slice(0,50));cache[f]=t.replace(a,()=>b)}
for(const f of Object.keys(cache))fs.writeFileSync(f,cache[f]);
fs.writeFileSync('CHANGELOG_1.0.29.md','# Desktop 1.0.29\n\n- Pantheon Expansion: four new late-game dungeons, one for each new hero pantheon: Heavenly Court (Erlang Shen), Anansi\'s Web (The Silk Mother), Mictlan Temple (Mictlantecuhtli) and Patala Palace (Vasuki, Serpent King). Each has three themed monsters, a hand-drawn boss with three attack phases, and its own set.\n- Boss kills can drop a dungeon-only pet egg and the new unique items for that pantheon.\n- About 3 in 10 dungeon portals in the middle and late zones now lead to these dungeons.\n- The dungeons work in shared party dungeons.\n');
console.log('Applied '+(Object.keys(cache).length+1)+' files for desktop 1.0.29');
