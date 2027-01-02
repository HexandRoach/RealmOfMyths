const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker){let t=read(f);if(t===null){log('MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='padqol.js'></script>","<script src='padqol.js'></script><script src='patch84.js'></script>",'register fixes',"src='patch84.js'");
edit('server/plus.js',"const byId=id=>getClients().get(+id);","const byId=id=>getClients().get(+id);\n function bagMsg(c,m){if(m.t!=='bd'&&m.t!=='bu')return false;const t=now();if(t-(c._bt||0)>1000){c._bt=t;c._bn=0}if(++c._bn>30)return true;\n  if(!c.area||typeof m.id!=='string'||m.id.length>40)return true;\n  const items=(Array.isArray(m.items)?m.items:[]).slice(0,6).filter(x=>x&&typeof x==='object'&&!x.set&&!x.ub&&JSON.stringify(x).length<600);\n  if(m.t==='bd'&&!items.length)return true;\n  const out={t:m.t,id:m.id,from:c.id,items};if(m.t==='bd'){out.x=num(m.x);out.y=num(m.y);out.col=String(m.col||'white').slice(0,12)}\n  for(const o of getClients().values()){if(o===c||!o.hi||o.area!==c.area)continue;o.send(out)}return true}",'server: relay dropped bags',"function bagMsg");
edit('server/plus.js',"function msg(c,m){\n  switch(m.t){","function msg(c,m){\n  if(bagMsg(c,m))return true;\n  switch(m.t){",'server: hook bag relay',"if(bagMsg(c,m))");
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.84"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.84]')}}}
fs.writeFileSync('CHANGELOG_1.0.84.md',"# Game 1.0.84\n\n- Mystic stasis: damages nearby enemies (scales with ability power), stops normal enemies from moving or attacking for a couple of seconds, roots bosses and slows their attacks, costs more mana and has a short lockout.\n- Amazon: new ability, Javelin Volley (leap back and throw piercing javelins), instead of the Archer's Bone Nova.\n- Dungeon doors that spawn on top of each other are merged into one.\n- Items dropped by players are now visible to other players in the same area (refresh the server for this part).\n- Dungeon bosses have more health and damage and add an extra attack every few seconds.\n");
log('OK CHANGELOG_1.0.84.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
