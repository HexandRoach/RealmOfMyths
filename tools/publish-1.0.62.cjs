const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker,soft){let t=read(f);if(t===null){log((soft?'WARN ':'')+'MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((soft?'WARN skipped: ':'')+(n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='weaponfx.js'></script>","<script src='weaponfx.js'></script><script src='gearclass.js'></script><script src='potionslots.js'></script>",'class sigils and potion slots load after the gear art',"src='potionslots.js'");
const SRV="case'pd':{const k=m.k==='mp'?'mp':m.k==='hp'?'hp':null;const now=Date.now();if(!k||!c.area||typeof m.id!=='string'||m.id.length>40||now-(c.pdT||0)<120)break;c.pdT=now;const out={t:'pd',id:m.id,k,x:num(m.x),y:num(m.y),from:c.id};for(const o of C.values()){if(o===c||!o.hi||o.area!==c.area||blocked(c,o))continue;if(c.party&&o.party!==c.party)continue;o.send(out)}break}\n case'pt':{if(typeof m.id!=='string'||m.id.length>40||!c.area)break;const out={t:'pt',id:m.id};for(const o of C.values()){if(o===c||!o.hi||o.area!==c.area)continue;o.send(out)}break}\n case'gone':c.dead=1;break;";
edit('server/server.js',"case'gone':c.dead=1;break;",SRV,'the server relays potion drops to teammates in the same area',"case'pd':",true);
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.62"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.62]')}}}
fs.writeFileSync('CHANGELOG_1.0.62.md',"# Game 1.0.62\n\n- Potion slots: your Health and Mana potions now have slots in the inventory (USE and DROP buttons) and a Mana Potion button on screen next to the Health one. Keys: H for Health, J for Mana.\n- Mana Potions are new: you start with 2, the Alchemist sells them, bosses drop them and monsters sometimes do.\n- Drop a potion for a teammate: DROP puts one on the ground. Online, teammates in the same area see it and can pick it up. If you are in a party, only your party sees it. You cannot pick your own drop back up for a few seconds.\n- Class sigils: gear rolled for a hero class now carries that class's sigil and colour, so each class has its own gear design.\n- Server update: the server relays potion drops. Redeploy the server for teammates to see them.\n");
log('OK CHANGELOG_1.0.62.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
