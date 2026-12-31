const fs=require('fs');
const edits=[["assets/www/index.html", "<script src='heroes2.js'></script>", "<script src='heroes2.js'></script><script src='itemlook.js'></script>"], ["desktop/package.json", "\"version\": \"1.0.25\"", "\"version\": \"1.0.26\""]];
const cache={};
for(const [f,a,b] of edits){const t=cache[f]!==undefined?cache[f]:fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('Expected text not found exactly once in '+f+': '+a.slice(0,50));cache[f]=t.replace(a,()=>b)}
for(const f of Object.keys(cache))fs.writeFileSync(f,cache[f]);
fs.writeFileSync('CHANGELOG_1.0.26.md','# Desktop 1.0.26\n\n- Equipment: every weapon, armor, ability item and ring now has its own icon. Tier changes the shape and ornaments, not just the colour, so no two tiers or types look alike.\n- New loot for the new heroes: unique weapons, armor, an ability charm and two rings, plus new weapon style names for the Monkey King, Anansi, Obsidian Priest and Naga Queen.\n- Statues, tombstones, boulders and other stone props in the world no longer wobble.\n');
console.log('Applied '+(Object.keys(cache).length+1)+' files for desktop 1.0.26');
