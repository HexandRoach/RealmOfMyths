const fs=require('fs');
const edits=[["assets/www/outfits.js", "for(const k in SP)delete SP[k];for(const k in FL)delete FL[k];\nglobalThis.OUTFITS=OUT;", "for(const k in SP)if(ART[k.split('#')[0]]!==undefined)delete SP[k];for(const k in FL)if(ART[k.split('#')[0]]!==undefined)delete FL[k];\nglobalThis.OUTFITS=OUT;"], ["desktop/package.json", "\"version\": \"1.0.16\"", "\"version\": \"1.0.17\""]];
const cache={};
for(const [f,a,b] of edits){const t=cache[f]!==undefined?cache[f]:fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('Expected text not found exactly once in '+f+': '+a.slice(0,50));cache[f]=t.replace(a,()=>b)}
for(const f of Object.keys(cache))fs.writeFileSync(f,cache[f]);
fs.writeFileSync('CHANGELOG_1.0.17.md','# Desktop 1.0.17\n\n- Fixed objects and monsters vanishing and reappearing on the map (huts, trees, towers, shrines, tents, and the frost, ash and mire monsters, plus the Bandit Chief). A sprite-cache reset was erasing their art and every frame that drew one failed.\n');
console.log('Applied '+(Object.keys(cache).length+1)+' files for desktop 1.0.17');
