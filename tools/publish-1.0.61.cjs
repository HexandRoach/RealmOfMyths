const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker){let t=read(f);if(t===null){log('MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='weaponart.js'></script>","<script src='weaponart.js'></script><script src='gearart.js'></script><script src='weaponfx.js'></script>",'armor, ability and unique icons and the attack effects load after weaponart.js',"src='gearart.js'");
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.61"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.61]')}}}
fs.writeFileSync('CHANGELOG_1.0.61.md',"# Game 1.0.61\n\n- Armor has hand-built icons for leather, plate and robes, each in three looks (early, mid and late tiers). Ability items have hand-built icons for cloaks, quivers, shields, spellbooks, tomes and totems, also in three looks each.\n- Ten mythic unique weapons have their own icons: Mjolnir Shard, Zeus's Bolt, Phoenix Talon, Gungnir Echo, Bow of Artemis, Excalibur Fragment, Heart of the Sun, Hydra Fang, Medusa's Gaze and Hoarfrost Edge.\n- Weapons have attack effects: a muzzle flash, a projectile that matches the weapon (slash waves, arrows, spinning axes and stars, orbs, notes, skull wisps, wind, feathers, threads, bolts) and an impact effect. Traits, uniques and tier 9 to 13 change the element and colour.\n- Armor shows a hit effect by type (sparks on plate, dust on leather, runes on robes), and ability items add a flourish when you use your ability.\n");
log('OK CHANGELOG_1.0.61.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
