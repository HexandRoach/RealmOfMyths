const fs=require('fs');
const edits=[["assets/www/index.html", "<script src='itemlook.js'></script>", "<script src='itemlook.js'></script><script src='petsx.js'></script>"], ["desktop/package.json", "\"version\": \"1.0.26\"", "\"version\": \"1.0.27\""]];
const cache={};
for(const [f,a,b] of edits){const t=cache[f]!==undefined?cache[f]:fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('Expected text not found exactly once in '+f+': '+a.slice(0,50));cache[f]=t.replace(a,()=>b)}
for(const f of Object.keys(cache))fs.writeFileSync(f,cache[f]);
fs.writeFileSync('CHANGELOG_1.0.27.md','# Desktop 1.0.27\n\n- Pets: no more recolours. Every pet is now its own species with its own hand-drawn animated sprite and its own ability. The old colour forms (Dusk Moth, Cinder Wisp, Aurora Fairy, Frost Wolfling, Venom Cub, Void Hound, Jade Jay, Rose Hummer, Sun Raven, Obsidian Beetle, Ruby Scarab and Opal Guardian) became separate species, and eight more were added: Moon Owl, Ember Drakeling, Spirit Fox, Pebble Golem, Phoenix Chick, Hex Bat, Tide Jelly and Cinder Imp. That makes 24 species.\n- Existing pets are converted to their matching species automatically.\n- Eggs now hatch into any of the 24 species with equal odds, and the Pet Index lists all of them in pages.\n');
console.log('Applied '+(Object.keys(cache).length+1)+' files for desktop 1.0.27');
