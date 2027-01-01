const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker){let t=read(f);if(t===null){log('MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
const CAMP="function campTick(R,ps){if(!R.camps||!R.ready||R.sealed)return;const n=Date.now();if(n-(R.cpn||0)<250)return;R.cpn=n;const o=R.byId.orc,ch=R.byId.banditchief;if(!o||!ch)return;\n  for(const cp of R.camps){if(cp.done)continue;let hit=false;for(const p of ps)if(Math.abs(cp.x-p.x)<420&&Math.abs(cp.y-p.y)<420&&Math.hypot(cp.x-p.x,cp.y-p.y)<420){hit=true;break}\n   if(!hit)continue;cp.done=1;const mk=(d,x,y)=>{if(!canMove(R,x,y,d.r*.6))return;const e={id:R.nid++,def:d,x,y,hp:d.hp,cd:rnd()*2,ph:rnd()*6.28,wa:rnd()*6.28,wt:rnd()*2,by:new Set(),ang:rnd()*6.28};R.en.set(e.id,e)};\n   for(let i=0;i<6;i++)mk(o,cp.x+Math.cos(i)*34,cp.y+Math.sin(i)*34);mk(ch,cp.x,cp.y+8);console.log('bandit camp sprung',R.a)}}\n ";
const S='server/server.js';
edit(S,"function getRealm(a){let R=realms.get(a);",CAMP+"function getRealm(a){let R=realms.get(a);",'server runs bandit camps','function campTick(R,ps)');
edit(S,"R.SX=+m.sx;R.SY=+m.sy;saveSpawn(R);champs(R)}","R.SX=+m.sx;R.SY=+m.sy;if(Array.isArray(m.cp)&&!R.camps)R.camps=m.cp.slice(0,400).filter(q=>Array.isArray(q)&&isFinite(+q[0])&&isFinite(+q[1])).map(q=>({x:+q[0],y:+q[1],done:0}));saveSpawn(R);champs(R)}",'server learns camp positions','R.camps=m.cp');
edit(S,"Math.round(R.SX)+','+Math.round(R.SY))}catch(e){}}","Math.round(R.SX)+','+Math.round(R.SY));if(R.camps)fsx.writeFileSync(pth.join(MAPDIR,h[1]+'.camps'),JSON.stringify(R.camps.map(c=>[c.x,c.y])))}catch(e){}}",'camp positions saved','JSON.stringify(R.camps.map');
edit(S,"R.SX=+sp[0];R.SY=+sp[1]}}catch(e){}R.ready=true;","R.SX=+sp[0];R.SY=+sp[1]}}catch(e){}try{const cp=JSON.parse(fsx.readFileSync(pth.join(MAPDIR,h[1]+'.camps'),'utf8'));if(Array.isArray(cp))R.camps=cp.map(q=>({x:+q[0],y:+q[1],done:0}))}catch(e){}R.ready=true;",'camp positions reload','R.camps=cp.map');
edit(S,"R.ct=(R.ct||0)+dt;if(R.ct>=1){R.ct=0;beacon(R,ps)}","campTick(R,ps);R.ct=(R.ct||0)+dt;if(R.ct>=1){R.ct=0;beacon(R,ps)}",'camps checked each tick','campTick(R,ps);R.ct');
{const f='assets/www/index.html';let t=read(f);if(t===null)log('MISSING FILE '+f);else if(t.includes("src='camps.js'"))log('ALREADY '+f+' [camps.js]');else if(t.split('</body>').length===2){fs.writeFileSync(f,t.replace('</body>',()=>"<script src='camps.js'></script></body>"));log('OK '+f+' [camps.js added last]')}else log('AMBIGUOUS body tag in '+f)}
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.56"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.56]')}}}
fs.writeFileSync('CHANGELOG_1.0.56.md',"# Game 1.0.56\n\n- Bandit camps are now run by the server. Before, each player's own game spawned the ambush when they walked up, so other players could not see those monsters. Now the server springs the ambush once, for everyone in the realm, and every player sees and fights the same orcs and Bandit Chief.\n");
log('OK CHANGELOG_1.0.56.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
