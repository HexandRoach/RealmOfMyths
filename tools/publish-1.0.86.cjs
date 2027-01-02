const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker){let t=read(f);if(t===null){log('MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='patch85.js'></script>","<script src='patch85.js'></script><script src='patch86.js'></script>",'register fixes',"src='patch86.js'");
edit('server/plus.js',"if(m.t==='xq'){","if(m.t==='ab'){if(!c.area||!okRate(c,'_ab',120))return true;const k=String(m.k||'').replace(/[^a-z]/g,'').slice(0,12);if(!k)return true;const col=/^#[0-9a-fA-F]{3,8}$/.test(String(m.c))?String(m.c):'#ffffff';const out={t:'ab',from:c.id,k,h:String(m.h||'').replace(/[^A-Za-z0-9_]/g,'').slice(0,24),x:int(m.x,-1e5,1e5),y:int(m.y,-1e5,1e5),a:Math.round(num(m.a)*100)/100,c:col};inArea(c.area,c,o=>o.send(out));return true}\n  if(m.t==='xq'){",'server: relay ability casts',"m.t==='ab'");
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.86"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.86]')}}}
fs.writeFileSync('CHANGELOG_1.0.86.md',"# Game 1.0.86\n\n- Dungeon doors: every player using the same door now gets the same dungeon (its type comes from the door, not from a random pick on each game) and shares one copy of it. This should stop two players seeing different dungeons or missing the boss. Both players need 1.0.86.\n- Players now see the abilities other players cast: a matching ring, cone or streak appears at their position (looks only, no damage). Refresh the server for this.\n");
log('OK CHANGELOG_1.0.86.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
