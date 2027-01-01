const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker,soft){let t=read(f);if(t===null){log((soft?'WARN ':'')+'MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((soft?'WARN skipped: ':'')+(n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='nexusplus.js'></script>","<script src='nexusplus.js'></script><script src='plusnexus.js'></script>",'register the second Nexus update',"src='plusnexus.js'");
edit('server/server.js',"try{require('./stats.js')(()=>C)}catch(e){console.log('stats not started:',e.message)}","try{require('./stats.js')(()=>C)}catch(e){console.log('stats not started:',e.message)}\nlet PLUS=null;try{PLUS=require('./plus.js')(()=>C)}catch(e){console.log('plus not started:',e.message)}",'start the Party Board, Mailbox, Herald and Duel Arena on the server',"PLUS=require('./plus.js')");
edit('server/server.js'," if(REALM.msg(c,m))return;"," if(REALM.msg(c,m))return;\n if(PLUS&&PLUS.msg(c,m))return;",'route the new messages',"if(PLUS&&PLUS.msg(c,m))return;");
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.75"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.75]')}}}
fs.writeFileSync('CHANGELOG_1.0.75.md',"# Game 1.0.75\n\n- Fixed the error \"Cannot set properties of undefined (setting 'home')\" in ai.js, and the game freezing for a moment (including your projectiles stopping and then shooting). It was caused by my 1.0.71 change that stopped local monsters being created online; that change broke the monster spawner. Local-only monsters are now swept out before the frame is drawn instead, and the old local Titan beacon and local champions are cleared so the Titan arrow only points at real server Titans.\n- Titans are visible again. Server Titans now always get their own picture (Ymir, Surtr, Apophis, Cronus, Tiamat).\n- New in the Nexus: Party Board (post and find groups, invite from the board), Mailbox (preset messages to online players and friends), Herald (online top ten heroes), Duel Arena (friendly duels, nobody loses anything), and a Training Master with four target dummies in the Training Grounds that measure your damage per second. (Needs the server update for the online parts.)\n");
log('OK CHANGELOG_1.0.75.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
