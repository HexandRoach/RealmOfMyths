const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag){let t=read(f);if(t===null){log('MISSING FILE '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 if(n===0&&t.includes(b)){log('ALREADY '+f+' ['+tag+']');return}
 log((n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/ai.js',"realmBar=function(){const w=Math.min(160,W/3),x=W/2-w/2,y=6;","realmBar=function(){const w=Math.min(160,W/3),x=W/2-w/2,y=22;",'champions bar lower');
edit('assets/www/titans.js',"tiles - '+t.n,W/2,40,10,'#ff7a6a','center')","tiles - '+t.n,W/2,58,10,'#ff7a6a','center')",'titan arrow text');
edit('assets/www/titans.js',"x=W/2-w/2,y=34,f=Math.max(0,t.hp/t.mx)","x=W/2-w/2,y=64,f=Math.max(0,t.hp/t.mx)",'titan bar');
edit('assets/www/ui.js',"if(msg)txt(msg,W/2,70,18,'#fd3','center');","if(msg)txt(msg,W/2,96,18,'#fd3','center');",'messages lower');
edit('assets/www/ui.js',"else if(o==P){const bob=P.mv&&Math.sin(T*16)>0?-1:0;","else if(o==P){if(scene=='dead')return;const bob=P.mv&&Math.sin(T*16)>0?-1:0;",'hide hero when dead');
edit('server/server.js',"case'pos':c.x=num(m.x);","case'gone':c.dead=1;break;\n case'pos':c.dead=0;c.posAt=Date.now();c.x=num(m.x);",'server dead flag');
edit('server/server.js',"for(const o of g){if(o===c||blocked(c,o))continue;l.push({i:o.id","for(const o of g){if(o===c||blocked(c,o)||o.dead||(o.posAt&&Date.now()-o.posAt>5000))continue;l.push({i:o.id",'server hides dead');
edit('desktop/launcher.html',"msg.textContent='Installing. The launcher will reopen.'","msg.textContent=s.msg||'Installing. The launcher will reopen.'",'launcher install text');
edit('desktop/launcher.html',"msg.textContent='Downloading... '+(s.pct||0)+'%'","msg.textContent=(s.msg||'Downloading...')+' '+(s.pct||0)+'%'",'launcher download text');
// index.html: add any missing scripts before the closing body tag
{const f='assets/www/index.html';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const want=['netsync.js','profilename.js','newver.js','rotmg.js','monsmooth.js'];let add='';for(const w of want)if(!t.includes("src='"+w+"'"))add+="<script src='"+w+"'></script>";
 if(add){if(t.split('</body>').length===2){fs.writeFileSync(f,t.replace('</body>',()=>add+'</body>'));log('OK '+f+' [scripts added: '+add.replace(/<script src='|'><\/script>/g,' ').trim()+']')}else log('AMBIGUOUS body tag in '+f)}else log('ALREADY '+f+' [scripts]')}}
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.49"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.49]')}}}
fs.writeFileSync('CHANGELOG_1.0.49.md',"# Game 1.0.49\n\n- Abilities reworked for every classic hero on the Realm of the Mad God model: Cloak of Shadows, Quiver Shot, Helm of Bloodlust, Orb of Stasis, Spell Bomb, Prism, Seal of Blessing, Scepter, Tome of Healing, Shield, Poison, Trap, Wakizashi, Ninja Star, Skull and Lute, each with a set range and area. The inventory screen shows them.\n- Weapon ranges follow RotMG weapon types: staves 8.55 tiles, katana 4.745 and piercing.\n- Server monsters now glide between server updates instead of jumping.\n- The launcher is the only thing you download. It fetches the game files itself, replaces the older version and keeps only the newest. PLAY stays locked until it is updated.\n- While you play, the game tells you when a newer version is available.\n- Your player name is asked on the character screen and remembered. The Nexus ONLINE button only shows while you are online.\n- Top of the screen: realm bar, Champions bar, quest line and Titan bar no longer overlap.\n- Other players move smoothly. A player who dies is removed from other screens (needs the server update).\n");
log('OK CHANGELOG_1.0.49.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
